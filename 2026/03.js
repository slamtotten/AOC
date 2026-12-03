import puz from '../input.js'

const grid = puz.split('\n').map(r=>r.split(''))

let totSquares = [0,0]

for(let i = 0;i<grid.length;i++){
    for (let ii = 0; ii<grid[i].length;ii++){
        if(grid[i][ii] == '#'){totSquares[0] += sqCheckA(ii,i,grid), totSquares[1] += sqCheckB(ii,i,grid)}
    }
}

console.log('Part A:', totSquares[0])
console.log('Part B:', totSquares.reduce((a,b)=>a+b))

function sqCheckA(x,y,grid){
    let squares = 0
    let size = 1
    while(x + size < grid[y].length && y + size <grid.length){
        if(grid[y][x+size] == '#' && grid[y+size][x] == '#' && grid[y+size][x+size] == '#'){squares++}
        size++
    }
    return squares
}

function sqCheckB(x,y,grid){
    let squares = 0
    let size = 1
    while(size < grid.length){
        let degRot = size-1
        for (let r = 1;r<=degRot;r++){    
            let crn2 = [x+size-r, y+r]
            if(crn2[0] >= grid[y].length){continue}
            let crn3 = [crn2[0]-r,crn2[1]+size-r]
            if(crn3[1] >= grid.length){continue}
            let crn4 = [crn3[0]-size+r,crn3[1]-r]
            if(crn4[0] <0){continue}
            if(grid[crn2[1]][crn2[0]] == null || grid[crn3[1]] == null || grid[crn4[1]][crn4[0]] == null){continue}
            if(grid[crn2[1]][crn2[0]] == '#' && grid[crn3[1]][crn3[0]] == '#' && grid[crn4[1]][crn4[0]] == '#'){squares++}
        }    
        size++
    }
    return squares
}