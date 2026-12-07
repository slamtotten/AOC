import puz from '../input.js'

let nodes = {}
for(let line of puz.split('\n')){
    let x = line.match(/(?<node>\d+)-(?<adj>\d+(?:,?\d+)*)/).groups
    nodes[x.node] = {adj: x.adj.split(','), d2e:null}
}

for(let node of Object.keys(nodes)){
    for(let adj of nodes[node].adj){
        if(nodes[adj] == undefined){
            nodes[adj] ={adj:[node], d2e:null}
        }
        if(!nodes[adj].adj.includes(node)){nodes[adj].adj.push(node)}
    }
}

for(let node of Object.keys(nodes)){
    if(nodes[node].adj.length <= 3){nodes[node].d2e = 0}
}

for(let node of Object.keys(nodes)){
    if(nodes[node].d2e != null){continue}
    nodes[node].d2e = findd2e(node,nodes)
}

console.log('Part A:', Object.entries(nodes).sort((a,b)=>b[1].d2e - a[1].d2e).shift()[0])

nodes[1].pos = [47,30]
nodes[2].pos = [29,59]
nodes[3].pos = [56,35]

let dis21 = findd2t('2026','1',nodes) 
let dis22 = findd2t('2026','2',nodes) 
let dis23 = findd2t('2026','3',nodes) 

let arr1 = possibleCoords(nodes[1].pos[0],nodes[1].pos[1],dis21)
let arr2 = possibleCoords(nodes[2].pos[0],nodes[2].pos[1],dis22)
let arr3 = possibleCoords(nodes[3].pos[0],nodes[3].pos[1],dis23)

let coords = arr1.filter(c=>arr3.includes(c)).filter(r=>arr2.includes(r))
coords = coords.map(r=>r.split(',').map(r=>+r))
console.log(coords)

function possibleCoords(x,y,dist){
    let arr = []
    for(let i = 0;i<=dist;i++){
        arr.push([x + i,y+(dist-i)].toString())
        arr.push([x - i,y+(dist-i)].toString())
        arr.push([x + i,y-(dist-i)].toString())
        arr.push([x - i,y-(dist-i)].toString())
    }
    return arr
}

function findd2e(node,nodes){
    let [visited,q] = [[node],[]]
    nodes[node].adj.forEach(r=>{q.push([r,1]);visited.push(r)})
    while(q.length>0){
        let adj = q.shift()
        if(nodes[adj[0]].d2e == 0){return adj[1]}
        else{nodes[adj[0]].adj.forEach(r=>{
            if(!visited.includes(r)){q.push([r,adj[1] + 1]);visited.push(r)}
        })}
    }
}

function findd2t(snode,tnode,nodes){
    let [visited,q] = [[],[]]
    nodes[snode].adj.forEach(r=>{q.push([r,1]);visited.push(r)})
    while(q.length>0){
        let adj = q.shift()
        if(adj[0] == tnode){return adj[1]}
        else{nodes[adj[0]].adj.forEach(r=>{
            if(!visited.includes(r)){q.push([r,adj[1]+1]);visited.push(r)}
        })}
    }
}