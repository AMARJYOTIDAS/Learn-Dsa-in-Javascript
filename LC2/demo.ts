let num: number = 40;
class calculation {
  addTwonumber(a: number, b: number) {
    return console.log(a + b);
  }
  sub(a: number, b: number) {
    return console.log(a - b);
  }
  mul(a: number, b: number) {
    return console.log(a * b);
  }
  divide(a: number, b: number) {
    return console.log(a / b);
  }
}

let obj = new calculation();
obj.addTwonumber(10, 20);
obj.sub(2, 10);
obj.mul(10, 20);
obj.divide(5, 10);
