import puz from '../input.js'

const buttons = []

for(let line of puz.split(' ')){
    if(line.includes('*')){
        let x = line.match(/\d/)
        buttons.push({func: function(display,val){return display*val}, val: +x[0]})
        continue
    }
    if(line.includes('/')){
        let x = line.match(/\d/)
        buttons.push({func: function(display,val){return Math.floor(display/val)}, val: +x[0]})
        continue
    }
    if(line.includes('->')){
        let x = line.match(/(\d)->(\d)/)
        buttons.push({func: function(display,val){return +display.toString(10).split('').map(r=>{if(r==val[0]){r = val[1]};return r}).join('')}, val:[x[1],x[2]]})
        continue
    }
    if(line.includes('oct')){
        buttons.push({func: function(display,val){return +display.toString(8)}, val: null})
        continue
    }
    if(line.includes('bksp')){
        buttons.push({func: function(display,val){display = display.toString(10).split('');display.pop();return +display.join('')}, val: null})
        continue
    }
    else{
        let x = line.match(/\d/)
        buttons.push({func: function(display,val){return display*10+val}, val: +x[0]})
    }
}

const numbers = []
buttons.forEach(r=>searchA(r,0,1))
console.log('Part A:', numbers.reduce((a,b)=>a+b))
let partB = searchB(buttons).reduce((a,b) => a+b)
console.log('Part B:',partB)

function searchA(button, display, presses, visited){
    let newdisplay = button.func(display,button.val)
    if(!numbers.includes(newdisplay)){numbers.push(newdisplay)}
    if(presses == 3){return}
    else{buttons.forEach(r=>searchA(r,newdisplay,presses+1))}
}

function searchB(buttons){
    const visited = []
    const q = [0]
    while(q.length>0){
        let display = q.shift()
        for(let button of buttons){
            let newdisplay = button.func(display,button.val)
            if(!visited.includes(newdisplay) && newdisplay.toString(10).length<=4){visited.push(newdisplay), q.push(newdisplay)}
        }
    }
    return visited
}