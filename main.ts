import fs from"fs";
const I=v=>v&&typeof v=="object",X=z=>{if(I(z))throw z;return z},Ve={e:"#VALUE!"},De={e:"#DIV/0!"},Re={e:"#REF!"},Ne={e:"#NAME?"},Ae={e:"#N/A"},Ue={e:"#NUM!"},Ce={e:"#CIRC!"};
const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const N=v=>{if(v==null)return 0;if(+v===v)return v;if(typeof v=="boolean")return v?1:0;if(I(v))return v;let s=v.trim(),p=s.endsWith("%");if(p)s=s.slice(0,-1);return s&&!/[^0-9.eE+-]/.test(s)&&+s==+s?p?+s/100:+s:Ve};
const T=v=>v==null?"":v.toLowerCase?v:typeof v=="boolean"?v?"TRUE":"FALSE":I(v)?v:""+v.toPrecision(15)*1;
const B=v=>typeof v=="boolean"?v:v==null?false:+v===v?v!==0:I(v)?v:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:Ve;
const R=v=>+v===v?0:typeof v=="string"?1:2,mn=Math.min,mx=Math.max;
const U2=(a,b)=>a==null?(b==null?0:[0,"",false][R(b)]):a;
function C(a,b){if(I(a))return a;if(I(b))return b;a=U2(a,b);b=U2(b,a);let x=R(a)-R(b);if(x)return x<0?-1:1;let p=a,q=b;if(a.toLowerCase){p=a.toLowerCase();q=b.toLowerCase()}if(a===true||a===false){p=+a;q=+b}return(p>q)-(p<q)}
function L(s){return(s.match(/"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|[\d.]+|<>|<=|>=|\S/g)||[]).map(w=>w[0]=='"'?{k:"s",v:w.slice(1,-1).split('""').join('"')}: /[A-Za-z]/.test(w)&&/\d/.test(w)?{k:"r",c:w.charCodeAt(w[0]=="$"?1:0)-65,r:+w.replace(/\D/g,"")}: /^[A-Za-z]/.test(w)?{k:"i",v:w.toUpperCase()}: /^[0-9.]/.test(w)?{k:"n",v:+w}:{k:"o",v:w})}
let t=[],p=0,Q=[];
const P={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function S(s){t=L(s);p=0;Q=[];return[G(0),Q]}
function G(d){let x=t[p],l;if(x?.k=="o"&&(x.v=="-"||x.v=="+")){p++;l={k:"u",o:x.v,x:G(6)}}else l=A();while(1){let o=t[p]?.v;if(o=="%"){p++;l={k:"p",x:l};continue}let q=P[o];if(!(q>d))break;p++;l={k:"b",o,l,r:G(q)}}return l}
function A(){let x=t[p++];if(!x)return{k:"e",c:Ve};if(x.k=="r"){if(t[p]?.v==":"){p++;let u=t[p++],a=mn(x.r,u.r),b=mx(x.r,u.r),e=mn(x.c,u.c),f=mx(x.c,u.c);for(let r=a;r<=b;r++)for(let c=e;c<=f;c++)Q.push(r*26+c);return{k:"g",c1:e,r1:a,c2:f,r2:b}}Q.push(x.r*26+x.c);return x}if(!"io".includes(x.k))return x;if(x.k=="o"&&x.v=="("){let e=G(0);return p++,e}if(x.k=="i"){if(x.v=="TRUE"||x.v=="FALSE")return{k:"y",v:x.v=="TRUE"};if(t[p]?.v=="("){p++;let a=[];while(t[p]?.v!=")"){a.push(G(0));if(t[p]?.v==",")p++}return p++,{k:"c",n:x.v,a}}return{k:"e",c:Ne}}return{k:"e",c:Ve}}
let M=[];
const A2=n=>(M[(n/26)|0]||[])[n%26];
const g=(c,r)=>{let x=A2(r*26+c);return x?x.a?x.u:x.v:null};
function v(n){switch(n.k){case"n":case"s":case"y":return n.v;case"e":return n.c;case"r":return g(n.c,n.r);case"g":return Ve;case"p":case"u":{let x=N(v(n.x));return I(x)?x:n.k=="p"?x/100:n.o=="+"?x:-x}case"b":{let l=v(n.l),r=I(l)?l:v(n.r);if(I(l))return l;if(I(r))return r;let o=n.o;if(o=="&"){let x=T(l),y=T(r);return I(x)?x:I(y)?y:x+y}if(P[o]<3){let d=C(l,r);return[d==0,d!=0,d<0,d>0,d<=0,d>=0][["=","<>","<",">","<=",">="].indexOf(o)]}let x=N(l),y=N(r);if(I(x))return x;if(I(y))return y;let z=({"+":x+y,"-":x-y,"*":x*y,"/":y?x/y:1/0,"^":Math.pow(x,y)})[o];if(o=="/"&&!y)return De;if(o=="^"&&!x&&y<=0)return y<0?De:Ue;return!isFinite(z)||isNaN(z)?Ue:z}case"c":try{return f(n)}catch(e){return e}}return Ve}
function H(x){return x.k=="r"?[x.c,x.r,x.c,x.r]:x.k=="g"?[x.c1,x.r1,x.c2,x.r2]:null}
function k(z,n,f,y){let b=-1;for(let i=-1;++i<n;){let c=f(i);if(c==null||I(c)||R(c)!=R(z))continue;let d=C(c,z);if(y){if(d*y<=0)b=i;else break}else if(!d)return i}return b}
function f(n){let m=n.n,a=n.a,j=i=>Math.trunc(X(N(v(a[i]))));
if(m=="IF"){if(a.length<2||a.length>3)return Ve;return X(B(v(a[0])))?v(a[1]):a.length>2?v(a[2]):false}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(m)){if(!a.length)return Ve;let s=0,c=0,u=1/0,w=-1/0,o="";let Z=(z,d)=>{if(m=="COUNT"){if(d?+z===z:z!=null&&!I(N(z)))c++;return}if(m=="CONCAT"){o+=X(T(z));return}if(I(z))throw z;if(d&&+z!==z)return;let n=d?z:X(N(z));s+=n;c++;if(n<u)u=n;if(n>w)w=n};for(let x of a){let b=H(x);if(b){let[c1,r1,c2,r2]=b;for(let r=r1;r<=r2;r++)for(let q=c1;q<=c2;q++)Z(g(q,r),1)}else Z(v(x),0)}if(m=="COUNT")return c;if(m=="CONCAT")return o;if(!isFinite(s))throw Ue;return m=="SUM"?s:m=="AVERAGE"?c?s/c:De:c?m=="MIN"?u:w:0}
if(m=="LEFT"||m=="RIGHT"||m=="LEN"){if(!a.length||a.length>2)return Ve;let s=X(T(v(a[0])));if(m=="LEN")return a.length==1?s.length:Ve;let c=a.length>1?j(1):1;return c<0?Ve:m=="LEFT"?s.slice(0,c):c?s.slice(-c):""}
if(/^(DATE|YEAR|MONTH|DAY)$/.test(m)){let s;if(m=="DATE"){if(a.length!=3)return Ve;let y=j(0);if(y<1900||y>9999)return Ue;s=Math.round(new Date(0).setUTCFullYear(y,j(1)-1,j(2))/864e5)+25569}else{if(a.length!=1)return Ve;s=j(0)}if(s<61||s>2958465)return Ue;if(m=="DATE")return s;let q=new Date((s-25569)*864e5);return m=="YEAR"?q.getUTCFullYear():m=="MONTH"?q.getUTCMonth()+1:q.getUTCDate()}
if(m=="VLOOKUP"||m=="MATCH"){if(a.length<(m=="MATCH"?2:3)||a.length>4)return Ve;let z=X(v(a[0]));if(z==null)return Ae;let b=H(a[1]);if(!b)return Ve;let[c1,r1,c2,r2]=b,W=c2-c1+1,H2=r2-r1+1;if(m=="MATCH"){if(a.length>3)return Ve;if(r2>r1&&c2>c1)return Ae;let y=a.length>2?Math.sign(j(2)):1,i=k(z,H2*W,e=>g(c1+e%W,r1+(e/W|0)),y);return i<0?Ae:i+1}let col=j(2),ap=a.length>3?X(B(v(a[3]))):true;if(col<1)return Ve;if(col>W)return Re;let i=k(z,H2,e=>g(c1,r1+e),ap?1:0);return i<0?Ae:g(c1+col-1,r1+i)}
if(m=="INDEX"){if(a.length<2||a.length>3)return Ve;let b=H(a[0]);if(!b)return Ve;let[c1,r1,c2,r2]=b,w=j(1),h=r1==r2&&c2>c1,row=a.length==2?(h?1:w):w,col=a.length==2?(h?w:1):j(2);return row<1||col<1?Ve:row>r2-r1+1||col>c2-c1+1?Re:g(c1+col-1,r1+row-1)}
return Ne}
const Y=z=>z==null?"0":I(z)?z.e:z.toLowerCase?JSON.stringify(z):typeof z=="boolean"?z?"TRUE":"FALSE":""+z;
for(let id of fs.readdirSync(IN)){let p=IN+"/"+id+"/workbook.txt",s;try{s=fs.readFileSync(p,"utf8")}catch(e){continue}let O=[];M=[];for(let ln of s.split("\n")){if(!ln)continue;let[t,ct=""]=ln.split("\t");let c=t.charCodeAt(0)-65,r=+t.slice(1),x={f:t};if(ct[0]=="="){let[e,q]=S(ct.slice(1));x.a=e;x.q=q}else x.v=ct=="TRUE"?true:ct=="FALSE"?false:ct[0]=="'"?ct.slice(1):/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;(M[r]=M[r]||[])[c]=x;O.push(r*26+c)}
function D2(z){let s=[z],e=[z];while(s.length){let w=s.pop();for(let u of A2(w).q){if(u==z)return 1;if(!e.includes(u)&&A2(u)?.a){e.push(u);s.push(u)}}}return 0}
let y=new Set(O.filter(z=>A2(z).a&&D2(z)));
for(let z of y)A2(z).u=Ce;
let F=O.filter(z=>A2(z).a&&!y.has(z));for(let q=F.length;q--;){let e=false;for(let z of F){let C2=A2(z),w=v(C2.a);if(Y(w)!=Y(C2.u)){C2.u=w;e=true}}if(!e)break}
let o=O.filter(z=>A2(z).a).map(z=>A2(z).f+"\t"+Y(A2(z).u)).join("\n")+"\n",w2=OU+"/"+id;fs.mkdirSync(w2,{recursive:true});fs.writeFileSync(w2+"/values.txt",o)}
