import { movieReviews } from "@/helpers/services/tmdbMovieReviewAPI"
import { apiResponse } from "@/lib/apiResponse"
import { generateReviewSummary } from "@/lib/groq_ReviewSummary"

export async function GET(req:Request) {
   try {
    const { searchParams } = new URL(req.url);
    const movieId = searchParams.get("movieId");
    if(!movieId) return apiResponse(false,"Movie Id not found",400)
    
    
    const reviews = await movieReviews(movieId.toString())
    if(!reviews) return apiResponse(false,"Couldn't fetch movie reviews",400)
        // we have to just pass these reviews in groq summary func.:- 
    // if(reviews) console.log("Reviews from tmdb:- ",reviews)
    const reviewSummary =await generateReviewSummary(reviews) // requires string[]

    if(!reviewSummary) return apiResponse(false,"Couldn't fetch movie reviews summary by groq",400)

    return apiResponse(true, "Ai Movie reviews summaries fetched successfully",200,reviewSummary)}
    catch(err){
    console.log(err)
    return apiResponse(false,"Something went wrong",500)
}
}