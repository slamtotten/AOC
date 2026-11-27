import puz from '../input.js'
let log = puz.split('\n')

let seq = []
for(let line of log){
    let x = line.match(/\[(?<year>\d+)-(?<month>\d+)-(?<day>\d+) (?<hour>\d+):(?<min>\d+)\] (?<str>.+)/).groups
    seq.push({yr:+x.year, mnth:+x.month, day:+x.day, hr:+x.hour, min:+x.min, str:x.str})
}
let guards = {}
seq.sort((a,b)=> a.year - b.year || a.mnth - b.mnth || a.day - b.day || a.hr - b.hr || a.min - b.min)

let id = ''
let[a,b] = [0,0]
for(let line of seq){
    let x = line.str.match(/Guard #(\d+) begins shift/)
    if(x != null){
        id = x[1]
        if(guards[id] == undefined){guards[id] = {totsleep:0 ,sleepminutes:[], minrep: 0, freqmin: 0}}
    }
    if(line.str == 'falls asleep'){a = line.min}
    if(line.str == 'wakes up'){
        b = line.min
        let c = b-a
        guards[id].totsleep += c
        for(let i = a; i <b;i++){
            guards[id].sleepminutes.push(i)
        } 
        guards[id].sleepminutes.sort((a,b)=> guards[id].sleepminutes.filter(r=> r===b).length - guards[id].sleepminutes.filter(r=> r===a).length)
        guards[id].minrep = guards[id].sleepminutes.filter(r=>r == guards[id].sleepminutes[0]).length
        guards[id].freqmin = guards[id].sleepminutes[0]
    }
}

let ansA = Object.entries(guards).sort((a,b)=> b[1].totsleep-a[1].totsleep)[0]
console.log(`Part A: Guard: ${ansA[0]}, Minute: ${ansA[1].sleepminutes.shift()}, Answer: ${+ansA[0] * +ansA[1].sleepminutes.shift()}`)
let ansB = Object.entries(guards).sort((a,b)=> b[1].minrep - a[1].minrep)[0]
console.log(`Part B: Guard ${ansB[0]}, Minute: ${ansB[1].freqmin}, Answer: ${+ansB[0] * +ansB[1].freqmin}`)