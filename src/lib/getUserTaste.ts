import { UserTasteInput } from "@/types/UserTaste";
import { UserTasteModel } from "../model/UserTaste.model";


export async function getUserTaste(userId?:string, email?:string): Promise<UserTasteInput> {
  const identifier = userId || email
  console.log("Identifier:-  ",identifier)
  const doc = await UserTasteModel
    .findOne({ identifier})
    .lean<{
      userId?: string;
      email?:string;
      likedGenres?: string[];
      favorites?: string[];
      alreadyWatched?: string[];
      watchlist?: string[];
    } | null>();

  return {
    userId: doc?.userId,
    email: doc?.email,
    likedGenres: doc?.likedGenres ?? [],
    favorites: doc?.favorites ?? [],
    alreadyWatched: doc?.alreadyWatched ?? [],
    watchlist: doc?.watchlist ?? []
  };
}





// import { UserTasteInput } from "@/types/UserTaste";
// import { UserTasteModel } from "../model/UserTaste.model";


// export async function getUserTaste(userId: string): Promise<UserTasteInput> {
//   const doc = await UserTasteModel
//     .findOne({ userId })
//     .lean<{
//       userId: string;
//       likedGenres?: string[];
//       favorites?: string[];
//       alreadyWatched?: string[];
//       watchlist?: string[];
//     } | null>();

//   return {
//     userId,
//     likedGenres: doc?.likedGenres ?? [],
//     favorites: doc?.favorites ?? [],
//     alreadyWatched: doc?.alreadyWatched ?? [],
//     watchlist: doc?.watchlist ?? []
//   };
// }
