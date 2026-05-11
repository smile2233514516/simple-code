const keys = {
  text_client_id: process.env.BAIDU_OCR_CLIENT_ID || '',
  text_client_secret: process.env.BAIDU_OCR_CLIENT_SECRET || '',
  radio_client_id: process.env.BAIDU_TTS_CLIENT_ID || process.env.BAIDU_OCR_CLIENT_ID || '',
  radio_client_secret: process.env.BAIDU_TTS_CLIENT_SECRET || process.env.BAIDU_OCR_CLIENT_SECRET || '',
};

export default keys;
