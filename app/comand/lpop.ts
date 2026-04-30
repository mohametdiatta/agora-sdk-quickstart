import type { ICommandProps } from "../types";

export const lPopCommand = ({
  connection,
  lines,
  map,
  command,
}: ICommandProps) => {
  const key = lines[4];
  const args = lines?.[6] ?? 1;
  if (map.has(key)) {
    const options = map.get(key);
    const list = options.value as any[];
    if (list?.length === 0) {
      connection.write(`$-1\r\n`);
      return;
    }
    let i = 0;
    const removed = [];
    while (i < parseInt(args)) {
      removed.push(list.shift());
      i++;
    }
    map.set(key, { ...options, value: list });
    if (removed?.length === 1) {
      connection.write(`$${removed[0]?.length}\r\n${removed[0]}\r\n`);
      return;
    }
    const response = removed?.map((val) => `$${val.length}\r\n${val}\r\n`);
    connection.write(`*${response.length}\r\n${response.join("")}`);
    return;
  }
  connection.write(`$-1\r\n`);
};
