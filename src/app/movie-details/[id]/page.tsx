"use client";

import  { useEffect, useMemo, useState } from "react";
import { Egg, Loader2, Play, RefreshCcw, Sparkles, Star } from "lucide-react";
import { useParams } from "next/navigation";

import { Heart, Check, Plus } from "lucide-react";
import { useFetchMovie } from "@/helpers/hooks/queries/useFetchMovie";
import { useUpdateUserTaste } from "@/helpers/hooks/mutation/useUpdateUserTaste";
import poster from '../../../../public/image/poster_unavailable.png'
import { useFetchMovieReviewSummary } from "@/helpers/hooks/queries/useFetchReviewSummary";
import { useFetchEasterEggs } from "@/helpers/hooks/queries/useFetchEasterEggs";
import { EasterEggModal } from "@/helpers/EasterEggsModal";
import {  useQueryClient } from "@tanstack/react-query";

export default function MovieDetailsPage() {
  // const [Id, setId] = useState<string>(""); // default: Avengers Infinity War :-299536
  // const [isLoadingReview, setIsLoadingReview] = useState(false);
  const [fetchMovieReviewSummary, setFetchMovieReviewSummary]= useState(false)
  const [fetchMovieFacts, setFetchMovieFacts] = useState(false)
  const [easterModalOpen, setIsEasterModalOpen] = useState(false)
  const queryClient = useQueryClient()

  
  
  
  const { id } =useParams<{ id: string }>();
  if(!id){
    return <h1>Couldn't find movie id</h1>
  }

  
  const cached:string | undefined = queryClient.getQueryData(['movie-review-summary', id])
  if(cached) {
console.log("Cached ",cached)
  }

   const { mutate } =useUpdateUserTaste()
   const { data, error, isError , isLoading } = useFetchMovie(id)
   const movie = data?.data?.movie;
          const videos = data?.data?.videos?.results;
          const credits = data?.data?.credits;
   const movieYear = movie?.release_date?.split("-")[0] ?? "";
  const {data:reviewSummary, isFetching:isFetchingReview, isError:isErrorReview, refetch:refetchMovieSummary} = useFetchMovieReviewSummary(id,{enabled:fetchMovieReviewSummary}  )
  const {data: facts, isFetching:isFetchingFacts, isError:isErrorFacts, refetch:refetchFacts} = useFetchEasterEggs(movie?.id,movie?.title ?? movie?.original_title,
    movieYear,
    {enabled: !!movie && fetchMovieFacts})


  


 const handleMovieSummary = () => {
  setFetchMovieReviewSummary(true)
}

useEffect(() => {
  setIsEasterModalOpen(false)
  setFetchMovieFacts(false)
}, [movie?.title])
const handleMovieFacts=async(title:string)=>{
    setFetchMovieFacts(true)
    setIsEasterModalOpen(true)
    // await queryClient.invalidateQueries({
    //   queryKey:['movie-facts',title]
    // })
  
}


// useEffect(()=>{
//  if(facts){
//   setIsEasterModalOpen(true)
//  }
// },[facts])



  const trailerLinks = useMemo(() => {
    if (!videos?.length) return [];

    return videos
      .filter((v:any) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"))
      .slice(0, 3);
  }, [videos]);

  if(trailerLinks )console.log("Trailer ",trailerLinks)

  const bgImage =
    movie?.backdrop_path
      ? (`https://image.tmdb.org/t/p/original${movie.backdrop_path}`)
      : (movie?.poster_path
      ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
      : poster.src);

  return (
    <div className="min-h-screen text-white bg-black relative">
      
      {bgImage ? (
        <div
          className="fixed inset-0 -z-10"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ) : null }

      
      <div className="fixed inset-0 -z-10 bg-black/70" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-t from-black via-black/50 to-black/10" />

      <main className="mx-auto max-w-5xl px-4 py-10">
        
        
        {isError ? (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">
            {error.response?.data?.message || 'Error occured while fetching movie'} 
          </div>
        ) : null}

        
        {isLoading? (
          <div className="flex"><p className="text-white/70">Loading movie details... </p> <Loader2 className="animate-spin mx-3"/></div>
        ) : movie ? (
          <section className="grid grid-cols-1 gap-8 md:grid-cols-[380px_1fr]">
            
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
              <img
                src={
                  movie?.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : poster.src
                }
                alt={movie?.title}
                className="w-full h-full object-cover"
              />
            </div>

            
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{movie?.title}</h1>

              <p className="mt-2 text-sm text-white/60">
                {movie?.release_date || "—"} • {movie?.original_language?.toUpperCase() || "—"}
              </p>

              
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Star className="h-4 w-4 text-yellow-300" />
                <span className="font-semibold">{movie?.vote_average || "—"}</span>
                <span className="text-white/60 text-sm">({movie?.vote_count || 0} votes)</span>
              </div>

              
<div className="mt-5 flex flex-wrap gap-3">
  
  
  <button 
  onClick={()=>mutate({
    action:'add',
    field:'favorites',
    data:id
  })}
  className="flex items-center gap-2 rounded-full cursor-pointer border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm hover:bg-red-500/20 transition">
    <Heart className="h-4 w-4 text-red-400" />
    Favourite
  </button>

  
  <button
  onClick={()=>mutate({
    action:'add',
    field:'alreadyWatched',
    data:id
  })}
  className="flex items-center gap-2 rounded-full cursor-pointer border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm hover:bg-green-500/20 transition">
    <Check className="h-4 w-4 text-green-400" />
    Watched
  </button>

  
  <button 
  onClick={()=>mutate({
    action:'add',
    field:'watchlist',
    data:id
  })}
  className="flex items-center gap-2 rounded-full cursor-pointer border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm hover:bg-blue-500/20 transition">
    <Plus className="h-4 w-4 text-blue-400" />
    Watchlist
  </button>


  

</div>

              
              <div className="mt-5 flex flex-wrap gap-2">
                {(movie?.genres || []).map((g: any) => (
                  <span
                    key={g.id}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                  >
                    {g.name}
                  </span>
                ))}
              </div>

              
              <div className="mt-7">
                <h2 className="text-lg font-semibold">Overview</h2>
                <p className="mt-2 text-sm leading-7 text-white/75">
                  {movie?.overview || "No overview available."}
                </p>
              </div>

          
<div className="mt-7">
 {!isErrorReview && <div className="flex">
   <h2 className="text-lg font-semibold">AI Review Summary</h2>
   {cached && <span className="cursor-pointer m-1 mx-3 hover:text-purple-500" onClick={() => refetchMovieSummary()}>
       <div className={isFetchingReview ? 'animate-spin' : ''}>
    <RefreshCcw size={20} />
  </div>
    </span>}
  </div>}
  
  {!reviewSummary && !isFetchingReview && (
    <button
      onClick={handleMovieSummary}
      className="mt-3 flex items-center gap-2 cursor-pointer rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm hover:bg-purple-500/20 transition"
    >
      <Sparkles className="h-4 w-4 text-purple-400" />
      Generate Review Summary
    </button>
  )}

  {isFetchingReview && (
    <div className="mt-3 flex items-center gap-2 text-sm text-white/60">
      <Loader2 className="h-4 w-4 animate-spin" />
      Analyzing reviews...
    </div>
  )}
 {isErrorReview && (
  <div className="mt-3 flex items-center gap-2 text-sm text-red-400">
    Error in review summary
   <span className="cursor-pointer m-1 mx-3 hover:text-white" onClick={() => refetchMovieSummary()}>
       
    <RefreshCcw size={20} />
  
    </span>
  </div>
)}
   
  {reviewSummary && !isFetchingReview && !isErrorReview &&  (
    <div className="mt-3 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4">
      <p className="text-sm leading-7 text-white/75">{reviewSummary}</p>
    </div>
  )}
</div>


<div className="mt-7">
  <h2 className="text-lg font-semibold">Easter Egg & Facts</h2>
  
  {!isFetchingFacts && (
    <button
      onClick={()=>handleMovieFacts(movie?.title)}
      className="mt-3 flex items-center gap-2 cursor-pointer rounded-full border border-pink-500/30 bg-purple-500/10 px-4 py-2 text-sm hover:bg-purple-500/20 transition"
    >
      <Egg className="h-4 w-4 text-pink-300" />
      Get easter egg
    </button>
  )}

  {/* {isFetchingFacts && (
    <div className="mt-3 flex items-center gap-2 text-sm text-white/60">
      <Loader2 className="h-4 w-4 animate-spin" />
      Fetching Easter eggs...
    </div>
  )} */}
 {/* {isErrorFacts && (
  <div className="mt-3 flex items-center gap-2 text-sm text-red-400">
    Error in fetching facts
    <span className="cursor-pointer m-1 mx-3 hover:text-white" onClick={() => refetchFacts()}>
       
    <RefreshCcw size={20} />
  
    </span>
  </div>
)} */}
{
  easterModalOpen && <EasterEggModal
  isOpen={easterModalOpen}
  isFetching={isFetchingFacts} 
  isError={isErrorFacts}
  facts={facts??[]} 
  movieYear={movieYear}
  onClose={()=>setIsEasterModalOpen(false)} 
  onRefresh={refetchFacts}
  movieTitle={movie.title}
  />
  
}
   
 
</div>

              
              <div className="mt-8">
                <h2 className="text-lg font-semibold">Trailers</h2>

                {trailerLinks.length ? (
                  <div className="mt-3 space-y-3">
                    {trailerLinks.map((v: any) => (
                      <button
                        key={v.id}
                        onClick={() =>
                          window.open(`https://www.youtube.com/watch?v=${v.key}`, "_blank")
                        }
                        className="w-full flex items-center justify-between cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10"
                      >
                        <div className="text-left">
                          <p className="text-sm font-semibold line-clamp-1">{v.name}</p>
                          <p className="text-xs text-white/60">{v.type}</p>
                        </div>

                        <div className="rounded-full border border-white/10 bg-white/5 p-2">
                          <Play className="h-4 w-4" />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-white/60">No trailers found.</p>
                )}
              </div>
            </div>
          </section>
        ) : (
          <p className="text-white/60">No movie data.</p>
        )}
      </main>
    </div>
  );
}
