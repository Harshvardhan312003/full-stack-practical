// CREATE AN HTTP SERVER USING ONLY NODE.js core modules.The server run on port 3000 and support the folllowing routes GET/UpdateUser,GET/saveLog,Post/saveLog,Get/clearLog,Get/serverinfo
const os=require('fs');
const http=require('http');
const fs=require('fs');
const url=require('url');
const PORT=3000;
const path=require('path');


const logFile=path.join(__dirname,'visitors.log');
const backupFile=path.join(__dirname,'backup.log');

if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, '');
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    const route = parsedUrl.pathname;

    if (method === 'GET' && route === '/updateUser') {
        const timeStamp = new Date().toISOString() + '\n';

        fs.appendFile(logFile, timeStamp, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error writing to log file');
            }
            res.writeHead(200);
            res.end('Visitor logged successfully');
        });
    }
    else if (method === 'GET' && route === '/serverlog') {
        fs.readFile(logFile, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error reading log file');
            }
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        });
    }

    else if (method === 'POST' && route === '/backup') {
        fs.copyFile(logFile, backupFile, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error creating backup');
            }
            res.writeHead(200);
            res.end('Backup created successfully');
        });
    }
    else if (method === 'GET' && route === '/clearlog') {
        fs.writeFile(logFile, '', (err) => {
            if (err) {
                res.writeHead(500);
                
                return res.end('Error clearing log file');
            }
            res.writeHead(200);
            res.end('Log cleared successfully');
        });
    }

    else if (method === 'GET' && route === '/serverinfo') {
        const info = {
            platform: os.platform(),
            architecture: os.arch(),
            cpuCores: os.cpus().length,
            freeMemory: os.freemem(),
            totalMemory: os.totalmem(),
            uptime: os.uptime(),
            hostname: os.hostname()
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info, null, 2));
    }
    else {
        res.writeHead(404);
        res.end('Route not found');
    }
});
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
