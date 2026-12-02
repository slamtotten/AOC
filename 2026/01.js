import puz from '../input.js'
let crates = puz.split('\n')

let frequency = {}
crates.forEach(crate=>frequency[crate] = (frequency[crate] ?? 0) + 1)
let counts = Object.entries(frequency).sort((a,b)=>b[1]-a[1])

console.log('Part A:',counts.slice(0,3).map(r=>+r[0]).reduce((a,b)=>a*b))
console.log('Part B:',counts.slice(-3).map(r=>+r[0]).reduce((a,b)=>a*b))