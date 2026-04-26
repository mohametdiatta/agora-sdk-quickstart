import * as net from "net";
import fs from "fs";

// You can use print statements as follows for debugging, they'll be visible when running tests.
console.log("Logs from your program will appear here!");
const calculateExpireObject = (map: Map<any, any>) => {
  map.forEach((val, key) => {
    if (val.createdAt <= val?.expireOn || new Date() <= val?.expireOn) {
      map.delete(key);
    }
  });
};
// Uncomment the code below to pass the first stage
const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  const map = new Map();

  connection.on("data", (data: Buffer) => {
    calculateExpireObject(map);
    const input = data.toString();
    const lines = input.split("\r\n");
    if (lines[0].startsWith("*")) {
      // RESP Array
      const numElements = parseInt(lines[0].substring(1));
      const command = lines[2].toUpperCase();
      const argument = lines[4];
      console.log({ argument, lines });
      if (command === "ECHO" && numElements >= 2) {
        // Get the argument from the ECHO command
        const argument = lines[4];
        // Return as bulk string: $<length>\r\n<argument>\r\n
        connection.write(`$${argument.length}\r\n${argument}\r\n`);
      } else if (command === "PING") {
        connection.write(`+PONG\r\n`);
      } else if (command === "SET") {
        const key = lines[4];
        const value = lines[6];

        const expOption = lines[8].toUpperCase();

        let options: any = {
          createdAt: new Date(),
          value,
        };
        if (lines?.length >= 8 && expOption === "PX") {
          const MILLIS = lines[10] ? parseInt(lines[10]) : 60 * 1000;
          const expireOnEvent = new Date(Date.now() + MILLIS);
          options = {
            ...options,
            expireOn: expireOnEvent,
          };
        }
        map.set(key, options);
        connection.write(`+OK\r\n`);
      } else if (command === "GET") {
        // calculateExpireObject(map);

        const key = lines[4];
        if (!map.has(key)) {
          connection.write("$-1\r\n");
        }
        const val = map.get(key).value;
        connection.write(`$${val.length}\r\n${val}\r\n`);
      }
    }
  });
});
//
server.listen(6379, "127.0.0.1");
