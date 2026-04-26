import type { ICommandProps } from "../types";

// const getRange = (stops: number[]) => {
//   const result: number[] = [];

//   for (let i = 0; i < stops.length - 1; i++) {
//     const start = stops[i];
//     const end = stops[i + 1];
//     const step = start <= end ? 1 : -1;

//     for (let j = start; j !== end; j += step) {
//       result.push(j);
//     }
//   }

//   result.push(stops[stops.length - 1]);
//   return result;
// };
//
const getRange = (start: number, end: number) => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};
export const lRangeCommand = ({
  connection,
  lines,
  map,
  command,
}: ICommandProps) => {
  const key = lines[4];
  const range: any[] = [];
  if (!map.has(key)) {
    connection.write(`*0\r\n`);
    return;
  }

  if (lines.length >= 6) {
    var i = 6;
    while (lines.length - 1 >= i) {
      range.push(parseInt(lines[i]));
      i += 2;
    }
  }

  const rangeIndex = getRange(range[0], range[1]);
  let list = map.get(key).value as any[];
  const response: any[] = [];
  for (const index of rangeIndex) {
    const founded = list?.[index];
    if (founded) {
      response.push(`$${founded?.length}\r\n${founded}\r\n`);
    }
  }

  connection.write(`*${response?.length}\r\n${response?.join("")}`);
};
