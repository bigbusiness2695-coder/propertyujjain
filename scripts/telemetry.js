import http from 'http';

const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            console.log("\n\n🚨 [TELEMETRY] REACT ERROR CAUGHT FROM VITE HMR 🚨");
            console.log(body);
            console.log("🚨 ========================================== 🚨\n\n");
            res.end("OK");
            process.exit(0);
        });
    } else {
        res.end("Waiting for errors...");
    }
});

server.listen(5174, () => {
    console.log("Telemetry server listening on port 5174. Awaiting Vite HMR error push...");
});
