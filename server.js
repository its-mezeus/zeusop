const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const htmlPath = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
    const html = fs.readFileSync(htmlPath, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
}).listen(PORT, () => {
    console.log(`ZeusOp running on port ${PORT}`);
});
