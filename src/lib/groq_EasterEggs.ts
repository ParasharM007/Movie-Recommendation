import { groq, GROQ_MODEL } from "./groqClient";

export async function EasterEggs(movieTitle:string, movieYear?:string) {
  try {
    const res = await groq.chat.completions.create({
      model: GROQ_MODEL,
      max_tokens: 2048,
      reasoning_effort:'low',
      messages: [
        {
          role: "system",
          content: `You are a movie trivia expert. Share 2-3 easter eggs or fun facts about a movie.
Rules:
- Return ONLY a valid JSON array of strings, each starting with an emoji: ["🎬 Fact 1", "🍿 Fact 2"]
- No headers, no bullet points, no markdown
- Keep each fact under 20 words
- Surprising, lesser-known facts only — no obvious plot summaries
- Tone: fun, punchy, like a movie nerd texting a friend,
- If you don't know the movie, return an empty JSON array: []`,
        },
        {
          role: "user",
          content: `Give me easter eggs and fun facts about the movie: ${movieTitle}.(${movieYear})`,
        },
      ],
    });

    const rawContent = res.choices[0]?.message?.content;
    if (!rawContent) return [];

    const cleaned = rawContent
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const facts = JSON.parse(cleaned);

    return Array.isArray(facts) ? facts : [];
  
    // if(res) console.log("Response by ai for easter eggs:- ",res.choices[0].message)
    //   const facts = await JSON.parse(res.choices[0]?.message?.content )

    // // return res.choices[0]?.message?.content ?? "";
    // return facts
  } catch (error) {
    console.log("error in groq_EasterEggs:- ", error);
    throw error;
  }
}
