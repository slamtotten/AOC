import puz from '../input.js'
let strings = puz.split('\n')

let [dub,trip] = [0,0]
for(let string of strings){
    let two = false
    let three = false
    for(let a = 97; a < 123; a++){
        let srch = new RegExp(`${String.fromCharCode(a)}`,'g')
        let matches = string.match(srch)
        if(matches == null){continue}
        if(matches.length == 2){two = true}
        if(matches.length == 3){three = true}
    }
    if(two == true){dub++}
    if(three == true){trip++}
}
console.log(dub*trip)

let pairs = []
for(let i = 0; i <strings.length;i++){
    for(let ii = i+1; ii <strings.length;ii++){
        let comltrs = []
        for(let x = 0; x<strings[i].length; x++){
            if(strings[i][x] == strings[ii][x]){comltrs.push(strings[i][x])}
        }
        pairs.push(comltrs)
    }
}

pairs.sort((a,b)=>b.length-a.length)
console.log(pairs.shift().join(''))

