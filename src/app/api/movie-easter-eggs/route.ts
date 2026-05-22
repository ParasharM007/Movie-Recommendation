import { apiResponse } from "@/lib/apiResponse"
import { EasterEggs } from "@/lib/groq_EasterEggs";


export async function GET(req:Request) {
   try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get("title");
    const movieYear = searchParams.get('movieYear')
    if(!title) return apiResponse(false,"Title not found",400)
    if(!movieYear) console.log("Movie year not found")
    
    
    const facts = await EasterEggs(title.toString(),movieYear?.toString())
    if(!facts) return apiResponse(false,"Couldn't fetch movie facts",400)


    return apiResponse(true, "Ai Movie easter eggs fetched successfully",200,facts)}
    catch(err){
    console.log(err)
    return apiResponse(false,"Something went wrong",500)
}
}