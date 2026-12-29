function launchBrowser(BN, callback){

    if(callback(BN)){//trure
        console.log(`Launch URL of the application as ${"https://google.com"}`);
    }
    else{ //else
        console.log(`Please try with valid browser`);
    }
     
}

 function BrowserType(BrowserName){
    switch(BrowserName){
          case "chrome":
            return true; 
          case "firefox":
            return true;
          case "IE":
            return true;
          default:
             return false;
    }
} ///eitehr true or false  //false

launchBrowser("firefox", BrowserType);


let add= (a,b)=>{
    console.log(a+b);
}
let sub= (a,b)=>{
    console.log(a-b);
}

function Calc(a,b,callback){
    return callback(a,b);
}

//Calc(10,20, sub);


Calc(10,20, function multip(a,b){
    console.log(a*b);
});

//A callback fucntion is a fucntion which accepts or pass one function as a argument to antoher fucntion

//Map, reduce, filter, & Promises




