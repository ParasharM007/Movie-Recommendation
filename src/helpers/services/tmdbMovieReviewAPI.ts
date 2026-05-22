import axios from "axios";
export async function movieReviews(movieId:string) {
    let TMDB_BASE_URL = process.env.TMDB_BASE_URL;
    
    try{
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/${movieId}/reviews`,
    {
      params: {
        api_key: process.env.TMDB_API_KEY,
        page: 1,

        language: "en-US",
      },
    },
  );

  if(data) console.log("Movie Review data:-  " ,data)

  if (!data.results || data.results.length === 0) {
  return data.results;
}
    let temp= Array.isArray(data.results)? data.results: [data.results]
    const reviews = temp.map((item:any)=> {
        return item.content
    .replace(/\r\n/g, ' ')  // remove line breaks
    .replace(/\s+/g, ' ')   // collapse multiple spaces
    .trim()
    })
    console.log("Review content:- ",reviews)
    return reviews
}

catch(err){
    console.log(err)
    throw err
}
  
}
