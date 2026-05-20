import { apiResponse } from "@/lib/apiResponse";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  const formData = await req.formData();
  const audioFile = formData.get("audio") as File;

   if (!audioFile || audioFile.size === 0) {
      return Response.json({ error: "No audio received" }, { status: 400 });
    }

  
  const transcription = await groq.audio.transcriptions.create({
    file: audioFile,
    model: "whisper-large-v3",
    language: "en",            // optional but faster
    response_format: "text",   
  });
  const transcript=transcription.toString()?.trim().replace(/\.+$/, "");
  return apiResponse(true,"Voice transcription fetched successfully!",200,{
    transcript:transcript
  })
}