

//Callback function :
 //passing one function as a parameter or arguments to another fucntion

 function demo(){
    console.log("demo fucntion");
 } //normal function

 function add(a,b){ //number ,a,b are number reference
    return a+b;  //addition of two numbers //two parameters or two arguments fucntion
 }

 function launchB(browserName){ //string as a arguments //browserName is string reference
     if(browserName==="Chorme"){
        console.log(`Launch chrome browser`);
     }else{
        console.log(`Not a valid browser`);
     }
      
 }
  launchB(12343);
 launchB("Chorme");  

 function test(demofunction){  //test function expectign demoFucntion as callback

 }  //Callback is nothing but calling another function as a parameter to this function is known as callback fucntion


 let hifun= ()=>{
    console.log(`Hello demo`);
  } //arrow function

  

  function demotest(callback){
     callback();
  }

  demotest(hifun)


function breakfast(name){
    console.log(`Hey ${name} had your breakfast`);
}

function wish(name, callback){
    callback(name);
}

wish("Ravi", breakfast);


function sayHello(name){
    console.log(`${name} hello friend`);
}

function greed(name, callback){
     callback(name); //sayHello(Ravi)
}

greed("Ravi", sayHello);


function greed1(name,callback){
    callback(name);
}


greed1("Sai", (name)=>{
    console.log(name);
} );

let fun11=(name)=>{
    console.log(name);
} 


function demo(browserName, callback){
    callback(browserName);
}

demo("Chrome", function bro(browser){
    console.log(browser);
})


function bro(browser){
    console.log(browser);
}








