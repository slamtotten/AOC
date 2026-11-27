import puz from '../input.js'
let chngs = puz.split('\n')

let freq = 0
for(let chng of chngs){freq += +chng}
console.log(`Part A: ${freq}`)

freq = 0
let freqlog = []
let match = false
while(match == false){
    for(let chng of chngs){
        if(freqlog.includes(freq)){match = true; break}
        freqlog.push(freq)
        freq += +chng
    }
}
console.log(`Part B: ${freq}`)