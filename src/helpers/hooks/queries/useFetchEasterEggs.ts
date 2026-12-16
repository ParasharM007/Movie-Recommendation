import { ErrorType } from "@/types/ErrorType";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

 
   const fetchMovieFacts=async(id:string, title:string,year:string):Promise<string[]>=>{
     const res = await axios.get(`/api/movie-easter-eggs`, {
    params: {
      title: title,
      movieYear:year 
    }
  });
  // console.log("Response in frotend :- ",res.data.data)
    // const sanitized= res.data.data.split('\n\n').filter(Boolean) ?? []
    const sanitized = res.data.data
    if(sanitized.length>0) localStorage.setItem(`facts-${id}`,JSON.stringify(sanitized))
    return sanitized
  }
export const useFetchEasterEggs = (id:string,title:string, year:string,{enabled}:{enabled:boolean})=>{
  const getCachedData=():string[] | undefined=>{
    try {
      const cachedFacts= localStorage.getItem(`facts-${id}`)
    if(cachedFacts) {
       return JSON.parse(cachedFacts) 
    }
  } catch(e) {
    console.error("Invalid JSON", e)
    return 
  } 

  }

    return useQuery<string[],AxiosError<ErrorType>>({
    queryKey: ["movie-facts", title],
    queryFn: ()=>fetchMovieFacts(id ,title, year),
    enabled: enabled?? true,
    refetchOnWindowFocus: false,
    retry:1,
    initialData:getCachedData
  })
    
}