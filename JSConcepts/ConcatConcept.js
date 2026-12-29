

let a =10;
let b=30;
console.log(a+b);// 40

let x="hello"
let y="Automation";

console.log(x+y);

//if we provide two strings this will concat as outpu

let a1 =10;
let b1=30;
//console.log(a+b);// 40

let x1="hello"
let y1="Automation";

console.log(a+b+x+y); //befor string additon allows

console.log(x+y+a+b);//helloautomation1030 //after stirng addition not allowed

console.log(x+y+(a+b)); // DAMS //Division, Addition, Multiplication and subtraction

console.log(a+b+x+y+a+b);// 

//concatnation can be achieved with + symbol
//if numbers do addition if strings do concatination

//template literals:
//------


let paragraph= `hi this is "playwright" training `;

console.log(paragraph);

console.log(`I love "javaScript" language`);

console.log(`THis product name is "macbook's" and price is '120 $' `);

//dynamic data

let username="supervisior";

console.log(`Welcome ${username}`);

console.log('welcome new role', username);

let product='Samsung'
let price=1100;

console.log(`My product is ${product} and price is ${price}`);

let playerName= "Rohit Sharma";

console.log(`man of the match goes to ${playerName}`);


let n1=100;
let n2=1000;

console.log(`This sum of n1 and n2 is ${n1+n2}`);


//let username="automation@gmail.com";
let password="testing@123";

console.log(`user Credentials are ${username} and ${password}`);

//string can be define in three ways '', "", ``

//addition

console.log(1+1);//2
console.log(1+"1");//11

//Note: Apart form addition if we pass any symbol then it will convert into to that

console.log(1-"3");//-2

console.log(10/"2");


console.log(10+"2");


console.log("Hello"-5);//NAN

console.log("Hello"+5);

console.log("hello"-"hi"); //NaN

console.log("Hello"+"Hi");

console.log(1*"1");

console.log(-1+1*"1"); //DAMS

console.log(1+"1");

console.log(1+"1"-2);

//division

console.log(10/"2");//5

console.log("10"/"5");//2

console.log(10+"10"+10);


//unary plus operator
console.log(+"10"+20);

let billamount="1000";

console.log(+billamount+10);

console.log(-1+"1");

console.log("1"-1);


// //comparison operator:
// -----
// == &===
// ==loose comparision
// ====strick comparison
// //comparision operator return type is boolean //true, false


console.log(10==10); //true

console.log(10=="10"); //In loose compare, compare only data not typeof


console.log(10==="10");//in === compares both data and datatype
//In == only compare content not datatype

let bill="1000";
console.log(bill==1000);


console.log(true===1);//default value of true is java or js is "1" and for false o

//IN our real time mostly goes with == comparison

console.log('A'==='a');//in both == & === both return false
console.log('A'=='a'); //false

//Increment/ decrment
// //++ denotes increment of number
// -- denotes decrement of number

// before or after

// post after the referen
// pre before the refere

// ++a //pre-increment
// a++ //post increment

let c=1;
let d=c++;

console.log(c);
console.log(d);


let v=10;
let w=++v;
console.log(v);
console.log(w);