import puz from '../input.js'
let groups = puz.split('\n\n').map(r=>r.split('\n'))

let totalA = 0
let totalB = 0

for(let group of groups){
    let answers = []
    let uniqans = []
    for (let person of group){
        for(let i = 0; i < person.length;i++){
            answers.push(person[i])
        }
    }
    for (let ii = 0;ii <answers.length;ii++){
        if (!uniqans.includes(answers[ii])){uniqans.push(answers[ii])}
    }
    totalA += uniqans.length

    for (let ans of uniqans){
        let occ = 0
        for (let a = 0;a<answers.length;a++){
            if(ans == answers[a]){occ++}
        }
        if (occ == group.length){totalB++}
    }
}

console.log('Part A:', totalA)
console.log('Part B:', totalB)
