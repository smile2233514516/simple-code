const assert = require('assert')

const { parseWechatSession } = require('../server/wechatSession')

function assertHttpError(fn, status, message){
    assert.throws(fn, (error) => {
        assert.strictEqual(error.status, status)
        assert.strictEqual(error.message, message)
        return true
    })
}

assert.deepStrictEqual(
    parseWechatSession('{"session_key":"session","openid":"openid"}'),
    {
        session_key: 'session',
        openid: 'openid'
    }
)

assertHttpError(
    () => parseWechatSession('not json'),
    502,
    '微信登录响应解析失败'
)

assertHttpError(
    () => parseWechatSession('{"errcode":40029,"errmsg":"invalid code"}'),
    502,
    '微信登录失败: invalid code'
)

assertHttpError(
    () => parseWechatSession('{"openid":"openid"}'),
    502,
    '微信登录失败'
)
