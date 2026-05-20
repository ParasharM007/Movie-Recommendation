
import { MovieData } from "@/types/MovieData";
import { useQuery } from "@tanstack/react-query"
import axios, { AxiosResponse } from "axios";

export type Response={
    movies:MovieData[] | null,
    transcript:string
}
const fetchSearchQuery=async(q:string):Promise<Response>=>{
    const res: AxiosResponse = await axios.get(
        `/api/search-movie?query=${q}`,
      );
        
       if(res.data.data) console.log("Res for tmdb search:- ",res.data.data) 
       const value:Response = res.data.data?? [];

       if(value){
    localStorage.setItem("searchedMovies",JSON.stringify(value.movies))
   }
       return value

}
export const useSearchQuery=(query:string)=>{
    return useQuery({
        queryKey:['searchQuery',query],
        queryFn:()=>fetchSearchQuery(query),
        enabled:!!query,
        retry:1,
        refetchOnWindowFocus:false
    })
}