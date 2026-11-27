import puz from '../input.js'
let tickets = puz.split('\n')

let seatids = []

for (let ticket of tickets){
    let [rows,cols] = [[],[]]
    while(rows.length<128){rows.push(rows.length)}
    while(cols.length<8){cols.push(cols.length)}

    for(let i = 0; i < ticket.length; i++){
        if(ticket[i] == 'F'){rows = rows.slice(0,rows.length/2)}
        if(ticket[i] == 'B'){rows = rows.slice(rows.length/2)}
        if(ticket[i] == 'L'){cols = cols.slice(0,cols.length/2)}
        if(ticket[i] == 'R'){cols = cols.slice(cols.length/2)}
    }
    seatids.push((rows[0]*8) + cols[0])
}
console.log('Part A: ', seatids.sort((a,b)=>b-a)[0])

seatids.sort((a,b)=>a-b)
let seat = seatids[0]
for (let i = 0;i < seatids.length;i++){
    if(seat != seatids[i]){console.log(seat);break}
    seat++
}