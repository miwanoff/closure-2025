//console.log('%c Oh my heavens! ', 'background: green; color: #bada55');
function trafficLights(name) {
  let color = "green";
  let light = function () {
    if (color == "green") {
      color = "red";
    } else {
      color = "green";
    }
    let arr = {};
    arr.name = name;
    arr.color = color;
    return arr;
  };
  return light;
}

let trafficLight1 = trafficLights("15");
let trafficLight2 = trafficLights("25");

let tl1 = trafficLight1();
console.log(`%c ${tl1.name}`, `background: ${tl1.color}`);
tl1 = trafficLight1();
console.log(`%c ${tl1.name}`, `background: ${tl1.color}`);
// console.log(trafficLight1());
// console.log(trafficLight2());
// console.log(trafficLight2());
// console.log(trafficLight1());
// console.log(trafficLight2());
// console.log(trafficLight1());
// console.log(trafficLight1());