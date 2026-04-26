import * as net from "net";

export enum ECommand {
  ECHO = "ECHO",
  PING = "PING",
  SET = "SET",
  GET = "GET",
  PX = "PX",
  RPUSH = "RPUSH",
  LRANGE = "LRANGE",
}
export interface ICommandProps {
  command: ECommand;
  connection: net.Socket;
  map: Map<any, any>;
  input: string;
  lines: string[];
}
