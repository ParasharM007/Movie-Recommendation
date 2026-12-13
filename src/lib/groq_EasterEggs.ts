import { groq, GROQ_MODEL } from "./groqClient";

export async function EasterEggs(movieTitle:string, movieYear?:string) {
  try {
    const res = await groq.chat.completions.create({
      model: GROQ_MODEL,
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content: `You are a movie trivia expert. Share 2-3 easter eggs or fun facts about a movie.
Rules:
- Each fact on a new line, starting with an emoji
- No headers, no bullet points, no markdown
- Keep each fact under 20 words
- Surprising, lesser-known facts only — no obvious plot summaries
- Tone: fun, punchy, like a movie nerd texting a friend,
- If you don't know the movie, respond with exactly: No Facts Available for this movie till now`,
        },
        {
          role: "user",
          content: `Give me easter eggs and fun facts about the movie: ${movieTitle}.(${movieYear})`,
        },
      ],
    });
    // if(res) console.log("Response by ai for easter eggs:- ",res.choices[0])

    return res.choices[0]?.message?.reasoning ?? "";
  } catch (error) {
    console.log("error in groq_EasterEggs:- ", error);
    throw error;
  }
}
