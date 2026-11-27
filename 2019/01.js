import puz from '../input.js'
let input = puz.split('\n').map(r=>+r)

let fuels = []
for(let mass of input){
    fuels.push(Math.floor(mass/3) - 2)
}

console.log(`Part A: ${fuels.reduce((a,b)=>a+b)}`)

fuels.length = 0
for(let mass of input){
    let fuel = Math.floor(mass/3 - 2)
    let totfuel = fuel
    while(fuel>0){
        fuel = Math.floor(fuel/3-2)
        if(fuel > 0){totfuel += fuel}   
    }
    fuels.push(totfuel)
}

console.log(`Part B: ${fuels.reduce((a,b)=>a+b)}`)