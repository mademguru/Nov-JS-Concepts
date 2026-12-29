

export let a=10;
//console.log(a);

 export function add(a, b){
    console.log(a+b);
    
}

export function sub(a,b){
    console.log(a-b);  //internal mechanism
}

 export default function test(){
    console.log(`Test function.....`);
}

//add(10,20);

//using export keyword we are using one file function in another file