let p1= new Promise((res, rej)=>{
      setTimeout(()=>{
        rej('Task p1')
      }, 12000)
})


let p2= new Promise((res, rej)=>{
      setTimeout(()=>{
        rej('Task p2')
      }, 10000)
})

let p3= new Promise((res, rej)=>{
      setTimeout(()=>{
        rej('Task p3')
      }, 5000)
})//5 sec  /

Promise.all([p1, p2, p3]).then(result=>console.log(`Promise all output ${result}`)).catch(error=>console.log(`promise all reject ${error}`))
//it will wait for all execution, if any fail that fail promise will print

Promise.race([p1, p2, p3]).then(result=>console.log(`promise race output ${result}`)).catch(error=>console.log(`race fail ${error}`))
//irrespecitve of pass or fail it will take first completed task, if first promise pass then resolve, first fail-> rejected

Promise.any([p1, p2, p3]).then(result=>console.log(result)).catch(error=> console.log(`error any ${error}`)); //resolve with first pass[resolve], if all fail[reject]

//irrespeice of time want first passed task

Promise.allSettled([p1, p2, p3]).then(result=>console.log(`allsettled ${result}`)).catch(error=>console.log(`settle error ${error}`));
//wait untill completion of all promises regardless of success or failure


//A fucntion which pass argument as another function is called callback function


function demo(){
  return new Promise((res, rej)=>{
    setTimeout(()=>{
       let flag=false;
        if(flag){
          res('Hi helllo');
        }
        else{
          rej('Bye...')
        }
    }, 5000)
  })
}


demo().then(result=> console.log(result)).catch(error=>console.log(error)).finally(console.log(`Close my browser`));

//Irrespecitve of resolve or rejct my promise wil execute finally fucntion


//async functions will replace promsis







