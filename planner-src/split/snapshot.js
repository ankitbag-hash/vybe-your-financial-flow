// Splits core.b.js into (1) a JSON dataset of every top-level data constant, as it stands after the bundle has run,
// and (2) the code: helper functions plus the ENG engine. node split/snapshot.js
const acorn=require('/home/claude/b/node_modules/acorn');const fs=require('fs');
const src=fs.readFileSync('core.b.js','utf8');const ast=acorn.parse(src,{ecmaVersion:2022});
const dataNames=[],fnSrc=[];let engSrc=null;
for(const n of ast.body){
 if(n.type==='VariableDeclaration')for(const d of n.declarations){if(d.id.name==='ENG')engSrc=src.slice(d.init.start,d.init.end);else dataNames.push(d.id.name);}
 else if(n.type==='FunctionDeclaration')fnSrc.push(src.slice(n.start,n.end));
}
const vals=new Function(src+';return {'+dataNames.join(',')+'};')();
// audit for non-JSON values
const bad=[];const seen=new Map();
function walk(v,p){if(typeof v==='function'){bad.push(p+' function');return;}if(typeof v==='number'&&!isFinite(v)){bad.push(p+' '+v);return;}if(v===undefined){return;}
 if(v&&typeof v==='object'){if(v instanceof RegExp||v instanceof Map||v instanceof Set||v instanceof Date){bad.push(p+' '+v.constructor.name);return;}
  if(seen.has(v)){if(!p.startsWith(seen.get(v)))bad.push('shared '+p+' = '+seen.get(v));return;}seen.set(v,p);
  if(Array.isArray(v))v.forEach((x,i)=>{if(x===undefined)bad.push(p+'['+i+'] undefined-in-array');walk(x,p+'['+i+']')});else for(const k of Object.keys(v))walk(v[k],p+'.'+k);}}
for(const k of dataNames)walk(vals[k],k);
console.log('data consts',dataNames.length,'functions',fnSrc.length,'eng chars',engSrc.length);
console.log('non-JSON issues',bad.length);console.log(bad.join('\n'));
fs.writeFileSync('split/data.json',JSON.stringify(vals));
fs.writeFileSync('split/code.js',fnSrc.join('\n')+'\nconst ENG = '+engSrc+';\n');
fs.writeFileSync('split/names.json',JSON.stringify(dataNames));
console.log('data.json bytes',fs.statSync('split/data.json').size,'code.js bytes',fs.statSync('split/code.js').size);
