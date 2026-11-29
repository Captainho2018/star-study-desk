'use strict';
// Web Crypto handles HTTPS. The portable SHA-256 path is for the existing
// HTTP home LAN and derives the same PBKDF2 verifier.
const parentPasswords = (() => {
  const rounds = 120000;
  const k = new Uint32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ]);
  const iv = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const rotate = (v,n) => (v>>>n)|(v<<(32-n));
  function compress(state,w) {
    for(let i=16;i<64;i++) {
      const x=w[i-15], y=w[i-2];
      w[i]=w[i-16]+(rotate(x,7)^rotate(x,18)^(x>>>3))+w[i-7]+(rotate(y,17)^rotate(y,19)^(y>>>10));
    }
    let [a,b,c,d,e,f,g,h]=state;
    for(let i=0;i<64;i++) {
      const t1=(h+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+k[i]+w[i])|0;
      const t2=((rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c)))|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    state[0]+=a;state[1]+=b;state[2]+=c;state[3]+=d;
    state[4]+=e;state[5]+=f;state[6]+=g;state[7]+=h;
  }
  function fallback(secret,salt) {
    const w=new Uint32Array(64);
    function digest(bytes) {
      const len=Math.ceil((bytes.length+9)/64)*64;
      const msg=new Uint8Array(len);msg.set(bytes);msg[bytes.length]=128;
      const view=new DataView(msg.buffer);view.setUint32(len-4,bytes.length*8);
      const state=iv.slice();
      for(let offset=0;offset<len;offset+=64) {
        for(let i=0;i<16;i++) w[i]=view.getUint32(offset+i*4);
        compress(state,w);
      }
      return Uint8Array.from({length:32},(_,i)=>(state[i>>2]>>>(24-8*(i%4)))&255);
    }
    const key=secret.length>64?digest(secret):secret;
    const pad=symbol=>{
      const state=iv.slice();
      for(let i=0;i<16;i++) {
        const base=i*4;
        w[i]=((key[base]^symbol)<<24)|((key[base+1]^symbol)<<16)|((key[base+2]^symbol)<<8)|(key[base+3]^symbol);
      }
      compress(state,w);return state;
    };
    const inner=pad(0x36), outer=pad(0x5c), hash=new Uint32Array(8);
    function finish(prefix,n) {
      w.fill(0,n,16);
      w[n]=0x80000000;
      w[15]=(64+n*4)*8;
      hash.set(prefix);compress(hash,w);
    }
    w.fill(0,0,5);
    salt.forEach((byte,i)=>{w[i>>2]|=byte<<(24-8*(i%4));});
    w[4]=1;
    finish(inner,5);w.set(hash);finish(outer,8);
    const result=hash.slice();
    for(let i=1;i<rounds;i++) {
      w.set(hash);finish(inner,8);w.set(hash);finish(outer,8);
      for(let j=0;j<8;j++) result[j]^=hash[j];
    }
    return Uint8Array.from({length:32},(_,i)=>(result[i>>2]>>>(24-8*(i%4)))&255);
  }
  const hex = bytes => [...bytes].map(n=>n.toString(16).padStart(2,'0')).join('');
  async function derive(password,salt) {
    const bytes=new TextEncoder().encode(password);
    if (!crypto.subtle) return hex(fallback(bytes,salt));
    const key=await crypto.subtle.importKey('raw',bytes,'PBKDF2',false,['deriveBits']);
    return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:rounds},key,256)));
  }
  async function make(password) {
    const salt=crypto.getRandomValues(new Uint8Array(16));
    return {salt:hex(salt),hash:await derive(password,salt)};
  }
  async function match(password,record) {
    const salt=Uint8Array.from(record.salt.match(/../g),str=>parseInt(str,16));
    const actual=await derive(password,salt);
    let mismatch=0;
    for(let i=0;i<actual.length;i++) mismatch|=actual.charCodeAt(i)^record.hash.charCodeAt(i);
    return mismatch===0;
  }
  return {make,match};
})();
