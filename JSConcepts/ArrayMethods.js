

let num=[10,20,30,40];  //index 
console.log(num[3]);//Hotcoding


num.push('50');
console.log(num); //push method will add data at the last index of arry

num.pop();
console.log(num);

let n=[];
n.pop();
console.log(n);

//push will add data at last index, pop will remove data at last index


let numb=[10,20,30,40,50];
numb.shift();
console.log(numb); //shift remvoe first elemetn of an arrya

numb.unshift('10.5');
console.log(numb);

//diff shift and unsift shift remove first eleemt of array, unshift will add first eleemtn of any arry
//push will add last index, pop remove last index


let nn=[10,20,30,40];
let i=nn.shift(); //shift remvoe first elemet of any arry and return removed element 
console.log(i);
console.log(nn);//left over data

let j= nn.pop();
console.log(j); //shift will remvoe first elemt of an array and return removed eleemnt
//pop will remove last index of an array and return removed elemnt

let fruits=["Apple", "Banan", "Mango", "jackfruit"];

//remove and insert any postion of an array --> splice [Insertion and deletion of an array of elements]

// fruits.splice(1,1); //no insertion here insertion is optional
// console.log(fruits);
             // start,howmany delete, insert
fruits.splice(2, 1, "Pineapplie", "Sapota", "Custed Apple");
console.log(fruits);

//after pineapple remvoe all elements

fruits.splice(2, fruits.length-2);
console.log(fruits);

//splice(startindex, no of elems to delete, add ele[Optional])


let nms=[1,2,3,4,5,1,4,6,3,6,1,8,9,1];

//I want index of  first index of 1

// console.log(nms.indexOf(1));  //return positin of that element

// console.log(nms.lastIndexOf(1));
                               //0+1=1 after 0th position it will start searching for eleemnt
console.log(nms.indexOf(1, nms.indexOf(1)+1)); //here second argument is optional //5

let scindex= (nms.indexOf(1, nms.indexOf(1)+1));// 5
                          //5+1=6
console.log(nms.indexOf(1, scindex+1));
//4, index, 2 index 1+1, 2+1 for searching element

let students=["sham", "peter", "ram", "peter", "usha"];
console.log(students.indexOf("peter"));



console.log(students.indexOf("peter", students.indexOf("peter")+1));

let nm=[1,2,3,4] //one dimentional 

let matrix=[
     [1,2,3], //==> o row with 0,1,2 columns  values is 1,2,3
     [4,5,6], // ==> 1 row with 0,1,2 columns values  is 4,5,6
     [7,8,9]   // --> 2 row with 0,1,2 columsn values 7,8,9
] //  matrix[row][column] // 

console.log(matrix[2][2]); //9

console.log(matrix[1][3]);//
                            
for(let i=0;i<matrix.length;i++){ //row 0 // 0 0 1 0 1 2 0 2 3 ==> For every row we have three columns  //3 //0 //0+1=1 1<3= true  2<3 true
    for(let j=0;j<matrix[i].length;j++){  //[0][0]=>1 [0][1]=2, [0][2]=3  //3<3 //false  [1][0]= 4, [1][1]= 5, [1][2]= 6  3<3 false [2][0] [2][1] [2][2]  3<3
        console.log(`${matrix[i][j]}`);
    }
}

for(let i=0;i<matrix.length;i++){
    console.log(matrix[i].join(" "));
}

let ns=[1,2,3,5]
console.log(ns.join("||"));

//jagged array

let jagged=[
      [1,2], //0
      [1,2,3], //1
      [1],  //2
      [9,6,7,8] //3
]

for(let k=0;k<jagged.length;k++){
    console.log(jagged[k].join(" "));
}






