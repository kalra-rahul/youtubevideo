import { YoutubeTranscript } from 'youtube-transcript';

export async function getTranscript(videoId) {
  try {
    console.log(`Fetching transcript for: ${videoId}`);
    
    // 1. Try fetching without a language constraint first
    // This allows the library to grab the default (often auto-generated)
    let transcript = await YoutubeTranscript.fetchTranscript('https://www.youtube.com/watch?v=maErCzo1kWQ');

    // 2. If that fails or is empty, try forcing 'hi'
    if (!transcript || transcript.length === 0) {
        console.log("Default failed, retrying with 'hi' specifically...");
        transcript = await YoutubeTranscript.fetchTranscript(videoId, { lang: 'hi' });
    }

    if (!transcript || transcript.length === 0) {
        return null;
    }

    console.log("--Success-- Data length:", transcript.length);
    return transcript.map(t => t.text).join(' ');

  } catch (error) {
    // 3. Catch the specific error where no transcript exists
    if (error.message.includes("Could not find transcript")) {
        console.error("❌ This video does not have any captions/transcript enabled.");
    } else {
        console.error("Transcript Error:", error.message);
    }
    return null;
  }
}