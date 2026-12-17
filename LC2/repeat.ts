function repeat(n: number, arr: number[]): void {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == arr[i + 1]) {
      n = n + 1;
    }
    console.log(n);
  }
  return console.log(n);
}
console.log(repeat(0, [1, 1, 1, 1]));
console.log(repeat(-2, [5, 5, 5, 5, 5]));
