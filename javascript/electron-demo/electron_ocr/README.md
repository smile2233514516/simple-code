# react-ocr

使用react创建百度ocr工具，可识别图片中文字，自动复制到剪贴板并可阅读。

运行前需要通过环境变量配置百度 API 凭据，不要将真实密钥提交到源码中：

```bash
export BAIDU_OCR_CLIENT_ID="your-ocr-client-id"
export BAIDU_OCR_CLIENT_SECRET="your-ocr-client-secret"
export BAIDU_TTS_CLIENT_ID="your-tts-client-id"
export BAIDU_TTS_CLIENT_SECRET="your-tts-client-secret"
npm start
```

如果 OCR 和 TTS 使用同一组百度凭据，可以只设置 `BAIDU_OCR_CLIENT_ID` 和
`BAIDU_OCR_CLIENT_SECRET`，TTS 会复用这组配置。

效果图

![](https://user-gold-cdn.xitu.io/2018/9/17/165e638569ae2d99?w=999&h=695&f=png&s=895526)

![](https://user-gold-cdn.xitu.io/2018/9/17/165e636b91b21e51?w=736&h=218&f=png&s=28320)

![](https://user-gold-cdn.xitu.io/2018/9/17/165e6376fbc0733c?w=924&h=639&f=png&s=500123)
