import { ErrorType } from "@/types/ErrorType";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

 
   const fetchMovieReviewSummary=async(movieId:string):Promise<string>=>{
     const res = await axios.get(`/api/movie-review-summary`, {
    params: { 
      movieId: movieId 
      // movieId:null
    }
  });
  const summary:string = res.data.data
    if(summary) localStorage.setItem('movie-summary',summary)
    return summary;
  }
export const useFetchMovieReviewSummary = (id:string,{enabled}:{enabled:boolean})=>{

const initialSummary = localStorage.getItem('movie-summary')


    return useQuery<string,AxiosError<ErrorType>>({
    queryKey: ["movie-review-summary", id],
    queryFn: ()=>fetchMovieReviewSummary(id),
    enabled: enabled?? true,
    refetchOnWindowFocus: false,
    retry:1,
    initialData:initialSummary ?? undefined
  })
    
}