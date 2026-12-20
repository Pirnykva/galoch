export default {async fetch(req,{BUCKET:b}){
 const headers={'Access-Control-Allow-Credentials':'true','Access-Control-Allow-Origin':'https://pirnykva.github.io','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'X-Mark, If-None-Match','Access-Control-Expose-Headers':'ETag','Access-Control-Max-Age':'86400'}
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 const result=await handle(req,b)
 for(const [k,v] of Object.entries(headers))result.headers.set(k,v)
 return result
}}
async function handle(req,b){
 const u=new URL(req.url)
 if(u.pathname!='/field')return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8'}})
 const headers={'Cache-Control':'no-store'}
 if(req.method==='GET'){
 const obj=await b.get('grid',{onlyIf:req.headers})
 if(obj&&!obj.body)return new Response(null,{status:304,headers})
 return new Response(obj?obj.body:new Uint8Array(125000),{headers:{...headers,ETag:obj?.httpEtag||'"empty"'}})
 }
 const i=Number(u.searchParams.get('i'))
 if(req.method!='POST'||!u.searchParams.has('i')||!Number.isInteger(i)||i<0||i>=1e6||req.headers.get('X-Mark')!='1')return new Response(null,{status:400})
 for(let n=0;n<6;n++){
 const obj=await b.get('grid'), bits=obj?new Uint8Array(await obj.arrayBuffer()):new Uint8Array(125000)
 const mask=1<<(i%8)
 if(bits[i>>3]&mask)return new Response('ok')
 bits[i>>3]|=mask
 if(await b.put('grid',bits,{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}}))return new Response('ok')
 }
 return new Response(null,{status:409})
}
