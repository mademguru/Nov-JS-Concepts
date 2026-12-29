let u1={
    name:'sham',
    age:30,
    city: 'hyd'// let assume 1000 lines of data is there
}

let u2={
    name: 'peter',
    age: 28,
    city: 'bengalore' //1000
}

let u3={
      name: 'madhu',
      age: 31,
      city: 'coimbature' //10000
}
// execution started  //1 sham, 2 peter, 3 madhu

u1=u2;  //take u2 data as u1 now what is u1  //peter then u1 become peter  //peter //u1=peter
u2=u3;  // madhu // madhu //madhu
u3=u1;   // peter  //peter

console.log(u1); // //peter //peter   //peter
console.log(u2);  //peter // madhu  //madhu
console.log(u3); //madhu   //madhu

//sham data is no one using 


//In javascript no referce data is eligible for garbage collection means that data is going to destroy


