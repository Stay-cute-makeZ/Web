//
//
// const Student =
// {
//     Name: "Uson",
//     SurName: "Azizov",
//     Group: "Cyb-25",
//     date: 15,
//     Student: true,
//     Naprav: "CyberSecuirity"
// }
//
// const Bank = {
//     check: "1280010045891234",
//     valute: "$",
//     balance: 200,
//     blocked: false,
//     NameVlade: "Mambeti Klous"
//
// }
//
// let Name = prompt("Напишите имя:");
// let SurnName = prompt("Напишите фамилию:");
//
// console.log("Здравствуйте", Name, SurnName);



//Калькулятор задание 1
// let n = prompt("");
//
// for (let i = 1;i<=10;i++) {
//     console.log(n + " x "+i+" = " + n * i);
// }
// задание номер 2
// let card = ["2414142", "212121"];
// let c = 0;
// for (let i = 0; i < card.length; i++){
//     if (card[i][0]==4){
//         c++;}
// }
// console.log("Карт виза"+c+"из "+card.length);

// задание номер 3
// let card = prompt();
// let lit = Number(prompt());
// let piont = 0;
// if (card == "SILVER") {
//     piont = lit * 0.5;
// }
// else if (card == "GOLD") {
//     piont = lit * 0.75;
// }
// else if (card == "PLATINUM") {
//     piont = lit;
// }
// console.log(piont);
//

// задание номер 4
// function getRange(a, b, s = 1) {
//     let f = [];
//     for (let i = a; i <= b; i += s) {
//         f.push(i);
//     }
//
//     return f;
// }
// console.log(getRange(1, 10));
// console.log(getRange(10, 30, 5));

// задание номер 5
// function myReserv(str) {
//     let result = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         result += str[i];
//     }
//     return result;
// }
// console.log(myReserv("123"));

//задание номер 6
// function maskCard(card,x="X") {
//     let result= "";
//
//     for (let i=0;i<card.length; i++) {
//         if (i < 6||i>=card.length-4){
//             result += card[i];}
//         else {
//             result += x;}}
//     return result;
// }
// console.log(maskCard("4815154823541789"));
// console.log(maskCard("4815154823541789", "*"));




