//CHUNK 6 — MERGE VIDEO

import { exec } from "child_process";

export function mergeVideo() {
  return new Promise((resolve, reject) => {
    exec(
      `ffmpeg -y -i output/video.mp4 -i output/audio.mp3 -c:v copy -c:a aac output/final.mp4`,
      err => (err ? reject(err) : resolve())
    );
  });
}