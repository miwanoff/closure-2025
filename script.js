function closure(n) {
  let localVar = n;
  let f = function () {
    let d = --localVar; // --localVar -декремент, ++localVar -інкремент
    return d;
  };
  return f;
  //return localVar;
}
let f1 = closure(15);
let f2 = closure(25);
let f3 = closure(35);
console.log(f1()); // 15
console.log(f2()); // 25
console.log(f3()); // 35
