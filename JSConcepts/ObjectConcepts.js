

//Objects storing data in the form of Keys and values

//keys and values

let stndInfo = ["peter", 21, "SDET", 204550, true];   //clg(stndInf0[0]);// 204550
//  name=peter, age=21, role sdet, salary 204550, isacitve true
//if we want to store data in the form of Keys and values go with object

console.log(stndInfo);

let stndInfomation = {
    name: "peter",
    age: 22,
    role: "SDET",
    salary: 20455,
    isactive: true,
    place: "hyderabad"
}

//Note in object data will be iterate on the basics of Key

console.log(stndInfomation.age);
console.log(stndInfomation.salary);
console.log(stndInfomation.isactive);

console.log(`Student name is ${stndInfomation.name}`);

console.log(stndInfomation.place); //In java it will throw error

let addrress = {
    flatno: 101,
    zipcode: 500042,
    colony: "HMT Colonly",
    city: "Hyderabad"
}

console.log(addrress.city);
console.log(addrress.zipcode);

console.log(addrress.colony);

//Note in Objects without key we can't print data


let user = {
    name: "peter",
    age: 22,
    role: `SDET`,
    salary: 20455,
    isactive: true,
    address: {
        flatno: 101,
        zipcode: 500042,
        colony: "HMT Colonly",
        city: "Hyderabad",
        postion:{
            long: 25.4645789,
            lati:27.578900
        }
    }
}

console.log(user.salary);
console.log(user.address.colony);
console.log(user.address.city);
console.log(user.isactive);
console.log(user.address.postion.lati);

//Note in object we print data on the basics of . and []

//console.log(user[salary]);



let addrr = {
    flatno: 101,
    zipcode: 500042,
    colony: "HMT Colonly",
    city: "Hyderabad", 
     position: {
        long:21.234567,
        lat:71.67890
     }
}

console.log(addrr.city);
console.log(addrr["colony"]); // in object data will be printed on the basics of . and [] symbol

console.log(addrr["position"]["long"]);
console.log(addrr.position.long);

addrr.city="Benagalore";

console.log(addrr);

//If you update any value in object it will take latest value




let addrr = {
    flatno: 101,
    zipcode: 500042,
    colony: "HMT Colonly",
    city: "Hyderabad",
    zipcode: 516180, 
    courses:["java", "python", "C", "Oracle"]
}

console.log(addrr.zipcode); //duplicates allowing then it will take latest value

console.log(addrr.courses);


//for of loop to object data

let a=[1,2,4,45,55]; //object

for(let data of a){
    console.log(data);
}

console.log(`===========`);

for(let i=0;i<=a.length-1;i++){
    console.log(a[i]);
}//using of or for loop we used to print object data

console.log(typeof a); //object


let adds = {
    flatno: 101,
    zipcode: 500042,
    colony: "HMT Colonly",
    city: "Hyderabad",
    zipcode: 516180, 
    courses:["java", "python", "C", "Oracle"]
}

for(let key  in adds){
    console.log(`Keys is ${key} and value is ${adds[key]}`);
}

//for in loop is used to print data of keys and values
//for of loop is used to print only object data nothing but array data

console.log(typeof adds); //Both arrays and Object typeof in js is Object

console.log(adds.courses);

adds.courses="playwright";

console.log(adds.courses);



let u1={
    name:'sham',
    age:30,
    city: 'hyd'
}

let u2={
    name: 'peter',
    age: 28,
    city: 'bengalore'
}

let u3={
      name: 'madhu',
      age: 31,
      city: 'coimbature'
}

u1=u2;

console.log(u1); // //peter
console.log(u2);  //peter
console.log(u3);


  let z=12345678;
  console.log(z);  ///No class, no object creation we can directly define data and print data

  

  //In multiple ways we can define functions in javascript

  function demo(){
    //business logic will written here
    console.log("hello test");//type function with name 
  }
   demo();

   function printInfo(){
    console.log(`This is print infromation`);
   } 
   printInfo();

   function userName(age){
    console.log(`user name is ${age}`);
   }

   userName(25);

   function additon(a, b){
    console.log(a+b);
   }

   additon(10,"Guru");


   function multiply(a,b){
    console.log(a*b);
   }

   multiply(10, "guru");

   function division(a, c){
    console.log(a/c);
   }

   division("Guru",30); //NAN

   let c=10;
   let d= "Guru";
   console.log(c*d);


   function add(a, b){
    console.log(a+b);
    }

  let res=add(1000, 2000); // 3000

  console.log(res);


  let data={
    name:"sham",
      demo(){
        console.log(`${this.name}`);
      }
  };//this keyword is used to call current object data into function


  data.demo();


