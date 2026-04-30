import * as net from "net";
import { echoCommand } from "./comand/echo";
import { ECommand, type ICommandProps } from "./types";
import { pingCommand } from "./comand/ping";
import { setCommand } from "./comand/set";
import { getCommand } from "./comand/get";
import { pRushCommand } from "./comand/prush";
import { lRangeCommand } from "./comand/lrange";
import { lPushCommand } from "./comand/lpush";
import { lLenCommand } from "./comand/llen";
import { lPopCommand } from "./comand/lpop";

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

const handler: Record<string, Function> = {
  [ECommand.ECHO]: echoCommand,
  [ECommand.PING]: pingCommand,
  [ECommand.GET]: getCommand,
  [ECommand.RPUSH]: pRushCommand,
  [ECommand.SET]: setCommand,
  [ECommand.LRANGE]: lRangeCommand,
  [ECommand.LPUSH]: lPushCommand,
  [ECommand.LLEN]: lLenCommand,
  [ECommand.LPOP]: lPopCommand,
};
const server: net.Server = net.createServer((connection: net.Socket) => {
  connection.on("data", (data: Buffer) => {
    calculateExpireObject(map);

    const input = data.toString();
    const lines = input.split("\r\n");

    console.log({ lines, input });

    if (lines[0].startsWith("*")) {
      const numElements = parseInt(lines[0].substring(1));
      const command = lines[2].toUpperCase() as ECommand;
      const params: ICommandProps = { command, connection, lines, input, map };
      handler[command]?.(params);
    }
  });
});

server.listen(6379, "127.0.0.1");
