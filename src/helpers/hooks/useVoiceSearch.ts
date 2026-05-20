import axios from "axios";
import { useState, useRef } from "react";

export function useVoiceSearch() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceToQuery, setVoiceToQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const WHISPER_HALLUCINATIONS = [
  "thank you",
  "thank you.",
  "thanks for watching",
  "thanks for watching.",
  "thank you for watching",
  "bye",
  "bye bye",
  "bye.",
  "you",
  "you.",
  "BANG!"
];

  const toggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.requestData(); // flush last chunk
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        setError(null);
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        audioChunksRef.current = [];

        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunksRef.current.push(e.data); // ← guard empty chunks
        };

        mediaRecorder.onstop = async () => {
          setIsProcessing(true);
          try {
            const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });

            if (audioBlob.size < 5000) { // less than ~5kb = basically silence
  setError("Recording too short, please try again");
  return;
}
    
    console.log("chunks count:", audioChunksRef.current.length);
    console.log("blob size:", audioBlob.size); // ← if this is 0, chunks are empty

    if (audioBlob.size === 0) {
      setError("No audio recorded, please try again");
      return;
    }
            const audioFile = new File([audioBlob], "recording.webm", { type: "audio/webm" });

            const formData = new FormData();
            formData.append("audio", audioFile);

           const res = await axios.post("/api/groq-whisper", formData);

      const { transcript } = await res.data.data;
      const cleaned = transcript?.trim().toLowerCase();

if (!cleaned || WHISPER_HALLUCINATIONS.includes(cleaned)) {
  console.log("hallucination detected, ignoring:", transcript);
  setError("Didn't catch that, please try again");
  return;
}
            if (transcript) {
                console.log("voice query is being set")
                setVoiceToQuery(transcript)

            }

          } catch (err) {
            setError("Failed to transcribe audio");
          } finally {
            setIsProcessing(false);
            streamRef.current?.getTracks().forEach(t => t.stop());
          }
        };

        mediaRecorder.start(250);
        setIsRecording(true);

      } catch (err) {
        setError("Microphone access denied");
      }
    }
  };

  return { isRecording, isProcessing, voiceToQuery, toggleRecording, error };
}