import puz from '../input.js'

const seed = puz.match(/Seed: (\w+)/)[1]
const start = +puz.match(/Password start: (\d+)/)[1] - 1
const length = +puz.match(/Password length: (\d+)/)[1]

let i = 0
let seedA = seed

while (seedA.length < start + length){
    let fragment = seedA.slice(i,2*i+1)
    fragment = fragment.split('').reverse().join('')
    seedA += fragment
    i++
}

const partA = seedA.slice(start,start+length)
console.log('Part A:', partA)

let ii = 0
let seedB = seed

while (ii < 200){
    let fragment = seedB.slice(ii, 2*ii +1)
    fragment = fragment.split('').reverse().join('')
    seedB += fragment
    ii++
}

let password = ''

for(let p = 100000000000000 + start; p < 100000000000000 + start + length; p++){
    password += reverseSearch(p,seedB)
}

console.log('Part B:',password)

function reverseSearch(letterpos,seedB){
    if(seedB[letterpos] != null){return seedB[letterpos]}
    let x = seed.length
    let seg = 1
    while(x < letterpos){
        x += seg
        seg++
    }
    letterpos = (x - letterpos) + seg
    return reverseSearch(letterpos,seedB)
}
