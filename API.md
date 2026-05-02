# API 文档

## 路由映射表
| 前端页面     | 前端路由                                  | 对应后端 API                              | 说明                               |
| -------- | ------------------------------------- | ------------------------------------- | -------------------------------- |
| 登录页      | `/login`                              | `POST /api/v1/auth/login`             | 用户名+密码登录，返回 Token                |
| 注册页      | `/register`                           | `POST /api/v1/auth/register`          | 注册新用户                            |
| 主页面      | `/home`                               | `GET /api/v1/home`                    | 聚合首页数据（精选、热门、趋势、类型）              |                         |
| 个人资料     | `/profile`                            | `GET/PUT /api/v1/users/me`            | 查看/更新个人信息                        |
| 修改密码     | `/profile/settings/password`          | `PUT /api/v1/users/me/password`       | 旧密码验证后更新                         |
| 删除账户     | `/profile/settings/delete-account`    | `DELETE /api/v1/users/me`             | 删除账户及关联数据                        |
| 刷新 Token | —                                     | `POST /api/v1/auth/refresh`           | 用 Refresh Token 换取新 Access Token |
| 登出       | —                                     | `POST /api/v1/auth/logout`            | 加入 Token 黑名单                     |

## 后端 API
### 认证 (Auth)

#### POST /api/v1/auth/register

用户注册。

##### Request Body

| 字段     | 类型    | 必填 | 说明                           |
|----------|---------|------|--------------------------------|
| username | string  | 是   | 用户名，3~50 字符              |
| password | string  | 是   | 密码，至少 6 位                |
| email    | string  | 否   | 邮箱地址，需符合邮箱格式       |
| gender   | integer | 否   | 性别：0-保密，1-男，2-女，默认 0 |
| age      | integer | 否   | 年龄，1~120                    |

##### Response (201 Created)

| 字段       | 类型     | 说明                           |
|------------|----------|--------------------------------|
| user_id    | integer  | 用户ID                         |
| username   | string   | 用户名                         |
| email      | string   | 邮箱地址（可能为 null）         |
| gender     | integer  | 性别：0-保密，1-男，2-女       |
| age        | integer  | 年龄（可能为 null）             |
| status     | integer  | 账号状态：0-匿名，1-正常，2-禁用 |
| created_at | datetime | 创建时间                       |

##### Error Responses

- **409 Conflict**: 用户名或邮箱已被注册。
  ```json
  {
    "code": "CONFLICT",
    "message": "用户名已被注册",
    "details": { "field": "username" }
  }
  ```
- **422 Unprocessable Entity**: 请求参数格式错误（如邮箱格式非法、密码不足 6 位等）。

#### POST /api/v1/auth/login

用户登录（用户名 + 密码）。

采用双 Token 机制：
- **Access Token** → 返回在 JSON Body 中，前端存 `localStorage`，每次请求手动带 `Authorization: Bearer <token>` Header。
- **Refresh Token** → 后端通过 **HttpOnly Cookie** 下发，前端完全不用管，浏览器在调用 `/refresh` 时自动带上。

##### Request Body

| 字段     | 类型   | 必填 | 说明     |
|----------|--------|------|----------|
| username | string | 是   | 用户名   |
| password | string | 是   | 密码     |

##### Response (200 OK)

| 字段         | 类型     | 说明                                      |
|--------------|----------|-------------------------------------------|
| access_token | string   | JWT Access Token                          |
| token_type   | string   | 令牌类型，固定为 `bearer`                 |
| expires_in   | integer  | Access Token 有效期，单位：秒             |
| user         | object   | 当前登录用户信息（同注册响应）            |

##### Response Headers

- **Set-Cookie**: `refresh_token=<jwt_refresh_token>; HttpOnly; Secure; SameSite=Lax; Path=/api/v1/auth; Max-Age=604800`

##### Error Responses

- **401 Unauthorized**: 用户名或密码错误、账号被禁用。
  ```json
  {
    "code": "AUTHENTICATION_ERROR",
    "message": "用户名或密码错误",
    "details": null
  }
  ```
- **422 Unprocessable Entity**: 请求参数格式错误。
