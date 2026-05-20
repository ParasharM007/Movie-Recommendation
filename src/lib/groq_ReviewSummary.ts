import { groq, GROQ_MODEL } from "./groqClient";

export async function generateReviewSummary(reviews: string[]): Promise<string> {
  try{
    const res = await groq.chat.completions.create({
    model: GROQ_MODEL,
    max_tokens: 150,
    messages: [{
      role: "user",
      content: `Summarize these movie reviews in 1-2 sentences, plain text only: ${reviews.join(" | ")}`
    }]
  });

  return res.choices[0]?.message?.content ?? "";}
  catch(err:any){
    console.log(err)
    throw err
}
}