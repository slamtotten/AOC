import puz from '../input.js'

console.log(`Part A: ${collapse(puz)}`)

let letters = {}
for(let i = 0; i < 26;i++){
    let uc = String.fromCharCode(65+i)
    let lc = String.fromCharCode(97+i)
    let strB = puz.split('').filter(r=> r!=lc && r!=uc).join('')
    letters[lt] = collapse(strB)
}

console.log(`Part B: ${Object.entries(letters).sort((a,b)=>a[1]-b[1])[0]}`)

function collapse(str){
    let start = 0
    while(true){
        let x = str.slice(start).search(/([a-z])\1/i)
        if(x == -1){return str.length}
        else{
            let ind = x+start
            if(str[ind] != str[ind+1]){
                str = str.slice(0,ind) + str.slice(ind+2)
                start = 0
            }
            else{start = ind+1}
        }
    }
}