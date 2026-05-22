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
  
    if(summary) localStorage.setItem(`movie-summary-${movieId}`,summary)
    return summary;
  }
export const useFetchMovieReviewSummary = (id:string,{enabled}:{enabled:boolean})=>{


const getCachedSummary=():string | undefined=>{
    try {
      const initialSummary= localStorage.getItem(`movie-summary-${id}`)
    if(initialSummary) {
       return initialSummary
    }
  } catch(e) {
    console.error("Invalid JSON", e)
    return 
  } 

  }




    return useQuery<string,AxiosError<ErrorType>>({
    queryKey: ["movie-review-summary", id],
    queryFn: ()=>fetchMovieReviewSummary(id),
    enabled: enabled?? true,
    refetchOnWindowFocus: false,
    retry:1,
    initialData:getCachedSummary ?? undefined
  })
    
}