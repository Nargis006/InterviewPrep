const fs = require('fs');

fs.writeFileSync('test.txt', 'Hello, World!', 'utf8');

fs.writeFile('test.txt', 'Hello, Async World!', 'utf8', (err) => {
    if (err) {
        console.error('Error writing file:', err);
    } else {
        console.log('File written successfully!');
    }
});

const data = fs.readFileSync('./test.txt', 'utf-8')
console.log('Synchronous read:', data);