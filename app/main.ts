import * as net from "net";

console.log("Logs from your program will appear here!");

const map = new Map();

const calculateExpireObject = (map: Map<any, any>) => {
  const now = new Date();
  map.forEach((val, key) => {
    if (val?.expireOn && now >= val.expireOn) {
      map.delete(key);
    }
  });
};

const server: net.Server = net.createServer((connection: net.Socket) => {
  connection.on("data", (data: Buffer) => {
    calculateExpireObject(map);
    const input = data.toString();
    const lines = input.split("\r\n");

    if (lines[0].startsWith("*")) {
      const numElements = parseInt(lines[0].substring(1));
      const command = lines[2].toUpperCase();

      if (command === "ECHO" && numElements >= 2) {
        const argument = lines[4];
        connection.write(`$${argument.length}\r\n${argument}\r\n`);
      } else if (command === "PING") {
        connection.write(`+PONG\r\n`);
      } else if (command === "SET") {
        const key = lines[4];
        const value = lines[6];
        const expOption = lines[8]?.toUpperCase();
        let options: any = { createdAt: new Date(), value };

        if (expOption === "PX") {
          const millis = lines[10] ? parseInt(lines[10]) : 60 * 1000;
          options.expireOn = new Date(Date.now() + millis);
        }

        map.set(key, options);
        connection.write(`+OK\r\n`);
      } else if (command === "GET") {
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

server.listen(6379, "127.0.0.1");
