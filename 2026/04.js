import puz from '../input.js'
let barcodes = puz.split('\n')

let partA = 0
barcodes.forEach(r=> partA += compareChunk(r))

const barcodeB = barcodes.join('')
let partB = compareChunk(barcodeB)

console.log('Part A:', partA)
console.log('Part B:', partB)

function compareChunk(barcode){
    let letterbank = uniqueLetters(barcode)
    if(letterbank.length == 0){return 1}
    for(let instLength = letterbank.length; instLength <= barcode.length;instLength++){
        let match = true
        let inst = barcode.slice(0,instLength).split('')
        for(let start = instLength;start<barcode.length;start+=instLength){
            let chunk = barcode.slice(start,start+instLength).split('')
            for(let i = 0;i<chunk.length;i++){
                if(chunk[i] == '?'){continue}
                if(inst[i] != chunk[i] && inst[i] == '?'){inst[i] = chunk[i]}
                if(inst[i] != chunk[i] && inst[i] != '?'){match = false;break}
            }
            if(match == false){break}
        }
        if(match == false){continue}
        return(instLength)
    }
}

function uniqueLetters(string){
    const letters = []
    for(let i = 0;i<string.length;i++){
        if(string[i] == '?'){continue}
        if(!letters.includes(string[i])){letters.push(string[i])}
    }
    return letters
}