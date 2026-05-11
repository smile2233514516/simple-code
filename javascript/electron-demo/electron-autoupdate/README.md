# electron autoUpdate

使用electron-builder进行打包，使用`electron-updater`完成自动更新


开发准备

+ 使用`钥匙串访问`创建`代码签名`类型的证书，名称为`electron_update`

+ 添加变量 `export CSC_NAME="electron_update"`

+ 修改`package.json`中的`version`字段为`1.0.5`, 修改index.html中的版本号，进行打包

+ 将打包文件放置在 HTTPS 服务器上，并通过环境变量配置更新地址：

  ```bash
  export ELECTRON_UPDATE_URL="https://your-update-server.example.com/"
  npm start
  ```

  不要使用 HTTP 更新源，避免安装包和更新元数据被中间人篡改。

+ 再次修改`package.json`中的`version`字段为`1.0.3`, 修改index.html中的版本号，进行打包

+ 安装`1.0.3`版本的应用，点击按钮，进行自动更新


