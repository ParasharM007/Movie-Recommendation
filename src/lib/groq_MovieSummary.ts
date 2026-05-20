import { groq, GROQ_MODEL } from "./groqClient";
import { MovieData } from "@/types/MovieData";

export async function generateMovieSummary(movies: MovieData[]): Promise<string> {
  if (!movies?.length) return "Couldn't find anything. Try a different search!";

  const top3 = movies.slice(0, 3).map(m => ({
    title: m.title,
    rating: m.rating,
    overview: m.overview?.slice(0, 100),
  }));
  console.log("Top3 for summary:- ",top3)
  const res = await groq.chat.completions.create({
    model: GROQ_MODEL,
    max_tokens: 300,
    messages: [{
      role: "user",
      content: `Generate a short friendly spoken announcement (2-3 sentences, no markdown) for these movies: ${JSON.stringify(top3)}. Add 'click to read more' at last of your announcement`
    }]
  });

  return res.choices[0]?.message?.content ?? "Here are your results!";
}