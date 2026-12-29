

//my requriement is prepare coffee--> start machine, boilwater, pour milk, stir cup and server


function startmachine(callback){
    return new Promise((r, j)=>{
        setTimeout(()=>{
            r(console.log('start machine'));
            callback;
        }, 3000)
    })
}


function boilwater(callback){
    return new Promise((r, j)=>{
        setTimeout(()=>{
            r(console.log(`boil water`));
            callback;
        }, 5000)
    })
}

function pourMilk(callback){
    return new Promise((r, j)=>{
        setTimeout(()=>{
            r(console.log('Pour milk into water'));
            callback;
        }, 3000)
    })
}

function stirCoffee(callback){
    return new Promise((r, j)=>{
        setTimeout(()=>{
            r(console.log('Stir coffee with sugar'));
            callback;
        }, 1000)
    })
}

startmachine().then(()=>boilwater())
              .then(()=>pourMilk())
              .then(()=>stirCoffee())
              .finally(()=>console.log('serve coffee'));


//to over come call back hell we are using async function to manage time


//promise resolve and reject, then catch and finally methods

//callback


