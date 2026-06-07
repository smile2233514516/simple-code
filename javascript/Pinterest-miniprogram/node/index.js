const sizeOf = require('image-size')
const request = require('request')
const fs = require('fs')
const path = require('path')

const URL = 'http://cued.xunlei.com/demos/publ/img/P_'
const DATA_FILE = path.join(__dirname, 'data.json')

const createImageName = () => {
    let arr = Array.from(Array(100).keys()).map(item => {
        if(item < 10){
            return '00' + item
        } else {
            return '0' + item
        }
    })
    return arr
}


const getImgData = (name) => {
    let options = {
        url: URL + name + '.jpg',
        encoding: null,
        timeout: 1000,
        Headers:{
            'User-Agent': 'Mozilla/5.0 (Windows NT 5.2) AppleWebKit/537.36 (KHTML, like Gecko)',
        }
    }

    return new Promise((resolve, reject) => {
        request.get(options, function(error, response, buffer){
            if(error){
                console.log('出错了', 'name' + name)
                reject(error) 
            } else if(!response || response.statusCode < 200 || response.statusCode >= 300){
                reject(new Error('图片请求失败: ' + name))
            } else {
                try {
                    let imgInfo = sizeOf(buffer)
                    resolve({"height":imgInfo.height, "width": imgInfo.width, url: options.url, "index": name, "show": false})
                } catch (err) {
                    reject(err)
                }
            }
            
        })
    })
    
}

const Data = async (getImageData = getImgData, dataFile = DATA_FILE) => {
    let List = createImageName()
    let result = await Promise.all(List.map(item => getImageData(item).catch(err => {
        console.log('跳过图片', item, err.message)
        return null
    })))
    let array = result.filter(Boolean)
    if(array.length === 0){
        throw new Error('没有可写入的图片数据')
    }
    await new Promise((resolve, reject) => {
        fs.writeFile(dataFile, JSON.stringify(array), function(err){
            if(err){
                reject(err)
                return
            }
            console.log('文件创建成功', array.length)
            resolve()
        })
    })
    return array
}

if (require.main === module) {
    Data().catch(err => {
        console.log(err.message)
        process.exitCode = 1
    })
}

module.exports = {
    createImageName,
    getImgData,
    Data
}
