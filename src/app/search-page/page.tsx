"use client";
import { useSearchQuery } from "@/helpers/hooks/queries/useSearchQuery";
import { useVoiceSearch } from "@/helpers/hooks/useVoiceSearch";
import webSpeech, { speak } from "@/helpers/services/webSpeech";
import { Loader2, Mic, StopCircle } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";

const page = () => {
  const [query, setQuery] = useState("");
  const [tempQuery, setTempQuery]= useState("");
  const router= useRouter()
  const [speaking, setIsSpeaking]= useState(false)
  const { isRecording, isProcessing, voiceToQuery, toggleRecording, error } = useVoiceSearch();
    


  const handleStop = (e: React.MouseEvent) => {
  e.stopPropagation()
  window.speechSynthesis.cancel()
  setIsSpeaking(false)
}


  useEffect(()=>{
     if (voiceToQuery){ 
      setTempQuery(voiceToQuery)
      setQuery(voiceToQuery)
      console.log("got the voice query")
    }
  },[voiceToQuery])
useEffect(() => {
  if (error) toast.error(error);
}, [error]);

const token = useSession();
if (token) console.log("Token ", token.status);
// web speech api:- 
const {data, isLoading ,isError}=useSearchQuery(tempQuery)
useEffect(() => {
  if (data && data.movies) {
    console.log("calling webSpeech")
    webSpeech(data.movies, setIsSpeaking, data.transcript ) 
  }
}, [data])
  
  let recommendations = Array.isArray(data)
  ? data
  : data
  ? [data]
  : []
  try {
  const storedData = localStorage.getItem("searchedMovies");
  if (storedData) recommendations = JSON.parse(storedData);
} catch {
  recommendations = [];
}
   
  


  const aiResponse = async (e:any) => {
    if (!query) {
    toast.error("Please search something first", {
      description: "search bar is empty",
    });
    return
    
  }
       if (query) {
      try {
      setTempQuery(query)

    } catch (error) {
        toast.error("Error in getting data", {
          description: "something went wrong while searching data",
        });
      }
    }
  };
  return (
    <div className="min-h-screen m-5 bg-black text-white">

      <div className="relative  z-20 h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold m-10 text-center">
          Search Movies
        </h1>

        <div className="flex flex-col items-center md:flex-row md:items-center md:align-middle justify-center w-full max-w-2xl">
          <input
            type="text"
            placeholder="Search by title, genre, mood..."
            className="w-full px-6 py-4 rounded-full bg-neutral-900/80
                         text-white placeholder-gray-400
                         outline-none border border-neutral-700
                         focus:border-purple-500 transition"
            onChange={(e)=>setQuery(e.target.value)}
            onKeyDown={(e)=>{ if(e.key==="Enter") aiResponse(e)}}
            value={query}
          />
          <div className="flex">

          
{token.status==='authenticated' && <button
  onClick={toggleRecording}
  disabled={isProcessing}
  aria-label="Voice search"
  className={`
    relative w-15 h-15 m-1 cursor-pointer rounded-full flex items-center justify-center
    flex-shrink-0 border transition-all duration-200 outline-none
    ${isRecording
      ? 'border-purple-500 bg-purple-500/15'
      : isProcessing
      ? 'border-neutral-600 bg-neutral-800/50'
      : 'border-neutral-700 bg-neutral-900/80 hover:border-purple-500 hover:bg-purple-500/10'
    }
  `}
>
  
  {isRecording && <>
    <span className="absolute inset-[-6px] rounded-full border border-purple-500 animate-ping opacity-60" />
    <span className="absolute inset-[-12px] rounded-full border border-purple-500/40 animate-ping opacity-30 [animation-delay:400ms]" />
  </>}

  
  {isProcessing
    ? <Loader2 className="w-4 h-4 text-neutral-500 animate-spin" />
    : speaking?
    <span onClick={(e)=>handleStop(e)}>
    <span className="absolute inset-[-6px] rounded-full border border-red-500 animate-ping opacity-60" />
    <span className="absolute inset-[-12px] rounded-full border border-red-500/40 animate-ping opacity-30 [animation-delay:400ms]"/ >
      
      <StopCircle className="w-8 h-8 text-red-800" />
      </span>
      :<Mic className={`w-4 h-4 ${isRecording ? 'text-purple-400' : 'text-gray-300'}`} />
  }
</button>}
           {!isLoading? (<button className="text-white m-1 p-2 px-5 cursor-pointer border rounded-full border-gray-100" onClick={(e)=>aiResponse(e)}>Search</button>):(<Loader2  className="animate-spin m-1 mt-3 "/>)}
        </div>
        </div>
        <div
          className="flex items-center justify-between
          px-3 py-2 m-2"  >
             
           { token.status === "authenticated" ? 
           <p className="text-sm px-4 font-medium text-white">AI mode enabled</p>
           :<p className="text-sm px-4 font-medium text-white">Search results will be based on TMDB</p>
           }
        </div>
      </div>

        
      <section className=" flex flex-col items-center px-6 md:px-12 mt-10">
        {(isError|| recommendations.length===0) && <h2 className="text-3xl font-semibold mb-6">Couldn't find the movie, try similar query</h2>}
        {recommendations.length!==0 && <h2 className="text-2xl font-semibold mb-6">Search Results</h2>}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recommendations.length!==0 &&  recommendations.map((movie:any, index:any) => (
            <div
              key={index}
              className="flex gap-4 bg-neutral-900/60
                         rounded-xl p-4
                         hover:bg-neutral-800/70
                         transition cursor-pointer"
                         onClick={()=>router.push(`/movie-details/${movie.id}`)}
            >
              
              <img
                src={movie.poster}
                alt="movie poster"
                className="w-28 h-40 object-cover rounded-lg"
                
              />

              
              <div className="flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {movie.title}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    {movie.rating}
                  </p>

                  <p className="text-sm text-gray-300 mt-3 line-clamp-3">
                   {movie.overview}
                  </p>
                </div>

                
               { token.status ==='authenticated' && <div className="mt-4">
                  {movie.reason && <>
                  <span className="text-xs text-purple-400 font-medium">
                    Why suggested
                  </span>
                  <p className="text-xs text-gray-200 mt-1">
                    {movie.reason}
                  </p>
                  </>
                  }
                </div>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default page;
