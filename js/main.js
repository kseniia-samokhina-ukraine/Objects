'use script';

// Мінімум

// Створи об'єкт, що описує автомобіль 
// (виробник, модель, рік випуску, середня швидкість, обсяг паливного баку, середня витрата палива на 100 км., водії), 
// і наступні методи для роботи з цим об'єктом:

const car = {
    producer: 'BMW',
    model: 5300,
    year: 2010,
    average_speed: 100,
    fuel_tank_capacity: 30,
    average_fuel_consumption: 10,
    drivers: ['Maria', 'Luci', 'Bogdan']
};

// 2 Додавання ім’я водія у список
car.drivers.push('Oleg');
console.log(car);

// 3 Перевірка водія на наявність його ім’я у списку
let checkDriver = car.drivers.includes('Maria');
console.log(checkDriver);

// 4 Підрахунок необхідного часу та кількості палива для подолання переданої відстані з середньою швидкістю. Враховуй, 
// що через кожні 4 години дороги водієві необхідно робити перерву на 1 годину. 

let distance = +prompt('Яку відстань треба подолати водію?');
let timeForDistance = distance / car.average_speed;
let breaksCount = Math.floor(timeForDistance / 4);
let totalTime = (timeForDistance + breaksCount).toFixed(1);

let fuelForDistance = distance * car.average_fuel_consumption / 100;
console.log(`Для подолання відстані ${distance} км потрібно ${totalTime} годин та ${fuelForDistance} літрів палива`);

// Norma
// Створити об'єкт, що описує час (години, хвилини, секунди), і такі функції для роботи з цим об'єктом:

const nowTime = new Date();

const time = {
    hours: nowTime.getHours(),
    minutes: nowTime.getMinutes(),
    seconds: nowTime.getSeconds(),
    creationTime: nowTime.toLocaleTimeString('uk-UA')
};

// 1 Для виведення часу на екран.
console.log(time.creationTime);

// 2 Зміни часу на передану кількість секунд.

let addSeconds = +prompt('Яку кількість секунд додати до теперішнього часу?', 45);
nowTime.setSeconds(nowTime.getSeconds() + addSeconds);

time.hours = nowTime.getHours();
time.minutes = nowTime.getMinutes();
time.seconds = nowTime.getSeconds();
time.creationTime = nowTime.toLocaleTimeString('uk-UA');

console.log(`Новий час: ${time.creationTime}`);

// 3 Зміни часу на передану кількість хвилин.

let addMinutes = +prompt('Яку кількість хвилин додати до теперішнього часу?', 45);
nowTime.setMinutes(nowTime.getMinutes() + addMinutes);

time.hours = nowTime.getHours();
time.minutes = nowTime.getMinutes();
time.seconds = nowTime.getSeconds();
time.creationTime = nowTime.toLocaleTimeString('uk-UA');

console.log(`Новий час: ${time.creationTime}`);

// 4 Зміни часу на передану кількість годин.

let addHours = +prompt('Яку кількість годин додати до теперішнього часу?', 45);
nowTime.setHours(nowTime.getHours() + addHours);

time.hours = nowTime.getHours();
time.minutes = nowTime.getMinutes();
time.seconds = nowTime.getSeconds();
time.creationTime = nowTime.toLocaleTimeString('uk-UA');

console.log(`Новий час: ${time.creationTime}`);