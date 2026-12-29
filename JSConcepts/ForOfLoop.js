
let num= [10,20,30,40]; //length=4, hi=3, lo=0

console.log(num);

for(let number of num){ //of object, data 
    console.log(number);
}


let names=["sham", "Ram", "Sunder", "peter"];

//If sunder is available tell him hi then break

                           
for(let i=0; i<=names.length-2;i++){  //For partial amount of iteartion or reverse iteration go with for loop
    if(names[i]=='Sunder'){
        console.log("Hello SUnder");
        break;
    }
}

for(let i=names.length-1;i>=0;i--){

     if(names[i]=='Ram'){
        console.log("Hello Ram");
        break;
    }

}

for(let name of names){  ///for of loop //with out condition i want to loop entire array go with for of loop
    if(name=="Guru"){
        console.log("Hi Sunder");
        break;
    }
}

//For of loop only itearte in forword direction, no reverse direction


//Note: For partial iteration go with for loop or reverse iteration go with for loop
//Which any condtion just loop elements go with for of loop

//for in loop
//while loop, do while loop, for loop, for of loop


let nam=["sham", "Ram", "Sunder", "peter"];

for(let i=0; i<=nam.length-1;i++){
    console.log(nam[i]);
}

let empData=["Peter", 30, 'SDET', 20455, true];

for(let emp of empData){
    console.log(emp);
    if(emp=="SDET"){
        console.log(`10% bonus`);
        break;
    }
}


for(let i=0;i<=empData.length-1;i++){
     console.log(empData[i]);
    if(empData[i]=="SDET"){
        console.log(`5% bonus`);
        break;
    }

}




