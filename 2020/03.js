import puz from '../input.js'
let treemap = puz.split('\n')

let slopes = [[1,1],[1,3],[1,5],[1,7],[2,1]]
let treeTot = []

slopes.forEach(r =>{
    let [x,y] = [0,0]
    let [yd,xd] = [r[0],r[1]]
    let trees = 0
    while (y<treemap.length-1){
        y += yd
        x = (x + xd)%treemap[0].length
        if (treemap[y][x] == '#'){trees++}
    }
    treeTot.push(trees)
})

console.log('Part A: ',treeTot[1])
console.log('Part B: ',treeTot.reduce((a,b)=>a*b))