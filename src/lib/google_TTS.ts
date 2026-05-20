// import { MovieData } from "@/types/MovieData";
// import axios from "axios";

// export default async function googleTTS(movies:MovieData[]){


//     const top = movies[0];
//     const sanitize = (str: string) =>
//   str
//     ?.replace(/&/g, "&amp;")
//     ?.replace(/</g, "&lt;")
//     ?.replace(/>/g, "&gt;")
//     ?.replace(/"/g, "&quot;") ?? "";


// const spokenText = movies.length > 0
//   ? `Great news! Found ${movies.length} movies. Top pick: ${movies[0].title}, rated ${movies[0].rating} out of 10. ${movies[0].overview?.slice(0, 100)}. Click to read more!`
//   : `Hmm, couldn't find anything. Try a different search!`;

//     const sanitized = sanitize(spokenText)

    

// try {
//   const response = await axios.post(
//     `https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM`, // Rachel voice
//     {
//       text:sanitized,
//       model_id: "eleven_flash_v2_5",  // fastest + cheapest credits
//       voice_settings: {
//         stability: 0.5,
//         similarity_boost: 0.75,
//       },
//     },
//     {
//       headers: {
//         "xi-api-key": process.env.ElevenLabs_TTS_API_KEY,
//         "Content-Type": "application/json",
//       },
//       responseType: "arraybuffer",  // audio comes back as binary
//     }
//   );

//   // convert to base64 to send to frontend
//   const base64 = Buffer.from(response.data).toString("base64");
//   return Response.json({ audio: base64 });
// }

//  catch (error: any) {
//   console.error("TTS error status:", error.response?.status);
//   console.error("TTS error message:", Buffer.from(error.response?.data).toString("utf-8"));
//   console.error("TTS raw error:", error.message);
//   return error
// }
// }


// import { MovieData } from "@/types/MovieData";

// export default async function azureTTS(movies: MovieData[]) {
//   const spokenText = movies.length > 0
//     ? `Great news! Found ${movies.length} movies. Top pick: ${movies[0].title}, rated ${movies[0].rating} out of 10. ${movies[0].overview?.slice(0, 100)}. Click to read more!`
//     : `Hmm, couldn't find anything. Try a different search!`;

//   const ssml = `
//     <speak version='1.0' xml:lang='en-US'>
//       <voice name='en-US-JennyNeural'>
//         ${spokenText}
//       </voice>
//     </speak>`;

//   const token = await getAzureToken();

//   try {
//     const response = await fetch(
//       `https://${process.env.AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`,
//       {
//         method: "POST",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/ssml+xml",
//           "X-Microsoft-OutputFormat": "audio-16khz-128kbitrate-mono-mp3",
//         },
//         body: ssml,
//       }
//     );

//     const arrayBuffer = await response.arrayBuffer();
//     const base64 = Buffer.from(arrayBuffer).toString("base64");
//     return Response.json({ audio: base64 });

//   } catch (error: any) {
//     console.error("TTS error:", error.message);
//     return error;
//   }
// }

// async function getAzureToken() {
//   const res = await fetch(
//     `https://${process.env.AZURE_REGION}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,
//     {
//       method: "POST",
//       headers: {
//         "Ocp-Apim-Subscription-Key": process.env.AZURE_TTS_KEY!,
//       },
//     }
//   );
//   return res.text();
// }