import puz from '../input.js'
let input = puz.split('\n')

let grid = {}
for(let line of input){
    let rec = line.match(/#(?<id>\d+) @ (?<xb>\d+),(?<yb>\d+): (?<xlen>\d+)x(?<ylen>\d+)/).groups
    grid[rec.id] = {xb:+rec.xb, yb:+rec.yb, xlen:+rec.xlen, ylen:+rec.ylen}
}

let dubcoords = []
let ids = Object.keys(grid)
let len = ids.length

for(let i = 1; i <= len; i++){
    for(let ii = i+1; ii <= len; ii++){
        if(overlap(grid[i], grid[ii])==true){
            ids = ids.filter(r => r!= i && r!= ii)
            cmncoords(grid[i], grid[ii]).forEach(r=> {if(!dubcoords.includes(r)){dubcoords.push(r)}})
        }   
    }
}

console.log(`Part A: ${dubcoords.length}`)
console.log(`Part B: ${ids.shift()}`)

function cmncoords(a,b){
    let coords = []
    for(let y = a.yb; y<a.yb+a.ylen; y++){
        for(let x = a.xb; x<a.xb+a.xlen; x++){
            coords.push([x,y].toString())
        }
    }
    let cmncoords = []
    for(let y = b.yb; y<b.yb+b.ylen; y++){
        for(let x = b.xb; x<b.xb+b.xlen; x++){
            if(coords.includes([x,y].toString())){cmncoords.push([x,y].toString())}
        }
    }
    return cmncoords
}

function overlap(a,b){
    let [al,ar,at,ab] = [a.xb, a.xb + a.xlen-1, a.yb, a.yb + a.ylen-1]
    let [bl,br,bt,bb] = [b.xb, b.xb + b.xlen-1, b.yb, b.yb + b.ylen-1]
    if(bl>ar || br<al || bt>ab || bb<at){return false}
    return true
}