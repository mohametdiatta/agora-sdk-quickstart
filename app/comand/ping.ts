import type { ICommandProps } from "../types";

export const pingCommand = ({ connection, lines }: ICommandProps) => {
  connection.write(`+PONG\r\n`);
};
