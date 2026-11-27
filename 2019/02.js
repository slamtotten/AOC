import puz from '../input.js'
let initseq = puz.split(',').map(r=>+r)

let seq = structuredClone(initseq)
seq[1] = 12
seq[2] = 2
seq = intcode(seq)
console.log(`Part A: ${seq[0]}`)

for(let noun = 0;noun <100;noun++){
    for(let verb = 0; verb <100;verb++){
        seq = structuredClone(initseq)
        seq[1] = noun
        seq[2] = verb
        seq = intcode(seq)
        if(seq[0] == 19690720){console.log(`Part B: ${100 * noun + verb}`)}
    }
}

function intcode(seq){
    for(let i = 0;i<seq.length;i+=4){
        let [op,a,b,sol] = [seq[i],seq[i+1],seq[i+2],seq[i+3]]
        if(op == 99){return seq}
        if(op == 1){seq[sol] = seq[a] + seq[b]}
        if(op == 2){seq[sol] = seq[a] * seq[b]}
    }
}