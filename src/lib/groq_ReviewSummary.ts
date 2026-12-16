import { groq, GROQ_MODEL } from "./groqClient";

export async function generateReviewSummary(reviews: string[]): Promise<string> {
  if (reviews.length === 0 || !reviews) {
  return "No reviews available on TMDB for this movie till now.";
}
  try{
    const res = await groq.chat.completions.create({
    model: GROQ_MODEL,
    max_tokens: 1500,
   messages: [
    {
      role: "system",
      content: `You summarize movie reviews in 1-2 sentences.
Rules:
- Plain text only, no markdown
- Start DIRECTLY with the summary — no preamble like "Here is..." or "Sure!" or numbering
- One combined summary, not per-review`,
    },
    {
      role: "user",
      content: `Summarize these reviews: ${reviews.join(" | ")}`,
    },
  ],
  });

  return res.choices[0]?.message?.content ?? "";}
  catch(err:any){
    console.log(err)
    throw err
}
}