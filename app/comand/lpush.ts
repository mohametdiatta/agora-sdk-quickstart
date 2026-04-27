import type { ICommandProps } from "../types";

export const lPushCommand = ({
  connection,
  lines,
  map,
  command,
}: ICommandProps) => {
  const key = lines[4];
  const value: any[] = [];
  if (lines.length >= 6) {
    var i = 6;
    while (lines.length - 1 >= i) {
      value.push(lines[i]);
      i += 2;
    }
  }
  let list = [];
  const reversed = value?.reverse();
  if (!map.has(key)) {
    list = [...reversed];
    const options: any = { createdAt: new Date(), value: list };
    map.set(key, options);
    connection.write(`:${list.length}\r\n`);
  } else {
    const options = map.get(key);
    let list = map.get(key).value;
    list = [...reversed, ...list];
    map.set(key, { ...options, value: list });
    connection.write(`:${list.length}\r\n`);
  }
};
