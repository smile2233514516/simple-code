const https = require('https')
const fs = require('fs')
const qs = require('querystring')
const cuid = require('cuid')
const request = require('request')
import keys from '../key.config'

const param = qs.stringify({
  'grant_type': 'client_credentials',
  'client_id': keys.text_client_id,
  'client_secret': keys.text_client_secret
})

// 获取秘钥
const getBaiduErrorMessage = (body, fallback) => {
  if (body && body.error_msg) {
    return `${fallback}: ${body.error_msg}`
  }
  return fallback
}

const parseOcrWords = (body) => {
  const result = JSON.parse(body)
  if (!Array.isArray(result.words_result)) {
    throw new Error(getBaiduErrorMessage(result, '文字识别失败'))
  }
  return result.words_result.map((item) => item.words)
}

const getSecret = (params = param) => {
  return new Promise((resolve, reject) => {
    https.get({
      hostname: 'aip.baidubce.com',
      path: '/oauth/2.0/token?' + params,
      agent: false
    }, (res) => {
      let data = ''
      res.on('data', (d) => {
        data += d
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data)
          if (!result.access_token) {
            reject(new Error(getBaiduErrorMessage(result, '获取访问令牌失败')))
            return
          }
          resolve(result.access_token)
        } catch (error) {
          reject(error)
        }
      })
    }).on('error', reject)
  })
}

const generalBasic = (token, image, type='general_basic') => { // 调用API识别图片
  let options  = {
    url: `https://aip.baidubce.com/rest/2.0/ocr/v1/${type}?access_token=${token}`,
    header:{
      "content-type": 'application/x-www-form-urlencoded'
    },
    form:{
      image
    }
  }
  return new Promise((resolve, reject) => {
    request.post(options, (error,response) => {
        if(error){
          reject(error)
        } else {
          resolve(response.body)
        }
    })
  })
}

const fileTobase = file => { //  图片转base64
  return new Promise(resolve => {
    let base = fs.readFileSync(file.path).toString("base64")
    resolve(base)
  })
}

// 文字识别
export const imgOCR = async function(file) {
  let base = await fileTobase(file)
  let token = await getSecret()
  let basic = await generalBasic(token, base)
  let arr = parseOcrWords(basic)
  return arr.join(' ')
}

// 语音合成

export const getRadio = async (message) => {
  const param = qs.stringify({
    'grant_type': 'client_credentials',
    'client_id': keys.radio_client_id,
    'client_secret': keys.radio_client_secret
  })
  let token = await getSecret(param)
  return new Promise((resolve, reject) => {
    let payload = qs.stringify({
      tex: encodeURIComponent(message),
      tok: token,
      cuid: cuid(),
      ctp: 1,
      lan: 'zh',
      spd: 3,
      per: 4,
    })
    request.get('http://tsn.baidu.com/text2audio?' + payload,  (error,response) => {
      if(error){
          console.log('error ==>' + error)
      } else {
        resolve(response.request.href)
      }
    })
  })
}



