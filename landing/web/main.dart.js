(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.ke(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.a(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.fy(b)
return new s(c,this)}:function(){if(s===null)s=A.fy(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.fy(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
fF(a,b,c,d){return{i:a,p:b,e:c,x:d}},
fC(a){var s,r,q,p,o,n=a[v.dispatchPropertyName]
if(n==null)if($.fD==null){A.k4()
n=a[v.dispatchPropertyName]}if(n!=null){s=n.p
if(!1===s)return n.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return n.i
if(n.e===r)throw A.k(A.h5("Return interceptor for "+A.v(s(a,n))))}q=a.constructor
if(q==null)p=null
else{o=$.et
if(o==null)o=$.et=v.getIsolateTag("_$dart_js")
p=q[o]}if(p!=null)return p
p=A.k9(a)
if(p!=null)return p
if(typeof a=="function")return B.x
s=Object.getPrototypeOf(a)
if(s==null)return B.k
if(s===Object.prototype)return B.k
if(typeof q=="function"){o=$.et
if(o==null)o=$.et=v.getIsolateTag("_$dart_js")
Object.defineProperty(q,o,{value:B.f,enumerable:false,writable:true,configurable:true})
return B.f}return B.f},
ik(a,b){if(a<0||a>4294967295)throw A.k(A.ff(a,0,4294967295,"length",null))
return J.im(new Array(a),b)},
il(a,b){if(a<0)throw A.k(A.ce("Length must be a non-negative integer: "+a,null))
return A.a(new Array(a),b.h("B<0>"))},
im(a,b){var s=A.a(a,b.h("B<0>"))
s.$flags=1
return s},
io(a,b){var s=t.r
return J.hZ(s.a(a),s.a(b))},
fR(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ip(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.fR(r))break;++b}return b},
iq(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.C(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.fR(q))break}return b},
aO(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bn.prototype
return J.cv.prototype}if(typeof a=="string")return J.aA.prototype
if(a==null)return J.bo.prototype
if(typeof a=="boolean")return J.cu.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.bq.prototype
return a}if(a instanceof A.q)return a
return J.fC(a)},
eU(a){if(typeof a=="string")return J.aA.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.bq.prototype
return a}if(a instanceof A.q)return a
return J.fC(a)},
dy(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.bq.prototype
return a}if(a instanceof A.q)return a
return J.fC(a)},
k0(a){if(typeof a=="number")return J.bp.prototype
if(typeof a=="string")return J.aA.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.b1.prototype
return a},
ax(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aO(a).G(a,b)},
hX(a,b){if(typeof b==="number")if(Array.isArray(a)||A.k7(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.dy(a).n(a,b)},
hY(a,b,c){return J.dy(a).q(a,b,c)},
hZ(a,b){return J.k0(a).bs(a,b)},
i_(a,b){return J.dy(a).I(a,b)},
an(a){return J.aO(a).gA(a)},
aR(a){return J.dy(a).gp(a)},
dC(a){return J.eU(a).gm(a)},
f4(a){return J.aO(a).gu(a)},
ao(a){return J.aO(a).i(a)},
cs:function cs(){},
cu:function cu(){},
bo:function bo(){},
br:function br(){},
at:function at(){},
cI:function cI(){},
b1:function b1(){},
as:function as(){},
bq:function bq(){},
bs:function bs(){},
B:function B(a){this.$ti=a},
ct:function ct(){},
dU:function dU(a){this.$ti=a},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bp:function bp(){},
bn:function bn(){},
cv:function cv(){},
aA:function aA(){}},A={fb:function fb(){},
it(a){return new A.aV("Field '"+a+"' has not been initialized.")},
is(a){return new A.aV("Field '"+a+"' has already been initialized.")},
fh(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
h2(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
fx(a,b,c){return a},
fE(a){var s,r
for(s=$.U.length,r=0;r<s;++r)if(a===$.U[r])return!0
return!1},
ix(a,b,c,d){if(t.A.b(a))return new A.bk(a,b,c.h("@<0>").v(d).h("bk<1,2>"))
return new A.aE(a,b,c.h("@<0>").v(d).h("aE<1,2>"))},
b2:function b2(){},
bg:function bg(a,b){this.a=a
this.$ti=b},
bO:function bO(){},
ay:function ay(a,b){this.a=a
this.$ti=b},
aV:function aV(a){this.a=a},
e1:function e1(){},
j:function j(){},
ab:function ab(){},
ac:function ac(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aE:function aE(a,b,c){this.a=a
this.b=b
this.$ti=c},
bk:function bk(a,b,c){this.a=a
this.b=b
this.$ti=c},
bw:function bw(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
L:function L(){},
bG:function bG(a,b){this.a=a
this.$ti=b},
c8:function c8(){},
hI(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
k7(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.p.b(a)},
v(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ao(a)
return s},
cJ(a){var s,r=$.fW
if(r==null)r=$.fW=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cK(a){var s,r,q,p
if(a instanceof A.q)return A.T(A.bb(a),null)
s=J.aO(a)
if(s===B.w||s===B.y||t.cr.b(a)){r=B.h(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.T(A.bb(a),null)},
iB(a){var s,r,q
if(typeof a=="number"||A.fs(a))return J.ao(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ap)return a.i(0)
s=$.hW()
for(r=0;r<1;++r){q=s[r].cM(a)
if(q!=null)return q}return"Instance of '"+A.cK(a)+"'"},
iA(a){var s=a.$thrownJsError
if(s==null)return null
return A.al(s)},
k2(a){throw A.k(A.jT(a))},
C(a,b){if(a==null)J.dC(a)
throw A.k(A.eQ(a,b))},
eQ(a,b){var s,r="index"
if(!A.ht(b))return new A.a3(!0,b,r,null)
s=A.a6(J.dC(a))
if(b<0||b>=s)return A.f8(b,s,a,r)
return new A.bD(null,null,!0,b,r,"Value not in range")},
jT(a){return new A.a3(!0,a,null,null)},
k(a){return A.F(a,new Error())},
F(a,b){var s
if(a==null)a=new A.af()
b.dartException=a
s=A.kf
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
kf(){return J.ao(this.dartException)},
fG(a,b){throw A.F(a,b==null?new Error():b)},
aQ(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.fG(A.ji(a,b,c),s)},
ji(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.cK.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.bL("'"+s+"': Cannot "+o+" "+l+k+n)},
f1(a){throw A.k(A.a4(a))},
ag(a){var s,r,q,p,o,n
a=A.kd(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.a([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.e4(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
e5(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
h4(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
fc(a,b){var s=b==null,r=s?null:b.method
return new A.cw(a,r,s?null:b.receiver)},
am(a){var s
if(a==null)return new A.e_(a)
if(a instanceof A.bl){s=a.a
return A.aw(a,s==null?A.b5(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aw(a,a.dartException)
return A.jR(a)},
aw(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
jR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.c6(r,16)&8191)===10)switch(q){case 438:return A.aw(a,A.fc(A.v(s)+" (Error "+q+")",null))
case 445:case 5007:A.v(s)
return A.aw(a,new A.bC())}}if(a instanceof TypeError){p=$.hK()
o=$.hL()
n=$.hM()
m=$.hN()
l=$.hQ()
k=$.hR()
j=$.hP()
$.hO()
i=$.hT()
h=$.hS()
g=p.J(s)
if(g!=null)return A.aw(a,A.fc(A.H(s),g))
else{g=o.J(s)
if(g!=null){g.method="call"
return A.aw(a,A.fc(A.H(s),g))}else if(n.J(s)!=null||m.J(s)!=null||l.J(s)!=null||k.J(s)!=null||j.J(s)!=null||m.J(s)!=null||i.J(s)!=null||h.J(s)!=null){A.H(s)
return A.aw(a,new A.bC())}}return A.aw(a,new A.cZ(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bJ()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aw(a,new A.a3(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bJ()
return a},
al(a){var s
if(a instanceof A.bl)return a.b
if(a==null)return new A.c1(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.c1(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hE(a){if(a==null)return J.an(a)
if(typeof a=="object")return A.cJ(a)
return J.an(a)},
jZ(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.q(0,a[s],a[r])}return b},
k_(a,b){var s,r=a.length
for(s=0;s<r;++s)b.t(0,a[s])
return b},
jt(a,b,c,d,e,f){t.Z.a(a)
switch(A.a6(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.ef("Unsupported number of arguments for wrapped closure"))},
dv(a,b){var s=a.$identity
if(!!s)return s
s=A.jX(a,b)
a.$identity=s
return s},
jX(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.jt)},
i6(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cS().constructor.prototype):Object.create(new A.aS(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.fQ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.i2(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.fQ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
i2(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.i0)}throw A.k("Error in functionType of tearoff")},
i3(a,b,c,d){var s=A.fP
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
fQ(a,b,c,d){if(c)return A.i5(a,b,d)
return A.i3(b.length,d,a,b)},
i4(a,b,c,d){var s=A.fP,r=A.i1
switch(b?-1:a){case 0:throw A.k(new A.cM("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
i5(a,b,c){var s,r
if($.fN==null)$.fN=A.fM("interceptor")
if($.fO==null)$.fO=A.fM("receiver")
s=b.length
r=A.i4(s,c,a,b)
return r},
fy(a){return A.i6(a)},
i0(a,b){return A.eI(v.typeUniverse,A.bb(a.a),b)},
fP(a){return a.a},
i1(a){return a.b},
fM(a){var s,r,q,p=new A.aS("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.ce("Field name "+a+" not found.",null))},
hC(a){return v.getIsolateTag(a)},
f0(){return v.G},
k9(a){var s,r,q,p,o,n=A.H($.hD.$1(a)),m=$.eR[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eZ[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.b6($.hA.$2(a,n))
if(q!=null){m=$.eR[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eZ[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.f_(s)
$.eR[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.eZ[n]=s
return s}if(p==="-"){o=A.f_(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.hF(a,s)
if(p==="*")throw A.k(A.h5(n))
if(v.leafTags[n]===true){o=A.f_(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.hF(a,s)},
hF(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.fF(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
f_(a){return J.fF(a,!1,null,!!a.$iS)},
kb(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.f_(s)
else return J.fF(s,c,null,null)},
k4(){if(!0===$.fD)return
$.fD=!0
A.k5()},
k5(){var s,r,q,p,o,n,m,l
$.eR=Object.create(null)
$.eZ=Object.create(null)
A.k3()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.hG.$1(o)
if(n!=null){m=A.kb(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
k3(){var s,r,q,p,o,n,m=B.n()
m=A.ba(B.o,A.ba(B.p,A.ba(B.i,A.ba(B.i,A.ba(B.q,A.ba(B.r,A.ba(B.t(B.h),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.hD=new A.eW(p)
$.hA=new A.eX(o)
$.hG=new A.eY(n)},
ba(a,b){return a(b)||b},
jY(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ir(a,b,c,d,e,f){var s=function(g,h){try{return new RegExp(g,h)}catch(r){return r}}(a,""+""+""+""+f)
if(s instanceof RegExp)return s
throw A.k(new A.dR("Illegal RegExp pattern ("+String(s)+")",a))},
kd(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bi:function bi(){},
bj:function bj(a,b,c){this.a=a
this.b=b
this.$ti=c},
bH:function bH(){},
e4:function e4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bC:function bC(){},
cw:function cw(a,b,c){this.a=a
this.b=b
this.c=c},
cZ:function cZ(a){this.a=a},
e_:function e_(a){this.a=a},
bl:function bl(a,b){this.a=a
this.b=b},
c1:function c1(a){this.a=a
this.b=null},
ap:function ap(){},
ci:function ci(){},
cj:function cj(){},
cW:function cW(){},
cS:function cS(){},
aS:function aS(a,b){this.a=a
this.b=b},
cM:function cM(a){this.a=a},
aB:function aB(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dV:function dV(a){this.a=a},
dW:function dW(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aa:function aa(a,b){this.a=a
this.$ti=b},
bv:function bv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dX:function dX(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aC:function aC(a,b){this.a=a
this.$ti=b},
bu:function bu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eW:function eW(a){this.a=a},
eX:function eX(a){this.a=a},
eY:function eY(a){this.a=a},
dT:function dT(a,b){this.a=a
this.b=b},
aj(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.eQ(b,a))},
aZ:function aZ(){},
bA:function bA(){},
cz:function cz(){},
b_:function b_(){},
by:function by(){},
bz:function bz(){},
cA:function cA(){},
cB:function cB(){},
cC:function cC(){},
cD:function cD(){},
cE:function cE(){},
cF:function cF(){},
cG:function cG(){},
bB:function bB(){},
cH:function cH(){},
bU:function bU(){},
bV:function bV(){},
bW:function bW(){},
bX:function bX(){},
fg(a,b){var s=b.c
return s==null?b.c=A.c5(a,"ar",[b.x]):s},
h0(a){var s=a.w
if(s===6||s===7)return A.h0(a.x)
return s===11||s===12},
iF(a){return a.as},
eS(a){return A.eH(v.typeUniverse,a,!1)},
aM(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aM(a1,s,a3,a4)
if(r===s)return a2
return A.hi(a1,r,!0)
case 7:s=a2.x
r=A.aM(a1,s,a3,a4)
if(r===s)return a2
return A.hh(a1,r,!0)
case 8:q=a2.y
p=A.b9(a1,q,a3,a4)
if(p===q)return a2
return A.c5(a1,a2.x,p)
case 9:o=a2.x
n=A.aM(a1,o,a3,a4)
m=a2.y
l=A.b9(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.fm(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.b9(a1,j,a3,a4)
if(i===j)return a2
return A.hj(a1,k,i)
case 11:h=a2.x
g=A.aM(a1,h,a3,a4)
f=a2.y
e=A.jO(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.hg(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.b9(a1,d,a3,a4)
o=a2.x
n=A.aM(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.fn(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cg("Attempted to substitute unexpected RTI kind "+a0))}},
b9(a,b,c,d){var s,r,q,p,o=b.length,n=A.eJ(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aM(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
jP(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.eJ(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aM(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
jO(a,b,c,d){var s,r=b.a,q=A.b9(a,r,c,d),p=b.b,o=A.b9(a,p,c,d),n=b.c,m=A.jP(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dc()
s.a=q
s.b=o
s.c=m
return s},
a(a,b){a[v.arrayRti]=b
return a},
fz(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.k1(s)
return a.$S()}return null},
k6(a,b){var s
if(A.h0(b))if(a instanceof A.ap){s=A.fz(a)
if(s!=null)return s}return A.bb(a)},
bb(a){if(a instanceof A.q)return A.i(a)
if(Array.isArray(a))return A.ai(a)
return A.fr(J.aO(a))},
ai(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.fr(a)},
fr(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.jq(a,s)},
jq(a,b){var s=a instanceof A.ap?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.j8(v.typeUniverse,s.name)
b.$ccache=r
return r},
k1(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.eH(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ak(a){return A.Z(A.i(a))},
jN(a){var s=a instanceof A.ap?A.fz(a):null
if(s!=null)return s
if(t.bW.b(a))return J.f4(a).a
if(Array.isArray(a))return A.ai(a)
return A.bb(a)},
Z(a){var s=a.r
return s==null?a.r=new A.dp(a):s},
R(a){return A.Z(A.eH(v.typeUniverse,a,!1))},
jp(a){var s=this
s.b=A.jL(s)
return s.b(a)},
jL(a){var s,r,q,p,o
if(a===t.K)return A.jz
if(A.aP(a))return A.jD
s=a.w
if(s===6)return A.jn
if(s===1)return A.hv
if(s===7)return A.ju
r=A.jK(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aP)){a.f="$i"+q
if(q==="p")return A.jx
if(a===t.m)return A.jw
return A.jC}}else if(s===10){p=A.jY(a.x,a.y)
o=p==null?A.hv:p
return o==null?A.b5(o):o}return A.jl},
jK(a){if(a.w===8){if(a===t.S)return A.ht
if(a===t.W||a===t.o)return A.jy
if(a===t.N)return A.jB
if(a===t.y)return A.fs}return null},
jo(a){var s=this,r=A.jk
if(A.aP(s))r=A.je
else if(s===t.K)r=A.b5
else if(A.bc(s)){r=A.jm
if(s===t.a3)r=A.jd
else if(s===t.aD)r=A.b6
else if(s===t.cG)r=A.jb
else if(s===t.ae)r=A.ho
else if(s===t.dd)r=A.jc
else if(s===t.b1)r=A.I}else if(s===t.S)r=A.a6
else if(s===t.N)r=A.H
else if(s===t.y)r=A.c9
else if(s===t.o)r=A.hn
else if(s===t.W)r=A.hm
else if(s===t.m)r=A.u
s.a=r
return s.a(a)},
jl(a){var s=this
if(a==null)return A.bc(s)
return A.k8(v.typeUniverse,A.k6(a,s),s)},
jn(a){if(a==null)return!0
return this.x.b(a)},
jC(a){var s,r=this
if(a==null)return A.bc(r)
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.aO(a)[s]},
jx(a){var s,r=this
if(a==null)return A.bc(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.aO(a)[s]},
jw(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
hu(a){if(typeof a=="object"){if(a instanceof A.q)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
jk(a){var s=this
if(a==null){if(A.bc(s))return a}else if(s.b(a))return a
throw A.F(A.hp(a,s),new Error())},
jm(a){var s=this
if(a==null||s.b(a))return a
throw A.F(A.hp(a,s),new Error())},
hp(a,b){return new A.c2("TypeError: "+A.h7(a,A.T(b,null)))},
h7(a,b){return A.dP(a)+": type '"+A.T(A.jN(a),null)+"' is not a subtype of type '"+b+"'"},
Y(a,b){return new A.c2("TypeError: "+A.h7(a,b))},
ju(a){var s=this
return s.x.b(a)||A.fg(v.typeUniverse,s).b(a)},
jz(a){return a!=null},
b5(a){if(a!=null)return a
throw A.F(A.Y(a,"Object"),new Error())},
jD(a){return!0},
je(a){return a},
hv(a){return!1},
fs(a){return!0===a||!1===a},
c9(a){if(!0===a)return!0
if(!1===a)return!1
throw A.F(A.Y(a,"bool"),new Error())},
jb(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.F(A.Y(a,"bool?"),new Error())},
hm(a){if(typeof a=="number")return a
throw A.F(A.Y(a,"double"),new Error())},
jc(a){if(typeof a=="number")return a
if(a==null)return a
throw A.F(A.Y(a,"double?"),new Error())},
ht(a){return typeof a=="number"&&Math.floor(a)===a},
a6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.F(A.Y(a,"int"),new Error())},
jd(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.F(A.Y(a,"int?"),new Error())},
jy(a){return typeof a=="number"},
hn(a){if(typeof a=="number")return a
throw A.F(A.Y(a,"num"),new Error())},
ho(a){if(typeof a=="number")return a
if(a==null)return a
throw A.F(A.Y(a,"num?"),new Error())},
jB(a){return typeof a=="string"},
H(a){if(typeof a=="string")return a
throw A.F(A.Y(a,"String"),new Error())},
b6(a){if(typeof a=="string")return a
if(a==null)return a
throw A.F(A.Y(a,"String?"),new Error())},
u(a){if(A.hu(a))return a
throw A.F(A.Y(a,"JSObject"),new Error())},
I(a){if(a==null)return a
if(A.hu(a))return a
throw A.F(A.Y(a,"JSObject?"),new Error())},
hy(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.T(a[q],b)
return s},
jG(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.hy(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.T(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
hr(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.a([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.t(a4,"T"+(r+q))
for(p=t.Q,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.C(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.T(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.T(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.T(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.T(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.T(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
T(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.T(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.T(a.x,b)+">"
if(l===8){p=A.jQ(a.x)
o=a.y
return o.length>0?p+("<"+A.hy(o,b)+">"):p}if(l===10)return A.jG(a,b)
if(l===11)return A.hr(a,b,null)
if(l===12)return A.hr(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.C(b,n)
return b[n]}return"?"},
jQ(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
j9(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
j8(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.eH(a,b,!1)
else if(typeof m=="number"){s=m
r=A.c6(a,5,"#")
q=A.eJ(s)
for(p=0;p<s;++p)q[p]=r
o=A.c5(a,b,q)
n[b]=o
return o}else return m},
j6(a,b){return A.hk(a.tR,b)},
j5(a,b){return A.hk(a.eT,b)},
eH(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.hd(A.hb(a,null,b,!1))
r.set(b,s)
return s},
eI(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.hd(A.hb(a,b,c,!0))
q.set(c,r)
return r},
j7(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.fm(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
av(a,b){b.a=A.jo
b.b=A.jp
return b},
c6(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.a1(null,null)
s.w=b
s.as=c
r=A.av(a,s)
a.eC.set(c,r)
return r},
hi(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.j3(a,b,r,c)
a.eC.set(r,s)
return s},
j3(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aP(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bc(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.a1(null,null)
q.w=6
q.x=b
q.as=c
return A.av(a,q)},
hh(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.j1(a,b,r,c)
a.eC.set(r,s)
return s},
j1(a,b,c,d){var s,r
if(d){s=b.w
if(A.aP(b)||b===t.K)return b
else if(s===1)return A.c5(a,"ar",[b])
else if(b===t.P||b===t.T)return t.bc}r=new A.a1(null,null)
r.w=7
r.x=b
r.as=c
return A.av(a,r)},
j4(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.a1(null,null)
s.w=13
s.x=b
s.as=q
r=A.av(a,s)
a.eC.set(q,r)
return r},
c4(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
j0(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
c5(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.c4(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.a1(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.av(a,r)
a.eC.set(p,q)
return q},
fm(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.c4(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.a1(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.av(a,o)
a.eC.set(q,n)
return n},
hj(a,b,c){var s,r,q="+"+(b+"("+A.c4(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.a1(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.av(a,s)
a.eC.set(q,r)
return r},
hg(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.c4(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.c4(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.j0(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.a1(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.av(a,p)
a.eC.set(r,o)
return o},
fn(a,b,c,d){var s,r=b.as+("<"+A.c4(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.j2(a,b,c,r,d)
a.eC.set(r,s)
return s},
j2(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.eJ(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aM(a,b,r,0)
m=A.b9(a,c,r,0)
return A.fn(a,n,m,c!==m)}}l=new A.a1(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.av(a,l)},
hb(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hd(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.iU(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.hc(a,r,l,k,!1)
else if(q===46)r=A.hc(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aK(a.u,a.e,k.pop()))
break
case 94:k.push(A.j4(a.u,k.pop()))
break
case 35:k.push(A.c6(a.u,5,"#"))
break
case 64:k.push(A.c6(a.u,2,"@"))
break
case 126:k.push(A.c6(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.iW(a,k)
break
case 38:A.iV(a,k)
break
case 63:p=a.u
k.push(A.hi(p,A.aK(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.hh(p,A.aK(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.iT(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.he(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.iY(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.aK(a.u,a.e,m)},
iU(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
hc(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.j9(s,o.x)[p]
if(n==null)A.fG('No "'+p+'" in "'+A.iF(o)+'"')
d.push(A.eI(s,o,n))}else d.push(p)
return m},
iW(a,b){var s,r=a.u,q=A.ha(a,b),p=b.pop()
if(typeof p=="string")b.push(A.c5(r,p,q))
else{s=A.aK(r,a.e,p)
switch(s.w){case 11:b.push(A.fn(r,s,q,a.n))
break
default:b.push(A.fm(r,s,q))
break}}},
iT(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.ha(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aK(p,a.e,o)
q=new A.dc()
q.a=s
q.b=n
q.c=m
b.push(A.hg(p,r,q))
return
case-4:b.push(A.hj(p,b.pop(),s))
return
default:throw A.k(A.cg("Unexpected state under `()`: "+A.v(o)))}},
iV(a,b){var s=b.pop()
if(0===s){b.push(A.c6(a.u,1,"0&"))
return}if(1===s){b.push(A.c6(a.u,4,"1&"))
return}throw A.k(A.cg("Unexpected extended operation "+A.v(s)))},
ha(a,b){var s=b.splice(a.p)
A.he(a.u,a.e,s)
a.p=b.pop()
return s},
aK(a,b,c){if(typeof c=="string")return A.c5(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.iX(a,b,c)}else return c},
he(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aK(a,b,c[s])},
iY(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aK(a,b,c[s])},
iX(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cg("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cg("Bad index "+c+" for "+b.i(0)))},
k8(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.E(a,b,null,c,null)
r.set(c,s)}return s},
E(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aP(d))return!0
s=b.w
if(s===4)return!0
if(A.aP(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.E(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.E(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.E(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.E(a,b.x,c,d,e))return!1
return A.E(a,A.fg(a,b),c,d,e)}if(s===6)return A.E(a,p,c,d,e)&&A.E(a,b.x,c,d,e)
if(q===7){if(A.E(a,b,c,d.x,e))return!0
return A.E(a,b,c,A.fg(a,d),e)}if(q===6)return A.E(a,b,c,p,e)||A.E(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.cY)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.E(a,j,c,i,e)||!A.E(a,i,e,j,c))return!1}return A.hs(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.hs(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.jv(a,b,c,d,e)}if(o&&q===10)return A.jA(a,b,c,d,e)
return!1},
hs(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.E(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.E(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.E(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.E(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.E(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
jv(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.eI(a,b,r[o])
return A.hl(a,p,null,c,d.y,e)}return A.hl(a,b.y,null,c,d.y,e)},
hl(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.E(a,b[s],d,e[s],f))return!1
return!0},
jA(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.E(a,r[s],c,q[s],e))return!1
return!0},
bc(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aP(a))if(s!==6)r=s===7&&A.bc(a.x)
return r},
aP(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.Q},
hk(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
eJ(a){return a>0?new Array(a):v.typeUniverse.sEA},
a1:function a1(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dc:function dc(){this.c=this.b=this.a=null},
dp:function dp(a){this.a=a},
da:function da(){},
c2:function c2(a){this.a=a},
iN(){var s,r,q
if(self.scheduleImmediate!=null)return A.jU()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.dv(new A.e8(s),1)).observe(r,{childList:true})
return new A.e7(s,r,q)}else if(self.setImmediate!=null)return A.jV()
return A.jW()},
iO(a){self.scheduleImmediate(A.dv(new A.e9(t.M.a(a)),0))},
iP(a){self.setImmediate(A.dv(new A.ea(t.M.a(a)),0))},
iQ(a){t.M.a(a)
A.j_(0,a)},
j_(a,b){var s=new A.eF()
s.bQ(a,b)
return s},
fu(a){return new A.d0(new A.z($.w,a.h("z<0>")),a.h("d0<0>"))},
fq(a,b){a.$2(0,null)
b.b=!0
return b.a},
jf(a,b){A.jg(a,b)},
fp(a,b){var s,r,q=b.$ti
q.h("1/?").a(a)
s=a==null?q.c.a(a):a
if(!b.b)b.a.b4(s)
else{r=b.a
if(q.h("ar<1>").b(s))r.b6(s)
else r.bc(s)}},
fo(a,b){var s=A.am(a),r=A.al(a),q=b.b,p=b.a
if(q)p.ae(new A.V(s,r))
else p.b5(new A.V(s,r))},
jg(a,b){var s,r,q=new A.eK(b),p=new A.eL(b)
if(a instanceof A.z)a.bl(q,p,t.z)
else{s=t.z
if(a instanceof A.z)a.bw(q,p,s)
else{r=new A.z($.w,t._)
r.a=8
r.c=a
r.bl(q,p,s)}}},
fv(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(r){e=r
d=c}}}}(a,1)
return $.w.bv(new A.eP(s),t.H,t.S,t.z)},
hf(a,b,c){return 0},
f5(a){var s
if(t.R.b(a)){s=a.gau()
if(s!=null)return s}return B.u},
f7(a,b){var s=new A.z($.w,b.h("z<0>"))
A.hH(new A.dS(a,s))
return s},
jr(a,b){if($.w===B.b)return null
return null},
ej(a,b,c){var s,r,q,p,o={},n=o.a=a
for(s=t._;r=n.a,(r&4)!==0;n=a){a=s.a(n.c)
o.a=a}if(n===b){s=A.iG()
b.b5(new A.V(new A.a3(!0,n,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=n.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=n
n.bk(p)
return}if(!c)if(b.c==null)n=(s&16)===0||q!==0
else n=!1
else n=!0
if(n){p=b.a2()
b.ad(o.a)
A.aH(b,p)
return}b.a^=2
A.b8(null,null,b.b,t.M.a(new A.ek(o,b)))},
aH(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=d.a=a
for(s=t.n,r=t.F;;){q={}
p=c.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(c.c)
A.eN(m.a,m.b)}return}q.a=b
l=b.a
for(c=b;l!=null;c=l,l=k){c.a=null
A.aH(d.a,c)
q.a=l
k=l.a}p=d.a
j=p.c
q.b=n
q.c=j
if(o){i=c.c
i=(i&1)!==0||(i&15)===8}else i=!0
if(i){h=c.b.b
if(n){p=p.b===h
p=!(p||p)}else p=!1
if(p){s.a(j)
A.eN(j.a,j.b)
return}g=$.w
if(g!==h)$.w=h
else g=null
c=c.c
if((c&15)===8)new A.eo(q,d,n).$0()
else if(o){if((c&1)!==0)new A.en(q,j).$0()}else if((c&2)!==0)new A.em(d,q).$0()
if(g!=null)$.w=g
c=q.c
if(c instanceof A.z){p=q.a.$ti
p=p.h("ar<2>").b(c)||!p.y[1].b(c)}else p=!1
if(p){f=q.a.b
if((c.a&24)!==0){e=r.a(f.c)
f.c=null
b=f.ag(e)
f.a=c.a&30|f.a&1
f.c=c.c
d.a=c
continue}else A.ej(c,f,!0)
return}}f=q.a.b
e=r.a(f.c)
f.c=null
b=f.ag(e)
c=q.b
p=q.c
if(!c){f.$ti.c.a(p)
f.a=8
f.c=p}else{s.a(p)
f.a=f.a&1|16
f.c=p}d.a=f
c=f}},
jH(a,b){var s
if(t.C.b(a))return b.bv(a,t.z,t.K,t.l)
s=t.w
if(s.b(a))return s.a(a)
throw A.k(A.fL(a,"onError",u.c))},
jF(){var s,r
for(s=$.b7;s!=null;s=$.b7){$.cb=null
r=s.b
$.b7=r
if(r==null)$.ca=null
s.a.$0()}},
jM(){$.ft=!0
try{A.jF()}finally{$.cb=null
$.ft=!1
if($.b7!=null)$.fI().$1(A.hB())}},
hz(a){var s=new A.d1(a),r=$.ca
if(r==null){$.b7=$.ca=s
if(!$.ft)$.fI().$1(A.hB())}else $.ca=r.b=s},
jJ(a){var s,r,q,p=$.b7
if(p==null){A.hz(a)
$.cb=$.ca
return}s=new A.d1(a)
r=$.cb
if(r==null){s.b=p
$.b7=$.cb=s}else{q=r.b
s.b=q
$.cb=r.b=s
if(q==null)$.ca=s}},
hH(a){var s=null,r=$.w
if(B.b===r){A.b8(s,s,B.b,a)
return}A.b8(s,s,r,t.M.a(r.bo(a)))},
kn(a,b){A.fx(a,"stream",t.K)
return new A.dk(b.h("dk<0>"))},
eN(a,b){A.jJ(new A.eO(a,b))},
hw(a,b,c,d,e){var s,r=$.w
if(r===c)return d.$0()
$.w=c
s=r
try{r=d.$0()
return r}finally{$.w=s}},
hx(a,b,c,d,e,f,g){var s,r=$.w
if(r===c)return d.$1(e)
$.w=c
s=r
try{r=d.$1(e)
return r}finally{$.w=s}},
jI(a,b,c,d,e,f,g,h,i){var s,r=$.w
if(r===c)return d.$2(e,f)
$.w=c
s=r
try{r=d.$2(e,f)
return r}finally{$.w=s}},
b8(a,b,c,d){t.M.a(d)
if(B.b!==c){d=c.bo(d)
d=d}A.hz(d)},
e8:function e8(a){this.a=a},
e7:function e7(a,b,c){this.a=a
this.b=b
this.c=c},
e9:function e9(a){this.a=a},
ea:function ea(a){this.a=a},
eF:function eF(){},
eG:function eG(a,b){this.a=a
this.b=b},
d0:function d0(a,b){this.a=a
this.b=!1
this.$ti=b},
eK:function eK(a){this.a=a},
eL:function eL(a){this.a=a},
eP:function eP(a){this.a=a},
aL:function aL(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
b4:function b4(a,b){this.a=a
this.$ti=b},
V:function V(a,b){this.a=a
this.b=b},
dS:function dS(a,b){this.a=a
this.b=b},
aG:function aG(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
z:function z(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
eg:function eg(a,b){this.a=a
this.b=b},
el:function el(a,b){this.a=a
this.b=b},
ek:function ek(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.b=b},
eh:function eh(a,b){this.a=a
this.b=b},
eo:function eo(a,b,c){this.a=a
this.b=b
this.c=c},
ep:function ep(a,b){this.a=a
this.b=b},
eq:function eq(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
em:function em(a,b){this.a=a
this.b=b},
d1:function d1(a){this.a=a
this.b=null},
bK:function bK(){},
e2:function e2(a,b){this.a=a
this.b=b},
e3:function e3(a,b){this.a=a
this.b=b},
dk:function dk(a){this.$ti=a},
c7:function c7(){},
dj:function dj(){},
eD:function eD(a,b){this.a=a
this.b=b},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
eO:function eO(a,b){this.a=a
this.b=b},
id(a,b){return new A.bR(a.h("@<0>").v(b).h("bR<1,2>"))},
h9(a,b){var s=a[b]
return s===a?null:s},
fj(a,b,c){if(c==null)a[b]=a
else a[b]=c},
fi(){var s=Object.create(null)
A.fj(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
l(a,b,c){return b.h("@<0>").v(c).h("fS<1,2>").a(A.jZ(a,new A.aB(b.h("@<0>").v(c).h("aB<1,2>"))))},
a0(a,b){return new A.aB(a.h("@<0>").v(b).h("aB<1,2>"))},
cq(a){return new A.aI(a.h("aI<0>"))},
fk(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
iu(a){return new A.a2(a.h("a2<0>"))},
iv(a){return new A.a2(a.h("a2<0>"))},
iw(a,b){return b.h("fT<0>").a(A.k_(a,new A.a2(b.h("a2<0>"))))},
fl(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
iS(a,b,c){var s=new A.aJ(a,b,c.h("aJ<0>"))
s.c=a.e
return s},
f9(a,b){var s=J.aR(a)
if(s.j())return s.gl()
return null},
fe(a){var s,r
if(A.fE(a))return"{...}"
s=new A.cT("")
try{r={}
B.a.t($.U,a)
s.a+="{"
r.a=!0
a.P(0,new A.dY(r,s))
s.a+="}"}finally{if(0>=$.U.length)return A.C($.U,-1)
$.U.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bR:function bR(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
er:function er(a){this.a=a},
bS:function bS(a,b){this.a=a
this.$ti=b},
bT:function bT(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aI:function aI(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
ah:function ah(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a2:function a2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
df:function df(a){this.a=a
this.c=this.b=null},
aJ:function aJ(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
t:function t(){},
aX:function aX(){},
dY:function dY(a,b){this.a=a
this.b=b},
aF:function aF(){},
c0:function c0(){},
i8(a,b){a=A.F(a,new Error())
if(a==null)a=A.b5(a)
a.stack=b.i(0)
throw a},
fd(a,b,c,d){var s,r=c?J.il(a,d):J.ik(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
cx(a,b){var s,r
if(Array.isArray(a))return A.a(a.slice(0),b.h("B<0>"))
s=A.a([],b.h("B<0>"))
for(r=J.aR(a);r.j();)B.a.t(s,r.gl())
return s},
iD(a){return new A.dT(a,A.ir(a,!1,!0,!1,!1,""))},
h1(a,b,c){var s=J.aR(b)
if(!s.j())return a
if(c.length===0){do a+=A.v(s.gl())
while(s.j())}else{a+=A.v(s.gl())
while(s.j())a=a+c+A.v(s.gl())}return a},
iG(){return A.al(new Error())},
dP(a){if(typeof a=="number"||A.fs(a)||a==null)return J.ao(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iB(a)},
i9(a,b){A.fx(a,"error",t.K)
A.fx(b,"stackTrace",t.l)
A.i8(a,b)},
cg(a){return new A.cf(a)},
ce(a,b){return new A.a3(!1,null,b,a)},
fL(a,b,c){return new A.a3(!0,a,b,c)},
ff(a,b,c,d,e){return new A.bD(b,c,!0,a,d,"Invalid value")},
iC(a,b,c){if(0>a||a>c)throw A.k(A.ff(a,0,c,"start",null))
if(a>b||b>c)throw A.k(A.ff(b,a,c,"end",null))
return b},
fX(a,b){return a},
f8(a,b,c,d){return new A.cr(b,!0,a,d,"Index out of range")},
bM(a){return new A.bL(a)},
h5(a){return new A.cY(a)},
iH(a){return new A.cP(a)},
a4(a){return new A.cl(a)},
ij(a,b,c){var s,r
if(A.fE(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.a([],t.s)
B.a.t($.U,a)
try{A.jE(a,s)}finally{if(0>=$.U.length)return A.C($.U,-1)
$.U.pop()}r=A.h1(b,t.bi.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
fa(a,b,c){var s,r
if(A.fE(a))return b+"..."+c
s=new A.cT(b)
B.a.t($.U,a)
try{r=s
r.a=A.h1(r.a,a,", ")}finally{if(0>=$.U.length)return A.C($.U,-1)
$.U.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
jE(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.j())return
s=A.v(l.gl())
B.a.t(b,s)
k+=s.length+2;++j}if(!l.j()){if(j<=5)return
if(0>=b.length)return A.C(b,-1)
r=b.pop()
if(0>=b.length)return A.C(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.j()){if(j<=4){B.a.t(b,A.v(p))
return}r=A.v(p)
if(0>=b.length)return A.C(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.j();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.C(b,-1)
k-=b.pop().length+2;--j}B.a.t(b,"...")
return}}q=A.v(p)
r=A.v(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.C(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.t(b,m)
B.a.t(b,q)
B.a.t(b,r)},
fV(a,b){var s=J.an(a)
b=J.an(b)
b=A.h2(A.fh(A.fh($.fK(),s),b))
return b},
iz(a){var s,r=$.fK()
for(s=0;s<2;++s)r=A.fh(r,J.an(a[s]))
return A.h2(r)},
ed:function ed(){},
y:function y(){},
cf:function cf(a){this.a=a},
af:function af(){},
a3:function a3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bD:function bD(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cr:function cr(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bL:function bL(a){this.a=a},
cY:function cY(a){this.a=a},
cP:function cP(a){this.a=a},
cl:function cl(a){this.a=a},
bJ:function bJ(){},
ef:function ef(a){this.a=a},
dR:function dR(a,b){this.a=a
this.b=b},
f:function f(){},
M:function M(a,b,c){this.a=a
this.b=b
this.$ti=c},
G:function G(){},
q:function q(){},
dl:function dl(){},
cT:function cT(a){this.a=a},
bh:function bh(a,b,c){var _=this
_.c=$
_.d=null
_.c$=a
_.a$=b
_.b$=c},
d2:function d2(){},
iE(a,b){var s=new A.cL(a,A.a([],t.O)),r=b==null?A.dZ(A.u(a.childNodes)):b,q=t.m
r=A.cx(r,q)
s.y$=r
r=A.f9(r,q)
s.e=r==null?null:A.I(r.previousSibling)
return s},
ia(a,b,c){var s=new A.cp(b,c)
s.bP(a,b,c)
return s},
dD(a,b,c){if(c==null){if(!A.c9(a.hasAttribute(b)))return
a.removeAttribute(b)}else{if(A.b6(a.getAttribute(b))===c)return
a.setAttribute(b,c)}},
a5:function a5(){},
cn:function cn(a){var _=this
_.d=$
_.e=null
_.y$=a
_.c=_.b=_.a=null},
dG:function dG(a){this.a=a},
dH:function dH(){},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(){var _=this
_.d=$
_.c=_.b=_.a=null},
dJ:function dJ(){},
a_:function a_(a,b){var _=this
_.d=a
_.e=!1
_.r=_.f=null
_.y$=b
_.c=_.b=_.a=null},
cL:function cL(a,b){var _=this
_.d=a
_.e=$
_.y$=b
_.c=_.b=_.a=null},
ad:function ad(){},
a9:function a9(){},
cp:function cp(a,b){this.a=a
this.b=b
this.c=null},
dQ:function dQ(a){this.a=a},
d4:function d4(){},
d5:function d5(){},
d6:function d6(){},
d7:function d7(){},
dh:function dh(){},
di:function di(){},
b(a,b,c){return new A.dw(c,b,a,null)},
a7(a,b){return new A.dA(b,a,null)},
fw(a,b,c,d){return new A.du(c,b,d,a,null)},
hq(a){var s=null
switch(a){case!0:s="true"
break
case!1:s="false"
break
case null:case void 0:break}return s},
N(a,b,c,d){return new A.dr(d,c,b,a,null)},
dt(a){return new A.ds(a,null)},
A(a,b){return new A.dz(b,a,null)},
e(a,b,c){return new A.dB(c,b,a,null)},
dw:function dw(a,b,c,d){var _=this
_.d=a
_.f=b
_.w=c
_.a=d},
dA:function dA(a,b,c){this.d=a
this.w=b
this.a=c},
du:function du(a,b,c,d,e){var _=this
_.w=a
_.y=b
_.z=c
_.Q=d
_.a=e},
cc:function cc(a,b,c,d){var _=this
_.Q=a
_.at=b
_.a=c
_.$ti=d},
dr:function dr(a,b,c,d,e){var _=this
_.c=a
_.y=b
_.Q=c
_.at=d
_.a=e},
ds:function ds(a,b){this.w=a
this.a=b},
dz:function dz(a,b,c){this.f=a
this.w=b
this.a=c},
dB:function dB(a,b,c,d){var _=this
_.d=a
_.f=b
_.w=c
_.a=d},
bE:function bE(a,b){this.c=a
this.a=b},
bY:function bY(a,b){this.b=a
this.a=b},
dg:function dg(a,b,c,d,e,f){var _=this
_.d$=a
_.e$=b
_.f$=c
_.c=_.b=_.a=null
_.d=d
_.e=null
_.f=e
_.w=_.r=null
_.x=f
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
d8:function d8(a){var _=this
_.d=a
_.c=_.b=_.a=null},
eb:function eb(){},
d3:function d3(a){this.a=a},
dq:function dq(){},
e6:function e6(){},
fU(a){if(a==1/0||a==-1/0)return B.d.i(a).toLowerCase()
return B.d.cG(a)===a?B.d.i(B.d.cF(a)):B.d.i(a)},
c3:function c3(){},
ec:function ec(a,b){this.a=a
this.b=b},
eC:function eC(a,b){this.a=a
this.b=b},
jj(a,b){var s=t.N
return a.cr(0,new A.eM(b),s,s)},
cU:function cU(){},
cV:function cV(){},
dm:function dm(){},
eM:function eM(a){this.a=a},
dn:function dn(){},
cd:function cd(){},
d_:function d_(){},
bI:function bI(a,b){this.a=a
this.b=b},
cN:function cN(){},
e0:function e0(a,b){this.a=a
this.b=b},
iZ(a){var s=A.cq(t.h),r=($.K+1)%16777215
$.K=r
return new A.c_(null,!1,!1,s,r,a,B.c)},
dF(a,b){if(A.ak(a)!==A.ak(b)||!J.ax(a.a,b.a))return!1
if(a instanceof A.J&&a.b!==t.J.a(b).b)return!1
return!0},
i7(a,b){var s,r=t.h
r.a(a)
r.a(b)
r=a.e
r.toString
s=b.e
s.toString
if(r<s)return-1
else if(s<r)return 1
else{r=b.at
if(r&&!a.at)return-1
else if(a.at&&!r)return 1}return 0},
iR(a){a.X()
a.M(A.eT())},
ch:function ch(a,b){var _=this
_.a=a
_.c=_.b=!1
_.d=b
_.e=null},
dE:function dE(a,b){this.a=a
this.b=b},
bf:function bf(){},
J:function J(a,b,c,d,e,f,g,h){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.a=h},
cm:function cm(a,b,c,d,e,f,g){var _=this
_.ry=null
_.d$=a
_.e$=b
_.f$=c
_.cy=null
_.db=d
_.c=_.b=_.a=null
_.d=e
_.e=null
_.f=f
_.w=_.r=null
_.x=g
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
c:function c(a,b){this.b=a
this.a=b},
cX:function cX(a,b,c,d,e,f){var _=this
_.d$=a
_.e$=b
_.f$=c
_.c=_.b=_.a=null
_.d=d
_.e=null
_.f=e
_.w=_.r=null
_.x=f
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
bm:function bm(a,b){this.b=a
this.a=b},
db:function db(a,b,c,d,e,f,g){var _=this
_.d$=a
_.e$=b
_.f$=c
_.cy=null
_.db=d
_.c=_.b=_.a=null
_.d=e
_.e=null
_.f=f
_.w=_.r=null
_.x=g
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
ck:function ck(){},
bZ:function bZ(a,b,c){this.b=a
this.c=b
this.a=c},
c_:function c_(a,b,c,d,e,f,g){var _=this
_.d$=a
_.e$=b
_.f$=c
_.cy=null
_.db=d
_.c=_.b=_.a=null
_.d=e
_.e=null
_.f=f
_.w=_.r=null
_.x=g
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
x:function x(){},
b3:function b3(a,b){this.a=a
this.b=b},
h:function h(){},
dL:function dL(a){this.a=a},
dM:function dM(){},
dN:function dN(a){this.a=a},
dO:function dO(a,b){this.a=a
this.b=b},
dK:function dK(){},
aq:function aq(a,b){this.a=null
this.b=a
this.c=b},
dd:function dd(a){this.a=a},
es:function es(a){this.a=a},
aT:function aT(){},
cy:function cy(){},
bN:function bN(a,b){this.a=a
this.$ti=b},
bt:function bt(){},
bx:function bx(){},
aY:function aY(){},
aW:function aW(){},
X:function X(){},
b0:function b0(){},
ae:function ae(){},
cQ:function cQ(a,b,c,d){var _=this
_.ry=a
_.to=null
_.x1=!1
_.c=_.b=_.a=_.cy=null
_.d=b
_.e=null
_.f=c
_.w=_.r=null
_.x=d
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
P:function P(){},
cR:function cR(a,b,c){var _=this
_.c=_.b=_.a=_.cy=_.ry=null
_.d=a
_.e=null
_.f=b
_.w=_.r=null
_.x=c
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
ka(){var s=new A.bh(null,B.l,A.a([],t.u))
s.c="body"
s.bE(B.z)},
aU:function aU(a){this.a=a},
de:function de(){var _=this
_.d=!0
_.e=!1
_.f=""
_.c=null},
eB:function eB(){},
ez:function ez(a,b){this.a=a
this.b=b},
eA:function eA(){},
ew:function ew(a){this.a=a},
ex:function ex(a){this.a=a},
ey:function ey(){},
eu:function eu(a){this.a=a},
ev:function ev(a){this.a=a},
h8(a,b,c,d,e){var s,r=A.jS(new A.ee(c),t.m),q=null
if(r==null)r=q
else{if(typeof r=="function")A.fG(A.ce("Attempting to rewrap a JS function.",null))
s=function(f,g){return function(h){return f(g,h,arguments.length)}}(A.jh,r)
s[$.fH()]=r
r=s}if(r!=null)a.addEventListener(b,r,!1)
return new A.bQ(a,b,r,!1,e.h("bQ<0>"))},
jS(a,b){var s=$.w
if(s===B.b)return a
return s.cf(a,b)},
f6:function f6(a,b){this.a=a
this.$ti=b},
bP:function bP(){},
d9:function d9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bQ:function bQ(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ee:function ee(a){this.a=a},
kc(a){if(typeof dartPrint=="function"){dartPrint(a)
return}if(typeof console=="object"&&typeof console.log!="undefined"){console.log(a)
return}if(typeof print=="function"){print(a)
return}throw"Unable to print message: "+String(a)},
ke(a){throw A.F(new A.aV("Field '"+a+"' has been assigned during initialization."),new Error())},
bd(){throw A.F(A.it(""),new Error())},
f2(){throw A.F(A.is(""),new Error())},
jh(a,b,c){t.Z.a(a)
if(A.a6(c)>=1)return a.$1(b)
return a.$0()},
eV(a,b,c){return c.a(a[b])},
dZ(a){return new A.b4(A.iy(a),t.an)},
iy(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$dZ(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=0
case 2:if(!(o<A.a6(s.length))){r=4
break}n=A.I(s.item(o))
n.toString
r=5
return b.b=n,1
case 5:case 3:++o
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
dx(a,b,c,d){return A.a0(t.N,t.v)}},B={}
var w=[A,J,B]
var $={}
A.fb.prototype={}
J.cs.prototype={
G(a,b){return a===b},
gA(a){return A.cJ(a)},
i(a){return"Instance of '"+A.cK(a)+"'"},
gu(a){return A.Z(A.fr(this))}}
J.cu.prototype={
i(a){return String(a)},
gA(a){return a?519018:218159},
gu(a){return A.Z(t.y)},
$ir:1,
$iaN:1}
J.bo.prototype={
G(a,b){return null==b},
i(a){return"null"},
gA(a){return 0},
$ir:1,
$iG:1}
J.br.prototype={$in:1}
J.at.prototype={
gA(a){return 0},
gu(a){return B.L},
i(a){return String(a)}}
J.cI.prototype={}
J.b1.prototype={}
J.as.prototype={
i(a){var s=a[$.hJ()]
if(s==null)s=a[$.fH()]
if(s==null)return this.bK(a)
return"JavaScript function for "+J.ao(s)},
$iaz:1}
J.bq.prototype={
gA(a){return 0},
i(a){return String(a)}}
J.bs.prototype={
gA(a){return 0},
i(a){return String(a)}}
J.B.prototype={
br(a,b){return new A.ay(a,A.ai(a).h("@<1>").v(b).h("ay<1,2>"))},
t(a,b){A.ai(a).c.a(b)
a.$flags&1&&A.aQ(a,29)
a.push(b)},
C(a,b){var s
a.$flags&1&&A.aQ(a,"remove",1)
for(s=0;s<a.length;++s)if(J.ax(a[s],b)){a.splice(s,1)
return!0}return!1},
B(a,b){var s
A.ai(a).h("f<1>").a(b)
a.$flags&1&&A.aQ(a,"addAll",2)
if(Array.isArray(b)){this.bR(a,b)
return}for(s=J.aR(b);s.j();)a.push(s.gl())},
bR(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.a4(a))
for(r=0;r<s;++r)a.push(b[r])},
U(a){a.$flags&1&&A.aQ(a,"clear","clear")
a.length=0},
I(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
ar(a,b){var s,r,q,p,o,n=A.ai(a)
n.h("d(1,1)?").a(b)
a.$flags&2&&A.aQ(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.js()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.by()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.dv(b,2))
if(p>0)this.c1(a,p)},
c1(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
i(a){return A.fa(a,"[","]")},
gp(a){return new J.be(a,a.length,A.ai(a).h("be<1>"))},
gA(a){return A.cJ(a)},
gm(a){return a.length},
n(a,b){if(!(b>=0&&b<a.length))throw A.k(A.eQ(a,b))
return a[b]},
q(a,b,c){A.ai(a).c.a(c)
a.$flags&2&&A.aQ(a)
if(!(b>=0&&b<a.length))throw A.k(A.eQ(a,b))
a[b]=c},
gu(a){return A.Z(A.ai(a))},
$ij:1,
$if:1,
$ip:1}
J.ct.prototype={
cM(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cK(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dU.prototype={}
J.be.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.f1(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iD:1}
J.bp.prototype={
bs(a,b){var s
A.hn(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaV(b)
if(this.gaV(a)===s)return 0
if(this.gaV(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaV(a){return a===0?1/a<0:a<0},
cF(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.k(A.bM(""+a+".round()"))},
cG(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gA(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
c6(a,b){var s
if(a>0)s=this.c5(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
c5(a,b){return b>31?0:a>>>b},
gu(a){return A.Z(t.o)},
$ia8:1,
$io:1,
$iQ:1}
J.bn.prototype={
gu(a){return A.Z(t.S)},
$ir:1,
$id:1}
J.cv.prototype={
gu(a){return A.Z(t.W)},
$ir:1}
J.aA.prototype={
bD(a,b,c){return a.substring(b,A.iC(b,c,a.length))},
cL(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.C(p,0)
if(p.charCodeAt(0)===133){s=J.ip(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.C(p,r)
q=p.charCodeAt(r)===133?J.iq(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
bs(a,b){var s
A.H(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
i(a){return a},
gA(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gu(a){return A.Z(t.N)},
gm(a){return a.length},
$ir:1,
$ia8:1,
$im:1}
A.b2.prototype={
gp(a){return new A.bg(J.aR(this.gah()),A.i(this).h("bg<1,2>"))},
gm(a){return J.dC(this.gah())},
I(a,b){return A.i(this).y[1].a(J.i_(this.gah(),b))},
i(a){return J.ao(this.gah())}}
A.bg.prototype={
j(){return this.a.j()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iD:1}
A.bO.prototype={
n(a,b){return this.$ti.y[1].a(J.hX(this.a,b))},
q(a,b,c){var s=this.$ti
J.hY(this.a,b,s.c.a(s.y[1].a(c)))},
$ij:1,
$ip:1}
A.ay.prototype={
br(a,b){return new A.ay(this.a,this.$ti.h("@<1>").v(b).h("ay<1,2>"))},
gah(){return this.a}}
A.aV.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.e1.prototype={}
A.j.prototype={}
A.ab.prototype={
gp(a){var s=this
return new A.ac(s,s.gm(s),A.i(s).h("ac<ab.E>"))}}
A.ac.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=J.eU(q),o=p.gm(q)
if(r.b!==o)throw A.k(A.a4(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.I(q,s);++r.c
return!0},
$iD:1}
A.aE.prototype={
gp(a){var s=this.a
return new A.bw(s.gp(s),this.b,A.i(this).h("bw<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
I(a,b){var s=this.a
return this.b.$1(s.I(s,b))}}
A.bk.prototype={$ij:1}
A.bw.prototype={
j(){var s=this,r=s.b
if(r.j()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iD:1}
A.L.prototype={}
A.bG.prototype={
gm(a){return J.dC(this.a)},
I(a,b){var s=this.a,r=J.eU(s)
return r.I(s,r.gm(s)-1-b)}}
A.c8.prototype={}
A.bi.prototype={
i(a){return A.fe(this)},
$iW:1}
A.bj.prototype={
gm(a){return this.b.length},
gbY(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
V(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
n(a,b){if(!this.V(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbY()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])}}
A.bH.prototype={}
A.e4.prototype={
J(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bC.prototype={
i(a){return"Null check operator used on a null value"}}
A.cw.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cZ.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.e_.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bl.prototype={}
A.c1.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iau:1}
A.ap.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.hI(r==null?"unknown":r)+"'"},
gu(a){var s=A.fz(this)
return A.Z(s==null?A.bb(this):s)},
$iaz:1,
gcQ(){return this},
$C:"$1",
$R:1,
$D:null}
A.ci.prototype={$C:"$0",$R:0}
A.cj.prototype={$C:"$2",$R:2}
A.cW.prototype={}
A.cS.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.hI(s)+"'"}}
A.aS.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aS))return!1
return this.$_target===b.$_target&&this.a===b.a},
gA(a){return(A.hE(this.a)^A.cJ(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cK(this.a)+"'")}}
A.cM.prototype={
i(a){return"RuntimeError: "+this.a}}
A.aB.prototype={
gm(a){return this.a},
gal(){return new A.aa(this,A.i(this).h("aa<1>"))},
V(a){var s=this.cm(a)
return s},
cm(a){var s=this.d
if(s==null)return!1
return this.aT(s[this.aS(a)],a)>=0},
B(a,b){A.i(this).h("W<1,2>").a(b).P(0,new A.dV(this))},
n(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cn(b)},
cn(a){var s,r,q=this.d
if(q==null)return null
s=q[this.aS(a)]
r=this.aT(s,a)
if(r<0)return null
return s[r].b},
q(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.b3(s==null?q.b=q.aI():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.b3(r==null?q.c=q.aI():r,b,c)}else q.co(b,c)},
co(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aI()
r=o.aS(a)
q=s[r]
if(q==null)s[r]=[o.aJ(a,b)]
else{p=o.aT(q,a)
if(p>=0)q[p].b=b
else q.push(o.aJ(a,b))}},
C(a,b){var s=this.c0(this.b,b)
return s},
P(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.a4(q))
s=s.c}},
b3(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aJ(b,c)
else s.b=c},
c0(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.c9(s)
delete a[b]
return s.b},
bi(){this.r=this.r+1&1073741823},
aJ(a,b){var s=this,r=A.i(s),q=new A.dW(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bi()
return q},
c9(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bi()},
aS(a){return J.an(a)&1073741823},
aT(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ax(a[r].a,b))return r
return-1},
i(a){return A.fe(this)},
aI(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ifS:1}
A.dV.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.q(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dW.prototype={}
A.aa.prototype={
gm(a){return this.a.a},
gp(a){var s=this.a
return new A.bv(s,s.r,s.e,this.$ti.h("bv<1>"))}}
A.bv.prototype={
gl(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.a4(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iD:1}
A.dX.prototype={
gm(a){return this.a.a},
gp(a){var s=this.a
return new A.aD(s,s.r,s.e,this.$ti.h("aD<1>"))}}
A.aD.prototype={
gl(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.a4(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iD:1}
A.aC.prototype={
gm(a){return this.a.a},
gp(a){var s=this.a
return new A.bu(s,s.r,s.e,this.$ti.h("bu<1,2>"))}}
A.bu.prototype={
gl(){var s=this.d
s.toString
return s},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.a4(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.M(s.a,s.b,r.$ti.h("M<1,2>"))
r.c=s.c
return!0}},
$iD:1}
A.eW.prototype={
$1(a){return this.a(a)},
$S:7}
A.eX.prototype={
$2(a,b){return this.a(a,b)},
$S:8}
A.eY.prototype={
$1(a){return this.a(A.H(a))},
$S:9}
A.dT.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags}}
A.aZ.prototype={
gu(a){return B.E},
$ir:1}
A.bA.prototype={}
A.cz.prototype={
gu(a){return B.F},
$ir:1}
A.b_.prototype={
gm(a){return a.length},
$iS:1}
A.by.prototype={
n(a,b){A.aj(b,a,a.length)
return a[b]},
q(a,b,c){A.hm(c)
a.$flags&2&&A.aQ(a)
A.aj(b,a,a.length)
a[b]=c},
$ij:1,
$if:1,
$ip:1}
A.bz.prototype={
q(a,b,c){A.a6(c)
a.$flags&2&&A.aQ(a)
A.aj(b,a,a.length)
a[b]=c},
$ij:1,
$if:1,
$ip:1}
A.cA.prototype={
gu(a){return B.G},
$ir:1}
A.cB.prototype={
gu(a){return B.H},
$ir:1}
A.cC.prototype={
gu(a){return B.I},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.cD.prototype={
gu(a){return B.J},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.cE.prototype={
gu(a){return B.K},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.cF.prototype={
gu(a){return B.O},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.cG.prototype={
gu(a){return B.P},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.bB.prototype={
gu(a){return B.Q},
gm(a){return a.length},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.cH.prototype={
gu(a){return B.R},
gm(a){return a.length},
n(a,b){A.aj(b,a,a.length)
return a[b]},
$ir:1}
A.bU.prototype={}
A.bV.prototype={}
A.bW.prototype={}
A.bX.prototype={}
A.a1.prototype={
h(a){return A.eI(v.typeUniverse,this,a)},
v(a){return A.j7(v.typeUniverse,this,a)}}
A.dc.prototype={}
A.dp.prototype={
i(a){return A.T(this.a,null)},
$ih3:1}
A.da.prototype={
i(a){return this.a}}
A.c2.prototype={$iaf:1}
A.e8.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:5}
A.e7.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:10}
A.e9.prototype={
$0(){this.a.$0()},
$S:1}
A.ea.prototype={
$0(){this.a.$0()},
$S:1}
A.eF.prototype={
bQ(a,b){if(self.setTimeout!=null)self.setTimeout(A.dv(new A.eG(this,b),0),a)
else throw A.k(A.bM("`setTimeout()` not found."))}}
A.eG.prototype={
$0(){this.b.$0()},
$S:0}
A.d0.prototype={}
A.eK.prototype={
$1(a){return this.a.$2(0,a)},
$S:11}
A.eL.prototype={
$2(a,b){this.a.$2(1,new A.bl(a,t.l.a(b)))},
$S:12}
A.eP.prototype={
$2(a,b){this.a(A.a6(a),b)},
$S:13}
A.aL.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
c2(a,b){var s,r,q
a=A.a6(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
j(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.j()){o.b=s.gl()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.c2(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.hf
return!1}if(0>=p.length)return A.C(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.hf
throw n
return!1}if(0>=p.length)return A.C(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.iH("sync*"))}return!1},
cR(a){var s,r,q=this
if(a instanceof A.b4){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.t(r,q.a)
q.a=s
return 2}else{q.d=J.aR(a)
return 2}},
$iD:1}
A.b4.prototype={
gp(a){return new A.aL(this.a(),this.$ti.h("aL<1>"))}}
A.V.prototype={
i(a){return A.v(this.a)},
$iy:1,
gau(){return this.b}}
A.dS.prototype={
$0(){var s,r,q,p,o,n,m=null
try{m=this.a.$0()}catch(q){s=A.am(q)
r=A.al(q)
p=s
o=r
n=A.jr(p,o)
p=new A.V(p,o)
this.b.ae(p)
return}this.b.bb(m)},
$S:0}
A.aG.prototype={
ct(a){if((this.c&15)!==6)return!0
return this.b.b.aY(t.bG.a(this.d),a.a,t.y,t.K)},
cl(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.C.b(q))p=l.cI(q,m,a.b,o,n,t.l)
else p=l.aY(t.w.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.b7.b(A.am(s))){if((r.c&1)!==0)throw A.k(A.ce("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.ce("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.z.prototype={
bw(a,b,c){var s,r,q=this.$ti
q.v(c).h("1/(2)").a(a)
s=$.w
if(s===B.b){if(!t.C.b(b)&&!t.w.b(b))throw A.k(A.fL(b,"onError",u.c))}else{c.h("@<0/>").v(q.c).h("1(2)").a(a)
b=A.jH(b,s)}r=new A.z(s,c.h("z<0>"))
this.aB(new A.aG(r,3,a,b,q.h("@<1>").v(c).h("aG<1,2>")))
return r},
bl(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.z($.w,c.h("z<0>"))
this.aB(new A.aG(s,19,a,b,r.h("@<1>").v(c).h("aG<1,2>")))
return s},
c4(a){this.a=this.a&1|16
this.c=a},
ad(a){this.a=a.a&30|this.a&1
this.c=a.c},
aB(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aB(a)
return}r.ad(s)}A.b8(null,null,r.b,t.M.a(new A.eg(r,a)))}},
bk(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bk(a)
return}m.ad(n)}l.a=m.ag(a)
A.b8(null,null,m.b,t.M.a(new A.el(l,m)))}},
a2(){var s=t.F.a(this.c)
this.c=null
return this.ag(s)},
ag(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bb(a){var s,r=this,q=r.$ti
q.h("1/").a(a)
if(q.h("ar<1>").b(a))A.ej(a,r,!0)
else{s=r.a2()
q.c.a(a)
r.a=8
r.c=a
A.aH(r,s)}},
bc(a){var s,r=this
r.$ti.c.a(a)
s=r.a2()
r.a=8
r.c=a
A.aH(r,s)},
bT(a){var s,r,q=this
if((a.a&16)!==0){s=q.b===a.b
s=!(s||s)}else s=!1
if(s)return
r=q.a2()
q.ad(a)
A.aH(q,r)},
ae(a){var s=this.a2()
this.c4(a)
A.aH(this,s)},
b4(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("ar<1>").b(a)){this.b6(a)
return}this.bS(a)},
bS(a){var s=this
s.$ti.c.a(a)
s.a^=2
A.b8(null,null,s.b,t.M.a(new A.ei(s,a)))},
b6(a){A.ej(this.$ti.h("ar<1>").a(a),this,!1)
return},
b5(a){this.a^=2
A.b8(null,null,this.b,t.M.a(new A.eh(this,a)))},
$iar:1}
A.eg.prototype={
$0(){A.aH(this.a,this.b)},
$S:0}
A.el.prototype={
$0(){A.aH(this.b,this.a.a)},
$S:0}
A.ek.prototype={
$0(){A.ej(this.a.a,this.b,!0)},
$S:0}
A.ei.prototype={
$0(){this.a.bc(this.b)},
$S:0}
A.eh.prototype={
$0(){this.a.ae(this.b)},
$S:0}
A.eo.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
j=q.b.b.cH(t.e.a(q.d),t.z)}catch(p){s=A.am(p)
r=A.al(p)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
o=r
if(o==null)o=A.f5(q)
n=k.a
n.c=new A.V(q,o)
q=n}q.b=!0
return}if(j instanceof A.z&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.z){m=k.b.a
l=new A.z(m.b,m.$ti)
j.bw(new A.ep(l,m),new A.eq(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.ep.prototype={
$1(a){this.a.bT(this.b)},
$S:5}
A.eq.prototype={
$2(a,b){A.b5(a)
t.l.a(b)
this.a.ae(new A.V(a,b))},
$S:14}
A.en.prototype={
$0(){var s,r,q,p,o,n,m,l
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
q.c=p.b.b.aY(o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(l){s=A.am(l)
r=A.al(l)
q=s
p=r
if(p==null)p=A.f5(q)
o=this.a
o.c=new A.V(q,p)
o.b=!0}},
$S:0}
A.em.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.ct(s)&&p.a.e!=null){p.c=p.a.cl(s)
p.b=!1}}catch(o){r=A.am(o)
q=A.al(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.f5(p)
m=l.b
m.c=new A.V(p,n)
p=m}p.b=!0}},
$S:0}
A.d1.prototype={}
A.bK.prototype={
gm(a){var s,r,q=this,p={},o=new A.z($.w,t.aQ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.e2(p,q))
t.bp.a(new A.e3(p,o))
A.h8(q.a,q.b,r,!1,s.c)
return o}}
A.e2.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.e3.prototype={
$0(){this.b.bb(this.a.a)},
$S:0}
A.dk.prototype={}
A.c7.prototype={$ih6:1}
A.dj.prototype={
cJ(a){var s,r,q
t.M.a(a)
try{if(B.b===$.w){a.$0()
return}A.hw(null,null,this,a,t.H)}catch(q){s=A.am(q)
r=A.al(q)
A.eN(A.b5(s),t.l.a(r))}},
cK(a,b,c){var s,r,q
c.h("~(0)").a(a)
c.a(b)
try{if(B.b===$.w){a.$1(b)
return}A.hx(null,null,this,a,b,t.H,c)}catch(q){s=A.am(q)
r=A.al(q)
A.eN(A.b5(s),t.l.a(r))}},
bo(a){return new A.eD(this,t.M.a(a))},
cf(a,b){return new A.eE(this,b.h("~(0)").a(a),b)},
cH(a,b){b.h("0()").a(a)
if($.w===B.b)return a.$0()
return A.hw(null,null,this,a,b)},
aY(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(a)
d.a(b)
if($.w===B.b)return a.$1(b)
return A.hx(null,null,this,a,b,c,d)},
cI(a,b,c,d,e,f){d.h("@<0>").v(e).v(f).h("1(2,3)").a(a)
e.a(b)
f.a(c)
if($.w===B.b)return a.$2(b,c)
return A.jI(null,null,this,a,b,c,d,e,f)},
bv(a,b,c,d){return b.h("@<0>").v(c).v(d).h("1(2,3)").a(a)}}
A.eD.prototype={
$0(){return this.a.cJ(this.b)},
$S:0}
A.eE.prototype={
$1(a){var s=this.c
return this.a.cK(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.eO.prototype={
$0(){A.i9(this.a,this.b)},
$S:0}
A.bR.prototype={
gm(a){return this.a},
gal(){return new A.bS(this,A.i(this).h("bS<1>"))},
V(a){var s=this.bU(a)
return s},
bU(a){var s=this.d
if(s==null)return!1
return this.F(this.bh(s,a),a)>=0},
B(a,b){A.i(this).h("W<1,2>").a(b).P(0,new A.er(this))},
n(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.h9(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.h9(q,b)
return r}else return this.bW(b)},
bW(a){var s,r,q=this.d
if(q==null)return null
s=this.bh(q,a)
r=this.F(s,a)
return r<0?null:s[r+1]},
q(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
q.b7(s==null?q.b=A.fi():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
q.b7(r==null?q.c=A.fi():r,b,c)}else q.c3(b,c)},
c3(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=A.fi()
r=o.H(a)
q=s[r]
if(q==null){A.fj(s,r,[a,b]);++o.a
o.e=null}else{p=o.F(q,a)
if(p>=0)q[p+1]=b
else{q.push(a,b);++o.a
o.e=null}}},
C(a,b){var s=this.aK(b)
return s},
aK(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.H(a)
r=n[s]
q=o.F(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
P(a,b){var s,r,q,p,o,n,m=this,l=A.i(m)
l.h("~(1,2)").a(b)
s=m.be()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.n(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.k(A.a4(m))}},
be(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.fd(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;j+=2){h[r]=l[j];++r}}}return i.e=h},
b7(a,b,c){var s=A.i(this)
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.fj(a,b,c)},
H(a){return J.an(a)&1073741823},
bh(a,b){return a[this.H(b)]},
F(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2)if(J.ax(a[r],b))return r
return-1}}
A.er.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.q(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.bS.prototype={
gm(a){return this.a.a},
gp(a){var s=this.a
return new A.bT(s,s.be(),this.$ti.h("bT<1>"))}}
A.bT.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.k(A.a4(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iD:1}
A.aI.prototype={
bj(){return new A.aI(A.i(this).h("aI<1>"))},
gp(a){return new A.ah(this,this.aD(),A.i(this).h("ah<1>"))},
gm(a){return this.a},
aj(a,b){var s=this.aE(b)
return s},
aE(a){var s=this.d
if(s==null)return!1
return this.F(s[this.H(a)],a)>=0},
t(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.a0(s==null?q.b=A.fk():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.a0(r==null?q.c=A.fk():r,b)}else return q.aA(b)},
aA(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.fk()
r=p.H(a)
q=s[r]
if(q==null)s[r]=[a]
else{if(p.F(q,a)>=0)return!1
q.push(a)}++p.a
p.e=null
return!0},
U(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=null
s.a=0}},
aD(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.fd(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;++j){h[r]=l[j];++r}}}return i.e=h},
a0(a,b){A.i(this).c.a(b)
if(a[b]!=null)return!1
a[b]=0;++this.a
this.e=null
return!0},
H(a){return J.an(a)&1073741823},
F(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ax(a[r],b))return r
return-1}}
A.ah.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.k(A.a4(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iD:1}
A.a2.prototype={
bj(){return new A.a2(A.i(this).h("a2<1>"))},
gp(a){var s=this,r=new A.aJ(s,s.r,A.i(s).h("aJ<1>"))
r.c=s.e
return r},
gm(a){return this.a},
aj(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.L.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.L.a(r[b])!=null}else return this.aE(b)},
aE(a){var s=this.d
if(s==null)return!1
return this.F(s[this.H(a)],a)>=0},
t(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.a0(s==null?q.b=A.fl():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.a0(r==null?q.c=A.fl():r,b)}else return q.aA(b)},
aA(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.fl()
r=p.H(a)
q=s[r]
if(q==null)s[r]=[p.aC(a)]
else{if(p.F(q,a)>=0)return!1
q.push(p.aC(a))}return!0},
C(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.b9(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.b9(s.c,b)
else return s.aK(b)},
aK(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.H(a)
r=n[s]
q=o.F(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.ba(p)
return!0},
a0(a,b){A.i(this).c.a(b)
if(t.L.a(a[b])!=null)return!1
a[b]=this.aC(b)
return!0},
b9(a,b){var s
if(a==null)return!1
s=t.L.a(a[b])
if(s==null)return!1
this.ba(s)
delete a[b]
return!0},
b8(){this.r=this.r+1&1073741823},
aC(a){var s,r=this,q=new A.df(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.b8()
return q},
ba(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.b8()},
H(a){return J.an(a)&1073741823},
F(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ax(a[r].a,b))return r
return-1},
$ifT:1}
A.df.prototype={}
A.aJ.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.a4(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iD:1}
A.t.prototype={
gp(a){return new A.ac(a,this.gm(a),A.bb(a).h("ac<t.E>"))},
I(a,b){return this.n(a,b)},
i(a){return A.fa(a,"[","]")}}
A.aX.prototype={
P(a,b){var s,r,q,p=A.i(this)
p.h("~(1,2)").a(b)
for(s=this.gal(),s=s.gp(s),p=p.y[1];s.j();){r=s.gl()
q=this.n(0,r)
b.$2(r,q==null?p.a(q):q)}},
cr(a,b,c,d){var s,r,q,p,o,n=A.i(this)
n.v(c).v(d).h("M<1,2>(3,4)").a(b)
s=A.a0(c,d)
for(r=this.gal(),r=r.gp(r),n=n.y[1];r.j();){q=r.gl()
p=this.n(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.q(0,o.a,o.b)}return s},
gm(a){var s=this.gal()
return s.gm(s)},
i(a){return A.fe(this)},
$iW:1}
A.dY.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.v(a)
r.a=(r.a+=s)+": "
s=A.v(b)
r.a+=s},
$S:15}
A.aF.prototype={
B(a,b){var s
A.i(this).h("f<1>").a(b)
for(s=b.gp(b);s.j();)this.t(0,s.gl())},
i(a){return A.fa(this,"{","}")},
I(a,b){var s,r
A.fX(b,"index")
s=this.gp(this)
for(r=b;s.j();){if(r===0)return s.gl();--r}throw A.k(A.f8(b,b-r,this,"index"))},
$ij:1,
$if:1,
$icO:1}
A.c0.prototype={
cj(a){var s,r,q=this.bj()
for(s=this.gp(this);s.j();){r=s.gl()
if(!a.aj(0,r))q.t(0,r)}return q}}
A.ed.prototype={
i(a){return this.bf()}}
A.y.prototype={
gau(){return A.iA(this)}}
A.cf.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.dP(s)
return"Assertion failed"}}
A.af.prototype={}
A.a3.prototype={
gaH(){return"Invalid argument"+(!this.a?"(s)":"")},
gaG(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gaH()+q+o
if(!s.a)return n
return n+s.gaG()+": "+A.dP(s.gaU())},
gaU(){return this.b}}
A.bD.prototype={
gaU(){return A.ho(this.b)},
gaH(){return"RangeError"},
gaG(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.v(q):""
else if(q==null)s=": Not greater than or equal to "+A.v(r)
else if(q>r)s=": Not in inclusive range "+A.v(r)+".."+A.v(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.v(r)
return s}}
A.cr.prototype={
gaU(){return A.a6(this.b)},
gaH(){return"RangeError"},
gaG(){if(A.a6(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.bL.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.cY.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.cP.prototype={
i(a){return"Bad state: "+this.a}}
A.cl.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dP(s)+"."}}
A.bJ.prototype={
i(a){return"Stack Overflow"},
gau(){return null},
$iy:1}
A.ef.prototype={
i(a){return"Exception: "+this.a}}
A.dR.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(q.length>78)q=B.j.bD(q,0,75)+"..."
return r+"\n"+q}}
A.f.prototype={
cp(a,b){var s,r,q=this.gp(this)
if(!q.j())return""
s=J.ao(q.gl())
if(!q.j())return s
if(b.length===0){r=s
do r+=J.ao(q.gl())
while(q.j())}else{r=s
do r=r+b+J.ao(q.gl())
while(q.j())}return r.charCodeAt(0)==0?r:r},
gm(a){var s,r=this.gp(this)
for(s=0;r.j();)++s
return s},
I(a,b){var s,r
A.fX(b,"index")
s=this.gp(this)
for(r=b;s.j();){if(r===0)return s.gl();--r}throw A.k(A.f8(b,b-r,this,"index"))},
i(a){return A.ij(this,"(",")")}}
A.M.prototype={
i(a){return"MapEntry("+A.v(this.a)+": "+A.v(this.b)+")"}}
A.G.prototype={
gA(a){return A.q.prototype.gA.call(this,0)},
i(a){return"null"}}
A.q.prototype={$iq:1,
G(a,b){return this===b},
gA(a){return A.cJ(this)},
i(a){return"Instance of '"+A.cK(this)+"'"},
gu(a){return A.ak(this)},
toString(){return this.i(this)}}
A.dl.prototype={
i(a){return""},
$iau:1}
A.cT.prototype={
gm(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.bh.prototype={
ci(){var s=A.u(v.G.document),r=this.c
r===$&&A.bd()
r=A.I(s.querySelector(r))
r.toString
r=A.iE(r,null)
return r},
aQ(){this.c$.d$.a6()
this.bN()},
cE(a,b,c){t.l.a(c)
A.u(v.G.console).error("Error while building "+A.ak(a.gk()).i(0)+":\n"+A.v(b)+"\n\n"+c.i(0))}}
A.d2.prototype={}
A.a5.prototype={
scw(a){this.a=t.a.a(a)},
scv(a){this.c=t.a.a(a)},
$ibF:1}
A.cn.prototype={
gE(){var s=this.d
s===$&&A.bd()
return s},
aF(a){var s,r,q=this,p=B.A.n(0,a)
if(p==null){s=q.a
if(s==null)s=null
else s=s.gE() instanceof $.fJ()
s=s===!0}else s=!1
if(s){s=q.a
s=s==null?null:s.gE()
if(s==null)s=A.u(s)
p=A.b6(s.namespaceURI)}s=q.a
r=s==null?null:s.an(new A.dG(a))
if(r!=null){q.d!==$&&A.f2()
q.d=r
s=A.dZ(A.u(r.childNodes))
s=A.cx(s,s.$ti.h("f.E"))
q.y$=s
return}s=q.bV(a,p)
q.d!==$&&A.f2()
q.d=s},
bV(a,b){if(b!=null&&b!=="http://www.w3.org/1999/xhtml")return A.u(A.u(v.G.document).createElementNS(b,a))
return A.u(A.u(v.G.document).createElement(a))},
cN(a,b,c,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.a1
d.a(c)
d.a(a0)
t.bb.a(a1)
d=t.N
s=A.iv(d)
r=0
for(;;){q=e.d
q===$&&A.bd()
if(!(r<A.a6(A.u(q.attributes).length)))break
s.t(0,A.H(A.I(A.u(q.attributes).item(r)).name));++r}A.dD(q,"id",a)
A.dD(q,"class",b==null||b.length===0?null:b)
if(c==null||c.a===0)p=null
else{p=A.i(c).h("aC<1,2>")
p=A.ix(new A.aC(c,p),p.h("m(f.E)").a(new A.dH()),p.h("f.E"),d).cp(0,"; ")}A.dD(q,"style",p)
p=a0==null
if(!p&&a0.a!==0)for(o=new A.aC(a0,A.i(a0).h("aC<1,2>")).gp(0);o.j();){n=o.d
m=n.a
l=n.b
if(m==="value"){n=q instanceof $.hU()
if(n){if(A.H(q.value)!==l)q.value=l
continue}n=q instanceof $.f3()
if(n){if(A.H(q.value)!==l)q.value=l
continue}}else if(m==="checked"){n=q instanceof $.f3()
if(n){k=A.H(q.type)
if("checkbox"===k||"radio"===k){j=l==="true"
if(A.c9(q.checked)!==j){q.checked=j
if(!j&&A.c9(q.hasAttribute("checked")))q.removeAttribute("checked")}continue}}}else if(m==="indeterminate"){n=q instanceof $.f3()
if(n)if(A.H(q.type)==="checkbox"){i=l==="true"
if(A.c9(q.indeterminate)!==i){q.indeterminate=i
if(!i&&A.c9(q.hasAttribute("indeterminate")))q.removeAttribute("indeterminate")}continue}}A.dD(q,m,l)}o=A.iw(["id","class","style"],t.Q)
p=p?null:new A.aa(a0,A.i(a0).h("aa<1>"))
if(p!=null)o.B(0,p)
h=s.cj(o)
for(s=h.gp(h);s.j();)q.removeAttribute(s.gl())
s=a1!=null&&a1.a!==0
g=e.e
if(s){if(g==null)g=e.e=A.a0(d,t.E)
d=A.i(g).h("aa<1>")
f=A.iu(d.h("f.E"))
f.B(0,new A.aa(g,d))
a1.P(0,new A.dI(e,f,g))
for(d=A.iS(f,f.r,A.i(f).c),s=d.$ti.c;d.j();){q=d.d
q=g.C(0,q==null?s.a(q):q)
if(q!=null){p=q.c
if(p!=null)p.bq()
q.c=null}}}else if(g!=null){for(d=new A.aD(g,g.r,g.e,A.i(g).h("aD<2>"));d.j();){s=d.d
q=s.c
if(q!=null)q.bq()
s.c=null}e.e=null}},
a3(a,b){this.cd(a,b)},
C(a,b){this.aX(b)},
$ifY:1}
A.dG.prototype={
$1(a){var s=a instanceof $.fJ()
return s&&A.H(a.tagName).toLowerCase()===this.a},
$S:6}
A.dH.prototype={
$1(a){t.U.a(a)
return a.a+": "+a.b},
$S:16}
A.dI.prototype={
$2(a,b){var s,r,q
A.H(a)
t.v.a(b)
this.b.C(0,a)
s=this.c
r=s.n(0,a)
if(r!=null)r.sck(b)
else{q=this.a.d
q===$&&A.bd()
s.q(0,a,A.ia(q,a,b))}},
$S:17}
A.co.prototype={
gE(){var s=this.d
s===$&&A.bd()
return s},
aF(a){var s=this,r=s.a,q=r==null?null:r.an(new A.dJ())
if(q!=null){s.d!==$&&A.f2()
s.d=q
if(A.b6(q.textContent)!==a)q.textContent=a
return}r=A.u(new v.G.Text(a))
s.d!==$&&A.f2()
s.d=r},
a3(a,b){throw A.k(A.bM("Text nodes cannot have children attached to them."))},
C(a,b){throw A.k(A.bM(u.h))},
an(a){t.f.a(a)
return null},
a6(){},
$ih_:1}
A.dJ.prototype={
$1(a){var s=a instanceof $.hV()
return s},
$S:6}
A.a_.prototype={
gY(){var s=this.f
if(s!=null){if(s instanceof A.a_)return s.ga7()
return s.gE()}return null},
ga7(){var s=this.r
if(s!=null){if(s instanceof A.a_)return s.ga7()
return s.gE()}return null},
a3(a,b){var s=this,r=s.gY()
s.aN(a,b,r==null?null:A.I(r.previousSibling))
if(b==null)s.f=a
if(b==s.r)s.r=a},
cu(a,b,c){var s,r,q,p,o=this.gY()
if(o==null)return
s=A.I(o.previousSibling)
if((s==null?c==null:s===c)&&A.I(o.parentNode)===b)return
r=this.ga7()
q=c==null?A.I(A.u(b.childNodes).item(0)):A.I(c.nextSibling)
for(;r!=null;q=r,r=p){p=r!==this.gY()?A.I(r.previousSibling):null
A.u(b.insertBefore(r,q))}},
cD(a){var s,r,q,p,o=this
if(o.gY()==null)return
s=o.ga7()
for(r=o.d,q=null;s!=null;q=s,s=p){p=s!==o.gY()?A.I(s.previousSibling):null
A.u(r.insertBefore(s,q))}o.e=!1},
C(a,b){var s=this
if(b===s.f)s.f=b.c
if(b===s.r)s.r=b.b
if(!s.e)s.aX(b)
else s.a.C(0,b)},
a6(){this.e=!0},
$ifZ:1,
gE(){return this.d}}
A.cL.prototype={
a3(a,b){var s=this.e
s===$&&A.bd()
this.aN(a,b,s)},
C(a,b){this.aX(b)},
gE(){return this.d}}
A.ad.prototype={
gbn(){var s=this
if(s instanceof A.a_&&s.e)return t.j.a(s.a).gbn()
return s.gE()},
ap(a){var s,r=this
if(a instanceof A.a_){s=a.ga7()
if(s!=null)return s
else return r.ap(a.b)}if(a!=null)return a.gE()
if(r instanceof A.a_&&r.e)return t.j.a(r.a).ap(r.b)
return null},
aN(a,b,c){var s,r,q,p,o,n,m,l,k=this
a.scw(k)
s=k.gbn()
o=k.ap(b)
r=o==null?c:o
n=a instanceof A.a_
if(n&&a.e){a.cu(k,s,r)
return}try{q=a.gE()
m=A.I(q.previousSibling)
l=r
if(m==null?l==null:m===l){m=A.I(q.parentNode)
l=s
l=m==null?l==null:m===l
m=l}else m=!1
if(m)return
if(r==null)A.u(s.insertBefore(q,A.I(A.u(s.childNodes).item(0))))
else A.u(s.insertBefore(q,A.I(r.nextSibling)))
if(n)a.gY()
n=b==null
p=n?null:b.c
a.b=b
if(!n)b.c=a
a.scv(p)
n=p
if(n!=null)n.b=a}finally{a.a6()}},
cd(a,b){return this.aN(a,b,null)},
aX(a){var s,r
if(a instanceof A.a_&&a.e)a.cD(this)
else A.u(this.gE().removeChild(a.gE()))
s=a.b
r=a.c
if(s!=null)s.c=r
if(r!=null)r.b=s
a.a=a.c=a.b=null}}
A.a9.prototype={
an(a){var s,r,q,p
t.f.a(a)
s=this.y$
r=s.length
if(r!==0)for(q=0;q<s.length;s.length===r||(0,A.f1)(s),++q){p=s[q]
if(a.$1(p)){B.a.C(this.y$,p)
return p}}return null},
a6(){var s,r,q,p
for(s=this.y$,r=s.length,q=0;q<s.length;s.length===r||(0,A.f1)(s),++q){p=s[q]
A.u(A.I(p.parentNode).removeChild(p))}B.a.U(this.y$)}}
A.cp.prototype={
bP(a,b,c){var s=t.d7
this.c=A.h8(a,this.a,s.h("~(1)?").a(new A.dQ(this)),!1,s.c)},
sck(a){this.b=t.v.a(a)}}
A.dQ.prototype={
$1(a){this.a.b.$1(a)},
$S:3}
A.d4.prototype={}
A.d5.prototype={}
A.d6.prototype={}
A.d7.prototype={}
A.dh.prototype={}
A.di.prototype={}
A.dw.prototype={
K(a){var s=null
return new A.J("div",s,this.d,s,this.f,s,this.w,s)}}
A.dA.prototype={
K(a){var s=null
return new A.J("p",s,this.d,s,s,s,this.w,s)}}
A.du.prototype={
K(a){var s=this,r=null,q=t.N,p=A.a0(q,q),o=s.y
if(o!=null)p.B(0,o)
q=A.a0(q,t.v)
o=s.z
if(o!=null)q.B(0,o)
q.B(0,A.fA().$1$1$onClick(r,t.H))
return new A.J("button",r,s.w,r,p,q,s.Q,r)}}
A.cc.prototype={
K(a){var s,r=null,q=t.N,p=A.a0(q,q)
p.B(0,this.at)
s=A.hq(r)
if(s!=null)p.q(0,"checked",s)
s=A.hq(r)
if(s!=null)p.q(0,"indeterminate",s)
q=A.a0(q,t.v)
q.B(0,A.fA().$1$2$onChange$onInput(r,r,this.$ti.c))
return new A.J("input",r,this.Q,r,p,q,r,r)}}
A.dr.prototype={
K(a){var s=this,r=null,q=t.N,p=A.a0(q,q),o=s.Q
if(o!=null)p.B(0,o)
p.q(0,"href",s.c)
q=A.a0(q,t.v)
q.B(0,A.fA().$1$1$onClick(r,t.H))
return new A.J("a",r,s.y,r,p,q,s.at,r)}}
A.ds.prototype={
K(a){var s=null
return new A.J("b",s,s,s,s,s,this.w,s)}}
A.dz.prototype={
K(a){var s=null
return new A.J("i",s,s,s,this.f,s,this.w,s)}}
A.dB.prototype={
K(a){var s=null
return new A.J("span",s,this.d,s,this.f,s,this.w,s)}}
A.bE.prototype={
K(a){var s,r,q,p,o,n=A.u(A.u(v.G.document).createElement("template"))
n.innerHTML=this.c
s=A.a([],t.i)
for(r=A.dZ(A.u(A.u(n.content).childNodes)),q=r.$ti,r=new A.aL(r.a(),q.h("aL<1>")),p=t.bF,q=q.c;r.j();){o=r.b
if(o==null)o=q.a(o)
s.push(new A.bY(o,new A.bN(o,p)))}return new A.bm(s,null)}}
A.bY.prototype={
O(){var s=($.K+1)%16777215
$.K=s
return new A.dg(null,!1,!1,s,this,B.c)}}
A.dg.prototype={
gk(){return t.V.a(A.h.prototype.gk.call(this))},
L(a){this.bJ(t.V.a(a))},
W(){var s,r=this.CW.d$
r.toString
s=new A.d8(t.V.a(A.h.prototype.gk.call(this)).b)
s.a=r
return s},
R(a){}}
A.d8.prototype={
a3(a,b){throw A.k(A.bM("Raw nodes cannot have children attached to them."))},
C(a,b){throw A.k(A.bM(u.h))},
a6(){},
an(a){t.f.a(a)
return null},
gE(){return this.d}}
A.eb.prototype={}
A.d3.prototype={
i(a){return"Color("+this.a+")"}}
A.dq.prototype={}
A.e6.prototype={}
A.c3.prototype={
G(a,b){var s,r,q,p=this
if(b==null)return!1
s=!0
if(p!==b){r=p.b
if(r===0)q=b instanceof A.c3&&b.b===0
else q=!1
if(!q)s=b instanceof A.c3&&A.ak(p)===A.ak(b)&&p.a===b.a&&r===b.b}return s},
gA(a){var s=this.b
return s===0?0:A.fV(this.a,s)}}
A.ec.prototype={}
A.eC.prototype={}
A.cU.prototype={}
A.cV.prototype={}
A.dm.prototype={
gcC(){var s=t.N,r=A.a0(s,s)
s=A.jj(A.l(["",A.fU(2)+"em"],s,s),"padding")
r.B(0,s)
r.q(0,"color","yellow")
s=A.fU(1)
r.q(0,"font-size",s+"rem")
r.q(0,"background-color","red")
return r}}
A.eM.prototype={
$2(a,b){var s
A.H(a)
A.H(b)
s=a.length!==0?"-"+a:""
return new A.M(this.a+s,b,t.U)},
$S:18}
A.dn.prototype={}
A.cd.prototype={}
A.d_.prototype={}
A.bI.prototype={
bf(){return"SchedulerPhase."+this.b}}
A.cN.prototype={
bA(a){var s=t.M
A.hH(s.a(new A.e0(this,s.a(a))))},
aQ(){this.bg()},
bg(){var s,r=this.b$,q=A.cx(r,t.M)
B.a.U(r)
for(r=q.length,s=0;s<q.length;q.length===r||(0,A.f1)(q),++s)q[s].$0()}}
A.e0.prototype={
$0(){var s=this.a,r=t.M.a(this.b)
s.a$=B.C
r.$0()
s.a$=B.D
s.bg()
s.a$=B.l
return null},
$S:0}
A.ch.prototype={
bB(a){var s=this
if(a.ax){s.e=!0
return}if(!s.b){a.r.bA(s.gcz())
s.b=!0}B.a.t(s.a,a)
a.ax=!0},
am(a){return this.cq(t.e.a(a))},
cq(a){var s=0,r=A.fu(t.H),q=1,p=[],o=[],n
var $async$am=A.fv(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
n=a.$0()
s=n instanceof A.z?5:6
break
case 5:s=7
return A.jf(n,$async$am)
case 7:case 6:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1
s=o.pop()
break
case 4:return A.fp(null,r)
case 1:return A.fo(p.at(-1),r)}})
return A.fq($async$am,r)},
aW(a,b){return this.cB(a,t.M.a(b))},
cB(a,b){var s=0,r=A.fu(t.H),q=this
var $async$aW=A.fv(function(c,d){if(c===1)return A.fo(d,r)
for(;;)switch(s){case 0:q.c=!0
a.ac(null,new A.aq(null,0))
a.D()
t.M.a(new A.dE(q,b)).$0()
return A.fp(null,r)}})
return A.fq($async$aW,r)},
cA(){var s,r,q,p,o,n,m,l,k,j,i,h=this
try{n=h.a
B.a.ar(n,A.fB())
h.e=!1
s=n.length
r=0
for(;;){m=r
l=s
if(typeof m!=="number")return m.bz()
if(typeof l!=="number")return A.k2(l)
if(!(m<l))break
q=B.a.n(n,r)
try{q.a9()
q.toString}catch(k){p=A.am(k)
n=A.v(p)
A.kc("Error on rebuilding component: "+n)
throw k}m=r
if(typeof m!=="number")return m.cP()
r=m+1
m=s
l=n.length
if(typeof m!=="number")return m.bz()
if(!(m<l)){m=h.e
m.toString}else m=!0
if(m){B.a.ar(n,A.fB())
m=h.e=!1
j=n.length
s=j
for(;;){l=r
if(typeof l!=="number")return l.by()
if(l>0){l=r
if(typeof l!=="number")return l.bC();--l
if(l>>>0!==l||l>=j)return A.C(n,l)
l=n[l].at}else l=m
if(!l)break
l=r
if(typeof l!=="number")return l.bC()
r=l-1}}}}finally{for(n=h.a,m=n.length,i=0;i<m;++i){o=n[i]
o.ax=!1}B.a.U(n)
h.e=null
h.am(h.d.gca())
h.b=!1}}}
A.dE.prototype={
$0(){this.a.c=!1
this.b.$0()},
$S:0}
A.bf.prototype={
a8(a,b){this.ac(a,b)},
D(){this.a9()
this.av()},
a_(a){return!0},
Z(){var s,r,q,p,o,n,m=this,l=null,k=null
try{k=m.bp()}catch(q){s=A.am(q)
r=A.al(q)
k=new A.J("div",l,l,B.v,l,l,A.a([new A.c("Error on building component: "+A.v(s),l)],t.i),l)
m.r.cE(m,s,r)}finally{m.at=!1}p=m.cy
o=k
n=m.c
n.toString
m.cy=m.aa(p,o,n)},
M(a){var s
t.I.a(a)
s=this.cy
if(s!=null)a.$1(s)}}
A.J.prototype={
O(){var s=A.cq(t.h),r=($.K+1)%16777215
$.K=r
return new A.cm(null,!1,!1,s,r,this,B.c)}}
A.cm.prototype={
gk(){return t.J.a(A.h.prototype.gk.call(this))},
aP(){var s=t.J.a(A.h.prototype.gk.call(this)).w
return s==null?A.a([],t.i):s},
aM(){var s,r,q,p,o=this
o.bF()
s=o.z
if(s!=null){r=s.V(B.m)
q=s}else{q=null
r=!1}if(r){p=A.id(t.bv,t.ax)
p.B(0,q)
o.ry=p.C(0,B.m)
o.z=p
return}o.ry=null},
L(a){this.bM(t.J.a(a))},
ab(a){var s=this,r=t.J
r.a(a)
r.a(A.h.prototype.gk.call(s))
return r.a(A.h.prototype.gk.call(s)).d!=a.d||r.a(A.h.prototype.gk.call(s)).e!=a.e||r.a(A.h.prototype.gk.call(s)).f!=a.f||r.a(A.h.prototype.gk.call(s)).r!=a.r},
W(){var s,r,q=this.CW.d$
q.toString
s=t.J.a(A.h.prototype.gk.call(this))
r=new A.cn(A.a([],t.O))
r.a=q
r.aF(s.b)
this.R(r)
return r},
R(a){var s,r,q,p,o=this
t.bP.a(a)
s=t.J
r=s.a(A.h.prototype.gk.call(o))
q=s.a(A.h.prototype.gk.call(o))
p=s.a(A.h.prototype.gk.call(o)).e
p=p==null?null:p.gcC()
a.cN(r.c,q.d,p,s.a(A.h.prototype.gk.call(o)).f,s.a(A.h.prototype.gk.call(o)).r)}}
A.c.prototype={
O(){var s=($.K+1)%16777215
$.K=s
return new A.cX(null,!1,!1,s,this,B.c)}}
A.cX.prototype={
gk(){return t.x.a(A.h.prototype.gk.call(this))},
ab(a){var s=t.x
s.a(a)
return s.a(A.h.prototype.gk.call(this)).b!==a.b},
W(){var s,r,q=this.CW.d$
q.toString
s=t.x.a(A.h.prototype.gk.call(this))
r=new A.co()
r.a=q
r.aF(s.b)
return r},
R(a){var s,r
t.a6.a(a)
s=t.x.a(A.h.prototype.gk.call(this)).b
r=a.d
r===$&&A.bd()
if(A.b6(r.textContent)!==s)r.textContent=s}}
A.bm.prototype={
O(){var s=A.cq(t.h),r=($.K+1)%16777215
$.K=r
return new A.db(null,!1,!1,s,r,this,B.c)}}
A.db.prototype={
aP(){var s=this.f
s.toString
return t.G.a(s).b},
W(){var s,r,q=this.CW.d$
q.toString
s=t.O
r=new A.a_(A.u(A.u(v.G.document).createDocumentFragment()),A.a([],s))
r.a=q
q=t.bA.b(q)?q.y$:A.a([],s)
r.y$=q
return r},
R(a){t.cm.a(a)}}
A.ck.prototype={
aO(a){var s=0,r=A.fu(t.H),q=this,p,o,n
var $async$aO=A.fv(function(b,c){if(b===1)return A.fo(c,r)
for(;;)switch(s){case 0:o=q.c$
n=o==null?null:o.w
if(n==null)n=new A.ch(A.a([],t.k),new A.dd(A.cq(t.h)))
p=A.iZ(new A.bZ(a,q.ci(),null))
p.r=q
p.w=n
q.c$=p
n.aW(p,q.gcg())
return A.fp(null,r)}})
return A.fq($async$aO,r)}}
A.bZ.prototype={
O(){var s=A.cq(t.h),r=($.K+1)%16777215
$.K=r
return new A.c_(null,!1,!1,s,r,this,B.c)}}
A.c_.prototype={
aP(){var s=this.f
s.toString
return A.a([t.Y.a(s).b],t.i)},
W(){var s=this.f
s.toString
return t.Y.a(s).c},
R(a){}}
A.x.prototype={}
A.b3.prototype={
bf(){return"_ElementLifecycle."+this.b}}
A.h.prototype={
G(a,b){if(b==null)return!1
return this===b},
gA(a){return this.d},
gk(){var s=this.f
s.toString
return s},
aa(a,b,c){var s,r,q,p=this
if(b==null){if(a!=null)p.bt(a)
return null}if(a!=null)if(a.f===b){s=a.c.G(0,c)
if(!s)p.bx(a,c)
r=a}else{s=A.dF(a.gk(),b)
if(s){s=a.c.G(0,c)
if(!s)p.bx(a,c)
q=a.gk()
a.L(b)
a.a5(q)
r=a}else{p.bt(a)
r=p.bu(b,c)}}else r=p.bu(b,c)
return r},
cO(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null
t.bU.a(a4)
t.c.a(a5)
s=new A.dL(t.b4.a(a6))
r=new A.dM()
q=J.eU(a4)
if(q.gm(a4)<=1&&a5.length<=1){p=a2.aa(s.$1(A.f9(a4,t.h)),A.f9(a5,t.d),new A.aq(a3,0))
q=A.a([],t.k)
if(p!=null)q.push(p)
return q}o=a5.length-1
n=q.gm(a4)-1
m=q.gm(a4)
l=a5.length
k=m===l?a4:A.fd(l,a3,!0,t.b3)
m=J.dy(k)
j=a3
i=0
h=0
for(;;){if(!(h<=n&&i<=o))break
g=s.$1(q.n(a4,h))
if(!(i<a5.length))return A.C(a5,i)
f=a5[i]
if(g==null||!A.dF(g.gk(),f))break
l=a2.aa(g,f,r.$2(i,j))
l.toString
m.q(k,i,l);++i;++h
j=l}for(;;){l=h<=n
if(!(l&&i<=o))break
g=s.$1(q.n(a4,n))
if(!(o>=0&&o<a5.length))return A.C(a5,o)
f=a5[o]
if(g==null||!A.dF(g.gk(),f))break;--n;--o}e=a3
if(i<=o&&l){l=t.B
d=A.a0(l,t.d)
for(c=i;c<=o;){if(!(c<a5.length))return A.C(a5,c)
f=a5[c]
b=f.a
if(b!=null)d.q(0,b,f);++c}if(d.a!==0){e=A.a0(l,t.h)
for(a=h;a<=n;){g=s.$1(q.n(a4,a))
if(g!=null){b=g.gk().a
if(b!=null){f=d.n(0,b)
if(f!=null&&A.dF(g.gk(),f))e.q(0,b,g)}}++a}}}for(l=e==null,a0=!l;i<=o;j=a1){if(h<=n){g=s.$1(q.n(a4,h))
if(g!=null){b=g.gk().a
if(b==null||!a0||!e.V(b)){g.a=null
g.c.a=null
a1=a2.w.d
if(g.x===B.e){g.a4()
g.X()
g.M(A.eT())}a1.a.t(0,g)}}++h}if(!(i<a5.length))return A.C(a5,i)
f=a5[i]
b=f.a
if(b!=null)g=l?a3:e.n(0,b)
else g=a3
a1=a2.aa(g,f,r.$2(i,j))
a1.toString
m.q(k,i,a1);++i}while(h<=n){g=s.$1(q.n(a4,h))
if(g!=null){b=g.gk().a
if(b==null||!a0||!e.V(b)){g.a=null
g.c.a=null
l=a2.w.d
if(g.x===B.e){g.a4()
g.X()
g.M(A.eT())}l.a.t(0,g)}}++h}o=a5.length-1
n=q.gm(a4)-1
for(;;){if(!(h<=n&&i<=o))break
g=q.n(a4,h)
if(!(i<a5.length))return A.C(a5,i)
l=a2.aa(g,a5[i],r.$2(i,j))
l.toString
m.q(k,i,l);++i;++h
j=l}return m.br(k,t.h)},
a8(a,b){var s,r,q=this
q.a=a
s=t.X
if(s.b(a))r=a
else r=a==null?null:a.CW
q.CW=r
q.c=b
if(s.b(q))b.a=q
q.x=B.e
s=a!=null
if(s){r=a.e
r.toString;++r}else r=1
q.e=r
if(s){s=a.w
s.toString
q.w=s
s=a.r
s.toString
q.r=s}q.gk()
q.aM()
q.cc()
q.ce()},
D(){},
L(a){if(this.a_(a))this.at=!0
this.f=a},
a5(a){if(this.at)this.a9()},
bx(a,b){new A.dN(b).$1(a)},
ao(a){this.c=a
if(t.X.b(this))a.a=this},
bu(a,b){var s=a.O()
s.a8(this,b)
s.D()
return s},
bt(a){var s
a.a=null
a.c.a=null
s=this.w.d
if(a.x===B.e){a.a4()
a.X()
a.M(A.eT())}s.a.t(0,a)},
X(){var s,r,q=this,p=q.Q
if(p!=null&&p.a!==0)for(s=A.i(p),p=new A.ah(p,p.aD(),s.h("ah<1>")),s=s.c;p.j();){r=p.d;(r==null?s.a(r):r).cS(q)}q.z=null
q.x=B.S},
aZ(){var s=this
s.gk()
s.Q=s.f=s.CW=null
s.x=B.T},
aM(){var s=this.a
this.z=s==null?null:s.z},
cc(){var s=this.a
this.y=s==null?null:s.y},
ce(){var s=this.a
this.b=s==null?null:s.b},
cs(){var s=this
if(s.x!==B.e)return
if(s.at)return
s.at=!0
s.w.bB(s)},
a9(){var s=this
if(s.x!==B.e||!s.at)return
s.w.toString
s.Z()
s.ak()},
ak(){var s,r,q=this.Q
if(q!=null&&q.a!==0)for(s=A.i(q),q=new A.ah(q,q.aD(),s.h("ah<1>")),s=s.c;q.j();){r=q.d;(r==null?s.a(r):r).cT(this)}},
a4(){this.M(new A.dK())},
$iO:1}
A.dL.prototype={
$1(a){return a!=null&&this.a.aj(0,a)?null:a},
$S:19}
A.dM.prototype={
$2(a,b){return new A.aq(b,a)},
$S:20}
A.dN.prototype={
$1(a){var s
a.ao(this.a)
if(!t.X.b(a)){s={}
s.a=null
a.M(new A.dO(s,this))}},
$S:2}
A.dO.prototype={
$1(a){this.a.a=a
this.b.$1(a)},
$S:2}
A.dK.prototype={
$1(a){a.a4()},
$S:2}
A.aq.prototype={
G(a,b){if(b==null)return!1
if(J.f4(b)!==A.ak(this))return!1
return b instanceof A.aq&&this.c===b.c&&J.ax(this.b,b.b)},
gA(a){return A.fV(this.c,this.b)}}
A.dd.prototype={
bm(a){a.M(new A.es(this))
a.aZ()},
cb(){var s,r,q=this.a,p=A.cx(q,A.i(q).c)
B.a.ar(p,A.fB())
q.U(0)
for(q=A.ai(p).h("bG<1>"),s=new A.bG(p,q),s=new A.ac(s,s.gm(0),q.h("ac<ab.E>")),q=q.h("ab.E");s.j();){r=s.d
this.bm(r==null?q.a(r):r)}}}
A.es.prototype={
$1(a){this.a.bm(a)},
$S:2}
A.aT.prototype={}
A.cy.prototype={}
A.bN.prototype={
G(a,b){if(b==null)return!1
return J.f4(b)===A.ak(this)&&this.$ti.b(b)&&b.a===this.a},
gA(a){return A.iz([A.ak(this),this.a])},
i(a){var s=this.$ti,r=s.c,q=this.a,p=A.Z(r)===B.N?"<'"+A.v(q)+"'>":"<"+A.v(q)+">"
if(A.ak(this)===A.Z(s))return"["+p+"]"
return"["+A.Z(r).i(0)+" "+p+"]"}}
A.bt.prototype={
a8(a,b){this.ac(a,b)},
D(){this.a9()
this.av()},
a_(a){return!1},
Z(){this.at=!1},
M(a){t.I.a(a)}}
A.bx.prototype={
a8(a,b){this.ac(a,b)},
D(){this.a9()
this.av()},
a_(a){return!0},
Z(){var s,r,q,p=this
p.at=!1
s=p.aP()
r=p.cy
if(r==null)r=A.a([],t.k)
q=p.db
p.cy=p.cO(r,s,q)
q.U(0)},
M(a){var s,r,q,p
t.I.a(a)
s=this.cy
if(s!=null)for(r=J.aR(s),q=this.db;r.j();){p=r.gl()
if(!q.aj(0,p))a.$1(p)}}}
A.aY.prototype={
D(){var s=this
if(s.d$==null)s.d$=s.W()
s.bL()},
ak(){this.b1()
if(!this.f$)this.ai()},
L(a){if(this.ab(a))this.e$=!0
this.az(a)},
a5(a){var s,r=this
if(r.e$){r.e$=!1
s=r.d$
s.toString
r.R(s)}r.aw(a)},
ao(a){this.b2(a)
this.ai()}}
A.aW.prototype={
D(){var s=this
if(s.d$==null)s.d$=s.W()
s.bI()},
ak(){this.b1()
if(!this.f$)this.ai()},
L(a){if(this.ab(a))this.e$=!0
this.az(a)},
a5(a){var s,r=this
if(r.e$){r.e$=!1
s=r.d$
s.toString
r.R(s)}r.aw(a)},
ao(a){this.b2(a)
this.ai()}}
A.X.prototype={
ab(a){return!0},
ai(){var s,r,q,p=this,o=p.CW
if(o==null)s=null
else{o=o.d$
o.toString
s=o}if(s!=null){o=p.c.b
r=o==null?null:o.c.a
o=p.d$
o.toString
if(r==null)q=null
else{q=r.d$
q.toString}s.a3(o,q)}p.f$=!0},
a4(){var s,r=this.CW
if(r==null)s=null
else{r=r.d$
r.toString
s=r}if(s!=null){r=this.d$
r.toString
s.C(0,r)}this.f$=!1}}
A.b0.prototype={
O(){var s=new A.de(),r=($.K+1)%16777215
$.K=r
r=new A.cQ(s,r,this,B.c)
s.c=r
s.sbd(this)
return r}}
A.ae.prototype={
aR(){},
aq(a){t.M.a(a).$0()
this.c.cs()},
sbd(a){A.i(this).h("ae.T?").a(a)}}
A.cQ.prototype={
bp(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a="#register",a0="mono dim",a1="brand-face",a2="Copy entire page",a3="Summarize",a4="  \xb7  ",a5="section-head",a6="h2",a7="panel-head",a8="kept",a9="mono accent",b0="features",b1="feature-card reveal",b2="h3",b3="eyebrow-plain mono center",b4="available",b5="pricing",b6="price-num",b7="price-per",b8="price-feats",b9="foot-link",c0=this.ry,c1=c0.d?"dark":"light",c2=t.N
c1=A.l(["data-theme",c1],c2,c2)
s=c0.bZ()
r=t.i
q=A.b(A.a([A.b(A.a([A.e(A.a([],r),b,"pill-dot"),new A.c("one-click page cloner",b),A.e(A.a([new A.c("_",b)],r),b,"cursor")],r),b,"pill"),A.b(A.a([new A.c("Clone the whole page in ",b),A.e(A.a([new A.c("one click.",b)],r),b,"accent")],r),b,"hero-title"),A.a7(A.a([new A.c("Copy clean text, summarize or rewrite it with AI, snapshot the full scroll, or save a print-perfect PDF \u2014 no matter how long the page. No more highlight-and-drag.",b)],r),"hero-sub"),A.b(A.a([A.N(A.a([A.e(A.a([A.e(A.a([],r),b,b),A.e(A.a([],r),b,b)],r),b,"copy-glyph"),new A.c("Create your free account",b)],r),b,"btn btn-primary",a),A.N(A.a([new A.c("See how it works \u203a",b)],r),b,"btn btn-ghost","#how")],r),b,"hero-cta"),A.b(A.a([A.e(A.a([new A.c("also on",b)],r),b,a0),c0.a1("#f4b400","Chrome"),c0.a1("#3aa0ff","Edge"),c0.a1("#ff7a3d","Firefox"),c0.a1("#fb542b","Brave"),c0.a1("#e35fd0","Arc")],r),b,"hero-browsers")],r),b,"hero-copy")
p=A.b(A.a([],r),b,"hero-halo")
o=A.b(A.a([A.b(A.a([A.e(A.a([],r),b,b),A.e(A.a([],r),b,b),A.e(A.a([],r),b,b)],r),b,"dots"),A.b(A.a([A.e(A.a([],r),b,"urldot"),A.e(A.a([new A.c("claude.ai/chat/9f2a8c1e",b)],r),b,"mono")],r),b,"urlbar"),A.b(A.a([new A.c("^.^",b)],r),b,"toolbar-badge")],r),b,"toolbar")
n=A.b(A.a([],r),b,"popup-arrow")
m=A.b(A.a([],r),b,"scanbeam")
l=A.b(A.a([A.b(A.a([A.e(A.a([new A.c("=^.^=",b)],r),b,a1),A.e(A.a([new A.c("kopicat",b)],r),b,"popup-name")],r),b,"brand"),A.e(A.a([new A.c("FREE",b)],r),b,"tag")],r),b,"popup-head")
k=A.b(A.a([A.b(A.a([new A.c("^.^",b)],r),b,"doc-ico"),A.b(A.a([A.b(A.a([new A.c("Designing a browser extension",b)],r),b,"doc-title"),A.b(A.a([new A.c("6,240 words \xb7 scrollable",b)],r),b,"mono dim doc-sub")],r),b,"doc-meta")],r),b,"doc-row")
j=A.fw(A.a([A.e(A.a([A.e(A.a([],r),b,b),A.e(A.a([],r),b,b)],r),b,"copy-glyph lg"),A.e(A.a([A.e(A.a([new A.c(a2,b)],r),b,"copy-btn-t1"),A.e(A.a([new A.c("Clean text + structure \u2192 clipboard",b)],r),b,"copy-btn-t2")],r),b,"copy-btn-txt"),A.e(A.a([new A.c("\u21e7\u2318C",b)],r),b,"mono kbd")],r),b,"copy-btn",b)
i=A.l(["style","width:18px;background:var(--accent)"],c2,c2)
i=A.A(A.a([],r),i)
h=A.l(["style","width:12px"],c2,c2)
h=A.A(A.a([],r),h)
g=A.l(["style","width:16px"],c2,c2)
g=c0.af("0s",!0,a3,A.a([A.b(A.a([i,h,A.A(A.a([],r),g)],r),b,"lines")],r))
h=A.l(["style","width:16px"],c2,c2)
h=A.A(A.a([],r),h)
i=A.l(["style","width:20px;background:var(--accent);margin-left:3px"],c2,c2)
i=A.A(A.a([],r),i)
f=A.l(["style","width:11px"],c2,c2)
f=A.b(A.a([A.b(A.a([q,A.b(A.a([p,A.b(A.a([o,A.b(A.a([n,A.b(A.a([m,l,A.b(A.a([k,j,A.b(A.a([g,c0.af("2s",!0,"Rewrite",A.a([A.b(A.a([h,i,A.A(A.a([],r),f)],r),b,"lines")],r)),c0.af("4s",!1,"Snapshot",A.a([A.b(A.a([A.A(A.a([],r),b),A.dt(A.a([],r))],r),b,"snap-ico")],r)),c0.af("6s",!1,"Save PDF",A.a([A.b(A.a([A.A(A.a([],r),b),A.dt(A.a([],r))],r),b,"pdf-ico")],r))],r),b,"action-grid")],r),b,"popup-body")],r),b,"popup")],r),b,"popup-wrap")],r),b,"hero-float")],r),b,"hero-demo")],r),b,"hero-grid")],r),b,"hero")
i=A.b(A.a([A.b(A.a([A.e(A.a([new A.c("\u2726",b)],r),b,"accent"),new A.c(" works on any site",b),A.e(A.a([new A.c(a4,b)],r),b,"sep"),new A.c("even endless chat threads",b),A.e(A.a([new A.c(a4,b)],r),b,"sep"),new A.c("auto-scrolls so you don't",b),A.e(A.a([new A.c(a4,b)],r),b,"sep"),new A.c("nothing leaves your tab unless you ask",b)],r),b,"trust-inner mono")],r),b,"trust")
h=A.b(A.a([A.b(A.a([A.e(A.a([],r),b,"live-dot"),new A.c(" see it work",b)],r),b,"eyebrow mono"),A.b(A.a([new A.c("Junk in. Clean copy out.",b)],r),b,a6),A.a7(A.a([new A.c("kopicat strips the nav, ads and cookie banners \u2014 and hands you just the content.",b)],r),"lede")],r),b,a5)
g=A.b(A.a([],r),b,"seeit-halo")
j=A.b(A.a([A.b(A.a([A.e(A.a([],r),b,b),A.e(A.a([],r),b,b),A.e(A.a([],r),b,b)],r),b,"dots sm"),A.b(A.a([A.e(A.a([new A.c("somelongarticle.com/post",b)],r),b,"mono")],r),b,"urlbar sm"),A.e(A.a([new A.c("RAW",b)],r),b,"mono dim tiny")],r),b,a7)
k=A.b(A.a([A.e(A.a([new A.c("\ud83c\udf6a We use cookies to\u2026",b)],r),b,b),A.e(A.a([new A.c("Accept",b)],r),b,"mini-btn")],r),b,"junk cookie")
l=A.l(["style","width:34px"],c2,c2)
l=A.A(A.a([],r),l)
m=A.l(["style","width:28px"],c2,c2)
m=A.A(A.a([],r),m)
n=A.l(["style","width:30px"],c2,c2)
n=A.A(A.a([],r),n)
o=A.l(["style","width:22px;margin-left:auto"],c2,c2)
o=A.b(A.a([l,m,n,A.A(A.a([],r),o)],r),b,"junk navbar")
n=A.b(A.a([A.b(A.a([],r),b,"head-bar")],r),b,a8)
m=A.l(["style","width:100%"],c2,c2)
m=A.A(A.a([],r),m)
l=A.l(["style","width:96%"],c2,c2)
l=A.A(A.a([],r),l)
p=A.l(["style","width:88%"],c2,c2)
p=A.b(A.a([m,l,A.A(A.a([],r),p)],r),b,a8)
l=A.b(A.a([new A.c("ADVERTISEMENT",b)],r),b,"junk ad mono")
m=A.l(["style","width:94%"],c2,c2)
m=A.A(A.a([],r),m)
q=A.l(["style","width:70%"],c2,c2)
q=A.b(A.a([h,A.b(A.a([g,A.b(A.a([A.b(A.a([j,A.b(A.a([k,o,n,p,l,A.b(A.a([m,A.A(A.a([],r),q)],r),b,a8),A.b(A.a([],r),b,"beam")],r),b,"src-body")],r),b,"src-panel"),A.b(A.a([A.b(A.a([A.e(A.a([A.e(A.a([new A.c("^.^",b)],r),b,a9),new A.c(" clean copy",b)],r),b,"out-title"),A.e(A.a([new A.c("MARKDOWN",b)],r),b,"mono accent tiny")],r),b,a7),A.b(A.a([A.b(A.a([new A.c("# Designing a browser extension",b)],r),b,"out l1 accent bold"),A.b(A.a([new A.c("A one-click cloner that copies the",b)],r),b,"out l2"),A.b(A.a([new A.c("full page \u2014 headings and lists intact,",b)],r),b,"out l3"),A.b(A.a([new A.c("with none of the clutter.",b)],r),b,"out l4"),A.b(A.a([new A.c("\u2713 Copied to clipboard",b)],r),b,"copied")],r),b,"out-body mono")],r),b,"out-panel")],r),b,"seeit-grid")],r),b,"seeit-card")],r),b,"seeit")
m=A.l(["id","features"],c2,c2)
l=A.b(A.a([A.b(A.a([new A.c("five actions, one click",b)],r),b,"eyebrow-plain mono"),A.b(A.a([new A.c("Everything you'd do by hand \u2014 done the moment you click.",b)],r),b,"h2 left")],r),b,"reveal")
p=A.b(A.a([A.b(A.a([A.e(A.a([],r),b,b),A.e(A.a([],r),b,b)],r),b,"fi copy-fi"),A.b(A.a([new A.c(a2,b)],r),b,b2),A.a7(A.a([new A.c("Pulls clean, readable text \u2014 no nav, no ads, no junk. Headings and lists keep their structure.",b)],r),"p")],r),b,b1)
n=A.e(A.a([new A.c("AI",b)],r),b,"ai-tag corner")
o=A.l(["style","width:34px;background:var(--accent)"],c2,c2)
o=A.A(A.a([],r),o)
k=A.l(["style","width:22px"],c2,c2)
k=A.A(A.a([],r),k)
j=A.l(["style","width:30px"],c2,c2)
m=A.b(A.a([l,A.b(A.a([p,A.b(A.a([n,A.b(A.a([o,k,A.A(A.a([],r),j)],r),b,"fi lines-fi"),A.b(A.a([new A.c(a3,b)],r),b,b2),A.a7(A.a([new A.c("Turn a 6,000-word thread into the five things that actually matter, in seconds.",b)],r),"p")],r),b,"feature-card featured reveal"),A.b(A.a([A.e(A.a([new A.c("AI",b)],r),b,"ai-tag corner soft"),A.b(A.a([A.A(A.a([],r),b),A.dt(A.a([],r))],r),b,"fi pen-fi"),A.b(A.a([new A.c("Rewrite",b)],r),b,b2),A.a7(A.a([new A.c("Shorter, simpler, or in another tone. Paste it straight into your doc, ready to go.",b)],r),"p")],r),b,b1),A.b(A.a([A.b(A.a([A.A(A.a([],r),b),A.dt(A.a([],r)),new A.bE("<u></u>",b)],r),b,"fi cam-fi"),A.b(A.a([new A.c("Full-page snapshot",b)],r),b,b2),A.a7(A.a([new A.c("A single PNG of the entire scroll \u2014 top to bottom \u2014 not just what's on screen.",b)],r),"p")],r),b,b1),A.b(A.a([A.b(A.a([A.A(A.a([],r),b),A.dt(A.a([],r)),new A.bE("<em>PDF</em>",b)],r),b,"fi file-fi"),A.b(A.a([new A.c("Save as PDF",b)],r),b,b2),A.a7(A.a([new A.c("Print-perfect, paginated, link-preserving. Filed and shareable in one click.",b)],r),"p")],r),b,b1)],r),b,"feature-grid")],r),m,b0)
j=A.l(["id","how"],c2,c2)
j=A.b(A.a([A.b(A.a([A.b(A.a([A.b(A.a([new A.c("how it works",b)],r),b,b3),A.b(A.a([new A.c("Three seconds, start to clipboard.",b)],r),b,a6)],r),b,a5),A.b(A.a([c0.aL("1","Click the cat","Hit the toolbar icon (or \u21e7\u2318C). The popup opens already aware of the page you're on."),c0.aL("2","Pick an action","Copy, summarize, rewrite, snapshot, or PDF. kopicat auto-scrolls the whole page so nothing is missed."),c0.aL("3","Paste anywhere","It's on your clipboard or saved to a file \u2014 clean and structured, ready for wherever it's going.")],r),b,"steps")],r),b,"how-inner")],r),j,"how")
k=A.b(A.a([A.b(A.a([A.b(A.a([new A.c("install anywhere",b)],r),b,b3),A.b(A.a([new A.c("Whatever you browse with, kopicat is there.",b)],r),b,a6),A.a7(A.a([new A.c("One extension, every major engine. Same shortcut, same popup, everywhere.",b)],r),"lede")],r),b,a5),A.b(A.a([c0.S("#f4b400","Chrome","0s",b4),c0.S("#3aa0ff","Edge",".4s",b4),c0.S("#ff7a3d","Firefox",".8s",b4),c0.S("#fb542b","Brave","1.2s",b4),c0.S("#e35fd0","Arc","1.6s",b4),c0.S("#54c7ec","Safari","2s","coming soon")],r),b,"browser-grid")],r),b,"browsers")
o=A.l(["id","pricing"],c2,c2)
n=A.b(A.a([A.b(A.a([new A.c(b5,b)],r),b,b3),A.b(A.a([new A.c("Free to copy. Pro to think.",b)],r),b,a6)],r),b,a5)
p=A.b(A.a([new A.c("Free",b)],r),b,a0)
l=A.b(A.a([A.e(A.a([new A.c("$0",b)],r),b,b6),A.e(A.a([new A.c("forever",b)],r),b,b7)],r),b,"price")
g=A.b(A.a([],r),b,"hr")
h=A.b(A.a([c0.N("Copy entire page to clipboard"),c0.N("Full-page snapshot & PDF"),c0.N("Every browser, every site")],r),b,b8)
e=A.l(["href","#register"],c2,c2)
e=A.b(A.a([p,l,g,h,A.N(A.a([new A.c("Add it free",b)],r),e,"btn btn-ghost block",a)],r),b,"price-card")
h=A.e(A.a([new A.c("UNLOCK AI",b)],r),b,"pro-tag mono")
g=A.b(A.a([new A.c("Pro",b)],r),b,a9)
l=A.b(A.a([A.e(A.a([new A.c("$4",b)],r),b,b6),A.e(A.a([new A.c("/ month",b)],r),b,b7)],r),b,"price")
p=A.b(A.a([],r),b,"hr")
d=A.b(A.a([c0.N("Everything in Free"),c0.N("AI summarize, any length"),c0.N("AI rewrite & tone shift"),c0.N("Unlimited clips, synced")],r),b,b8)
c=A.l(["href","#register"],c2,c2)
o=A.b(A.a([A.b(A.a([n,A.b(A.a([e,A.b(A.a([h,g,l,p,d,A.N(A.a([new A.c("Start free, upgrade anytime",b)],r),c,"btn btn-primary block",a)],r),b,"price-card pro")],r),b,"price-grid")],r),b,"pricing-inner")],r),o,b5)
c0=c0.c_()
c=A.b(A.a([A.e(A.a([new A.c("=^.^=",b)],r),b,a1),A.e(A.a([new A.c("kopicat",b)],r),b,"footer-name"),A.e(A.a([new A.c("\xa9 2025",b)],r),b,"mono dim footer-year")],r),b,"brand")
d=A.l(["href","#register"],c2,c2)
d=A.N(A.a([new A.c("download",b)],r),d,b9,a)
p=A.l(["href","#features"],c2,c2)
p=A.N(A.a([new A.c(b0,b)],r),p,b9,"#features")
l=A.l(["href","#pricing"],c2,c2)
l=A.N(A.a([new A.c(b5,b)],r),l,b9,"#pricing")
c2=A.l(["href","#register"],c2,c2)
return A.b(A.a([s,f,i,q,m,j,k,o,c0,A.b(A.a([A.b(A.a([c,A.b(A.a([d,p,l,A.N(A.a([new A.c("privacy",b)],r),c2,b9,a)],r),b,"footer-links mono")],r),b,"footer-inner")],r),b,"footer")],r),c1,"page")},
D(){var s=this
if(s.w.c)s.ry.toString
s.bX()
s.b_()},
bX(){try{this.ry.aR()}finally{}this.ry.toString},
Z(){var s=this
s.w.toString
if(s.x1){s.ry.toString
s.x1=!1}s.b0()},
a_(a){var s
t.D.a(a)
s=this.ry
s.toString
A.i(s).h("ae.T").a(a)
return!0},
L(a){t.D.a(a)
this.az(a)
this.ry.sbd(a)},
a5(a){var s
t.D.a(a)
try{s=this.ry
s.toString
A.i(s).h("ae.T").a(a)}finally{}this.aw(a)},
X(){this.ry.toString
this.bG()},
aZ(){this.bH()
this.ry=this.ry.c=null}}
A.P.prototype={
O(){var s=($.K+1)%16777215
$.K=s
return new A.cR(s,this,B.c)}}
A.cR.prototype={
gk(){return t.q.a(A.h.prototype.gk.call(this))},
D(){if(this.w.c)this.r.toString
this.b_()},
a_(a){t.q.a(A.h.prototype.gk.call(this))
return!0},
bp(){return t.q.a(A.h.prototype.gk.call(this)).K(this)},
Z(){this.w.toString
this.b0()}}
A.aU.prototype={}
A.de.prototype={
aR(){var s,r,q
this.bO()
try{r=A.b6(v.G.localStorage.getItem("kopicat_theme"))
s=r==null?null:r
if(J.ax(s,"light"))this.d=!1}catch(q){}A.f7(new A.eB(),t.P)},
c8(){var s,r,q,p=!this.d
this.aq(new A.ez(this,p))
try{s=v.G.localStorage
r=p?"dark":"light"
s.setItem("kopicat_theme",r)}catch(q){}A.f7(new A.eA(),t.P)},
c7(){var s,r,q,p=this,o=""
try{o=B.j.cL(A.H(v.G.window._getRegEmail()))}catch(s){}r=A.iD("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")
q=A.H(o)
if(!r.b.test(q)){p.aq(new A.ew(p))
return}p.aq(new A.ex(p))
A.f7(new A.ey(),t.P)},
bZ(){var s=null,r="nav-link",q=t.i,p=A.b(A.a([A.e(A.a([new A.c("=^.^=",s)],q),s,"brand-face"),A.e(A.a([new A.c("kopicat",s)],q),s,"brand-name")],q),s,"brand"),o=A.b(A.a([A.N(A.a([new A.c("features",s)],q),s,r,"#features"),A.N(A.a([new A.c("how it works",s)],q),s,r,"#how"),A.N(A.a([new A.c("pricing",s)],q),s,r,"#pricing")],q),s,"nav-links"),n=t.N,m=A.l(["aria-label","Toggle theme"],n,n)
n=A.l(["click",new A.eu(this)],n,t.v)
return A.b(A.a([A.b(A.a([p,o,A.b(A.a([A.fw(A.a([new A.c(this.d?"\u2600":"\u263e",s)],q),m,"theme-toggle",n),A.N(A.a([new A.c("Get kopicat",s)],q),s,"btn btn-primary btn-sm","#register")],q),s,"nav-actions")],q),s,"nav-inner")],q),s,"nav")},
a1(a,b){var s,r=null,q=t.N
q=A.l(["style","--tint:"+a],q,q)
s=t.i
return A.N(A.a([A.e(A.a([A.e(A.a([],s),r,r)],s),r,"dotring"),new A.c(b,r)],s),q,"hero-browser","#register")},
af(a,b,c,d){var s,r,q,p=null
t.c.a(d)
s=t.N
s=A.l(["style","animation-delay:"+a],s,s)
r=A.cx(d,t.d)
q=t.i
r.push(A.b(A.a([new A.c(c,p)],q),p,"action-name"))
if(b)r.push(A.e(A.a([new A.c("AI",p)],q),p,"ai-tag"))
return A.b(r,s,"action-card")},
aL(a,b,c){var s=null,r=t.i
return A.b(A.a([A.b(A.a([new A.c(a,s)],r),s,"step-n"),A.b(A.a([new A.c(b,s)],r),s,"h3"),A.a7(A.a([new A.c(c,s)],r),"p")],r),s,"step reveal")},
S(a,b,c,d){var s=null,r=t.i,q=A.e(A.a([],r),s,"bc-dot"),p=t.N,o=A.l(["style","animation-delay:"+c],p,p)
return A.N(A.a([A.e(A.a([q,A.e(A.a([],r),o,"bc-pulse")],r),s,"bc-ring"),A.e(A.a([A.e(A.a([new A.c(b,s)],r),s,"bc-name"),A.e(A.a([new A.c(d,s)],r),s,"bc-status mono")],r),s,s)],r),A.l(["href","#register","style","--tint:"+a],p,p),"browser-card reveal","#register")},
N(a){var s=null,r=t.i
return A.b(A.a([A.e(A.a([new A.c("\u2713",s)],r),s,"check"),new A.c(a,s)],r),s,"feat")},
c_(){var s,r,q,p,o,n=this,m=null,l="lede narrow",k="btn btn-primary",j=t.N,i=A.l(["id","register"],j,j),h=t.i,g=A.b(A.a([],h),m,"register-halo"),f=A.a([],h)
if(!n.e){s=A.b(A.a([new A.c("=^.^=",m)],h),m,"reg-face")
r=A.b(A.a([new A.c("Create your free account.",m)],h),m,"h2 big")
q=A.a7(A.a([new A.c("One sign-up, every browser. Be among the first to clone any page in a single click \u2014 we'll send your install link the moment it's live.",m)],h),l)
p=A.l(["type","email","id","regEmail","placeholder","you@email.com","autocomplete","email"],j,j)
o=A.l(["type","button"],j,j)
j=A.l(["click",new A.ev(n)],j,t.v)
B.a.B(f,A.a([s,r,q,A.b(A.a([new A.cc("reg-input",p,m,t.t),A.fw(A.a([new A.c("Create account & install",m)],h),o,k,j)],h),m,"reg-form"),A.b(A.a([new A.c(n.f,m)],h),m,"reg-error"),A.b(A.a([new A.c("free forever \xb7 no card \xb7 unsubscribe anytime",m)],h),m,"mono dim reg-fine")],h))}else{s=A.b(A.a([new A.c("\u2713",m)],h),m,"success-check")
r=A.b(A.a([new A.c("You're in!",m)],h),m,"h2")
q=A.a7(A.a([new A.c("You're cloner ",m),A.e(A.a([new A.c("#1",m)],h),m,"accent bold mono"),new A.c(". Pick your browser and install \u2014 your account is ready.",m)],h),l)
j=A.l(["href","#","target","_blank","data-install",""],j,j)
B.a.B(f,A.a([A.b(A.a([s,r,q,A.b(A.a([A.N(A.a([A.e(A.a([new A.c("^.^",m)],h),m,"mono"),new A.c(" Add to Chrome",m)],h),j,k,"#")],h),m,"success-cta"),A.b(A.a([n.T("#f4b400","Chrome"),n.T("#3aa0ff","Edge"),n.T("#ff7a3d","Firefox"),n.T("#fb542b","Brave"),n.T("#e35fd0","Arc"),n.T("#54c7ec","Safari")],h),m,"success-browsers")],h),m,"reg-success")],h))}return A.b(A.a([g,A.b(f,m,"register-inner")],h),i,"register")},
T(a,b){var s,r=null,q=t.N
q=A.l(["href","#","style","--tint:"+a,"data-install",""],q,q)
s=t.i
return A.N(A.a([A.e(A.a([A.e(A.a([],s),r,r)],s),r,"sb-ring"),new A.c(b,r)],s),q,"sb","#")}}
A.eB.prototype={
$0(){var s
try{v.G.window._initScrollReveal()}catch(s){}},
$S:1}
A.ez.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.eA.prototype={
$0(){var s
try{v.G.window._initScrollReveal()}catch(s){}},
$S:1}
A.ew.prototype={
$0(){return this.a.f="Please enter a valid email address."},
$S:0}
A.ex.prototype={
$0(){var s=this.a
s.f=""
s.e=!0},
$S:0}
A.ey.prototype={
$0(){var s
try{v.G.window._wireInstallLinks()}catch(s){}},
$S:1}
A.eu.prototype={
$1(a){A.u(a)
return this.a.c8()},
$S:3}
A.ev.prototype={
$1(a){A.u(a)
return this.a.c7()},
$S:3}
A.f6.prototype={}
A.bP.prototype={}
A.d9.prototype={}
A.bQ.prototype={
bq(){var s,r,q=this,p=new A.z($.w,t.d4)
p.b4(null)
s=q.b
if(s==null)return p
r=q.d
if(r!=null)s.removeEventListener(q.c,r,!1)
q.d=q.b=null
return p},
$iiI:1}
A.ee.prototype={
$1(a){return this.a.$1(A.u(a))},
$S:3};(function aliases(){var s=J.at.prototype
s.bK=s.i
s=A.cN.prototype
s.bN=s.aQ
s=A.bf.prototype
s.b_=s.D
s.b0=s.Z
s=A.ck.prototype
s.bE=s.aO
s=A.h.prototype
s.ac=s.a8
s.av=s.D
s.az=s.L
s.aw=s.a5
s.b2=s.ao
s.bG=s.X
s.bH=s.aZ
s.bF=s.aM
s.b1=s.ak
s=A.bt.prototype
s.bI=s.D
s=A.bx.prototype
s.bL=s.D
s=A.aY.prototype
s.bM=s.L
s=A.aW.prototype
s.bJ=s.L
s=A.ae.prototype
s.bO=s.aR})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers._instance_0u,o=hunkHelpers.installStaticTearOff
s(J,"js","io",21)
r(A,"jU","iO",4)
r(A,"jV","iP",4)
r(A,"jW","iQ",4)
q(A,"hB","jM",0)
p(A.bh.prototype,"gcg","aQ",0)
s(A,"fB","i7",22)
r(A,"eT","iR",2)
p(A.ch.prototype,"gcz","cA",0)
p(A.dd.prototype,"gca","cb",0)
o(A,"fA",0,null,["$1$3$onChange$onClick$onInput","$0","$1$0","$1$1$onClick","$1$2$onChange$onInput"],["dx",function(){return A.dx(null,null,null,t.z)},function(a){return A.dx(null,null,null,a)},function(a,b){return A.dx(null,a,null,b)},function(a,b,c){return A.dx(a,null,b,c)}],23,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.mixinHard,q=hunkHelpers.inherit,p=hunkHelpers.inheritMany
q(A.q,null)
p(A.q,[A.fb,J.cs,A.bH,J.be,A.f,A.bg,A.y,A.e1,A.ac,A.bw,A.L,A.bi,A.e4,A.e_,A.bl,A.c1,A.ap,A.aX,A.dW,A.bv,A.aD,A.bu,A.dT,A.a1,A.dc,A.dp,A.eF,A.d0,A.aL,A.V,A.aG,A.z,A.d1,A.bK,A.dk,A.c7,A.bT,A.aF,A.ah,A.df,A.aJ,A.t,A.ed,A.bJ,A.ef,A.dR,A.M,A.G,A.dl,A.cT,A.d_,A.a5,A.ad,A.a9,A.cp,A.x,A.h,A.eb,A.dq,A.e6,A.c3,A.dn,A.cV,A.cN,A.ch,A.ck,A.aq,A.dd,A.aT,A.X,A.ae,A.f6,A.bQ])
p(J.cs,[J.cu,J.bo,J.br,J.bq,J.bs,J.bp,J.aA])
p(J.br,[J.at,J.B,A.aZ,A.bA])
p(J.at,[J.cI,J.b1,J.as])
q(J.ct,A.bH)
q(J.dU,J.B)
p(J.bp,[J.bn,J.cv])
p(A.f,[A.b2,A.j,A.aE,A.b4])
q(A.c8,A.b2)
q(A.bO,A.c8)
q(A.ay,A.bO)
p(A.y,[A.aV,A.af,A.cw,A.cZ,A.cM,A.da,A.cf,A.a3,A.bL,A.cY,A.cP,A.cl])
p(A.j,[A.ab,A.aa,A.dX,A.aC,A.bS])
q(A.bk,A.aE)
q(A.bG,A.ab)
q(A.bj,A.bi)
q(A.bC,A.af)
p(A.ap,[A.ci,A.cj,A.cW,A.eW,A.eY,A.e8,A.e7,A.eK,A.ep,A.e2,A.eE,A.dG,A.dH,A.dJ,A.dQ,A.dL,A.dN,A.dO,A.dK,A.es,A.eu,A.ev,A.ee])
p(A.cW,[A.cS,A.aS])
p(A.aX,[A.aB,A.bR])
p(A.cj,[A.dV,A.eX,A.eL,A.eP,A.eq,A.er,A.dY,A.dI,A.eM,A.dM])
p(A.bA,[A.cz,A.b_])
p(A.b_,[A.bU,A.bW])
q(A.bV,A.bU)
q(A.by,A.bV)
q(A.bX,A.bW)
q(A.bz,A.bX)
p(A.by,[A.cA,A.cB])
p(A.bz,[A.cC,A.cD,A.cE,A.cF,A.cG,A.bB,A.cH])
q(A.c2,A.da)
p(A.ci,[A.e9,A.ea,A.eG,A.dS,A.eg,A.el,A.ek,A.ei,A.eh,A.eo,A.en,A.em,A.e3,A.eD,A.eO,A.e0,A.dE,A.eB,A.ez,A.eA,A.ew,A.ex,A.ey])
q(A.dj,A.c7)
q(A.c0,A.aF)
p(A.c0,[A.aI,A.a2])
p(A.a3,[A.bD,A.cr])
q(A.cd,A.d_)
q(A.d2,A.cd)
q(A.bh,A.d2)
p(A.a5,[A.d4,A.co,A.d6,A.dh,A.d8])
q(A.d5,A.d4)
q(A.cn,A.d5)
q(A.d7,A.d6)
q(A.a_,A.d7)
q(A.di,A.dh)
q(A.cL,A.di)
p(A.x,[A.P,A.bY,A.J,A.c,A.bm,A.bZ,A.b0])
p(A.P,[A.dw,A.dA,A.du,A.cc,A.dr,A.ds,A.dz,A.dB,A.bE])
p(A.h,[A.bt,A.bf,A.bx])
q(A.aW,A.bt)
p(A.aW,[A.dg,A.cX])
q(A.d3,A.dq)
p(A.c3,[A.ec,A.eC])
q(A.cU,A.dn)
q(A.dm,A.cU)
p(A.ed,[A.bI,A.b3])
q(A.aY,A.bx)
p(A.aY,[A.cm,A.db,A.c_])
q(A.cy,A.aT)
q(A.bN,A.cy)
p(A.bf,[A.cQ,A.cR])
q(A.aU,A.b0)
q(A.de,A.ae)
q(A.bP,A.bK)
q(A.d9,A.bP)
s(A.c8,A.t)
s(A.bU,A.t)
s(A.bV,A.L)
s(A.bW,A.t)
s(A.bX,A.L)
s(A.d2,A.ck)
s(A.d4,A.ad)
s(A.d5,A.a9)
s(A.d6,A.ad)
s(A.d7,A.a9)
s(A.dh,A.ad)
s(A.di,A.a9)
s(A.dq,A.eb)
s(A.dn,A.cV)
s(A.d_,A.cN)
r(A.aY,A.X)
r(A.aW,A.X)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{d:"int",o:"double",Q:"num",m:"String",aN:"bool",G:"Null",p:"List",q:"Object",W:"Map",n:"JSObject"},mangledNames:{},types:["~()","G()","~(h)","~(n)","~(~())","G(@)","aN(n)","@(@)","@(@,m)","@(m)","G(~())","~(@)","G(@,au)","~(d,@)","G(q,au)","~(q?,q?)","m(M<m,m>)","~(m,~(n))","M<m,m>(m,m)","h?(h?)","aq(d,h?)","d(@,@)","d(h,h)","W<m,~(n)>({onChange:~(0^)?,onClick:~()?,onInput:~(0^)?})<q?>"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.j6(v.typeUniverse,JSON.parse('{"as":"at","cI":"at","b1":"at","kk":"aZ","cu":{"aN":[],"r":[]},"bo":{"G":[],"r":[]},"br":{"n":[]},"at":{"n":[]},"B":{"p":["1"],"j":["1"],"n":[],"f":["1"]},"ct":{"bH":[]},"dU":{"B":["1"],"p":["1"],"j":["1"],"n":[],"f":["1"]},"be":{"D":["1"]},"bp":{"o":[],"Q":[],"a8":["Q"]},"bn":{"o":[],"d":[],"Q":[],"a8":["Q"],"r":[]},"cv":{"o":[],"Q":[],"a8":["Q"],"r":[]},"aA":{"m":[],"a8":["m"],"r":[]},"b2":{"f":["2"]},"bg":{"D":["2"]},"bO":{"t":["2"],"p":["2"],"b2":["1","2"],"j":["2"],"f":["2"]},"ay":{"bO":["1","2"],"t":["2"],"p":["2"],"b2":["1","2"],"j":["2"],"f":["2"],"t.E":"2","f.E":"2"},"aV":{"y":[]},"j":{"f":["1"]},"ab":{"j":["1"],"f":["1"]},"ac":{"D":["1"]},"aE":{"f":["2"],"f.E":"2"},"bk":{"aE":["1","2"],"j":["2"],"f":["2"],"f.E":"2"},"bw":{"D":["2"]},"bG":{"ab":["1"],"j":["1"],"f":["1"],"f.E":"1","ab.E":"1"},"bi":{"W":["1","2"]},"bj":{"bi":["1","2"],"W":["1","2"]},"bC":{"af":[],"y":[]},"cw":{"y":[]},"cZ":{"y":[]},"c1":{"au":[]},"ap":{"az":[]},"ci":{"az":[]},"cj":{"az":[]},"cW":{"az":[]},"cS":{"az":[]},"aS":{"az":[]},"cM":{"y":[]},"aB":{"aX":["1","2"],"fS":["1","2"],"W":["1","2"]},"aa":{"j":["1"],"f":["1"],"f.E":"1"},"bv":{"D":["1"]},"dX":{"j":["1"],"f":["1"],"f.E":"1"},"aD":{"D":["1"]},"aC":{"j":["M<1,2>"],"f":["M<1,2>"],"f.E":"M<1,2>"},"bu":{"D":["M<1,2>"]},"aZ":{"n":[],"r":[]},"bA":{"n":[]},"cz":{"n":[],"r":[]},"b_":{"S":["1"],"n":[]},"by":{"t":["o"],"p":["o"],"S":["o"],"j":["o"],"n":[],"f":["o"],"L":["o"]},"bz":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"]},"cA":{"t":["o"],"p":["o"],"S":["o"],"j":["o"],"n":[],"f":["o"],"L":["o"],"r":[],"t.E":"o"},"cB":{"t":["o"],"p":["o"],"S":["o"],"j":["o"],"n":[],"f":["o"],"L":["o"],"r":[],"t.E":"o"},"cC":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"cD":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"cE":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"cF":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"cG":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"bB":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"cH":{"t":["d"],"p":["d"],"S":["d"],"j":["d"],"n":[],"f":["d"],"L":["d"],"r":[],"t.E":"d"},"dp":{"h3":[]},"da":{"y":[]},"c2":{"af":[],"y":[]},"aL":{"D":["1"]},"b4":{"f":["1"],"f.E":"1"},"V":{"y":[]},"z":{"ar":["1"]},"c7":{"h6":[]},"dj":{"c7":[],"h6":[]},"bR":{"aX":["1","2"],"W":["1","2"]},"bS":{"j":["1"],"f":["1"],"f.E":"1"},"bT":{"D":["1"]},"aI":{"aF":["1"],"cO":["1"],"j":["1"],"f":["1"]},"ah":{"D":["1"]},"a2":{"aF":["1"],"fT":["1"],"cO":["1"],"j":["1"],"f":["1"]},"aJ":{"D":["1"]},"aX":{"W":["1","2"]},"aF":{"cO":["1"],"j":["1"],"f":["1"]},"c0":{"aF":["1"],"cO":["1"],"j":["1"],"f":["1"]},"o":{"Q":[],"a8":["Q"]},"d":{"Q":[],"a8":["Q"]},"Q":{"a8":["Q"]},"m":{"a8":["m"]},"cf":{"y":[]},"af":{"y":[]},"a3":{"y":[]},"bD":{"y":[]},"cr":{"y":[]},"bL":{"y":[]},"cY":{"y":[]},"cP":{"y":[]},"cl":{"y":[]},"bJ":{"y":[]},"dl":{"au":[]},"bh":{"cd":[]},"a5":{"bF":[]},"cn":{"ad":[],"a9":[],"a5":[],"fY":[],"bF":[]},"co":{"a5":[],"h_":[],"bF":[]},"a_":{"ad":[],"a9":[],"a5":[],"fZ":[],"bF":[]},"cL":{"ad":[],"a9":[],"a5":[],"bF":[]},"dw":{"P":[],"x":[]},"dA":{"P":[],"x":[]},"du":{"P":[],"x":[]},"cc":{"P":[],"x":[]},"dr":{"P":[],"x":[]},"ds":{"P":[],"x":[]},"dz":{"P":[],"x":[]},"dB":{"P":[],"x":[]},"bE":{"P":[],"x":[]},"bY":{"x":[]},"dg":{"X":[],"h":[],"O":[]},"d8":{"a5":[],"bF":[]},"dm":{"cU":[]},"ja":{"J":[],"x":[]},"h":{"O":[]},"ie":{"h":[],"O":[]},"kl":{"h":[],"O":[]},"b0":{"x":[]},"bf":{"h":[],"O":[]},"J":{"x":[]},"cm":{"X":[],"h":[],"O":[]},"c":{"x":[]},"cX":{"X":[],"h":[],"O":[]},"bm":{"x":[]},"db":{"X":[],"h":[],"O":[]},"bZ":{"x":[]},"c_":{"X":[],"h":[],"O":[]},"cy":{"aT":[]},"bN":{"aT":[]},"bt":{"h":[],"O":[]},"bx":{"h":[],"O":[]},"aY":{"X":[],"h":[],"O":[]},"aW":{"X":[],"h":[],"O":[]},"cQ":{"h":[],"O":[]},"P":{"x":[]},"cR":{"h":[],"O":[]},"aU":{"b0":[],"x":[]},"de":{"ae":["aU"],"ae.T":"aU"},"bP":{"bK":["1"]},"d9":{"bP":["1"],"bK":["1"]},"bQ":{"iI":["1"]},"ii":{"p":["d"],"j":["d"],"f":["d"]},"iM":{"p":["d"],"j":["d"],"f":["d"]},"iL":{"p":["d"],"j":["d"],"f":["d"]},"ig":{"p":["d"],"j":["d"],"f":["d"]},"iJ":{"p":["d"],"j":["d"],"f":["d"]},"ih":{"p":["d"],"j":["d"],"f":["d"]},"iK":{"p":["d"],"j":["d"],"f":["d"]},"ib":{"p":["o"],"j":["o"],"f":["o"]},"ic":{"p":["o"],"j":["o"],"f":["o"]}}'))
A.j5(v.typeUniverse,JSON.parse('{"c8":2,"b_":1,"c0":1,"cV":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",h:"Text nodes cannot have children removed from them."}
var t=(function rtii(){var s=A.eS
return{n:s("V"),r:s("a8<@>"),d:s("x"),J:s("J"),A:s("j<@>"),h:s("h"),R:s("y"),E:s("cp"),G:s("bm"),Z:s("az"),bA:s("a9"),ax:s("ie"),bi:s("f<@>"),i:s("B<x>"),k:s("B<h>"),O:s("B<n>"),s:s("B<m>"),b:s("B<@>"),u:s("B<~()>"),T:s("bo"),m:s("n"),g:s("as"),p:s("S<@>"),B:s("aT"),c:s("p<x>"),bU:s("p<h>"),cK:s("p<@>"),U:s("M<m,m>"),j:s("ad"),P:s("G"),K:s("q"),cY:s("km"),bP:s("fY"),cm:s("fZ"),X:s("X"),a6:s("h_"),l:s("au"),D:s("b0"),q:s("P"),N:s("m"),x:s("c"),bW:s("r"),bv:s("h3"),b7:s("af"),cr:s("b1"),bF:s("bN<n>"),d7:s("d9<n>"),_:s("z<@>"),aQ:s("z<d>"),d4:s("z<~>"),V:s("bY"),Y:s("bZ"),an:s("b4<n>"),y:s("aN"),f:s("aN(n)"),bG:s("aN(q)"),W:s("o"),z:s("@"),e:s("@()"),w:s("@(q)"),C:s("@(q,au)"),t:s("cc<@>"),S:s("d"),a:s("a5?"),b3:s("h?"),bc:s("ar<G>?"),b1:s("n?"),a1:s("W<m,m>?"),bb:s("W<m,~(n)>?"),Q:s("q?"),b4:s("cO<h>?"),aD:s("m?"),F:s("aG<@,@>?"),L:s("df?"),cG:s("aN?"),dd:s("o?"),a3:s("d?"),ae:s("Q?"),bp:s("~()?"),o:s("Q"),H:s("~"),M:s("~()"),I:s("~(h)"),v:s("~(n)")}})();(function constants(){B.w=J.cs.prototype
B.a=J.B.prototype
B.d=J.bn.prototype
B.j=J.aA.prototype
B.x=J.as.prototype
B.y=J.br.prototype
B.k=J.cI.prototype
B.f=J.b1.prototype
B.h=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.n=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.t=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.o=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.r=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.q=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.p=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.i=function(hooks) { return hooks; }

B.U=new A.e1()
B.Y=new A.ec("em",2)
B.V=new A.e6()
B.b=new A.dj()
B.u=new A.dl()
B.X=new A.d3("yellow")
B.Z=new A.eC("rem",1)
B.W=new A.d3("red")
B.v=new A.dm()
B.z=new A.aU(null)
B.B={svg:0,math:1}
B.A=new A.bj(B.B,["http://www.w3.org/2000/svg","http://www.w3.org/1998/Math/MathML"],A.eS("bj<m,m>"))
B.l=new A.bI(0,"idle")
B.C=new A.bI(1,"midFrameCallback")
B.D=new A.bI(2,"postFrameCallbacks")
B.E=A.R("kg")
B.F=A.R("kh")
B.G=A.R("ib")
B.H=A.R("ic")
B.I=A.R("ig")
B.J=A.R("ih")
B.K=A.R("ii")
B.L=A.R("n")
B.M=A.R("q")
B.N=A.R("m")
B.O=A.R("iJ")
B.P=A.R("iK")
B.Q=A.R("iL")
B.R=A.R("iM")
B.m=A.R("ja")
B.c=new A.b3(0,"initial")
B.e=new A.b3(1,"active")
B.S=new A.b3(2,"inactive")
B.T=new A.b3(3,"defunct")})();(function staticFields(){$.et=null
$.U=A.a([],A.eS("B<q>"))
$.fW=null
$.fO=null
$.fN=null
$.hD=null
$.hA=null
$.hG=null
$.eR=null
$.eZ=null
$.fD=null
$.b7=null
$.ca=null
$.cb=null
$.ft=!1
$.w=B.b
$.K=1})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"kj","hJ",()=>A.hC("_$dart_dartClosure"))
s($,"ki","fH",()=>A.hC("_$dart_dartClosure_dartJSInterop"))
s($,"kE","hW",()=>A.a([new J.ct()],A.eS("B<bH>")))
s($,"ko","hK",()=>A.ag(A.e5({
toString:function(){return"$receiver$"}})))
s($,"kp","hL",()=>A.ag(A.e5({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"kq","hM",()=>A.ag(A.e5(null)))
s($,"kr","hN",()=>A.ag(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ku","hQ",()=>A.ag(A.e5(void 0)))
s($,"kv","hR",()=>A.ag(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"kt","hP",()=>A.ag(A.h4(null)))
s($,"ks","hO",()=>A.ag(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"kx","hT",()=>A.ag(A.h4(void 0)))
s($,"kw","hS",()=>A.ag(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"ky","fI",()=>A.iN())
s($,"kD","fK",()=>A.hE(B.M))
s($,"kz","fJ",()=>A.eV(A.f0(),"Element",t.g))
s($,"kA","f3",()=>A.eV(A.f0(),"HTMLInputElement",t.g))
s($,"kB","hU",()=>A.eV(A.f0(),"HTMLSelectElement",t.g))
s($,"kC","hV",()=>A.eV(A.f0(),"Text",t.g))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aZ,SharedArrayBuffer:A.aZ,ArrayBufferView:A.bA,DataView:A.cz,Float32Array:A.cA,Float64Array:A.cB,Int16Array:A.cC,Int32Array:A.cD,Int8Array:A.cE,Uint16Array:A.cF,Uint32Array:A.cG,Uint8ClampedArray:A.bB,CanvasPixelArray:A.bB,Uint8Array:A.cH})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.b_.$nativeSuperclassTag="ArrayBufferView"
A.bU.$nativeSuperclassTag="ArrayBufferView"
A.bV.$nativeSuperclassTag="ArrayBufferView"
A.by.$nativeSuperclassTag="ArrayBufferView"
A.bW.$nativeSuperclassTag="ArrayBufferView"
A.bX.$nativeSuperclassTag="ArrayBufferView"
A.bz.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.ka
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=main.dart.js.map
