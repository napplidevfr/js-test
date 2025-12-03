import http from "http";

const server = http.createServer((req, res) => {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.headers["x-real-ip"] ||
    req.socket.remoteAddress;

  console.log("\n==== New Request ====");
  console.log("Time:", new Date().toISOString());
  console.log("Path:", req.url);
  console.log("IP Detected:", ip);
  console.log("User-Agent:", req.headers["user-agent"]);
  console.log("All Headers:", req.headers);
  console.log("=====================\n");

  // If browser requests a .js file
  if (req.url.endsWith(".js")) {
    res.writeHead(200, { "Content-Type": "application/javascript" });

    // JS file content — executed in browser console
    res.end(`
      console.log("JS loaded from server. Your IP as seen by server: '${ip}'");
    `);
    return;
  }

  // default response
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`Your IP: ${ip}\nPath: ${req.url}`);
});

// Railway PORT
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log("IP Logger running on port " + PORT);
});
