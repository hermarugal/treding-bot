const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/webhook") {
    
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      console.log("📩 Señal recibida de TradingView:");
      console.log(body);

      res.writeHead(200);
      res.end("OK");
    });

  } else {
    res.writeHead(200);
    res.end("Servidor funcionando");
  }
});

server.listen(3000, () => {
  console.log("Servidor listo en http://localhost:3000");
});