const { defineConfig } = require("@vue/cli-service");

function getLocalIP() {
    const interfaces = require('os').networkInterfaces(); // 在开发环境中获取局域网中的本机iP地址
    for (var devName in interfaces) {
        var iface = interfaces[devName];
        for (var i = 0; i < iface.length; i++) {
            var alias = iface[i];
            if (alias.family === 'IPv4' && alias.address !== '127.0.0.1' && !alias.internal) {
                return alias.address;
            }
        }
    }
    return '127.0.0.1';
}

module.exports = defineConfig({
    transpileDependencies: true,
    devServer: {
        open: true, //自动打开浏览器
        port: 8080,
        host: getLocalIP(),
        https: false,
        // hotOnly: true,
        proxy: {
            "/api": {
                target: "http://localhost:3000",
                changeOrigin: true,
                pathRewrite: {
                    "^/api": "",
                },
            },
        }
    }
});
