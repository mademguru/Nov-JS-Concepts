//Pw is developed with callback, promises, async and destructing

//let a=10;
//console.log(a);

//clear way of extracting the values form array or object and assign them to variables

let [a,b,c]=[10,20,30];

console.log(a);
console.log(b);
console.log(c);

let arr=[40,50,60];
let[x,y,z]= arr; 

console.log(x);
console.log(z);

console.log(`==========`);

let[p, ,q]=arr;
console.log(p);
console.log(q);

//This will destructure data based on positions

let ar= [10,40];
let[a1,b1=50]=ar;  //if no value in particular position then it will consider default value
console.log(a1,b1); 

let numb=[1,2,3,4,5,6];

let [z1,z2, ...pop]=numb;

console.log(z1); //1
console.log(z2); //2

console.log(pop); //3 4 5 6  //array desctructoring

//Object Destructor

let user={
    name:"peter",
    age:22,
    salary:25000,
    isactive:true
}

let {name, age, isactive}=user;
console.log(name);
console.log(age);
console.log(isactive);

let {sname, sage}= user;
console.log(sname);
console.log(sage);

let page={
    browserName:'chrome',
    url:"https://google.com",
    port: 1010
}

let {browserName, url}= page;
console.log(browserName);
console.log(url);

function launchBrowser({browser, headless, url}){
     console.log(`Launch ${browser} browser with headless as ${headless} and url is ${url}`); 
}

let bPage={
    browser:'chrome',
    headless:true,
    url:'https://google.com'
}

launchBrowser(bPage);


let demo1=async ({test})=>{
    console.log(test);
}

let ss={
    test:'chrome'
}

demo1(ss);

//import and export data 




