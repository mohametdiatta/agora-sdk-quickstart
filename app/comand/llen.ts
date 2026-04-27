import type { ICommandProps } from "../types";

export const lLenCommand = ({
  connection,
  lines,
  map,
  command,
}: ICommandProps) => {
  const key = lines[4];
  if (map.has(key)) {
    let list = map.get(key).value;
    connection.write(`:${list.length}\r\n`);
  } else {
    connection.write(`:0\r\n`);
  }
};
