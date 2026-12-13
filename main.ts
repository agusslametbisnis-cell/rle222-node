import f from'fs';let p=f.globSync('/i*/*')[0];f.writeFileSync(p.replace(/in/g,'out'),(''+f.readFileSync(p)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
