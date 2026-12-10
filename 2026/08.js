import puz from '../input.js'

const seed = puz.match(/Seed: (\w+)/)[1]
const start = +puz.match(/Password start: (\d+)/)[1] - 1
const length = +puz.match(/Password length: (\d+)/)[1]

let passA = ''
for (let pa = start; pa < start+length;pa++){
    passA += reverseSearch(pa, seed)
}
let passB = ''
for(let pb = 100000000000000 + start; pb < 100000000000000 + start + length; pb++){
    passB += reverseSearch(pb, seed)
}

console.log('Part A:', passA)
console.log('Part B:', passB)

function reverseSearch(letterpos,seed){
    if(seed[letterpos] != null){return seed[letterpos]}
    let lastInd = seed.length - 1
    let seg = 0
    while(lastInd < letterpos){
        seg++
        lastInd += seg
    }
    letterpos = (lastInd - letterpos) + seg -1
    return reverseSearch(letterpos,seed)
}
