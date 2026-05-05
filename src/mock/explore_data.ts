import type { MockMovie } from './mock_data'

export type ExploreCategory = 'for-you' | 'goat' | 'new'

const EXPLORE_MOVIES: MockMovie[] = [
  {
    movie_id: 1,
    title: 'Toy Story',
    title_original: 'Toy Story (1995)',
    genres: 'Adventure|Animation|Children|Comedy|Fantasy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.92093,
    rating_count: 215
  },
  {
    movie_id: 2,
    title: 'Jumanji',
    title_original: 'Jumanji (1995)',
    genres: 'Adventure|Children|Fantasy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/vgpXmVaVyUL7GGiDeiK1mKEKzcX.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.43182,
    rating_count: 110
  },
  {
    movie_id: 3,
    title: 'Grumpier Old Men',
    title_original: 'Grumpier Old Men (1995)',
    genres: 'Comedy|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/1FSXpj5e8l4KH6nVFO5SPUeraOt.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.25962,
    rating_count: 52
  },
  {
    movie_id: 4,
    title: 'Waiting to Exhale',
    title_original: 'Waiting to Exhale (1995)',
    genres: 'Comedy|Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/8MprEuTY3EwkF9nBBPCUyjRjvs5.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.35714,
    rating_count: 7
  },
  {
    movie_id: 5,
    title: 'Father of the Bride Part II',
    title_original: 'Father of the Bride Part II (1995)',
    genres: 'Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/rj4LBtwQ0uGrpBnCELr716Qo3mw.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.07143,
    rating_count: 49
  },
  {
    movie_id: 6,
    title: 'Heat',
    title_original: 'Heat (1995)',
    genres: 'Action|Crime|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/e09dLw1Ljtccd2P4NsuUvVtS5du.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.94608,
    rating_count: 102
  },
  {
    movie_id: 7,
    title: 'Sabrina',
    title_original: 'Sabrina (1995)',
    genres: 'Comedy|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/i8PbLJDPU7vCwwscWD625oHbJy.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.18519,
    rating_count: 54
  },
  {
    movie_id: 8,
    title: 'Tom and Huck',
    title_original: 'Tom and Huck (1995)',
    genres: 'Adventure|Children',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/bMY31ikEOIPOHqQwhPhII8UVBln.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.875,
    rating_count: 8
  },
  {
    movie_id: 9,
    title: 'Sudden Death',
    title_original: 'Sudden Death (1995)',
    genres: 'Action',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/1pylO6YX5XdOA6QCc5IRxrrffkg.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.125,
    rating_count: 16
  },
  {
    movie_id: 10,
    title: 'GoldenEye',
    title_original: 'GoldenEye (1995)',
    genres: 'Action|Adventure|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/z0ljRnNxIO7CRBhLEO0DvLgAFPR.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.49621,
    rating_count: 132
  },
  {
    movie_id: 11,
    title: 'American President, The',
    title_original: 'American President, The (1995)',
    genres: 'Comedy|Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/yObOAYFIHXHkFPQ3jhgkN2ezaD.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.67143,
    rating_count: 70
  },
  {
    movie_id: 12,
    title: 'Dracula: Dead and Loving It',
    title_original: 'Dracula: Dead and Loving It (1995)',
    genres: 'Comedy|Horror',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/4rRfZz8YnHNRr16t3CFcJrPdXHi.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.42105,
    rating_count: 19
  },
  {
    movie_id: 13,
    title: 'Balto',
    title_original: 'Balto (1995)',
    genres: 'Adventure|Animation|Children',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/dCVcdb5oxDizqFLz0F7TE60NoC9.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.125,
    rating_count: 8
  },
  {
    movie_id: 14,
    title: 'Nixon',
    title_original: 'Nixon (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/cz2MTGr2wpDZLirgV2rGHBdA2t3.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.83333,
    rating_count: 18
  },
  {
    movie_id: 15,
    title: 'Cutthroat Island',
    title_original: 'Cutthroat Island (1995)',
    genres: 'Action|Adventure|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/hYdeBZ4BFXivdouxLfQGWNE6zRx.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.0,
    rating_count: 13
  },
  {
    movie_id: 16,
    title: 'Casino',
    title_original: 'Casino (1995)',
    genres: 'Crime|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/gziIkUSnYuj9ChCi8qOu2ZunpSC.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.92683,
    rating_count: 82
  },
  {
    movie_id: 17,
    title: 'Sense and Sensibility',
    title_original: 'Sense and Sensibility (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/cBK2yL3HqhFvIVd7lLtazWlRZPR.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.77612,
    rating_count: 67
  },
  {
    movie_id: 18,
    title: 'Four Rooms',
    title_original: 'Four Rooms (1995)',
    genres: 'Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/75aHn1NOYXh4M7L5shoeQ6NGykP.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.7,
    rating_count: 20
  },
  {
    movie_id: 19,
    title: 'Ace Ventura: When Nature Calls',
    title_original: 'Ace Ventura: When Nature Calls (1995)',
    genres: 'Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/wcinCf1ov2D6M3P7BBZkzQFOiIb.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.72727,
    rating_count: 88
  },
  {
    movie_id: 20,
    title: 'Money Train',
    title_original: 'Money Train (1995)',
    genres: 'Action|Comedy|Crime|Drama|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/jWBDz6Mf9aQVBiUS76JQsEhvoJl.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.5,
    rating_count: 15
  },
  {
    movie_id: 21,
    title: 'Get Shorty',
    title_original: 'Get Shorty (1995)',
    genres: 'Comedy|Crime|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/r82SdPhg4fnIcLt0ogIjQxqjdcO.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.49438,
    rating_count: 89
  },
  {
    movie_id: 22,
    title: 'Copycat',
    title_original: 'Copycat (1995)',
    genres: 'Crime|Drama|Horror|Mystery|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/oMgwJb016znNZcpDR20eXxZoW8A.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.22222,
    rating_count: 36
  },
  {
    movie_id: 23,
    title: 'Assassins',
    title_original: 'Assassins (1995)',
    genres: 'Action|Crime|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/wPmZYnaQpxwoHmwNwVhZ2IY0UbF.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.125,
    rating_count: 16
  },
  {
    movie_id: 24,
    title: 'Powder',
    title_original: 'Powder (1995)',
    genres: 'Drama|Sci-Fi',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/aQSA63T7zyzZxBZxr2MQaxt1gtO.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.125,
    rating_count: 28
  },
  {
    movie_id: 25,
    title: 'Leaving Las Vegas',
    title_original: 'Leaving Las Vegas (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/wTrFpGe3U65kXTldIUxuM2hmOAK.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.625,
    rating_count: 76
  },
  {
    movie_id: 26,
    title: 'Othello',
    title_original: 'Othello (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/kyevuYzW36wKadiE8lftLac5VwQ.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.5,
    rating_count: 13
  },
  {
    movie_id: 27,
    title: 'Now and Then',
    title_original: 'Now and Then (1995)',
    genres: 'Children|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/q31Ks8oAmM4Nq2CcGjyYYpdBAmh.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.33333,
    rating_count: 9
  },
  {
    movie_id: 28,
    title: 'Persuasion',
    title_original: 'Persuasion (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/10hycdhFLq3M3y0ONxIMSiY8Mrs.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.22727,
    rating_count: 11
  },
  {
    movie_id: 29,
    title: 'City of Lost Children, The (Cité des enfants perdus, La)',
    title_original: 'City of Lost Children, The (Cité des enfants perdus, La) (1995)',
    genres: 'Adventure|Drama|Fantasy|Mystery|Sci-Fi',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/whwT3Q9JxbAYzEc3t7uYYcCbTMf.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.01316,
    rating_count: 38
  },
  {
    movie_id: 30,
    title: 'Shanghai Triad (Yao a yao yao dao waipo qiao)',
    title_original: 'Shanghai Triad (Yao a yao yao dao waipo qiao) (1995)',
    genres: 'Crime|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/tzG1UxUSfPACREjgBrsPDRUvneH.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.0,
    rating_count: 3
  },
  {
    movie_id: 31,
    title: 'Dangerous Minds',
    title_original: 'Dangerous Minds (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/yWHWC8fJRp2kLgiFrEa8o3krOH9.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.18421,
    rating_count: 38
  },
  {
    movie_id: 32,
    title: 'Twelve Monkeys (a.k.a. 12 Monkeys)',
    title_original: 'Twelve Monkeys (a.k.a. 12 Monkeys) (1995)',
    genres: 'Mystery|Sci-Fi|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/gt3iyguaCIw8DpQZI1LIN5TohM2.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.98305,
    rating_count: 177
  },
  {
    movie_id: 34,
    title: 'Babe',
    title_original: 'Babe (1995)',
    genres: 'Children|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/zKuQMtnbVTz9DsOnOJmlW71v4qH.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.65234,
    rating_count: 128
  },
  {
    movie_id: 36,
    title: 'Dead Man Walking',
    title_original: 'Dead Man Walking (1995)',
    genres: 'Crime|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/eShxyjhWoFl3BwsuEmVsr4nLaMZ.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.83582,
    rating_count: 67
  },
  {
    movie_id: 38,
    title: 'It Takes Two',
    title_original: 'It Takes Two (1995)',
    genres: 'Children|Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/4CptjFLiIJXtjc3dykS7vkEHMbw.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.125,
    rating_count: 4
  },
  {
    movie_id: 39,
    title: 'Clueless',
    title_original: 'Clueless (1995)',
    genres: 'Comedy|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/8AwVTcgpTnmeOs4TdTWqcFDXEsA.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.29327,
    rating_count: 104
  },
  {
    movie_id: 40,
    title: 'Cry, the Beloved Country',
    title_original: 'Cry, the Beloved Country (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/96TZr6o4kuiIEryC5jkzaQoP6m5.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.25,
    rating_count: 2
  },
  {
    movie_id: 41,
    title: 'Richard III',
    title_original: 'Richard III (1995)',
    genres: 'Drama|War',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/cBg1AMH1ucPsDlNMfcHlrreQXQX.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.7,
    rating_count: 15
  },
  {
    movie_id: 42,
    title: 'Dead Presidents',
    title_original: 'Dead Presidents (1995)',
    genres: 'Action|Crime|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/eGfsSXizR11tTHVo0kuOOFPAxZt.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.0,
    rating_count: 7
  },
  {
    movie_id: 43,
    title: 'Restoration',
    title_original: 'Restoration (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/z1YM3WFZnF2NwHT5IRGYUcvZBSl.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.1875,
    rating_count: 8
  },
  {
    movie_id: 44,
    title: 'Mortal Kombat',
    title_original: 'Mortal Kombat (1995)',
    genres: 'Action|Adventure|Fantasy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/fcK7tzSSXMYiMN8E9KlZJL1BYyp.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.54348,
    rating_count: 46
  },
  {
    movie_id: 45,
    title: 'To Die For',
    title_original: 'To Die For (1995)',
    genres: 'Comedy|Drama|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/whz4bwvqE1OmQHIyqHdZD8jU9CO.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.3125,
    rating_count: 32
  },
  {
    movie_id: 46,
    title: 'How to Make an American Quilt',
    title_original: 'How to Make an American Quilt (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/pI9UAemlWgdrnjRgYJsbTk8BSJc.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.06667,
    rating_count: 15
  },
  {
    movie_id: 47,
    title: 'Seven (a.k.a. Se7en)',
    title_original: 'Seven (a.k.a. Se7en) (1995)',
    genres: 'Mystery|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.97537,
    rating_count: 203
  },
  {
    movie_id: 48,
    title: 'Pocahontas',
    title_original: 'Pocahontas (1995)',
    genres: 'Animation|Children|Drama|Musical|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/kZ1ft0QZ4e3zDUPMBftEkwI9ftd.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.14706,
    rating_count: 68
  },
  {
    movie_id: 49,
    title: 'When Night Is Falling',
    title_original: 'When Night Is Falling (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/6Ac5GLwJ01uli5mCXqXwquR36Y1.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.0,
    rating_count: 1
  },
  {
    movie_id: 50,
    title: 'Usual Suspects, The',
    title_original: 'Usual Suspects, The (1995)',
    genres: 'Crime|Mystery|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/99X2SgyFunJFXGAYnDv3sb9pnUD.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.23775,
    rating_count: 204
  },
  {
    movie_id: 52,
    title: 'Mighty Aphrodite',
    title_original: 'Mighty Aphrodite (1995)',
    genres: 'Comedy|Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/ice135yQZp4iX2SgCmd90nKgS5j.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.46429,
    rating_count: 28
  },
  {
    movie_id: 53,
    title: 'Lamerica',
    title_original: 'Lamerica (1994)',
    genres: 'Adventure|Drama',
    year: 1994,
    poster_url: 'https://image.tmdb.org/t/p/w500/nnLpA4mqb3gvhNJQZ00cOyBmeq3.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 5.0,
    rating_count: 2
  },
  {
    movie_id: 54,
    title: 'Big Green, The',
    title_original: 'Big Green, The (1995)',
    genres: 'Children|Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/nVHqIuBTcTLmAIrML7T704UwfNI.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.33333,
    rating_count: 3
  },
  {
    movie_id: 55,
    title: 'Georgia',
    title_original: 'Georgia (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/uXjfK404xo7SiVlFcAoRyaFqXR4.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.0,
    rating_count: 1
  },
  {
    movie_id: 57,
    title: 'Home for the Holidays',
    title_original: 'Home for the Holidays (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/3zqlKdOttWyExzopVxglz50Vjxq.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.0625,
    rating_count: 8
  },
  {
    movie_id: 58,
    title: 'Postman, The (Postino, Il)',
    title_original: 'Postman, The (Postino, Il) (1994)',
    genres: 'Comedy|Drama|Romance',
    year: 1994,
    poster_url: 'https://image.tmdb.org/t/p/w500/cUaCpjVDefYShKyLmkcDsiPaBHn.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 4.02703,
    rating_count: 37
  },
  {
    movie_id: 60,
    title: 'Indian in the Cupboard, The',
    title_original: 'Indian in the Cupboard, The (1995)',
    genres: 'Adventure|Children|Fantasy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/ozQAmW85tTJu2dhRe3evzyY03Nb.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.23529,
    rating_count: 34
  },
  {
    movie_id: 61,
    title: 'Eye for an Eye',
    title_original: 'Eye for an Eye (1996)',
    genres: 'Drama|Thriller',
    year: 1996,
    poster_url: 'https://image.tmdb.org/t/p/w500/y2lZSdJ1o0VvLegTw3ad6KFtxra.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.75,
    rating_count: 6
  },
  {
    movie_id: 62,
    title: "Mr. Holland's Opus",
    title_original: "Mr. Holland's Opus (1995)",
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/kBmwWeSN3ajnYHZ3dSybEobxEPI.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.70625,
    rating_count: 80
  },
  {
    movie_id: 63,
    title: "Don't Be a Menace to South Central While Drinking Your Juice in the Hood",
    title_original: "Don't Be a Menace to South Central While Drinking Your Juice in the Hood (1996)",
    genres: 'Comedy|Crime',
    year: 1996,
    poster_url: 'https://image.tmdb.org/t/p/w500/HZQBF7JDd2e9p4rPSbSHuWHaCC.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.71429,
    rating_count: 7
  },
  {
    movie_id: 64,
    title: 'Two if by Sea',
    title_original: 'Two if by Sea (1996)',
    genres: 'Comedy|Romance',
    year: 1996,
    poster_url: 'https://image.tmdb.org/t/p/w500/xSfqAMYqrTtDeAjPtYo0S8nc5Zz.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.2,
    rating_count: 5
  },
  {
    movie_id: 65,
    title: 'Bio-Dome',
    title_original: 'Bio-Dome (1996)',
    genres: 'Comedy',
    year: 1996,
    poster_url: 'https://image.tmdb.org/t/p/w500/pjSkGZAvksrbO6tGain8PJ3rfC7.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.53226,
    rating_count: 31
  },
  {
    movie_id: 66,
    title: 'Lawnmower Man 2: Beyond Cyberspace',
    title_original: 'Lawnmower Man 2: Beyond Cyberspace (1996)',
    genres: 'Action|Sci-Fi|Thriller',
    year: 1996,
    poster_url: 'https://image.tmdb.org/t/p/w500/aP8eGsCyZVCHgSMxhDa4KiC7H9B.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 2.5,
    rating_count: 9
  },
]

/** FOR YOU 分类电影（前 20 部） */
export const FOR_YOU_MOVIES = EXPLORE_MOVIES.slice(0, 20)

/** GOAT 分类电影（中间 20 部） */
export const GOAT_MOVIES = EXPLORE_MOVIES.slice(20, 40)

/** NEW 分类电影（后 20 部） */
export const NEW_MOVIES = EXPLORE_MOVIES.slice(40, 60)

/**
 * 按分类分页获取电影
 * @param category 分类标识：for-you / goat / new
 * @param offset 起始偏移量
 * @param limit 本次返回数量上限
 */
export function getMoviesByCategory(
  category: ExploreCategory,
  offset: number,
  limit: number
): Promise<MockMovie[]> {
  const map: Record<ExploreCategory, MockMovie[]> = {
    'for-you': FOR_YOU_MOVIES,
    'goat': GOAT_MOVIES,
    'new': NEW_MOVIES
  }
  const list = map[category]
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(list.slice(offset, offset + limit))
    }, 400)
  })
}

/**
 * 导出完整电影池，供探索页使用
 */
export { EXPLORE_MOVIES }
