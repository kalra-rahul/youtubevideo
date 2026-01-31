//CHUNK 5 — STOCK VIDEO

import axios from "axios";
import fs from "fs";

export async function downloadStockVideo() {
  const res = await axios.get(
    "https://api.pexels.com/videos/search?query=india&per_page=1",
    { headers: { Authorization: process.env.PEXELS_KEY } }
  );

  const videoUrl = res.data.videos[0].video_files[0].link;

  const stream = await axios.get(videoUrl, { responseType: "stream" });
  stream.data.pipe(fs.createWriteStream("output/video.mp4"));

  return new Promise(resolve => {
    stream.data.on("end", resolve);
  });
}