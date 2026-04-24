// export const MOVIE_GENRES = {
//   28: 'Action',
//   12: 'Adventure',
//   16: 'Animation',
//   35: 'Comedy',
//   80: 'Crime',
//   99: 'Documentary',
//   18: 'Drama',
//   10751: 'Family',
//   14: 'Fantasy',
//   36: 'History',
//   27: 'Horror',
//   10402: 'Music',
//   9648: 'Mystery',
//   10749: 'Romance',
//   878: 'Science Fiction',
//   10770: 'TV Movie',
//   53: 'Thriller',
//   10752: 'War',
//   37: 'Western'
// } as const;

import ActionImage from '../../public/Images/Action.jpg'
import Adventure from '../../public/Images/adventure.jpg'
import Comedy from '../../public/Images/comedy.jpg'
import Romance from '../../public/Images/romance.jpg';
import Horror from '../../public/Images/horror.jpg';
import Fantasy from '../../public/Images/fantasy.jpg';
import Sci from '../../public/Images/Sci-fi.jpg';
import Animation from '../../public/Images/Animation.jpg';
import type { GenersType } from '../api/types';

export const GENRES : GenersType[] = [
  {title: 'Action' , id: 28 , img: ActionImage},
  {title: 'Adventure' , id: 12 , img: Adventure},
  {title: 'Comedy' , id: 35 , img: Comedy},
  {title: 'Fantasy' , id: 14 , img: Fantasy},
  {title: 'Horror' , id: 27 , img: Horror},
  {title: 'Science Fiction', id: 878 , img: Sci},
  {title: 'Romance' , id: 10749 , img: Romance},
  {title: 'Animation' , id: 16 , img: Animation},
]