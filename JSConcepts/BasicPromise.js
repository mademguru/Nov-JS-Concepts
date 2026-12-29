

//Promises are used to handle async operations

//api calls
//file reading
//database data reading
//DB Query
//web page content loading we can achieve using promises

let myproise=new Promise((resolve, reject)=>{
    let success=true;
    if(success){
        resolve("task completed")
    }
    else{
        reject('Task Failed');
    }
})

myproise.then(result=>console.log(result)).catch(error=> console.log(error));


let myProm= new Promise((res, rej)=>{
      let succ= true;
      if(succ){
        res('Task Completed status 201')
      }
      else{
        rej('Task Failed');
      }
})

myProm.then(result=>console.log(result)).catch(error=> console.log(error));


let dBFetch=new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('Fetch data from DB server');
    }, 5000);
})

dBFetch.then(data=>console.log(data)).catch(error=> console.log(error));


let userData=new Promise((resolve, reject)=>{
    setTimeout(()=>{
        let name={
            name:'priya',
            age:22,
            role: 'QA'
        };
        resolve(name);
    }, 2000)
})

userData.then(data=>{
    console.log(data.name);
    console.log(data.age);
    console.log(data.role);
})


let newInfo=new Promise((resolve, reject)=>{
    let flag=false;
    if(flag){
        setTimeout(()=>{
            let user={
                name:"Sham",
                age:22,
                role:"SDET"
            }; resolve(user);
          }, 5000
        )
    } else{
        reject('User not found with 404 Error')
    }
})

newInfo.then(data=>console.log(data)).catch(error=> console.log(error)).finally(()=>{console.log('Disconnect DB Connection')});


setTimeout(()=>{
    console.log(`Demo Tesitng`);
}, 4000)

//Promises is used to handle async opeartions it contains two paramenters resolve and reject
//promises contains 3 functions then, catch and finally, then used to handle resolve data, catch is used to handle reject data,
//finally used for clear up opeations like DB diconnection, close browser, close opened file

// let p1=Promise.resolve('page loaded');
// let p2=Promise.reject('Page load failed');
// let p3=Promise.resolve('Task Completed');

//Promise.all([p1,p2, p3]).then(result=>console.log(result)).catch(error=> console.log(error));

//promise.all resolve=> when all fucntions are passed
//promise.all resolve => when all promises are resolved, if atleast one promise is rejected then it failed

                                   //Resolve                                Reject
//Promise.all         all promise should pass return resolve            if alteast one promise it failed it return reject



//Promise.race([p1, p2,p3]).then(result=> console.log(result)).catch(error=> console.log(error));


let p1= new Promise((res)=>{
      setTimeout(()=>{
        res('Task p1')
      }, 2000)
})


let p2= new Promise((res)=>{
      setTimeout(()=>{
        res('Task p2')
      }, 1000)
})

let p3= new Promise((res)=>{
      setTimeout(()=>{
        res('Task p3')
      }, 5000)
})

Promise.race([p1, p2, p3]).then(result=>console.log(result)).catch(error=>console.log(error))









