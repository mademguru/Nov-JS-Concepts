
//if, if-ese nested if else 

//but perfomance wise switch is good compare to if-else


//syntax of switch case
//    switch(key){
//     case 1
//         logic
//     case 2
//         logic
//     case 3
//        logic
//    }


let browser ="Brave";

switch(browser){ // In switch case decision will be taken at switch level
    case "chrome":
        console.log(`Launch chrome browser`); //after my req statemetn is availab then it will break
        break;
    case "firefox":
        console.log(`Launch firefox browser`);
        break;
     case "edge":
        console.log(`Launch edge browser`);
       break;
    case "opera":
        console.log(`Launch opera browser`);
        break;
    default:
        console.log(`No matching browsers`);
    
}

//console.log("launch url of the aplication");

//In switch cases break is mandatory, if we don't pass switch it wil execute all cases from matching

//if else if why need to use switch
//switch case is faster exectuion compare to if else if 
//in switch case default option is optional


//     let brow='opera';

//     if(brow==='chrome'){ //false
//         console.log('launch chrome');
//     }
//     else if(brow==='safari'){ //false
//         console.log('launch safari');
//     }
//     else if(brow==='opera'){ //false
//         console.log('launch opera');
//    }else{  //this will print false statement
//   console.log(`Please pass right browser`);   //  
// }


let bro= "CHROME";

switch(bro.toLowerCase()){ // In switch case decision will be taken at switch level
    case "chrome":
        console.log(`Launch chrome browser`); //after my req statemetn is availab then it will break
        break;
    case "firefox":
        console.log(`Launch firefox browser`);
        break;
     case "edge":
        console.log(`Launch edge browser`);
       break;
    case "opera":
        console.log(`Launch opera browser`);
        break;
    default:
        console.log(`No matching browsers`);
        break;
    
}


let day="Friday"

switch(day){
    case "Monday":
        console.log(`Upma`);
        break;
    case "Monday":
        console.log(`Dosa`);
        break;
    case "Tuesday":
        console.log(`Idly`);
        break;
    case "Sunday":
        console.log(`Poori`);
        break;
    default:
        console.log(`This is default`);
        break;
    case "WednessDay":
        console.log('Today fasting');
}//After defualt switch case allows case condition as well


//In JS duplciate cases will allow but it wil consider only first matching case


let isElementActive=false;

switch(isElementActive){
    case true:
        console.log('click on that element');
        break;
    case false:
        console.log(`Element is not visible on webpage`);
}

//When we need to use switch case:
//I want to run my code in mulitple browser 1 chrome, 2 firefox
//I want to run my applciation in mulitple environment QA, UAT, Stag, Prod


let url="stag";

switch(url){
    case "qa":
        console.log("https://qa.com");
        break;
    case "uat":
        console.log("https://uat.com");
        break;
    case "stag":
        console.log("https://stag.com");
        break;
    case "prod":
        console.log("https://prod.com");
        break;
}

//Nested switch case in JS

let envr="UAT";

let username="ProdMan";

switch(envr){
    case "QA":
        console.log(`Run my testcase in QA Env`);
           switch(username){
            case "Admin":
                console.log(`Login with Admin user`);
                break;
            case "ProdMan":
                console.log(`Login with ProdMan user`);
           }
        break;
    case "UAT":
        console.log(`Run my testcases in UAT env`);
        break;
}

