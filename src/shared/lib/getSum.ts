export function взятьСумму(numbers: number[]) {
  let sum = 0;

  for (const number of numbers) {
    sum = sum + number;
  }

  return sum;
}
