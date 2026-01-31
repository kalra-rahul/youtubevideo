// CHUNK 7 — MAIN RUNNER
import express from "express";
import dotenv from "dotenv";
dotenv.config();

// Assuming these are your custom modules
import { getTranscript } from "./transcript.js";
import { modifyScript } from "./scriptModifier.js";
import { generateVoice } from "./tts.js";
import { downloadStockVideo } from "./stockVideo.js";
import { mergeVideo } from "./merge.js";

const app = express();
const PORT = process.env.PORT || 3000;

// The video URL from your snippet
const YT_URL = "https://www.youtube.com/watch?v=maErCzo1kWQ";

/**
 * Extracts video ID from standard YouTube URL
 * Handles: https://www.youtube.com/watch?v=ID
 */
function extractVideoId(url) {
  const urlParams = new URL(url).searchParams;
  return urlParams.get("v");
}

async function run() {
  try {
    const videoId = extractVideoId(YT_URL);
    if (!videoId) throw new Error("Invalid YouTube URL");

    console.log(`Extracting transcript for ID: ${videoId}...`);
    const transcript = await getTranscript(videoId);

    console.log('--test transcript fetched--', transcript ? "Success" : "Failed");

    // --- Processing Steps (Uncomment as needed) ---
    // console.log("Modifying script...");
    // const finalScript = await modifyScript(transcript);

    // console.log("Generating voice...");
    // await generateVoice(finalScript);

    console.log("Downloading stock video...");
    await downloadStockVideo();

    // console.log("Merging...");
    // await mergeVideo();

    console.log("✅ DONE: output/final.mp4");
  } catch (error) {
    console.error("❌ Error in run execution:", error.message);
  }
}

// Start the Express server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    
    // Trigger the main logic
    run();
});