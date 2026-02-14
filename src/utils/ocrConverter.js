import Tesseract from 'tesseract.js';

export const convertImageToText = async (file) => {
  const { data: { text } } = await Tesseract.recognize(
    file,
    'eng',
    { logger: m => console.log(m) }
  );
  
  return new Blob([text], { type: 'text/plain;charset=utf-8' });
};
