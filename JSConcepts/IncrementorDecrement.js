
//++ /--


//post increment
let a=1;
let b=a++;
console.log(b);
console.log(a);


let x=-99;
let y=x++;
console.log(y);
console.log(x);


//pre-increment

let p=1;
let q=++p;
console.log(q);
console.log(p);


let p1=-99;
let q1=++p1;
console.log(p1);
console.log(q1);


let u=0;
let v=++u;
console.log(u);
console.log(v);


let t=2;
let r= --t;

console.log(t);
console.log(r);


//for(int, condition, incr/dec){
//print stat}

let amount=100;
console.log(amount--);
console.log(amount);



let i=11;
let j= i++ + ++i;
console.log(j);
console.log(i);


console.log(10==10); //loose compare only compare content

console.log(10==="10") ; //strict compare it will compare both data and datatype

if
if else 
if else if
if  if else
if else if else
nested if
switch case


if(condition) --> true or false

if (condition)true{
    execute this statement
}

if(10==="10"){ //true false
    console.log(`Both are same`);
}

if(true){
console.log('Hi...');    
}

if(true){
    console.log('Hi...'); //true
}
else{
    console.log('Bye...'); //false  unreachable code
} //hotcodding the statement


let isExist=false;

let browser= page.locator().isvisisble();

if(browser){
    console.log(`Hii`);
}
else{
    console.log(`Bye..`);
}


let loginbut=page.locator().isEnabled();
if(loginbut){
    console.log(`click on login button`);
}
else{
    console.log('throw error');
}


let marks=90;
if(marks>=90){  //92> or =90 //true
    console.log(`A Grade`); //print A Grade
     if(marks>=95){ //false
        console.log('A++');
        if(marks==100){
            console.log(`Eligible for scholar ship`);
        }
        else{
            console.log('Not Eligble for Scholar ship');
        }
     }
}
else if(marks>=80){
console.log(`B++ Grade`);    
}
else if(marks<=80){
    console.log(`B Grade`);
}

//if we have 3 or 4 conditions go with if,else 




