const fs=require('fs');const {enc}=require('./tag.js');
const acorn=require('/home/claude/b/node_modules/acorn');
const src=fs.readFileSync('core.b.js','utf8');const ast=acorn.parse(src,{ecmaVersion:2022});
const names=[],fns=[];let eng=null;
for(const n of ast.body){if(n.type==='VariableDeclaration')for(const d of n.declarations){if(d.id.name==='ENG')eng=src.slice(d.init.start,d.init.end);else names.push(d.id.name);}else if(n.type==='FunctionDeclaration')fns.push(src.slice(n.start,n.end));}
const vals=new Function(src+';return {'+names.join(',')+'};')();
const ds={};for(const k of names)ds[k]=enc(vals[k]);
fs.mkdirSync('out',{recursive:true});
fs.writeFileSync('out/dataset.json',JSON.stringify({names,data:ds}));
const full=fns.join('\n')+'\nconst ENG = '+eng+';\n';
fs.writeFileSync('out/engine.full.js',full);
// client: the optimiser search (and the optimise wrapper that calls it) is removed; it runs on the server.
let cli=eng.replace(/optimise: function\(e\) \{\s*const a = m\(e\);\s*return M\(e, T\(e, a\), a\);\s*\},\s*search: T,/, 'optimise: null,\n  search: null,');
if(cli===eng)throw new Error('strip failed');
fs.writeFileSync('out/engine.client.src.js',fns.join('\n')+'\nconst ENG = '+cli+';\n');
console.log('names',names.length,'dataset',fs.statSync('out/dataset.json').size,'full',full.length);
