export const topic='https://ntfy.adminforge.de/pirnykva-galoch-v2'

export function apply(bits, message) {
  if(typeof message!=='string'||message.length>4000) return
  for(const item of message.split(',')){
    if(!/^[01]:[0-9]{1,6}$/.test(item)) continue
    const i=Number(item.slice(2)), mask=1<<(i%8)
    if(item[0]==='1') bits[i>>3]|=mask
    else bits[i>>3]&=~mask
  }
}

if(typeof window==='undefined'){
  const fs=await import('node:fs')
  const bits=fs.readFileSync('field.bin')
  if(bits.length!==125000) throw Error('Invalid snapshot')
  const response=await fetch(topic+'/json?poll=1&since=all',{signal:AbortSignal.timeout(30000)})
  if(!response.ok) throw Error('Relay returned '+response.status)
  for(const line of (await response.text()).split('\n')){
    if(!line) continue
    const event=JSON.parse(line)
    if(event.event==='message') apply(bits,event.message)
  }
  fs.writeFileSync('field.bin',bits)
}
