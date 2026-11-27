import puz from '../input.js'
let passports = puz.split('\n\n').map(r=>r.split('\n').join(' '))

let valid = 0
for(let passport of passports){
    let byr = passport.match(/byr:(\d{4}\b)/)
    if (byr == null){continue}
    if (byr[1]<1920 || byr[1]>2002){continue}

    let iyr = passport.match(/iyr:(\d{4}\b)/)
    if (iyr == null){continue}
    if (iyr[1]<2010 || iyr[1]>2020){continue}
    
    let eyr = passport.match(/eyr:(\d{4}\b)/)
    if (eyr == null){continue}
    if (eyr[1]<2020||eyr[1]>2030){continue}
    
    let hgt = passport.match(/hgt:(\d+)(cm|in)/)
    if (hgt == null){continue}
    if (hgt[2]=='cm'){if (hgt[1]<150 || hgt[1]>193){continue}}
    else if (hgt[2]=='in'){if (hgt[1]<59 || hgt[1]>76){continue}}
    else {continue}
    
    let hcl = passport.match(/hcl:#[a-f0-9]{6}\b/)
    if (hcl == null){continue}
    
    let ecl = passport.match(/ecl:(amb|blu|brn|gry|grn|hzl|oth)/)
    if (ecl == null){continue}
    
    let pid = passport.match(/pid:(\d{9}\b)/)
    if (pid == null){continue}
    
    valid++
}

console.log(valid)