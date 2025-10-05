//console.log('%c Oh my heavens! ', 'background: green; color: #bada55');
function trafficLights(name) {
  let color = "green";
  let light = function () {
    if (color == "green") {
      color = "red";
    } else {
      color = "green";
    }
    return color;
  };
  return light;
}

let trafficLight1 = trafficLights("15");
let trafficLight2 = trafficLights("25");

console.log(trafficLight1());
console.log(trafficLight1());
console.log(trafficLight1());
console.log(trafficLight1());
console.log(trafficLight1());