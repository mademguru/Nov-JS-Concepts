

//false, 0, -0, 0n, "", null, undefined, NaN


if(-0){ //apart from 0 other values are consider as Truthy values
    console.log(`True area`);

}else{
    console.log(`False area`);
}


if(undefined){ //apart from 0 other values are consider as Truthy values
    console.log(`True area`);

}else{
    console.log(`False area`);
}

if(NaN){ //apart from 0 other values are consider as Truthy values
    console.log(`True area`);

}else{
    console.log(`False area`);
}

// false o, -0, 0n, Nan, null, undefined, ""

if(" "){ //yes data but empty data
    console.log("true ara");
}
else{
    console.log("false area");
}

//truthy 
if(true){
    console.log(`True area`);
}

//true, 1,42,-5, "hello", []. {}, function(), new Date(), infinity


if(true){
    console.log(`True area`);
}

if(42){
    console.log(`True area`);
}

if(" "){ //instead of nothing there is some thing //true
    console.log(`True area`);
}

if([]){ //empty array consider as true
    console.log(`True area`);
}

if({}){ //empty object consider as true
 console.log(`Truthy value`);
}

if(""){ //empty string consider as false
    console.log('True');
}
else{
console.log(`false`);    
}

//Note empty array or empty object wil consider as truthy value

if("false"){  //consider as string with data
    console.log(`True area`);
}else{
    console.log(`False area`);
}

//Note: Empty array or object consider as truthy, empty string consider as false, if any space in string consider as truthy

if(new Date()){
    console.log(`True`);
}else{
    console.log(`false`);
}
