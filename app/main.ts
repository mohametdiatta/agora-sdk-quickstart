import * as net from "net";
import fs from "fs";

// You can use print statements as follows for debugging, they'll be visible when running tests.
console.log("Logs from your program will appear here!");

// Uncomment the code below to pass the first stage
const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    const input = data.toString();
    const lines = input.split("\r\n");
    if (lines[0].startsWith("*")) {
      // RESP Array
      const numElements = parseInt(lines[0].substring(1));
      const command = lines[2].toUpperCase();
      if (command === "ECHO" && numElements >= 2) {
        // Get the argument from the ECHO command
        const argument = lines[4];
        // Return as bulk string: $<length>\r\n<argument>\r\n
        connection.write(`$${argument.length}\r\n${argument}\r\n`);
      } else if (command === "PING") {
        connection.write(`+PONG\r\n`);
      }
    }
  });
});
//
server.listen(6379, "127.0.0.1");
