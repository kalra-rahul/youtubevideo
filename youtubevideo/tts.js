//CHUNK 4 — TEXT TO SPEECH

import fs from "fs";
import axios from "axios";
import googleTTS from "google-tts-api";

export async function generateVoice(text) {
  const url = googleTTS.getAudioUrl(text, {
    lang: "en-IN",
    slow: false,
    host: "https://translate.google.com",
  });

  const response = await axios.get(url, { responseType: "stream" });
  response.data.pipe(fs.createWriteStream("output/audio.mp3"));

  return new Promise(resolve => {
    response.data.on("end", resolve);
  });
}