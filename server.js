// server.js —— 本地运行用的 Node.js HTTP 服务器（零第三方依赖）
// 本地运行：node server.js，访问 http://localhost:3000
// 部署到 Vercel 后，由 api/index.js 这个 Serverless Function 提供服务，本文件仅用于本地开发预览。

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const HOST = '0.0.0.0'; // 监听所有网卡，局域网内也可访问

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    try {
      const htmlPath = path.join(__dirname, 'public', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf-8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('服务器内部错误：' + err.message);
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, HOST, () => {
  console.log('==============================================');
  console.log('  HelloWorld 网站已启动！');
  console.log('  本机访问: http://localhost:' + PORT);
  console.log('  局域网访问: http://' + getLocalIP() + ':' + PORT);
  console.log('  按 Ctrl+C 停止服务');
  console.log('==============================================');
});

// 获取本机局域网 IP（用于提示，不影响功能）
function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}
