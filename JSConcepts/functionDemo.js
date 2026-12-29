

function add(a, b){
    console.log(a+b);  //30 
}

let res = add(10,20); //30
console.log(`-=====`);
console.log(res);  //undefined

function multiple(a, b){
     return a*b; //after executing this fucntion result is  10, 20=200
}

let result = multiple(20,20); //at the time of writing code no erorr but while execution it show error
console.log(result); //200


//

function test(){
    console.log(`This is test function`);
}

test();

function add(a,b){
    return a+b;
}

let ref=add(10,20);


console.log(ref);
//Js we can directly define function and we can call fucntion with function reference

console.log(a); //before initializing an reference we are calling that
let a=10; //hoisting in js not possible for let  //Error Before initalization we can't call an value

console.log(b); //undefined //if no value or not assigned
var b=20;

//let & const hositing will throw an error saying before initalization an reference we are calling that
//var It won't throw any error it will show undefined

 
testDemo1(); //function calling //before init we are calling is noting but hoisiting in js

function testDemo1(){
    console.log(`This is hoisited testDemo fucntion`);
}   //Before inita an function we are calling


//Hoisting concept is applicable  for fucntions & var variable
//for let and const it will throw an error



function test11 (a, b, user= "chrome"){
    console.log(`${a} and ${b} and ${user}`);
}

test11(10,20);  //user is default value

function stndMarks(stndName){
      switch(stndName.toUpperCase()){ //RAVI into ravi
        case 'RAVI':
            console.log(`90 Marks`);
            break;
        case 'UDAY':
            console.log(`80 Marks`);
            break;
        case 'SHAM':
            console.log(`70 Marks`);
            break;
        default:
            console.log(`No Matching name available`);
        
      }
}
stndMarks('ravi');   //toUpperCase() and toLowerCase are the default fucntions convert upper to lower and lower to upper

//join(" "); in array


//Types of functions:
//-----

function TestRemo(){
    console.log(`Normal fucntion`);
}

TestRemo(); //we can call with the help of function name

function multiple(a,b){
    console.log(`Arguments fucntion`);
    return a*b;
}

let rest= multiple(10,20);
console.log(rest);

                        //arguments       //hre browser=chrome is my default value
function browserName(username, password, browser='chrome'){
    console.log(`Login with ${username} and ${password} with ${browser}`);//here browser is default 
}

browserName("user", "user@123" )//parameters


//IIFE --> function Immeditate Invocate Functional Expression

(async ()=>{
    console.log(`This is IIFE Function`);
}) (); ///By using this function apporach we are building multiple examples of palywright

(async (a,b)=>{
    console.log(`This is IIFE Function with ${a} and ${b}`);
}) (10,20);

          //we have 1 arugment
(async (browerName)=>{
    console.log(`Browser name is ${browerName}`);

})('chrome'); //Immediate Invocate function //Note IIFE function there is no name
 //how many paramter 1   IIFE Immediate Invocate Fucntional Expression

  //async

  let asyncfun=async()=>{
    console.log('Async arror fucntion');
  }
  asyncfun();

  let additon=async(a, b)=>{
    console.log(`Addition of two numbers is ${a+b}`);
  }  //No name function

  additon(10,20);


  export let demo1= (browserName)=>{
    console.log(`NO name and No async fucntion with ${browserName}`);
  }

  console.log(`==================`);
  demo1("Chrome"); // expecteing 1 pramenter


  let stacked= function  (){
    console.log(`No name fucntion without async and function keyword`);
  }


stacked();


()=>{

}

async()=>{

}

let zz=(a,b) =>{

} ;
zz(10,20);

let ref111= function(){

}

let world = function(a,b){
    console.log(`Hello World`);
    console.log(`${a} and ${b}`);
}
world(10,30);



(async()=>{

}) (); //IIFE

function test(){

}


let users={
    name:'sham',
    age: 20,
    loction: "Hyderbad",
    demo: function(){
        console.log(`This is users fucntion`);
    }
}  //Object

users.demo();


let empdata={
    name:'peter',
     age: 22,
     isActive: true,
      test(a){
        console.log(`This is test function of ${a}`);
      }
}
empdata.test(10);


let StndData={ //ref stored in stack memory  here stndData is ref of object
    name: 'Ravi',
    age: 22,
    occupation: 'Trainer',
    mechanism: function (){
        console.log(`Playwright Trainer name is ${this.name}`);
    } //here data stored in HEAP memory
}

StndData.mechanism();

//Nornam
//()
//let a= async(){
   // }
   // let z=()=>{
    //}


    function login(username, password, role="admin", status="Active"){
        console.log(`USer inforamtion is ${username} and ${password} and ${role} and ${status}`);
    }
    login("Tom", "Tom@123");

    let aas=[10,20,30];  //aas stored in stack and data in heapmemory

    //login stack and fucntion data stored in heap memory


      let initbrowser= (a, b)=>{
        console.log(`Annonymous function`);
        console.log(`${a} and ${b}`);
      }

      initbrowser(10,20);


     let initBrowser= function (browserName){
        switch(browserName.trim().toUpperCase()){
            case 'CHROME':
                console.log(`Launch chrome browser`);
                break;
            case 'FIREFOX':
                console.log(`Launch Firefox browser`);
                break;
            case 'IE':
                console.log(`Launch IE browser`);
                break;
            
        }
     }

    initBrowser("ie"); //Functional Identifier //IE


   let functionalIdey = (browserName)=>{
          switch(browserName.trim().toUpperCase()){
            case 'CHROME':
                 return true
            case 'FIREFOX':
                   return true;
            case 'IE':
                  return true;
            default :
            return false
        }  
    } //this fucntion wil return true or false this result is using input for another expressions //this is called return tyep 
    //of the fucntion either true or false

    if(functionalIdey("SAFARI")){ //
        console.log(`Launch URL of the application`);

    }
    else{
        console.log(`No browser launched`);
    }


    


    (()=>{
        console.log(`IIFE function`);
    })(); //IIFE Immediate Invoke FUnctional Expression


      let num=()=>{
        return 10;
      } //After execution this fucntion it will return 10 as output

      let value=num();
      console.log(value);


      function devices(...device){ //rest parameters
            console.log(device); //this will print in the form of array
             for(let dec of device){
                console.log(dec); //this will print one by one
             }
      }

        devices("IPhone", "Samsung", "Nokia");

        //Inbuilt multiple methods of jS



        let sdet={
            name:"peter",
            age:22,
            role:"QA"
        }

        console.log(sdet.name);
        console.log(sdet["age"]);
        console.log(sdet["name"]);

        

        
    

    


