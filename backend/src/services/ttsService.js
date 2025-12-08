// backend/src/services/ttsService.js
import textToSpeech from "@google-cloud/text-to-speech";
import fs from "fs";
import path from "path";
import { promisify } from "util";

const client = new textToSpeech.TextToSpeechClient();
const writeFile = promisify(fs.writeFile);

export const textToSpeechService = async (text, outputPath) => {
  try {
    const request = {
      input: { text },
      voice: {
        languageCode: "en-US",
        ssmlGender: "NEUTRAL",
      },
      audioConfig: {
        audioEncoding: "MP3",
      },
    };

    const [response] = await client.synthesizeSpeech(request);
    await writeFile(outputPath, response.audioContent, "binary");
    
    return {
      success: true,
      path: outputPath,
    };
  } catch (error) {
    console.error("TTS Error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};

