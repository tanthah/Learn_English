
// backend/src/services/sttService.js
import speech from "@google-cloud/speech";
import fs from "fs";

const client = new speech.SpeechClient();

export const speechToTextService = async (audioPath) => {
  try {
    const file = fs.readFileSync(audioPath);
    const audioBytes = file.toString("base64");

    const audio = {
      content: audioBytes,
    };

    const config = {
      encoding: "MP3",
      sampleRateHertz: 16000,
      languageCode: "en-US",
      enableAutomaticPunctuation: true,
    };

    const request = {
      audio,
      config,
    };

    const [response] = await client.recognize(request);
    const transcription = response.results
      .map(result => result.alternatives[0].transcript)
      .join("\n");

    return {
      success: true,
      transcript: transcription,
    };
  } catch (error) {
    console.error("STT Error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};