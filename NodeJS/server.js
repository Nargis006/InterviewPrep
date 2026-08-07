const http = require('http');
const fs = require('fs');

const myServer = http.createServer((req, res) => {
    const log = `request url: ${req.url}`;
    fs.appendFile('test.txt', log, 'utf8', (err) => {
        if (err) {
            console.error('Error writing log file:', err);}
        else {
            console.log('Log file written successfully!');
        }
    
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Bye from server\n');
    });
});

myServer.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});