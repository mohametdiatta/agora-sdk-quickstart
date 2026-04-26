import type { ICommandProps } from "../types";

export const echoCommand = ({ connection, lines }: ICommandProps) => {
  const argument = lines[4];
  connection.write(`$${argument.length}\r\n${argument}\r\n`);
};
