import type { ICommandProps } from "../types";

export const lPopCommand = ({
  connection,
  lines,
  map,
  command,
}: ICommandProps) => {
  const key = lines[4];
  if (map.has(key)) {
    const options = map.get(key);
    const list = options.value as any[];
    if (list?.length === 0) {
      connection.write(`$-1\r\n`);
      return;
    }
    const removed = list.shift();
    map.set(key, { ...options, value: list });
    connection.write(`$${removed.length}\r\n${removed}\r\n`);
    return;
  }
  connection.write(`$-1\r\n`);
};
