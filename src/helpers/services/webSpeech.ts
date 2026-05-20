import { MovieData } from "@/types/MovieData";


const getVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    // voices not ready yet, wait for them
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
  });
};
export const speak = async(
  text: string,
  setIsSpeaking: React.Dispatch<React.SetStateAction<boolean>>
) => {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  const voices = await getVoices(); 

  
  console.log(voices.map(v => `${v.name} | ${v.lang}`));

  const voice = voices.find(v => v.name.includes("Google UK English Female"))
    ?? voices.find(v => v.name.includes("Microsoft Zira"))
    ?? voices.find(v => v.name.includes("Female"))
    ?? voices.find(v => v.lang === "en-GB")
    ?? voices.find(v => v.lang.startsWith("en"));

  if (voice) {
    console.log("Using voice:", voice.name);
    utterance.voice = voice;
  }


  utterance.rate = 1.0;
  utterance.pitch = 1.2;

  utterance.onstart = () => {
    console.log("speaking...");
    setIsSpeaking(true);  
  };
  utterance.onend = () => {
    console.log("done");
    setIsSpeaking(false); 
  };
  utterance.onerror = () => setIsSpeaking(false);

  window.speechSynthesis.speak(utterance);
};

export default async function webSpeech(
  movies: MovieData[] | null,
  setIsSpeaking: React.Dispatch<React.SetStateAction<boolean>
  >,
  transcript:string
) {
  if (!movies) return;
  
  console.log("We got movies and transcript",movies, transcript)

//   const spokenText = movies.length > 0
//     ? `Great news! Found ${movies.length} movies. Top pick: ${movies[0].title}, rated ${movies[0].rating} out of 10. ${movies[0].overview?.slice(0, 100)}. Click to read more!`
//     : `Hmm, couldn't find anything. Try a different search!`;
  if(transcript) speak(transcript, setIsSpeaking);
}