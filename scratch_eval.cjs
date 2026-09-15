const http = require('http');
const https = require('https');

http.get('http://localhost:9222/json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const tabs = JSON.parse(data);
    const target = tabs.find(t => t.url.includes('localhost:5173'));
    if (!target) {
      console.log('Target tab not found');
      return;
    }
    console.log('Connecting to websocket:', target.webSocketDebuggerUrl);
    
    // Connect to WebSocket using native http or ws
    const wsUrl = new URL(target.webSocketDebuggerUrl);
    const req = http.request({
      hostname: wsUrl.hostname,
      port: wsUrl.port,
      path: wsUrl.pathname,
      headers: {
        'Connection': 'Upgrade',
        'Upgrade': 'websocket',
        'Sec-WebSocket-Version': 13,
        'Sec-WebSocket-Key': Buffer.from('hello-world-12345').toString('base64')
      }
    });
    
    req.on('upgrade', (res, socket) => {
      console.log('WS Upgraded!');
      let id = 1;
      
      function send(method, params = {}) {
        const msg = JSON.stringify({ id: id++, method, params });
        const len = Buffer.byteLength(msg);
        const frame = Buffer.alloc(len + 6); // simple client masked frame
        frame[0] = 0x81;
        frame[1] = 0x80 | len;
        const mask = Buffer.from([1, 2, 3, 4]);
        mask.copy(frame, 2);
        const payload = Buffer.from(msg);
        for (let i = 0; i < len; i++) {
          frame[6 + i] = payload[i] ^ mask[i % 4];
        }
        socket.write(frame);
      }

      socket.on('data', (buf) => {
        // extract string payload roughly
        let text = buf.toString('utf8');
        try {
          // Find json
          const firstBrace = text.indexOf('{');
          if (firstBrace !== -1) {
            const parsed = JSON.parse(text.substring(firstBrace));
            if (parsed.result && parsed.result.result) {
              console.log('Eval result:', parsed.result.result.value);
            } else if (parsed.method === 'Console.messageAdded') {
              console.log('Console:', parsed.params.message.text);
            }
          }
        } catch(e) {}
      });

      send('Console.enable');
      send('Runtime.enable');
      send('Runtime.evaluate', { expression: '(() => { const c = document.querySelector("canvas"); const f = document.querySelector("[class*=\'frame\']"); return { canvasWidth: c?.width, canvasHeight: c?.height, canvasStyle: c?.getAttribute("style"), frameStyle: f?.getAttribute("style"), bodyClass: document.body.className }; })()', returnByValue: true });

      setTimeout(() => {
        socket.destroy();
        process.exit(0);
      }, 1500);
    });
    
    req.end();
  });
});
