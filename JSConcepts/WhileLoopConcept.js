
 //inital
// while(condition){
//     //statement  //true/false
//     //incremtn
// }


let i=1; //1
while(i<10){ //1<or =10 //2<=10 //true //3<=10 true //4<=10 //10< or =10 //true 11< or =10 //false 10<10 //fasle
    console.log(i); // 1,2,3 ....9
    i++;  //1+1 //2+1 3+1.......9+1= 10 10+1= 11
     
}

//initailzation, condtion, printstatement & increment/decrement


let k=10; //init
while(k>=1){ //condit //10,9,8,7,6,5,4,3,2,1,0,
    console.log(k); //print
    k--; //decrement

}


//print 10 to 1 in same line 10 9 8 7 

//i=i+1; increment 1 nimber

//i=i+2; every time incremetn 2 number


let l=10;
while(l>=0){ //10>=0 //t //8>=0//t 6>=0
    console.log(l); //10, 8
    l=l-2; //10-2=8 l=8-2=6
}

//initailzation, condtion, printstatement & increment/decrement
let z=0; //i
while(z<=10){ //c
    console.log(z);
    z=z+2;

}

let q=1;
while(q<=10){
    console.log(q);
    q=q+2;
}

//in while loop also we can use break statement
// when our conditon is met true then we break our logic

//When a value is 5 print guru and break my loop

let a=1; //init
while(a<=10){ //condition 1<=10 T 2<=10//T 3<=10//T , 4<=10 5<=10
    console.log(a); //print 1, 2,3, 4, 5 
    if(a==5){ //1==5 2==5 ,3==5, 4==5 , 5==5 T
        console.log('Guru Automation'); //Guru Automation
        break;
    } //conditional statemetn
    a++; //increment/decrmeent //1+1=2, 2+1=3 3+1=4 4+1=5
}


let x=1;
while(x<=50){ //51<=50 //false
    console.log(x);
    if(x%5==0){
        console.log('Hello');
    }
    x++;
} //out of the loop 



let d=1;
while(d<=50){ //1<=50 //true
    break;// After immediate break it won't continue exeuction
    console.log(d); //un-reachable code
    d++;
}


//For loop
//     1      2,5,8,break       4,7,10             3,6,9
//for(init;   condition;          incr/de){ print statement}

//ANy loop initailiztion will take care at starting only
               
for(let w=1; w<=10;w++){ //1  1<=10//t 1+1=2 10< or =10 //T  10+1= 11< =10 Flas
    console.log(w); //1,2, 10
}

let y=1;
for( ; y<=10;y++){
    console.log(y);
}

let t=1;
for(  ; t<=10;  ){
    console.log(t);
    t++;
} //while loop 

for( ;true;  ){ //default true
    console.log("Hello"); //Unlimited number of times execution
}


// for( ; false; ){
//     console.log(`Hello`); //It won't execute atleast once also
// }

//while loop 

//init, condition, print, inc/de

let r=11;
while(r<=10){ //11<=10 //false 10< or =10 true  11<=10//break
    console.log(r); //No 10
    r++; //11
}

//Atleast one time without checking condtion i want to print data

//do while loop 

//do {print, increment/decrement;
// } while(condition);

let u=10;
do{
    console.log(u); //10  //here without checking conditon it will printing one time
    u++;//11
}while(u<=10); //12<=10 //

//Notes: When no of iterations are not fixed go with while loop exp pagination, frames, 
//If we know no of iterations go with for loop

//Atleat one time without checcking condtion print data go with do while 

///years go with while

//loop for  dropdown, calendar month interation, month dates interation

//truthy/falsy stateme
 
//1 true  All 
//0 false  " " false, "guru" true  Nan 10/"Guru" //NaN 10+"Guru", 1o-"Guru" //NaN false



