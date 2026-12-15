<<<<<<< HEAD
import { apiRequest } from "../../lib/api-client";
=======
import { apiRequest } from "../../api/client";
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

export interface TranscriptionResult {
  transcript: string;
  language: string;
}

export function transcribeDiaryAudio(
  idToken: string,
  audio: Blob,
  fileName = "diary-entry.webm",
): Promise<TranscriptionResult> {
  const form = new FormData();
  form.append("audio", audio, fileName);
  return apiRequest<TranscriptionResult>("/speech/transcribe", {
    method: "POST",
    idToken,
    body: form,
  });
}
