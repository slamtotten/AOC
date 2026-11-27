import puz from '../input.js'

let input = puz.split('\n')

let bags = []
let rules = {}

for (let line of input){
    let x = line.split('contain')
    x[0] = x[0].match(/(\w+ \w+) bags/)[1]
    bags.push(x[0])
    x[1] = x[1].split(',')
    let contains = {}
    if(x[1].includes(' no other bags.')){
        rules[x[0]] = 0
        continue
    }else{
        x[1].forEach(r=>{
            let val = r.match(/(\d+) (\w+ \w+) bags?/)
            contains[val[2]] = +val[1]
            rules[x[0]] = contains
        })
    }
}

let valid = 0
for(let bag of bags){
    let result = false
    if (bagSearch(bag, result) == true){valid++}
}
console.log('Part A:', valid)

let totalB = bagNest('shiny gold', rules)
console.log('Part B:', totalB)

function bagNest(cb,rules){
    if (rules[cb] == 0){return 0}
    else{
        let totbags = 0
        for(let bag of Object.entries(rules[cb])){
            totbags += bag[1] + (bag[1] * bagNest(bag[0], rules))
        }
        return totbags
    }
}

function bagSearch(cb, result){
    for (let rule of Object.keys(rules[cb])){
        if (rule == null){continue}
        if (rule == 'shiny gold'){result = true}
        else{result = bagSearch(rule, result)}
    }
    return result
}