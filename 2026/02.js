import inst from '../input.js'

console.log('Part A:',runInst(inst))

let sortorder = ['r','v','b','g','y','o']
let instB = inst.split('').sort((a,b)=>sortorder.indexOf(a) - sortorder.indexOf(b)).join('')

console.log('Part B:',runInst(instB))

function runInst(inst){
    let seq = 'roygbv'
    let [pos,totdist] = [0,0]
    for(let i = 0;i<inst.length;i++){
        let next = seq.indexOf(inst[i])
        let dist = next - pos
        if(dist<=0){dist += seq.length}
        totdist += dist
        pos = next
    }
    return totdist
}