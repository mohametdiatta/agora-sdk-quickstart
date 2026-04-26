import type { ICommandProps } from "../types";

export const setCommand = ({ connection, lines, map }: ICommandProps) => {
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
};
