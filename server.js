import http from "http";

const server = http.createServer((req, res) => {
  // Lấy IP thật hoặc IP proxy
  const ip =
    req.headers["x-forwarded-for"] ||
    req.headers["x-real-ip"] ||
    req.socket.remoteAddress;

  console.log("\n==== New Request ====");
  console.log("Time:", new Date().toISOString());
  console.log("IP Detected:", ip);
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("User-Agent:", req.headers["user-agent"]);
  console.log("All Headers:", req.headers);
  console.log("======================\n");

  // Trả về cho browser
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(
    `Your request IP (as seen by the server): ${ip}\n\n` +
    `Full logging is available in the server console.`
  );
});

// Railway sẽ tự set PORT
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`IP Logger running on port ${PORT}`);
});
