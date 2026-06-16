function createHttpError(status, message){
    const error = new Error(message)
    error.status = status
    return error
}

function parseWechatSession(body){
    let data
    try {
        data = JSON.parse(body)
    } catch (error) {
        throw createHttpError(502, '微信登录响应解析失败')
    }

    if(!data.session_key || !data.openid){
        const message = data.errmsg ? `微信登录失败: ${data.errmsg}` : '微信登录失败'
        throw createHttpError(502, message)
    }

    return data
}

module.exports = {
    createHttpError,
    parseWechatSession
}
