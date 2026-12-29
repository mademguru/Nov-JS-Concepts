//map --> It will transform data we go with map

let num=[1,2,3,4,5];

 let res=num.map(e=> e*2);
 console.log(res);  //map will transform every element in a given array
 //it will return new Array

//e=> e*2  (e)=>{return e*2}  //if we have one parameters and one console statemetn then () and {} are optional

let EmpNames=["Sham", "Peter", "Navya", "Balu"];  //Add Rao to all this names
//I want to convert each array element into capital

let upper= ele=> ele.toUpperCase()

  let Allwords=EmpNames.map(upper);
  console.log(Allwords);  // new array

  let devices=["Mac", "Earpods", "IPad"];

  let newRes=devices.map(ele=> ele.concat(" Apple"));
  console.log(newRes);

  //What is map=> map will transform data from one format to another format using callback and it will new Array


  //Filter

  let ages=[10,25,45,50,70];

  let even=ages.filter(e=> e%2===0);
  console.log(even);

  let eligibleages=ages.filter(ele=> ele>25);
  
  console.log(eligibleages);


  let products=[ 'Mac Apple', 'Earpods Apple', 'IPad Apple', "Tablet samsung","Foldable samsung" ];

  let newSamsungproducts =products.filter(ele=> ele.includes("samsung")).map(p=> p.concat(" New Products"));

  console.log(newSamsungproducts);

  //filter will filter elements based on condition it will return new filtered array


  //reduce: combine entire data into one, it will return single string or single value

  let EmpAdd= ["120", "A", "Rainbows Apartment", "Hyd", "India"];

  let combineAddress=EmpAdd.reduce((address, word)=>address+word+" ");

  console.log(combineAddress);

  console.log(typeof combineAddress);

  let numbers=[10,20,30,40,50,60];
  console.log(typeof numbers);

  let totalcount=numbers.reduce((a,b)=> a+b, 0);

  console.log(totalcount);

  console.log(typeof totalcount);

  
let nam="my name is khan";

let resu=nam.split(" ").map(ele=> ele.charAt(0).toUpperCase()+ele.slice(1));
console.log(resu.join(" "));


//

let ss="gurumohanreddy";

const charcount=ss.split("").filter((ch)=> ch!==" ").map(ch=> ch.toLowerCase()).reduce((acc,e)=> 
  {acc[e]=(acc[e]||0)+1; return acc}, {});

console.log(charcount);

