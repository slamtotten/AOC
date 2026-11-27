import puz from '../input.js'
let input = puz.split('\n')

let validA = 0

for (let line of input){
    let x = line.match(/(?<min>\d+)-(?<max>\d+) (?<ltr>\w): (?<pw>\w+)/).groups
    let pw = x.pw
    let min = +x.min
    let max = +x.max
    let ltr = x.ltr

    let freq = Array.from(pw.matchAll(ltr)).length
    if (freq <= max && freq >= min){validA++}
}

let validB = 0

for (let line of input){
    let x = line.match(/(?<pos1>\d+)-(?<pos2>\d+) (?<ltr>\w): (?<pw>\w+)/).groups
    if (x.pw[+x.pos1-1] == x.pw[+x.pos2-1]){continue}
    if (x.pw[+x.pos1-1] == x.ltr || x.pw[+x.pos2-1]== x.ltr){validB++}
}

console.log(validA)
console.log(validB)