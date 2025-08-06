// // 1-masala
// const getUserInfo = (obj) => {
//   console.log(`Foydalanuvchi ismi: ${obj.name} , yoshi :${obj.age}`);
// };
// const user = {
//   name: "Sarvarbek",
//   age: 19,
// };
// getUserInfo(user);

// // 2-masala
// const addTax = (product) => {
//   const tax = (product.price * 12) / 100;
//   const pricewithtax = product.price + tax;
//   product.pricewithtax = pricewithtax;
//   return product;
// };
// const obj = {
//   price: 1000,
//   name: "phone",
// };
// const result = addTax(obj);
// console.log(result);

// // 3-masala
// const carInfo = (obj) => {
//   console.log(`Bu ${obj.color} rangli ${obj.model}, ${obj.year}-yil`);
// };
// const car = {
//   color: "qora",
//   model: "Kobilt",
//   year: 2025,
// };
// carInfo(car);

// // 4-masala
// const hasEmail = (obj) => {
//   return "email" in obj;
// };
// const user1 = {
//   name: "pampu",
// };
// const user2 = {
//   name: "sarvar",
//   email: "sarvarbekesonaliyev02@gmail.com",
// };
// const isFalse = hasEmail(user1);
// console.log(isFalse);
// const isTrue = hasEmail(user2);
// console.log(isTrue);

// // 5-masala
// const getTotalSalary = (employess1, employess2) => {
//   const common = employess1.salary + employess2.salary;
//   return common;
// };
// const total1 = {
//   name: "Sadi",
//   salary: 1000,
// };
// const total2 = {
//   name: "Sadiw",
//   salary: 2000,
// };
// const result1 = getTotalSalary(total1, total2);
// console.log(result1);

// // 6-masala
// const calculateSpeed = (car) => {
//   car.speed = car.distance / car.time;
//   return car;
// };
// const carInfo2 = {
//   model: "Kobilt",
//   distance: 150,
//   time: 3,
// };
// const result3 = calculateSpeed(carInfo2);
// console.log(result3);

// // 7-masala
// const calculateWorkTime = (worker) => {
//   worker.hourWorked = worker.end - worker.start;
//   return worker;
// };
// const time = {
//   name: "sarvar",
//   start: 4,
//   end: 6,
// };
// const result4 = calculateWorkTime(time);
// console.log(result4);

// // 8-masala
// const calculateVolume = (cube) => {
//   cube.volume = Math.pow(cube.side, 3);
//   return cube;
// };
// const volume1 = {
//   side: 4,
// };
// const result5 = calculateVolume(volume1);
// console.log(result5);

// // 9-masala
// const isPasswordStrong = (user3) => {
//   if (user3["password"].length >= 8) {
//     user3.isStrong = true;
//   } else user3.isStrong = false;
//   return user3;
// };
// const password1 = {
//   username: "sarvar",
//   password: "1234567",
// };
// const result6 = isPasswordStrong(password1);
// console.log(result6);

// // 10-masala
// const calculateBirthYear = (person) => {
//   person.birthyear = 2025 - person.age;
//   return person;
// };
// const year = {
//   name: "sarvar",
//   age: 16,
// };
// const result7 = calculateBirthYear(year);
// console.log(result7);

// //--------- 11-masala--------------//

// //--------qilo olmadim -----------//


// // 12-masala

// const checkFrozenStatus = (obj) => {
//   if (Object.isFrozen(obj)) {
//     console.log("Frozen");
//     return;
//   }
//   console.log("Not Frozen");
// };
// const carM = {
//   model: "Malibu",
// };
// Object.freeze(carM);
// const result10 = checkFrozenStatus(carM);
// console.log(result10);

// const carB = {
//   model: "BMW",
// };
// const result11 = checkFrozenStatus(carB);
// console.log(result11);

// // ----------13-masala-------------//

// //--------qilo olmadim -----------//


// // 14-masala
// const isItSealed = (obj) => {
//   if (Object.isSealed(obj)) {
//     console.log("Sealed");
//     return;
//   }
//   console.log("Not Sealed");
// };
// const iphone = {
//   brend: "iphone",
// };
// Object.seal(iphone);
// const result14 = isItSealed(iphone);
// console.log(result14);

// const redmi = {
//   brend: "samsung",
// };
// const result15 = isItSealed(redmi);
// console.log(result15);

// // 15-masala
// const checkPropertyZ = (obj, key) => {
//   return key in obj;
// };
// const book = {
//   title: "sarvar  ",
//   author: "esonaliyev",
// };
// const result16 = checkPropertyZ(book, "author");
// console.log(result16);
