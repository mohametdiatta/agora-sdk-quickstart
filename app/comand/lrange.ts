import type { ICommandProps } from "../types";

const resolveIndices = (len: number, start: number, end: number) => {
  let s = start < 0 ? len + start : start;
  let e = end < 0 ? len + end : end;

  s = Math.max(s, 0);
  e = Math.min(e, len - 1);

  if (s > e) return [];

  return Array.from({ length: e - s + 1 }, (_, i) => s + i);
};

export const lRangeCommand = ({ connection, lines, map }: ICommandProps) => {
  const key = lines[4];

  if (!map.has(key)) {
    connection.write(`*0\r\n`);
    return;
  }

  const range: number[] = [];
  let i = 6;
  while (i <= lines.length - 1) {
    range.push(parseInt(lines[i]));
    i += 2;
  }

  const list = map.get(key).value as string[];
  const indices = resolveIndices(list.length, range[0], range[1]);

  const response = indices
    .map((index) => list[index])
    .filter(Boolean)
    .map((val) => `$${val.length}\r\n${val}\r\n`);

  connection.write(`*${response.length}\r\n${response.join("")}`);
};
