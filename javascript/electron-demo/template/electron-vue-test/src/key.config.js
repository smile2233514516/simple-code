const env = typeof process !== 'undefined' && process.env ? process.env : {};

const keys = {
  text_client_id: env.BAIDU_OCR_TEXT_CLIENT_ID || '',
  text_client_secret: env.BAIDU_OCR_TEXT_CLIENT_SECRET || '',
  radio_client_id: env.BAIDU_OCR_RADIO_CLIENT_ID || '',
  radio_client_secret: env.BAIDU_OCR_RADIO_CLIENT_SECRET || '',
};

export default keys;
