import type { ICommandProps } from "../types";

export const getCommand = ({ connection, lines, map }: ICommandProps) => {
  const key = lines[4];
  if (!map.has(key)) {
    connection.write("$-1\r\n");
  }
  const val = map.get(key).value;
  connection.write(`$${val.length}\r\n${val}\r\n`);
};
