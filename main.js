////Today's weather
console.log();
console.log("Today's weather: ");
console.log();
let temperature = 26;
let conditions = "clear";
let sunriseTime = "05:47";
let sunsetTime = "18:03";

console.log(`Current temperature: ${temperature}`);
console.log(`Current condition: ${conditions}`);
console.log(`Sunrise time today: ${sunriseTime}`);
console.log(`Sunset time today:: ${sunsetTime}`);
console.log();
console.log(`It is currently ${conditions} and the temperature is ${temperature} Celsius degrees. Today the sun rose at ${sunriseTime} and will set at ${sunsetTime}`);
console.log();
console.log();


////Weather Data
console.log("Weather Data: ")
console.log();
var highTemperatures = [55, 57, 53, 47, 56, 50];
var lowTemperatures = [33, 30, 29, 35, 31, 32];

//Highest temperature
let highestTemp = highTemperatures[0];

for (let i = 0; i < highTemperatures.length; i++) {
    if (highTemperatures[i] > highestTemp) {
        highestTemp = highTemperatures[i];
    }
}

console.log(`Highest temperature: ${highestTemp}`);

//Lowest temperature
let lowestTemp = lowTemperatures[0];

for (let i = 0; i < lowTemperatures.length; i++) {
    if (lowTemperatures[i] < lowestTemp) {
        lowestTemp = lowTemperatures[i];
    }
}

console.log(`Highest temperature: ${lowestTemp}`);

//High temperature average
let sumHighTemp = 0;

for (let i = 0; i < highTemperatures.length; i++) {
    sumHighTemp += highTemperatures[i];
}

console.log(`Average high temperature: ${sumHighTemp / highTemperatures.length}`);

//Low temperature average
let sumLowTemp = 0;

for (let i = 0; i < lowTemperatures.length; i++) {
    sumLowTemp += lowTemperatures[i];
}

console.log(`Average high temperature: ${sumLowTemp / lowTemperatures.length}`);

//High temperature median
let sortedHighTemp = highTemperatures.toSorted();

if (sortedHighTemp.length % 2 == 0) {
    let midpoint = sortedHighTemp.length / 2;
    let median = (sortedHighTemp[midpoint - 1] + sortedHighTemp[midpoint]) / 2;
    console.log(`Median high temperature: ${median}`);
} else {
    let midpoint = (sortedHighTemp.length - 1) / 2;
    let median = sortedHighTemp[midpoint];
    console.log(`Median high temperature: ${median}`);
}

//Low temperature median
let sortedLowTemp = lowTemperatures.toSorted();

if (sortedLowTemp.length % 2 == 0) {
    let midpoint = sortedLowTemp.length / 2;
    let median = (sortedLowTemp[midpoint - 1] + sortedLowTemp[midpoint]) / 2;
    console.log(`Median low temperature: ${median}`);
} else {
    let midpoint = (sortedLowTemp.length - 1) / 2;
    let median = sortedLowTemp[midpoint];
    console.log(`Median low temperature: ${median}`);
}
console.log();


////Weather object
console.log();
console.log("Weather Object: ");
console.log();

let currentWeather = {
    temperature: 26,
    conditions: "clear"
};

console.log(`Current temperature: ${currentWeather.temperature}`);

console.log(`It is currently ${currentWeather.conditions} and the temperature is ${currentWeather.temperature} Celsius degrees.`);


////Challenge 1
console.log();
console.log("Challenge 1: ");
console.log();

let todayWeather = {

    temperature: {
        high: 36,
        low: 26
    },

    conditions: "clear",

    sunlight: {
        sunriseTime: "05:47",
        sunsetTime: "18:03"
    }
};

console.log(`High temperature today: ${todayWeather.temperature.high}`);
console.log(`Low temperature today: ${todayWeather.temperature.low}`);
console.log(`Current condition: ${todayWeather.conditions}`);
console.log(`Sunrise time today: ${todayWeather.sunlight.sunriseTime}`);
console.log(`Today is a ${todayWeather.conditions} day. Temperatures can go as high as ${todayWeather.temperature.high} and as low as ${todayWeather.temperature.low}. The sun rose at ${todayWeather.sunlight.sunriseTime} and will set at ${todayWeather.sunlight.sunsetTime}`);
console.log();


////Challenge 2
console.log();
console.log("Challenge 2:");
console.log();

var weatherForecast = [
 {
  day: "Today",
  temperature: {
    high: 55,
    low: 32
  },
  conditions: "sunny",
  astronomy: {
    sunrise: "7:43 AM",
    sunset: "5:09 PM"
  }
 },
 {
  day: "Saturday",
  temperature: {
    high: 50,
    low: 29
   },
  conditions: "cloudy",
  astronomy: {
    sunrise: "7:44 AM",
    sunset: "5:08 PM"
  }
 },
 {
  day: "Sunday",
  temperature: {
    high: 47,
    low: 35
   },
  conditions: "chance of rain",
  astronomy: {
    sunrise: "7:45 AM",
    sunset: "5:07 PM"
  }
 }
];

console.log(`Today's weather conditions: ${weatherForecast[0].conditions}`);
console.log(`Saturday's high temperature: ${weatherForecast[1].temperature.high}`);
console.log(`Saturday's sunrise time: ${weatherForecast[1].astronomy.sunrise}`);
console.log(`Sunday's conditions: ${weatherForecast[2].conditions}`);
console.log(`Sunday's sunset time: ${weatherForecast[2].astronomy.sunset}`);
console.log();
console.log(`${weatherForecast[2].day} is predicted to be/have ${weatherForecast[2].conditions}. Temperatures will range from ${weatherForecast[2].temperature.low} to ${weatherForecast[2].temperature.high}. On that day, the sun will rise at ${weatherForecast[2].astronomy.sunrise} and set at ${weatherForecast[2].astronomy.sunset}`);
console.log();