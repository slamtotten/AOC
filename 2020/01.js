import puz from '../input.js'
let vals = puz.split('\n').map(r => +r)

//part A

for (let i = 0; i<vals.length-1; i++){
    for (let ii = i+1; ii<vals.length;ii++){
        if (vals[i]+vals[ii] == 2020){
            console.log(vals[i]*vals[ii])
        }else{continue}
    }
}

//part B

for (let i = 0; i<vals.length-1; i++){
    for (let ii = i+1; ii<vals.length;ii++){
        for (let iii = ii +1; iii<vals.length;iii++){
            if (vals[i]+vals[ii]+vals[iii] == 2020){
                console.log(vals[i]*vals[ii]*vals[iii])
            }else{continue}
        }
    }
}