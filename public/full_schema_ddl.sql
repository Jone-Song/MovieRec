-- =============================================
-- MovieLens 推荐系统数据库完整结构定义
-- 适用于 MySQL 8.0+
-- =============================================
-- 表清单:
--   - users                : 用户表(双模式: 匿名数据集用户 + 真实注册用户)
--   - movies               : 电影信息表(含贝叶斯评分聚合字段)
--   - links                : 外部数据源链接表(IMDB/TMDB ID 映射)
--   - ratings              : 用户评分记录表
--   - global_stats         : 全局统计表(单条记录，存放全网评分聚合常量)
-- =============================================

-- 创建数据库，使用 utf8mb4 字符集以支持完整的 Unicode（包括中文、emoji 等）
CREATE DATABASE IF NOT EXISTS movielens 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE movielens;


-- =============================================
-- 1. 用户表 (users)
-- =============================================
-- 设计背景:
--   MovieLens 数据集包含 610 个匿名用户，这些用户没有任何人口统计信息
--   （README 原文: "No demographic information is included. Each user is 
--   represented by an id, and no other information is provided.")。
--   原始 users 表的 username/password_hash 为 NOT NULL，无法满足匿名
--   用户的存储需求，因此本方案采用"双模式用户表"设计。
--
-- 用户类型说明:
--   user_type = 0 : 匿名数据集用户 (MovieLens 导入的 610 个用户)
--     - username     : NULL (匿名用户无用户名)
--     - password_hash: NULL (匿名用户无密码，不可登录)
--     - email        : NULL
--     - gender       : 0 (保密/未知)
--     - age          : NULL (数据集未提供年龄)
--     - status       : 0 (非激活，明确标记不可用于登录)
--     - user_id      : 沿用 MovieLens 原始 ID (1 ~ 610)
--
--   user_type = 1 : 真实注册用户 (后续业务系统注册的用户)
--     - username     : 用户填写的唯一用户名
--     - password_hash: bcrypt 等算法哈希后的密码
--     - email        : 用户邮箱（可选）
--     - gender       : 用户选择 (0-保密, 1-男, 2-女)
--     - age          : 用户填写的年龄（可选，可用于推荐模型特征）
--     - status       : 1-正常, 2-禁用
--     - user_id      : 由 AUTO_INCREMENT 自动生成 (611 起)
--
-- 关于唯一索引与 NULL:
--   MySQL 的 UNIQUE INDEX 允许多行同时包含 NULL（NULL != NULL 的语义），
--   因此 610 个匿名用户的 NULL username 不会触发唯一性冲突。
--   非 NULL 的 username 仍然保持唯一。
-- =============================================

CREATE TABLE IF NOT EXISTS users (
    -- 用户ID
    -- 匿名用户: 显式指定为 MovieLens 原始 ID (1 ~ 610)
    -- 注册用户: 由 AUTO_INCREMENT 自动生成，从 611 开始
    user_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID: 匿名用户为数据集原始ID(1~610)，注册用户自增(611起)',

    -- 用户类型标记，区分匿名数据集用户和真实注册用户
    -- 这是整个双模式设计的核心字段，业务代码应根据此字段做分支判断
    user_type TINYINT UNSIGNED DEFAULT 1 COMMENT '用户类型: 0-匿名数据集用户(不可登录), 1-注册用户',

    -- 用户名
    -- 匿名用户为 NULL（无登录需求，无需用户名）
    -- 注册用户必填，唯一约束通过下方 uk_username 索引实现
    username VARCHAR(50) NULL COMMENT '用户名: 匿名用户为NULL; 注册用户必填，全局唯一',

    -- 密码哈希
    -- 匿名用户为 NULL（无密码，从根本上杜绝登录可能）
    -- 注册用户应使用 bcrypt 等慢哈希算法存储
    password_hash VARCHAR(255) NULL COMMENT '密码哈希(bcrypt等): 匿名用户为NULL; 注册用户必填',

    -- 邮箱地址
    -- 匿名用户为 NULL
    -- 注册用户可选填，可用于找回密码、推荐通知等功能
    email VARCHAR(100) NULL COMMENT '邮箱: 匿名用户为NULL; 注册用户可选',

    -- 性别
    -- 匿名用户默认 0（数据集未提供此信息）
    -- 注册用户可选填，可作为推荐模型的人口统计特征
    gender TINYINT UNSIGNED DEFAULT 0 COMMENT '性别: 0-保密/未知(数据集用户默认), 1-男, 2-女',

    -- 年龄
    -- 匿名用户为 NULL（数据集未提供）
    -- 注册用户可选填，可作为推荐模型特征（如年龄段分桶）
    age TINYINT UNSIGNED DEFAULT NULL COMMENT '年龄: 匿名用户为NULL(数据集无此信息); 注册用户可选，用于推荐模型特征',

    -- 账号状态
    -- 匿名用户(status=0): 非激活状态，仅作为评分历史的外键引用，不能登录
    -- 注册用户(status=1): 正常状态，可正常登录使用
    -- 注册用户(status=2): 禁用状态，账号被封禁
    status TINYINT UNSIGNED DEFAULT 1 COMMENT '账号状态: 0-匿名用户(不可登录), 1-正常, 2-禁用',

    -- 记录创建时间
    -- 匿名用户: 数据导入时的当前时间
    -- 注册用户: 注册时的当前时间
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间: 注册用户为注册时间，匿名用户为导入时间',

    -- 记录更新时间，自动维护
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间，自动维护',

    -- ========== 索引设计 ==========
    -- 按用户类型查询（区分匿名/注册用户的常用过滤条件）
    INDEX idx_user_type (user_type) COMMENT '按用户类型筛选（如仅查注册用户）',
    
    -- 按年龄查询（推荐模型特征工程、用户分群分析）
    INDEX idx_age (age) COMMENT '按年龄筛选（用于推荐特征和数据分析）',
    
    -- 按性别查询（推荐模型特征工程、用户分群分析）
    INDEX idx_gender (gender) COMMENT '按性别筛选（用于推荐特征和数据分析）',
    
    -- 按创建时间查询（新用户统计、增量数据同步）
    INDEX idx_created_at (created_at) COMMENT '按注册/导入时间排序',
    
    -- 用户名唯一索引
    -- MySQL 中 NULL 值在唯一索引中不冲突，因此允许多个匿名用户的 NULL username 共存
    -- 非 NULL 的 username 必须全局唯一
    UNIQUE INDEX uk_username (username) COMMENT '用户名唯一: NULL值不冲突，仅非NULL用户名需唯一'

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表: 双模式设计，同时支持MovieLens匿名数据集用户(不可登录)和真实注册用户';


-- =============================================
-- 2. 电影表 (movies)
-- =============================================
-- 设计背景:
--   电影数据来自 movies.csv，包含 movieId、title（含年份）、genres。
--   movie_id 直接使用 MovieLens 原始 ID，不自增，以保持与 ratings.csv
--   和 links.csv 的关联一致性。
--
-- 数据处理说明:
--   - title 字段: 建议去掉括号中的年份后存入（如 "Toy Story"）
--   - title_original: 保留原始完整标题（如 "Toy Story (1995)"），便于溯源
--   - year: 从标题末尾的 (YYYY) 中提取，作为独立字段方便按年份筛选
--   - genres: 以管道符 "|" 分隔的原始字符串，如 "Action|Adventure|Sci-Fi"
--   - avg_rating / rating_count: 预计算字段，导入 ratings 后通过 SQL 更新
--   - poster_url / backdrop_url: 从 TMDB API 获取，导入时初始为 NULL
-- =============================================

CREATE TABLE IF NOT EXISTS movies (
    -- 电影ID，与 MovieLens 数据集的 movieId 完全一致
    -- 使用 INT UNSIGNED 而非 AUTO_INCREMENT，因为 ID 由数据集决定
    movie_id INT UNSIGNED PRIMARY KEY COMMENT '电影ID: 与MovieLens数据集movieId一致，不自增',

    -- 清洗后的电影标题（去掉末尾年份）
    -- 用于展示和搜索，不含年份干扰
    title VARCHAR(255) NOT NULL COMMENT '电影标题(清洗后): 建议去掉括号年份，如"Toy Story"',

    -- 原始电影标题（含年份，备份用）
    -- 当清洗逻辑有误时可用于对照修复
    title_original VARCHAR(255) COMMENT '原始标题(含年份): 如"Toy Story (1995)"，备份溯源用',

    -- 电影类型，管道符分隔的原始字符串
    -- 可选值来自 MovieLens 官方: Action, Adventure, Animation, Children's, 
    -- Comedy, Crime, Documentary, Drama, Fantasy, Film-Noir, Horror, Musical,
    -- Mystery, Romance, Sci-Fi, Thriller, War, Western, (no genres listed)
    -- 应用层可按 "|" split 解析为多类型
    genres VARCHAR(100) COMMENT '类型(pipe分隔): 如"Action|Adventure|Sci-Fi"',

    -- 发行年份，从标题末尾提取
    -- 可作为筛选条件（如只看 2020 年后的电影）和推荐特征
    year SMALLINT UNSIGNED COMMENT '发行年份: 从标题末尾(YYYY)提取',

    -- 海报图片 URL，从 TMDB API 获取
    -- 初始为 NULL，运行 import_movielens.py --tmdb-key 后更新
    poster_url VARCHAR(255) COMMENT '海报URL: 从TMDB API获取，初始为NULL',

    -- 背景图 URL，从 TMDB API 获取
    -- 常用于详情页顶部大图展示
    backdrop_url VARCHAR(255) COMMENT '背景图URL: 从TMDB API获取，初始为NULL',

    -- 全局平均评分，预计算字段
    -- 由 ratings 表聚合计算后更新，避免实时 JOIN  ratings 表
    -- 配合 rating_count 使用，可计算加权评分
    avg_rating DECIMAL(3,2) UNSIGNED DEFAULT 0.00 COMMENT '全局平均评分(预计算): 基于ratings聚合，范围0.50~5.00',

    -- 总评分人数，预计算字段
    -- 与 avg_rating 一起更新，用于排序（热门优先）和置信度计算
    rating_count INT UNSIGNED DEFAULT 0 COMMENT '总评分人数(预计算): 参与评分的人数',

    -- 数据入库时间
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '数据入库时间',

    -- ========== 索引设计 ==========
    -- 按年份筛选（年代筛选、时间趋势分析）
    INDEX idx_year (year) COMMENT '按发行年份筛选',
    
    -- 按类型筛选（注意: 此索引对 pipe 分隔的字符串前缀匹配有效）
    INDEX idx_genres (genres) COMMENT '按类型筛选（pipe分隔字符串的前缀匹配）',
    
    -- 按平均评分排序（高分电影排行）
    INDEX idx_avg_rating (avg_rating) COMMENT '按评分排序（高分榜单）',
    
    -- 按评分人数排序（热门电影排行）
    INDEX idx_rating_count (rating_count) COMMENT '按人气排序（热门榜单）',
    
    -- 全文索引，支持中英文标题的模糊搜索
    -- 使用示例: SELECT * FROM movies WHERE MATCH(title) AGAINST('Toy Story' IN NATURAL LANGUAGE MODE);
    FULLTEXT INDEX ft_title (title) COMMENT '全文索引: 支持中英文标题的模糊搜索'

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='电影信息表: 基础信息来自movies.csv，图片和评分统计后续补充';


-- =============================================
-- 2.1 电影表结构增量改造 (Bayesian Average 相关)
-- =============================================
-- 说明:
--   以下 ALTER TABLE 来自 migration_bayesian_average.sql，
--   为 movies 表补充评分聚合字段，并调整 avg_rating 类型为 DOUBLE。
-- =============================================

-- 调整 avg_rating 类型为 DOUBLE（原始算术平均分精确值）
-- 原类型为 DECIMAL(3,2) UNSIGNED，范围受限且精度固定。
-- 改为 DOUBLE 以支持除法计算的完整精度，且不再限制 UNSIGNED。
ALTER TABLE movies
    MODIFY COLUMN avg_rating DOUBLE DEFAULT NULL COMMENT '原始算术平均分(精确值): rating_sum / rating_count，算法使用';

-- 新增 rating_sum: 该电影所有评分的总和
ALTER TABLE movies
    ADD COLUMN rating_sum DOUBLE DEFAULT 0 COMMENT '该电影评分总和: 用于实时计算 avg_rating';

-- 新增 bayes_avg_rating: 贝叶斯加权平均分，对外展示值
ALTER TABLE movies
    ADD COLUMN bayes_avg_rating DOUBLE DEFAULT NULL COMMENT '贝叶斯加权平均分(展示值): 用于排行榜、排序等';

-- 为 bayes_avg_rating 添加索引（排行榜按贝叶斯分排序）
CREATE INDEX idx_bayes_avg_rating ON movies(bayes_avg_rating) COMMENT '按贝叶斯加权平均分排序（排行榜）';


-- =============================================
-- 3. 外部链接表 (links)
-- =============================================
-- 设计背景:
--   links.csv 提供了 MovieLens movieId 与外部数据库（IMDB、TMDB）的映射关系。
--   本表仅存储 ID 映射，不做数据冗余（海报、详情等通过 API 实时获取或
--   缓存到 movies 表）。
--
-- TMDB API 使用:
--   - tmdb_id 用于调用 https://api.themoviedb.org/3/movie/{tmdb_id}
--   - 可获取: 海报、背景图、简介、演员、相似电影等
--   - 需在 TMDB 官网申请免费 API Key
--
-- IMDB 链接构建:
--   - 格式: https://www.imdb.com/title/{imdb_id}/
--   - 示例: imdb_id = "tt0114709" → https://www.imdb.com/title/tt0114709/
--
-- 注意: 部分电影可能缺失 imdb_id 或 tmdb_id（CSV 中为空），
--       字段设计为 NULLABLE 以兼容。
-- =============================================

CREATE TABLE IF NOT EXISTS links (
    -- 电影ID，与 movies 表和 MovieLens 数据集保持一致
    movie_id INT UNSIGNED PRIMARY KEY COMMENT '电影ID: 与movies表一致，也是本表主键（一对一关系）',

    -- IMDB 编号
    -- 原始 CSV 中为纯数字（如 0114709），导入时前缀 "tt"（如 tt0114709）
    imdb_id VARCHAR(20) COMMENT 'IMDB编号: 格式ttXXXXXXX，如tt0114709',

    -- TMDB 编号
    -- 用于调用 TMDB API 获取海报、背景图、剧情简介等丰富元数据
    tmdb_id INT UNSIGNED COMMENT 'TMDB编号: 用于调用TMDB API，如862对应Toy Story',

    -- 记录更新时间
    -- 当通过 TMDB API 补充元数据后自动刷新
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间: TMDB元数据补充后自动刷新',

    -- ========== 外键约束 ==========
    -- 级联删除: 当 movies 表中的电影被删除时，自动清理对应的外部链接记录
    CONSTRAINT fk_links_movie FOREIGN KEY (movie_id) REFERENCES movies(movie_id) ON DELETE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='电影外部数据源链接表: 仅存储IMDB/TMDB的ID映射，通过API获取详细元数据';


-- =============================================
-- 4. 评分表 (ratings)
-- =============================================
-- 设计背景:
--   ratings.csv 是数据集的核心，包含用户对电影的评分记录。
--   复合主键 (user_id, movie_id) 确保一个用户对同一电影只能有一条评分。
--
-- 评分规则:
--   - 范围: 0.5 ~ 5.0 星
--   - 步长: 0.5（即允许 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0）
--   - CHECK 约束确保数据合法性
--
-- 时间戳说明:
--   - timestamp 字段存储原始 Unix 时间戳（秒，UTC）
--   - created_at 为数据导入时的数据库时间，用于增量同步和审计
--   - 两者用途不同: timestamp 用于分析评分时间模式，created_at 用于系统管理
-- =============================================

CREATE TABLE IF NOT EXISTS ratings (
    -- 用户ID: 引用 users 表
    -- 可以是匿名用户(user_type=0)或注册用户(user_type=1)
    user_id INT UNSIGNED NOT NULL COMMENT '用户ID: 引用users表，评分者（可能是匿名数据集用户）',

    -- 电影ID: 引用 movies 表
    movie_id INT UNSIGNED NOT NULL COMMENT '电影ID: 引用movies表，被评分的电影',

    -- 评分值: 0.5 ~ 5.0，步长 0.5
    rating DECIMAL(2,1) UNSIGNED NOT NULL COMMENT '评分: 0.5~5.0，步长0.5',

    -- 原始 Unix 时间戳（秒，UTC）
    -- 来自 CSV 文件，表示用户评分的时间点
    -- 示例值: 964982703 对应 2000-07-30 18:58:23 UTC
    timestamp INT UNSIGNED COMMENT '评分Unix时间戳(秒,UTC): 来自CSV原始数据',

    -- 数据入库时间
    -- 用于增量训练（只取某时间点后的新评分重新训练模型）
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '数据入库时间: 用于增量训练和审计',

    -- ========== 主键与索引设计 ==========
    -- 复合主键: 一个用户对同一电影只能评分一次
    PRIMARY KEY (user_id, movie_id) COMMENT '复合主键: 防止同一用户对同一电影重复评分',
    
    -- 按电影查询所有评分（计算电影平均分、评分分布）
    INDEX idx_movie_id (movie_id) COMMENT '按电影查评分（聚合计算用）',
    
    -- 按时间戳查询（分析评分时间趋势、季节性模式）
    INDEX idx_timestamp (timestamp) COMMENT '按评分时间筛选（时间趋势分析）',
    
    -- 按入库时间查询（增量同步、识别新数据）
    INDEX idx_created_at (created_at) COMMENT '按入库时间筛选（增量训练用）',

    -- ========== 外键约束 ==========
    -- 级联删除: 用户删除时清理其所有评分（保持数据一致性）
    CONSTRAINT fk_ratings_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- 级联删除: 电影删除时清理其所有评分
    CONSTRAINT fk_ratings_movie FOREIGN KEY (movie_id) REFERENCES movies(movie_id) ON DELETE CASCADE,
    
    -- 检查约束: 确保评分值在合法范围内
    CONSTRAINT chk_rating_range CHECK (rating >= 0.5 AND rating <= 5.0)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户评分记录表: 复合主键防重复，支持增量训练';


-- =============================================
-- 5. 全局统计表 (global_stats)
-- =============================================
-- 设计说明:
--   本表仅存储 1 条记录（id=1），存放全站级别的聚合统计常量。
--   C = global_avg_rating = total_rating_sum / total_rating_count
--   m = avg_ratings_per_movie = total_rating_count / 电影总数
--   这两个值由凌晨定时任务刷新，白天评分写入流程只读不写。
-- =============================================

CREATE TABLE IF NOT EXISTS global_stats (
    -- 固定主键，确保全局只有一条记录
    id INT UNSIGNED PRIMARY KEY DEFAULT 1 COMMENT '固定主键，始终为1，保证单条记录',

    -- 全站总评分条数（所有 ratings 记录数）
    total_rating_count BIGINT UNSIGNED DEFAULT 0 COMMENT '全站总评分条数: 所有评分记录的总数',

    -- 全站总评分之和
    total_rating_sum DOUBLE DEFAULT 0 COMMENT '全站总评分之和: 所有评分值的累加',

    -- 全网原始平均分 C（全局先验均值）
    global_avg_rating DOUBLE DEFAULT NULL COMMENT '全网原始平均分 C: total_rating_sum / total_rating_count',

    -- 全网平均每部电影的评分人数 m（置信参数）
    avg_ratings_per_movie DOUBLE DEFAULT NULL COMMENT '全网平均每部电影评分人数 m: total_rating_count / 电影总数',

    -- 上次统计更新时间
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '上次统计时间: 由定时任务刷新',

    -- 约束: 确保永远只有一条记录
    CONSTRAINT chk_global_stats_single_record CHECK (id = 1)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='全局统计表(单条记录): 存放全网评分聚合常量 C 和 m';

