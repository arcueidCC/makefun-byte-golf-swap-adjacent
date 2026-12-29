import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs";let n=r("/input")[0];w("/output/"+n.replace(".in",".out"),f("/input/"+n,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
