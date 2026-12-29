

//Array is an container which is used to store data
//It may be any type of data

let a=10; //In one reference we are storing only one data

//I want to store some collection of numbers
//<datatype><refere>= [data]
            //0,1,2,3,4    apart form this positions any position should be undefined
let numbers=[10,20,30,40,50, 60];
console.log(numbers);

console.log(numbers.length);
console.log(`Highest index is ${numbers.length-1}`); //highest index =4

console.log(numbers[0]);//retriving data the basics of index
console.log(numbers[5]);//undefiend  //In js it will give undefined, Java Array index out of bounce exception


numbers[0]=100; // This will replace o position data with 100
console.log(numbers); //

numbers[-1]=200;
console.log(numbers);

console.log(numbers[6]);

numbers[10]=500;
console.log(numbers);

console.log(numbers.length);

//In array data will be stored in the form of index based index based start counting from 0,1,2,
// 0,1,2,3,4,5,6....
// When fetch length of array it will start counting from 1,2,3,4 


let b=20;
//Note: IN array numbers will be stored in index based 
//what is the index value of 10 //0
//what is the index value of 50 //4


let empData= [101, "Guru", 35, 20455, "CBRE", true]; //storing this type of should be in the form of Key and values
console.log(empData); //for storing emp data or organization or student data we use object

console.log(typeof empData);

let nums=[10,20,30,40,50];
console.log(typeof nums);

let names= ["sham", "peter", "ram"];
console.log(names);
console.log(names.length);
console.log(names[2])
console.log(names[4]);
names[5]= "Guru";
console.log(names);

let p=[10,10,20];
console.log(p[1]);

const q=[10,20,30];
console.log(q);
q[3]=10;
console.log(q);

//is array is fixed in size, no, we can add data on index based

let w=[10,20,30,40]; //same type of data [numbers]
w[3]="Guru";
console.log(w);  //homogenius[same type of data] to other type of data

const z=[10,20,40,40];

z[3]="Guru";

console.log(z);


let x=10; let y=20;

const w=10;
console.log(w);
w=20;
console.log(w); //modifcations are not allowed in constants

const names=["sham", "ram", "peter"];
console.log(names);
names.push("guru"); //push is used to add data
console.log(names); //modification allowed

const names= ["sham", "ram"]
console.log(names);

//Note: data modify is allowed in arrays and objects for const becoz const is stored in stackmemory
//data stored in heap memory const reference stored with one id, we are not chainging id only data is chaning
//if we change reference id then it will give error

//const won't allows modification in js but why allowed in array

//IN arrays or object modifciton is allowed because 


let s= "Sunder";
console.log(Array.from(s));

//While loop, do while loop, and for loop













