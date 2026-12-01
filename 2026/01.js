import puz from '../input.js'
let crates = puz.split('\n').map(r=>+r)

let frequency = {}
crates.forEach(crate=>frequency[crate] = (frequency[crate] || 0) + 1)
let counts = Object.entries(frequency).sort((a,b)=>b[1]-a[1])

console.log('Part A:',counts.shift()[0]*counts.shift()[0]*counts.shift()[0])
console.log('Part B:',counts.pop()[0]*counts.pop()[0]*counts.pop()[0])