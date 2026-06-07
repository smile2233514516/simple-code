const http = require('http')
const fs = require('fs')
const path = require('path')

const DATA_FILE = path.join(__dirname, 'data.json')

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {'Content-Type': 'application/json;charset=utf-8'})
    response.end(JSON.stringify(data))
}

http.createServer(function(request, response){
    if(request.url == '/data'){
        fs.readFile(DATA_FILE, 'utf8', function(err, data){
            if(err){
                sendJson(response, err.code === 'ENOENT' ? 503 : 500, {error: 'DATA_UNAVAILABLE'})
                return
            }

            try {
                const list = JSON.parse(data)
                if(!Array.isArray(list)){
                    throw new Error('data.json must contain an array')
                }
                sendJson(response, 200, list)
            } catch (parseErr) {
                sendJson(response, 500, {error: 'INVALID_DATA'})
            }
        })
    } else {
        sendJson(response, 404, {error: 'NOT_FOUND'})
    }
}).listen(3000)