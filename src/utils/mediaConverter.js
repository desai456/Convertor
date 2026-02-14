import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

let ffmpeg = null;

const loadFFmpeg = async () => {
  if (ffmpeg) return ffmpeg;

  ffmpeg = new FFmpeg();
  
  // We need to load the core suitable for the environment
  // This is a complex part with Vite and Headers.
  // For now, we assume simple loading from CDN or local if valid.
  // Note: This requires SharedArrayBuffer support in headers (configured in vite.config.js)
  
  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
  
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  });
  
  return ffmpeg;
};

export const convertMedia = async (file, toFormat) => {
  const ffmpegInstance = await loadFFmpeg();
  const { name } = file;
  
  await ffmpegInstance.writeFile(name, await fetchFile(file));
  
  const outputName = `output.${toFormat}`;
  
  // Basic conversion command
  await ffmpegInstance.exec(['-i', name, outputName]);
  
  const data = await ffmpegInstance.readFile(outputName);
  
  // Cleanup
  // await ffmpegInstance.deleteFile(name);
  // await ffmpegInstance.deleteFile(outputName);
  
  // Determine mime type
  let mimeType = 'video/mp4';
  if (toFormat === 'mp3') mimeType = 'audio/mpeg';
  if (toFormat === 'wav') mimeType = 'audio/wav';
  if (toFormat === 'gif') mimeType = 'image/gif';
  if (toFormat === 'avi') mimeType = 'video/x-msvideo';

  return new Blob([data.buffer], { type: mimeType });
};
