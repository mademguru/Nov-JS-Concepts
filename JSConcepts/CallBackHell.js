function startMachine(callback){
    setTimeout(()=>{
        console.log(`Start machine`);
        callback();
    },3000);
}

function gridBeans(callback){
    setTimeout(()=>{
        console.log(`GrindBeans`);
        callback();
    },3000);
}

function boilWater(callback){
    setTimeout(()=>{
        console.log(`boil water`);
        callback();
    },3000);
}

function brewCoffee(callback){
    setTimeout(()=>{
        console.log(`brew Coffee`);
        callback();
    },3000);
}


startMachine(()=>{
    gridBeans(()=>{
        boilWater(()=>{
            brewCoffee(()=>{
                console.log(`Coffee is ready to taste`);
            })
        })
    })
})