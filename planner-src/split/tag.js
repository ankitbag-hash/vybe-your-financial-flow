// Tagged JSON so the dataset survives a jsonb column: RegExp -> {$re:[src,flags]}, ±Infinity -> {$inf:±1}, array holes -> {$u:1}.
exports.enc=function enc(v){if(v instanceof RegExp)return{$re:[v.source,v.flags]};if(typeof v==='number'&&!isFinite(v))return isNaN(v)?null:{$inf:v>0?1:-1};
 if(Array.isArray(v))return v.map(x=>x===undefined?{$u:1}:enc(x));if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v)){if(v[k]!==undefined)o[k]=enc(v[k]);}return o;}return v;};
