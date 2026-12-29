let str="Helwertuuloooulo";

        console.log(`Upper case data is ${str.toUpperCase()}`);

        console.log(str.toLowerCase()); //string

        console.log(str.length); //number //length starts with 1, but index of the eleemtns start will zero

        console.log(str.indexOf('e'));//1 //after execution this method will return number

        console.log(str.indexOf('l'));

                                          //2+1=3
        console.log(str.indexOf('l', str.indexOf('l')+1));//3

        console.log(str.includes("lwe"));

        console.log(str.startsWith('Hel'));
        console.log(str.endsWith(`ulo1`));

        console.log(str.charAt(25));//e


        let d="demo123";
        console.log(d.charAt(5));  //if no position return nothing

        console.log(d.charAt(-1));
        console.log(d.charAt(4));//m
        //toUpperCase return string
        //toLowerCase return string
        //index of return num
        //lastindex of return num
        //length return num  num of characters count
        //includes return boolean  //check particular sub string available are not
        //startswith return boolean  //starting check of string avail 
        //endswith return boolean
        //charAt return anystring
        //trim return string  //remove befor and after space  starttrim() remove space in startin postion
        //endtrim() remove space in end position

        //concat return string
        //replace return string final string  "guru mohan mohan" replace(mohan, "Trainer")// guru trainer mohan
    //replaceall return string    "guru mohan mohan" replaceall("mohan", "Trainer")//guru Trainer Trainer
        //split return string[] (string array)  //s="guru testing tariner" s.split(" "); ["guru", "testing", "trainer"]
        //date 12/10/1991 date.split("/"); ["12", "10", "1991"]
        //slice print partial data // substring of entier string   slice(startindex, lastindex-1) eg: slice(1,10)=> 1,10-1= 1 to 9 elements
        //padding contains two functions padstart & padEnd those will add elements before or after the given string
        let ss=" hello  ";
         let sj=ss.trim();  //hello
        console.log(sj+'demo'); hellodemo

        //replace
          
        let names= "John peter";
        console.log(names.replace("peter", "sham")); //replace one string with another string considre only first matching

        let date= "10-12-2026";
    console.log(date.replaceAll("-", "/"));  //replace all matching areas in string

        console.log(date.replace("-", "/"));  //Replace data in first matching position

           let res= names.concat(" raos");
           console.log(res);

           let language="java-python-ruby";

           console.log(language.split("-")); //[java python ruby]

           for(let eachword of language.split("-")){
            console.log(eachword);
           }

           let names1= "John peter ram kalyan santhosh";

            let allnames= names1.split(" "); //["john", "peter", "kalyan", "santhosh"]

            console.log(allnames[0]); //John

            for(let name of allnames){
                console.log(name);
                 if(name=="kalyan"){
                    console.log(`match true`);
                    break;
                 }
            }

            //splice(starting, nofoelementtodelete, insertvalues?) //it will transform the given string   only applicable for array
            //slice(startingindex, lastindex-1); //won't change givens string but it will print partially

          let fName= "Madhusudhan";
          //console.log(fName.slice(0,5));  //0,4 //Madhu

          //console.log(fName.slice(5,11)); //5,10-1= 5,9 sudha

          //console.log(fName.slice(5, fName.length));  // 5,11 => 5,11-1 => 5,10 ==> sudhan
          // 0,  1, 2, 3, 4, 5, 6, 7, 8,9,10
        //  -11,-10,-9,-8,-7,-6,-5,-4, -3,-2,-1

        console.log(fName.slice(-11));
        console.log(fName.slice(-11, -1));  //-11, -1 => -11 -1-1=> -11 -2

        console.log(fName.slice(-11, 4));// M  => Madh

        //slice will work in diagolal left to right as positive numbers and right to left negative index

        //padding
        console.log("7".padStart(3, 0));

        console.log("madhu".padStart(10, "Reddy"));  //pad start and pad end elements //index start from zero

        console.log("Testing".padStart(12, "Demo "));  //splice(str, no.delete, insert) and slice(st, end-1)  





   



        
        