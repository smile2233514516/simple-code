# electron-react-boilerplate模版实现orc

使用[electron-react-boilerplate](https://github.com/chentsulin/electron-react-boilerplate)模版，包含Electron，React，Redux，React Router，Webpack和React Transform HMR，用于快速应用程序开发。

运行 OCR/TTS 功能前需要通过环境变量配置百度 API 凭据，不要将真实密钥提交到源码中：

```bash
export BAIDU_OCR_CLIENT_ID="your-ocr-client-id"
export BAIDU_OCR_CLIENT_SECRET="your-ocr-client-secret"
export BAIDU_TTS_CLIENT_ID="your-tts-client-id"
export BAIDU_TTS_CLIENT_SECRET="your-tts-client-secret"
npm start
```

如果 OCR 和 TTS 使用同一组百度凭据，可以只设置 `BAIDU_OCR_CLIENT_ID` 和
`BAIDU_OCR_CLIENT_SECRET`，TTS 会复用这组配置。


