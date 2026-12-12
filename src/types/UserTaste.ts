export type UserTasteInput  = {
  userId?:string,
  email?:string ,
  likedGenres: string[];
  favorites: string[];
  alreadyWatched: string[];
  watchlist: string[];
};