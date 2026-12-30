(()=>{var Fr,be,hc,jm,ca,gc,xc,wc,ki,Go,Br,yc,Si,Ni,Ci,vc,Vo={},Ko=[],Um=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,zr=Array.isArray;function Wt(e,a){for(var r in a)e[r]=a[r];return e}function $i(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,r){var o,n,i,s={};for(i in a)i=="key"?o=a[i]:i=="ref"?n=a[i]:s[i]=a[i];if(arguments.length>2&&(s.children=arguments.length>3?Fr.call(arguments,2):r),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)s[i]===void 0&&(s[i]=e.defaultProps[i]);return Ir(e,s,o,n,null)}function Ir(e,a,r,o,n){var i={type:e,props:a,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:n??++hc,__i:-1,__u:0};return n==null&&be.vnode!=null&&be.vnode(i),i}function N(e){return e.children}function Dt(e,a){this.props=e,this.context=a}function Sa(e,a){if(a==null)return e.__?Sa(e.__,e.__i+1):null;for(var r;a<e.__k.length;a++)if((r=e.__k[a])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Sa(e):null}function Wm(e){if(e.__P&&e.__d){var a=e.__v,r=a.__e,o=[],n=[],i=Wt({},a);i.__v=a.__v+1,be.vnode&&be.vnode(i),_i(e.__P,i,a,e.__n,e.__P.namespaceURI,32&a.__u?[r]:null,o,r??Sa(a),!!(32&a.__u),n),i.__v=a.__v,i.__.__k[i.__i]=i,Sc(o,i,n),a.__e=a.__=null,i.__e!=r&&kc(i)}}function kc(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),kc(e)}function Mi(e){(!e.__d&&(e.__d=!0)&&ca.push(e)&&!Yo.__r++||gc!=be.debounceRendering)&&((gc=be.debounceRendering)||xc)(Yo)}function Yo(){try{for(var e,a=1;ca.length;)ca.length>a&&ca.sort(wc),e=ca.shift(),a=ca.length,Wm(e)}finally{ca.length=Yo.__r=0}}function Nc(e,a,r,o,n,i,s,l,c,d,u){var m,p,g,f,h,b,S=o&&o.__k||Ko,y=a.length;for(c=Hm(r,a,S,c,y),m=0;m<y;m++)(g=r.__k[m])!=null&&(p=g.__i!=-1&&S[g.__i]||Vo,g.__i=m,b=_i(e,g,p,n,i,s,l,c,d,u),f=g.__e,g.ref&&p.ref!=g.ref&&(p.ref&&Ti(p.ref,null,g),u.push(g.ref,g.__c||f,g)),h==null&&f!=null&&(h=f),4&g.__u?(c=Cc(g,c,e),p.__e&&(p.__e=null)):typeof g.type=="function"&&b!==void 0?c=b:f&&(c=f.nextSibling),g.__u&=-7);return r.__e=h,c}function Hm(e,a,r,o,n){var i,s,l,c,d,u=r.length,m=u,p=0;for(e.__k=new Array(n),i=0;i<n;i++)(s=a[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=Ir(null,s,null,null,null):zr(s)?s=e.__k[i]=Ir(N,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=Ir(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,c=i+p,s.__=e,s.__b=e.__b+1,l=null,(d=s.__i=qm(s,r,c,m))!=-1&&(m--,(l=r[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(n>u?p--:n<u&&p++),typeof s.type!="function"&&(s.__u|=4)):d!=c&&(d==c-1?p--:d==c+1?p++:(d>c?p--:p++,s.__u|=4))):e.__k[i]=null;if(m)for(i=0;i<u;i++)(l=r[i])!=null&&!(2&l.__u)&&(l.__e==o&&(o=Sa(l)),_c(l,l));return o}function Cc(e,a,r){var o,n;if(typeof e.type=="function"){for(o=e.__k,n=0;o&&n<o.length;n++)o[n]&&(o[n].__=e,a=Cc(o[n],a,r));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=Sa(e)),a=r.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function $t(e,a){return a=a||[],e==null||typeof e=="boolean"||(zr(e)?e.some(function(r){$t(r,a)}):a.push(e)),a}function qm(e,a,r,o){var n,i,s,l=e.key,c=e.type,d=a[r],u=d!=null&&(2&d.__u)==0;if(d===null&&l==null||u&&l==d.key&&c==d.type)return r;if(o>(u?1:0)){for(n=r-1,i=r+1;n>=0||i<a.length;)if((d=a[s=n>=0?n--:i++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return s}return-1}function fc(e,a,r){a[0]=="-"?e.setProperty(a,r??""):e[a]=r==null?"":typeof r!="number"||Um.test(a)?r:r+"px"}function qo(e,a,r,o,n){var i,s;e:if(a=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(a in o)r&&a in r||fc(e.style,a,"");if(r)for(a in r)o&&r[a]==o[a]||fc(e.style,a,r[a])}else if(a[0]=="o"&&a[1]=="n")i=a!=(a=a.replace(yc,"$1")),s=a.toLowerCase(),a=s in e||a=="onFocusOut"||a=="onFocusIn"?s.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+i]=r,r?o?r[Br]=o[Br]:(r[Br]=Si,e.addEventListener(a,i?Ci:Ni,i)):e.removeEventListener(a,i?Ci:Ni,i);else{if(n=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&r==1?"":r))}}function bc(e){return function(a){if(this.l){var r=this.l[a.type+e];if(a[Go]==null)a[Go]=Si++;else if(a[Go]<r[Br])return;return r(be.event?be.event(a):a)}}}function _i(e,a,r,o,n,i,s,l,c,d){var u,m,p,g,f,h,b,S,y,L,D,E,q,$,J,M,W=a.type;if(a.constructor!==void 0)return null;128&r.__u&&(c=!!(32&r.__u),i=[l=a.__e=r.__e]),(u=be.__b)&&u(a);e:if(typeof W=="function"){m=s.length;try{if(y=a.props,L=W.prototype&&W.prototype.render,D=(u=W.contextType)&&o[u.__c],E=u?D?D.props.value:u.__:o,r.__c?S=(p=a.__c=r.__c).__=p.__E:(L?a.__c=p=new W(y,E):(a.__c=p=new Dt(y,E),p.constructor=W,p.render=Vm),D&&D.sub(p),p.state||(p.state={}),p.__n=o,g=p.__d=!0,p.__h=[],p._sb=[]),L&&p.__s==null&&(p.__s=p.state),L&&W.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=Wt({},p.__s)),Wt(p.__s,W.getDerivedStateFromProps(y,p.__s))),f=p.props,h=p.state,p.__v=a,g)L&&W.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),L&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(L&&W.getDerivedStateFromProps==null&&y!==f&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(y,E),a.__v==r.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(y,p.__s,E)===!1){a.__v!=r.__v&&(p.props=y,p.state=p.__s,p.__d=!1),a.__e=r.__e,a.__k=r.__k,a.__k.some(function(B){B&&(B.__=a)}),Ko.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&s.push(p),l=Sa(r);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(y,p.__s,E),L&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(f,h,b)})}if(p.context=E,p.props=y,p.__P=e,p.__e=!1,q=be.__r,$=0,L)p.state=p.__s,p.__d=!1,q&&q(a),u=p.render(p.props,p.state,p.context),Ko.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,q&&q(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++$<25);p.state=p.__s,p.getChildContext!=null&&(o=Wt(Wt({},o),p.getChildContext())),L&&!g&&p.getSnapshotBeforeUpdate!=null&&(b=p.getSnapshotBeforeUpdate(f,h)),J=u!=null&&u.type===N&&u.key==null?$c(u.props.children):u,l=Nc(e,zr(J)?J:[J],a,r,o,n,i,s,l,c,d),p.base=a.__e,a.__u&=-161,p.__h.length&&s.push(p),S&&(p.__E=p.__=null)}catch(B){if(s.length=m,a.__v=null,c||i!=null){if(B.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i!=null&&(i[i.indexOf(l)]=null),a.__e=l}else if(i!=null)for(M=i.length;M--;)$i(i[M])}else a.__e=r.__e;a.__k==null&&(a.__k=r.__k||[]),B.then||Mc(a),be.__e(B,a,r)}}else i==null&&a.__v==r.__v?(a.__k=r.__k,a.__e=r.__e):l=a.__e=Gm(r.__e,a,r,o,n,i,s,c,d);return(u=be.diffed)&&u(a),128&a.__u?void 0:l}function Mc(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Mc))}function Sc(e,a,r){for(var o=0;o<r.length;o++)Ti(r[o],r[++o],r[++o]);be.__c&&be.__c(a,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(i){i.call(n)})}catch(i){be.__e(i,n.__v)}})}function $c(e){return typeof e!="object"||e==null||e.__b>0?e:zr(e)?e.map($c):e.constructor!==void 0?null:Wt({},e)}function Gm(e,a,r,o,n,i,s,l,c){var d,u,m,p,g,f,h,b=r.props||Vo,S=a.props,y=a.type;if(y=="svg"?n="http://www.w3.org/2000/svg":y=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((g=i[d])&&"setAttribute"in g==!!y&&(y?g.localName==y:g.nodeType==3)){e=g,i[d]=null;break}}if(e==null){if(y==null)return document.createTextNode(S);e=document.createElementNS(n,y,S.is&&S),l&&(be.__m&&be.__m(a,i),l=!1),i=null}if(y==null)b===S||l&&e.data==S||(e.data=S);else{if(i=y=="textarea"&&S.defaultValue!=null?null:i&&Fr.call(e.childNodes),!l&&i!=null)for(b={},d=0;d<e.attributes.length;d++)b[(g=e.attributes[d]).name]=g.value;for(d in b)g=b[d],d=="dangerouslySetInnerHTML"?m=g:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||qo(e,d,null,g,n);for(d in S)g=S[d],d=="children"?p=g:d=="dangerouslySetInnerHTML"?u=g:d=="value"?f=g:d=="checked"?h=g:l&&typeof g!="function"||b[d]===g||qo(e,d,g,b[d],n);if(u)l||m&&(u.__html==m.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),a.__k=[];else if(m&&(e.innerHTML=""),Nc(a.type=="template"?e.content:e,zr(p)?p:[p],a,r,o,y=="foreignObject"?"http://www.w3.org/1999/xhtml":n,i,s,i?i[0]:r.__k&&Sa(r,0),l,c),i!=null)for(d=i.length;d--;)$i(i[d]);l&&y!="textarea"||(d="value",y=="progress"&&f==null?e.removeAttribute("value"):f!=null&&(f!==e[d]||y=="progress"&&!f||y=="option"&&f!=b[d])&&qo(e,d,f,b[d],n),d="checked",h!=null&&h!=e[d]&&qo(e,d,h,b[d],n))}return e}function Ti(e,a,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&a==null||(e.__u=e(a))}else e.current=a}catch(n){be.__e(n,r)}}function _c(e,a,r){var o,n;if(be.unmount&&be.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Ti(o,null,a)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){be.__e(i,a)}o.base=o.__P=o.__n=null}if(o=e.__k)for(n=0;n<o.length;n++)o[n]&&_c(o[n],a,r||typeof e.type!="function");r||$i(e.__e),e.__c=e.__=e.__e=void 0}function Vm(e,a,r){return this.constructor(e,r)}function Ht(e,a,r){var o,n,i,s;a==document&&(a=document.documentElement),be.__&&be.__(e,a),n=(o=typeof r=="function")?null:r&&r.__k||a.__k,i=[],s=[],_i(a,e=(!o&&r||a).__k=t(N,null,[e]),n||Vo,Vo,a.namespaceURI,!o&&r?[r]:n?null:a.firstChild?Fr.call(a.childNodes):null,i,!o&&r?r:n?n.__e:a.firstChild,o,s),Sc(i,e,s),e.props.children=null}function jr(e,a,r){var o,n,i,s,l=Wt({},e.props);for(i in e.type&&e.type.defaultProps&&(s=e.type.defaultProps),a)i=="key"?o=a[i]:i=="ref"?n=a[i]:l[i]=a[i]===void 0&&s!=null?s[i]:a[i];return arguments.length>2&&(l.children=arguments.length>3?Fr.call(arguments,2):r),Ir(e.type,l,o||e.key,n||e.ref,null)}function Ot(e){function a(r){var o,n;return this.getChildContext||(o=new Set,(n={})[a.__c]=this,this.getChildContext=function(){return n},this.componentWillUnmount=function(){o=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&o.forEach(function(s){s.__e=!0,Mi(s)})},this.sub=function(i){o.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){o&&o.delete(i),s&&s.call(i)}}),r.children}return a.__c="__cC"+vc++,a.__=e,a.Provider=a.__l=(a.Consumer=function(r,o){return r.children(o)}).contextType=a,a}Fr=Ko.slice,be={__e:function(e,a,r,o){for(var n,i,s;a=a.__;)if((n=a.__c)&&!n.__)try{if((i=n.constructor)&&i.getDerivedStateFromError!=null&&(n.setState(i.getDerivedStateFromError(e)),s=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(e,o||{}),s=n.__d),s)return n.__E=n}catch(l){e=l}throw e}},hc=0,jm=function(e){return e!=null&&e.constructor===void 0},Dt.prototype.setState=function(e,a){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Wt({},this.state),typeof e=="function"&&(e=e(Wt({},r),this.props)),e&&Wt(r,e),e!=null&&this.__v&&(a&&this._sb.push(a),Mi(this))},Dt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Mi(this))},Dt.prototype.render=N,ca=[],xc=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,wc=function(e,a){return e.__v.__b-a.__v.__b},Yo.__r=0,ki=Math.random().toString(8),Go="__d"+ki,Br="__a"+ki,yc=/(PointerCapture)$|Capture$/i,Si=0,Ni=bc(!1),Ci=bc(!0),vc=0;var $a,Le,Ai,Tc,Ur=0,Bc=[],Ie=be,Ac=Ie.__b,Ec=Ie.__r,Lc=Ie.diffed,Dc=Ie.__c,Oc=Ie.unmount,Pc=Ie.__;function Wr(e,a){Ie.__h&&Ie.__h(Le,e,Ur||a),Ur=0;var r=Le.__H||(Le.__H={__:[],__h:[]});return e>=r.__.length&&r.__.push({}),r.__[e]}function k(e){return Ur=1,Ic(Fc,e)}function Ic(e,a,r){var o=Wr($a++,2);if(o.t=e,!o.__c&&(o.__=[r?r(a):Fc(void 0,a),function(l){var c=o.__N?o.__N[0]:o.__[0],d=o.t(c,l);c!==d&&(o.__N=[d,o.__[1]],o.__c.setState({}))}],o.__c=Le,!Le.__f)){var n=function(l,c,d){if(!o.__c.__H)return!0;var u=!1,m=o.__c.props!==l;if(o.__c.__H.__.some(function(g){if(g.__N){u=!0;var f=g.__[0];g.__=g.__N,g.__N=void 0,f!==g.__[0]&&(m=!0)}}),i){var p=i.call(this,l,c,d);return u?p||m:p}return!u||m};Le.__f=!0;var i=Le.shouldComponentUpdate,s=Le.componentWillUpdate;Le.componentWillUpdate=function(l,c,d){if(this.__e){var u=i;i=void 0,n(l,c,d),i=u}s&&s.call(this,l,c,d)},Le.shouldComponentUpdate=n}return o.__N||o.__}function V(e,a){var r=Wr($a++,3);!Ie.__s&&Li(r.__H,a)&&(r.__=e,r.u=a,Le.__H.__h.push(r))}function Me(e,a){var r=Wr($a++,4);!Ie.__s&&Li(r.__H,a)&&(r.__=e,r.u=a,Le.__h.push(r))}function z(e){return Ur=5,Hr(function(){return{current:e}},[])}function Hr(e,a){var r=Wr($a++,7);return Li(r.__H,a)&&(r.__=e(),r.__H=a,r.__h=e),r.__}function _t(e,a){return Ur=8,Hr(function(){return e},a)}function da(e){var a=Le.context[e.__c],r=Wr($a++,9);return r.c=e,a?(r.__==null&&(r.__=!0,a.sub(Le)),a.props.value):e.__}function Km(){for(var e;e=Bc.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(Jo),a.__h.some(Ei),a.__h=[]}catch(r){a.__h=[],Ie.__e(r,e.__v)}}}Ie.__b=function(e){Le=null,Ac&&Ac(e)},Ie.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),Pc&&Pc(e,a)},Ie.__r=function(e){Ec&&Ec(e),$a=0;var a=(Le=e.__c).__H;a&&(Ai===Le?(a.__h=[],Le.__h=[],a.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(a.__h.some(Jo),a.__h.some(Ei),a.__h=[],$a=0)),Ai=Le},Ie.diffed=function(e){Lc&&Lc(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(Bc.push(a)!==1&&Tc===Ie.requestAnimationFrame||((Tc=Ie.requestAnimationFrame)||Ym)(Km)),a.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),Ai=Le=null},Ie.__c=function(e,a){a.some(function(r){try{r.__h.some(Jo),r.__h=r.__h.filter(function(o){return!o.__||Ei(o)})}catch(o){a.some(function(n){n.__h&&(n.__h=[])}),a=[],Ie.__e(o,r.__v)}}),Dc&&Dc(e,a)},Ie.unmount=function(e){Oc&&Oc(e);var a,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{Jo(o)}catch(n){a=n}}),r.__H=void 0,a&&Ie.__e(a,r.__v))};var Rc=typeof requestAnimationFrame=="function";function Ym(e){var a,r=function(){clearTimeout(o),Rc&&cancelAnimationFrame(a),setTimeout(e)},o=setTimeout(r,35);Rc&&(a=requestAnimationFrame(r))}function Jo(e){var a=Le,r=e.__c;typeof r=="function"&&(e.__c=void 0,r()),Le=a}function Ei(e){var a=Le;e.__c=e.__(),Le=a}function Li(e,a){return!e||e.length!==a.length||a.some(function(r,o){return r!==e[o]})}function Fc(e,a){return typeof a=="function"?a(e):a}var v=e=>e;var Zo=[{code:"en",name:"English"},{code:"de",name:"Deutsch"},{code:"fr",name:"Fran\xE7ais"},{code:"es",name:"Espa\xF1ol"},{code:"ru",name:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{code:"tr",name:"T\xFCrk\xE7e"}],zc=Zo.map(e=>e.code),tr=e=>zc.indexOf(e)!==-1,jc=e=>{let a=String(e||"").toLowerCase().split(/[-_.]/)[0];return tr(a)?a:""},Jm=/^[a-z][a-z0-9-]{0,23}\|/,Xm=e=>Jm.test(e)?e.slice(e.indexOf("|")+1):e,Zm=(e,a)=>a?e.replace(/\{(\w+)\}/g,(r,o)=>a[o]!==void 0&&a[o]!==null?String(a[o]):r):e,Uc=(e,a)=>!!e&&Object.prototype.hasOwnProperty.call(e,a)&&!!e[a];function Xo(e,a,r){let o=String(a);return Zm(Uc(e,o)?e[o]:Xm(o),r)}function Qm(e,a){if(e==="tr")return"other";if(e==="fr")return a===0||a===1?"one":"other";if(e!=="ru")return a===1?"one":"other";if(!Number.isInteger(a))return"other";let r=Math.abs(a),o=r%10,n=r%100;return o===1&&n!==11?"one":o>=2&&o<=4&&(n<12||n>14)?"few":"many"}function Wc(e,a,r,o,n,i){let s=Qm(a,Number(r)),l={n:r,...i};if(s==="one"&&Number(r)!==1&&String(o).indexOf("{n}")===-1&&(s=a==="ru"?"many":"other"),s==="one")return Xo(e,o,l);let c=`${s}|${n}`;return Xo(e,s!=="other"&&Uc(e,c)?c:n,l)}var e0=(e,a)=>t(N,null,...String(e).split(/(\{\w+\})/).map(r=>{let o=/^\{(\w+)\}$/.test(r)?r.slice(1,-1):null;return o&&a[o]!==void 0?a[o]:r})),Qo=e0;var _a="en",Pi={},Oi="",qt=null,t0=new Set,Hc=new Set(["base"]),en={};var Gc=()=>Oi,Vc=()=>!!qt,a0=()=>t0.forEach(e=>{try{e(_a)}catch{}});var r0=e=>e&&e.default||e||{},o0=(e,a)=>{let r=`${e}/${a}`;if(!en[r]){let o=n=>Promise.resolve().then(()=>n?n(e,a):{}).then(r0);en[r]=Promise.all(a==="base"?[o(qt.own),o(qt.load)]:[o(qt.load)]).then(n=>Object.assign({},...n)).catch(()=>(delete en[r],{}))}return en[r]},n0=async e=>{if(e==="en")return{};let a,r;do a=[...Hc],r=await Promise.all(a.map(o=>o0(e,o)));while(a.length<Hc.size);return Object.assign({},...r.reverse())},Di=0,i0=async e=>{let a=tr(e)?e:"en";Di+=1;let r=Di,o=await n0(a);if(r!==Di)return _a;_a=a,Pi=o;try{document.documentElement.lang=a}catch{}return a0(),a},s0=async()=>{let e="";try{e=qt&&qt.detect?await qt.detect():""}catch{}return tr(e)?e:l0()},l0=()=>{try{return jc(navigator.languages&&navigator.languages[0]||navigator.language)||"en"}catch{return"en"}};var c0=async e=>(Oi=tr(e)?e:"",i0(Oi||await s0()));function Kc(e){try{tr(e)?localStorage.setItem(qt.key,e):localStorage.removeItem(qt.key)}catch{}return c0(e)}var I=(e,a)=>Xo(Pi,e,a),ar=(e,a,r,o)=>Wc(Pi,_a,e,a,r,{n:Ri(e),...o}),Oe=e=>Object.fromEntries(Object.entries(e).map(([a,r])=>[a,typeof r=="string"?I(r):r])),Iw=[v("Permission denied"),v("No space left on device"),v("Disk quota exceeded"),v("Read-only file system"),v("No such file or directory"),v("Input/output error"),v("Connection refused"),v("Connection timed out"),v("Device or resource busy")];function Yc(){let e=[];try{e=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language]).map(String)}catch{}let a=r=>r.toLowerCase().split("-")[0]===_a;return _a==="en"&&e[0]&&!a(e[0])?"en-GB":e.find(a)||_a}var rr=()=>qt?Yc():void 0;function Ri(e,a){let r=Number(e);if(e===null||e===""||!Number.isFinite(r))return String(e);try{return new Intl.NumberFormat(Yc(),a).format(r)}catch{return String(r)}}var Bi=(e,a)=>Ri(e,{minimumFractionDigits:a,maximumFractionDigits:a}),Jc=(e,a=0)=>Ri(Number(e)/100,{style:"percent",minimumFractionDigits:a,maximumFractionDigits:a}),qc={B:v("unit|B"),KB:v("unit|KB"),MB:v("unit|MB"),GB:v("unit|GB"),TB:v("unit|TB"),PB:v("unit|PB"),KiB:v("unit|KiB"),MiB:v("unit|MiB"),GiB:v("unit|GiB"),TiB:v("unit|TiB"),"B/s":v("unit|B/s"),"KB/s":v("unit|KB/s"),"MB/s":v("unit|MB/s"),"GB/s":v("unit|GB/s")},qr=e=>qc[e]?I(qc[e]):e;var dt={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(N,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(N,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(N,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(N,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:t(N,null,t("path",{d:"M4 20h16"}),t("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:t(N,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(N,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(N,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(N,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(N,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(N,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(N,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(N,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(N,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(N,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(N,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(N,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(N,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(N,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(N,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(N,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(N,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(N,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(N,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(N,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(N,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(N,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(N,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(N,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(N,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowLeft:t(N,null,t("path",{d:"M19 12H5"}),t("path",{d:"M11 6l-6 6 6 6"})),arrowRight:t(N,null,t("path",{d:"M5 12h14"}),t("path",{d:"M13 6l6 6-6 6"})),arrowUp:t(N,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(N,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(N,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(N,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(N,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(N,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(N,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(N,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(N,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(N,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(N,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(N,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(N,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(N,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(N,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(N,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(N,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(N,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(N,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(N,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(N,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(N,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(N,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(N,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(N,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(N,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(N,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(N,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(N,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(N,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(N,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(N,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(N,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(N,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(N,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(N,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(N,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(N,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(N,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(N,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(N,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(N,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(N,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(N,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:t(N,null,t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),t("path",{d:"M9 12l2 2 4-4"})),sparkles:t(N,null,t("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),t("path",{d:"M19 3v4M17 5h4"}),t("path",{d:"M19 17v4M17 19h4"})),smartphone:t(N,null,t("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),t("path",{d:"M11 18h2"})),chat:t(N,null,t("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),t("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:t(N,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),filePen:t(N,null,t("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:t(N,null,t("path",{d:"M6 11h4"}),t("path",{d:"M8 9v4"}),t("path",{d:"M15 12h.01"}),t("path",{d:"M18 10h.01"}),t("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:t(N,null,t("circle",{cx:"6",cy:"6",r:"2.5"}),t("circle",{cx:"6",cy:"18",r:"2.5"}),t("circle",{cx:"18",cy:"8",r:"2.5"}),t("path",{d:"M6 8.5v7"}),t("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:t(N,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),t("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:t(N,null,t("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"}),t("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folder:t("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),folderOpen:t(N,null,t("path",{d:"M3 18V7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1"}),t("path",{d:"M3 18l3.2-7a1.6 1.6 0 0 1 1.5-1H21l-3 8.4a1.6 1.6 0 0 1-1.5 1.1H4.5A1.5 1.5 0 0 1 3 18z"})),folderPlus:t(N,null,t("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),t("path",{d:"M12 10.5v6M9 13.5h6"})),disc:t(N,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("circle",{cx:"12",cy:"12",r:"2.5"})),folderShare:t(N,null,t("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),t("path",{d:"M12 15v3"}),t("circle",{cx:"12",cy:"20",r:"2"}),t("path",{d:"M3 20h7M14 20h7"})),sync:t(N,null,t("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),t("path",{d:"M4 4v5h5"}),t("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),t("path",{d:"M20 20v-5h-5"})),tv:t(N,null,t("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),t("path",{d:"M17 2l-5 5-5-5"})),battery:t(N,null,t("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),t("path",{d:"M22 11v2"}),t("path",{d:"M6 11v2M10 11v2"})),eye:t(N,null,t("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),t("circle",{cx:"12",cy:"12",r:"3"})),mail:t(N,null,t("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),t("path",{d:"M3 7l9 6 9-6"})),router:t(N,null,t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"2"}),t("path",{d:"M7 16.5h.01M11 16.5h.01M16 13V9"}),t("path",{d:"M13.5 6.8a3.5 3.5 0 0 1 5 0"}),t("path",{d:"M11.4 4.4a6.6 6.6 0 0 1 9.2 0"})),wifi:t(N,null,t("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),t("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),t("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),t("circle",{cx:"12",cy:"19",r:"1"}))},_=({icon:e,size:a=16,className:r})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:r},typeof e=="string"?dt[e]:e),ut=({icon:e,tone:a,spin:r=!1,className:o=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${o}`},t(_,{icon:e,size:18,className:r?"animate-spin":void 0}));var d0=[v("Refresh"),v("Reload"),v("Delete"),v("Remove"),v("Upload"),v("Download"),v("Add"),v("Create"),v("New"),v("Edit"),v("Rename"),v("Copy"),v("Close"),v("Search"),v("Start"),v("Stop"),v("Pause"),v("Resume"),v("Clear"),v("Full screen"),v("Expand"),v("Collapse"),v("More"),v("Help"),v("Select all"),v("Done"),v("OK"),v("Open in a new tab"),v("Previous"),v("Next")];var or="blue",Xc="26 26 26",ua=[{id:"red",label:v("Red"),shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:v("Blue"),shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:v("Amber"),on:Xc,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:v("Graphite"),shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:v("Pastel Green"),on:Xc,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Zc={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},tn=e=>ua.find(a=>a.id===e),Ta=e=>`rgb(${e.shades[e.swatch||600]})`;function Gr(e,a=or,r=typeof document>"u"?null:document.documentElement){if(!r)return;let o=tn(e)||tn(a)||tn(or);Object.keys(o.shades).forEach(s=>{r.style.setProperty(`--accent-${s}`,o.shades[s])}),r.style.setProperty("--accent-on",o.on||"255 255 255"),r.style.setProperty("--accent-safe",o.safe||"22 163 74");let n=`rgb(${(o.on||"255 255 255").split(" ").join(",")})`,i=s=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${s}</svg>`)}")`;r.style.setProperty("--accent-check",i(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${n}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),r.style.setProperty("--accent-dot",i(`<circle cx='8' cy='8' r='3' fill='${n}'/>`))}function Ii(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function Fi(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}var an=[{id:"one",label:v("One UI")},{id:"corner",label:v("Corner")},{id:"simple",label:v("Simple")}],Vr="one",Qc=(e,a=Vr)=>an.some(r=>r.id===e)?e:a;function zi(e){typeof document>"u"||document.documentElement.setAttribute("data-menu",Qc(e))}function ji(e="menuStyle",a=Vr){try{return Qc(localStorage.getItem(e),a)}catch{return a}}var Kr=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],Pt=e=>Kr.indexOf(e)!==-1?`oui-tone-${e}`:"";function Ui(e="accentColor",a=or){try{let r=localStorage.getItem(e);if(r&&Zc[r]&&(r=Zc[r]),r&&tn(r))return r}catch{}return a}function Wi(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function Hi(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function at(e,a){try{localStorage.setItem(e,String(a))}catch{}}var u0=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},nr=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Yr=(e,a,r)=>e&&e[r]||Kr[(r?a.indexOf(r)+1:0)%Kr.length],p0={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},qi=({item:e})=>{let a=nr(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((r,o)=>t("span",{key:o,title:r.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${p0[r.tone]||"bg-blue-600 text-on-accent"}`},r.n>99?"99+":r.n))):null},m0="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",g0=({items:e,active:a,onSelect:r,open:o=!0,storageKey:n="sidebarCollapsedSections",footer:i,mark:s="tile",tones:l})=>{let[c,d]=k(()=>u0(n)),u=_t(b=>{d(S=>{let y=new Set(S);y.has(b)?y.delete(b):y.add(b);try{localStorage.setItem(n,JSON.stringify([...y]))}catch{}return y})},[n]),m=e.filter(b=>!b.section),p=[...new Set(e.filter(b=>b.section).map(b=>b.section))],g=b=>`oui-side-row ${b?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${b?s==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${s==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${o?"":"justify-center"}`,f=b=>t("span",{className:`w-2.5 h-2.5 rounded-full ${b.some(S=>S.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),h=b=>{let S=!b.href&&b.id===a,y=nr(b),L=t(N,null,t("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${S?s==="corner"?"text-blue-600 dark:text-blue-400":m0:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(_,{icon:b.icon,size:20}),!o&&y.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},f(y))),o&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${S?"font-semibold":"font-medium"}`},b.label),t(qi,{item:b}),b.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return b.href?t("a",{key:b.id,href:b.href,target:"_blank",rel:"noopener noreferrer",title:o?void 0:b.label,className:g(!1)},L):t("button",{key:b.id,type:"button",onClick:()=>r(b.id),title:o?void 0:b.label,"aria-current":S?"page":void 0,className:g(S)},L)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 self-start max-h-full overflow-hidden ${o?"w-64":"w-0 md:w-20"}`},t("nav",{className:"min-h-0 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&t("div",{className:`oui-side-group space-y-0.5 pb-2 ${Pt(Yr(l,p,""))}`},m.map(h)),p.map(b=>{let S=e.filter(E=>E.section===b),y=S.some(E=>E.id===a),L=o&&c.has(b)&&!y,D=`sidebar-section-${b.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:b,className:"pt-2"},o?t("button",{type:"button",onClick:()=>u(b),"aria-expanded":!L,"aria-controls":D,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(_,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${L?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},b),L&&S.some(E=>nr(E).length)&&f(S.flatMap(nr)),L&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},S.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!L&&t("div",{id:D,className:`oui-side-group space-y-0.5 ${Pt(Yr(l,p,b))}`},S.map(h)))})),o&&i&&t("div",{className:"oui-sidebar-foot shrink-0 px-6 py-3 text-center"},i))},ed=g0;var rt=1600,bt=1e3,nn=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let r=a;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}},Pe=e=>Math.round(e*10)/10,f0=e=>{let a=`M${Pe(e[0][0])} ${Pe(e[0][1])}`;for(let o=1;o<e.length-1;o+=1){let n=(e[o][0]+e[o+1][0])/2,i=(e[o][1]+e[o+1][1])/2;a+=` Q${Pe(e[o][0])} ${Pe(e[o][1])} ${Pe(n)} ${Pe(i)}`}let r=e[e.length-1];return`${a} L${Pe(r[0])} ${Pe(r[1])}`},Vi=e=>`${e} L${rt+20} ${bt+20} L-20 ${bt+20} Z`,Aa=(e,a,r,o=.55,n=7)=>{let i=nn(e),s=1<<n,l=new Array(s+1).fill(0);l[0]=i(),l[s]=i();let c=s,d=1;for(;c>1;){let g=c/2;for(let f=g;f<s;f+=c)l[f]=(l[f-g]+l[f+g])/2+(i()-.5)*d;d*=o,c=g}let u=Math.min(...l),m=Math.max(...l),p=l.map((g,f)=>[f/s*(rt+40)-20,a-(g-u)/(m-u||1)*r]);return Vi(`M${p.map(g=>`${Pe(g[0])} ${Pe(g[1])}`).join(" L")}`)},td=(e,a,r,o,n=0,i=1,s=40)=>{let l=[];for(let c=0;c<=s;c+=1){let d=c/s*(rt+40)-20;l.push([d,e+a*Math.sin(d/r*Math.PI*2+o)+n*Math.sin(d/i*Math.PI*2+o*1.7)])}return f0(l)},b0=(e,a,r,o="#fff")=>{let n=nn(e),i="";for(let s=0;s<a;s+=1){let l=n()>.92;i+=`<circle cx="${Pe(n()*rt)}" cy="${Pe(n()*r)}" r="${l?1.6:Pe(.5+n()*.7)}" fill="${o}" opacity="${Pe(.3+n()*.6)}"/>`}return i},Qr=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rt} ${bt}" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,Ea=(e,a,r=0,o=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${r}" y2="${o}">${a.map(([n,i,s=1])=>`<stop offset="${n}" stop-color="${i}" stop-opacity="${s}"/>`).join("")}</linearGradient>`,Xr=(e,a,r=.5,o=.5,n=.5)=>`<radialGradient id="${e}" cx="${r}" cy="${o}" r="${n}">${a.map(([i,s,l=1])=>`<stop offset="${i}" stop-color="${s}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,rn=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="${rt+400}" height="${bt+400}"><feGaussianBlur stdDeviation="${a}"/></filter>`,h0=()=>{let e=nn(5),a=(o,n,i,s,l)=>n+i*Math.sin(o/s*Math.PI*2+l)+i*.4*Math.sin(o/(s*.43)*Math.PI*2+l*1.7),r=(o,n,i,s,l,c,d)=>{let u="";for(let m=-20;m<rt+20;m+=d){let p=a(m,o,n,i,s),g=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+s*3))+e()*.2);u+=`<rect x="${Pe(m)}" y="${Pe(p-g)}" width="${Pe(d*.9)}" height="${Pe(g)}" fill="url(#${l})" opacity="${Pe(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return Qr(`<rect width="${rt}" height="${bt}" fill="url(#sky)"/>${b0(7,190,700)}<g opacity="0.45">${r(300,50,1300,2.4,"gv",220,9)}</g>`+r(560,110,1700,.5,"gg",380,6)+`<rect width="${rt}" height="${bt}" fill="url(#glow)"/><path d="${Aa(11,860,150,.5)}" fill="#060c18"/><path d="${Aa(12,940,90,.6)}" fill="#010308"/>`,Ea("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Ea("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Ea("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+Xr("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+rn("wide",14)+rn("fine",2))},x0=()=>Qr(`<rect width="${rt}" height="${bt}" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${Aa(21,640,230,.52)}" fill="#a05a8c"/><path d="${Aa(22,720,210,.55)}" fill="#76406f"/><path d="${Aa(23,810,190,.55)}" fill="#4d2a5a"/><path d="${Aa(24,900,160,.6)}" fill="#2a1838"/><path d="${Aa(25,980,110,.6)}" fill="#160c20"/>`,Ea("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+Xr("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),w0=()=>{let e=(a,r,o,n,i,s=1)=>`<path d="${Vi(td(a,r,o,n,r*.35,o*.37))}" fill="${i}" opacity="${s}"/>`;return Qr(`<rect width="${rt}" height="${bt}" fill="url(#sky)"/>`+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),Ea("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},y0=()=>{let e=(a,r,o,n,i)=>`<path d="${Vi(td(a,r,o,n,r*.25,o*.5,30))}" fill="${i}"/>`;return Qr(`<rect width="${rt}" height="${bt}" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>`+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),Ea("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+Xr("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},v0=()=>{let e=nn(31),a=n=>{let i=Math.pow(e(),1.5),s=bt-i*bt*.98,l=e()*(1-i*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=n?8+e()*16:1+e()*2.6;return`<circle cx="${Pe(e()*rt)}" cy="${Pe(s)}" r="${Pe(d)}" fill="${c}" opacity="${Pe((n?.18:.35)+(1-i)*.55)}"/>`},r="",o="";for(let n=0;n<26;n+=1)r+=a(!0);for(let n=0;n<260;n+=1)o+=a(!1);return Qr(`<rect width="${rt}" height="${bt}" fill="url(#bg)"/><rect width="${rt}" height="${bt}" fill="url(#heat)"/><rect width="${rt}" height="${bt}" fill="url(#core)"/><g filter="url(#bokeh)">${r}</g><g filter="url(#halo)">${o}</g>${o}`,Ea("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+Xr("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+Xr("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+rn("bokeh",9)+rn("halo",4))},k0=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,Jr=e=>({backgroundImage:k0(e()),backgroundSize:"cover",backgroundPosition:"center"}),Gi=null,N0=()=>(Gi||(Gi={aurora:Jr(h0),mountains:Jr(x0),waves:Jr(w0),dunes:Jr(y0),embers:Jr(v0)}),Gi),on=[{id:"wash",label:v("Soft wash"),className:"app-wash"},{id:"accent",label:v("Accent"),dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:v("Northern lights"),dark:!0,drawn:"aurora"},{id:"mountains",label:v("Mountains"),dark:!0,drawn:"mountains"},{id:"waves",label:v("Waves"),dark:!0,drawn:"waves"},{id:"dunes",label:v("Dunes"),drawn:"dunes"},{id:"embers",label:v("Embers"),dark:!0,drawn:"embers"},{id:"dusk",label:v("Dusk"),dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:v("Mist"),style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:v("Graphite"),dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],ad=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:N0()[e.drawn]}:e,sn=()=>on.map(ad),C0=on.map(e=>e.id),Zr="wash",ln=(e,a,r=I("Your picture"))=>e==="custom"&&a?{id:"custom",label:r,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:ad(on.find(o=>o.id===e)||on[0]),rd=e=>new Promise((a,r)=>{if(!e||!/^image\//.test(e.type)){r(new Error(I("That is not a picture.")));return}let o=URL.createObjectURL(e),n=new Image;n.onload=()=>{try{let i=Math.min(1,2560/n.naturalWidth,1600/n.naturalHeight),s=Math.max(1,Math.round(n.naturalWidth*i)),l=Math.max(1,Math.round(n.naturalHeight*i)),c=document.createElement("canvas");c.width=s,c.height=l;let d=c.getContext("2d");d.drawImage(n,0,0,s,l);let u=d.getImageData(0,0,Math.max(1,Math.round(s/4)),Math.max(1,Math.round(l/2))).data,m=0,p=0;for(let g=0;g<u.length;g+=4*16)m+=.2126*u[g]+.7152*u[g+1]+.0722*u[g+2],p+=1;a({url:c.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(i){r(i)}finally{URL.revokeObjectURL(o)}},n.onerror=()=>{URL.revokeObjectURL(o),r(new Error(I("The picture could not be read.")))},n.src=o}),od=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||C0.indexOf(a)!==-1?a:Zr}catch{return Zr}},nd=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let r=JSON.parse(a);return r&&typeof r.url=="string"&&r.url.startsWith("data:image/")?{url:r.url,dark:!!r.dark}:null}catch{return null}},Ki=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var Ue="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",ze="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",aa="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var ir=({active:e,onClick:a,icon:r,label:o,disabled:n})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:n,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(_,{icon:r,size:16}),o),cn=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),id=({label:e,active:a,onClick:r,className:o="",style:n,t:i=I})=>t("button",{type:"button",onClick:r,title:e,"aria-label":`${i("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${o} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:n}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),M0=({active:e,onClick:a,label:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},r),dn=({dark:e,setDark:a,accent:r,setAccent:o,glass:n,setGlass:i,menu:s,setMenu:l,presets:c=ua,layout:d,wallpaper:u,onDone:m,t:p=I})=>t(N,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(ir,{active:!e,onClick:()=>a(!1),icon:"sun",label:p("Light")}),t(ir,{active:e,onClick:()=>a(!0),icon:"moon",label:p("Dark")})),i&&t(N,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(ir,{active:!n,onClick:()=>i(!1),icon:"stop",label:p("Solid")}),t(ir,{active:n,onClick:()=>i(!0),icon:"layers",label:p("Glass")}))),l&&t(N,null,t(cn,null,p("Menu")),t("div",{className:"grid grid-cols-3 gap-1"},an.map(g=>t(M0,{key:g.id,active:s===g.id,onClick:()=>l(g.id),label:p(g.label)})))),d&&t(N,null,t(cn,null,p("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(ir,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:p("Classic")}),t(ir,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:p("Desktop")})),!d.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},p("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},c.map(g=>{let f=g.id===r;return t("button",{key:g.id,type:"button",onClick:()=>o(g.id),title:p(g.label),"aria-label":p(g.label),"aria-pressed":f,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${f?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Ta(g)}})})),u&&t(N,null,t(cn,null,p("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},sn().map(g=>t(id,{key:g.id,label:p(g.label),t:p,active:u.id===g.id,onClick:()=>u.set(g.id),className:g.className,style:g.style})),u.custom&&t(id,{label:u.customLabel||p("Your picture"),t:p,active:u.id==="custom",onClick:()=>u.set("custom"),style:{backgroundImage:`url("${u.custom.url}")`}}),t("button",{type:"button",onClick:()=>{m&&m(),u.choose()},title:p("Choose a picture from this computer"),"aria-label":p("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(_,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},p("Your own\u2026")))),u.custom&&t("button",{type:"button",onClick:u.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(_,{icon:"trash",size:14}),p("Remove your picture"))),Vc()&&t("label",{className:"grid gap-1.5"},t(cn,null,p("Language")),t("select",{className:Ue,value:Gc(),onChange:g=>Kc(g.currentTarget.value)},t("option",{value:""},p("Automatic")),Zo.map(g=>t("option",{key:g.code,value:g.code,lang:g.code},g.name))))),S0=e=>{let{dark:a}=e,r=e.t||I,[o,n]=k(!1),i=z(null);return V(()=>{if(!o)return;let s=c=>{i.current&&!i.current.contains(c.target)&&n(!1)},l=c=>{c.key==="Escape"&&n(!1)};return document.addEventListener("mousedown",s),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",s),document.removeEventListener("keydown",l)}},[o]),t("div",{className:"relative",ref:i},t("button",{type:"button",onClick:()=>n(!o),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":r("Appearance"),"aria-haspopup":"true","aria-expanded":o,title:r("Appearance")},t(_,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),o&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":r("Appearance")},t(dn,{...e,onDone:()=>n(!1)})))},sr=S0;var ra=(e,a,r)=>{V(()=>{if(!e)return;let o=i=>{r.some(s=>s.current&&s.current.contains(i.target))||a(!1)},n=i=>{i.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",n),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",n)}},[e])},$0=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},sd="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",_0=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,Yi=({icon:e,tone:a,onClick:r,children:o})=>t("button",{type:"button",role:"menuitem",onClick:r,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(_,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),o),T0=({account:e,theme:a,t:r=I})=>{let[o,n]=k(!1),[i,s]=k("main"),l=z(null);ra(o,n,[l]);let c=e.items||[],d=c.filter(h=>h.tone!=="danger"),u=c.filter(h=>h.tone==="danger"),m=e.initials||$0(e.name),p=a&&(a.presets||ua).find(h=>h.id===a.accent),g=h=>()=>{n(!1),h.onClick&&h.onClick()},f=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:l},t("button",{type:"button",onClick:()=>{s("main"),n(!o)},"aria-haspopup":"true","aria-expanded":o,"aria-label":(e.label||r("Account"))+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${sd} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(_,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),o&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${sd} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),i==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":r("Appearance")},t("button",{type:"button",onClick:()=>s("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(_,{icon:"chevronLeft",size:16,className:"text-gray-400"}),r("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(dn,{...a,t:r,onDone:()=>n(!1)}))):t(N,null,a&&t(Yi,{icon:a.dark?"moon":"sun",onClick:()=>s("look")},t("span",{className:"flex-1"},r("Appearance")),p&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:Ta(p)}}),t(_,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&f,d.map(h=>t(Yi,{key:h.label,icon:h.icon,onClick:g(h)},t("span",{className:"flex-1"},h.label),t(_0,{n:h.count}))),u.length>0&&(a||d.length>0)&&f,u.map(h=>t(Yi,{key:h.label,icon:h.icon,tone:"danger",onClick:g(h)},h.label)))))},Ji=T0;var un=[{label:v("Developed by"),name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:v("Designed by"),name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Xi=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),A0=({compact:e=!1,extra:a=[],className:r=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${r}`},t("span",{className:"block whitespace-nowrap"},Qo(I("One UI by {name}"),{name:t(Xi,{...un[0]})})),t("span",{className:"block whitespace-nowrap"},Qo(I("Designed by {name}"),{name:t(Xi,{...un[1]})}))):t("div",{className:`space-y-3 text-sm ${r}`},[...a,...un].map(o=>t("div",{key:o.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},I(o.label)),o.href?t(Xi,{...o}):t("span",{className:"text-gray-900 dark:text-white text-right"},o.name)))),La=A0;var E0=3e3,L0=3;var ld=0,Gt=[],Zi=new Set,cd=()=>Zi.forEach(e=>e(Gt)),pn=e=>{let a=Gt.length;Gt=Gt.filter(r=>r.id!==e),Gt.length!==a&&cd()},we=(e,a="success")=>{if(e==null||e===""||e===!1)return;ld+=1;let r=ld;Gt=Gt.filter(o=>o.message!==e),Gt=[...Gt,{id:r,message:e,kind:a}].slice(-L0),cd(),setTimeout(()=>pn(r),E0)},Qi=e=>(Zi.add(e),e(Gt),()=>Zi.delete(e));var D0="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",dd={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},O0={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var P0=e=>({inset:e==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),R0=({position:e="bottom",top:a=!1,className:r="",children:o})=>{let[n,i]=k([]),s=z(null);V(()=>Qi(i),[]);let l=[].concat(o).filter(Boolean).length,c=n.length+l;return V(()=>{let d=s.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let u=d.matches(":popover-open");c&&!u&&d.showPopover(),!c&&u&&d.hidePopover()}catch{}},[c,a]),t("div",{ref:s,popover:a?"manual":void 0,style:a?{...P0(e),display:c?void 0:"none"}:void 0,className:`fixed inset-x-0 ${e==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${r}`,role:"status","aria-live":"polite"},o,n.map(d=>{let u=dd[d.kind]||dd.success;return t("button",{key:d.id,type:"button",onClick:()=>pn(d.id),className:`${D0} max-w-[min(36rem,100%)] ${O0[e]}`},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${u.tone}`},t(_,{icon:u.icon,size:13})),t("span",{className:"min-w-0"},d.message))}))},es=()=>{let[e,a]=k("");return[e,o=>{if(o&&typeof o=="object"&&!Array.isArray(o)&&"ok"in o){o.ok?(we(o.text),a("")):a(o);return}o&&we(o),a("")}]},eo=R0;var lr={viewer:null,player:null},ts=new Set,B0=()=>ts.forEach(e=>e(lr)),cr=e=>{lr={...lr,...e},B0()},I0=new Set(["image","video","audio"]),mn=(e,a=0)=>{let r=e||[],o=r[Math.min(Math.max(0,a),r.length-1)],n=r.filter(s=>s&&s.url&&I0.has(s.kind));if(!n.length)return;let i=n.includes(o)?o:n[0];if(i.kind==="audio"){let s=n.filter(l=>l.kind==="audio");cr({player:{queue:s,index:s.indexOf(i),started:Date.now()}})}else{let s=n.filter(l=>l.kind!=="audio");cr({viewer:{items:s,index:s.indexOf(i)}})}},dr=e=>{let a=lr.viewer;!a||a.items.length<2||cr({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},to=e=>{let a=lr.player;if(!a)return;let r=a.index+e;r<0||r>=a.queue.length||cr({player:{...a,index:r,started:Date.now()}})},ao=()=>cr({viewer:null}),as=()=>cr({player:null}),ro=e=>(ts.add(e),e(lr),()=>ts.delete(e));var F0={of:(e,a)=>I("{n} of {total}",{n:e,total:a}),download:v("Download"),close:v("Close"),previous:v("Previous"),next:v("Next")},gn="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",z0=({text:e,className:a=""})=>{let r={...Oe(F0),...e},[o,n]=k(null);if(V(()=>ro(c=>n(c.viewer)),[]),V(()=>{if(!o)return;let c=u=>{u.key==="Escape"?(u.stopPropagation(),ao()):u.key==="ArrowRight"?dr(1):u.key==="ArrowLeft"&&dr(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",c,!0)}},[!!o]),!o)return null;let i=o.items[o.index],s=o.items.length>1,l=c=>{c.target===c.currentTarget&&ao()};return t("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":i.name,onClick:l},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},i.name),s&&t("div",{className:"text-xs text-white/60 tabular-nums"},r.of(o.index+1,o.items.length))),t("a",{className:gn,href:i.download||i.url,download:i.name,title:r.download,"aria-label":r.download},t(_,{icon:"download",size:18})),t("button",{type:"button",className:gn,onClick:ao,title:r.close,"aria-label":r.close},t(_,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:l},i.kind==="video"?t("video",{key:i.url,src:i.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:i.url,src:i.url,alt:i.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),s&&t("button",{type:"button",className:`${gn} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>dr(-1),title:r.previous,"aria-label":r.previous},t(_,{icon:"chevronLeft",size:22})),s&&t("button",{type:"button",className:`${gn} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>dr(1),title:r.next,"aria-label":r.next},t(_,{icon:"chevronRight",size:22}))))},ud=z0;var j0={player:v("Music player"),of:(e,a)=>I("{n} of {total}",{n:e,total:a}),previous:v("Previous"),play:v("Play"),pause:v("Pause"),next:v("Next"),close:v("Close"),position:v("Position")},pd=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,rs="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",U0=({text:e,className:a=""})=>{let r={...Oe(j0),...e},[o,n]=k(null),[i,s]=k(!1),[l,c]=k(0),[d,u]=k(0),m=z(null);V(()=>ro(h=>n(h.player)),[]);let p=o?o.queue[o.index]:null;if(V(()=>{let h=m.current;!h||!p||(c(0),u(0),h.src=p.url,h.play().catch(()=>s(!1)))},[p&&p.url,o&&o.started]),!o||!p)return null;let g=o.queue.length,f=()=>{let h=m.current;h&&(h.paused?h.play().catch(()=>{}):h.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":r.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>s(!0),onPause:()=>s(!1),onTimeUpdate:h=>c(h.currentTarget.currentTime),onLoadedMetadata:h=>u(h.currentTarget.duration),onDurationChange:h=>u(h.currentTarget.duration),onEnded:()=>{o.index+1<g?to(1):s(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(_,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},pd(l)," / ",pd(d),g>1&&` \xB7 ${r.of(o.index+1,g)}`)),t("button",{type:"button",className:rs,onClick:()=>to(-1),disabled:o.index===0,title:r.previous,"aria-label":r.previous},t(_,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:f,title:i?r.pause:r.play,"aria-label":i?r.pause:r.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(_,{icon:i?"pause":"start",size:16})),t("button",{type:"button",className:rs,onClick:()=>to(1),disabled:o.index+1>=g,title:r.next,"aria-label":r.next},t(_,{icon:"chevronRight",size:16})),t("button",{type:"button",className:rs,onClick:()=>{m.current&&m.current.pause(),as()},title:r.close,"aria-label":r.close},t(_,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":r.position,onInput:h=>{let b=Number(h.currentTarget.value);m.current&&(m.current.currentTime=b),c(b)}}))},md=U0;var z1=Ot(null);var W0=Ot(null);var H0=()=>{let e=[],a=new Set,r=()=>a.forEach(o=>o());return{set:(o,n)=>{let i=e.findIndex(s=>s.key===o);if(i===-1)e=[...e,{key:o,node:n}];else{if(e[i].node===n)return;e=e.map(s=>s.key===o?{key:o,node:n}:s)}r()},drop:o=>{e=e.filter(n=>n.key!==o),r()},get:()=>e,subscribe:o=>(a.add(o),()=>a.delete(o))}},gd=(e,a)=>{let[r,o]=k(()=>a(e));return Me(()=>{let n=()=>o(()=>a(e));return n(),e.subscribe(n)},[e]),r},q0=e=>e.get().length>0,G0=e=>e.get(),V0=e=>gd(e,q0),K0=({slot:e})=>t(N,null,gd(e,G0).map(a=>t(N,{key:a.key},a.node)));var fd=({width:e,page:a,wideAt:r=860,railAt:o=600,pageRef:n,pageClass:i="",children:s})=>{let[l]=k(H0),c=V0(l),[d,u]=k("list"),m=e>=r?"wide":e>=o?"rail":"drill",p=m==="drill";return t(W0.Provider,{value:{slot:l,page:a,win:!0,drill:p,show:u}},t("div",{className:"oui-wcols","data-size":m,"data-list":c?"1":"0","data-view":p&&c?d:"all"},t("nav",{className:`oui-wcol scrollbar-thin ${Pt(a&&a.tone)}`,"aria-label":a&&a.label},t(K0,{slot:l})),t("div",{ref:n,className:`oui-win-page ${i}`},p&&c&&t("div",{className:"oui-wback"},t("button",{type:"button",onClick:()=>u("list"),className:"oui-back-btn"},t(_,{icon:dt.chevronLeft,size:18}),a&&a.label)),s)))},Y0=["blue","green","red","amber","violet","gray"],J0=e=>`oui-hue-${Y0.indexOf(e)!==-1?e:"gray"}`,bd=({icon:e,hue:a,size:r="md",html:o,children:n})=>t("span",{className:`oui-glyph-tile oui-glyph-${r} ${J0(a)}`,"aria-hidden":"true"},o?t("span",{className:"oui-glyph-html",dangerouslySetInnerHTML:{__html:o}}):n||(e?t(_,{icon:e,size:r==="lg"?18:15}):null));var hd=e=>{let a=e.currentTarget.classList.contains("oui-col-bar"),r=a&&e.key==="ArrowRight"?"ArrowDown":a&&e.key==="ArrowLeft"?"ArrowUp":e.key;if(["ArrowDown","ArrowUp","Home","End"].indexOf(r)===-1)return;let o=[...e.currentTarget.querySelectorAll("[data-oui-row]")].filter(s=>s.offsetParent!==null);if(!o.length)return;let n=o.indexOf(document.activeElement),i=n;r==="ArrowDown"&&(i=n<0?0:Math.min(o.length-1,n+1)),r==="ArrowUp"&&(i=n<0?0:Math.max(0,n-1)),e.key==="Home"&&(i=0),e.key==="End"&&(i=o.length-1),e.preventDefault(),o[i].focus()};var fn=Ot(!1);var no=420,io=260,bn=6,hn=48,xd=120,os=(e,a)=>{let r=a.w,o=a.h,n=Math.round(r/2),i=Math.round(o/2);switch(e.snap){case"max":return{x:0,y:0,w:r,h:o};case"left":return{x:0,y:0,w:n,h:o};case"right":return{x:n,y:0,w:r-n,h:o};case"tl":return{x:0,y:0,w:n,h:i};case"tr":return{x:n,y:0,w:r-n,h:i};case"bl":return{x:0,y:i,w:n,h:o-i};case"br":return{x:n,y:i,w:r-n,h:o-i};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},so=(e,a)=>{let r=Math.max(no,Math.min(e.w,a.w)),o=Math.max(io,Math.min(e.h,a.h));return{w:r,h:o,x:Math.max(xd-r,Math.min(e.x,a.w-xd)),y:Math.max(0,Math.min(e.y,a.h-40))}},oo="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",xn="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",X0=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],Z0=({win:e,app:a,z:r,focused:o,area:n,areaRef:i,text:s,onFocus:l,onChange:c,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:g,onHelp:f,titleExtra:h,onTitleMenu:b,glyph:S,children:y})=>{let L=z(null),D=z(null),E=z(null),q=z(0),$=os(e,n),J=Q=>{q.current||(q.current=requestAnimationFrame(()=>{q.current=0;let ee=E.current;!ee||!Q.next||(ee.style.left=`${Q.next.x}px`,ee.style.top=`${Q.next.y}px`,ee.style.width=`${Q.next.w}px`,ee.style.height=`${Q.next.h}px`)}))},M=()=>{q.current&&(cancelAnimationFrame(q.current),q.current=0)};V(()=>M,[]);let W=Q=>{let ee=D.current;if(!ee||Q.ctrlKey||ee.contains(Q.target)||Q.target.closest&&Q.target.closest(".oui-wcol"))return;let Ae=Q.deltaMode===1?16:Q.deltaMode===2?ee.clientHeight:1;ee.scrollBy({top:Q.deltaY*Ae,left:Q.deltaX*Ae}),Q.preventDefault()},B=Q=>{let ee=i.current?i.current.getBoundingClientRect():{left:0,top:0};return{x:Q.clientX-ee.left,y:Q.clientY-ee.top}},j=Q=>{let ee=Q.x<=bn,Ae=Q.x>=n.w-bn,Ee=Q.y<=bn,he=Q.y>=n.h-bn,$e=Q.x<=hn,_e=Q.x>=n.w-hn,ge=Q.y<=hn,Ge=Q.y>=n.h-hn;return ee&&ge||Ee&&$e?"tl":Ae&&ge||Ee&&_e?"tr":ee&&Ge||he&&$e?"bl":Ae&&Ge||he&&_e?"br":Ee?"max":ee?"left":Ae?"right":null},ae=Q=>{if(!(Q.button!==0||Q.target.closest("button"))){l(),L.current={kind:"move",start:B(Q),rect:$,moved:!1,snapped:!!e.snap,snap:null};try{Q.currentTarget.setPointerCapture(Q.pointerId)}catch{}}},ue=Q=>{let ee=L.current;if(!ee||ee.kind!=="move")return;let Ae=B(Q),Ee=Ae.x-ee.start.x,he=Ae.y-ee.start.y,$e=!1;if(!ee.moved){if(Math.abs(Ee)+Math.abs(he)<4)return;if(ee.moved=!0,g(!0),ee.snapped){let Ge=(ee.start.x-ee.rect.x)/ee.rect.w;ee.rect={x:Math.round(ee.start.x-Ge*e.w),y:0,w:e.w,h:e.h},ee.snapped=!1,$e=!0}}let _e=so({...ee.rect,x:ee.rect.x+Ee,y:ee.rect.y+he},n),ge=j(Ae);ge!==ee.snap&&(ee.snap=ge,p(ge)),ee.next={x:_e.x,y:_e.y,w:_e.w,h:_e.h},$e?c({...ee.next,snap:void 0}):J(ee)},F=()=>{let Q=L.current;L.current=null,!(!Q||!Q.moved)&&(M(),g(!1),p(null),(Q.next||Q.snap)&&c({...Q.next||{},snap:Q.snap||void 0}))},H=Q=>ee=>{if(ee.button===0){ee.stopPropagation(),l(),L.current={kind:"size",dir:Q,start:B(ee),rect:$},g(!0);try{ee.currentTarget.setPointerCapture(ee.pointerId)}catch{}}},Y=Q=>{let ee=L.current;if(!ee||ee.kind!=="size")return;let Ae=B(Q),Ee=Ae.x-ee.start.x,he=Ae.y-ee.start.y,{x:$e,y:_e,w:ge,h:Ge}=ee.rect;ee.dir.includes("e")&&(ge=Math.min(Math.max(no,ee.rect.w+Ee),n.w-$e)),ee.dir.includes("s")&&(Ge=Math.min(Math.max(io,ee.rect.h+he),n.h-_e)),ee.dir.includes("w")&&(ge=Math.max(no,ee.rect.w-Ee),$e=ee.rect.x+ee.rect.w-ge,$e<0&&(ge+=$e,$e=0)),ee.dir.includes("n")&&(Ge=Math.max(io,ee.rect.h-he),_e=ee.rect.y+ee.rect.h-Ge,_e<0&&(Ge+=_e,_e=0)),ee.next={x:$e,y:_e,w:ge,h:Ge},J(ee)},re=()=>{let Q=L.current;Q&&(L.current=null,M(),g(!1),Q.next&&c({...Q.next,snap:void 0}))},xe=e.snap==="max";return t("section",{ref:E,"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${$.x}px`,top:`${$.y}px`,width:`${$.w}px`,height:`${$.h}px`,zIndex:r,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:W,className:`absolute flex flex-col overflow-clip oui-win ${xe?"":"rounded-2xl"} ${o?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:ae,onPointerMove:ue,onPointerUp:F,onPointerCancel:F,onDblClick:Q=>{Q.target.closest("button")||m()},onContextMenu:b},t("div",{className:`flex items-center gap-2 min-w-0 ${o?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},S(a,14)),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},h&&h(`${oo} ${xn}`),f&&t("button",{type:"button",className:`${oo} ${xn} text-[13px] font-semibold`,onClick:f,"aria-label":s.help,title:s.help},"?"),t("button",{type:"button",className:`${oo} ${xn}`,onClick:u,"aria-label":s.minimize,title:s.minimize},t(_,{icon:"minimize",size:14})),t("button",{type:"button",className:`${oo} ${xn}`,onClick:m,"aria-label":xe?s.restore:s.maximize,title:xe?s.restore:s.maximize},t(_,{icon:xe?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${oo} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":s.close,title:s.close},t(_,{icon:"close",size:15})))),t(fd,{width:$.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:D,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},t(fn.Provider,{value:!0},y)),!xe&&X0.map(([Q,ee])=>t("div",{key:Q,className:`absolute ${ee}`,onPointerDown:H(Q),onPointerMove:Y,onPointerUp:re,onPointerCancel:re})))},wd=Z0;var ur="application/x-oneui-app",Q0=["max","left","right","tl","tr","bl","br"],eg=["sm","md","lg"],wn=e=>typeof e=="number"&&Number.isFinite(e)?e:null,yd=e=>{if(!e||typeof e.id!="string")return null;let a=wn(e.x),r=wn(e.y),o=wn(e.w),n=wn(e.h);if(a===null||r===null||o===null||n===null)return null;let i={id:e.id,x:a,y:r,w:o,h:n,min:!!e.min};return Q0.indexOf(e.snap)!==-1&&(i.snap=e.snap),i},ns=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,tg=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),vd=(e,a)=>{let r=tg(a);try{let o=localStorage.getItem(e);if(!o)return r;let n=JSON.parse(o);if(!n||typeof n!="object")return r;let i=Array.isArray(n.wins)?n.wins.map(yd).filter(Boolean):[],s=i.map(m=>m.id),l=(ns(n.stack)||[]).filter(m=>s.indexOf(m)!==-1);s.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};n.geo&&typeof n.geo=="object"&&Object.keys(n.geo).forEach(m=>{let p=yd({id:m,...n.geo[m]});p&&(c[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};n.names&&typeof n.names=="object"&&Object.keys(n.names).forEach(m=>{typeof n.names[m]=="string"&&n.names[m].trim()&&(d[m]=n.names[m].slice(0,40))});let u={};return n.iconPos&&typeof n.iconPos=="object"&&Object.keys(n.iconPos).forEach(m=>{let p=n.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:i,stack:l,shortcuts:ns(n.shortcuts)||r.shortcuts,geo:c,pinned:ns(n.pinned)||[],names:d,iconSize:eg.indexOf(n.iconSize)!==-1?n.iconSize:"md",hideIcons:!!n.hideIcons,pinnedNames:n.pinnedNames!==!1,autoArrange:n.autoArrange!==!1,iconPos:u}}catch{return r}},kd=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:r,x:o,y:n,w:i,h:s,min:l,snap:c})=>({id:r,x:o,y:n,w:i,h:s,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var ag=({start:e,end:a,onContextMenu:r,className:o="",children:n})=>t("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${o}`},t("div",{className:"relative shrink-0 min-w-0"},e),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:r},n),t("div",{className:"flex items-center gap-1.5 shrink-0"},a)),Nd=ag;var rg="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",Cd={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},Md={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},yn=Ot(!1),og=e=>$t(e).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),ng=e=>typeof e.props?.className=="string"?jr(e,{className:e.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):e,ig=({children:e,variant:a="primary",size:r="sm",icon:o,iconOnly:n=!1,keepLabel:i=!1,gap:s=!0,spin:l=!1,iconSize:c,className:d="",...u})=>{let m=da(yn),p=z(!1),g=$t(e),f=o?[]:g.filter(q=>q&&typeof q=="object"),h=o?[typeof o=="string"?dt[o]:o]:f.map(q=>q.props?.icon).map(q=>typeof q=="string"?dt[q]:q),b=og(e);typeof m=="function"&&h.length&&h.every(Boolean)&&!h.includes(dt.spinner)&&(p.current=h.every(q=>m(q,b)));let S=!n&&!i&&!!m&&!!b&&(typeof m=="function"?p.current:h.length>0),y=n||S,L={};S?(L["aria-label"]=u["aria-label"]||b,L.title=u.title||b):n&&typeof e=="string"&&(L["aria-label"]=u["aria-label"]||e,L.title=u.title||e);let D=c||(y?r==="xs"?14:16:r==="xs"?12:14),E=S||n&&r==="sm"?"h-7 px-2 text-sm":`${Md[r]||Md.sm} ${n?r==="xs"?"px-1.5!":"px-2!":""}`;return t("button",{type:"button",className:`${rg} ${s?"gap-1.5":""} ${Cd[a]||Cd.primary} ${E} ${d}`,...u,...L},o&&t(_,{icon:o,size:D,className:l?"shrink-0 animate-spin":"shrink-0"}),S?f.map(ng):!n&&e)},U=ig;var is=e=>{let a=e&&e.closest?e.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-e.getBoundingClientRect().bottom+8)):8},sg=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),r=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(r&&r.firstDay)return r.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},lg=(e,a)=>{let r=new Date(e.getFullYear(),e.getMonth(),1);r.setDate(1-(r.getDay()-a+7)%7);let o=[],n=new Date(r);do{let i=[];for(let s=0;s<7;s+=1)i.push(new Date(n)),n.setDate(n.getDate()+1);o.push(i)}while(n.getMonth()===e.getMonth());return o},Sd=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),$d={today:v("Today"),previousMonth:v("Previous month"),nextMonth:v("Next month"),clockSettings:v("Date and time settings")},vn=({now:e,text:a,locale:r=rr(),firstDay:o,day:n,onDay:i,marks:s,onMonth:l})=>{let c={...Oe($d),...a},[d,u]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),m=lg(d,o===void 0?sg():o),p=m[0].map(b=>b.toLocaleDateString(r,{weekday:"short"})),g=b=>u(new Date(d.getFullYear(),d.getMonth()+b,1)),f=d.getFullYear()===e.getFullYear()&&d.getMonth()===e.getMonth(),h=d.toLocaleDateString(r,{month:"long",year:"numeric"});return V(()=>{if(!l)return;let b=new Date(m[m.length-1][6]);b.setDate(b.getDate()+1),l(m[0][0],b)},[m[0][0].getTime()]),t(N,null,t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},h.charAt(0).toLocaleUpperCase(r)+h.slice(1)),t("div",{className:"flex items-center gap-1"},!f&&t(U,{variant:"secondary",icon:"calendar",onClick:()=>{u(new Date(e.getFullYear(),e.getMonth(),1)),i&&i(new Date(e.getFullYear(),e.getMonth(),e.getDate()))}},c.today),t(U,{variant:"secondary",onClick:()=>g(-1),"aria-label":c.previousMonth,title:c.previousMonth},t(_,{icon:"chevronLeft",size:14})),t(U,{variant:"secondary",onClick:()=>g(1),"aria-label":c.nextMonth,title:c.nextMonth},t(_,{icon:"chevronRight",size:14})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},p.map((b,S)=>t("span",{key:`h${S}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},b)),m.flat().map(b=>{let S=Sd(b,e),y=`relative py-1.5 text-sm tabular-nums rounded-lg ${S?"bg-blue-600 text-on-accent font-semibold":b.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,L=b.toLocaleDateString(r,{day:"numeric"});if(!i)return t("span",{key:b.toISOString(),className:y},L);let D=!!n&&Sd(b,n);return t("button",{key:b.toISOString(),type:"button",onClick:()=>i(b),"aria-pressed":D,className:`${y} ${D&&!S?"ring-2 ring-blue-500 ring-inset":""} ${S?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},L,s&&s(b)&&t("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${S?"bg-on-accent":"bg-blue-500"}`}))})))},ss=({text:e,onSettings:a,locale:r=rr(),time:o,firstDay:n,note:i,calendar:s,children:l,onOpen:c})=>{let d={...Oe($d),...e},[u,m]=k(()=>new Date),[p,g]=k(!1),[f,h]=k(8),b=z(null);ra(p,g,[b]),V(()=>{let D=setInterval(()=>m(new Date),15e3);return()=>clearInterval(D)},[]);let S=o||{hour:"2-digit",minute:"2-digit"},y=u.toLocaleDateString(r,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),L=p&&i?i(u):null;return t("div",{className:"relative",ref:b},t("button",{type:"button",onClick:()=>{m(new Date),h(is(b.current)),!p&&c&&c(),g(!p)},"aria-haspopup":"true","aria-expanded":p,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${p?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:y},u.toLocaleTimeString(r,S)),p&&t("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${f}px`}},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},u.toLocaleTimeString(r,S)),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},y),L&&t("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},L),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(vn,{now:u,text:d,locale:r,firstDay:n,...s}),typeof l=="function"?l({close:()=>g(!1)}):l),a&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(U,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{g(!1),a()}},d.clockSettings))))};var cg=(e,a)=>{let r=[],o=e.filter(n=>!n.section);return o.length&&r.push({name:"",label:a,apps:o}),e.forEach(n=>{if(!n.section)return;let i=r.find(s=>s.name===n.section);i||(i={name:n.section,label:n.sectionLabel||n.section,apps:[]},r.push(i)),i.apps.push(n)}),r},ls=(e,a)=>t(_,{icon:e.icon,size:a}),cs=e=>e.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",ds=(e,a)=>e.color?{background:`linear-gradient(135deg, ${e.color}b3, ${e.color})`,...a?{boxShadow:`0 4px 10px -3px ${e.color}66`}:{}}:void 0,dg=({apps:e,text:a,glyph:r,onOpen:o,onContextMenu:n,appMenu:i,onClose:s,footer:l,gap:c=8})=>{let[d,u]=k(""),m=z(null);V(()=>{m.current&&m.current.focus()},[]);let p=d.trim().toLowerCase(),g=p?e.filter(b=>`${b.label} ${b.words||""} ${b.subtitle||""} ${b.sectionLabel||b.section||""}`.toLowerCase().includes(p)):e.filter(b=>!b.unlisted),f=p?[{name:"results",label:a.results,apps:g}]:cg(g,a.apps),h=b=>t("button",{key:b.id,type:"button",onClick:()=>o(b.id),onContextMenu:b.href?void 0:n(i(b.id,"launcher")),draggable:!b.href,onDragStart:S=>{S.dataTransfer.effectAllowed="copyMove",S.dataTransfer.setData(ur,b.id),S.dataTransfer.setData("text/plain",b.label),setTimeout(s,0)},title:b.subtitle||b.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:`relative w-11 h-11 rounded-2xl ${cs(b)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:ds(b,!0)},r(b,22),b.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},b.label));return t("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${c}px`}},t("div",{className:"relative mb-2"},t(_,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:m,type:"search",value:d,onInput:b=>u(b.currentTarget.value),onKeyDown:b=>{b.key==="Enter"&&g.length&&o(g[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},f.map(b=>t("div",{key:b.name,className:"pt-1"},t("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${b.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:b.apps[0]?.color&&b.name!=="results"?{color:b.apps[0].color}:void 0},b.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},b.apps.map(h)))),!g.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),l&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},l))},ug=({apps:e,wins:a,focusedId:r,title:o,logo:n,text:i,clock:s,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:g,pinnedNames:f,onBarMenu:h,onClosePill:b,onShowDesktop:S,tray:y,footer:L,glyph:D=ls,brand:E})=>{let[q,$]=k(!1),[J,M]=k(8),W=z(null);ra(q,$,[W]);let B=H=>e.find(Y=>Y.id===H),j=H=>Y=>{let re=Y.currentTarget.closest("header");H({clientX:Y.clientX,clientY:re?re.getBoundingClientRect().bottom+4:Y.clientY,preventDefault:()=>Y.preventDefault(),stopPropagation:()=>Y.stopPropagation()})},ae=(g||[]).filter(B).concat(a.map(H=>H.id).filter(H=>(g||[]).indexOf(H)===-1)),ue=()=>{M(is(W.current)),$(!q)},F=t("div",{ref:W,className:"relative"},E?E({open:q,onClick:ue,title:i.apps}):t("button",{type:"button",onClick:ue,"aria-haspopup":"true","aria-expanded":q,title:i.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${q?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof n=="string"?t("img",{src:n,alt:"",className:"h-7 w-7 rounded-lg"}):n,o&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},o),t(_,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),q&&t(dg,{apps:e,text:i,glyph:D,appMenu:m,onContextMenu:p,onOpen:H=>{$(!1),c(H)},onClose:()=>$(!1),footer:L,gap:J}));return t(Nd,{start:F,onContextMenu:h,end:t(N,null,y,s&&t(ss,{text:i,onSettings:l}),S&&t("button",{type:"button",onClick:S,title:i.showDesktop,"aria-label":i.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(_,{icon:"showDesktop",size:18})))},ae.map(H=>{let Y=B(H);if(!Y)return null;let re=a.find(Q=>Q.id===H),xe=re&&H===r&&!re.min;return re?t("button",{key:H,type:"button",onClick:()=>d(H),onMouseDown:Q=>{Q.button===1&&Q.preventDefault()},onAuxClick:Q=>{Q.button===1&&(Q.preventDefault(),b(H))},onContextMenu:j(u(H)),title:i.closeHint(Y.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${xe?"panel shadow-sm text-gray-900 dark:text-white":re.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${xe?"text-blue-600 dark:text-blue-400":""}`},D(Y,16)),t("span",{className:"max-w-[10rem] truncate"},Y.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${xe?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:H,type:"button",onClick:()=>c(H),onContextMenu:j(u(H)),title:Y.label,"aria-label":Y.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${f?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},f?t(N,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},D(Y,16)),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},Y.label)):D(Y,17))}))},_d=ug;var pg=64,ps="rounded-xl panel panel-menu shadow-xl p-1",Td="min-w-44 w-max max-w-72",mg="min-w-44 w-max max-w-[22rem]",Ad=(e,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${e.disabled?"text-gray-400 dark:text-gray-600":e.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,gg=e=>(e||[]).some(a=>a&&(a.icon||a.checked!==void 0)),Ed=({item:e,column:a})=>a?t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(_,{icon:"check",size:16}):e.icon&&t(_,{icon:e.icon,size:16})):null,ms=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),gs=(e,a)=>{let r=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let o=ms(r);if(!o.length)return;let n=o.indexOf(document.activeElement);(e.key==="ArrowDown"?o[(n+1)%o.length]:o[(n-1+o.length)%o.length]).focus()},fg=({item:e,onPick:a,column:r})=>{let[o,n]=k(!1),[i,s]=k({left:!1,up:!1}),l=z(null),c=z(null),d=z(null),u=g=>{if(clearTimeout(d.current),!o&&l.current){let f=l.current.getBoundingClientRect(),h=e.items.filter(Boolean).length;s({left:f.right+360>window.innerWidth,up:f.top+h*34+16>window.innerHeight})}n(g?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>n(!1),180)};V(()=>()=>clearTimeout(d.current),[]),V(()=>{if(o!=="focus"||!c.current)return;let g=ms(c.current)[0];g&&g.focus()},[o]);let p=()=>{n(!1),l.current?.querySelector("button")?.focus()};return t("div",{ref:l,className:"relative",onMouseEnter:()=>u(!1),onMouseLeave:m},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!o,disabled:e.disabled,title:e.title,className:Ad(e,o),onClick:()=>o?n(!1):u(!0),onKeyDown:g=>{g.key==="ArrowRight"&&(g.preventDefault(),g.stopPropagation(),u(!0))}},t(Ed,{item:e,column:r}),t("span",{className:"truncate flex-1"},e.label),t(_,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),o&&!e.disabled&&t("div",{ref:c,role:"menu","aria-label":e.label,className:`absolute z-10 ${mg} ${ps} ${i.left?"right-full mr-1":"left-full ml-1"} ${i.up?"bottom-0":"-top-1"}`,onKeyDown:g=>gs(g,p)},t(fs,{items:e.items,onPick:a})))},fs=({items:e,onPick:a,column:r=gg(e)})=>t(N,null,e.filter(Boolean).map((o,n)=>{if(o==="separator")return t("div",{key:`sep${n}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(o.items)return t(fg,{key:o.label,item:o,onPick:a,column:r});let i=o.checked!==void 0;return t("button",{key:o.label,type:"button",role:i?"menuitemcheckbox":"menuitem","aria-checked":i?!!o.checked:void 0,disabled:o.disabled,title:o.title,className:Ad(o),onClick:()=>{o.stay||a(),o.onClick&&o.onClick()}},t(Ed,{item:o,column:r}),t("span",{className:"truncate"},o.label))})),Ld=(e,a,r,o)=>{V(()=>{if(!e)return;let n=l=>{a.current&&l.target instanceof Node&&a.current.contains(l.target)||r()},i=l=>{a.current&&!a.current.contains(l.target)&&r()},s=l=>{l.key==="Escape"&&(l.preventDefault(),r())};return document.addEventListener("pointerdown",i,!0),document.addEventListener("keydown",s),o&&(document.addEventListener("scroll",n,!0),window.addEventListener("resize",n),window.addEventListener("blur",n)),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("keydown",s),o&&(document.removeEventListener("scroll",n,!0),window.removeEventListener("resize",n),window.removeEventListener("blur",n))}},[e])},us=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{us=!0},!0),document.addEventListener("pointerdown",()=>{us=!1},!0));var Dd=e=>{(us&&ms(e)[0]||e).focus({preventScroll:!0})},Od=(e,a)=>{let r=z(null);Me(()=>{if(e)return r.current=document.activeElement,()=>{let o=document.activeElement,n=r.current;(!o||o===document.body||a.current&&a.current.contains(o))&&n&&n.isConnected&&n.focus&&n.focus({preventScroll:!0})}},[e])},Pd=({menu:e,onClose:a,label:r=I("Actions")})=>{let o=z(null);return Od(!!e,o),Me(()=>{let n=o.current;if(!e||!n)return;let i=n.offsetWidth,s=n.offsetHeight,l=e.x+i+8>window.innerWidth?Math.max(8,e.x-i):e.x,c=e.y-s,d=e.y+s+8<=window.innerHeight?e.y:c>=pg?c:Math.max(8,window.innerHeight-s-8);n.style.left=`${l}px`,n.style.top=`${d}px`,Dd(n)},[e]),Ld(!!e,o,a,!0),e?t("div",{ref:o,role:"menu",tabIndex:-1,"aria-label":e.title||r,className:`fixed z-50 focus:outline-hidden ${Td} ${ps}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},onKeyDown:n=>gs(n)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(fs,{items:e.items,onPick:a})):null},ot={timer:null,x:0,y:0,fired:!1},kn=()=>{clearTimeout(ot.timer),ot.timer=null},bg='textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]), [role="menu"], [data-modal]',Rd=e=>({"data-hold":"",onTouchStart:a=>{if(a.holdTaken||(a.holdTaken=!0,kn(),ot.fired=!1,a.touches.length!==1))return;let{currentTarget:r,target:o}=a,n=o.closest&&o.closest(bg);n&&r.contains(n)||(ot.x=a.touches[0].clientX,ot.y=a.touches[0].clientY,ot.timer=setTimeout(()=>{if(ot.timer=null,!r.isConnected||(ot.fired=e({type:"contextmenu",clientX:ot.x,clientY:ot.y,currentTarget:r,target:o,preventDefault(){},stopPropagation(){}})!==!1,!ot.fired))return;let i=window.getSelection&&window.getSelection();if(i&&i.removeAllRanges(),navigator.vibrate)try{navigator.vibrate(10)}catch{}},420))},onTouchMove:a=>{ot.timer&&(Math.abs(a.touches[0].clientX-ot.x)>10||Math.abs(a.touches[0].clientY-ot.y)>10)&&kn()},onTouchEnd:a=>{kn(),ot.fired&&(ot.fired=!1,a.cancelable&&a.preventDefault())},onTouchCancel:kn}),lo=({label:e}={})=>{let[a,r]=k(null),o=_t(()=>r(null),[]),n=_t(s=>l=>{let c=typeof s=="function"?s():s;return!c||!c.filter(Boolean).length?!1:(l.preventDefault(),l.stopPropagation(),r({x:l.clientX,y:l.clientY,items:c}),!0)},[]),i=_t(s=>Rd(n(s)),[n]);return{onContextMenu:n,onLongPress:i,closeContextMenu:o,contextMenu:a?t(Pd,{menu:a,onClose:o,label:e}):null}},pa=({items:e,label:a=I("More actions"),icon:r="more",text:o,align:n="right",className:i=""})=>{let[s,l]=k(!1),c=z(null),d=z(null);Od(s,d),Ld(s,c,()=>l(!1),!0),Me(()=>{let m=d.current;if(!s||!m||!c.current)return;let p=c.current.getBoundingClientRect(),g=m.offsetWidth,f=m.offsetHeight,h=Math.max(8,Math.min(n==="left"?p.left:p.right-g,document.documentElement.clientWidth-g-8)),b=window.innerHeight-p.bottom,S=f+12>b&&p.top>b?Math.max(8,p.top-4-f):p.bottom+4;m.style.left=`${h}px`,m.style.top=`${S}px`,m.style.visibility="visible",Dd(m)},[s]);let u=(e||[]).filter(Boolean);return u.length?t("div",{className:`relative shrink-0 ${i}`,ref:c},t("button",{type:"button",onClick:()=>l(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":o?`${a}: ${o}`:a,className:`inline-flex items-center justify-center ${o?"gap-1.5 h-8 pl-2.5 pr-2 text-sm whitespace-nowrap":"w-8 h-8"} rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},o?t(N,null,o,t(_,{icon:"chevronDown",size:14,className:"opacity-60"})):t(_,{icon:r,size:16})),s&&t("div",{ref:d,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${Td} ${ps} ${u.some(m=>m.items)?"":"max-h-[calc(100dvh-1rem)] overflow-y-auto scrollbar-thin"}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:m=>gs(m)},t(fs,{items:u,onPick:()=>l(!1)}))):null},bs=(e=!0)=>{V(()=>{if(!e)return;let a=r=>{let o=r.target;o&&o.closest&&o.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||r.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},Da=Pd;var hg={apps:v("Apps"),search:v("Search apps"),results:v("Results"),noMatch:v("Nothing called that."),showDesktop:v("Show desktop"),middleClick:v("middle-click to close"),today:v("Today"),previousMonth:v("Previous month"),nextMonth:v("Next month"),clockSettings:v("Date and time settings"),help:v("Help"),minimize:v("Minimise"),maximize:v("Maximise"),restore:v("Restore"),close:v("Close"),open:v("Open"),openMax:v("Open maximised"),bringFront:v("Bring to front"),restoreSize:v("Restore size"),leftHalf:v("Left half"),rightHalf:v("Right half"),addDesktop:v("Add to desktop"),removeDesktop:v("Remove from desktop"),pin:v("Pin to taskbar"),unpin:v("Unpin from taskbar"),rename:v("Rename"),ownName:v("Use the app's name"),reload:v("Reload page"),pinnedNames:v("Show names of pinned apps"),cascade:v("Cascade windows"),tile:v("Tile windows"),view:v("View"),large:v("Large icons"),medium:v("Medium icons"),small:v("Small icons"),hideIcons:v("Hide desktop icons"),showIcons:v("Show desktop icons"),arrange:v("Sort and arrange"),autoArrange:v("Auto arrange icons"),sortName:v("Sort icons by name"),wallpaper:v("Wallpaper"),chooseWallpaper:v("Wallpaper\u2026"),yourPicture:v("Your picture"),ownPicture:v("Your own picture\u2026"),closeAll:v("Close all windows"),newName:v("New name"),actions:v("Actions")},Bd=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ur)?null:a.getData(ur)||"pending"},Id={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},xg={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},wg=.75,yg=.25,vg=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},kg=(e,a,r,o,n)=>{let i={};if(a)return e.forEach((u,m)=>{i[u]={c:Math.floor(m/n),r:m%n}}),i;let s=new Set,l=(u,m)=>`${u},${m}`,c=[];e.forEach(u=>{let m=r[u];m&&m.c<o&&m.r<n&&!s.has(l(m.c,m.r))?(i[u]={c:m.c,r:m.r},s.add(l(m.c,m.r))):c.push(u)});let d=0;return c.forEach(u=>{for(;s.has(l(Math.floor(d/n),d%n));)d+=1;i[u]={c:Math.floor(d/n),r:d%n},s.add(l(i[u].c,i[u].r))}),i},Fd=e=>{let a=(e||[]).filter(Boolean);return a.length?["separator",...a]:[]},zd=1120,jd=740,pr=30,Ng=e=>{let[a,r]=k({w:1280,h:720,measured:!1});return V(()=>{let o=e.current;if(!o)return;let n=()=>{o.clientWidth>0&&o.clientHeight>0&&r({w:o.clientWidth,h:o.clientHeight,measured:!0})};if(n(),typeof ResizeObserver>"u")return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n);let i=new ResizeObserver(n);return i.observe(o),()=>i.disconnect()},[]),a},Cg=({apps:e=[],renderApp:a,title:r,logo:o,tray:n,wallpaper:i,storageKey:s="oneui_desktop",store:l,defaultIcons:c,initialApp:d,onFocusChange:u,onHelp:m,titleExtra:p,clock:g=!0,onClockSettings:f,openRef:h,footer:b,text:S,glyph:y=ls,appItems:L,desktopItems:D,onWallpaper:E,notices:q,onFront:$,onWindowFocus:J,brand:M,showDesktopButton:W=!0})=>{let B={...Oe(hg),...S};B.helpFor||(B.helpFor=x=>`${B.help}: ${x}`),B.newNameFor||(B.newNameFor=x=>`${B.newName}: ${x}`),B.closeHint||(B.closeHint=x=>`${x} - ${B.middleClick}`);let j=l||{read:()=>vd(s,c||ue.map(x=>x.id)),write:x=>kd(s,x)},ae=e.filter(x=>x&&x.id),ue=ae.filter(x=>!x.href),F=z(null),H=Ng(F),[Y,re]=k(()=>j.read()),[xe,Q]=k(null),[ee,Ae]=k(!1),[Ee,he]=k(null),[$e,_e]=k(null),[ge,Ge]=k({}),[gt,Za]=k(null),jt=z(null),ft=x=>ue.find(P=>P.id===x),St=Y.wins.filter(x=>ft(x.id)),Ca=Y.stack.filter(x=>St.some(P=>P.id===x)),lt=Ca.filter(x=>{let P=St.find(R=>R.id===x);return P&&!P.min}),Ve=lt.length?lt[lt.length-1]:null;V(()=>{let x=setTimeout(()=>j.write(Y),300);return()=>clearTimeout(x)},[Y,s]),V(()=>l&&l.subscribe?l.subscribe(x=>re(P=>({...P,...x}))):void 0,[l]),V(()=>{$&&$(Ve),u&&Ve&&u(Ve)},[Ve]);let T=x=>P=>{let R=(typeof x=="function"?x():x)||[];R.filter(Boolean).length&&(P.preventDefault(),P.stopPropagation(),Za({x:P.clientX,y:P.clientY,items:R}))},K=(x,P)=>re(R=>({...R,wins:R.wins.map(de=>de.id===x?{...de,...P}:de)})),G=(x,P)=>({...x,stack:x.stack.filter(R=>R!==P).concat(P)}),le=_t(x=>{re(P=>{let R=P.wins.find(ne=>ne.id===x);if(!R||(J&&J(10+2*P.stack.filter(ne=>ne!==x&&P.wins.some(Te=>Te.id===ne)).length),P.stack[P.stack.length-1]===x&&!R.min))return P;let de=G(P,x);return R.min?{...de,wins:de.wins.map(ne=>ne.id===x?{...ne,min:!1}:ne)}:de})},[]),C=_t(x=>{let P=ae.find(R=>R.id===x&&R.href);if(P){window.open(P.href,"_blank","noopener");return}jt.current=null,re(R=>{if(R.wins.some(ct=>ct.id===x)){let ct=G(R,x);return{...ct,wins:ct.wins.map(vi=>vi.id===x?{...vi,min:!1}:vi)}}let de=R.wins.length%8,ne=F.current?{w:F.current.clientWidth,h:F.current.clientHeight}:H,Te=Math.min(zd,ne.w-48),Xe=Math.min(jd,ne.h-32),Ke=so(R.geo[x]||{w:Te,h:Xe,x:Math.max(0,Math.min(140+de*pr,ne.w-Te-8)),y:Math.max(0,Math.min(12+de*pr,ne.h-Xe-8))},ne);return{...R,wins:R.wins.concat({id:x,...Ke,min:!1}),stack:R.stack.filter(ct=>ct!==x).concat(x)}})},[H,e]);V(()=>{h&&(h.current=C)},[C]),V(()=>{d&&ft(d)&&!Y.wins.length&&C(d)},[]);let X=x=>re(P=>{let R=P.wins.find(de=>de.id===x);return{...P,wins:P.wins.filter(de=>de.id!==x),stack:P.stack.filter(de=>de!==x),geo:R?{...P.geo,[x]:{x:R.x,y:R.y,w:R.w,h:R.h}}:P.geo}}),se=x=>K(x,{min:!0}),ke=(x,P)=>re(R=>{let de=G(R,x);return{...de,wins:de.wins.map(ne=>ne.id===x?{...ne,min:!1,snap:P}:ne)}}),Nt=x=>{let P=Y.wins.find(R=>R.id===x);ke(x,P&&P.snap==="max"?void 0:"max")},tt=x=>{let P=St.find(R=>R.id===x);P&&(!P.min&&x===Ve?se(x):le(x))},ta=()=>{if(lt.length)jt.current=lt.slice(),re(x=>({...x,wins:x.wins.map(P=>({...P,min:!0}))}));else if(jt.current){let x=jt.current;jt.current=null,re(P=>({...P,wins:P.wins.map(R=>x.indexOf(R.id)!==-1?{...R,min:!1}:R),stack:P.stack.filter(R=>x.indexOf(R)===-1).concat(x)}))}},Rr=()=>re(x=>{let P=x.stack.filter(ne=>x.wins.some(Te=>Te.id===ne&&!Te.min)),R=Math.min(zd,H.w-48-P.length*pr),de=Math.min(jd,H.h-16-P.length*pr);return{...x,wins:x.wins.map(ne=>{let Te=P.indexOf(ne.id);return Te===-1?ne:{...ne,snap:void 0,...so({x:24+Te*pr,y:8+Te*pr,w:R,h:de},H)}})}}),Qa=()=>re(x=>{let P=x.stack.filter(Ke=>x.wins.some(ct=>ct.id===Ke&&!ct.min)),R=P.length;if(!R)return x;let de=Math.max(1,Math.min(R,Math.round(Math.sqrt(R*(H.w/H.h)/1.4))||1)),ne=Math.ceil(R/de),Te=Math.floor(H.w/de),Xe=Math.floor(H.h/ne);return{...x,wins:x.wins.map(Ke=>{let ct=P.indexOf(Ke.id);return ct===-1?Ke:{...Ke,snap:void 0,x:ct%de*Te,y:Math.floor(ct/de)*Xe,w:Math.max(no,Te),h:Math.max(io,Xe)}})}}),Om=()=>re(x=>({...x,wins:[],stack:[],geo:x.wins.reduce((P,R)=>({...P,[R.id]:{x:R.x,y:R.y,w:R.w,h:R.h}}),x.geo)})),hi=x=>re(P=>({...P,shortcuts:P.shortcuts.indexOf(x)===-1?P.shortcuts.concat(x):P.shortcuts.filter(R=>R!==x)})),Pm=x=>re(P=>({...P,pinned:P.pinned.indexOf(x)===-1?P.pinned.concat(x):P.pinned.filter(R=>R!==x)})),xi=(x,P)=>re(R=>{let de=ft(x),ne={...R.names},Te=(P||"").trim().slice(0,40);return!Te||de&&Te===de.label?delete ne[x]:ne[x]=Te,{...R,names:ne}}),sc=x=>Y.names[x.id]||x.label,Rm=()=>re(x=>({...x,iconPos:{},shortcuts:x.shortcuts.slice().sort((P,R)=>{let de=(x.names[P]||ft(P)&&ft(P).label||P).toLowerCase(),ne=(x.names[R]||ft(R)&&ft(R).label||R).toLowerCase();return de<ne?-1:de>ne?1:0})}));V(()=>{let x=()=>setTimeout(()=>{let P=document.activeElement;if(P&&P.tagName==="IFRAME"){let R=P.closest("[data-win]");R&&le(R.getAttribute("data-win"))}},0);return window.addEventListener("blur",x),()=>window.removeEventListener("blur",x)},[le]),V(()=>{let x=P=>{if(!P.altKey||!P.shiftKey||P.ctrlKey||P.metaKey)return;let R=P.key.toLowerCase();R==="w"&&Ve&&(P.preventDefault(),X(Ve)),R==="m"&&Ve&&(P.preventDefault(),se(Ve)),R==="d"&&(P.preventDefault(),ta())};return document.addEventListener("keydown",x),()=>document.removeEventListener("keydown",x)}),V(()=>{H.measured&&re(x=>{let P=!1,R=x.wins.map(de=>{let ne=so(de,H);return ne.x!==de.x||ne.y!==de.y||ne.w!==de.w||ne.h!==de.h?(P=!0,{...de,...ne}):de});return P?{...x,wins:R}:x})},[H.w,H.h,H.measured]);let lc=x=>Ge(P=>({...P,[x]:(P[x]||0)+1})),cc=()=>({label:B.pinnedNames,checked:Y.pinnedNames,onClick:()=>re(x=>({...x,pinnedNames:!x.pinnedNames}))}),jo=(x,P)=>()=>{if(ae.find(Xe=>Xe.id===x&&Xe.href))return[{label:B.open,icon:"external",onClick:()=>C(x)},P==="desktop"&&{label:B.removeDesktop,icon:"trash",onClick:()=>hi(x)}];let de=ft(x);if(!de)return[];let ne=St.find(Xe=>Xe.id===x);return[!(ne&&!ne.min&&x===Ve)&&{label:ne?ne.min?B.restore:B.bringFront:B.open,icon:ne&&ne.min?"restoreWindow":"expand",onClick:()=>C(x)},!ne&&{label:B.openMax,icon:"maximize",onClick:()=>{C(x),ke(x,"max")}},ne&&!ne.min&&{label:B.minimize,icon:"minimize",onClick:()=>se(x)},ne&&{label:ne.snap==="max"?B.restoreSize:B.maximize,icon:ne.snap==="max"?"restoreWindow":"maximize",onClick:()=>Nt(x)},ne&&{label:B.leftHalf,icon:"snapLeft",onClick:()=>ke(x,"left")},ne&&{label:B.rightHalf,icon:"snapRight",onClick:()=>ke(x,"right")},"separator",Y.shortcuts.indexOf(x)===-1?{label:B.addDesktop,icon:"plus",onClick:()=>re(Xe=>({...Xe,shortcuts:Xe.shortcuts.concat(x),hideIcons:!1}))}:{label:B.removeDesktop,icon:"trash",onClick:()=>hi(x)},{label:Y.pinned.indexOf(x)===-1?B.pin:B.unpin,icon:"pin",onClick:()=>Pm(x)},P==="desktop"&&{label:B.rename,icon:"rename",onClick:()=>he(x)},P==="desktop"&&Y.names[x]&&{label:B.ownName,icon:"refresh",onClick:()=>xi(x,"")},m&&{label:B.helpFor(de.label),icon:"help",onClick:()=>m(x)},ne&&{label:B.reload,icon:"refresh",onClick:()=>lc(x)},...Fd(L&&L(de,{open:()=>C(x),close:()=>X(x),reload:()=>lc(x)})),P==="taskbar"&&"separator",P==="taskbar"&&cc(),ne&&"separator",ne&&{label:B.close,icon:"close",danger:!0,onClick:()=>X(x)}]},Bm=()=>[cc(),"separator",{label:B.showDesktop,icon:"showDesktop",onClick:ta},{label:B.cascade,icon:"layers",onClick:Rr,disabled:!lt.length},{label:B.tile,icon:"apps",onClick:Qa,disabled:!lt.length}],dc=Y.shortcuts.map(x=>ae.find(P=>P.id===x)).filter(Boolean),Uo=vg(),Wo=Id[Y.iconSize].w*Uo,Ho=Id[Y.iconSize].h*Uo,er=wg*Uo,la=yg*Uo,uc=Math.max(1,Math.floor((H.w-2*er+la)/(Wo+la))),wi=Math.max(1,Math.floor((H.h-2*er+la)/(Ho+la))),Ma=kg(dc.map(x=>x.id),Y.autoArrange,Y.iconPos,uc,wi),pc=x=>({left:`${er+x.c*(Wo+la)}px`,top:`${er+x.r*(Ho+la)}px`,width:`${Wo}px`,height:`${Ho}px`}),mc=x=>{let P=F.current.getBoundingClientRect(),R=Math.max(0,Math.floor((x.clientX-P.left-er)/(Wo+la))),de=Math.max(0,Math.min(wi-1,Math.floor((x.clientY-P.top-er)/(Ho+la))));return{c:Y.autoArrange?R:Math.min(uc-1,R),r:de}},Im=(x,P)=>re(R=>{let de=R.shortcuts.indexOf(x)===-1?R.shortcuts.concat(x):R.shortcuts.slice();if(R.autoArrange){let Ke=de.filter(ct=>ct!==x);return Ke.splice(Math.min(P.c*wi+P.r,Ke.length),0,x),{...R,shortcuts:Ke,hideIcons:!1}}let ne={};Object.keys(Ma).forEach(Ke=>{ne[Ke]={...Ma[Ke]}});let Te=ne[x],Xe=Object.keys(ne).find(Ke=>Ke!==x&&ne[Ke].c===P.c&&ne[Ke].r===P.r);return Xe&&(Te?ne[Xe]=Te:delete ne[Xe]),ne[x]={c:P.c,r:P.r},{...R,shortcuts:de,iconPos:ne,hideIcons:!1}}),Fm=()=>re(x=>{if(x.autoArrange){let R={};return Object.keys(Ma).forEach(de=>{R[de]={...Ma[de]}}),{...x,autoArrange:!1,iconPos:R}}let P=x.shortcuts.slice().sort((R,de)=>{let ne=Ma[R],Te=Ma[de];return!ne||!Te?(ne?-1:0)+(Te?1:0):ne.c-Te.c||ne.r-Te.r});return{...x,autoArrange:!0,shortcuts:P}}),Ut=i&&i.set?i:null,yi=Ut?Ut.current:i&&(i.style||i.className)?i:ln("wash"),zm=()=>[{label:B.view,icon:"apps",items:[{label:B.large,checked:Y.iconSize==="lg",onClick:()=>re(x=>({...x,iconSize:"lg"}))},{label:B.medium,checked:Y.iconSize==="md",onClick:()=>re(x=>({...x,iconSize:"md"}))},{label:B.small,checked:Y.iconSize==="sm",onClick:()=>re(x=>({...x,iconSize:"sm"}))},"separator",{label:Y.hideIcons?B.showIcons:B.hideIcons,icon:Y.hideIcons?"expand":"ban",onClick:()=>re(x=>({...x,hideIcons:!x.hideIcons}))}]},{label:B.arrange,icon:"list",items:[{label:B.autoArrange,checked:Y.autoArrange,onClick:Fm},{label:B.sortName,icon:"list",onClick:Rm,disabled:Y.shortcuts.length<2},"separator",{label:B.cascade,icon:"layers",onClick:Rr,disabled:!lt.length},{label:B.tile,icon:"apps",onClick:Qa,disabled:!lt.length}]},E&&{label:B.chooseWallpaper,icon:"image",onClick:E},!E&&Ut&&{label:B.wallpaper,icon:"image",items:[...sn().map(x=>({label:I(x.label),checked:Ut.id===x.id,onClick:()=>Ut.set(x.id)})),Ut.custom&&{label:Ut.customLabel||B.yourPicture,checked:Ut.id==="custom",onClick:()=>Ut.set("custom")},"separator",{label:B.ownPicture,icon:"upload",onClick:Ut.choose}]},"separator",{label:B.showDesktop,icon:"showDesktop",onClick:ta},{label:B.closeAll,icon:"close",onClick:Om,disabled:!St.length},...Fd(D&&D())];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${yi.className||""} ${ee?"oui-busy":""}`,style:yi.style},t(_d,{apps:ae,wins:St,focusedId:Ve,title:r,logo:o,text:B,clock:g,onClockSettings:f,onOpen:C,onPill:tt,onPillMenu:x=>T(jo(x,"taskbar")),appMenu:jo,onContextMenu:T,pinned:Y.pinned,pinnedNames:Y.pinnedNames,onBarMenu:T(Bm),onClosePill:X,onShowDesktop:W?ta:null,glyph:y,brand:M,tray:n,footer:b}),t("div",{ref:F,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:T(zm),onDragOver:x=>{if(!Bd(x))return;x.preventDefault(),x.dataTransfer.dropEffect="move";let P=mc(x);_e(R=>R&&R.c===P.c&&R.r===P.r?R:P)},onDragLeave:x=>{x.currentTarget.contains(x.relatedTarget)||_e(null)},onDrop:x=>{let P=Bd(x);_e(null),P&&(x.preventDefault(),Im(P,mc(x)))}},b&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},b),$e&&!Y.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:pc($e)}),!Y.hideIcons&&dc.map(x=>{let P=xg[Y.iconSize];return t("div",{key:x.id,className:"absolute",style:pc(Ma[x.id])},t("button",{type:"button",draggable:Ee!==x.id,onDragStart:R=>{R.dataTransfer.effectAllowed="move",R.dataTransfer.setData(ur,x.id),R.dataTransfer.setData("text/plain",x.label)},onDragEnd:()=>_e(null),onClick:()=>{Ee!==x.id&&C(x.id)},onKeyDown:R=>{Ee!==x.id&&(R.key==="Delete"&&(R.preventDefault(),hi(x.id)),R.key==="F2"&&(R.preventDefault(),he(x.id)))},onContextMenu:T(jo(x.id,"desktop")),title:x.subtitle||x.label,className:`group w-full h-full flex flex-col items-center justify-center ${P.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${P.tile} shrink-0 rounded-2xl ${cs(x)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:ds(x)},y(x,P.glyph)),Ee===x.id?t("input",{ref:R=>{R&&document.activeElement!==R&&(R.focus(),R.select())},defaultValue:sc(x),maxLength:40,"aria-label":B.newNameFor(x.label),onClick:R=>R.stopPropagation(),onKeyDown:R=>{R.stopPropagation(),R.key==="Enter"&&(xi(x.id,R.currentTarget.value),he(null)),R.key==="Escape"&&he(null)},onBlur:R=>{xi(x.id,R.currentTarget.value),he(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${P.text} font-medium leading-tight line-clamp-2 ${yi.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},sc(x))))})),St.map(x=>{let P=ft(x.id);return t(wd,{key:x.id,win:x,app:P,text:B,z:10+2*Ca.indexOf(x.id),focused:x.id===Ve,area:H,areaRef:F,onFocus:()=>le(x.id),onChange:R=>K(x.id,R),onClose:()=>X(x.id),onMinimize:()=>se(x.id),onToggleMax:()=>Nt(x.id),onSnapPreview:Q,onBusy:Ae,onHelp:m?()=>m(x.id):null,titleExtra:p?R=>p(x.id,R):null,onTitleMenu:T(jo(x.id,"title")),glyph:y},t(N,{key:ge[x.id]||0},a(x.id,C)))}),xe&&(()=>{let x=os({snap:xe},H);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${x.x+6}px`,top:`${x.y+6}px`,width:`${x.w-12}px`,height:`${x.h-12}px`}})})(),q&&t("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},q)),t(Da,{menu:gt,onClose:()=>Za(null),label:B.actions}))},Ud=Cg;var Mg={pages:v("Pages"),openMenu:v("Open the menu"),closeMenu:v("Close the menu"),sidebarNames:v("Sidebar with names"),sidebarIcons:v("Sidebar with icons only")},Hd="(min-width: 768px)",Sg=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Hd).matches,$g=()=>{let[e,a]=k(Sg);return V(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=window.matchMedia(Hd),o=()=>a(r.matches);return o(),r.addEventListener?r.addEventListener("change",o):r.addListener(o),()=>r.removeEventListener?r.removeEventListener("change",o):r.removeListener(o)},[]),e},Wd=({logo:e,title:a,subtitle:r,actions:o,theme:n,account:i,menuButton:s})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},s,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),r&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},r))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},o,i?t(Ji,{account:i,theme:n}):n&&t(sr,{...n})))),_g=({nav:e,active:a,onSelect:r,onClose:o,panelRef:n,text:i,tones:s})=>{let l=e.filter(u=>!u.section),c=[...new Set(e.filter(u=>u.section).map(u=>u.section))],d=u=>{let m=!u.href&&u.id===a,p=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,g=t(N,null,t(_,{icon:u.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},u.label),t(qi,{item:u}),u.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return u.href?t("a",{key:u.id,href:u.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:o,className:p},g):t("button",{key:u.id,type:"button",role:"menuitem",onClick:()=>{o(),r(u.id)},"aria-current":m?"page":void 0,className:p},g)};return t("div",{ref:n,role:"menu","aria-label":i.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},t("div",{className:Pt(Yr(s,c,""))},l.map(d)),c.map(u=>t("div",{key:u,className:`pt-1.5 ${Pt(Yr(s,c,u))}`},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},u),e.filter(m=>m.section===u).map(d))))},Tg=({nav:e,open:a,onClick:r,buttonRef:o,text:n})=>{let i=e.flatMap(nr).filter(d=>d.tone!=="quiet"),s=i.filter(d=>d.tone==="danger"),l=(s.length?s:i).reduce((d,u)=>d+(Number(u.n)||0),0),c=i.map(d=>d.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:o,type:"button",onClick:r,"aria-label":a?n.closeMenu:n.openMenu,"aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(_,{icon:a?"close":"menu",size:24}),!a&&l>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${s.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},l>99?"99+":l))},Ag=({logo:e,title:a,subtitle:r,actions:o,theme:n,account:i,nav:s=[],active:l,onSelect:c,navMark:d="bar",navTones:u,credits:m=!0,overlays:p=!0,mediaText:g,wallpaper:f,layout:h,renderPage:b,desktop:S,text:y,children:L})=>{let D={...Oe(Mg),...y},E=$g(),[q,$]=k(!0),[J,M]=k(!1),W=z(null),B=z(null);ra(J,M,[W,B]),V(()=>{E&&M(!1)},[E]);let j=n&&{...n,wallpaper:f,layout:h&&b?h:void 0},ae={logo:e,title:a,subtitle:r,actions:o,theme:j,account:i},ue=!!(h&&b&&h.current==="desktop"&&h.available),F=t(N,null,p&&t(N,null,t(eo,null),t(ud,{text:g}),t(md,{text:g,className:!ue&&s.length>0?q?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),f&&f.input);if(ue)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(Ud,{apps:s,renderApp:b,title:a,logo:e,wallpaper:f,initialApp:l,onFocusChange:c,footer:m?t(La,{compact:!0}):null,tray:t(N,null,o,i?t(Ji,{account:i,theme:j}):j&&t(sr,{...j})),...S}),F);let H=f?f.current:null,Y=H?`${H.className||""} ${H.id!=="wash"?"has-wallpaper":""}`:"app-wash",re=H&&H.style;return E?t("div",{className:`flex h-dvh flex-col ${Y} text-gray-900 dark:text-gray-100`,style:re},t(Wd,{...ae,menuButton:s.length>0&&t("button",{type:"button",onClick:()=>$(!q),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":q?D.sidebarIcons:D.sidebarNames,title:q?D.sidebarIcons:D.sidebarNames,"aria-expanded":q},t(_,{icon:q?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},s.length>0&&t(ed,{items:s,active:l,onSelect:c,mark:d,tones:u,open:q,footer:m?t(La,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},L)),F):t("div",{className:`min-h-dvh ${Y} text-gray-900 dark:text-gray-100`,style:re&&{...re,backgroundAttachment:"fixed"}},t(Wd,{...ae}),t("main",{className:`min-w-0 px-4 pt-2 ${s.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},L,m&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(La,{compact:!0}))),s.length>0&&t(N,null,J&&t(_g,{nav:s,active:l,onSelect:c,onClose:()=>M(!1),panelRef:W,text:D,tones:u}),t(Tg,{nav:s,open:J,onClick:()=>M(!J),buttonRef:B,text:D})),F)},hs=Ag;var Eg={restarting:e=>I("{name} is restarting\u2026",{name:e}),back:e=>I("{name} is back",{name:e}),late:e=>I("{name} has not answered yet",{name:e}),notRestarted:e=>I("{name} has not restarted",{name:e}),shuttingDown:e=>I("{name} is shutting down\u2026",{name:e}),off:e=>I("{name} is off",{name:e}),waiting:v("This page waits and reloads by itself."),waitingBack:v("Waiting for it to come back\u2026"),reloading:v("Loading the page again\u2026"),slow:v("It may only be slow. Reload once it is up."),stillAnswering:v("It is still answering. Reload to see what happened."),shutdownHint:v("This page stops responding."),offHint:v("To use it again, switch it on."),reload:v("Reload")},Lg=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Dg=({kind:e="restart",name:a=I("The server"),check:r=Lg,onBack:o=()=>window.location.reload(),text:n})=>{let i={...Oe(Eg),...n},s=y=>typeof i[y]=="function"?i[y](a):i[y],[l,c]=k(!1),[d,u]=k(!1),[m,p]=k(!1);V(()=>{let y=Date.now(),L=!1,D=!1,E=null,q=async()=>{if(L)return;let $=await r();if(L)return;if(!$&&!D&&(D=!0,c(!0)),$&&D&&e!=="shutdown"){u(!0),E=setTimeout(o,2500);return}if(!$&&e==="shutdown")return;let J=Date.now()-y;(!D&&J>2*60*1e3||J>10*60*1e3)&&p(!0),E=setTimeout(q,3e3)};return E=setTimeout(q,2e3),()=>{L=!0,clearTimeout(E)}},[e]);let g=e==="shutdown",f=g&&l,h=d||f?"done":m?"late":"waiting",b=s(g?f?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),S=s(g?f?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":b},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${h==="done"?g?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":h==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},h==="done"?t(_,{icon:g?"power":"check",size:30}):h==="late"?t(_,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},b),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},S),(h==="late"||h==="done"&&!g)&&t("div",{className:"mt-6 flex justify-center"},t(U,{icon:"refresh",onClick:()=>window.location.reload()},i.reload))))},xs=Dg;var Og=({tab:e,icon:a=e?.icon,title:r=e?.label,subtitle:o=e?.subtitle,warning:n=e?.warning,onHelp:i,helpLabel:s=I("Help"),tabs:l,children:c})=>{let d=da(fn),u=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(_,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},r),o&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},o),n&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(_,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,n)))),(c||i)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,i&&t("button",{type:"button",onClick:i,title:s,"aria-label":s,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,u,t("div",{className:"mt-4"},l)):u},Ct=Og;var Pg=({items:e,value:a,onChange:r,tone:o,ground:n="panel",label:i})=>t("div",{className:`oui-page-bar ${n==="panel"?"panel rounded-2xl":"is-inset"}`},t("div",{role:"tablist","aria-label":i,onKeyDown:hd,className:`oui-col-bar oui-col-group ${Pt(o)}`},e.map(s=>{let l=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","data-oui-row":!0,"aria-selected":l,title:s.title,disabled:s.disabled,onClick:()=>r(s.id),className:`oui-col-row ${l?"is-selected":""} ${s.hue?`oui-hue-${s.hue}`:""}`},(s.icon||s.glyph)&&t(bd,{icon:s.icon},s.glyph),t("span",{className:"oui-col-text"},t("span",{className:"oui-col-label"},s.label)),s.count!=null&&t("span",{className:"oui-col-status"},s.count))}))),Rg=({bar:e=!1,items:a,value:r,onChange:o,...n})=>e?t(Pg,{items:a,value:r,onChange:o,...n}):t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},a.map(i=>{let s=i.id===r;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":s,onClick:()=>o(i.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${s?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(_,{icon:i.icon,size:16,className:"shrink-0"}),t("span",null,i.label),i.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},i.count),s&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),Nn=Rg;var qd={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Bg=({status:e="default",label:a,title:r,children:o,className:n=""})=>t("span",{title:r,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${qd[e]||qd.default} ${n}`},a??o);var Ze=Bg;var Ig="dark:bg-blue-500/20! dark:text-blue-300!",Fg="py-0! text-[10px]!",Gd={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},zg={success:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},jg=({items:e,className:a="",joined:r=!1,small:o=!1,tile:n=!1,plain:i=!1})=>{let s=(e||[]).filter(Boolean);if(!s.length)return null;if(i)return t("p",{className:`text-sm tabular-nums text-gray-600 dark:text-gray-400 ${a}`},s.map((c,d)=>t(N,{key:`${d}-${c.label}`},d>0&&" \xB7 ",t("span",{title:c.title,className:zg[c.status]},c.label))));let l=c=>t(N,null,c.icon&&t(_,{icon:c.icon,size:o?10:11,className:c.flip?"rotate-180":""}),c.label);return r&&(s.length>1||n)?t("span",{className:`${n?"oui-pill flex-wrap rounded-lg":"rounded-full"} inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${o?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},s.map((c,d)=>t("span",{key:`${d}-${c.label}`,title:c.title||(!n&&typeof c.label=="string"?c.label:void 0),className:`inline-flex items-center gap-1 ${n?"px-1.5 grow":"px-2"} ${n||typeof c.label=="string"&&c.label.length>16?"min-w-0":"shrink-0"} ${o?"":"py-0.5"} ${c.mono?"font-mono":""} ${c.tone||Gd[c.status]||Gd.default}`},c.icon&&t(_,{icon:c.icon,size:o?10:11,className:`shrink-0 ${c.flip?"rotate-180":""}`}),t("span",{className:n?"min-w-0 whitespace-normal wrap-anywhere":"truncate"},c.label)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${o?"shrink-0":""} ${a}`},s.map((c,d)=>c.tone?t("span",{key:`${d}-${c.label}`,title:c.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${o?"text-[10px]":"py-0.5 text-xs"} ${c.mono?"font-mono":""} ${c.tone}`},l(c)):t(Ze,{key:`${d}-${c.label}`,status:c.status,title:c.title,className:`oui-chip px-2! tabular-nums ${c.status==="info"?Ig:""} ${o?Fg:""} ${c.mono?"font-mono!":""}`},l(c))))},Re=jg;var Ug=({title:e,subtitle:a,pills:r,children:o,className:n="",bodyClass:i,actions:s,icon:l,iconTone:c,iconSpin:d=!1,overflow:u="hidden",glass:m=!1,flush:p=!1,fill:g=!1,state:f,...h})=>{!r&&a&&a.type===Re&&(r=a,a=null);let b=`${i!==void 0?i:p?"":"p-4"} ${g?"flex-1 min-h-0":""}`;return t("div",{...h,"data-oui-state":f||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${u==="visible"?"overflow-visible":"overflow-hidden"} ${g?"h-full flex flex-col":""} ${n}`},(e||s||r)&&t("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},l&&t(ut,{icon:l,tone:c,spin:d}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(r||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},r&&t("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},r),s&&t("div",{className:`flex flex-wrap items-center justify-end max-w-full ${r?"oui-head-actions gap-1.5":"gap-2"}`},s))),t("div",{className:b},o))},ht="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",Be=({label:e,value:a,mono:r=!0,tone:o,extra:n,truncate:i=!1,className:s="",state:l})=>t("div",{className:`${ht} px-3 py-2 ${i?"min-w-0":""} ${s}`,"data-oui-state":l||void 0},t("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${i?"truncate":""}`},e),t("div",{className:`text-sm ${r?"font-mono":"font-medium"} ${i?"truncate":"wrap-break-word"} ${o||"text-gray-900 dark:text-white"}`},i?t("span",{className:"font-semibold"},a):a,n&&t("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},n))),co=({icon:e,badge:a,caption:r,value:o,title:n,mono:i,dim:s,wrap:l,pills:c,onClick:d,className:u=""})=>{let m=t("span",{className:`${c&&!r?"min-w-0":"block"} text-sm font-semibold ${l?c?"wrap-anywhere":"line-clamp-2 break-words":"truncate"} ${i?"font-mono":""} ${s?"text-gray-400 dark:text-gray-500":"text-gray-900 dark:text-white"}`},o),p=c&&t(Re,{joined:!0,small:!0,tile:!0,items:c,className:`${r?"ml-auto":""} ${s?"opacity-60":""}`}),g=c&&r,f=t(N,null,t("span",{className:"relative shrink-0 w-8 h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center text-gray-500 dark:text-gray-400"},t(_,{icon:e,size:16}),a&&t("span",{className:`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-zinc-800 ${a}`})),t("span",{className:`min-w-0 ${g?"flex-1 self-start":""}`},g?t("span",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-0.5"},t("span",{className:"oui-fact-cap grow min-w-0 text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums",style:{flexBasis:`min(${String(r).length+1}ch, 2.5rem)`}},r),p):!c&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums"},r),c&&!r?t("span",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-1"},m,p):m)),h=`${ht} ${u} min-w-0 flex items-center gap-3 px-3 py-2.5 text-left`;return d?t("button",{type:"button",onClick:d,title:n,className:`${h} hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors`},f):t("div",{title:n,className:h},f)},Ne=Ug;var Wg=({items:e,value:a,onChange:r,className:o="",size:n="sm"})=>t("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${o}`},e.map(i=>{let s=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":s,title:i.title,disabled:i.disabled,onClick:()=>r(i.id),className:`whitespace-nowrap ${n==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${s?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},i.icon&&t(_,{icon:i.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),i.label,i.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${s?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},i.count))})),Vt=Wg;var Qe=16,ma=12,ga=8,Hg=({W:e,H:a,t:r,h:o,x:n,flat:i})=>{let s=e+n;return[`M${Qe} 0H${e-Qe}A${Qe} ${Qe} 0 0 1 ${e} ${Qe}`,i?`V${r}`:`V${r-ga}A${ga} ${ga} 0 0 0 ${e+ga} ${r}`,`H${s-ma}A${ma} ${ma} 0 0 1 ${s} ${r+ma}V${r+o-ma}A${ma} ${ma} 0 0 1 ${s-ma} ${r+o}`,`H${e+ga}A${ga} ${ga} 0 0 0 ${e} ${r+o+ga}`,`V${a-Qe}A${Qe} ${Qe} 0 0 1 ${e-Qe} ${a}H${Qe}A${Qe} ${Qe} 0 0 1 0 ${a-Qe}V${Qe}A${Qe} ${Qe} 0 0 1 ${Qe} 0Z`].join("")},qg=(e,a,r)=>{let o=e.W+e.x,n=a?"":` transform="translate(${o} 0) scale(-1 1)"`,i=`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${e.H}" viewBox="0 0 ${o} ${e.H}"><path${n} d="${Hg(e)}" ${r}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(i)}")`},Gg=({tabs:e=[],value:a,onChange:r,side:o="right",size:n="sm",title:i,subtitle:s,icon:l,actions:c,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:g=I("Views"),children:f})=>{let h=z(null),b=z(null),S=o!=="left",y=n==="lg",L=e.find(j=>j.id===a)||e[0],D=d&&(i!==void 0?!!(i||c):!!(L&&L.label)),[E,q]=k(null);Me(()=>{let j=b.current&&b.current.querySelector('[role="tabpanel"]'),ae=D&&j?j.firstElementChild:null;if(!ae){q(null);return}let ue=()=>q(ae.offsetHeight);if(ue(),typeof ResizeObserver>"u")return;let F=new ResizeObserver(ue);return F.observe(ae),()=>F.disconnect()},[D,a]);let[$,J]=k(null),M=L&&e[0]&&L.id===e[0].id;Me(()=>{let j=b.current&&b.current.querySelector('[role="tabpanel"]');if(!j||!h.current)return;let ae=()=>{let F=h.current.querySelector('[aria-selected="true"]');if(!F||!h.current.offsetParent){J(null);return}let H=j.getBoundingClientRect(),Y=F.getBoundingClientRect();J({W:Math.round(H.width),H:Math.round(H.height),t:Math.round(Y.top-H.top),h:Math.round(Y.height),x:(y?44:36)-2,flat:D&&M})};if(ae(),typeof ResizeObserver>"u")return;let ue=new ResizeObserver(ae);return ue.observe(j),ue.observe(h.current),()=>ue.disconnect()},[a,y,D,e.length]);let B=t("div",{ref:h,role:"tablist","aria-label":g,"aria-orientation":"vertical",onKeyDown:j=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(j.key)===-1)return;j.preventDefault();let ae=e.filter(Y=>!Y.disabled),ue=ae.findIndex(Y=>Y.id===a),F=ue;j.key==="ArrowDown"&&(F=(ue+1)%ae.length),j.key==="ArrowUp"&&(F=(ue-1+ae.length)%ae.length),j.key==="Home"&&(F=0),j.key==="End"&&(F=ae.length-1),r(ae[F].id);let H=h.current&&h.current.querySelector(`[data-tab="${ae[F].id}"]`);H&&H.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${y?"w-11":"w-9"} pb-6 ${D?"":"pt-6"} ${S?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:D?{paddingTop:`${E??60}px`}:void 0},e.map(j=>{let ae=j.id===L?.id,ue=j.count!=null&&j.count!==0;return t("button",{key:j.id,type:"button",role:"tab","data-tab":j.id,"aria-selected":ae,"aria-label":j.label,tabIndex:ae?0:-1,disabled:j.disabled,onClick:()=>r(j.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${S?"rounded-r-xl":"rounded-l-xl"} ${y?`${S?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${ae?`panel oui-sidetab-on ${y?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${y?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},ae&&!(D&&j.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-tl":"oui-curve-tr"}`}),ae&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-bl":"oui-curve-br"}`}),t(_,{icon:j.icon||"layers",size:16,className:`shrink-0 ${y?S?"rotate-90":"-rotate-90":""}`}),y&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${S?"":"rotate-180"}`},j.label),ue&&t("span",{className:`absolute -top-1 ${S?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${j.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},j.count>99?"99+":j.count),!ae&&!y&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${S?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},j.label,ue?` \xB7 ${j.count}`:""))}));return t("div",{className:p},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(Vt,{size:"xs",value:a,onChange:r,items:e.map(j=>({id:j.id,label:j.label,count:j.count,disabled:j.disabled}))})),t("div",{ref:b,className:`relative isolate flex items-stretch ${$?"oui-has-shape":""}`},B,t(Ne,{role:"tabpanel","aria-label":L?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${S?"order-1":"order-2"} ${$?`oui-tabbed ${S?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:$?{"--oui-x":`${$.x}px`,"--oui-shape":qg($,S,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?i!==void 0?i:L?.label:void 0,subtitle:d?i!==void 0?s:L?.subtitle:void 0,icon:d?i!==void 0?l:L?.icon:void 0,actions:d?c:void 0},f)))},uo=Gg;var Vg=({tabs:e,value:a,onChange:r,children:o,className:n="",glass:i=!1})=>e.length===1?t(Ne,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:n,glass:i},o):t("div",{className:`panel ${i?"panel-glass":""} rounded-2xl overflow-hidden ${n}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((s,l)=>{let c=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":c,onClick:()=>r(s.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&t(ut,{icon:s.icon,tone:s.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},s.title),s.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},s.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},o)),ws=Vg;var Vd={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},Cn=({checked:e,disabled:a,onChange:r,size:o="md",className:n="",...i})=>{let s=Vd[o]||Vd.md;return t("span",{className:`relative inline-flex shrink-0 ${n}`},t("input",{...i,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!e,disabled:a,onChange:r}),t("span",{"aria-hidden":"true",className:`block ${s.track} rounded-full transition-colors duration-200 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${s.knob} rounded-full bg-white shadow transition-transform duration-200 ${e?s.on:""} ${a?"opacity-80":""}`}))},Kg=({checked:e,onChange:a,disabled:r,label:o,size:n="md",className:i="",children:s})=>{let l=t(Cn,{size:n,checked:e,disabled:r,"aria-label":s?void 0:o,className:s?"":i,onChange:c=>{a&&a(c.currentTarget.checked)}});return s?t("label",{className:`inline-flex items-start gap-3 ${n==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${r?"cursor-default":"cursor-pointer"} ${i}`},l,t("span",{className:"min-w-0 pt-0.5 select-none"},s)):l},Rt=Kg;var Yg=(e,a,r)=>r>a?Math.min(1,Math.max(0,(Number(e)-a)/(r-a))):0;function po({value:e,min:a=0,max:r=100,step:o=1,onInput:n,onChange:i,format:s=String,showValue:l=!0,ends:c=!1,disabled:d,className:u="",...m}){let p=Yg(e,a,r),g=s(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":p}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:r,step:o,value:e,disabled:d,"aria-valuetext":g,onInput:f=>n&&n(Number(f.currentTarget.value)),onChange:f=>i&&i(Number(f.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},g)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,s(a)),t("span",null,s(r)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},g))}function Mn({items:e,value:a,onChange:r,names:o,disabled:n,className:i="",...s}){let l=e.length,c=Math.max(0,e.findIndex(y=>y.id===a)),d=l>1?c/(l-1):0,u=(o||(l<=5?"all":"value"))==="all",[m,p]=k(!1),g=z(null);Me(()=>{let y=g.current;if(!y)return;let L=()=>{let E=[...y.children].map($=>$.getBoundingClientRect()),q=!1;if(E.some($=>$.width>0))for(let $=0;$+1<E.length;$++)E[$].right+8>E[$+1].left&&(q=!0);p(q)};L();let D=typeof ResizeObserver<"u"?new ResizeObserver(L):null;return D&&D.observe(y),()=>D&&D.disconnect()},[u,l,e.map(y=>y.label).join(`
`)]);let f=u&&!m,h=y=>l>1?`calc(12px + (100% - 24px) * ${y/(l-1)})`:"12px",b=e[c]?e[c].label:"",S="calc((var(--oui-field-h, 28px) - 24px) / 2)";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${n?"opacity-50":""} ${i}`},t("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:S}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((y,L)=>t("span",{key:y.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${L<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:h(L)}}))),u&&t("div",{"aria-hidden":"true",ref:g,className:`relative ${f?"h-5 mt-1":"h-0 invisible"}`},e.map((y,L)=>t("span",{key:y.id,className:`absolute top-0 whitespace-nowrap text-xs ${L===0?"":L===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${L===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:L===0?"0":L===l-1?"100%":h(L)}},y.label))),t("input",{...s,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:f?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:n,"aria-valuetext":b,onInput:y=>{let L=e[Number(y.currentTarget.value)];L&&L.id!==a&&r&&r(L.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${S} + 2px)`}})),!f&&t("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},b))}var ys=(e,a=!0,r="oneui_autorefresh")=>{let o=`${r}:${e}`,[n,i]=k(()=>{try{let l=localStorage.getItem(o);return l?l==="on":a}catch{return a}});return[n,l=>{i(l);try{localStorage.setItem(o,l?"on":"off")}catch{}}]},Jg=({on:e,onChange:a,onRefresh:r,busy:o=!1,every:n,label:i=I("Auto-refresh"),refreshLabel:s=I("Refresh"),everyLabel:l=c=>I("Updating every {n}s",{n:c})})=>t("div",{className:"flex items-center gap-2"},t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:n?l(n):void 0},t(Cn,{checked:e,onChange:c=>a(c.currentTarget.checked)}),t("span",null,i)),r&&t(U,{variant:"secondary",icon:"refresh",spin:o,onClick:r,disabled:o},s)),vs=Jg;var Xg=e=>{try{return e?localStorage.getItem(e):null}catch{return null}},Zg=({title:e,count:a,badges:r=[],store:o,defaultOpen:n=!1,forceOpen:i=!1,children:s,className:l=""})=>{let[c,d]=k(()=>{let g=Xg(o);return g===null?n:g==="1"}),u=c||i,m=()=>{let g=!u;d(g);try{o&&localStorage.setItem(o,g?"1":"0")}catch{}},p=r.filter(Boolean);return t("section",{className:`oui-fold space-y-2 ${l}`},t("h3",null,t("button",{type:"button","aria-expanded":u,disabled:i&&!c,onClick:m,className:"w-full flex items-center gap-1.5 px-1 py-1.5 rounded-lg text-left text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 enabled:hover:text-gray-800 dark:enabled:hover:text-gray-200 enabled:hover:bg-black/5 dark:enabled:hover:bg-white/5"},t(_,{icon:"chevronRight",size:14,className:`shrink-0 transition-transform ${u?"rotate-90":""}`}),t("span",{className:"min-w-0 truncate"},e),a!=null&&t("span",{className:"font-normal tabular-nums"},a),p.length>0&&t("span",{className:"ml-auto shrink-0 normal-case tracking-normal"},t(Re,{items:p})))),u&&s)},Sn=Zg;var Qg=440,ef=620,$n=.42,tf=.5,af=24,mo=4,ks=8,rf=5,of={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],nvmeR:[61,82.5],ram:[93,38],sata:[77,107]};var nf={"":"bg-gray-500/10 text-gray-700 dark:text-gray-200",warn:"bg-amber-500/15 text-amber-700 dark:text-amber-400",bad:"bg-red-500/15 text-red-700 dark:text-red-400"},mr=()=>t("svg",{viewBox:"0 0 120 120",className:"w-full h-full",fill:"none","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},t("g",{className:"text-gray-600 dark:text-gray-300",stroke:"currentColor"},t("path",{d:"M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35"}),t("rect",{x:"17",y:"19",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"29",width:"8",height:"20",rx:"0.6"}),t("rect",{x:"17",y:"53",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"94",width:"8",height:"8",rx:"0.6"}),t("rect",{x:"32",y:"22",width:"35",height:"35",rx:"3"}),t("rect",{x:"74",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"89",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"71",y:"104",width:"12",height:"6"})),t("g",{className:"text-blue-500",stroke:"currentColor"},t("rect",{x:"42",y:"32",width:"15",height:"15"}),t("path",{d:"M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4"}),t("rect",{x:"32",y:"66",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"79",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"92",width:"35",height:"7",rx:"1"}),t("circle",{cx:"88",cy:"88",r:"6.5"}),t("path",{d:"M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0"}))),Yd=({cpu:e,graphics:a=[],cards:r=[],ports:o=[],nvme:n=[],memory:i,drives:s=[],more:l=d=>I("and {n} more",{n:d}),onMore:c={}})=>{let d=(S,y,L,D)=>(S.length<=y?S:[...S.slice(0,y-1),{key:`${L}-more`,name:l(S.length-y+1),onClick:D}]).map(E=>({...E,at:L})),u=d(r,mo,"slot",c.cards),m=d(o,mo,"port",c.ports),p=(e?1:0)+a.length+u.length+m.length,g=Math.min(n.length,mo),f=p+g>rf&&1+Math.min(s.length,ks)+g<p+g,h=d(n,f?Math.max(mo,ks-s.length):mo,f?"nvmeR":"nvme",c.nvme),b=S=>S.filter(Boolean).map(y=>({...y,pills:(y.pills||[]).filter(L=>L&&L.text)}));return{left:b([e&&{...e,key:"cpu",at:"cpu"},...a.map(S=>({...S,at:"igpu"})),...u,...f?[]:h,...m]),right:b([i&&{...i,key:"ram",at:"ram"},...f?h:[],...d(s,ks,"sata",c.drives)])}},Jd=({p:e,big:a})=>t("span",{title:e.title,className:`px-1.5 py-px rounded-md ${a?"text-[11px] leading-4":"text-[10px] leading-[14px]"} font-medium tabular-nums whitespace-nowrap ${nf[e.tone||""]}`},e.text),sf=({part:e,side:a,big:r})=>{let o=e.onClick?"button":"div",n=a==="left";return t(o,{type:e.onClick?"button":void 0,onClick:e.onClick,title:[e.name,e.title].filter(Boolean).join(" \xB7 "),"data-at":e.at,className:`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n?"items-end text-right self-end":"items-start text-left self-start"}`},t("span",{className:`max-w-full ${r?"line-clamp-2 break-words text-[13px] leading-5":"block truncate text-[11px] leading-4"} font-medium text-gray-900 dark:text-white`},e.type||e.name),e.pills.length>0&&t("span",{className:`flex flex-wrap gap-1 ${n?"justify-end":""}`},e.pills.map(i=>t(Jd,{key:i.text,p:i,big:r}))))},Xd=({className:e="",...a})=>{let{left:r,right:o}=Yd(a);return t("ul",{className:`oui-board-list min-w-0 divide-y divide-gray-200/70 dark:divide-white/[0.07] ${e}`},[...r,...o].map(n=>{let i=n.onClick?"button":"div";return t("li",{key:`${n.at}-${n.key}`},t(i,{type:n.onClick?"button":void 0,onClick:n.onClick,title:[n.name,n.title].filter(Boolean).join(" \xB7 "),className:"w-full flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-left"},t("span",{className:"min-w-0 text-[13px] leading-5 font-medium text-gray-900 dark:text-white wrap-anywhere"},n.type||n.name),n.pills.length>0&&t("span",{className:"ml-auto flex flex-wrap justify-end gap-1"},n.pills.map(s=>t(Jd,{key:s.text,p:s,big:!0})))))}))},Kd=({parts:e,side:a,big:r})=>{let o=[];return e.forEach(n=>{let i=o[o.length-1];i&&i[0].at===n.at?i.push(n):o.push([n])}),t("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},o.map(n=>t("div",{key:n[0].at,className:"flex flex-col gap-1.5 min-w-0"},n.map(i=>t(sf,{key:i.key,part:i,side:a,big:r})))))},lf=(e,a,r,o)=>{let n=e.getBoundingClientRect(),i=a.getBoundingClientRect();if(!n.width||!i.width)return[];let s={};return e.querySelectorAll(".oui-board-item").forEach(l=>{let c=l.getBoundingClientRect(),d=c.left<i.left;(s[l.dataset.at]||(s[l.dataset.at]={left:d,rows:[]})).rows.push({x:(d?c.right+6:c.left-6)-n.left,y:c.top+(o?10:8)-n.top})}),Object.keys(s).map(l=>{let{left:c,rows:d}=s[l],u=c?i.left-n.left-4:i.right-n.left+4,m=d.map(y=>y.y),p=Math.min(...m),g=Math.max(...m),f=i.left-n.left+r[l][0]/120*i.width,h=i.top-n.top+r[l][1]/120*i.height,b=Math.min(g,Math.max(p,h)),S=d.map(y=>`M${y.x.toFixed(1)} ${y.y.toFixed(1)}H${u.toFixed(1)}`).join("")+(g>p?`M${u.toFixed(1)} ${p.toFixed(1)}V${g.toFixed(1)}`:"")+`M${u.toFixed(1)} ${b.toFixed(1)}L${f.toFixed(1)} ${h.toFixed(1)}`;return{at:l,d:S,tx:f,ty:h}})},cf=({onWide:e,drawing:a,at:r,lineClass:o="text-blue-500 dark:text-blue-400",large:n,list:i,board:s,boardTitle:l,children:c,...d})=>{let u=z(null),m=z(null),[p,g]=k(!1),[f,h]=k(!1),[b,S]=k($n),[y,L]=k(0),[D,E]=k([]);V(()=>{e&&e(p)},[p]);let q=()=>{let M=u.current;if(!M)return;let W=M.clientWidth>=Qg,B=!!n&&M.clientWidth>=ef;g(W),h(B),B&&S(Math.round(Math.min(tf,Math.max($n,(M.clientHeight-(s?af:0))/M.clientWidth))*200)/200);let j=W&&m.current&&m.current.previousElementSibling;L(j&&s?Math.max(0,Math.round(j.getBoundingClientRect().top-m.current.getBoundingClientRect().top)):0);let ae=W&&m.current?lf(M,m.current,{...of,...r},B):[];E(ue=>JSON.stringify(ue)===JSON.stringify(ae)?ue:ae)};Me(q),V(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",q),()=>window.removeEventListener("resize",q);let M=new ResizeObserver(()=>requestAnimationFrame(q));return M.observe(u.current),()=>M.disconnect()},[]);let $=p?Yd(d):null,J=(M,W)=>s&&t("p",{title:l||s,style:W,className:`oui-board-name truncate text-center ${f?"text-sm":"text-[13px]"} leading-6 h-6 font-semibold text-gray-900 dark:text-white ${M}`},s);return i&&!p?t("div",{ref:u},J("pl-2"),t("div",{ref:m,className:"group/pic relative w-full max-w-56 aspect-square mx-auto"},t("div",{className:"absolute inset-0"},a||t(mr,null)),c),t(Xd,{...d,className:"mt-3"})):t("div",{ref:u,style:p&&f?{gridTemplateColumns:`minmax(0,1fr) minmax(15rem,${b*100}%) minmax(0,1fr)`}:void 0,className:p?`relative h-full grid content-center ${f?"":"grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)]"} gap-x-7`:"absolute inset-0"},p?J("col-span-3",{marginTop:-y,marginBottom:y,paddingLeft:"1.6%"}):J("absolute inset-x-0 top-0 pl-2"),p&&t(Kd,{parts:$.left,side:"left",big:f}),t("div",{ref:m,style:p&&f&&b>$n?{marginBlock:`${($n/b-1)*50}%`}:void 0,className:`group/pic ${p?"relative w-full aspect-square self-center":s?"absolute inset-x-0 bottom-0 top-6":"absolute inset-0"}`},t("div",{className:"absolute inset-0"},a||t(mr,null)),c),p&&t(Kd,{parts:$.right,side:"right",big:f}),p&&t("svg",{className:`absolute inset-0 w-full h-full pointer-events-none ${o}`,fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"},D.map(M=>t("g",{key:M.at},t("path",{d:M.d,opacity:"0.75"}),t("circle",{cx:M.tx,cy:M.ty,r:"3",fill:"currentColor",stroke:"none"})))))},Ns=cf;var df=e=>{let a=String(e||"").replace(/\((R|TM|C)\)/gi,"").replace(/\s+/g," ").trim();return/^unknown$/i.test(a)?"":a},uf=e=>String(e).replace(/^(nvme\d+n\d+|mmcblk\d+|sata\d+|sas\d+)p\d+$/,"$1").replace(/^([svx]+d[a-z]+)\d+$/,"$1"),Cs=e=>{let a=(e||[]).filter(o=>o&&o.dev).map(o=>({dev:String(o.dev),name:df(o.name),short:o.short||String(o.dev)})),r={};return a.forEach(o=>{o.name&&(r[o.name]=(r[o.name]||0)+1)}),o=>{let n=uf(o),i=a.find(l=>l.dev===n)||a.find(l=>/^nvme\d+$/.test(n)&&l.dev.startsWith(`${n}n`))||a.find(l=>l.dev===n.replace(/^(nvme\d+)n\d+$/,"$1"))||{short:String(o)};if(!i.name)return{dev:String(o),short:i.short,name:i.short,twin:!1,known:!1,text:i.short};let s=r[i.name]>1;return{dev:String(o),short:i.short,name:i.name,twin:s,known:!0,text:s?`${i.name} (${i.short})`:i.name}}},pf=({of:e,title:a,plain:r=!1,wrap:o=!1,className:n=""})=>t("span",{className:`oui-device group/dev inline-flex items-baseline gap-1.5 min-w-0 max-w-full rounded-sm ${o?"flex-wrap":""} ${n}`,title:a||[e.name,e.name!==e.dev&&e.dev].filter(Boolean).join(" \xB7 "),tabIndex:r||!e.known?void 0:0},t("span",{className:o?"min-w-0 wrap-anywhere":"truncate"},e.name),e.known&&!r&&t("span",{className:"shrink-0 font-mono font-normal text-[11px] text-gray-500 dark:text-gray-400 hidden group-focus/dev:inline"},e.short)),_n=pf;var Zd=(e,a)=>{if(e<1)return[];let r=Math.ceil(e/Math.max(1,a)),o=Math.floor(e/r),n=Array.from({length:r},(i,s)=>o+(s<e%r?1:0));return n[0]>1&&n[r-1]===1?[n.pop(),...n]:n},mf=({min:e=208,gap:a=8,max:r=6,className:o="",children:n})=>{let i=z(null),[s,l]=k(1),c=$t(n).filter(m=>m&&typeof m=="object"),d=()=>{i.current&&l(Math.min(r,Math.max(1,Math.floor((i.current.clientWidth+a)/(e+a)))))};Me(d),Me(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d);let m=new ResizeObserver(()=>requestAnimationFrame(d));return m.observe(i.current),()=>m.disconnect()},[]);let u=Zd(c.length,s).flatMap(m=>Array(m).fill(m));return t("div",{ref:i,className:`flex flex-wrap ${o}`,style:{gap:`${a}px`}},c.map((m,p)=>t("div",{key:m.key??p,className:"flex min-w-0 *:w-full",style:{flex:`1 1 calc((100% - ${(u[p]-1)*a}px) / ${u[p]} - 0.5px)`}},m)))},Ms=mf;var Qd="absolute bg-blue-400 dark:bg-blue-600",Ss=21,Tn=34,eu=12,tu=14,gf=({icon:e,label:a,note:r,title:o})=>t("div",{"data-head":!0,title:o,className:"flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/80 dark:bg-white/10"},e&&t("span",{className:"shrink-0 text-blue-600 dark:text-blue-400"},t(_,{icon:e,size:20})),t("span",{className:"min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere"},a),r!=null&&t("span",{className:"shrink-0 text-xs text-gray-500 dark:text-gray-400"},r)),ff=({icon:e,label:a,note:r,title:o,min:n=208,gap:i=8,className:s="",children:l})=>{let c=z(null),[d,u]=k(!1),m=$t(l).filter(h=>h&&typeof h=="object"),p=()=>{c.current&&u(c.current.clientWidth>=2*(n+Tn+eu)+i)};Me(p),Me(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p);let h=new ResizeObserver(()=>requestAnimationFrame(p));return h.observe(c.current),()=>h.disconnect()},[m.length]);let g=Math.ceil(m.length/2),f=d?[m.slice(0,g),m.slice(g)]:[m];return t("div",{ref:c,role:"group","aria-label":typeof a=="string"?a:void 0,className:`min-w-0 rounded-2xl bg-gray-100/60 dark:bg-white/[0.03] ${s}`,style:{padding:`${eu}px`}},t(gf,{icon:e,label:a,note:r,title:o}),m.length>0&&t("div",{className:"flex items-start",style:{gap:`${i}px`}},f.map((h,b)=>t("div",{key:b,"data-column":h.length,className:"min-w-0 flex-1 basis-0"},h.map((S,y)=>t("div",{key:S.key??y,className:"relative flex",style:{paddingTop:`${y?8:tu}px`,paddingLeft:`${Tn}px`}},t("span",{"aria-hidden":"true",className:Qd,style:{left:`${Ss}px`,width:"2px",top:0,height:y===h.length-1?`calc(50% + ${(y?8:tu)/2+1}px)`:"100%"}}),t("div",{"data-wired":!0,className:"relative flex min-w-0 flex-1 basis-0"},t("span",{"aria-hidden":"true",className:Qd,style:{left:`${Ss-Tn}px`,width:`${Tn-Ss}px`,top:"calc(50% - 1px)",height:"2px"}}),t("div",{className:"flex w-full min-w-0 *:w-full"},S))))))))},$s=ff;var bf={ok:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},hf={warning:"warn",error:"error"},xf=(e,a)=>{let r=z(null),[o,n]=k(0),i=z(a);return Me(()=>{i.current!==a&&(i.current=a,n(0))},[a]),Me(()=>{let s=r.current;if(!e||!s)return;let l=()=>n(d=>{let u=s.clientWidth;if(d)return u>d?0:d;let[m,p]=s.children;if(!p||!u)return 0;let g=m.getBoundingClientRect(),f=p.getBoundingClientRect(),h=parseFloat(getComputedStyle(m).lineHeight)||24;return f.top>=g.bottom-2||g.height>h*1.6||f.height>44||p.scrollWidth>p.clientWidth+1?u:0});l();let c=new ResizeObserver(l);return c.observe(s),()=>c.disconnect()},[e,a,o]),[r,!o]},wf=({title:e,note:a,tone:r,chips:o,actions:n,fill:i,state:s,children:l,className:c="",...d})=>{let[u,m]=xf(!!o,typeof e=="string"?e:""),p=o&&m;return t("section",{"aria-label":typeof e=="string"?e:void 0,className:`@container min-w-0 rounded-2xl panel p-4 ${i?"flex flex-col ":""}${c}`,"data-oui-state":(s??(a?hf[r]:""))||void 0,...d},t("div",{ref:u,className:"flex flex-wrap items-center gap-x-3 gap-y-1.5 min-h-8"},t("h3",{className:"min-w-0 text-base font-semibold text-gray-900 dark:text-white"},e),(a||n||p)&&t("div",{className:"ml-auto min-w-0 flex flex-wrap items-center justify-end gap-2"},p&&t("span",{"data-chips":"row",className:"min-w-0 inline-flex"},o),a&&t("span",{className:`text-sm font-medium ${bf[r]||"text-gray-600 dark:text-gray-400"}`},a),n)),o&&!m&&t("div",{"data-chips":"text",className:"mt-1"},jr(o,{plain:!0})),t("div",{className:`mt-3 ${i?"flex-1 min-h-0 flex flex-col":""}`},l))},Oa=wf;var ru=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",_s=22,au=2*Math.PI*_s,yf=e=>`${e}%`,vf=({pct:e,label:a,value:r,sub:o,title:n,tone:i,size:s=56,format:l=yf})=>{let c=e!=null&&!Number.isNaN(Number(e)),d=c?Math.max(0,Math.min(100,Number(e))):0,u=r!==void 0?r:c?l(Math.round(Number(e))):"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:n},t("div",{className:"relative shrink-0",style:{width:`${s}px`,height:`${s}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:_s,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&t("circle",{cx:"28",cy:"28",r:_s,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":au,"stroke-dashoffset":au*(1-d/100),className:`${i||ru(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${s>=88?"text-lg font-bold":s>=64?"text-xs":"text-[11px]"}`},u)),a&&t("span",{className:"mt-1 text-[11px] leading-tight text-center text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto max-w-full"},a),o&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},o))},Ye=vf;var ou={ok:["shieldCheck","bg-green-600/15 text-green-600 dark:text-green-400","ok"],warning:["warning","bg-amber-500/15 text-amber-600 dark:text-amber-400","warn"],error:["warning","bg-red-500/15 text-red-600 dark:text-red-400","error"],unknown:["help","bg-amber-500/15 text-amber-600 dark:text-amber-400","warn"],busy:["refresh","bg-gray-500/10 text-gray-500 dark:text-gray-400","busy"],quiet:["shield","bg-gray-500/10 text-gray-500 dark:text-gray-400","stop"]},kf=({value:e,pct:a})=>e??(a==null||Number.isNaN(Number(a))?"\u2014":`${Math.round(Number(a))}%`),Nf=({state:e,title:a,finding:r,note:o,icon:n,actions:i,rings:s,label:l,children:c,className:d=""})=>{let[u,m,p]=ou[e]||ou.quiet,g=r&&!["warn","error"].includes(p)?r.tone==="error"?"error":"warn":p;return t("section",{"aria-label":l,"data-state":e,className:`@container rounded-2xl panel ${g?`oui-state-edge oui-state-${g}`:""} ${d}`},t("div",{className:"p-4 flex flex-wrap items-center gap-x-4 gap-y-4"},t("span",{className:`w-14 h-14 rounded-2xl grid place-items-center shrink-0 ${m}`},t(_,{icon:n||u,size:30})),t("div",{role:"status",className:"min-w-0 flex-1 basis-48"},t("h2",{className:"text-xl font-bold leading-snug text-gray-900 dark:text-white"},a),r?t("p",{className:"mt-0.5 text-sm",title:r.title},t("span",{className:`font-medium ${r.tone==="error"?"text-red-600 dark:text-red-400":"text-amber-700 dark:text-amber-400"}`},r.text),r.so&&t("span",{className:"block text-gray-600 dark:text-gray-300"},r.so)):o&&t("p",{className:"mt-0.5 text-sm text-gray-600 dark:text-gray-300"},o)),i&&t("div",{className:"flex flex-wrap items-center gap-2"},i),s&&s.length>0&&t("div",{className:"flex gap-1 @2xl:gap-3 max-@2xl:w-full max-@2xl:justify-between"},s.map(f=>{let h=f.onClick?"button":"div";return t(h,{key:f.key,type:f.onClick?"button":void 0,onClick:f.onClick,title:f.title,"data-ring":f.key,className:`min-w-0 rounded-xl px-1.5 py-0.5 ${f.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},t(Ye,{size:52,pct:f.pct,tone:f.tone,value:t("span",{className:"text-xs font-bold tracking-tight whitespace-nowrap text-gray-900 dark:text-white"},kf(f))}),t("span",{className:"block mt-0.5 text-center text-xs text-gray-500 dark:text-gray-400"},f.label))})),c&&t("div",{className:"w-full"},c)))},fa=Nf;var nu={ok:"bg-green-500",warning:"bg-amber-500",error:"bg-red-500",info:"bg-blue-500",off:"bg-gray-400"},Cf=({items:e,empty:a,label:r,className:o=""})=>{let n=(e||[]).filter(Boolean);return n.length?t("ul",{"aria-label":r,className:`space-y-0.5 ${o}`},n.map((i,s)=>{let l=i.onClick?"button":"div";return t("li",{key:i.id||s,"data-tone":i.tone,className:"relative pl-5"},s<n.length-1&&t("span",{"aria-hidden":"true",className:"absolute left-[5px] top-4 -bottom-3 w-0.5 bg-gray-200 dark:bg-white/10"}),t("span",{"aria-hidden":"true",className:`absolute left-0 top-[9px] w-3 h-3 rounded-full ${nu[i.tone]||nu.info}`}),t(l,{type:i.onClick?"button":void 0,onClick:i.onClick,title:i.title,className:`w-full min-w-0 text-left rounded-lg px-2 py-1 ${i.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},t("span",{className:"flex items-baseline gap-3"},t("span",{className:"min-w-0 text-sm text-gray-900 dark:text-white wrap-anywhere"},i.text),i.when&&t("span",{className:"ml-auto shrink-0 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap"},i.when)),i.detail&&t("span",{className:"block truncate text-xs text-gray-500 dark:text-gray-400"},i.detail),i.says&&t("span",{className:"sr-only"},i.says)))})):a?t("p",{className:`text-sm text-gray-500 dark:text-gray-400 ${o}`},a):null},ba=Cf;var Mf=864e5,Sf=e=>{try{let a=JSON.parse(localStorage.getItem(e));if(a&&Number.isFinite(a.at))return{at:a.at,ids:Array.isArray(a.ids)?a.ids:[]}}catch{}return{at:Date.now()-Mf,ids:[]}},iu=(e,a)=>(e||[]).filter(r=>r&&(r.counts??(r.tone==="warning"||r.tone==="error"))&&(r.at==null?!a.ids.includes(r.id):r.at>a.at)),$f=({items:e,store:a="oui-notices",onOpen:r,onAll:o,error:n,empty:i=I("Nothing happened yet."),title:s=I("Notifications"),allLabel:l=I("Show all"),newLabel:c=u=>ar(u,"{n} new","{n} new"),className:d=""})=>{let[u,m]=k(!1),[p,g]=k(()=>Sf(a)),f=z(null);ra(u,m,[f]);let h=(e||[]).filter(Boolean),b=iu(h,p).length;V(()=>{if(!u||!b)return;let y={at:Math.max(p.at,...h.map(L=>L.at||0)),ids:h.filter(L=>L.at==null).map(L=>L.id)};try{localStorage.setItem(a,JSON.stringify(y))}catch{}g(y)},[u,b]);let S=()=>{!u&&r&&r(),m(!u)};return t("div",{className:`relative ${d}`,ref:f},t("button",{type:"button",onClick:S,title:s,"aria-label":b?`${s}, ${c(b)}`:s,"aria-haspopup":"dialog","aria-expanded":u,className:"relative p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t(_,{icon:"bell",size:20}),b>0&&t("span",{"data-new":!0,className:"absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center"},b>9?"9+":b)),u&&t("div",{role:"dialog","aria-label":s,className:"absolute right-0 mt-2 w-96 max-sm:fixed max-sm:inset-x-2 max-sm:top-14 max-sm:mt-0 max-sm:w-auto rounded-xl panel panel-dialog shadow-xl z-50 p-2"},t("div",{className:"flex items-center justify-between gap-2 px-2 pt-1 pb-1.5"},t("h2",{className:"text-sm font-semibold text-gray-900 dark:text-white"},s),o&&t("button",{type:"button",onClick:()=>{m(!1),o()},className:"px-2.5 py-1 rounded-lg text-xs font-medium text-gray-900 dark:text-white bg-gray-200/70 dark:bg-white/10 hover:bg-gray-300/70 dark:hover:bg-white/15 transition-colors"},l)),t("div",{className:"max-h-[min(26rem,70dvh)] overflow-y-auto scrollbar-thin px-2 pb-1"},n&&t("p",{className:"pb-1.5 text-sm text-gray-600 dark:text-gray-400"},n),t(ba,{label:s,empty:n?void 0:i,items:h.map(y=>({...y,onClick:y.onClick&&(()=>{m(!1),y.onClick()})}))}))))},Ts=$f;var _f={warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400"},Tf=({title:e,items:a,least:r,className:o=""})=>{let n=(a||[]).filter(i=>i&&i[1]!==null&&i[1]!==void 0&&i[1]!==!1&&i[1]!=="");return n.length?t("section",{"aria-label":e,className:`@container min-w-0 ${o}`},e&&t("h3",{className:"mb-1 text-sm font-semibold text-gray-900 dark:text-white"},e),t("dl",{className:`oui-facts grid ${r?"gap-x-6":"grid-cols-1 @md:grid-cols-2 gap-x-8"}`,style:r?{gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, ${r}px), 1fr))`}:void 0},n.map(([i,s,l={}],c)=>t("div",{key:`${c}-${i}`,title:l.title,className:`min-w-0 flex items-baseline justify-between gap-3 py-1.5 border-b border-black/[0.06] dark:border-white/[0.07] ${l.wide?"@md:col-span-2":""}`},t("dt",{className:"shrink-0 text-sm text-gray-600 dark:text-gray-400"},i),t("dd",{className:`min-w-0 text-sm text-right wrap-anywhere tabular-nums ${l.mono?"font-mono":""} ${_f[l.tone]||"text-gray-900 dark:text-white"}`},s))))):null},Pa=Tf;var Af=({series:e,max:a,least:r=1,points:o=40,height:n=44,label:i,className:s=""})=>{let l=a||Math.max(r,...e.flatMap(m=>m.values.filter(p=>p!=null))),c=100,d=(m,p)=>c-(m.values.length-1-p)/(o-1)*c,u=m=>38-Math.max(0,Math.min(m,l))/l*35;return t("svg",{role:i?"img":void 0,"aria-label":i,"aria-hidden":i?void 0:"true",viewBox:"0 0 100 40",preserveAspectRatio:"none",className:`block w-full ${s}`,style:{height:`${n}px`}},t("line",{x1:"0",x2:"100",y1:"39",y2:"39","stroke-width":"1","vector-effect":"non-scaling-stroke",className:"stroke-black/10 dark:stroke-white/10"}),e.map(m=>{let p=m.values.map((f,h)=>f==null?null:[d(m,h),u(f)]).filter(f=>f&&f[0]>=-3);if(p.length<2)return null;let g=p.map((f,h)=>`${h?"L":"M"}${f[0].toFixed(2)},${f[1].toFixed(2)}`).join("");return t("g",{key:m.key,className:m.tone||"text-blue-500"},t("path",{d:`${g}L${p[p.length-1][0].toFixed(2)},39L${p[0][0].toFixed(2)},39Z`,fill:"currentColor","fill-opacity":"0.12"}),t("path",{d:g,fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round","stroke-linecap":"round","vector-effect":"non-scaling-stroke"}))}))},go=Af;var As={ok:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},Ra=({rpm:e,state:a,size:r=72,className:o=""})=>{let n=Number(e),i=e!=null&&e!==""&&Number.isFinite(n),s=i&&n>0,l=s?Math.max(.45,Math.min(4,1440/n)):0;return t("svg",{"aria-hidden":"true","data-turning":s?"yes":"no",viewBox:"0 0 72 72",width:r,height:r,fill:"none",stroke:"currentColor","stroke-width":"2",className:`oui-fan block shrink-0 ${As[a]||(s?As.ok:As.off)} ${o}`},t("rect",{x:"2",y:"2",width:"68",height:"68",rx:"12",fill:"currentColor","fill-opacity":"0.1","stroke-dasharray":i?void 0:"5 4"}),t("circle",{cx:"36",cy:"36",r:"28"}),t("g",{className:s?"animate-spin motion-reduce:animate-none":"",style:{transformOrigin:"36px 36px",animationDuration:s?`${l}s`:void 0}},[0,72,144,216,288].map(c=>t("path",{key:c,transform:`rotate(${c} 36 36)`,d:"M36 31C33 22 37 13 46 12C49 19 46 27 40 32Z",fill:"currentColor","fill-opacity":"0.45","stroke-width":"1.5","stroke-linejoin":"round"}))),t("circle",{cx:"36",cy:"36",r:"5",fill:"currentColor"}),[[10,10],[62,10],[10,62],[62,62]].map(([c,d])=>t("circle",{key:`${c}-${d}`,cx:c,cy:d,r:"1.6",fill:"currentColor",stroke:"none"})))};var su={ok:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400"},lu=({children:e})=>t("dd",{className:"oui-figure-pill flex h-[1.125rem] min-w-0 flex-[1_0_0] flex-wrap overflow-hidden"},t("i",{"aria-hidden":"true",className:"h-full w-px"}),t("span",{className:"whitespace-nowrap rounded-md bg-gray-200/70 px-1.5 text-[11px] leading-[1.125rem] tabular-nums text-gray-600 dark:bg-white/[0.08] dark:text-gray-300"},e)),cu=e=>[e.title,typeof e.sub=="string"&&e.sub].filter(Boolean).join(`
`)||void 0,Ef=({items:e,label:a,least:r=92,large:o=1/0,tiles:n=!1,className:i=""})=>{let s=(e||[]).filter(l=>l&&l.value!==null&&l.value!==void 0&&l.value!==!1&&l.value!=="");return s.length?n?t("dl",{"aria-label":a,className:`oui-figures grid gap-2 min-w-0 ${i}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${Math.max(r,128)}px), 1fr))`}},s.map(l=>t("div",{key:l.label,title:cu(l),className:"min-w-0 flex flex-col gap-0.5 rounded-xl bg-gray-100/80 px-3 py-2 dark:bg-white/[0.05]"},t("dt",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"},l.icon&&t(_,{icon:l.icon,size:14,className:`shrink-0 ${l.hue||""}`}),t("span",{className:"min-w-0 wrap-break-word"},l.label)),t("div",{className:"mt-auto flex items-center gap-1.5"},t("dd",{className:`min-w-0 truncate text-lg font-bold leading-tight tabular-nums ${su[l.tone]||"text-gray-900 dark:text-white"}`},l.value),l.sub&&t(lu,null,l.sub))))):t("dl",{"aria-label":a,className:`oui-figures grid gap-x-3 gap-y-3 min-w-0 ${i}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${r}px), 1fr))`}},s.map((l,c)=>t("div",{key:l.label,title:cu(l),className:"min-w-0 flex flex-col"},t("div",{className:"order-2 flex items-start gap-1.5"},t("dt",{className:"min-w-0 text-xs leading-[1.125rem] text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto"},l.label),l.sub&&t(lu,null,l.sub)),t("dd",{className:`truncate leading-[1.40625rem] tabular-nums ${c<o?"text-lg font-bold":"text-sm font-semibold"} ${su[l.tone]||"text-gray-900 dark:text-white"}`},l.value)))):null},Ba=Ef;var Es=12,Lf=18,Df=32,fo=4,du=20,Of=e=>e>=90?"bg-amber-500":"bg-blue-500",uu=(e,a)=>Math.max(1,Math.floor((e+fo)/(a+fo))),Pf=(e,a,r=Es)=>{let o=uu(a,r);if(e<=o)return e;for(let n=o;n>=o/2;n-=1)if(e%n===0)return n;return Math.ceil(e/Math.ceil(e/o))},Rf=(e,a,r=Es)=>{let o=(a-du*(e.length-1))/e.length,n=e.length>1&&e.every(s=>s<=uu(o,r)),i=e.map(s=>n?s:Pf(s,a,r));return{beside:n,per:i,wide:i.map(s=>((n?o:a)+fo)/s-fo),rows:n?1:Math.max(...e.map((s,l)=>Math.ceil(s/i[l])))}},Bf=({c:e,height:a,wide:r,small:o,figures:n,tone:i,onClick:s,pressed:l})=>{let c=s?"button":"span",d=e.title||`CPU ${e.id}: ${e.off?I("off"):e.pct==null?"\u2013":Jc(Math.round(e.pct))}`,u=t(c,{type:s?"button":void 0,onClick:s?()=>s(e):void 0,"aria-pressed":s&&l?!!l(e):void 0,title:d,"data-core":e.id,style:{height:`${a}px`},className:`relative block w-full min-w-0 ${r<18?"rounded-[4px]":"rounded-md"} overflow-hidden ${e.off?"border border-dashed border-gray-400/70 dark:border-white/25":"bg-gray-200/80 dark:bg-white/[0.08]"}`},!e.off&&e.pct!=null&&t("span",{className:`absolute inset-x-0 bottom-0 transition-[height] duration-500 ${i(e.pct)}`,style:{height:`${Math.max(3,Math.min(100,e.pct))}%`}}),t("span",{className:"sr-only"},d));return!n&&e.name==null?u:t("div",{className:"min-w-0"},e.name!=null&&t("span",{"aria-hidden":"true",className:"block mb-0.5 text-center text-[10px] leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400"},e.name),u,n&&t("span",{"aria-hidden":"true",className:`oui-core-figure block mt-0.5 text-center leading-tight whitespace-nowrap tabular-nums text-gray-700 dark:text-gray-300 ${o?"text-[10px]":"text-xs"}`},e.off?I("off"):o&&e.short||e.value||"\u2013"),e.sub!=null&&t("span",{"aria-hidden":"true",className:`oui-core-figure block text-center leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400 ${o?"text-[10px]":"text-xs"}`},o&&e.subShort||e.sub))},If=({cores:e,height:a=56,label:r,tone:o=Of,onClick:n,pressed:i,className:s=""})=>{let l=z(null),[c,d]=k(0);Me(()=>{let y=l.current,L=()=>d(y.clientWidth);L();let D=new ResizeObserver(L);return D.observe(y),()=>D.disconnect()},[]);let u=[...new Set(e.map(y=>y.kind||""))].map(y=>[y,e.filter(L=>(L.kind||"")===y)]),m=e.some(y=>y.value!=null),{beside:p,per:g,wide:f,rows:h}=Rf(u.map(([,y])=>y.length),c||320,m?Lf:Es),b=Math.min(...f)<Df,S=h>2?Math.max(20,Math.round(a*2/h)):a;return t("div",{ref:l,role:"group","aria-label":r,"data-beside":p,className:`oui-cores grid min-w-0 ${s}`,style:{gap:p?`${du}px`:"12px",gridTemplateColumns:`repeat(${p?u.length:1}, minmax(0, 1fr))`}},u.map(([y,L],D)=>t("div",{key:y,"data-kind":y,className:"min-w-0"},y&&t("div",{className:"mb-1 text-xs text-gray-500 dark:text-gray-400"},y),t("div",{className:"grid",style:{gap:`${fo}px`,gridTemplateColumns:`repeat(${g[D]}, minmax(0, 1fr))`}},L.map(E=>t(Bf,{key:E.id,c:E,height:S,wide:f[D],small:b,figures:m,tone:o,onClick:n,pressed:i}))))))},bo=If;var Ff={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"],off:["bg-gray-400 dark:bg-gray-500",null]},zf={warning:"text-amber-700 dark:text-amber-400",accent:"text-blue-600 dark:text-blue-400"},jf=({image:e,icon:a="package",hue:r,label:o,state:n,note:i,noteTone:s,says:l,title:c,dashed:d,small:u,onClick:m,onContextMenu:p,className:g="",...f})=>{let h=m?"button":"div",b=Ff[n],S=n==="off";return t(h,{type:m?"button":void 0,onClick:m,onContextMenu:p,title:c||l,"data-state":n,...f,className:`min-w-0 flex flex-col items-center rounded-2xl px-1 text-center ${u?"gap-1 py-1":"gap-1.5 py-2"} ${m?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""} ${g}`},t("span",{className:`relative ${u?"w-10 h-10":"w-14 h-14"}`},t("span",{className:`w-full h-full ${u?"rounded-xl":"rounded-2xl"} grid place-items-center overflow-hidden ${S?"opacity-50 grayscale":""} ${d?"border-2 border-dashed border-gray-300 dark:border-white/20 text-gray-500 dark:text-gray-400":e?"":"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"}`,style:r&&!e&&!d?{color:r,background:`${r}26`}:void 0},e?t("img",{src:e,alt:"",className:"w-full h-full object-contain"}):t(_,{icon:a,size:u?20:26})),b&&t("span",{"aria-hidden":"true",className:`absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${b[0]}`},b[1]&&t(_,{icon:b[1],size:11}))),t("span",{className:`w-full text-xs font-medium leading-tight line-clamp-4 wrap-break-word ${S?"text-gray-500 dark:text-gray-400":"text-gray-900 dark:text-white"}`},o),i&&t("span",{className:`${u?"-mt-0.5":"-mt-1"} text-[11px] leading-tight ${zf[s]||"text-gray-500 dark:text-gray-400"}`},i),l&&t("span",{className:"sr-only"},l))},ho=({children:e,label:a,className:r=""})=>t("div",{role:"group","aria-label":a,className:`grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] @md:grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2 ${r}`},e),xo=jf;var pu={ok:"text-cyan-500",warning:"text-amber-500",error:"text-red-500"},Ia=({celsius:e,state:a="ok",from:r=15,to:o=100,size:n=48,className:i=""})=>{let s=Number(e),l=e!=null&&e!==""&&Number.isFinite(s),d=36-(l?Math.max(.04,Math.min(1,(s-r)/(o-r))):0)*28;return t("svg",{"aria-hidden":"true","data-state":l?a:"unknown",viewBox:"0 0 24 56",width:n*24/56,height:n,fill:"none",stroke:"currentColor","stroke-width":"2",className:`oui-thermo block shrink-0 ${l?pu[a]||pu.ok:"text-gray-400 dark:text-gray-500"} ${i}`},t("path",{d:"M7 34V8a5 5 0 0 1 10 0v26a9 9 0 1 1-10 0Z",fill:"currentColor","fill-opacity":"0.12","stroke-linejoin":"round","stroke-dasharray":l?void 0:"4 3"}),l&&t("circle",{cx:"12",cy:"42",r:"5",fill:"currentColor",stroke:"none"}),l&&t("path",{d:`M12 40V${d.toFixed(1)}`,"stroke-width":"4","stroke-linecap":"round",className:"transition-[d] duration-500"}),[12,19,26].map(u=>t("path",{key:u,d:`M19.5 ${u}h3`,"stroke-width":"1.5","stroke-linecap":"round",className:"text-gray-400 dark:text-gray-500",stroke:"currentColor"})))};var mu={ok:"text-green-600",warning:"text-amber-500",error:"text-red-500",busy:"text-blue-500",off:"text-gray-400 dark:text-gray-500",unknown:"text-gray-400 dark:text-gray-500"},Uf={ok:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},Ls={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"]},Wf=({p:e,size:a})=>t("span",{"data-glyph":!0,className:`relative shrink-0 grid place-items-center rounded-2xl ${e.state==="off"?"opacity-55":""} ${e.self&&!e.image?"bg-blue-500 text-onaccent":e.hue||e.image?"":"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"}`,style:{width:`${a}px`,height:`${a}px`,...e.hue&&!e.self&&!e.image?{color:e.hue,background:`${e.hue}26`}:{}}},e.image?t("img",{src:e.image,alt:"",className:"w-full h-full object-contain"}):t(_,{icon:e.icon,size:Math.round(a*.46)}),Ls[e.mark||e.state]&&t("span",{"aria-hidden":"true",className:`absolute -bottom-1 -right-1 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${Ls[e.mark||e.state][0]}`},t(_,{icon:Ls[e.mark||e.state][1],size:11}))),Hf=e=>typeof e!="string"?e:e.split(/\s+/).filter(Boolean).flatMap((a,r)=>[r?" ":null,...a.match(/[^-./_]*[-./_]+|[^-./_]+/g).map((o,n)=>t("span",{key:`${r}.${n}`,"data-part":!0,className:"inline-block max-w-full truncate align-bottom"},o))]),qf=({p:e,first:a,last:r,alone:o,mid:n})=>{let i=e.onClick?"button":"div",s=!r&&o;return t("div",{"data-point":e.id,"data-state":e.state,className:`min-w-0 flex items-center ${r&&e.below?"flex-wrap gap-x-3 gap-y-1 py-2 @md:flex-nowrap @md:py-0":"gap-3"} ${r?"":`justify-center ${!o||a&&n?"@md:justify-start":""}`}`},t(i,{type:e.onClick?"button":void 0,onClick:e.onClick,title:e.title,className:`min-w-0 max-w-full items-center rounded-xl ${s?"grid grid-rows-[1fr_auto_1fr] justify-items-center":"flex"} ${r?`gap-2.5 text-left ${e.below?"basis-full @md:basis-0 @md:flex-1":"flex-1"}`:s?"text-center":"flex-col text-center @md:flex-row @md:text-left @md:gap-2.5"} ${e.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},s&&t("span",{"aria-hidden":"true"}),t(Wf,{p:e,size:e.size||(s?52:42)}),t("span",{"data-words":!0,className:`min-w-0 max-w-full ${r?"":s?"mt-1.5 self-start":"mt-1 @md:mt-0"}`},t("span",{"data-name":typeof e.label=="string"?e.label:void 0,className:`block font-semibold leading-tight text-gray-900 dark:text-white ${r?"text-sm line-clamp-2":s?"text-xs":"text-xs @md:text-sm"}`},Hf(e.label)),e.detail&&t("span",{className:`block mt-0.5 leading-tight wrap-anywhere tabular-nums ${r?"text-xs":"text-[11px] @md:text-xs"} ${Uf[e.detailTone]||"text-gray-500 dark:text-gray-400"}`},e.detail))),e.below?t("div",{className:"pl-[52px] @md:pl-0 @md:shrink-0"},e.extra):e.extra)},Gf=(e,a,r)=>{let[o,n]=k([]);return Me(()=>{let i=e.current;if(!i)return;let s=()=>{i.querySelectorAll("[data-name]").forEach(m=>{[...m.querySelectorAll("[data-part]")].some(p=>p.scrollWidth>p.clientWidth)?m.title=m.dataset.name:m.removeAttribute("title")});let c=i.getBoundingClientRect(),d=m=>[...i.querySelectorAll("[data-point]")].find(p=>p.dataset.point===m),u=a.map(m=>{let p=d(m.from),g=d(m.to);if(!p||!g)return null;let f=p.querySelector("[data-glyph]").getBoundingClientRect(),h=p.querySelector("[data-words]").getBoundingClientRect(),b=g.querySelector("[data-glyph]").getBoundingClientRect(),S=(h.left>=f.right-1&&h.width?h.right+6:f.right)-c.left,y=f.top+f.height/2-c.top,L=b.left-c.left,D=b.top+b.height/2-c.top,E=(S+L)/2;return{id:`${m.from}>${m.to}`,state:m.state||"ok",d:`M${S.toFixed(1)} ${y.toFixed(1)}C${E.toFixed(1)} ${y.toFixed(1)} ${E.toFixed(1)} ${D.toFixed(1)} ${L.toFixed(1)} ${D.toFixed(1)}`}}).filter(Boolean);n(m=>JSON.stringify(m)===JSON.stringify(u)?m:u)};s();let l=new ResizeObserver(s);return l.observe(i),i.querySelectorAll("[data-point]").forEach(c=>l.observe(c)),()=>l.disconnect()},[r]),o},Vf={2:"@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]",3:"@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[minmax(0,1fr)_clamp(1rem,22cqi_-_4.5rem,8rem)_auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]",4:"@md:grid @md:grid-cols-[auto_minmax(1rem,1fr)_auto_minmax(1.5rem,1fr)_minmax(0,max-content)_minmax(1.5rem,1fr)_auto]"},Kf=({columns:e,links:a=[],label:r,row:o=62,wide:n=!1,className:i=""})=>{let s=(e||[]).filter(m=>m&&m.length),l=[],c=s.length>1&&!s[s.length-1].some(m=>m.extra)?Vf[s.length]:void 0,d=z(null),u=Gf(d,a,JSON.stringify([s.map(m=>m.map(p=>[p.id,p.label,p.detail,p.size,!!p.extra])),a.map(m=>[m.from,m.to,m.state])]));return s.forEach((m,p)=>{let g=p===s.length-1;p&&l.push(t("div",{key:`w${p}`,"aria-hidden":"true",className:"flex-1 min-w-4 max-w-5 @md:max-w-48"})),l.push(t("div",{key:`c${p}`,className:`grid min-w-0 ${g?n?"flex-[7_1_0]":"flex-[3_1_0]":m.length===1?`w-16 shrink-0 ${c&&!p?"@md:w-auto":"@md:w-24"}`:"w-[5.5rem] @md:w-auto @md:max-w-52 shrink-0"}`,style:{gridAutoRows:`minmax(${o}px, 1fr)`,alignItems:"center"}},m.map(f=>t(qf,{key:f.id,p:f,first:!p,last:g,alone:m.length===1,mid:!!c}))))}),t("div",{role:"group","aria-label":r,ref:d,className:`relative flex items-stretch gap-1 @md:gap-1.5 w-full min-w-0 ${c||""} ${i}`},t("svg",{"aria-hidden":"true",fill:"none",className:"absolute inset-0 w-full h-full overflow-visible pointer-events-none"},u.map(m=>t("path",{key:m.id,"data-link":m.id,d:m.d,stroke:"currentColor","stroke-width":"2","stroke-dasharray":m.state==="off"?"5 5":void 0,className:mu[m.state]||mu.unknown}))),l)},wo=Kf;var Yf="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",Jf=({shown:e,onClick:a,what:r,showLabel:o,hideLabel:n})=>t("button",{type:"button","aria-pressed":e,onClick:i=>{i.stopPropagation(),a()},"aria-label":`${e?n:o}${r?`: ${r}`:""}`,title:e?n:o,className:`shrink-0 grid place-items-center w-7 h-7 -my-1 rounded-lg transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 ${e?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`},t(_,{icon:"eye",size:15})),Xf=({value:e,what:a,showLabel:r=I("Show"),hideLabel:o=I("Hide"),className:n=""})=>{let[i,s]=k(!1);return e==null||e===""?null:t("span",{"data-secret":i?"shown":"hidden",className:`inline-flex items-center gap-1 max-w-full ${n}`},t("span",{className:"min-w-0 wrap-anywhere"},i?e:Yf),t(Jf,{shown:i,onClick:()=>s(!i),what:a,showLabel:r,hideLabel:o}))};var gr=Xf;var ha=["#3b82f6","#22b8cf","#a78bfa","#f59e0b","#ec4899","#34d399","#fb923c","#94a3b8"],gu=e=>ha[(e%ha.length+ha.length)%ha.length],Zf=({items:e,total:a,rest:r,height:o=26,legend:n=!0,label:i,className:s=""})=>{let l=(e||[]).filter(Boolean).map((u,m)=>({...u,hue:u.hue||gu(m),value:Math.max(0,Number(u.value)||0)})),c=l.reduce((u,m)=>u+m.value,0),d=Math.max(Number(a)||0,c)||1;return t("div",{className:`min-w-0 ${s}`},t("div",{role:"img","aria-label":i||l.map(u=>`${u.label} ${u.text||u.value}`).join(", "),className:"flex gap-0.5 rounded-xl overflow-hidden bg-gray-200 dark:bg-white/10",style:{height:`${o}px`}},l.filter(u=>u.value>0).map(u=>t("span",{key:u.id||u.label,"data-share":u.id||u.label,title:u.title||`${u.label}: ${u.text||u.value}`,className:"h-full transition-[width] duration-500",style:{width:`${u.value/d*100}%`,minWidth:"3px",background:u.hue}}))),n&&t("ul",{className:"mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-600 dark:text-gray-400"},[...l,r&&{...r,id:"-rest",hue:null}].filter(Boolean).map(u=>t("li",{key:u.id||u.label,title:u.title,className:"inline-flex items-center gap-1.5 min-w-0"},t("span",{"aria-hidden":"true",className:`w-2.5 h-2.5 rounded-[3px] shrink-0 ${u.hue?"":"bg-gray-300 dark:bg-white/20"}`,style:u.hue?{background:u.hue}:void 0}),t("span",{className:"min-w-0 wrap-anywhere"},u.label," ",t("b",{className:"font-semibold tabular-nums text-gray-900 dark:text-white"},u.text))))))},yo=Zf;var Qf=({x:e})=>t("div",{className:"min-w-0",title:e.title,"data-figure":e.id},t("dd",{className:`tabular-nums break-words text-gray-900 dark:text-white ${e.large?"text-lg leading-6 font-bold":"text-sm font-semibold"}`},e.text),t("dt",{className:"mt-0.5 flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400"},e.tone&&t("span",{"aria-hidden":"true",className:`mt-[3px] w-2.5 h-2.5 rounded-sm shrink-0 ${e.tone}`}),t("span",{className:"min-w-0 break-words"},e.label))),fu=({items:e,least:a,className:r})=>e.length?t("dl",{className:`grid gap-3 ${r}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(${e.length===4?`max(${a}px, 34%)`:`${a}px`}, 1fr))`}},e.map(o=>t(Qf,{key:o.id,x:o}))):null,eb=({items:e,total:a,rest:r,label:o,className:n=""})=>{let i=(e||[]).filter(Boolean),s=i.filter(c=>c.value>0&&c.id!==r),l=c=>a>0?Math.max(0,Math.min(100,c/a*100)):0;return t("div",{className:`oui-usage flex-1 min-w-0 flex flex-col justify-evenly gap-4 ${n}`},t("div",{role:"img","aria-label":`${o?`${o}: `:""}${i.map(c=>`${c.label} ${c.text}`).join(", ")}`,className:"w-full h-5 shrink-0 flex rounded-full overflow-hidden bg-gray-200/80 dark:bg-white/[0.08]"},s.map(c=>t("span",{key:c.id,"data-part":c.id,title:`${c.label}: ${c.text}`,className:`h-full shrink-0 transition-[width] duration-500 ${c.tone}`,style:{width:`${l(c.value)}%`}}))),t(fu,{items:i.filter(c=>c.large),least:120,className:"shrink-0"}),t(fu,{items:i.filter(c=>!c.large),least:84,className:"shrink-0"}))},vo=eb;var tb="#8e8e93",ab=()=>t("g",{transform:"translate(95 52) scale(.64) translate(-95 -51.5)",fill:"currentColor",stroke:"none"},t("path",{"fill-rule":"evenodd",d:"M95 17c-9.5 0-15 6.8-15 15.5 0 6-1.2 9.8-5.2 15.5C69.5 55.5 66 62 66 69.5c0 7.5 5 14 29 14s29-6.5 29-14c0-7.5-3.5-14-8.8-21.5-4-5.7-5.2-9.5-5.2-15.5C110 23.8 104.5 17 95 17zM95 47c-5.5 0-8.5 2.8-10.5 7.5-2 4.8-4.5 9-4.5 14.5 0 6 5.5 9.5 15 9.5s15-3.5 15-9.5c0-5.5-2.5-9.7-4.5-14.5C103.5 49.8 100.5 47 95 47zM89.5 27.5a3.2 4 0 1 0 0 8a3.2 4 0 1 0 0-8zM100.5 27.5a3.2 4 0 1 0 0 8a3.2 4 0 1 0 0-8z"}),t("ellipse",{cx:"78",cy:"81.5",rx:"12",ry:"5.5",transform:"rotate(-8 78 81.5)"}),t("ellipse",{cx:"112",cy:"81.5",rx:"12",ry:"5.5",transform:"rotate(8 112 81.5)"})),Fa=({state:e="off",os:a,hue:r="#3b82f6",width:o=190,className:n=""})=>{let i=e!=="off",s=e==="error"?"#ef4444":e==="pause"?"#f59e0b":i?r:tb;return t("svg",{viewBox:"0 0 190 122",width:o,"data-machine":e,className:`block max-w-full h-auto ${n}`,style:{color:s},fill:"none",stroke:"currentColor","stroke-width":"3","stroke-linejoin":"round","stroke-linecap":"round","aria-hidden":"true"},t("rect",{x:"8",y:"4",width:"174",height:"96",rx:"9",fill:"currentColor","fill-opacity":i?.12:.04,"stroke-dasharray":i?void 0:"7 6"}),t("path",{d:"M70 118h50M95 100v18"}),e==="off"&&t("path",{d:"M95 36v14M84 42a16 16 0 1 0 22 0","stroke-width":"4"}),e==="pause"&&t("path",{d:"M87 38v28M103 38v28","stroke-width":"7"}),e==="error"&&t("path",{d:"M95 32v24M95 69v.5","stroke-width":"7"}),e==="busy"&&t("circle",{cx:"95",cy:"52",r:"15","stroke-width":"4","stroke-dasharray":"62 32"},t("animateTransform",{attributeName:"transform",type:"rotate",from:"0 95 52",to:"360 95 52",dur:"1.4s",repeatCount:"indefinite"})),e==="run"&&(a==="windows"?t("g",{fill:"currentColor",stroke:"none"},[[77,34],[97,34],[77,54],[97,54]].map(([l,c])=>t("rect",{key:`${l}${c}`,x:l,y:c,width:"17",height:"17",rx:"2"}))):a==="linux"?t(ab,null):a&&typeof a=="object"?t("g",{transform:"translate(71 28) scale(2)","stroke-width":"1.9"},a):t("path",{d:"M66 40h58M66 53h40M66 66h50","stroke-width":"4",opacity:".55"})))},ko=({fans:e=2,width:a=270,dim:r,className:o=""})=>t("svg",{viewBox:"0 0 270 140",width:a,className:`block max-w-full h-auto ${r?"opacity-50":""} ${o}`,fill:"none","stroke-width":"3.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},t("g",{className:"text-gray-500 dark:text-gray-300",stroke:"currentColor"},t("path",{d:"M14 6v128M14 14H6M14 22h14"}),t("rect",{x:"28",y:"16",width:"232",height:"92",rx:"9"}),t("path",{d:"M58 108v14h92v-14M160 108v14h24v-14M70 122v-8M82 122v-8M94 122v-8M106 122v-8M118 122v-8M130 122v-8"})),t("g",{className:"text-blue-500",stroke:"currentColor"},Array.from({length:e},(n,i)=>{let s=e===1?144:91+i*106;return t("g",{key:i},t("circle",{cx:s,cy:"62",r:"34",fill:"currentColor","fill-opacity":".1"}),t("circle",{cx:s,cy:"62",r:"7",fill:"currentColor"}),[0,60,120,180,240,300].map(l=>t("path",{key:l,d:`M${s} 52c5-8 12-11 19-9`,transform:`rotate(${l} ${s} 62)`})))}))),No=({width:e=176,dim:a,className:r=""})=>t("svg",{viewBox:"0 0 160 140",width:e,className:`block max-w-full h-auto ${a?"opacity-50":""} ${r}`,fill:"none","stroke-width":"3.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},t("g",{className:"text-gray-500 dark:text-gray-300",stroke:"currentColor"},t("rect",{x:"26",y:"16",width:"108",height:"108",rx:"12"})),t("g",{className:"text-blue-500",stroke:"currentColor"},t("rect",{x:"50",y:"40",width:"60",height:"60",rx:"6",fill:"currentColor","fill-opacity":".12"}),t("path",{d:"M72 58l20 12-20 12z",fill:"currentColor"}),[52,70,88].map(o=>t("path",{key:o,d:`M38 ${o}h12M110 ${o}h12M${o+10} 28v12M${o+10} 100v12`}))));var rb=2e3,bu={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},Co=[],ob=()=>{let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}};var An=0,En=null,nb=()=>(An||(En=ob()),An+=1,()=>{An-=1,!An&&En&&(En(),En=null)}),ib='canvas, .xterm, [contenteditable="true"], [data-own-escape]',sb=({isOpen:e,onClose:a,title:r,children:o,message:n,size:i="md",footer:s,showFooter:l=!0,saves:c=!1,onConfirm:d,confirmLabel:u=I("Confirm"),confirmVariant:m="primary",confirmIcon:p="check",confirmDisabled:g=!1,headerExtra:f,headerBelow:h=!1,hideClose:b=!1,scrollBody:S=!0,still:y=!1,type:L,iconSize:D,cancelLabel:E=I("Cancel"),closeLabel:q=I("Close"),successLabel:$=I("Success")})=>{let J=L==="success",M=z(!1),[W,B]=k(!1),j=z(a);j.current=a,V(()=>{if(!e)return;let re={};Co.push(re);let xe=nb(),Q=ee=>{if(ee.key!=="Escape"||ee.defaultPrevented||Co[Co.length-1]!==re||M.current)return;let Ae=ee.composedPath&&ee.composedPath()[0]||ee.target;Ae&&Ae.closest&&Ae.closest(ib)||[...document.querySelectorAll('[role="menu"]')].some(Ee=>Ee.getClientRects().length>0)||(ee.preventDefault(),j.current&&j.current())};return window.addEventListener("keydown",Q),()=>{window.removeEventListener("keydown",Q),Co.splice(Co.indexOf(re),1),xe(),M.current=!1,B(!1)}},[e]),V(()=>{if(!e||!J||!a)return;let re=setTimeout(a,rb);return()=>clearTimeout(re)},[e,J,a]);let ae=re=>{if(M.current||g||!d)return;let xe;M.current=!0;try{xe=d(re)}catch(Q){throw M.current=!1,Q}if(xe&&typeof xe.then=="function"){B(!0);let Q=()=>{M.current=!1,B(!1)};Promise.resolve(xe).finally(Q)}else M.current=!1};if(!e)return null;let H=s===!1||!l?null:s||(d?t(N,null,(!c||b)&&t(U,{onClick:a,variant:"secondary",icon:"close",iconSize:D},E),t(U,{onClick:ae,variant:m,icon:p,iconSize:D,disabled:W||g},u)):b&&t(U,{onClick:a,variant:"secondary",icon:"close",iconSize:D},q)),Y=J?t("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:re=>re.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(_,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},r||$),(n||o)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},n||o)):t("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${bu[i]||bu.md} max-sm:max-w-none w-full ${h?"sm:max-h-[calc(100dvh-1.5rem)]":""}`,onClick:re=>re.stopPropagation()},t("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},t("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${f?h?"min-w-0 max-sm:flex-1 sm:shrink-0 sm:whitespace-nowrap":"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},r),f&&t("div",{className:`flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0 ${h?"max-sm:order-last max-sm:w-full":""}`},f),!b&&t("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":q},t(_,{icon:"close",size:20}))),t("div",{className:S?`${h?"min-h-0 ":""}px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible`:"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},o||n&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},n)),H&&t("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},H));return t(yn.Provider,{value:!1},t("div",{className:`fixed inset-0 m-0! z-50 overflow-y-auto scrollbar-thin ${y?"":"animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none"}`,role:"dialog","aria-modal":"true","aria-label":typeof r=="string"?r:void 0,"data-modal":!0},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),t("div",{className:`flex min-h-full items-center justify-center box-border ${J?"p-3":"p-0 sm:p-3"}`},Y)))},We=sb;var Ln=({children:e,className:a="",...r})=>t("div",{className:`@container space-y-4 ${a}`,...r},e),fr=({children:e,className:a=""})=>t("div",{className:`grid gap-4 @2xl:grid-cols-2 ${a}`},e),Os=({title:e=I("All details"),onClose:a,children:r,size:o="lg",closeLabel:n})=>t(We,{isOpen:!0,onClose:a,title:e,size:o,closeLabel:n},t("div",{className:"@container space-y-5"},r)),Mo=({icon:e,label:a,title:r,spin:o,more:n,className:i="",...s})=>t(U,{variant:"secondary",title:r||a,"aria-label":a,className:`h-7 px-2! ${i}`,...s},t(_,{icon:o?"spinner":e,size:16,className:o?"animate-spin":void 0}),n&&t("span",{className:"text-xs tabular-nums"},n)),Ps=({onClick:e,label:a=I("All details"),title:r})=>t(Mo,{icon:"info",label:a,title:r,onClick:e}),Rs=({rows:e=2,label:a=I("Loading")})=>t("div",{role:"status","aria-label":a,className:"space-y-4"},t("div",{className:"panel rounded-2xl h-[88px] animate-pulse"}),Array.from({length:e},(r,o)=>t("div",{key:o,className:"panel rounded-2xl h-52 animate-pulse"}))),Bs=({title:e,error:a,retry:r,busy:o,retryLabel:n=I("Retry")})=>t(fa,{state:"unknown",title:e,note:a,actions:r&&t(U,{variant:"secondary",keepLabel:!0,icon:"refresh",spin:o,onClick:r,disabled:o},n)}),Dn="rounded-xl bg-gray-100/70 dark:bg-white/[0.04]",br=(e,a="text-blue-500")=>e>=95?"text-red-500":e>=85?"text-amber-500":a;var hu={on:"bg-green-600/15 text-green-600 dark:text-green-400",warning:"bg-amber-500/15 text-amber-600 dark:text-amber-400",error:"bg-red-500/15 text-red-600 dark:text-red-400",off:"bg-gray-500/10 text-gray-500 dark:text-gray-400",self:"bg-blue-500 text-onaccent",plain:"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"},Ds={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"]},Tt=({icon:e,tone:a="plain",hue:r,mark:o,spin:n,size:i=40,dim:s,className:l=""})=>t("span",{className:`relative grid place-items-center shrink-0 rounded-xl ${r?"":hu[a]||hu.plain} ${s?"opacity-55":""} ${l}`,style:{width:`${i}px`,height:`${i}px`,...r?{color:r,background:`${r}26`}:{}}},t(_,{icon:n?"spinner":e,size:Math.round(i/2),className:n?"animate-spin":void 0}),Ds[o]&&t("span",{"aria-hidden":"true",className:`absolute -bottom-1 -right-1 w-[17px] h-[17px] rounded-full grid place-items-center text-white ${Ds[o][0]}`},t(_,{icon:Ds[o][1],size:10}))),So=({icon:e,label:a,note:r,title:o,checked:n,disabled:i,warning:s,onChange:l,actions:c,busy:d,clamp:u,children:m,className:p=""})=>t("div",{className:`${Dn} p-3 min-w-0 ${p}`,title:o},t("div",{className:"flex items-center gap-3"},t(Tt,{icon:e,spin:d,tone:s?"warning":n?"on":"off"}),t("div",{className:"min-w-0 flex-1"},t("div",{className:"text-sm font-semibold leading-tight text-gray-900 dark:text-white"},a),r&&t("div",{className:`mt-0.5 text-xs ${u?"line-clamp-2":""} ${s?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},r)),c,t(Rt,{checked:n,disabled:i||d,onChange:l,label:typeof a=="string"?a:void 0})),m&&t("div",{className:"mt-3"},m)),Kt=({icon:e,hue:a,tone:r,mark:o,spin:n,dim:i,label:s,note:l,noteTone:c,title:d,onClick:u,onContextMenu:m,actions:p,children:g,className:f="",...h})=>{let b=u?"button":"div";return t("div",{className:`${Dn} min-w-0 px-3 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 ${f}`,title:d,onContextMenu:m,...h},t(b,{type:u?"button":void 0,onClick:u,className:"min-w-0 flex-[1_1_12rem] flex items-center gap-3 text-left"},t(Tt,{icon:e,hue:a,tone:r,mark:o,spin:n,dim:i}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},s),l&&t("span",{className:`mt-0.5 block text-xs wrap-anywhere ${c==="error"?"text-red-600 dark:text-red-400":c==="warning"?"text-amber-700 dark:text-amber-400":c==="ok"?"text-green-700 dark:text-green-400":"text-gray-600 dark:text-gray-400"}`},l))),g,p&&t("div",{className:"ml-auto flex items-center justify-end gap-1.5"},p))},$o=({items:e,label:a,className:r=""})=>t("ul",{"aria-label":a,className:`grid gap-2 min-w-0 ${r}`},(e||[]).filter(Boolean).map(o=>t("li",{key:o.id||o.label,title:o.title,"data-can":o.ok===null?"unknown":o.ok?"yes":"no",className:`${Dn} min-w-0 flex items-center gap-3 px-3 py-2.5`},t("span",{"aria-hidden":"true",className:`w-8 h-8 rounded-full grid place-items-center shrink-0 ${o.ok?"bg-green-600/15 text-green-600 dark:text-green-400":o.bad?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-gray-200 dark:bg-white/[0.07] text-gray-500 dark:text-gray-400"}`},t(_,{icon:o.ok?"check":o.ok===null?"help":o.bad?"warning":"minus",size:16})),t("span",{className:"min-w-0 flex-1"},t("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white"},o.label),o.note&&t("span",{className:"mt-0.5 block text-xs text-gray-600 dark:text-gray-400"},o.note)),o.word&&t("span",{className:`max-w-[45%] text-right text-sm ${o.ok?"text-green-700 dark:text-green-400":o.bad?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},o.word))));var xu={ok:"text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40",warning:"text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40",error:"text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40",off:"text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5",unknown:"text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10"},hr={ok:"bg-green-600",warning:"bg-amber-500",error:"bg-red-500",off:"bg-gray-300 dark:bg-white/15",unknown:"bg-gray-300 dark:bg-white/20"},Is={ok:"check",warning:"warning",error:"close"},lb=e=>{let a=typeof e=="string"?Math.max(0,...e.split(/\s+/).map(r=>r.length)):0;return a>12?"text-[10px] tracking-tight @sm:text-[11px]":a>9?"text-[11px] tracking-tight @sm:text-xs":"text-xs"},cb=({points:e,label:a,size:r,className:o})=>t("ol",{"aria-label":a,className:`flex items-start justify-center w-full min-w-0 ${o}`},e.map((n,i)=>{let s=n.onClick?"button":"span",l=n.state==="error"||n.state==="warning";return t(N,{key:n.id},i>0&&t("li",{"aria-hidden":"true","data-line":n.line||n.state,className:"flex-1 min-w-4 max-w-36 text-center",style:{paddingTop:`${r/2-9}px`}},t("span",{className:"h-[18px] flex items-center"},t("span",{className:`h-0.5 w-full rounded-full ${hr[n.line||n.state]||hr.unknown}`})),n.note&&t("span",{className:"block text-[11px] -mx-5 text-gray-500 dark:text-gray-400 whitespace-nowrap"},n.note)),t("li",{"data-point":n.id,"data-state":n.state,className:"w-[78px] @sm:w-[92px]",style:{minWidth:`${r+12}px`}},t(s,{type:n.onClick?"button":void 0,onClick:n.onClick,title:n.says,className:"group/pt w-full flex flex-col items-center text-center rounded-xl"},t("span",{style:{width:`${r}px`,height:`${r}px`},className:`relative rounded-2xl grid place-items-center transition-colors ${n.self?"bg-blue-500 text-onaccent":`bg-gray-100 dark:bg-white/[0.07] ${n.state==="off"||n.state==="unknown"?"text-gray-400 dark:text-gray-500":"text-gray-700 dark:text-gray-200"}`} ${n.onClick&&!n.self?"group-hover/pt:bg-gray-200 dark:group-hover/pt:bg-white/[0.12]":""}`},t(_,{icon:n.icon,size:Math.round(r*.46)}),l&&t("span",{className:`absolute -top-1.5 -right-1.5 grid place-items-center w-[18px] h-[18px] rounded-full text-white ${hr[n.state]}`},t(_,{icon:Is[n.state],size:11}))),t("span",{className:`mt-1.5 ${lb(n.label)} leading-tight font-semibold text-gray-900 dark:text-white max-w-full line-clamp-2 break-words`},n.label),n.detail&&t("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere tabular-nums"},n.detail),n.says&&t("span",{className:"sr-only"},n.says))))})),db=({points:e,label:a,large:r,size:o=48,className:n=""})=>r?t(cb,{points:e,label:a,size:o,className:n}):t("ol",{"aria-label":a,className:`flex items-start w-full min-w-0 ${n}`},e.map((i,s)=>t(N,{key:i.id},s>0&&t("li",{"aria-hidden":"true",className:"flex-1 min-w-3 mt-[13px] flex items-center"},t("span",{className:`h-0.5 w-full rounded-full ${hr[i.line||i.state]||hr.unknown}`})),t("li",{"data-point":i.id,"data-state":i.state,title:i.says,className:"flex flex-col items-center text-center min-w-0 max-w-[40%] px-1"},t("span",{className:`relative grid place-items-center w-7 h-7 rounded-full ${xu[i.state]||xu.unknown}`},t(_,{icon:i.icon,size:15}),Is[i.state]&&t("span",{className:`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${hr[i.state]}`},t(_,{icon:Is[i.state],size:9}))),t("span",{className:"mt-1 text-xs font-medium leading-tight text-gray-900 dark:text-gray-100 max-w-full wrap-break-word hyphens-auto"},i.label),i.detail&&t("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere"},i.detail),i.says&&t("span",{className:"sr-only"},i.says))))),xa=db;var wu={ok:"text-blue-500",busy:"text-blue-500",unknown:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},ub={warning:["bg-amber-500 text-white","warning"],error:["bg-red-500 text-white","warning"],busy:["bg-blue-600 text-onaccent","refresh"]},At=({kind:e="hdd",state:a="unknown",free:r=!1,width:o=54,className:n=""})=>{let i=!r||a==="warning"||a==="error"?ub[a]:null;return t("span",{"data-drive":e,"data-state":a,"aria-hidden":"true",className:`relative inline-block shrink-0 ${n}`},t("svg",{width:o,height:o*80/54,viewBox:"0 0 54 80",fill:"none",stroke:"currentColor","stroke-width":"2",className:`block ${r&&!i?"text-gray-400 dark:text-gray-500":wu[a]||wu.unknown}`},t("rect",{x:"1.5",y:"1.5",width:"51",height:"77",rx:"6",fill:"currentColor","fill-opacity":r?0:.13,"stroke-dasharray":r?"5 4":void 0}),e==="hdd"?t("g",null,t("circle",{cx:"27",cy:"29",r:"18"}),t("circle",{cx:"27",cy:"29",r:"4.5",fill:"currentColor"}),t("path",{d:"M41 62L30 34","stroke-width":"3","stroke-linecap":"round"}),t("circle",{cx:"42",cy:"65",r:"4"})):t("g",null,t("rect",{x:"13",y:"13",width:"28",height:"18",rx:"2.5"}),t("rect",{x:"13",y:"38",width:"28",height:"18",rx:"2.5"}),t("path",{d:"M15 68h24","stroke-width":"3","stroke-dasharray":"3 3"}))),i&&t("span",{className:`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full grid place-items-center ${i[0]}`},t(_,{icon:i[1],size:12})))},pb={bad:"text-red-600 dark:text-red-400 font-medium",warn:"text-amber-700 dark:text-amber-400 font-medium"},wa=({kind:e,state:a,free:r,name:o,lines:n=[],says:i,title:s,selected:l=!1,onClick:c,onContextMenu:d,className:u=""})=>t(c?"button":"div",{...c?{type:"button",onClick:c,"aria-expanded":l}:{},onContextMenu:d,title:s||i,className:`grow basis-[4.75rem] max-w-[5.75rem] min-w-0 rounded-xl px-1 py-2 flex flex-col items-center text-center ${l?"bg-blue-50 dark:bg-white/10":""} ${c?"cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500":""} ${u}`},t(At,{kind:e,state:a,free:r}),t("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white w-full line-clamp-2 wrap-anywhere"},o),n.filter(Boolean).map((p,g)=>t("span",{key:g,className:`text-[11px] leading-snug w-full truncate ${pb[p.tone]||"text-gray-500 dark:text-gray-400"}`},p.text||p)),i&&t("span",{className:"sr-only"},i)),xr=({children:e,label:a,className:r=""})=>t("div",{role:"group","aria-label":a,className:`flex flex-wrap gap-y-1 ${r}`},e);var yu=({steps:e,at:a,reach:r=a,onGo:o,brief:n=!1,count:i=(c,d)=>I("{n} of {total}",{n:c,total:d}),label:s=I("Steps"),className:l=""})=>t("nav",{"aria-label":s,className:`text-xs ${l}`},t("ol",{className:"flex items-center gap-2"},e.map((c,d)=>{let u=d===a,m=!u&&d<=r&&!!o,p=t(N,null,t("span",{className:`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold ${u?"bg-blue-500 text-onaccent":d<a?"bg-green-600 text-white":"bg-gray-200 dark:bg-white/10"}`},d<a?t(_,{icon:"check",size:12}):d+1),t("span",{className:n?"sr-only":"whitespace-nowrap"},c.label)),g=`flex items-center gap-1.5 ${u?"text-gray-900 dark:text-white font-semibold":"text-gray-500 dark:text-gray-400"}`;return t("li",{key:c.id,"aria-current":u?"step":void 0,className:`flex items-center gap-2 ${u||a>=e.length&&d===e.length-1?"":"max-sm:hidden"}`},m?t("button",{type:"button",onClick:()=>o(d),className:`${g} rounded-lg px-1 -mx-1 py-0.5 cursor-pointer hover:text-gray-900 dark:hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},p):t("span",{className:g},p),d<e.length-1&&t("span",{className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden","aria-hidden":"true"}))}),t("li",{className:"sm:hidden ml-auto text-gray-500 dark:text-gray-400"},i(Math.min(a+1,e.length),e.length)))),mb={next:v("Next"),back:v("Back"),cancel:v("Cancel"),close:v("Close"),steps:v("Steps")},gb=({isOpen:e,onClose:a,title:r,size:o="xl",steps:n,step:i,onStep:s,onFinish:l,finishLabel:c=I("Create"),finishIcon:d="check",finishVariant:u="primary",brief:m,onBack:p,footer:g,finished:f=!1,still:h=!1,info:b,error:S,busy:y=!1,fast:L,iconSize:D=16,words:E={},headerExtra:q,children:$})=>{let J={...Oe(mb),...E},M=Math.max(0,Math.min(i,n.length-1)),W=M>=n.length-1,B=n[M]||{},[j,ae]=k(!1),[ue,F]=k(!1),[H,Y]=k(M),re=z(null),xe=z(-1),Q=y||ue,ee=n.findIndex(ge=>ge.problem),Ae=Math.min(H,ee===-1?n.length-1:ee);V(()=>{e||(xe.current=-1,Y(0),ae(!1))},[e]),V(()=>{if(e&&(ae(!1),Y(ge=>Math.max(ge,M)),xe.current!==M&&re.current)){let ge=xe.current===-1;xe.current=M,((ge&&window.matchMedia&&!window.matchMedia("(pointer: coarse)").matches?re.current.querySelector('input[type="text"], input:not([type])'):null)||re.current).focus({preventScroll:!0});let gt=re.current.parentElement;for(;gt&&gt.scrollHeight<=gt.clientHeight;)gt=gt.parentElement;gt&&!ge&&(gt.scrollTop=0)}},[e,M]);let Ee=ge=>{Q||s(ge)},he=()=>{if(Q||g)return;if(B.problem){ae(!0);return}if(!W){s(M+1);return}let ge=l();return ge&&typeof ge.then=="function"&&(F(!0),Promise.resolve(ge).finally(()=>F(!1))),ge},$e=ge=>{ge.key!=="Enter"||ge.defaultPrevented||ge.isComposing||ge.ctrlKey||ge.altKey||ge.metaKey||ge.target.closest('textarea, button, a, select, summary, [contenteditable="true"], [data-own-enter]')||W&&u==="danger"||(ge.preventDefault(),he())},_e=j&&B.problem||S;return t(We,{isOpen:e,onClose:()=>{Q||a()},title:r,size:o,still:h,closeLabel:J.close,headerBelow:!0,headerExtra:n.length>1||q?t(N,null,n.length>1&&t(yu,{steps:n,at:f?n.length:M,reach:Ae,onGo:f||g?void 0:Ee,brief:m,count:J.count,label:J.steps,className:"max-sm:grow"}),q):void 0,footer:t("div",{className:"w-full min-w-0"},_e&&t("p",{role:"alert",className:"mb-2 text-sm text-red-600 dark:text-red-400"},_e),g?t("div",{className:"flex flex-wrap items-center justify-end gap-2 w-full"},g):t("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5 w-full"},b&&t("div",{className:"max-lg:w-full lg:order-2 lg:flex-1 min-w-0"},b),(M>0||p)&&t(U,{className:"lg:order-1",variant:"secondary",icon:"chevronLeft",iconSize:D,disabled:Q,onClick:()=>M?Ee(M-1):p()},J.back),t("div",{className:"ml-auto lg:order-3 flex flex-wrap justify-end gap-2"},L,W?t(U,{key:"finish",variant:u,icon:d,iconSize:D,disabled:Q,onClick:he},c):t(U,{key:"next",variant:"primary",icon:"chevronRight",iconSize:D,disabled:Q,onClick:he},J.next))))},t("div",{ref:re,tabIndex:-1,role:"group","aria-label":B.label||(typeof r=="string"?r:void 0),onKeyDown:$e,className:"outline-hidden @container/step"},$))},_o=({rows:e,onEdit:a,editLabel:r=I("Change"),className:o=""})=>t("dl",{className:`rounded-xl bg-gray-100/80 dark:bg-white/5 px-3 divide-y divide-gray-200 dark:divide-white/10 ${o}`},e.filter(Boolean).map(n=>t("div",{key:n.label,className:"flex items-center gap-3 py-2 text-sm"},t("dt",{className:"w-32 max-sm:w-24 shrink-0 text-gray-500 dark:text-gray-400"},n.label),t("dd",{className:"min-w-0 flex-1 text-gray-900 dark:text-white wrap-anywhere"},n.value),a&&n.step!==void 0&&t(U,{size:"sm",variant:"secondary",icon:"edit",iconOnly:!0,"aria-label":`${r}: ${n.label}`,title:`${r}: ${n.label}`,onClick:()=>a(n.step)},r)))),Fs=gb;var ku=Ot(null),vu=0,Nu=e=>{let a=z(null);return a.current||(vu+=1,a.current=`${e}${vu}`),a.current},On=({label:e,note:a,hideLabel:r,value:o,onChange:n,multiple:i=!1,min:s,name:l,disabled:c,className:d="",children:u})=>{let m=Nu("oui-choice-"),p=(g,f)=>{if(!i){n(g);return}let h=o||[];n(f?[...h.filter(b=>b!==g),g]:h.filter(b=>b!==g))};return t("div",{role:i?"group":"radiogroup","aria-labelledby":e?`${m}-l`:void 0,className:`min-w-0 ${d}`},e&&t("div",{className:r?"sr-only":"flex flex-wrap items-baseline justify-between gap-x-3 mb-2"},t("h3",{id:`${m}-l`,className:"text-sm font-semibold text-gray-900 dark:text-white"},e),a&&t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},a)),t(ku.Provider,{value:{name:l||m,value:o,pick:p,multiple:i,disabled:c}},t("div",{className:`grid ${s?"gap-2.5":"gap-2"}`,style:s?{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${s}px), 1fr))`}:void 0},u)))},fb="border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20",bb="border-transparent bg-gray-100/80 dark:bg-white/5",wr={good:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400",quiet:"text-gray-500 dark:text-gray-400",plain:"text-gray-900 dark:text-white"},Pn=({pros:e=[],cons:a=[],goodLabel:r=I("Good"),badLabel:o=I("Costs"),className:n=""})=>t("dl",{className:`text-xs text-gray-600 dark:text-gray-300 space-y-1 ${n}`},[[r,e,wr.good],[o,a,wr.warn]].map(([i,s,l])=>s.filter(Boolean).length>0&&t("div",{key:i,className:"flex gap-2"},t("dt",{className:`shrink-0 font-semibold ${l}`},i),t("dd",{className:"min-w-0 space-y-0.5"},s.filter(Boolean).map((c,d)=>t("div",{key:d},c)))))),hb=({value:e,title:a,term:r,text:o,picture:n,facts:i=[],badge:s,pros:l,cons:c,goodLabel:d,badLabel:u,disabled:m=!1,reason:p,row:g=!1,tip:f,className:h="",children:b})=>{let S=da(ku),y=Nu("oui-card-"),L=S.multiple?(S.value||[]).includes(e):S.value===e,D=m||S.disabled,E=s&&t(Re,{small:!0,items:[{label:s,status:"info"}]}),q=i.filter(Boolean),$=L&&((l||[]).length>0||(c||[]).length>0||b),J=[o&&`${y}-t`,m&&p&&`${y}-r`].filter(Boolean).join(" ")||void 0;return t("label",{"data-choice":e,title:f,className:`@container/card relative block min-w-0 p-3 rounded-xl border transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 ${L?fb:bb} ${D?"cursor-not-allowed":`cursor-pointer ${L?"":"hover:bg-gray-200/70 dark:hover:bg-white/10"}`} ${h}`},t("input",{type:S.multiple?"checkbox":"radio",name:S.name,value:e,checked:L,disabled:D,"aria-labelledby":`${y}-n`,"aria-describedby":J,onChange:M=>S.pick(e,M.currentTarget.checked),className:"sr-only!"}),g?t("div",{className:m?"opacity-50":""},t("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5"},t("div",{className:"w-[7.5rem] shrink-0 flex items-center"},n),t("div",{className:"min-w-0 flex-1 basis-28"},t("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},t("span",{id:`${y}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,r&&t("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",r,")")),E),o&&t("div",{id:`${y}-t`,className:"text-xs text-gray-600 dark:text-gray-300"},o)),q.length>0&&t("div",{className:"grid gap-x-3 gap-y-2 w-full justify-between grid-cols-[var(--narrow)] @min-[34rem]/card:w-auto @min-[34rem]/card:gap-x-4 @min-[34rem]/card:grid-cols-[var(--wide)]",style:{"--narrow":`repeat(${q.length}, auto)`,"--wide":q.map(M=>M.width||"auto").join(" ")}},q.map(M=>t("div",{key:M.label,className:"min-w-0",title:M.title},t("div",{className:"text-[11px] text-gray-500 dark:text-gray-400"},M.label),t("div",{className:`text-sm font-medium ${wr[M.tone]||wr.plain}`},M.value)))),m&&p&&!q.length&&t("div",{id:`${y}-r`,className:"text-xs text-gray-900 dark:text-white"},p))):t("div",{className:m?"opacity-50":""},t("div",{className:"flex items-center gap-3 @max-[17rem]/card:block"},n&&t("div",{className:"shrink-0 -ml-1"},n),t("div",{className:`min-w-0 flex-1 ${n?"@max-[17rem]/card:mt-2":""}`},t("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},t("span",{id:`${y}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,r&&t("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",r,")")),E),o&&t("div",{id:`${y}-t`,className:"text-xs text-gray-600 dark:text-gray-300 mt-0.5"},o))),q.length>0&&t("div",{className:"mt-3 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-1.5"},q.map(M=>t("div",{key:M.label,className:"flex items-start justify-between gap-2 text-xs",title:M.title},t("span",{className:"text-gray-500 dark:text-gray-400"},M.label),t("span",{className:`font-medium text-right ${wr[M.tone]||wr.plain}`},M.value))))),m&&p&&!(g&&!q.length)&&t("div",{id:`${y}-r`,className:"mt-1.5 text-xs text-gray-600 dark:text-gray-300"},p),$&&t("div",{className:"mt-2.5 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-2"},t(Pn,{pros:l,cons:c,goodLabel:d,badLabel:u}),b))},Rn=hb;var ie="text-blue-500",He="text-green-600 dark:text-green-500",ye="text-gray-400 dark:text-gray-500",xb="text-[rgb(var(--accent-safe,22_163_74))]",Gs="bg-[rgb(var(--accent-safe,22_163_74))]",oe=({x:e,y:a,w:r,h:o,r:n=3.5,o:i=.2,c:s=ie,dash:l})=>t("rect",{x:e,y:a,width:r,height:o,rx:n,fill:"currentColor","fill-opacity":i,stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":l,className:s}),Z=({d:e,c:a=ie,w:r=1.8,dash:o,o:n})=>t("path",{d:e,stroke:"currentColor","stroke-width":r,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":o,opacity:n,className:a}),zs=({x:e,y:a,c:r=ie,o=.2})=>t("g",null,t(oe,{x:e,y:a,w:18,h:12,r:2,c:r,o}),t(Z,{d:`M${e+9} ${a+12}v3M${e+5} ${a+15.5}h8`,c:r})),Bn=({x:e,y:a,c:r=ie})=>t("g",null,t(oe,{x:e,y:a,w:20,h:8,r:2,c:r}),t(Z,{d:`M${e+4} ${a}v-6M${e+16} ${a}v-6`,c:r}),t(Z,{d:`M${e+4} ${a+4}h2M${e+9} ${a+4}h2`,c:r})),To=({x:e,y:a,r=8,c:o=ie})=>t("g",{className:o,stroke:"currentColor","stroke-width":"1.6"},t("circle",{cx:e,cy:a,r,fill:"currentColor","fill-opacity":".2"}),t("path",{d:`M${e-r} ${a}h${r*2}`}),t("ellipse",{cx:e,cy:a,rx:r*.45,ry:r})),js=({x:e,y:a,w:r=24,c:o=ie,o:n=.2})=>t("path",{d:`M${e} ${a+3}a2.5 2.5 0 0 1 2.5-2.5h${r*.28}l3 3h${r*.72-8}a2.5 2.5 0 0 1 2.5 2.5v${r*.5}a2.5 2.5 0 0 1-2.5 2.5h-${r-5}a2.5 2.5 0 0 1-2.5-2.5z`,fill:"currentColor","fill-opacity":n,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:o}),Cu=({x:e,y:a,s:r=1,c:o=He})=>t("g",{className:o,transform:`translate(${e} ${a}) scale(${r})`},t("path",{d:"M13 0l13 4.6v9.6c0 8.6-5.4 15-13 18.8C5.4 29.2 0 22.8 0 14.2V4.6z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round"}),t("path",{d:"M7.5 16l4 4 7.5-8",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"})),xt=({x:e,y:a,c:r=ie})=>t("g",null,t(oe,{x:e,y:a,w:20,h:24,r:3,c:r}),t(Z,{d:`M${e+4} ${a+8}h12M${e+4} ${a+16}h12`,c:r})),yr=({x:e,y:a,w:r=24,h:o=32,c:n=ie,o:i=.2})=>t("g",null,t("path",{d:`M${e+3} ${a}h${r-10}l7 7v${o-10}a3 3 0 0 1-3 3h-${r-6}a3 3 0 0 1-3-3v-${o-6}a3 3 0 0 1 3-3z`,fill:"currentColor","fill-opacity":i,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:n}),t(Z,{d:`M${e+r-7} ${a}v7h7`,c:n,w:1.6})),Yt=({x:e,y:a,c:r=ie,o=.2})=>t("g",null,t(oe,{x:e,y:a,w:16,h:28,r:3.5,c:r,o}),t(Z,{d:`M${e+6} ${a+24}h4`,c:r})),Us=({x:e,y:a,c:r=ie})=>t("g",null,t(Z,{d:`M${e-11} ${a-7}a16 16 0 0 1 22 0M${e-6} ${a-2}a9 9 0 0 1 12 0`,c:r}),t("circle",{cx:e,cy:a+3,r:"1.8",fill:"currentColor",className:r})),oa=({x:e,y:a,w:r=16,c:o=ie})=>t(Z,{d:`M${e} ${a}h${r}M${e+r-5} ${a-4}l5 4-5 4`,w:2.2,c:o}),Ws=({x:e,y:a,w:r=16,c:o=ie})=>t(Z,{d:`M${e+r} ${a}h-${r}M${e+5} ${a-4}l-5 4 5 4`,w:2.2,c:o}),Hs=({x:e,y:a,c:r=ie})=>t("g",null,t(oe,{x:e,y:a,w:22,h:30,r:4,c:r,o:.12}),t(Z,{d:`M${e+7} ${a-3}h8`,c:r,w:2.4}),t("path",{d:`M${e+12.5} ${a+6}l-6 10h4.5l-1.5 8 6-10h-4.5z`,fill:"currentColor",className:He})),wb=({x:e,y:a,c:r=ie})=>t("g",null,t("circle",{cx:e,cy:a,r:"6.5",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:r}),t(Z,{d:`M${e+6.5} ${a}h19M${e+19} ${a}v6M${e+25} ${a}v5`,c:r,w:2.2})),In=({x:e,y:a,c:r=ie})=>t("g",null,t(oe,{x:e,y:a,w:30,h:16,r:5,c:r}),t("circle",{cx:e+22,cy:a+8,r:"3.6",stroke:"currentColor","stroke-width":"1.6",className:r}),t(Z,{d:`M${e+12} ${a+16}v7M${e+4} ${a+25}h16`,c:r})),Mu=({x:e,y:a,r=10,c:o=ie})=>t("g",null,t("circle",{cx:e,cy:a,r,fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:o}),t(Z,{d:`M${e} ${a-r*.55}v${r*.55}l${r*.4} ${r*.25}`,c:o})),yb=e=>[0,1].map(a=>[0,1].map(r=>t(oe,{key:`${a}${r}`,x:10+a*18,y:9+r*18,w:15,h:15,c:a&&r&&e?e:ie}))),Su={blocks:()=>t("g",{transform:"translate(6 0)"},[0,1,2].map(e=>[0,1].map(a=>t(oe,{key:`${e}${a}`,x:8+e*18,y:9+a*18,w:15,h:15})))),fast:()=>t("g",null,t(oe,{x:22,y:8,w:54,h:15,o:.3}),t(oe,{x:22,y:29,w:40,h:15,o:.3}),t(Z,{d:"M6 12h10M10 19h6M6 33h10M10 40h6",o:".6"})),layers:()=>t("g",null,t(oe,{x:34,y:5,w:34,h:26,o:.08}),t(oe,{x:26,y:12,w:34,h:26,o:.14}),t(oe,{x:18,y:19,w:34,h:27,o:.3}),t(Z,{d:"M28 32.5a7 7 0 1 0 14 0a7 7 0 1 0-14 0M35 28.5v4l2.8 1.8"})),guarded:()=>t("g",null,yb(He),t(Cu,{x:49,y:9})),bridge:()=>t("g",null,t(Bn,{x:32,y:11,c:ye}),t(Z,{d:"M42 19v9M14 28h56M14 28v4M42 28v4M70 28v4"}),t(zs,{x:5,y:32,c:ye,o:.1}),t(zs,{x:33,y:32}),t(zs,{x:61,y:32})),nat:()=>t("g",null,t(To,{x:12,y:26}),t(Z,{d:"M22 26h8"}),t(oe,{x:30,y:16,w:16,h:20}),t(Z,{d:"M34 21h8M34 26h8"}),t(Z,{d:"M46 26h8M54 14v24M54 14h5M54 38h5"}),t(oe,{x:59,y:8,w:20,h:12,r:2}),t(oe,{x:59,y:32,w:20,h:12,r:2})),isolated:()=>t("g",null,t("rect",{x:"12",y:"6",width:"60",height:"40",rx:"8",stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":"4 3",className:He}),t(oe,{x:19,y:19,w:16,h:12,r:2}),t(oe,{x:49,y:19,w:16,h:12,r:2}),t(Z,{d:"M35 25h14"})),vlan:()=>t("g",null,t(Z,{d:"M6 14h72",c:ye,w:2.4}),t(Z,{d:"M6 26h72",w:2.4}),t(Z,{d:"M6 38h72",c:He,w:2.4}),t(oe,{x:24,y:6,w:12,h:40,r:3,o:.15,c:ye}),t("circle",{cx:"58",cy:"26",r:"5",fill:"currentColor",className:ie})),bond:()=>t("g",null,t(oe,{x:6,y:16,w:18,h:20}),t(oe,{x:60,y:16,w:18,h:20,c:ye}),t(Z,{d:"M24 21h36",w:2.4}),t(Z,{d:"M24 31h36",c:He,w:2.4,dash:"5 4"})),containers:()=>t("g",null,t(oe,{x:12,y:28,w:17,h:15,r:2}),t(oe,{x:33,y:28,w:17,h:15,r:2}),t(oe,{x:54,y:28,w:17,h:15,r:2}),t(oe,{x:33,y:9,w:17,h:15,r:2,o:.35}),t(Z,{d:"M17 32v7M20.5 32v7M24 32v7M38 32v7M41.5 32v7M45 32v7M59 32v7M62.5 32v7M66 32v7M38 13v7M41.5 13v7M45 13v7",w:1.2})),windows:()=>t("g",null,t(oe,{x:14,y:7,w:56,h:38,r:4,o:.08}),t(Z,{d:"M14 15h56"}),t(oe,{x:21,y:21,w:24,h:17,r:2.5,o:.3}),t(oe,{x:50,y:21,w:13,h:17,r:2.5}),t(Z,{d:"M60 11h1M65 11h1"})),oldscreen:()=>t("g",null,t(oe,{x:20,y:5,w:44,h:32,r:4}),t(oe,{x:26,y:10,w:32,h:21,r:2,o:.08}),t(Z,{d:"M34 37l-3 8h22l-3-8"})),rack:()=>t("g",null,[6,20,34].map(e=>t("g",{key:e},t(oe,{x:16,y:e,w:52,h:11,r:2.5}),t(Z,{d:`M22 ${e+5.5}h10`}),t("circle",{cx:"61",cy:e+5.5,r:"1.7",fill:"currentColor",className:He})))),prompt:()=>t("g",null,t(oe,{x:14,y:7,w:56,h:38,r:4,o:.12}),t(Z,{d:"M24 18l8 7-8 7M37 33h14",w:2.2})),winsign:()=>t("g",null,[21,43].map(e=>[5,27].map(a=>t(oe,{key:`${e}${a}`,x:e,y:a,w:19,h:19,r:2.5,o:.3})))),winserver:()=>t("g",null,t(oe,{x:14,y:4,w:56,h:10,r:2.5}),t(Z,{d:"M20 9h12"}),t("circle",{cx:"63",cy:"9",r:"1.7",fill:"currentColor",className:He}),t(oe,{x:14,y:17,w:56,h:31,r:3.5,o:.08}),t("circle",{cx:"63",cy:"23",r:"1.7",fill:"currentColor",className:He}),[31,43].map(e=>[21.5,33.5].map(a=>t("rect",{key:`${e}${a}`,x:e,y:a,width:"10",height:"10",rx:"1.5",fill:"currentColor",className:ie})))),linux:()=>t("g",{className:ie,fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},t("path",{"fill-rule":"evenodd",d:"M42 4.3c-5.89 0-9.3 4.22-9.3 9.61 0 3.72-0.74 6.08-3.22 9.61C26.19 28.17 24.02 32.2 24.02 36.85c0 4.65 3.1 8.68 17.98 8.68s17.98-4.03 17.98-8.68c0-4.65-2.17-8.68-5.46-13.33-2.48-3.53-3.22-5.89-3.22-9.61C51.3 8.52 47.89 4.3 42 4.3zM42 22.9c-3.41 0-5.27 1.74-6.51 4.65-1.24 2.98-2.79 5.58-2.79 8.99 0 3.72 3.41 5.89 9.3 5.89s9.3-2.17 9.3-5.89c0-3.41-1.55-6.01-2.79-8.99C47.27 24.64 45.41 22.9 42 22.9z"}),t("path",{d:"M38.78 12.98v0.93M45.22 12.98v0.93M39.83 17.94l2.17 1.86 2.17-1.86","stroke-width":"2.2","stroke-linecap":"round",fill:"none"}),t("path",{d:"M25.26 42.12c-1.86 2.48 1.24 4.96 5.58 4.96s7.44-1.24 6.82-3.1M58.74 42.12c1.86 2.48-1.24 4.96-5.58 4.96s-7.44-1.24-6.82-3.1","stroke-linecap":"round",fill:"none"})),blank:()=>t("g",null,t(oe,{x:18,y:7,w:48,h:30,r:4,o:.08,dash:"5 4"}),t(Z,{d:"M42 37v7M33 45h18"}),t(Z,{d:"M37.5 18.5a4.5 4.5 0 1 1 6.5 4q-2 1-2 3M42 29.5v.1",w:2})),folders:()=>t("g",null,t(js,{x:12,y:7,w:32,o:.1}),t(js,{x:24,y:17,w:38,o:.3})),computer:()=>t("g",null,t(oe,{x:12,y:8,w:38,h:25,r:3}),t(Z,{d:"M31 33v7M22 41h18"}),t(Z,{d:"M55 21h16M66 16l5 5-5 5"})),share:()=>t("g",null,t(js,{x:8,y:14,w:30,o:.3}),t(Z,{d:"M42 26h8M50 12v28M50 12h6M50 40h6"}),t(oe,{x:56,y:6,w:20,h:12,r:2}),t(oe,{x:56,y:34,w:20,h:12,r:2})),machines:()=>t("g",null,t(oe,{x:10,y:8,w:64,h:36,r:5,o:.07}),t(oe,{x:17,y:16,w:21,h:15,r:2,o:.3}),t(oe,{x:46,y:16,w:21,h:15,r:2,o:.3}),t(Z,{d:"M27.5 31v4M22 36h11M56.5 31v4M51 36h11"})),apps:()=>t("g",null,[0,1,2].map(e=>[0,1].map(a=>t(oe,{key:`${e}${a}`,x:14+e*20,y:7+a*20,w:16,h:16,r:5,o:(e+a)%2?.12:.32})))),router:()=>t("g",null,t(To,{x:13,y:14}),t(Z,{d:"M21 14h12"}),t(Bn,{x:34,y:15}),t(Z,{d:"M44 23v8M20 31h48M20 31v4M44 31v4M68 31v4"}),t(oe,{x:12,y:35,w:16,h:11,r:2}),t(oe,{x:36,y:35,w:16,h:11,r:2}),t(oe,{x:60,y:35,w:16,h:11,r:2})),mail:()=>t("g",null,t(oe,{x:14,y:10,w:50,h:32,r:4}),t(Z,{d:"M15 14l24 16 24-16"}),t("circle",{cx:"66",cy:"12",r:"7",fill:"currentColor",className:"text-green-600 dark:text-green-500"}),t("path",{d:"M62.8 12l2.3 2.3 4-4.4",stroke:"#fff","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),lock:()=>t("g",null,t(oe,{x:24,y:22,w:36,h:25,r:5}),t(Z,{d:"M31 22v-6a11 11 0 0 1 22 0v6",w:2.2}),t("circle",{cx:"42",cy:"33",r:"3",fill:"currentColor",className:He}),t(Z,{d:"M42 35v5",c:He,w:2.2})),media:()=>t("g",null,t(oe,{x:10,y:9,w:46,h:31,r:4}),t("path",{d:"M28 18l13 6.5-13 6.5z",fill:"currentColor",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:ie}),t(Z,{d:"M66 36V17l10-3v19"}),t("circle",{cx:"63",cy:"36.5",r:"3.2",fill:"currentColor",className:ie}),t("circle",{cx:"73",cy:"33.5",r:"3.2",fill:"currentColor",className:ie})),back:()=>t("g",null,t(oe,{x:8,y:13,w:26,h:26,o:.1}),t(Z,{d:"M59 10a16 16 0 1 1-15.5 12",w:2.2}),t(Z,{d:"M42 14l1.5 8.5 8-2.5",w:2.2}),t(Z,{d:"M59 17v9.5l6 4",w:2}),t(Z,{d:"M15 21h12M15 27h8"})),drive:()=>t("g",null,t(oe,{x:24,y:4,w:36,h:44,r:5,o:.12}),t("circle",{cx:"42",cy:"21",r:"11",stroke:"currentColor","stroke-width":"1.6",className:ie}),t("circle",{cx:"42",cy:"21",r:"2.5",fill:"currentColor",className:ie}),t(Z,{d:"M42 21l-8 14"}),t("circle",{cx:"54",cy:"42",r:"1.6",fill:"currentColor",className:ie})),done:()=>t(Cu,{x:24,y:3,s:1.38}),upscable:()=>t("g",null,t(Hs,{x:10,y:12}),t(Z,{d:"M32 34h8q4 0 4-4v-6q0-4 4-4h6",w:2.2}),t(xt,{x:55,y:13})),upsnetwork:()=>t("g",null,t(Hs,{x:8,y:12}),t(Z,{d:"M30 27h5M49 27h6"}),t(Bn,{x:32,y:23,c:ye}),t(xt,{x:56,y:14})),upsshared:()=>t("g",null,t(Hs,{x:4,y:12,c:ye}),t(Z,{d:"M26 27h5",c:ye}),t(xt,{x:32,y:15,c:ye}),t(oa,{x:54,y:27,w:7}),t(xt,{x:63,y:15})),plug:()=>t("g",null,t("path",{d:"M30 20h24v7a12 12 0 0 1-24 0z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t(Z,{d:"M36 20V9M48 20V9M42 39v8",w:2.4})),meter:()=>t("g",null,t("path",{d:"M20 40a24 24 0 1 1 44 0",fill:"currentColor","fill-opacity":".12",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round",className:ie}),t(Z,{d:"M42 31l10-11M42 11v4M26 18l2.5 2.5M22 32h4M58 32h4"}),t("circle",{cx:"42",cy:"31",r:"3",fill:"currentColor",className:ie})),nearest:()=>t("g",null,t(xt,{x:8,y:14}),t(Z,{d:"M31 26h12",dash:"1 5",w:2.2}),t("path",{d:"M58 42c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t("circle",{cx:"58",cy:"23",r:"3.6",fill:"currentColor",className:ie})),picklist:()=>t("g",null,[8,21,34].map((e,a)=>t("g",{key:e},t(oe,{x:16,y:e,w:52,h:10,r:3,o:a===1?.35:.08,c:a===1?ie:ye}),t("circle",{cx:"23",cy:e+5,r:"2",fill:"currentColor",className:a===1?ie:ye})))),globe:()=>t(To,{x:42,y:26,r:19}),wifisend:()=>t("g",null,t(Us,{x:42,y:17}),t(xt,{x:32,y:25}),t(Yt,{x:8,y:18,c:ye}),t(Yt,{x:60,y:18,c:ye})),wifijoin:()=>t("g",null,t(Bn,{x:8,y:26,c:ye}),t(Us,{x:18,y:13,c:ye}),t(Ws,{x:34,y:26,w:14}),t(xt,{x:54,y:14})),bothways:()=>t("g",null,t(xt,{x:8,y:14}),t(oa,{x:34,y:20}),t(Ws,{x:34,y:32}),t(xt,{x:56,y:14,c:ye})),sending:()=>t("g",null,t(xt,{x:8,y:14}),t(oa,{x:34,y:26}),t(xt,{x:56,y:14,c:ye})),receiving:()=>t("g",null,t(xt,{x:8,y:14}),t(Ws,{x:34,y:26}),t(Yt,{x:58,y:12,c:ye})),tohome:()=>t("g",null,t(Yt,{x:6,y:12,c:ye}),t(oa,{x:26,y:26,w:14}),t("path",{d:"M46 25l15-13 15 13M50 23v18h22V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ie}),t(Z,{d:"M61 41v-9"})),throughhome:()=>t("g",null,t(Yt,{x:3,y:12,c:ye}),t(oa,{x:22,y:26,w:8}),t("path",{d:"M33 25l11-10 11 10M36 23v15h16V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ie}),t(oa,{x:56,y:26,w:8}),t(To,{x:74,y:26,r:7.5})),todevice:()=>t("g",null,t(Yt,{x:12,y:12,c:ye}),t(oa,{x:34,y:26}),t(xt,{x:56,y:14})),tunnel:()=>t("g",null,t(Yt,{x:6,y:12}),t(oe,{x:26,y:19,w:32,h:14,r:7,o:.12,c:He}),t(Z,{d:"M30 26h24",dash:"3 4",c:He}),t(xt,{x:62,y:14})),mesh:()=>t("g",null,t(Z,{d:"M42 12L18 38M42 12l24 26M18 38h48",c:ye}),t("circle",{cx:"42",cy:"12",r:"7",fill:"currentColor",className:ie}),t("circle",{cx:"18",cy:"38",r:"7",fill:"currentColor",className:ie}),t("circle",{cx:"66",cy:"38",r:"7",fill:"currentColor",className:ie})),quarantine:()=>t("g",null,t(yr,{x:30,y:9,c:"text-red-500"}),t(oe,{x:20,y:4,w:44,h:44,r:5,o:.04,c:ye}),t(Z,{d:"M31 4v44M42 4v44M53 4v44",c:ye})),trashed:()=>t("g",null,t(yr,{x:32,y:3,w:20,h:20,c:ye}),t(Z,{d:"M24 21h36",c:"text-red-500",w:2.2}),t("path",{d:"M27 25h30l-2.2 19a3 3 0 0 1-3 2.6H32.2a3 3 0 0 1-3-2.6z",fill:"currentColor","fill-opacity":".18",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:"text-red-500"}),t(Z,{d:"M37 30.5l.8 10M47 30.5l-.8 10",c:"text-red-500"})),report:()=>t("g",null,t(yr,{x:16,y:9,c:ye}),t("path",{d:"M50 33v-9a9 9 0 0 1 18 0v9l3 4H47z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t(Z,{d:"M57 41.5a2.5 2.5 0 0 0 4 0"})),key:()=>t(wb,{x:29,y:24}),askkey:()=>t("g",null,t(oe,{x:12,y:16,w:60,h:20,r:5,o:.1}),t("circle",{cx:"23",cy:"26",r:"2.2",fill:"currentColor",className:ie}),t("circle",{cx:"32",cy:"26",r:"2.2",fill:"currentColor",className:ie}),t("circle",{cx:"41",cy:"26",r:"2.2",fill:"currentColor",className:ie}),t(Z,{d:"M50 21v10"})),unlocked:()=>t("g",null,t(oe,{x:24,y:24,w:36,h:23,r:5}),t(Z,{d:"M31 24v-8a10 10 0 0 1 19-4",w:2.2}),t("circle",{cx:"42",cy:"35.5",r:"3",fill:"currentColor",className:ie})),webpage:()=>t("g",null,t(oe,{x:12,y:6,w:60,h:40,r:4,o:.08}),t(Z,{d:"M12 15h60M18 10.5h1M23 10.5h1"}),t(oe,{x:19,y:21,w:18,h:18,r:2}),t(Z,{d:"M43 23h22M43 30h22M43 37h14"})),writing:()=>t("g",null,t(oe,{x:12,y:6,w:60,h:40,r:4,o:.08}),t(Z,{d:"M12 15h60M20 23h24M20 30h16"}),t("path",{d:"M42 39l2-7 16-16 5 5-16 16z",fill:"currentColor","fill-opacity":".25",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie})),passon:()=>t("g",null,t(To,{x:13,y:26}),t(oa,{x:24,y:26,w:8}),t(oe,{x:35,y:16,w:14,h:20,r:3,o:.35}),t(oa,{x:52,y:26,w:8}),t(oe,{x:63,y:18,w:17,h:16,r:3,c:ye})),phone:()=>t("g",null,t(Yt,{x:26,y:3,o:.12}),t(Yt,{x:26,y:3}),t(Yt,{x:46,y:18,c:ye})),appwindows:()=>t("g",null,t(oe,{x:8,y:6,w:30,h:24,r:3}),t(Z,{d:"M8 12h30"}),t(oe,{x:44,y:12,w:30,h:24,r:3}),t(Z,{d:"M44 18h30"}),t(oe,{x:22,y:26,w:30,h:20,r:3,o:.35}),t(Z,{d:"M22 32h30"})),fullscreen:()=>t("g",null,t(oe,{x:12,y:6,w:60,h:40,r:4,o:.1}),t(Z,{d:"M20 20v-6h7M57 14h7v6M64 32v6h-7M27 38h-7v-6",w:2.2})),shop:()=>t("g",null,t("path",{d:"M24 17h36l3 28H21z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t(Z,{d:"M33 22v-7a9 9 0 0 1 18 0v7"}),t("path",{d:"M38 28l10 5.5-10 5.5z",fill:"currentColor",className:He})),lampsauto:()=>t("g",null,t(oe,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map((e,a)=>t("circle",{key:e,cx:e,cy:"26",r:"4",fill:"currentColor",className:a===1?ie:a===3?ye:He}))),lampson:()=>t("g",null,t(oe,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map(e=>t("circle",{key:e,cx:e,cy:"26",r:"4",fill:"currentColor",className:He}))),lampsoff:()=>t("g",null,t(oe,{x:12,y:10,w:60,h:32,r:5,o:.08,c:ye}),[24,36,48,60].map(e=>t("circle",{key:e,cx:e,cy:"26",r:"4",stroke:"currentColor","stroke-width":"1.6",className:ye}))),camera:()=>t(In,{x:27,y:12}),cameramotion:()=>t("g",null,t(In,{x:8,y:12}),t("circle",{cx:"60",cy:"14",r:"4",fill:"currentColor",className:He}),t(Z,{d:"M60 19v12M60 31l-5 9M60 31l6 8M52 25l8-3 7 4",c:He,w:2.2})),cameraalways:()=>t("g",null,t(In,{x:8,y:12}),t(Mu,{x:61,y:26,r:12})),cameraoff:()=>t("g",null,t(In,{x:27,y:12,c:ye}),t(Z,{d:"M22 44L62 8",c:"text-red-500",w:2.2})),television:()=>t("g",null,t(oe,{x:14,y:8,w:56,h:33,r:4,o:.12}),t("path",{d:"M37 17.5l12 7-12 7z",fill:"currentColor",className:ie}),t(Z,{d:"M31 46h22",w:2.2})),playlist:()=>t("g",null,t(yr,{x:26,y:6,w:32,h:40,o:.1}),t(Z,{d:"M39 20h13M39 28h13M39 36h9"}),t("path",{d:"M31 17.5l4 2.5-4 2.5zM31 25.5l4 2.5-4 2.5zM31 33.5l4 2.5-4 2.5z",fill:"currentColor",className:ie})),aerial:()=>t("g",null,t(Us,{x:42,y:14}),t(Z,{d:"M42 19v26M32 45l10-22 10 22M36 36h12",w:2})),nightly:()=>t("g",null,t("path",{d:"M50 36a18 18 0 1 1-10-29 15 15 0 0 0 10 29z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t(Z,{d:"M60 10v6M57 13h6M66 24v4M64 26h4"})),hourly:()=>t(Mu,{x:42,y:26,r:19}),weekly:()=>t("g",null,t(oe,{x:16,y:9,w:52,h:37,r:5,o:.1}),t(Z,{d:"M16 19h52M28 5v8M56 5v8"}),[0,1,2,3].map(e=>t("circle",{key:e,cx:26+e*11,cy:"27",r:"2",fill:"currentColor",className:ye})),t("circle",{cx:"59",cy:"37",r:"4",fill:"currentColor",className:ie})),byhand:()=>t("g",null,t("circle",{cx:"42",cy:"26",r:"19",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:ie}),t("path",{d:"M36 17l15 9-15 9z",fill:"currentColor",className:ie})),photo:()=>t("g",null,t(oe,{x:22,y:5,w:48,h:34,r:4,o:.08,c:ye}),t(oe,{x:14,y:12,w:48,h:34,r:4}),t("circle",{cx:"25",cy:"22",r:"3.5",fill:"currentColor",className:ie}),t(Z,{d:"M16 41l13-12 9 8 9-10 13 13"})),music:()=>t("g",null,t(Z,{d:"M33 38V12l24-6v26",w:2.2}),t(Z,{d:"M33 19l24-6"}),t("circle",{cx:"27",cy:"38",r:"6",fill:"currentColor",className:ie}),t("circle",{cx:"51",cy:"32",r:"6",fill:"currentColor",className:ie})),chat:()=>t("g",null,t("path",{d:"M14 8h34a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H27l-8 7v-7h-5a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t("path",{d:"M58 20h11a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-3v6l-7-6H45a5 5 0 0 1-5-4",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ye}),t(Z,{d:"M19 17h24M19 23h15"})),gamepad:()=>t("g",null,t("path",{d:"M27 14h30c10 0 15 8 15 18 0 8-8 9-12 3l-3-4H27l-3 4c-4 6-12 5-12-3 0-10 5-18 15-18z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie}),t(Z,{d:"M28 18v9M23.5 22.5h9",w:2.2}),t("circle",{cx:"54",cy:"20",r:"2.2",fill:"currentColor",className:ie}),t("circle",{cx:"60",cy:"25",r:"2.2",fill:"currentColor",className:ie})),document:()=>t("g",null,t(yr,{x:38,y:6,w:28,h:36,c:ye,o:.08}),t(yr,{x:20,y:10,w:28,h:36}),t(Z,{d:"M26 25h16M26 32h16M26 39h9"})),download:()=>t("g",null,t(Z,{d:"M42 5v24M32 20l10 10 10-10",w:2.4}),t("path",{d:"M18 32v7a6 6 0 0 0 6 6h36a6 6 0 0 0 6-6v-7",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round",fill:"currentColor","fill-opacity":".12",className:ie})),person:()=>t("g",null,t("circle",{cx:"42",cy:"16",r:"9",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:ie}),t("path",{d:"M24 46c0-10 8-16 18-16s18 6 18 16z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ie})),graphics:()=>t("g",null,t(oe,{x:14,y:12,w:58,h:26,r:4,o:.12}),t(Z,{d:"M10 7v38M22 38v5M29 38v5M36 38v5"}),t("circle",{cx:"33",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:ie}),t("circle",{cx:"56",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:ie})),branches:()=>t("g",null,t(Z,{d:"M26 14v24M26 32c0-8 30-4 30-14",w:2}),t("circle",{cx:"26",cy:"10",r:"5",fill:"currentColor",className:ie}),t("circle",{cx:"26",cy:"42",r:"5",fill:"currentColor",className:ie}),t("circle",{cx:"56",cy:"13",r:"5",fill:"currentColor",className:He}))},Ao=Object.keys(Su),vb=({name:e,width:a=84,className:r=""})=>{let o=Su[e];return o?t("svg",{width:a,height:a*52/84,viewBox:"0 0 84 52",fill:"none","aria-hidden":"true","data-drawing":e,className:`shrink-0 ${r}`},o()):null},vr=16,qs=38,$u=(e,a,{drives:r,parity:o=0,copies:n})=>n==="all"?e>0:n?e%n!==0:((r-1-a-e)%r+r)%r<o,Eo=({drives:e,parity:a=0,copies:r,how:o,max:n=o==="chain"?5:6,label:i,className:s=""})=>{let l=Math.max(1,e||1),c=l>n?n-1:l,d=a&&!r?l-c:0,u=l>c?`+ ${l-c}`:"",m=o==="chain"?11:o==="apart"?9:4,p=c*vr+(c-1)*m+(u?24:0);return t("svg",{width:p,height:qs,viewBox:`0 0 ${p} ${qs}`,fill:"none",role:i?"img":void 0,"aria-label":i,"aria-hidden":i?void 0:"true","data-drives":l,"data-how":o||void 0,className:`shrink-0 max-w-full ${s}`},Array.from({length:c},(g,f)=>{let h=f*(vr+m);return t("g",{key:f},t("rect",{x:h+.75,y:"0.75",width:vr-1.5,height:qs-1.5,rx:"3.5",stroke:"currentColor","stroke-width":"1.3",className:"text-gray-400 dark:text-gray-500"}),[0,1,2,3].map(b=>{let S=$u(d+f,b,{drives:l,parity:a,copies:r});return t("rect",{key:b,x:h+3.5,y:4+b*8,width:vr-7,height:"6",rx:"1.5",fill:"currentColor","data-block":S?"safe":"data",className:S?xb:ie})}),o==="chain"&&f<c-1&&t("path",{d:`M${h+vr+2} 19h6.5M${h+vr+6} 16l3 3-3 3`,stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round",className:ie}))}),u&&t("text",{x:p-22,y:"23","font-size":"11","font-weight":"600",fill:"currentColor",className:"text-gray-500 dark:text-gray-400"},u))},Lo=({data:e=I("Your data"),safe:a=I("Protection"),className:r=""})=>t("p",{className:`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300 ${r}`},[[e,"bg-blue-500"],[a,Gs]].map(([o,n])=>t("span",{key:o,className:"inline-flex items-center gap-1.5"},t("i",{className:`w-2.5 h-2.5 rounded-[3px] ${n}`}),o))),ya=vb;var Fn={use:"bg-blue-500",safe:Gs,idle:"bg-gray-300 dark:bg-white/20"},kb=({parts:e,label:a,note:r,className:o=""})=>{let n=e.filter(Boolean),i=n.reduce((s,l)=>s+Math.max(0,l.value||0),0);return t("div",{className:`min-w-0 ${o}`},t("div",{className:"flex h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-white/10",role:"img","aria-label":`${a?`${a}: `:""}${n.map(s=>`${s.label} ${s.text}`).join(", ")}`},i>0&&n.map(s=>s.value>0?t("div",{key:s.id||s.label,"data-part":s.tone,className:`${Fn[s.tone]||Fn.idle} transition-[width] duration-300 motion-reduce:transition-none`,style:{width:`${s.value/i*100}%`}}):null)),t("div",{className:"flex flex-wrap gap-x-4 mt-1.5 text-xs text-gray-600 dark:text-gray-300","aria-hidden":"true"},n.map(s=>t("span",{key:s.id||s.label,title:s.title,className:"whitespace-nowrap"},t("i",{className:`inline-block w-2 h-2 rounded-full mr-1.5 ${Fn[s.tone]||Fn.idle}`}),s.label," ",t("b",{className:"font-semibold tabular-nums"},s.text))),r&&t("span",{className:"text-gray-500 dark:text-gray-400"},r)))},Do=kb;var Nb={2:"++",1:"+",0:"o","-1":"\u2212","-2":"\u2212\u2212"},Cb={2:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",1:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",0:"bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300","-1":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300","-2":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"},_u=[v("very fast"),v("fast"),v("normal"),v("slower"),v("slow")],Tu=(e,a)=>a?a[2-e]:I(_u[2-e]),Vs=({level:e,words:a,label:r,title:o,className:n=""})=>{let i=Tu(e,a),s=r?`${r}: ${i}`:i;return t("span",{role:"img","aria-label":o?`${s}. ${o}`:s,title:o?`${s}. ${o}`:s,"data-level":e,className:`inline-grid place-items-center w-7 h-[1.125rem] rounded-full text-xs font-bold leading-none tracking-tight select-none ${Cb[e]} ${n}`},Nb[e])},Mb=({items:e,words:a,className:r=""})=>t("span",{className:`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${r}`},e.filter(Boolean).map(o=>t("span",{key:o.label,className:"inline-flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 dark:text-gray-300"},t("span",{"aria-hidden":"true"},o.label),t(Vs,{level:o.level,words:a,label:o.label,title:o.title})))),kr=({words:e,lead:a,className:r=""})=>t("p",{className:`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 ${r}`},a&&t("span",null,a),[2,1,0,-1,-2].map(o=>t(N,{key:o},t("span",{className:"inline-flex items-center gap-1 whitespace-nowrap"},t(Vs,{level:o,words:e}),t("span",{"aria-hidden":"true"},Tu(o,e)))))),Nr=Mb;var zn=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let r=document.execCommand("copy");return document.body.removeChild(a),r}catch{return!1}},Sb=({label:e,value:a,className:r="",copyLabel:o=I("Copy"),copiedLabel:n=I("Copied"),failedLabel:i=I("Press Ctrl+C")})=>{let[s,l]=k(""),c=z(null);V(()=>()=>clearTimeout(c.current),[]);let d=_t(async u=>{u.preventDefault(),u.stopPropagation();let m=await zn(a);l(m?"copied":"failed"),clearTimeout(c.current),c.current=setTimeout(()=>l(""),m?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${r}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:d,title:o,className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto ${s==="failed"?"":"sr-only"} transition-opacity ${s?"opacity-100":"opacity-0"} ${s==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},s==="failed"?i:s==="copied"?n:""),t(U,{variant:"secondary",size:"xs",iconOnly:!0,icon:s==="copied"?"check":"copy",onClick:d,"aria-label":o,title:s==="copied"?n:o},o)):null},Cr=Sb;function _b(e,a){for(var r in a)e[r]=a[r];return e}function Au(e,a){for(var r in e)if(r!=="__source"&&!(r in a))return!0;for(var o in a)if(o!=="__source"&&e[o]!==a[o])return!0;return!1}function Eu(e,a){this.props=e,this.context=a}(Eu.prototype=new Dt).isPureReactComponent=!0,Eu.prototype.shouldComponentUpdate=function(e,a){return Au(this.props,e)||Au(this.state,a)};var Lu=be.__b;be.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Lu&&Lu(e)};var r5=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var Tb=be.__e;be.__e=function(e,a,r,o){if(e.then){for(var n,i=a;i=i.__;)if((n=i.__c)&&n.__c)return a.__e==null&&(a.__e=r.__e,a.__k=r.__k||[]),n.__c(e,a)}Tb(e,a,r,o)};var Du=be.unmount;function Fu(e,a,r){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(o){typeof o.__c=="function"&&o.__c()}),e.__c.__H=null),(e=_b({},e)).__c!=null&&(e.__c.__P===r&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(o){return Fu(o,a,r)})),e}function zu(e,a,r){return e&&r&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(o){return zu(o,a,r)}),e.__c&&e.__c.__P===a&&(e.__e&&r.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=r)),e}function Ks(){this.__u=0,this.o=null,this.__b=null}function ju(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function jn(){this.i=null,this.l=null}be.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),Du&&Du(e)},(Ks.prototype=new Dt).__c=function(e,a){var r=a.__c,o=this;o.o==null&&(o.o=[]),o.o.push(r);var n=ju(o.__v),i=!1,s=function(){i||o.__z||(i=!0,r.__R=null,n?n(c):c())};r.__R=s;var l=r.__P;r.__P=null;var c=function(){if(!--o.__u){if(o.state.__a){var d=o.state.__a;o.__v.__k[0]=zu(d,d.__c.__P,d.__c.__O)}var u;for(o.setState({__a:o.__b=null});u=o.o.pop();)u.__P=l,u.forceUpdate()}};o.__u++||32&a.__u||o.setState({__a:o.__b=o.__v.__k[0]}),e.then(s,s)},Ks.prototype.componentWillUnmount=function(){this.o=[]},Ks.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var r=document.createElement("div"),o=this.__v.__k[0].__c;this.__v.__k[0]=Fu(this.__b,r,o.__O=o.__P)}this.__b=null}var n=a.__a&&t(N,null,e.fallback);return n&&(n.__u&=-33),[t(N,null,a.__a?null:e.children),n]};var Ou=function(e,a,r){if(++r[1]===r[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(r=e.i;r;){for(;r.length>3;)r.pop()();if(r[1]<r[0])break;e.i=r=r[2]}};function Ab(e){return this.getChildContext=function(){return e.context},e.children}function Eb(e){var a=this,r=e.h;if(a.componentWillUnmount=function(){Ht(null,a.v),a.v=null,a.h=null},a.h&&a.h!==r&&a.componentWillUnmount(),!a.v){for(var o=a.__v;o!==null&&!o.__m&&o.__!==null;)o=o.__;a.h=r,a.v={nodeType:1,parentNode:r,childNodes:[],__k:{__m:o.__m},contains:function(){return!0},namespaceURI:r.namespaceURI,insertBefore:function(n,i){this.childNodes.push(n),a.h.insertBefore(n,i)},removeChild:function(n){this.childNodes.splice(this.childNodes.indexOf(n)>>>1,1),a.h.removeChild(n)}}}Ht(t(Ab,{context:a.context},e.__v),a.v)}function Uu(e,a){var r=t(Eb,{__v:e,h:a});return r.containerInfo=a,r}(jn.prototype=new Dt).__a=function(e){var a=this,r=ju(a.__v),o=a.l.get(e);return o[0]++,function(n){var i=function(){a.props.revealOrder?(o.push(n),Ou(a,e,o)):n()};r?r(i):i()}},jn.prototype.render=function(e){this.i=null,this.l=new Map;var a=$t(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var r=a.length;r--;)this.l.set(a[r],this.i=[1,0,this.i]);return e.children},jn.prototype.componentDidUpdate=jn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,r){Ou(e,r,a)})};var Lb=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Db=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ob=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Pb=/[A-Z0-9]/g,Rb=typeof document<"u",Bb=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Dt.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Dt.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Pu=be.event;be.event=function(e){return Pu&&(e=Pu(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Wu,Ib={configurable:!0,get:function(){return this.class}},Ru=be.vnode;be.vnode=function(e){typeof e.type=="string"&&function(a){var r=a.props,o=a.type,n={},i=o.indexOf("-")==-1;for(var s in r){var l=r[s];if(!(s==="value"&&"defaultValue"in r&&l==null||Rb&&s==="children"&&o==="noscript"||s==="class"||s==="className")){var c=s.toLowerCase();s==="defaultValue"&&"value"in r&&r.value==null?s="value":s==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?s="ondblclick":c!=="onchange"||o!=="input"&&o!=="textarea"||Bb(r.type)?c==="onfocus"?s="onfocusin":c==="onblur"?s="onfocusout":Ob.test(s)&&(s=c):c=s="oninput":i&&Db.test(s)?s=s.replace(Pb,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&n[s=c]&&(s="oninputCapture"),n[s]=l}}o=="select"&&(n.multiple&&Array.isArray(n.value)&&(n.value=$t(r.children).forEach(function(d){d.props.selected=n.value.indexOf(d.props.value)!=-1})),n.defaultValue!=null&&(n.value=$t(r.children).forEach(function(d){d.props.selected=n.multiple?n.defaultValue.indexOf(d.props.value)!=-1:n.defaultValue==d.props.value}))),r.class&&!r.className?(n.class=r.class,Object.defineProperty(n,"className",Ib)):r.className&&(n.class=n.className=r.className),a.props=n}(e),e.$$typeof=Lb,Ru&&Ru(e)};var Bu=be.__r;be.__r=function(e){Bu&&Bu(e),Wu=e.__c};var Iu=be.diffed;be.diffed=function(e){Iu&&Iu(e);var a=e.props,r=e.__e;r!=null&&e.type==="textarea"&&"value"in a&&a.value!==r.value&&(r.value=a.value==null?"":a.value),Wu=null};var Fb=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Oo=e=>String(e).padStart(2,"0"),zb=()=>{let e=new Date;return`${Oo(e.getHours())}:${Oo(e.getMinutes())}`},jb=({anchor:e,open:a,onClose:r,children:o,width:n=288})=>{let i=z(null),[s,l]=k(null);if(Me(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(Fb()){l({sheet:!0});return}let p=e.current.getBoundingClientRect(),g=i.current?i.current.offsetHeight:320,f=Math.min(Math.max(8,p.left),window.innerWidth-n-8),h=p.bottom+6,b=h+g>window.innerHeight-8&&p.top-g-6>8?p.top-g-6:h;l({top:b,left:f})};d();let u=requestAnimationFrame(d),m=p=>{i.current&&p.target instanceof Node&&i.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,n]),V(()=>{if(!a)return;let d=m=>{i.current&&i.current.contains(m.target)||e.current&&e.current.contains(m.target)||r()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),r())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,r,e]),!a)return null;let c=s&&s.sheet;return Uu(t(N,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:i,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:s?s.top:-9999,left:s?s.left:-9999,width:n}},o)),document.body)},et=40,Ub=5,Hu=5,qu=({count:e,step:a=1,value:r,fallback:o,onPick:n,label:i})=>{let s=z(null),[l,c]=k(0),d=z(null),u=z(null),m=Math.floor(Hu/2)*e,p=h=>(h%e+e)%e;Me(()=>{let h=(m+(r??o))*et;s.current.scrollTop=h,c(h),u.current=r??o},[]),V(()=>{let h=s.current;r==null||p(Math.round(h.scrollTop/et))===r||h.scrollTo({top:(m+r)*et,behavior:"smooth"})},[r]),V(()=>()=>clearTimeout(d.current),[]);let g=()=>{let h=s.current;c(h.scrollTop);let b=p(Math.round(h.scrollTop/et));u.current!==b&&(u.current=b,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let S=Math.round(h.scrollTop/et),y=p(S);S!==m+y&&(h.scrollTop=(m+y)*et),y!==r&&n(y)},150)},f=[];for(let h=0;h<e*Hu;h++){let b=(h*et-l)/et,S=Math.min(Math.abs(b),3);f.push(t("div",{key:h,onClick:()=>s.current.scrollTo({top:h*et,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${S<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${et}px`,fontSize:S<.5?"22px":"19px",opacity:1-S*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-b*20))}deg)`}},Oo(p(h)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},i),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*et}px`,height:`${et}px`}}),t("div",{ref:s,onScroll:g,role:"listbox","aria-label":i,tabIndex:0,onKeyDown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),s.current.scrollBy({top:h.key==="ArrowDown"?et:-et,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${et*Ub}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*et}px`}}),f,t("div",{style:{height:`${2*et}px`}}))))},Ys="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",Wb={hour:v("Hour"),minute:v("Minute"),now:v("Now"),clear:v("Clear"),done:v("Done"),type:v("Type a time")},Hb=({value:e,onChange:a,step:r=5,start:o="07:00",placeholder:n="--:--",clearable:i=!0,disabled:s,className:l="",label:c=I("Time"),text:d})=>{let u={...Oe(Wb),...d},m=60%r===0&&r>0?r:5,p=z(null),[g,f]=k(!1),[h,b]=k(""),[S,y]=e?e.split(":").map(Number):[null,null],[L,D]=o.split(":").map(Number);V(()=>{g&&b(e||"")},[g,e]);let E=($,J,M)=>{a(`${Oo($)}:${Oo(J)}`),M&&f(!1)},q=()=>{let $=h.trim().replace(/[.,]/,":"),J=/^(\d{1,2})(?::?(\d{2}))?$/.exec($);if(!J)return;let M=Number(J[1]),W=Number(J[2]||0);M<24&&W<60&&E(M,W,!0)};return t(N,null,t("button",{ref:p,type:"button",onClick:()=>f(!g),disabled:s,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":g,className:`${Ue} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||n),t(_,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(jb,{anchor:p,open:g,onClose:()=>f(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Ue} text-center text-base font-semibold tabular-nums`,value:h,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:$=>b($.currentTarget.value),onKeyDown:$=>{$.key==="Enter"&&($.preventDefault(),q())},onBlur:q}),t("button",{type:"button",className:`${Ys} whitespace-nowrap`,onClick:()=>{let[$,J]=zb().split(":").map(Number);E($,J,!0)}},u.now)),t("div",{className:"flex items-center gap-1 px-2"},t(qu,{count:24,value:S,fallback:L||0,label:u.hour,onPick:$=>E($,y??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(qu,{key:m,count:60/m,step:m,value:y==null?null:Math.round(y/m)%(60/m),fallback:Math.round((D||0)/m)%(60/m),label:u.minute,onPick:$=>E(S??(L||0),$*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},i&&e?t("button",{type:"button",className:Ys,onClick:()=>{a(""),f(!1)}},u.clear):t("span",null),t("button",{type:"button",className:Ys,onClick:()=>f(!1)},u.done))))},Un=Hb;var Gu={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},Js=({message:e,size:a=16,className:r=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${r}`},t("div",{className:`inline-block ${Gu[a]||Gu[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),Mr=({icon:e="info",picture:a,title:r,action:o,children:n,className:i=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${i}`},a||t(_,{icon:e,size:22,className:"text-gray-400"}),r&&t("p",{className:"text-base font-semibold text-gray-900 dark:text-white"},r),r?t("div",{className:"max-w-md"},n):n,o&&t("div",{className:"mt-1.5"},o)),Vu={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},qb={info:"info",success:"success",warning:"warning",error:"error"},na=({tone:e="info",icon:a,title:r,children:o,className:n="",onClose:i})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${Vu[e]||Vu.info} ${n}`},t(_,{icon:a||qb[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},r&&t("div",{className:"font-semibold"},r),o),i&&t("button",{type:"button",onClick:i,"aria-label":I("Close"),title:I("Close"),className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(_,{icon:"close",size:16}))),za=({value:e,tone:a="bg-blue-500",className:r=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${r}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var Ku=e=>{if(!e||e<1)return`0 ${qr("B/s")}`;let a=["B/s","KB/s","MB/s","GB/s"],r=e,o=0;for(;r>=1024&&o<a.length-1;)r/=1024,o+=1;return`${r>=10||o===0?Math.round(r):Bi(r,1)} ${qr(a[o])}`},Sr=e=>{if(!e)return`0 ${qr("B")}`;let a=["B","KB","MB","GB","TB","PB"],r=e,o=0;for(;r>=1024&&o<a.length-1;)r/=1024,o+=1;return`${r>=10||o===0?Math.round(r):Bi(r,1)} ${qr(a[o])}`},Gb=e=>e>=90?"red":e>=70?"amber":"green",Vb={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},Kb=e=>Math.max(0,Math.min(100,Number(e)||0)),Yu=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Yb=({label:e,items:a,peak:r})=>{let o=n=>n>0&&r>0?Math.max(2,Math.min(100,n/r*100)):0;return t("div",{className:`${ht} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(n=>t("div",{key:n.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},n.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},n.text??(n.value==null?"\u2014":Ku(n.value)))),t("div",{className:"mt-0.5"},t(Yu,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${n.tone||"bg-blue-500"}`,style:{width:`${o(n.value)}%`}}))))))},Jb=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},Xb=({title:e=I("Host"),badge:a,rings:r=[],rates:o=[],bars:n=[],loading:i=!1,error:s,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[g,f]=k(()=>Jb(u)??c),h=l??g,b=D=>{if(f(D),u)try{localStorage.setItem(u,D?"1":"0")}catch{}d&&d(D)},S=z({});V(()=>{h||(S.current={})},[h]);let y=`panel ${m?"panel-glass":""}`;if(!h)return t("button",{type:"button",onClick:()=>b(!0),title:I("Show {title} statistics",{title:e}),"aria-label":I("Show {title} statistics",{title:e}),className:`${p} h-11 w-11 rounded-2xl shadow-lg ${y} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(_,{icon:"trend",size:18}));o.forEach(D=>{let E=Math.max(0,...D.items.map(q=>Number(q.value)||0));S.current[D.label]=Math.max(S.current[D.label]||0,E)});let L=!i&&!s;return t("div",{className:`${p} w-72 rounded-2xl shadow-xl ${y}`,role:"region","aria-label":I("{title} statistics",{title:e})},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},L&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>b(!1),title:I("Hide"),"aria-label":I("Hide {title} statistics",{title:e}),className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(_,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},i&&!s&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},I("Reading\u2026")),s&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof s=="string"?s:I("No answer.")),L&&t(N,null,r.length>0&&t("div",{className:`grid gap-2 py-1 ${r.length>=3?"grid-cols-3":r.length===2?"grid-cols-2":"grid-cols-1"}`},r.slice(0,3).map(D=>t(Ye,{key:D.label,...D}))),o.length>0&&t("div",{className:`mt-2 grid gap-2 ${o.length>1?"grid-cols-2":"grid-cols-1"}`},o.map(D=>t(Yb,{key:D.label,...D,peak:S.current[D.label]}))),n.length>0&&t("div",{className:"mt-3"},n.map(D=>{let E=Kb(D.pct);return t("div",{key:D.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:D.title||D.label},D.label),D.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},D.detail)),t(Yu,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${Vb[Gb(E)]}`,style:{width:`${E}%`}})))})))))},Xs=Xb;var $r={now:v("Just now"),min:e=>I("{n} min ago",{n:e}),hours:e=>I("{n} h ago",{n:e}),yesterday:v("Yesterday"),days:e=>ar(e,"{n} day ago","{n} days ago"),unused:v("Not in use"),runs:e=>I("{name} (running)",{name:e}),items:e=>ar(e,"{n} item","{n} items"),select:e=>I("Select {name}",{name:e}),list:v("List"),tiles:v("Tiles"),view:v("View"),marked:v("Marked"),count:e=>ar(e,"{n} marked","{n} marked"),unmark:v("Unmark all"),name:v("Name"),type:v("Type"),size:v("Size"),modified:v("Modified"),used:v("Used by"),wasIn:v("Was in"),by:v("Deleted by"),deleted:v("Deleted"),loading:v("Loading"),empty:v("This folder is empty."),up:v("Up one folder"),location:v("Location"),search:v("Search in this folder"),places:v("Places"),open:e=>I("Show the folders in {name}",{name:e}),close:e=>I("Close {name}",{name:e}),none:v("No folders here")},Ju="bg-violet-500/12 text-violet-600 dark:text-violet-400",Zb="bg-black/5 text-gray-500 dark:bg-white/10 dark:text-gray-400",ja={folder:{icon:"folder",tone:"bg-amber-500/15 text-amber-600 dark:text-amber-400"},machine:{icon:"monitor",tone:"bg-sky-500/12 text-sky-600 dark:text-sky-400"},iso:{icon:"disc",tone:Ju},disk:{icon:"hardDrive",tone:"bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"},box:{icon:"package",tone:"bg-blue-500/12 text-blue-600 dark:text-blue-400"},image:{icon:"image",tone:Ju},video:{icon:"film",tone:"bg-pink-500/12 text-pink-600 dark:text-pink-400"},audio:{icon:"music",tone:"bg-teal-500/12 text-teal-600 dark:text-teal-400"},pdf:{icon:"fileText",tone:"bg-red-500/12 text-red-600 dark:text-red-400"},text:{icon:"fileText",tone:"bg-blue-500/12 text-blue-600 dark:text-blue-400"},doc:{icon:"fileText",tone:"bg-blue-500/12 text-blue-700 dark:text-blue-300"},sheet:{icon:"fileText",tone:"bg-green-500/12 text-green-700 dark:text-green-400"},slides:{icon:"fileText",tone:"bg-orange-500/12 text-orange-700 dark:text-orange-400"},archive:{icon:"package",tone:"bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"},other:{icon:"file",tone:Zb}},Qb=e=>{try{return localStorage.getItem(e)==="grid"?"grid":"list"}catch{return"list"}},Qs=(e,a=Oe($r),r)=>{if(!e)return"\u2014";let o=Date.now()/1e3-e;if(o<60)return a.now;if(o<3600)return a.min(Math.floor(o/60));if(o<86400)return a.hours(Math.floor(o/3600));if(o<2*86400)return a.yesterday;if(o<7*86400)return a.days(Math.floor(o/86400));let n=new Date(e*1e3);return n.toLocaleDateString(r||rr(),{day:"numeric",month:"short",...n.getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{}})},eh=(e,a)=>e?new Date(e*1e3).toLocaleString(a||rr()):void 0,Wn=e=>!!(e.dataTransfer&&Array.from(e.dataTransfer.types||[]).indexOf("Files")!==-1),Zs="grid gap-x-4 items-center grid-cols-[minmax(0,1fr)_5rem]",Xu={plain:`${Zs} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem]`,users:`${Zs} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_8rem_6rem_8rem_9rem]`,bin:`${Zs} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_7rem_6rem_8rem]`},th=({children:e,warn:a,title:r})=>t("span",{title:r,className:`inline-flex max-w-full truncate px-1.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${a?"bg-amber-500/15 text-amber-700 dark:text-amber-300":"bg-black/5 text-gray-600 dark:bg-white/10 dark:text-gray-300"}`},e),ah=({users:e,w:a})=>e.length===0?t("span",{className:"text-gray-400 dark:text-gray-500"},a.unused):t(N,null,t("span",{className:"inline-flex items-center gap-1.5 min-w-0 px-2 py-0.5 rounded-full text-xs font-medium "+(e[0].running?"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300":"bg-gray-100 text-gray-700 dark:bg-gray-700/60 dark:text-gray-300"),title:e.map(r=>r.running?a.runs(r.name):r.name).join(", ")},t("span",{className:"w-1.5 h-1.5 rounded-full shrink-0 "+(e[0].running?"bg-green-500":"bg-gray-400")}),t("span",{className:"truncate"},e[0].name)),e.length>1&&t("span",{className:"text-xs text-gray-500 dark:text-gray-400 shrink-0"},"+",e.length-1)),Zu=({row:e,kinds:a,big:r})=>{let[o,n]=k(!1),i=a&&a[e.kind]||ja[e.kind]||ja.other;return t("span",{className:`relative shrink-0 overflow-hidden flex items-center justify-center ${r?"w-full h-24 rounded-t-xl":"w-8 h-8 rounded-lg"} ${i.tone}`},e.thumb&&!o?t("img",{src:e.thumb,alt:"",loading:"lazy",className:"w-full h-full object-cover",onError:()=>n(!0)}):t(_,{icon:i.icon,size:r?34:16}),e.link&&t("span",{className:"absolute right-0 bottom-0 p-px rounded-tl bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300"},t(_,{icon:"link",size:r?15:10})))},rh=new Set,oh=({actions:e,address:a,banner:r,rows:o,columns:n="plain",loading:i,error:s,empty:l,single:c=!1,selected:d=rh,onSelect:u,onOpen:m,menuOf:p,bgMenu:g,onDrop:f,defaultSort:h="name",kinds:b,lookKey:S="oui_files_look",words:y,locale:L,className:D=""})=>{let E={...Oe($r),...y},[q,$]=k(()=>Qb(S)),[J,M]=k({key:h,dir:h==="mtime"?-1:1}),[W,B]=k(null),[j,ae]=k(!1),[ue,F]=k(""),H=z(0),Y=z(null),re=z(null),{onContextMenu:xe,onLongPress:Q,contextMenu:ee}=lo(),Ae=C=>{$(C);try{localStorage.setItem(S,C)}catch{}},Ee=(C,X)=>{if(n!=="bin"&&!!C.dir!=!!X.dir)return C.dir?-1:1;let se=0;return J.key==="size"?se=(C.size||0)-(X.size||0):J.key==="mtime"?se=(C.mtime||0)-(X.mtime||0):J.key==="type"&&(se=String(C.badge||C.note||"").localeCompare(String(X.badge||X.note||""))),se===0&&(se=C.name.localeCompare(X.name,void 0,{numeric:!0,sensitivity:"base"})),se*J.dir},he=[...o].sort(Ee),$e=he.filter(C=>d.has(C.key)),_e=C=>M(J.key===C?{key:C,dir:-J.dir}:{key:C,dir:C==="name"||C==="type"?1:-1}),ge=(C,{range:X=!1}={})=>{if(!u)return;if(c){u(d.has(C.key)?new Set:new Set([C.key])),Y.current=C.key;return}let se=new Set(d),ke=he.findIndex(tt=>tt.key===Y.current),Nt=he.indexOf(C);X&&ke!==-1?he.slice(Math.min(ke,Nt),Math.max(ke,Nt)+1).forEach(tt=>se.add(tt.key)):se.has(C.key)?se.delete(C.key):se.add(C.key),Y.current=C.key,u(se)},Ge=C=>p?p(d.has(C.key)?$e:[C]):[],gt=(C,X)=>{let se=Ge(X).find(ke=>ke&&ke.key===C&&!ke.disabled);return se&&se.onClick(),!!se},Za=C=>X=>{if(B(C.key),X.target&&X.target.type==="checkbox"||X.ctrlKey||X.metaKey||X.shiftKey){ge(C,{range:X.shiftKey});return}X.detail>1||m(C)===!1&&ge(C)},jt=C=>X=>{let se=X.key;if(X.altKey||X.target!==X.currentTarget&&!(X.target.type==="checkbox"&&se!==" "&&se!=="Enter"))return;if(se==="Enter"){X.preventDefault(),m(C)===!1&&ge(C);return}if(se===" "||se==="Spacebar"){X.preventDefault(),ge(C);return}if(se==="Delete"||se==="F2"){gt(se,C)&&X.preventDefault();return}if(se==="Escape"&&u&&d.size){u(new Set);return}if((X.ctrlKey||X.metaKey)&&se.toLowerCase()==="a"&&!c&&u){X.preventDefault(),u(new Set(he.map(Qa=>Qa.key)));return}let ke=re.current?[...re.current.querySelectorAll("[data-row]")]:[],Nt=ke.indexOf(X.currentTarget),tt=q==="grid"?Math.max(1,ke.filter(Qa=>Qa.offsetTop===ke[0].offsetTop).length):1,ta={ArrowDown:Nt+tt,ArrowUp:Nt-tt,Home:0,End:ke.length-1,...q==="grid"?{ArrowRight:Nt+1,ArrowLeft:Nt-1}:{}}[se];if(ta===void 0||!ke.length)return;X.preventDefault();let Rr=ke[Math.max(0,Math.min(ke.length-1,ta))];Rr.focus(),Rr.scrollIntoView({block:"nearest"})},ft=he.some(C=>C.key===W)?W:he[0]&&he[0].key,St=C=>{let X=()=>[{label:d.has(C.key)&&$e.length>1?E.items($e.length):C.name,disabled:!0,title:C.path},"separator",...Ge(C)];return{key:C.key,"data-row":"","data-drop":C.dir&&f?C.key:void 0,tabIndex:C.key===ft?0:-1,"aria-selected":d.has(C.key)?"true":"false",title:C.tip,onFocus:()=>B(C.key),onClick:Za(C),onKeyDown:jt(C),...p?{onContextMenu:xe(X),...Q(X)}:{},style:{WebkitTouchCallout:"none"}}},Ca=(C,X="")=>u&&t("input",{type:"checkbox",tabIndex:-1,className:`shrink-0 ${X}`,checked:d.has(C.key),"aria-label":E.select(C.name),onChange:()=>{}}),lt=f?{onDragEnter:C=>{Wn(C)&&(C.preventDefault(),H.current+=1,ae(!0))},onDragOver:C=>{if(!Wn(C))return;C.preventDefault(),C.dataTransfer.dropEffect="copy";let X=C.target&&C.target.closest?C.target.closest("[data-drop]"):null,se=X?X.getAttribute("data-drop"):"";se!==ue&&F(se)},onDragLeave:C=>{Wn(C)&&(H.current=Math.max(0,H.current-1),H.current===0&&(ae(!1),F("")))},onDrop:C=>{if(!Wn(C))return;C.preventDefault(),H.current=0,ae(!1),F("");let X=C.target&&C.target.closest?C.target.closest("[data-drop]"):null;f(C.dataTransfer,X&&he.find(se=>se.key===X.getAttribute("data-drop"))||null)}}:{};V(()=>{H.current=0,ae(!1),F("")},[!!f]);let Ve=$e.length&&p?p($e).filter(C=>C&&C!=="separator"):[],T=Ve.filter(C=>C.main),K=Ve.filter(C=>!C.main),G=(C,X,se="")=>t("button",{type:"button",onClick:()=>_e(C),className:`${se} hover:text-gray-900 dark:hover:text-white ${J.key===C?"text-gray-900 dark:text-white":""}`},X,J.key===C?J.dir>0?" \u2191":" \u2193":""),le=(C,X,se)=>t("button",{type:"button","aria-pressed":q===C?"true":"false",title:se,"aria-label":se,onClick:()=>Ae(C),className:`p-1.5 rounded-lg transition-colors ${q===C?"bg-white dark:bg-white/15 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`},t(_,{icon:X,size:16}));return t("div",{className:`@container relative min-w-0 flex flex-col ${D} ${j&&!ue?"ring-2 ring-inset ring-blue-500 rounded-2xl":""}`,...lt},t("div",{className:"flex flex-wrap items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-white/10"},t("div",{className:"flex-1 basis-full @2xl:basis-96 min-w-0"},a),t("div",{className:"ml-auto flex flex-wrap items-center justify-end gap-2"},e,t("span",{className:"inline-flex p-0.5 rounded-xl bg-black/5 dark:bg-white/10",role:"group","aria-label":E.view},le("list","list",E.list),le("grid","apps",E.tiles)))),r,$e.length>0&&t("div",{className:"flex flex-wrap items-center gap-2 px-4 py-2 border-b border-gray-200 dark:border-white/10 bg-blue-500/8",role:"toolbar","aria-label":E.marked},t("span",{className:"text-sm font-semibold text-gray-900 dark:text-white mr-1"},E.count($e.length)),T.map(C=>t(U,{key:C.label,variant:"secondary",keepLabel:!0,gap:!0,icon:C.icon,disabled:C.disabled,title:C.title,onClick:C.onClick},C.label)),K.length>0&&t(pa,{items:K}),t(U,{variant:"secondary",keepLabel:!0,gap:!0,icon:"close",className:"ml-auto",onClick:()=>u(new Set)},E.unmark)),q==="list"&&he.length>0&&t("div",{className:`${Xu[n]} px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`},G("name",E.name,`text-left ${u?"pl-[4.5rem]":"pl-11"}`),n==="users"&&G("type",E.type,"hidden @4xl:block text-left"),n==="bin"&&G("type",E.wasIn,"hidden @4xl:block text-left"),n==="bin"&&t("span",{className:"hidden @4xl:block"},E.by),G("size",E.size,"text-right"),G("mtime",n==="bin"?E.deleted:E.modified,"hidden @xl:block text-left"),n==="users"&&t("span",{className:"hidden @4xl:block"},E.used)),t("div",{ref:re,className:"min-h-64 flex-1",onContextMenu:g?xe(g):void 0},s&&t("p",{className:"text-sm text-red-600 dark:text-red-400 px-4 py-6"},s),!s&&i&&he.length===0&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 px-4 py-6"},E.loading),!s&&!i&&he.length===0&&t("div",{className:"flex flex-col items-center justify-center gap-2 px-4 py-14 text-center"},l||t(N,null,t(_,{icon:"folderOpen",size:28,className:"text-gray-400 dark:text-gray-500"}),t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},E.empty))),q==="list"&&he.map(C=>{let X=d.has(C.key);return t("div",{...St(C),className:`${Xu[n]} px-4 py-1.5 text-sm border-b border-gray-100 dark:border-white/5 cursor-pointer select-none transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${X?"bg-blue-500/10 dark:bg-blue-400/10 shadow-[inset_3px_0_0_0_rgb(var(--accent-500))]":"hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"}${C.dim?" opacity-50":""}${ue===C.key?" ring-2 ring-inset ring-blue-500":""}`},t("span",{className:"flex items-center gap-3 min-w-0"},Ca(C),t(Zu,{row:C,kinds:b}),t("span",{className:"min-w-0"},t("span",{className:`block truncate ${X?"font-medium text-gray-900 dark:text-white":"text-gray-800 dark:text-gray-200"}`},C.label||C.name),n==="users"&&C.users&&C.users.length>0&&t("span",{className:"block truncate text-xs text-gray-500 dark:text-gray-400 @4xl:hidden"},E.used," ",C.users.map(se=>se.name).join(", ")),C.note&&t("span",{className:`block truncate text-xs text-gray-500 dark:text-gray-400 ${n==="bin"?"@4xl:hidden":""}`},C.note))),n==="users"&&t("span",{className:"hidden @4xl:block min-w-0"},C.badge&&t(th,{warn:C.warn,title:C.badgeTip},C.badge)),n==="bin"&&t("span",{className:"hidden @4xl:block truncate text-gray-500 dark:text-gray-400",title:C.note},C.note),n==="bin"&&t("span",{className:"hidden @4xl:block truncate text-gray-500 dark:text-gray-400"},C.by),t("span",{className:"text-right tabular-nums text-gray-600 dark:text-gray-300"},C.dir&&!C.size?"\u2014":Sr(C.size||0)),t("span",{className:"hidden @xl:block truncate text-gray-500 dark:text-gray-400",title:eh(C.mtime,L)},Qs(C.mtime,E,L)),n==="users"&&t("span",{className:"hidden @4xl:flex items-center gap-1.5 min-w-0"},C.users?t(ah,{users:C.users,w:E}):t("span",{className:"text-gray-400 dark:text-gray-500"},"\u2014")))}),q==="grid"&&he.length>0&&t("div",{className:"grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 p-4"},he.map(C=>{let X=d.has(C.key);return t("div",{...St(C),className:`group relative rounded-xl cursor-pointer select-none outline-none bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-blue-500 ${X||ue===C.key?"ring-2 ring-blue-500":""}${C.dim?" opacity-50":""}`},Ca(C,`absolute z-10 top-2 left-2 ${d.size?"":"opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"}`),t(Zu,{row:C,kinds:b,big:!0}),t("span",{className:"block px-2.5 py-2 min-w-0"},t("span",{className:"block text-xs font-semibold wrap-anywhere text-gray-900 dark:text-white"},C.label||C.name),C.users&&C.users.length>0&&t("span",{className:"block text-[11px] wrap-anywhere text-gray-500 dark:text-gray-400"},E.used," ",C.users.map(se=>se.name).join(", ")),t("span",{className:"block truncate text-[11px] text-gray-500 dark:text-gray-400"},C.dir&&!C.size?Qs(C.mtime,E,L):Sr(C.size||0))))}))),ee)},el=({path:e,parent:a,onNavigate:r,locations:o=[],filter:n,onFilter:i,onSearch:s,placeholder:l,crumbs:c,words:d,className:u=""})=>{let m={...Oe($r),...d},p=c[0],g=o.filter(f=>f&&f.path);return t("div",{className:`flex flex-wrap items-center gap-2 ${u}`},t(U,{variant:"secondary",disabled:a==null,onClick:()=>r(a),title:m.up,"aria-label":m.up,className:"px-2! min-h-9"},t(_,{icon:"arrowUp",size:16})),t("div",{className:"flex-1 min-w-56 flex items-center gap-0.5 min-h-9 px-1.5 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 overflow-x-auto scrollbar-thin",title:e},g.length>1?t("select",{className:"shrink-0 max-w-48 truncate bg-transparent rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none cursor-pointer",value:g.some(f=>f.path===p.path)?p.path:"",onChange:f=>f.target.value&&r(f.target.value),"aria-label":m.location},!g.some(f=>f.path===p.path)&&t("option",{value:""},p.label),g.map(f=>t("option",{key:f.path,value:f.path},f.label))):t("button",{type:"button",className:"shrink-0 rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700",onClick:()=>r(p.path)},p.label),c.slice(1).map((f,h,b)=>t(N,{key:f.path},t(_,{icon:"chevronRight",size:14,className:"shrink-0 text-gray-400"}),t("button",{type:"button",className:`shrink-0 rounded-md px-1.5 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-700 ${h===b.length-1?"font-semibold text-gray-900 dark:text-white":"text-gray-600 dark:text-gray-300"}`,onClick:()=>r(f.path)},f.label)))),i&&t("div",{className:"relative w-full sm:w-56"},t(_,{icon:"search",size:15,className:"absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{className:"w-full min-h-9 pl-8 pr-2 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500",value:n,placeholder:l||m.search,onInput:f=>i(f.target.value),onKeyDown:s?f=>{f.key==="Enter"&&s(f.target.value)}:void 0,"aria-label":l||m.search})))},tl=oh;var nh=(e,a)=>e===a||String(e||"").startsWith(`${a}/`),ih=({sections:e,path:a,folders:r,onGo:o,onError:n,tick:i,words:s,add:l=I("Add"),className:c=""})=>{let d={...Oe($r),...s},[u,m]=k({}),[p,g]=k({}),{onContextMenu:f,onLongPress:h,contextMenu:b}=lo(),S=async $=>{try{let J=await r($);g(M=>({...M,[$]:J}))}catch(J){m(M=>({...M,[$]:!1})),n&&n(J.message)}},y=$=>{u[$]||S($),m(J=>({...J,[$]:!J[$]}))};V(()=>{Object.keys(u).forEach($=>u[$]&&S($))},[i]);let L=e.flatMap($=>$.rows),D=L.filter($=>!$.off&&nh(a,$.path)).sort(($,J)=>J.path.length-$.path.length)[0],E=e.filter($=>$.add),q=($,J,M)=>{let W=!!u[$.path],B=$.path===a||J===0&&$===D&&!W,j=$.menu?()=>$.menu($.path):null;return t(N,{key:$.path},t("div",{className:`relative flex items-center rounded-xl ${B?"bg-blue-500/12":$.off?"":"hover:bg-black/5 dark:hover:bg-white/5"}`,style:{paddingLeft:`${J*.8}rem`},...j?{onContextMenu:f(j),...h(j)}:{}},$.tree?t("button",{type:"button",className:"shrink-0 w-5 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white","aria-expanded":W?"true":"false","aria-label":W?d.close($.label):d.open($.label),onClick:()=>y($.path)},t(_,{icon:"chevronRight",size:13,className:`transition-transform ${W?"rotate-90":""}`})):t("span",{className:"shrink-0 w-5"}),t("button",{type:"button",disabled:$.off,title:$.title||$.path,"aria-current":B?"true":void 0,onClick:()=>o($.path),onKeyDown:ae=>{$.tree&&(ae.key==="ArrowRight"&&!W||ae.key==="ArrowLeft"&&W)&&(ae.preventDefault(),y($.path))},className:`flex-1 min-w-0 flex items-center gap-2.5 py-1.5 pr-2 text-left rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-default ${$.off?"opacity-50":""}`},t(_,{icon:$.icon||"folder",size:J?15:18,className:`shrink-0 ${J?"text-amber-600 dark:text-amber-400":"text-blue-600 dark:text-blue-400"}`}),t("span",{className:"flex-1 min-w-0"},t("span",{className:`block wrap-anywhere text-sm leading-tight ${J?"":"font-medium"} text-gray-900 dark:text-white`},$.label),$.sub&&t("span",{className:"block wrap-anywhere text-xs text-gray-500 dark:text-gray-400"},$.sub),$.pct!==void 0&&t("span",{className:"block h-1 mt-1 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden"},t("span",{className:`block h-full rounded-full ${$.pct>=95?"bg-red-500":$.pct>=85?"bg-amber-500":"bg-blue-500"}`,style:{width:`${Math.max(0,Math.min(100,$.pct))}%`}}))))),W&&(p[$.path]||[]).map(ae=>q({path:ae.path,label:ae.label,tree:ae.more,menu:M.folderMenu},J+1,M)),W&&p[$.path]&&p[$.path].length===0&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 py-1",style:{paddingLeft:`${J*.8+2.9}rem`}},d.none))};return t("div",{className:`min-w-0 ${c}`},t(Ne,{flush:!0,overflow:"visible",className:"hidden @4xl:block self-start"},t("nav",{className:"p-2.5 flex flex-col gap-3","aria-label":d.places},e.filter($=>$.rows.length||$.add).map($=>t("div",{key:$.id,"data-places":$.id},($.label||$.add)&&t("div",{className:"flex items-center justify-between gap-2 pl-5 pr-1 min-h-7"},t("h3",{className:"text-xs font-semibold text-gray-500 dark:text-gray-400"},$.label),$.add&&t(U,{size:"xs",variant:"icon",title:$.add.label,"aria-label":$.add.label,onClick:$.add.run},t(_,{icon:"plus",size:14}))),$.rows.map(J=>q(J,0,$)))))),t("div",{className:"@4xl:hidden flex flex-wrap gap-2",role:"group","aria-label":d.places},L.filter($=>!$.off).map($=>{let J=$===D;return t("button",{key:$.path,type:"button",title:$.title||$.path,"aria-current":J?"true":void 0,onClick:()=>o($.path),...$.menu?{onContextMenu:f(()=>$.menu($.path)),...h(()=>$.menu($.path))}:{},className:`max-w-full min-w-0 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ${J?"bg-blue-500/15 text-blue-700 dark:text-blue-300":"panel text-gray-700 dark:text-gray-200"}`},t(_,{icon:$.icon||"folder",size:16,className:"shrink-0"}),t("span",{className:"truncate"},$.label))}),E.length===1&&t(U,{variant:"secondary",className:"shrink-0 self-center",title:E[0].add.label,"aria-label":E[0].add.label,onClick:E[0].add.run},t(_,{icon:"plus",size:16})),E.length>1&&t("span",{className:"shrink-0 self-center"},t(pa,{label:l,icon:"plus",items:E.map($=>({label:$.add.label,onClick:$.add.run}))}))),b)},al=ih;function rl({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:r="surfaceGlass",defaultAccent:o=or,defaultGlass:n=!1,menuKey:i,defaultMenu:s=Vr}={}){let[l,c]=k(()=>Wi(a)),[d,u]=k(()=>Ui(e,o)),[m,p]=k(()=>{try{if(localStorage.getItem(r)===null)return n}catch{return n}return Hi(r)});V(()=>{Ii(l),at(a,l)},[l,a]),V(()=>{Gr(d,o),at(e,d)},[d,e,o]),V(()=>{Fi(m),at(r,m)},[m,r]);let[g,f]=k(()=>i?ji(i,s):"");return V(()=>{i&&(zi(g),at(i,g))},[g,i]),{dark:l,setDark:c,accent:d,setAccent:u,glass:m,setGlass:p,...i?{menu:g,setMenu:f}:null}}function ol({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:r=I("Your picture")}={}){let[o,n]=k(()=>od(e)),[i,s]=k(()=>nd(a)),l=z(null),c=m=>{n(m),at(e,m)},d=async m=>{try{let p=await rd(m);s(p),c("custom"),Ki(a,p)||we(I("This browser would not keep the picture, so it is the wallpaper until the page is reloaded."),"info")}catch(p){we(p&&p.message||I("The picture could not be used."),"info")}},u=o==="custom"&&!i?Zr:o;return{id:u,current:ln(u,i,r),set:c,custom:i,customLabel:r,choose:()=>{l.current&&l.current.click()},drop:()=>{s(null),Ki(a,null),o==="custom"&&c(Zr)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var sh=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function nl({key:e="uiLayout",minWidth:a=1024}={}){let r=`(min-width: ${a}px)`,o=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(r).matches,[n,i]=k(()=>sh(e)),[s,l]=k(o);return V(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(r),u=()=>l(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[r]),{current:n,set:d=>{let u=d==="desktop"?"desktop":"classic";i(u),at(e,u)},available:s}}function il(e,a,r=!0,o=void 0){let n=z(e);n.current=e;let i=z(null),s=z(0),l=z(!1),c=z(null),d=z(!1);V(()=>{let u=++s.current,m=()=>s.current===u,p=()=>typeof document>"u"||!document.hidden,g=()=>{i.current&&(clearTimeout(i.current),i.current=null)},f=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await n.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,r&&(g(),p()&&(i.current=setTimeout(f,a)))}};c.current=f,g(),f();let h=()=>{if(m()){if(document.hidden){g();return}r&&!l.current&&(g(),f())}};return typeof document<"u"&&document.addEventListener("visibilitychange",h),()=>{m()&&(s.current+=1),g(),typeof document<"u"&&document.removeEventListener("visibilitychange",h)}},[a,r,o])}var lh=new URLSearchParams(location.search),ll=Number(lh.get("seed"))||Math.floor(Math.random()*1e6),sl=ll>>>0,Et=()=>{sl=sl+1831565813>>>0;let e=sl;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},ce=(e,a)=>Math.floor(Et()*(a-e+1))+e,Wa=e=>e[Math.floor(Et()*e.length)],Ha=(e,a)=>[...e].sort(()=>Et()-.5).slice(0,a),cl=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],Qu=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],ch=["Designer","Developer","Product lead","Writer","Researcher","Support"],dh=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],uh=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],ph=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],mh=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],dl=()=>Wa(cl),Jt=()=>Wa(Qu),ul=()=>Wa(dh),pl=()=>`${ce(1,9)}.${ce(0,20)}.${ce(0,99)}`,Hn=(e=3,a=97)=>ce(e,a)/100,qn=(e,a=5)=>`${e}-${String(ce(0,10**a-1)).padStart(a,"0")}`,ep=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,ml=()=>Array.from({length:32},()=>ce(0,15).toString(16)).join(""),Gn=()=>`${ce(1,28)} ${Wa(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,gl=()=>({name:`Project ${dl()}`,owner:Jt(),members:ce(4,24),city:ul(),id:qn("PRJ",4),created:Gn(),progress:Hn(20,90),budget:Hn(30,95),storage:Hn(10,80),happiness:Hn(60,98)}),Vn=e=>Ha(Qu,e).map(a=>{let r=Et(),o=r<.55?"success":r<.8?"warning":"default";return{name:a,role:Wa(ch),status:o,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[o]}}),fl=e=>Ha(uh,e).map(a=>{let r=Et(),o=r<.4?"success":r<.7?"info":r<.88?"warning":"error";return{title:a,owner:Jt(),due:Gn(),status:o,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[o],done:o==="success"}}),Po=e=>Ha(ph,e).map(([a,r])=>{let o=Et(),n=o<.7?"success":o<.9?"info":"warning";return{name:`${a}.${r}`,type:r.toUpperCase(),size:`${(Et()*40+.2).toFixed(1)} MB`,owner:Jt(),modified:Gn(),status:n,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[n]}}),tp=e=>Ha(cl,e).map(a=>{let r=ce(8,40),o=ce(0,r),n=Et(),i=o===r?"success":n<.6?"info":n<.85?"warning":"error";return{name:`Project ${a}`,owner:Jt(),members:ce(3,18),total:r,done:o,due:Gn(),status:i,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[i]}}),Ua=(e,a,r,o)=>Math.max(r,Math.min(o,e+(Et()-.5)*2*a)),gh=1024**3,bl=e=>{if(!e){let a=["pool","backup","media"].slice(0,ce(1,3)).map(r=>{let o=ce(2,16)*512*gh,n=ce(15,92);return{name:r,pct:n,free:o*(1-n/100)}});return{cpu:ce(6,45),memory:ce(35,78),storage:Math.round(a.reduce((r,o)=>r+o.pct,0)/a.length),temp:ce(38,64),rx:ce(20,900)*1024,tx:ce(5,300)*1024,read:ce(0,60)*1024*1024,write:ce(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(Ua(e.cpu,9,1,100)),memory:Math.round(Ua(e.memory,2,5,99)),temp:Math.round(Ua(e.temp,2,30,90)),rx:Ua(e.rx,e.rx*.6,0,1e9),tx:Ua(e.tx,e.tx*.6,0,1e9),read:Ua(e.read,e.read*.7+1024,0,1e9),write:Ua(e.write,e.write*.7+1024,0,1e9)}},ap=e=>Ha([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,r])=>({name:a,hint:r,on:Et()<.6})),hl=e=>Array.from({length:e},()=>({who:Jt(),text:`${Wa(mh)} ${Wa(cl)}`,ago:`${ce(1,59)} min ago`}));var fh=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],bh=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],hh=(e,a)=>{let[r,o,n]=e,i=300+a%5*120,s=(c,d,u)=>{let m=`M0 ${c}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${c-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${r}'/><stop offset='0.6' stop-color='${o}'/><stop offset='1' stop-color='${n}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${i}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${s(560,50,140)}' fill='${n}' opacity='0.55'/>
<path d='${s(650,40,90)}' fill='${n}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},xh=(e,a)=>{let o=Math.round(22050*a),n=new ArrayBuffer(44+o*2),i=new DataView(n),s=(l,c)=>[...c].forEach((d,u)=>i.setUint8(l+u,d.charCodeAt(0)));s(0,"RIFF"),i.setUint32(4,36+o*2,!0),s(8,"WAVE"),s(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,22050,!0),i.setUint32(28,22050*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),s(36,"data"),i.setUint32(40,o*2,!0);for(let l=0;l<o;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),u=e.reduce((m,p)=>m+Math.sin(2*Math.PI*p*c),0)/e.length;i.setInt16(44+l*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([n],{type:"audio/wav"}))},wh=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],xl=null,op=()=>{let e=Ha(fh.map((a,r)=>[a,r]),5).map(([a,r])=>({name:`${a}.svg`,kind:"image",url:hh(bh[r],ce(1,40))}));return xl||(xl=wh.map(([a,r])=>({name:a,kind:"audio",url:xh(r,6)}))),[...e,...xl]};var np=new Set(["input","img","hr","br","meta","link"]),yh=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),vh=new Set(["pre","textarea"]),w=(e,a,...r)=>({tag:e,attrs:a||{},kids:r.flat(1/0).filter(o=>o!=null&&o!==!1&&o!=="")}),pt=e=>({raw:e}),ip=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),va=e=>ip(e).replace(/"/g,"&quot;"),kh=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,r])=>r===!0?` ${a}`:` ${a}="${va(r)}"`).join(""),wl=e=>`<${e.tag}${kh(e.attrs)}>`,Kn=e=>typeof e=="string"?ip(e):e.raw!=null?e.raw:np.has(e.tag)?wl(e):`${wl(e)}${e.kids.map(Kn).join("")}</${e.tag}>`,Nh=e=>typeof e=="string"||e.raw!=null||yh.has(e.tag),Yn=(e,a="",r=120)=>{let o=Kn(e);return typeof e=="string"||e.raw!=null||np.has(e.tag)||!e.kids.length||vh.has(e.tag)||a.length+o.length<=r&&e.kids.every(Nh)?a+o:[a+wl(e),...e.kids.map(n=>Yn(n,`${a}    `,r)),`${a}</${e.tag}>`].join(`
`)};var A=(e,a,r)=>({key:e,label:a,type:"text",...r}),me=(e,a,r)=>({key:e,label:a,type:"textarea",...r}),fe=(e,a,r,o)=>({key:e,label:a,type:"select",options:r,...o}),qe=(e,a,r)=>({key:e,label:a,type:"toggle",...r}),wt=(e="icon",a="Icon",r)=>({key:e,label:a,type:"icon",...r}),Bt=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),Ro=e=>Bt(e).map(a=>{let[r,o]=a.split("|").map(n=>n.trim());return{value:r,label:o||r}}),Mt=(e,a,r="/api/stats")=>[A("source","Read from",{group:"backend",placeholder:r,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),A("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:o=>o.source}),fe("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:o=>o.source})],yt=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),Ch=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],ka=(e="/api/status")=>[fe("state","Status corner",Ch,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),A("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),A("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),fe("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],ia=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},Bo=["button","badge","segmented","menu","bell"];var sp="h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, button, a, label, input, svg, summary, code, small, figure",yl=e=>Object.fromEntries(Array.from(e.attributes).map(a=>[a.name,a.value])),lp=(e,a)=>{if(e.nodeType===3)return e.data;if(e.nodeType!==1)return null;let r=e.tagName.toLowerCase();if(r==="oui-slot"){let{name:i,tag:s="div",...l}=yl(e);return a.slot(i,s,{...l,"data-oui-slot":i})}let o=Array.from(e.childNodes),n=o.some(i=>i.nodeType===3&&i.data.trim())||o.every(i=>i.nodeType===1&&/^(span|b|i|svg|img|small)$/i.test(i.tagName));return!e.querySelector("oui-slot")&&(r==="svg"||n)?pt(e.outerHTML):w(r,yl(e),o.map(i=>lp(i,a)))},vl=e=>{let a=document.createElement("div");Ht(e,a);let r=a.cloneNode(!0);return Ht(null,a),r.firstElementChild||document.createElement("div")},cp=(e,a,r={},o=null)=>{let n=vl(e);o&&o(n);let i=/\boui-state-edge oui-state-(\w+)\b/.exec(n.className);i&&(n.className=n.className.replace(i[0],"").trim(),n.setAttribute("data-oui-state",i[1]));for(let u of[...n.matches(sp)?[n]:[],...n.querySelectorAll(sp)])u.classList.add("oui-r");let{class:s,...l}=yl(n),c=a.attrs({class:`oui-part ${s||""}`.trim(),...l,...r}),d=Array.from(n.childNodes);return w(n.tagName.toLowerCase(),c,d.map(u=>lp(u,a)))};var Se=e=>Bt(e).map(a=>a.split("|").map(r=>r.trim())),Fe=e=>e===""||e==null||!Number.isFinite(Number(e))?null:Number(e),Mh={ok:"ok",run:"ok",good:"ok",warn:"warning",warning:"warning",error:"error",bad:"error",busy:"busy",off:"off",stop:"off",info:"info"},nt=e=>Mh[String(e||"").toLowerCase()],Sh={ok:"ok",warning:"warn",error:"error",busy:"busy",off:"stop"},$h=e=>({warning:"warn",error:"bad"})[nt(e)],_h={ok:"success",success:"success",warn:"warning",warning:"warning",error:"error",info:"info"},Cp=e=>String(e||"").split(";").map(a=>a.trim()).filter(Boolean).map(a=>{let[r,o]=a.split("=").map(n=>n.trim());return{label:r,status:_h[o],tone:o}}),Jn=e=>Cp(e).map(({label:a,status:r})=>({label:a,status:r})),Na=(e,a,r)=>e.source&&a?t("span",{"data-key":a},r):r,dp=e=>Mt(`Where ${e} are in the answer, if they are not at its top.`,"status"),Xt="oui-slot",Xn=()=>t(Xt,{name:"actions",class:"oui-row"}),Zn={optional:!0,accepts:Bo,empty:"Buttons"},_r=(e,a)=>({empty:e,...a}),Qn="The state is ok, warn, error or off; empty for none.",kl="opens is the name of a page.",up=(e,a)=>{e&&a&&(e.setAttribute("data-goto",a),e.classList.add("cursor-pointer"))},pp=e=>Se(e).map(([a,r,o,n,i])=>({name:a,kind:r==="ssd"||r==="nvme"?"ssd":"hdd",state:o==="free"?"unknown":nt(o)||"unknown",free:o==="free",lines:String(n||"").split(",").map(s=>s.trim()).filter(Boolean),cache:i==="cache"})),mp="One a line: Name | hdd or ssd | state | 8 TB, 31 \xB0C | cache. The state is ok, warn, error, busy, off or free (dashed: not used yet). \u201Ccache\u201D puts it in a group of its own.",gp=({list:e,word:a,label:r,end:o})=>{let n=e.filter(l=>!l.cache),i=e.filter(l=>l.cache),s=(l,c)=>t(wa,{key:c,name:l.name,kind:l.kind,state:l.state,free:l.free,lines:l.lines});return t("div",{className:`flex-1 min-w-0 basis-[19rem] flex flex-wrap items-start gap-x-3 gap-y-2 ${o?"sm:justify-end":""}`},n.length>0&&t(xr,{label:r,className:`flex-1 min-w-0 basis-[11rem] ${o?"sm:justify-end":""}`},n.map(s)),i.length>0&&t("div",{className:"max-w-full pl-3 border-l border-gray-200 dark:border-white/10"},t(xr,{label:a,className:"flex-nowrap!"},i.map(s)),t("p",{className:"text-center text-xs font-semibold text-gray-600 dark:text-gray-400"},a)))},fp="absolute bg-blue-400 dark:bg-blue-600",Th=({p:e})=>{let a=Se(e.items),r=Math.ceil(a.length/2),o=[a.slice(0,r),a.slice(r)].filter(n=>n.length);return t("div",{role:"group","aria-label":e.label||void 0,className:"@container min-w-0 rounded-2xl p-3 bg-gray-100/60 dark:bg-white/[0.03]"},t("div",{className:"flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/80 dark:bg-white/10"},e.icon&&t("span",{className:"shrink-0 text-blue-600 dark:text-blue-400"},t(_,{icon:e.icon,size:20})),t("span",{className:"min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere"},e.label),e.note&&t("span",{className:"shrink-0 text-xs text-gray-500 dark:text-gray-400"},e.note)),t("div",{className:"flex flex-col items-stretch @min-[32rem]:flex-row @min-[32rem]:items-start @min-[32rem]:gap-2"},o.map((n,i)=>t("div",{key:i,className:"min-w-0 flex-1 @min-[32rem]:basis-0"},n.map(([s,l,c,d],u)=>{let m=i===0&&u===0,p=u===n.length-1,g=p&&i===0&&o.length>1,f=nt(c);return t("div",{key:u,className:`relative pl-[34px] ${u?"pt-2":m?"pt-3.5":"pt-2 @min-[32rem]:pt-3.5"}`},t("span",{"aria-hidden":"true",className:`${fp} left-[21px] top-0 w-0.5 ${g?`h-full ${u?"@min-[32rem]:h-[calc(50%+5px)]":"@min-[32rem]:h-[calc(50%+8px)]"}`:p?u?"h-[calc(50%+5px)]":m?"h-[calc(50%+8px)]":"h-[calc(50%+5px)] @min-[32rem]:h-[calc(50%+8px)]":"h-full"}`}),t("div",{className:"relative"},t("span",{"aria-hidden":"true",className:`${fp} -left-[13px] top-[calc(50%-1px)] w-[13px] h-0.5`}),t("div",{"data-oui-state":Sh[f],className:"min-w-0 rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40"},l==="hdd"||l==="ssd"?t(At,{kind:l,state:f||"unknown",width:36}):l&&t(Tt,{icon:l}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},s),d&&t("span",{className:`mt-0.5 block text-xs ${f==="error"?"text-red-600 dark:text-red-400":f==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},d)))))})))))},ei={cpu:"left",graphics:"left",card:"left",port:"left",nvme:"left",memory:"right",drive:"right"},Ah={cpu:"cpu",graphics:"igpu",card:"slot",port:"port",nvme:"nvme",memory:"ram",drive:"sata"},Eh={warning:"bg-amber-500/15 text-amber-700 dark:text-amber-400",error:"bg-red-500/15 text-red-700 dark:text-red-400"},bp=({s:e,end:a})=>{let r=Cp(e);return r.length>0&&t("span",{className:`flex flex-wrap gap-1 ${a?"justify-end":""}`},r.map(o=>t("span",{key:o.label,className:`px-1.5 py-px rounded-md text-[11px] leading-4 font-medium tabular-nums whitespace-nowrap ${Eh[nt(o.tone)]||"bg-gray-500/10 text-gray-700 dark:text-gray-200"}`},o.label)))},Lh=({p:e})=>{let a=Se(e.items).map(([n,i,s])=>({place:ei[n]?n:"card",name:i,pills:s})),r="text-[13px] leading-5 font-medium text-gray-900 dark:text-white",o=n=>t("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},Object.keys(ei).filter(i=>ei[i]===n&&a.some(s=>s.place===i)).map(i=>t("div",{key:i,className:"flex flex-col gap-1.5 min-w-0"},a.filter(s=>s.place===i).map((s,l)=>t("div",{key:l,"data-board-at":Ah[i],className:`relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n==="left"?"items-end text-right self-end":"items-start text-left self-start"}`},t("span",{className:`max-w-full line-clamp-2 break-words ${r}`},s.name),t(bp,{s:s.pills,end:n==="left"}))))));return t("div",{"data-board":!0,className:"@container min-w-0"},t("div",{"data-board-wide":!0,className:"w-full max-w-4xl mx-auto hidden @min-[36rem]:grid relative content-center gap-x-7 grid-cols-[minmax(0,1fr)_minmax(12rem,38%)_minmax(0,1fr)]"},o("left"),t("div",{"data-board-pic":!0,className:"relative w-full aspect-square self-center"},t(mr,null)),o("right"),t("svg",{"data-board-lines":!0,className:"absolute inset-0 w-full h-full pointer-events-none text-blue-500 dark:text-blue-400",fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"})),t("div",{className:"@min-[36rem]:hidden"},t("div",{className:"w-full max-w-56 aspect-square mx-auto"},t(mr,null)),t("ul",{className:"mt-3 divide-y divide-gray-200/70 dark:divide-white/[0.07]"},a.map((n,i)=>t("li",{key:i,className:"flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5"},t("span",{className:`min-w-0 wrap-anywhere ${r}`},n.name),t("span",{className:"ml-auto"},t(bp,{s:n.pills,end:!0})))))))},hp=e=>({id:e.id,...e.props}),Nl=(e,a,r)=>({type:"button",role:"tab","aria-selected":String(a===0),"aria-controls":`tab-${e.id}`,tabindex:a?"-1":void 0,"data-tab-for":r.edit?e.id:void 0}),xp=e=>[A("save",e),wt("icon","Its icon"),A("message","Says when sent",{hint:"In a toast at the foot of the screen; the dialog closes."}),A("url","Send to",{group:"backend",placeholder:"/api/users",hint:"The fields in the dialog go there as JSON, by their names. Empty: nothing is sent."}),fe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:a=>a.url})],wp=A("name","Name",{hint:"A button with \u201COpen a dialog\u201D and this name opens it."}),Dh=({u:e})=>t("button",{type:"button","data-dialog-close":!0,title:e.t("Close"),"aria-label":e.t("Close"),className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200/70 dark:hover:bg-white/10"},t(_,{icon:"close",size:20})),yp=({p:e,u:a,wide:r,head:o,children:n,foot:i})=>{let s=a.edit?"section":"dialog";return t(s,{"data-dialog":e.name||"dialog","aria-label":e.title||void 0,className:`oui-dialog-box ${a.edit?"oui-dialog-shown":""} ${r?"oui-dialog-wide":""}`},t("form",{method:"dialog","data-action":e.url||void 0,"data-method":e.url?e.method:void 0,"data-success":e.message||void 0},t("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5"},t("h2",{className:"min-w-0 flex-1 text-base font-semibold text-gray-900 dark:text-white"},e.title),o,t(Dh,{u:a})),n,t("div",{className:"flex flex-wrap items-center justify-end gap-2 px-4 py-2.5 bg-black/[0.04] dark:bg-white/[0.04]"},i)))},Tr=({name:e})=>e?t(_,{icon:e,size:16}):null,Oh=e=>Number(e)>99?"99+":e,vp=e=>Se(e).map(([a,r,o,n])=>({text:a,when:r,tone:nt(o)||"info",detail:n})),Ph=Object.keys(ja),kp={accent:"bg-blue-500",green:"bg-green-500",amber:"bg-amber-500",violet:"bg-violet-500",cyan:"bg-cyan-500",grey:"bg-gray-400"},Cl={accent:"text-blue-500",green:"text-green-500",amber:"text-amber-500",red:"text-red-500",violet:"text-violet-500",cyan:"text-cyan-500"},Rh="group/pick relative block min-w-0 p-3 rounded-xl border border-transparent bg-gray-100/80 dark:bg-white/5 cursor-pointer transition-colors hover:bg-gray-200/70 dark:hover:bg-white/10 has-checked:border-blue-400 dark:has-checked:border-blue-600 has-checked:bg-blue-50 dark:has-checked:bg-blue-900/20 has-focus-visible:ring-2 has-focus-visible:ring-blue-500",Ml=({children:e,name:a})=>t("div",{className:"min-w-0 flex flex-col items-center gap-1.5 text-center"},e,a&&t("span",{className:"max-w-full text-xs font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},a)),Bh=({tone:e,children:a})=>t("span",{className:`-mt-1 text-xs tabular-nums ${e==="error"?"text-red-600 dark:text-red-400":e==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-500 dark:text-gray-400"}`},a),Np="flex flex-wrap gap-x-6 gap-y-3",Ih={statecard:{label:"State",icon:"shieldCheck",group:"Cards",hint:"The head of a page: how it is in one sentence, what is wrong, what puts it right",props:{state:"ok",title:"Everything is running",finding:"",so:"",note:"Last checked 2 minutes ago",icon:"",rings:`CPU | 12
Memory | 41
Storage | 63`,source:"",field:"",refresh:""},slots:{actions:Zn,body:_r("Drop figures under it",{optional:!0})},fields:[fe("state","State",[["ok","Fine"],["warning","Needs a look"],["error","Something failed"],["busy","Busy"],["unknown","Could not be read"],["quiet","Nobody looks"]]),A("title","The sentence",{hint:"How it is, in plain words."}),A("finding","What is wrong",{placeholder:"Nothing",hint:"The worst finding, in its colour."}),A("so","What it means",{show:e=>e.finding}),A("note","A line under it",{show:e=>!e.finding}),wt("icon","Icon in place of the state\u2019s"),me("rings","Rings",{mono:!0,hint:"Up to four, one a line: Label | percent | text in it | field."}),...Mt("Where it is in the answer. It takes state, title, finding and so, and each ring its own field.","status","/api/status")],attrs:yt,view:(e,a)=>t(fa,{state:e.state,icon:e.icon||void 0,title:Na(e,"title",e.title),finding:e.finding||e.source?{text:Na(e,"finding",e.finding),so:Na(e,"so",e.so),tone:e.state==="error"?"error":"warning"}:void 0,note:e.note,rings:Se(e.rings).slice(0,4).map(([r,o,n,i],s)=>({key:i||`r${s}`,label:r,pct:Fe(o),value:n||void 0,tone:Fe(o)>=95?"text-red-500":Fe(o)>=85?"text-amber-500":"text-blue-500"})),actions:a.has("actions")&&t(Xn,null)},a.has("body")&&t(Xt,{name:"body",class:"oui-stack"})),after:(e,a)=>{if(!a.source)return;if(!a.finding){let o={ok:"ok",warning:"warn",error:"error",busy:"busy",unknown:"warn",quiet:"stop"}[a.state];e.className=e.className.replace(/oui-state-(warn|error|ok|busy|stop)\b/,`oui-state-${o}`)}let r=e.querySelector(".w-14");if(r.dataset.look=a.state,!a.icon)for(let o of["ok","warning","error","busy","unknown","quiet"]){if(o===a.state)continue;let n=document.createElement("div");n.innerHTML=Fh(o),n.firstChild.dataset.look=o,n.firstChild.hidden=!0,r.before(n.firstChild)}}},sectioncard:{label:"Section",icon:"maximize",group:"Cards",hint:"A keyword, how it is at the right, and the picture under it",props:{title:"Storage",note:"",tone:"",chips:"",state:"",stateSource:"",stateField:"",stateRefresh:""},slots:{body:_r("Drop a picture or figures"),actions:Zn},fields:[A("title","Keyword"),A("note","Words at the right",{placeholder:"None",hint:"How it is, in one or two words."}),fe("tone","Their colour",[["","Grey"],["ok","Green"],["warning","Amber"],["error","Red"]],{show:e=>e.note}),A("chips","Facts beside the title",{placeholder:"RAID 6; btrfs",hint:"Split by ; and joined into one pill."}),...ka()],attrs:e=>e.state?ia(e):{},view:(e,a)=>t(Oa,{title:e.title,note:e.note||void 0,tone:e.tone||void 0,state:e.state==="server"?"":e.state||void 0,chips:e.chips?t(Re,{joined:!0,small:!0,items:Jn(e.chips)}):void 0,actions:a.has("actions")&&t(Xn,null)},t(Xt,{name:"body",class:"oui-stack"}))},tabcard:{label:"Tabbed card",icon:"layers",group:"Cards",hint:"A card whose title band is its navigation",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],view:(e,a)=>{let r=a.blocks("body");return t("div",{className:"panel rounded-2xl overflow-hidden"},t("div",{role:"tablist","data-part-tabs":!0,className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${r.length||1}, minmax(0, 1fr))`}},r.map((o,n)=>{let i=hp(o);return t("button",{key:o.id,...Nl(o,n,a),className:`group/tab relative px-4 py-3 max-sm:px-3 flex items-center gap-3 text-left min-w-0 transition-colors hover:bg-white/60 dark:hover:bg-white/5 aria-selected:bg-white/80 dark:aria-selected:bg-gray-800/80 ${n?"border-l border-gray-200/80 dark:border-gray-700/70":""}`},i.icon&&t(ut,{icon:i.icon,className:"max-sm:hidden opacity-70 group-aria-selected/tab:opacity-100"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-semibold truncate text-gray-600 dark:text-gray-300 group-aria-selected/tab:text-gray-900 dark:group-aria-selected/tab:text-white"},i.label),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),t("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400 opacity-0 group-aria-selected/tab:opacity-100"}))})),t(Xt,{name:"body",class:"oui-tabs-panels p-4"}))}},sidetabs:{label:"Side tabs",icon:"sidebarIcons",group:"Cards",hint:"A card with small tabs down its edge",props:{side:"right"},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[fe("side","Tabs on the",[["right","Right"],["left","Left"]])],view:(e,a)=>{let r=e.side==="left";return t("div",{className:`flex max-sm:flex-col-reverse items-stretch ${r?"sm:flex-row-reverse":""}`},t("div",{className:"panel rounded-2xl min-w-0 flex-1"},t(Xt,{name:"body",class:"oui-tabs-panels p-4"})),t("div",{role:"tablist","data-part-tabs":!0,"aria-orientation":"vertical",className:"flex sm:flex-col gap-2 sm:gap-2.5 max-sm:px-4 sm:py-5"},a.blocks("body").map((o,n)=>{let i=hp(o);return t("button",{key:o.id,...Nl(o,n,a),title:i.label,"aria-label":i.label,className:`relative shrink-0 w-9 h-9 flex items-center justify-center transition-colors max-sm:rounded-t-xl ${r?"sm:rounded-l-xl":"sm:rounded-r-xl"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white aria-selected:bg-white dark:aria-selected:bg-gray-800 aria-selected:text-blue-600 dark:aria-selected:text-blue-400`},t(_,{icon:i.icon||"layers",size:16}),Number(i.count)>0&&t("span",{className:"absolute -top-1 right-0 min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center bg-blue-500 text-on-accent"},Oh(i.count)))})))}},fold:{label:"Fold",icon:"chevronRight",group:"Cards",hint:"A part of a list folded away until it is wanted",props:{title:"More",count:"3",badges:"",open:!1},slots:{body:_r("Drop what is folded away")},fields:[A("title","Caption"),A("count","How many it holds",{placeholder:"None"}),A("badges","In sight while closed",{placeholder:"1 update = info",hint:"Split by ; with a colour after =: success, warning, error or info."}),qe("open","Open at first")],view:(e,a)=>t("details",{className:"group/fold",open:e.open||a.edit},t("summary",{className:"list-none [&::-webkit-details-marker]:hidden flex items-center gap-1.5 px-1 py-1.5 rounded-lg cursor-pointer text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"},t(_,{icon:"chevronRight",size:14,className:"shrink-0 transition-transform group-open/fold:rotate-90"}),t("span",{className:"min-w-0 truncate"},e.title),e.count&&t("span",{className:"font-normal tabular-nums"},e.count),e.badges&&t("span",{className:"ml-auto shrink-0 normal-case tracking-normal"},t(Re,{items:Jn(e.badges)}))),t(Xt,{name:"body",class:"oui-stack pt-2"}))},things:{label:"Things",icon:"list",group:"Cards",hint:"Machines, users, jobs: a picture, a name and a line each",props:{items:`web-01 | server | 4 cores \xB7 8 GB | ok | VM | 
nightly copy | backup | Failed at 02:10 | error | |`,wide:!1},fields:[me("items","Things",{rows:6,mono:!0,hint:`One a line: Name | icon | line under it | state | word at the right | opens. ${Qn} ${kl}`}),qe("wide","One a row",{hint:"Off: as many beside each other as fit."})],view:(e,a)=>t("div",{className:"grid content-start gap-2",style:{gridTemplateColumns:e.wide?"minmax(0, 1fr)":"repeat(auto-fit, minmax(min(100%, 15rem), 1fr))"}},Se(e.items).map(([r,o,n,i,s,l],c)=>{let d=nt(i);return t(Kt,{key:c,icon:o||"package",label:r,note:n,tone:d==="error"?"error":d==="warning"?"warning":d==="ok"?"on":d==="off"?"off":"plain",noteTone:d==="error"||d==="warning"?d:void 0,dim:d==="off",onClick:a.page(l)?()=>{}:void 0,actions:s&&t(Re,{small:!0,items:[{label:s}]})})})),after:(e,a,r)=>Se(a.items).forEach((o,n)=>up(e.children[n].querySelector("button"),r.page(o[5])))},wired:{label:"Wired tiles",icon:"controller",group:"Cards",hint:"A controller with its drives, a switch with its devices: what hangs on what",props:{icon:"controller",label:"SATA controller",note:"4 drives",items:`Disk 1 | hdd | ok | 8 TB \xB7 31 \xB0C
Disk 2 | hdd | ok | 8 TB \xB7 32 \xB0C
Disk 3 | hdd | ok | 8 TB \xB7 31 \xB0C
Disk 4 | hdd | warn | 8 TB \xB7 52 \xB0C`},fields:[A("label","What they hang on"),A("note","A word beside it",{placeholder:"None"}),wt(),me("items","Tiles",{rows:6,mono:!0,hint:"One a line: Name | hdd, ssd or an icon | state | facts. The state is ok, warn, error, busy or off: the tile\u2019s corner."})],view:e=>t(Th,{p:e})},volume:{label:"Volume",icon:"database",group:"Cards",hint:"How full it is, what it is made of, and whether a drive may fail",props:{title:"data",chips:"RAID 6; btrfs",state:"ok",used:"56",free:"7 TB free",of:"of 16 TB",safe:"2 drives may fail.",guarded:!0,cacheWord:"SSD cache",drives:`Disk 1 | hdd | ok | 8 TB, 31 \xB0C
Disk 2 | hdd | ok | 8 TB, 32 \xB0C
Disk 3 | hdd | ok | 8 TB, 31 \xB0C
Disk 4 | hdd | ok | 8 TB, 33 \xB0C
SSD 1 | ssd | ok | 1 TB | cache`,source:"",field:"",refresh:"",stateSource:"",stateField:"",stateRefresh:""},slots:{actions:Zn,body:_r("Drop more under it",{optional:!0})},fields:[A("title","Name"),A("chips","Facts beside it",{placeholder:"RAID 6; btrfs",hint:"Split by ; and joined into one pill."}),...ka(),A("used","Percent used",{placeholder:"0\u2013100"}),A("free","What is free"),A("of","Of how much"),me("drives","Drives",{rows:6,mono:!0,hint:mp}),A("cacheWord","Word under the cache drives"),A("safe","What may fail",{placeholder:"None"}),qe("guarded","It is protected",{hint:"A green shield before the line; off, a grey mark."}),...Mt("Where it is in the answer. It takes used (a percent), free and of.","volumes.data","/api/storage")],attrs:e=>({...yt(e),...e.state?ia(e):{}}),view:(e,a)=>{let r=Fe(e.used);return t(Oa,{fill:!0,title:e.title,chips:e.chips?t(Re,{joined:!0,small:!0,items:Jn(e.chips)}):void 0,state:e.state==="server"?"":e.state||void 0,actions:a.has("actions")&&t(Xn,null)},t("div",{className:"flex-1 flex flex-wrap items-center gap-x-6 gap-y-4"},t("div",{className:"shrink-0 flex items-center gap-4"},t("div",{"data-ring":"used"},t(Ye,{size:92,pct:r,value:r==null?"\u2014":`${Math.round(r)}%`,tone:r>=95?"text-red-500":r>=85?"text-amber-500":"text-blue-500"})),t("div",null,t("div",{className:"text-lg font-bold leading-tight text-gray-900 dark:text-white"},Na(e,"free",e.free)),e.of&&t("div",{className:"mt-0.5 text-xs text-gray-500 dark:text-gray-400"},Na(e,"of",e.of)))),t(gp,{list:pp(e.drives),word:e.cacheWord,label:e.title,end:!0})),e.safe&&t("p",{className:"mt-3 flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300"},t("span",{className:e.guarded?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"},t(_,{icon:e.guarded?"shieldCheck":"info",size:14})),t("span",null,e.safe)),a.has("body")&&t(Xt,{name:"body",class:"oui-stack mt-3"}))}},empty:{label:"Empty page",icon:"folderOpen",group:"Cards",hint:"What a page shows before there is anything on it, with the first step",props:{drawing:"folders",title:"No backups yet",text:"A backup keeps a second copy somewhere else."},slots:{actions:Zn},fields:[fe("drawing","Drawing",Ao.map(e=>[e,e])),A("title","What it says"),me("text","A line under it")],view:(e,a)=>t("div",null,t(Mr,{picture:t(ya,{name:e.drawing,width:150}),title:e.title,action:a.has("actions")&&t(Xn,null)},e.text))},dialog:{label:"Dialog",icon:"restoreWindow",group:"Cards",hint:"Opened by a button; its button at the bottom sends the fields in it",props:{name:"dialog",title:"New user",save:"Save",icon:"check",message:"Saved.",url:"",method:"POST"},slots:{body:_r("Drop fields in the dialog",{rejects:["form","dialog","stepdialog"]})},fields:[wp,A("title","Title"),...xp("Button")],view:(e,a)=>t(yp,{p:e,u:a,foot:t("button",{type:"submit",className:"oui-btn oui-btn-primary"},t(Tr,{name:e.icon}),e.save||"Save")},t(Xt,{name:"body",class:"oui-stack px-4 py-3"}))},stepdialog:{label:"Step dialog",icon:"rocket",group:"Cards",hint:"Something set up in two to four steps, the last one an overview",props:{name:"setup",title:"New volume",save:"Create",icon:"check",message:"Created.",url:"",method:"POST"},slots:{body:{accepts:["step"],empty:"Drop steps here"}},fields:[wp,A("title","Title"),...xp("Button of the last step")],view:(e,a)=>{let r=a.blocks("body");return t(yp,{p:e,u:a,wide:!0,head:t("ol",{role:"tablist","aria-label":a.t("Steps"),"data-part-steps":!0,className:"flex items-center gap-2 text-xs"},r.map((o,n)=>t("li",{key:o.id,role:"presentation",className:"flex items-center gap-2 max-sm:has-aria-[selected=false]:hidden"},t("button",{...Nl(o,n,a),className:"group/step flex items-center gap-1.5 rounded-lg px-1 -mx-1 py-0.5 text-gray-500 dark:text-gray-400 aria-selected:text-gray-900 dark:aria-selected:text-white aria-selected:font-semibold"},t("span",{className:"w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold bg-gray-200 dark:bg-white/10 group-data-done/step:bg-green-600! group-data-done/step:text-white group-aria-selected/step:bg-blue-500! group-aria-selected/step:text-on-accent"},n+1),t("span",{className:"whitespace-nowrap"},o.props.label)),n<r.length-1&&t("span",{"aria-hidden":"true",className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden"})))),foot:t(N,null,t("button",{type:"button","data-step-back":!0,hidden:!0,className:"oui-btn mr-auto"},t(Tr,{name:"chevronLeft"}),a.t("Back")),t("button",{type:"button","data-step-next":!0,hidden:r.length<2,className:"oui-btn oui-btn-primary"},t(Tr,{name:"chevronRight"}),a.t("Next")),t("button",{type:"submit",hidden:r.length>1,className:"oui-btn oui-btn-primary"},t(Tr,{name:e.icon}),e.save||"Save"))},t(Xt,{name:"body",class:"oui-tabs-panels px-4 py-3"}))}},step:{label:"Step",icon:"chevronRight",group:"Cards",hint:"One step of a step dialog",onlyIn:"stepdialog",props:{label:"Step"},slots:{body:_r("Drop what this step asks",{rejects:["form","dialog","stepdialog"]})},fields:[A("label","Name",{hint:"One or two words, in the row of steps."})],view:(e,a)=>t("div",{id:`tab-${a.id}`,role:"group","aria-label":e.label||void 0,hidden:a.index>0},t(Xt,{name:"body",class:"oui-stack"}))},review:{label:"Overview list",icon:"success",group:"Cards",hint:"What was chosen, each line with a pencil back to its step",props:{items:`Name | data | 1
Protection | RAID 6 | 2
Drives | 4 \xD7 8 TB | 1`},fields:[me("items","Lines",{rows:5,mono:!0,hint:"One a line: Label | value | number of the step the pencil goes to. A value like {name} shows what was entered in the field of that name."})],view:(e,a)=>t(_o,{editLabel:a.t("Change"),onEdit:()=>{},rows:Se(e.items).map(([r,o,n])=>{let i=/^\{([\w-]+)\}$/.exec(o||"");return{label:r,value:i?t("span",{"data-entered":i[1]},"\u2026"):o,step:Fe(n)==null?void 0:Fe(n)}})}),after:(e,a)=>{let r=Se(a.items).map(o=>Fe(o[2])).filter(o=>o!=null);e.querySelectorAll("button").forEach((o,n)=>o.setAttribute("data-step-to",r[n]))}},drives:{label:"Drives",icon:"hardDrive",group:"Pictures",hint:"Drives as pictures, each with its state; an SSD cache beside them",props:{items:`Disk 1 | hdd | ok | 8 TB, 31 \xB0C
Disk 2 | hdd | error | 8 TB, 34 \xB0C
SSD 1 | ssd | ok | 1 TB | cache
Disk 3 | hdd | free | 4 TB`,cacheWord:"SSD cache"},fields:[me("items","Drives",{rows:6,mono:!0,hint:mp}),A("cacheWord","Word under the cache drives")],view:e=>t(gp,{list:pp(e.items),word:e.cacheWord})},raidrow:{label:"Drive layout",icon:"layers",group:"Pictures",hint:"How data and protection are spread over drives",props:{drives:"4",kind:"one",legend:!0},fields:[A("drives","Drives"),fe("kind","Protection",[["none","None: data on all"],["one","One drive may fail"],["two","Two drives may fail"],["pairs","Pairs"],["mirror","Every drive the same"],["chain","Joined end to end"],["apart","Each on its own"]]),qe("legend","What the colours are")],view:(e,a)=>{let r={one:{parity:1},two:{parity:2},pairs:{copies:2},mirror:{copies:"all"},chain:{how:"chain"},apart:{how:"apart"}}[e.kind]||{};return t("div",{className:"space-y-2"},t(Eo,{drives:Math.max(1,Math.min(64,Fe(e.drives)||1)),...r}),e.legend&&t(Lo,{data:a.t("Your data"),safe:a.t("Protection")}))}},board:{label:"Mainboard",icon:"cpu",group:"Pictures",hint:"What sits where in a computer, with its readings",props:{items:`cpu | 8-core processor | 3.2 GHz; 48 \xB0C
graphics | Built-in graphics | Standby
card | Network card 10 GbE | 10 Gb/s
port | Network 2.5 GbE | 2.5 Gb/s
nvme | NVMe SSD 1 TB | 41 \xB0C
memory | DDR5 4800 | 32 GB
drive | Disk 1 | 8 TB; 31 \xB0C
drive | Disk 2 | 8 TB; 55 \xB0C = warn`},fields:[me("items","Devices",{rows:8,mono:!0,hint:`One a line: place | name | readings split by ; (a colour after =: warn or error). The place is ${Object.keys(ei).join(", ")}.`})],view:e=>t(Lh,{p:e})},waymap:{label:"Way map",icon:"network",group:"Pictures",hint:"Who is connected with whom, read from left to right",props:{items:`1 | Internet | globe | connected
2 | This server | server | 192.0.2.10 | | self
3 | Laptop | monitor | 192.0.2.21
3 | Phone | smartphone | 192.0.2.22
3 | Printer | resources | not reachable | error`,links:`Internet > This server
This server > Laptop
This server > Phone
This server > Printer | error`},fields:[me("items","Points",{rows:6,mono:!0,hint:`One a line: column | name | icon | line under it | state | self. ${Qn} self marks this app.`}),me("links","Lines",{rows:5,mono:!0,hint:"One a line: from > to | state. The state is ok, warn, error, busy or off (dashed)."})],view:e=>{let a=Se(e.items).map(([o,n,i,s,l,c])=>({col:Fe(o)||1,id:n,label:n,icon:i||"server",detail:s,state:nt(l),detailTone:["warning","error"].includes(nt(l))?nt(l):void 0,self:c==="self"})),r=[...new Set(a.map(o=>o.col))].sort((o,n)=>o-n).map(o=>a.filter(n=>n.col===o));return t("div",{className:"@container min-w-0"},t(wo,{columns:r}))},after:(e,a)=>{let r=e.firstElementChild;r&&r.setAttribute("data-way-links",JSON.stringify(Se(a.links).map(([o,n])=>{let[i,s]=o.split(">").map(l=>l.trim());return{from:i,to:s,state:nt(n)||"ok"}}).filter(o=>o.from&&o.to)))}},path:{label:"Path",icon:"link",group:"Pictures",hint:"Internet, router, this device: where a connection breaks",props:{items:`Internet | globe | ok | connected
Router | router | ok | 192.0.2.1
Server | server | ok | 192.0.2.10 | 2.5 Gb/s | self`,hint:"",tone:"warning"},fields:[me("items","Points",{rows:5,mono:!0,hint:`One a line: Name | icon | state | line under it | on the line before it | self. ${Qn} The state is also that of the line before the point.`}),A("hint","A sentence under it",{placeholder:"None",hint:"What to do where it breaks."}),fe("tone","Its colour",[["","Grey"],["warning","Amber"],["error","Red"]],{show:e=>e.hint})],view:e=>t("div",{className:"@container min-w-0"},t(xa,{large:!0,points:Se(e.items).map(([a,r,o,n,i,s],l)=>({id:`p${l}`,label:a,icon:r||"server",state:nt(o)||"unknown",detail:n,note:i,self:s==="self"}))}),e.hint&&t("p",{className:`mt-2 text-center text-xs ${e.tone==="error"?"text-red-600 dark:text-red-400":e.tone==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-500 dark:text-gray-400"}`},e.hint))},apps:{label:"App tiles",icon:"apps",group:"Pictures",hint:"Apps as on a phone\u2019s home screen",props:{items:`Photos | image | ok
Music | music | ok
Backup | backup | warn | Update
Chat | chat | off
Add | plus | add`},fields:[me("items","Apps",{rows:6,mono:!0,hint:`One a line: Name | icon or address of a picture | state | short note | opens. ${Qn} \u201Cadd\u201D is the dashed place for a new one. ${kl}`})],view:(e,a)=>t("div",{className:"@container min-w-0"},t(ho,null,Se(e.items).map(([r,o,n,i,s],l)=>{let c=/[/.]/.test(o||"");return t(xo,{key:l,label:r,icon:c?void 0:o||"package",image:c?o:void 0,dashed:n==="add",state:nt(n),note:i,noteTone:"warning",onClick:a.page(s)?()=>{}:void 0})}))),after:(e,a,r)=>Se(a.items).forEach((o,n)=>up(e.firstElementChild.children[n],r.page(o[4])))},machine:{label:"Machine",icon:"monitor",group:"Pictures",hint:"A machine as the screen it has, by its state",props:{state:"run",os:"",name:"",width:"190"},fields:[fe("state","State",[["run","Running"],["pause","Paused"],["busy","Starting"],["error","Failed"],["off","Off"]]),fe("os","On its screen",[["","Text"],["windows","Windows"],["linux","A prompt"]],{show:e=>e.state==="run"}),A("name","Name under it",{placeholder:"None"}),fe("width","Size",[["120","Small"],["190","Medium"],["260","Large"]])],view:e=>t(Ml,{name:e.name},t(Fa,{state:e.state,os:e.os,width:Fe(e.width)||190}))},graphics:{label:"Graphics card",icon:"gpu",group:"Pictures",hint:"A card with its fans, or graphics inside the processor",props:{kind:"card",fans:"2",name:"",dim:!1},fields:[fe("kind","It is",[["card","A card"],["chip","Inside the processor"]]),fe("fans","Fans",[["1","One"],["2","Two"]],{show:e=>e.kind==="card"}),A("name","Name under it",{placeholder:"None"}),qe("dim","Not in use")],view:e=>t(Ml,{name:e.name},e.kind==="chip"?t(No,{dim:e.dim}):t(ko,{fans:e.fans==="1"?1:2,dim:e.dim}))},fans:{label:"Fans",icon:"fan",group:"Pictures",hint:"Fans that turn as fast as they do",props:{items:`CPU | 1240
Front | 820
Rear | 0 | error`},fields:[me("items","Fans",{mono:!0,hint:"One a line: Name | turns a minute | state. No figure: no reading. The state is ok, warn, error or off."})],view:e=>t("div",{className:Np},Se(e.items).map(([a,r,o],n)=>t(Ml,{key:n,name:a},t(Ra,{rpm:r,state:nt(o)}),t("span",{className:"order-last"},t(Bh,{tone:nt(o)},r?`${r} rpm`:"\u2014")))))},thermos:{label:"Thermometers",icon:"thermometer",group:"Pictures",hint:"Temperatures, filled by how hot",props:{items:`CPU | 48
Drives | 34
Board | 71 | warn`},fields:[me("items","Temperatures",{mono:!0,hint:"One a line: Name | \xB0C | state. No figure: no reading. The state is ok, warn or error."})],view:e=>t("div",{className:Np},Se(e.items).map(([a,r,o],n)=>t("div",{key:n,className:"flex items-center gap-2"},t(Ia,{celsius:r,state:nt(o)}),t("span",null,t("span",{className:"block text-lg font-bold leading-tight tabular-nums text-gray-900 dark:text-white"},r?`${r} \xB0C`:"\u2014"),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},a)))))},drawing:{label:"Drawing",icon:"edit",group:"Pictures",hint:"A small line drawing that says what something does",props:{name:"bridge",width:"120"},fields:[fe("name","Drawing",Ao.map(e=>[e,e])),fe("width","Size",[["84","Small"],["120","Medium"],["200","Large"]])],view:e=>t("div",null,t(ya,{name:e.name,width:Fe(e.width)||120}))},figures:{label:"Figures",icon:"trend",group:"Data",hint:"Several values in a row, large, their names under them",props:{items:`Running | 4
Stopped | 1
Cores | 12 | of 16
Hottest | 61 \xB0C | Disk 4 | warn`,source:"",field:"",refresh:""},fields:[me("items","Figures",{rows:5,mono:!0,hint:"One a line: Name | value | second line | state | field. The state is ok, warn or error."}),...dp("the fields")],attrs:yt,view:e=>t(Ba,{items:Se(e.items).map(([a,r,o,n,i])=>({label:a,value:Na(e,i,r),sub:o,tone:{ok:"ok",warning:"warn",error:"bad"}[nt(n)]}))})},facts:{label:"Facts",icon:"info",group:"Data",hint:"Exact values as name and value, in one or two columns",props:{title:"",items:`Model | Example 4-bay
IPv4 | 192.0.2.10
MAC | 02:00:5e:00:53:01
Uptime | 12 days`,source:"",field:"",refresh:""},fields:[A("title","Heading",{placeholder:"None"}),me("items","Facts",{rows:5,mono:!0,hint:"One a line: Name | value | state | field. The state is warn or error."}),...dp("the fields")],attrs:yt,view:e=>t(Pa,{title:e.title||void 0,items:Se(e.items).map(([a,r,o,n])=>[a,Na(e,n,r),{tone:$h(o)}])})},facttile:{label:"Fact tile",icon:"cores",group:"Data",hint:"One value with its icon and short facts beside it",props:{icon:"cpu",caption:"Processor",value:"8 cores",pills:"3.2 GHz; 48 \xB0C",source:"",field:"",refresh:""},fields:[wt(),A("caption","Caption"),A("value","Value"),A("pills","Beside it",{placeholder:"3.2 GHz; 48 \xB0C = warn",hint:"Split by ; with a colour after =."}),...Mt("Which field holds the value, a.b for one inside another.","cpu.cores")],attrs:yt,view:e=>t(co,{icon:e.icon||"info",caption:e.caption,value:Na(e,".",e.value),pills:e.pills?Jn(e.pills):void 0,wrap:!0})},usage:{label:"Usage",icon:"memory",group:"Data",hint:"What a memory is made of: a bar and its figures",props:{total:"32",items:`Used | 12.4 GB | 12.4 | accent | large
Cache | 9.1 GB | 9.1 | violet
Free | 10.5 GB | | | large`},fields:[A("total","The whole bar",{hint:"In the unit of the parts below."}),me("items","Parts",{rows:5,mono:!0,hint:`One a line: Name | what it says | its share of the bar | colour | large. The colour is ${Object.keys(kp).join(", ")}.`})],view:e=>t(vo,{total:Fe(e.total)||0,items:Se(e.items).map(([a,r,o,n,i],s)=>({id:`u${s}`,label:a,text:r,value:Fe(o)||0,tone:kp[n],large:i==="large"}))})},shares:{label:"Shares",icon:"swap",group:"Data",hint:"A whole and who has how much of it",props:{total:"32",items:`web-01 | 8 | 8 GB
db-01 | 12 | 12 GB`,rest:"Free | 12 GB"},fields:[A("total","The whole",{placeholder:"The parts together"}),me("items","Parts",{rows:5,mono:!0,hint:"One a line: Name | number | what it says."}),A("rest","What is left",{placeholder:"Free | 12 GB"})],view:e=>{let[a,r]=String(e.rest||"").split("|").map(o=>o.trim());return t(yo,{total:Fe(e.total),items:Se(e.items).map(([o,n,i],s)=>({id:`s${s}`,label:o,value:Fe(n)||0,text:i||n,hue:ha[s%ha.length]})),rest:a?{label:a,text:r}:void 0})}},capacity:{label:"Capacity bar",icon:"storage",group:"Data",hint:"What of the space is yours and what protects it",props:{items:`Usable | 16 | 16 TB | use
Protection | 16 | 16 TB | safe`,note:""},fields:[me("items","Parts",{mono:!0,hint:"One a line: Name | number | what it says | use, safe or idle."}),A("note","A word after them",{placeholder:"None"})],view:e=>t(Do,{note:e.note||void 0,parts:Se(e.items).map(([a,r,o,n],i)=>({id:`c${i}`,label:a,value:Fe(r)||0,text:o||r,tone:n}))})},cores:{label:"Core bars",icon:"cores",group:"Data",hint:"The threads of a processor as bars",props:{items:`P-cores | 34 12 71 8 22 95 14 40
E-cores | 10 6 off 4`},fields:[me("items","Bars",{mono:!0,hint:"One group a line: Name | percents split by spaces. off is an empty frame."})],view:e=>{let a=0;return t(bo,{cores:Se(e.items).flatMap(r=>(r.length>1?r[1]:r[0]).split(/[\s,]+/).filter(Boolean).map(o=>({id:a++,kind:r.length>1?r[0]:"",off:o==="off",pct:Fe(o)})))})}},spark:{label:"Trend line",icon:"activity",group:"Data",hint:"How a value has moved, with the value beside it",props:{label:"Received",value:"48 MB/s",items:`accent | 4 6 5 9 12 10 18 26 22 31 44 40 48
green | 2 3 2 4 4 5 7 6 9 8 11 10 12`,height:"44"},fields:[A("label","Label",{placeholder:"None"}),A("value","Value now",{placeholder:"None"}),me("items","Lines",{mono:!0,hint:`One a line: colour | readings split by spaces. The colour is ${Object.keys(Cl).join(", ")}.`}),fe("height","Height",[["44","Low"],["80","Medium"],["140","Tall"]])],view:e=>{let a=Se(e.items).map(([r,o],n)=>({key:n,tone:Cl[r]||Cl.accent,values:String(o||"").split(/[\s,]+/).filter(Boolean).map(Fe)}));return t("div",{className:"min-w-0"},(e.label||e.value)&&t("div",{className:"mb-1 flex items-baseline justify-between gap-3"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e.label),t("span",{className:"text-sm font-semibold tabular-nums text-gray-900 dark:text-white"},e.value)),t(go,{series:a,height:Fe(e.height)||44,points:Math.max(2,...a.map(r=>r.values.length)),label:e.label||void 0}))}},levels:{label:"Speed marks",icon:"speedtest",group:"Data",hint:"How fast something is, as ++ to \u2212\u2212",props:{items:`Read | 2
Write | -1`,legend:!1,lead:""},fields:[me("items","Marks",{mono:!0,hint:"One a line: Name | from 2 (very fast) to -2 (slow)."}),qe("legend","Explain the marks"),A("lead","Compared with",{show:e=>e.legend,placeholder:"Compared with one drive"})],view:(e,a)=>{let r=["very fast","fast","normal","slower","slow"].map(a.t);return t("div",{className:"space-y-2"},t("div",null,t(Nr,{words:r,items:Se(e.items).map(([o,n])=>({label:o,level:Math.max(-2,Math.min(2,Math.round(Fe(n)||0)))}))})),e.legend&&t(kr,{words:r,lead:e.lead||void 0}))}},timeline:{label:"Timeline",icon:"history",group:"Data",hint:"What happened, the newest first",props:{items:`Backup finished | 10 min ago | ok | 42 GB copied
Photos updated | 1 h ago | info
Disk 4 is warm | 3 h ago | warn`},fields:[me("items","Entries",{rows:6,mono:!0,hint:"One a line: Words | when | state | second line. The state is ok, warn, error, off or info."})],view:e=>t(ba,{items:vp(e.items)})},canlist:{label:"Can and cannot",icon:"check",group:"Data",hint:"What something can do, one line each",props:{items:`yes | H.264 video | Plays everywhere | GPU
no | AV1 video | | CPU, slower
look | Remote access | Needs a certificate |`},fields:[me("items","Lines",{rows:5,mono:!0,hint:"One a line: yes, no, look or unknown | what | line under it | word at the right."})],view:e=>t($o,{items:Se(e.items).map(([a,r,o,n],i)=>({id:`n${i}`,ok:a==="yes"?!0:a==="unknown"?null:!1,bad:a==="look",label:r,note:o,word:n}))})},files:{label:"File list",icon:"folder",group:"Data",hint:"A folder with its files, tinted by what they are",props:{items:`Photos | folder | | Yesterday
Handbook.pdf | pdf | 2.4 MB | 12 May
Holiday.mp4 | video | 1.1 GB | 3 May`},fields:[me("items","Files",{rows:6,mono:!0,hint:`One a line: Name | kind | size | changed. The kind is ${Ph.join(", ")}.`})],view:(e,a)=>{let r="grid gap-x-4 items-center px-1 grid-cols-[minmax(0,1fr)_5rem] @md:grid-cols-[minmax(0,1fr)_5rem_7rem]";return t("div",{className:"@container min-w-0"},t("div",{className:`${r} pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`},t("span",{className:"pl-11"},a.t("Name")),t("span",{className:"text-right"},a.t("Size")),t("span",{className:"hidden @md:block"},a.t("Changed"))),Se(e.items).map(([o,n,i,s],l)=>{let c=ja[n]||ja.other;return t("div",{key:l,className:`${r} py-1.5 text-sm border-b border-gray-100 dark:border-white/5`},t("span",{className:"flex items-center gap-3 min-w-0"},t("span",{className:`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${c.tone}`},t(_,{icon:c.icon,size:16})),t("span",{className:"min-w-0 truncate text-gray-800 dark:text-gray-200"},o)),t("span",{className:"text-right tabular-nums text-gray-600 dark:text-gray-300"},i||"\u2014"),t("span",{className:"hidden @md:block truncate text-gray-500 dark:text-gray-400"},s||"\u2014"))}))}},copyfield:{label:"Copy field",icon:"copy",group:"Data",hint:"A value with a button that copies it",props:{label:"Address",value:"https://server.example"},fields:[A("label","Label"),A("value","Value")],view:(e,a)=>t(Cr,{label:e.label,value:e.value||" ",copyLabel:a.t("Copy")}),after:(e,a,r)=>{Object.assign(e.dataset,{copied:r.t("Copied"),copyFailed:r.t("Press Ctrl+C")}),e.querySelectorAll("button").forEach(o=>o.setAttribute("data-copy",a.value))}},secret:{label:"Covered value",icon:"eye",group:"Data",hint:"A serial number or a key: dots until it is asked for",props:{label:"Serial",value:"EXAMPLE-0001"},fields:[A("label","Label"),A("value","Value",{hint:"It is in the file as text: this keeps it off the screen, not out of the page."})],view:(e,a)=>t("div",{className:"flex items-baseline justify-between gap-3 text-sm"},e.label&&t("span",{className:"text-gray-600 dark:text-gray-400"},e.label),t("span",{className:"min-w-0 text-gray-900 dark:text-white"},t(gr,{value:e.value||" ",what:e.label,showLabel:a.t("Show"),hideLabel:a.t("Hide")}))),after:(e,a,r)=>Object.assign(e.querySelector("[data-secret]").dataset,{value:a.value,show:r.t("Show"),hide:r.t("Hide"),what:a.label||""})},choicecards:{label:"Choice cards",icon:"success",group:"Forms",hint:"One of a few, each with a drawing and a sentence",props:{label:"Kind of network",name:"network",value:"bridge",min:"180",items:`bridge | At home | bridge | Reachable by every device | Recommended
nat | Behind this server | nat | Goes out, nobody comes in
isolated | On its own | isolated | Only among themselves`},fields:[A("label","Label"),A("name","Name",{hint:"What the server gets it as."}),me("items","Choices",{rows:6,mono:!0,hint:"One a line: value | name | drawing | sentence | badge. The drawings are those of the \u201CDrawing\u201D element."}),A("value","Picked at first",{hint:"The value of a choice."}),fe("min","Narrowest card",[["140","Small"],["180","Medium"],["260","Large"]])],view:e=>t("div",{role:"radiogroup","aria-label":e.label||void 0},e.label&&t("div",{className:"mb-2 text-sm font-semibold text-gray-900 dark:text-white"},e.label),t("div",{className:"grid gap-2.5",style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${Fe(e.min)||180}px), 1fr))`}},Se(e.items).map(([a,r,o,n,i])=>t("label",{key:a,className:Rh},t("input",{type:"radio",name:e.name||void 0,value:a,defaultChecked:a===e.value,className:"sr-only!"}),Ao.includes(o)&&t("span",{className:"block mb-2 -ml-1"},t(ya,{name:o})),t("span",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},t("span",{className:"text-sm font-semibold text-gray-900 dark:text-white"},r||a),i&&t(Re,{small:!0,items:[{label:i,status:"info"}]})),n&&t("span",{className:"mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-300"},n)))))},switchtile:{label:"Switch tile",icon:"power",group:"Forms",hint:"A thing that is on or off, with its picture",props:{icon:"wifi",label:"Wireless",note:"Two devices are connected",name:"wifi",checked:!0},fields:[wt(),A("label","Name of the thing"),A("note","Line under it",{placeholder:"None"}),A("name","Name",{hint:"The server gets true or false."}),qe("checked","On at first")],view:e=>t("label",{className:"group/sw rounded-xl bg-gray-100/70 dark:bg-white/[0.04] p-3 min-w-0 flex items-center gap-3 cursor-pointer"},t("span",{className:"grid place-items-center shrink-0 w-10 h-10 rounded-xl bg-gray-500/10 text-gray-500 dark:text-gray-400 group-has-checked/sw:bg-green-600/15 group-has-checked/sw:text-green-600 dark:group-has-checked/sw:text-green-400"},t(_,{icon:e.icon||"power",size:20})),t("span",{className:"min-w-0 flex-1"},t("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white"},e.label),e.note&&t("span",{className:"mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-400"},e.note)),t("input",{type:"checkbox",className:"oui-switch",name:e.name||void 0,defaultChecked:!!e.checked}))},menu:{label:"\u201C\u2026\u201D menu",icon:"more",group:"Actions",hint:"The actions that are not needed every day, behind one glyph",props:{label:"More",icon:"more",items:`Rename | rename | | Renamed.
Check now | refresh | | The check has started.
Delete | trash | danger | Deleted. | Delete this for good?`},fields:[A("label","Its name",{hint:"The tooltip."}),wt(),me("items","Entries",{rows:5,mono:!0,hint:`One a line: Words | icon | danger | says | asks first | opens. danger is red and stands last; ${kl}`})],view:(e,a)=>{let r=Se(e.items),o=([n,i,s,l,c,d],u)=>t("button",{key:u,type:"button",role:"menuitem",className:`oui-menu-item ${s==="danger"?"oui-menu-item-danger":""}`,"data-goto":a.page(d),"data-toast":a.page(d)?void 0:l||void 0,"data-confirm":c||void 0},t(Tr,{name:i}),t("span",null,n));return t("details",{className:"oui-menu oui-more"},t("summary",{title:e.label,"aria-label":e.label,className:"oui-btn oui-btn-icon"},t(Tr,{name:e.icon||"more"})),t("div",{role:"menu",className:"oui-menu-panel"},r.filter(n=>n[2]!=="danger").map(o),r.some(n=>n[2]==="danger")&&r.some(n=>n[2]!=="danger")&&t("hr",{className:"oui-menu-rule"}),r.filter(n=>n[2]==="danger").map(o)))}},bell:{label:"Bell",icon:"bell",group:"Actions",hint:"What happened, behind the bell, with how many are new",props:{title:"Notifications",count:"2",items:`Backup finished | 10 min ago | ok
Disk 4 is warm | 3 h ago | warn`,all:"",opens:""},fields:[A("title","Its name"),A("count","How many are new",{placeholder:"None",hint:"Gone once it has been opened."}),me("items","Entries",{rows:5,mono:!0,hint:"One a line: Words | when | state | second line. The state is ok, warn, error, off or info."}),A("all","Button for all of them",{placeholder:"None"}),A("opens","It opens",{placeholder:"Name of a page",show:e=>e.all})],view:(e,a)=>t("details",{className:"oui-menu oui-bell"},t("summary",{title:e.title,"aria-label":e.title,className:"oui-btn oui-btn-ghost oui-btn-icon relative"},t(_,{icon:"bell",size:20}),Number(e.count)>0&&t("span",{"data-new":!0,className:"absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center"},Number(e.count)>9?"9+":e.count)),t("div",{className:"oui-menu-panel"},t("div",{className:"flex items-center justify-between gap-2 pb-1.5"},t("h2",{className:"text-sm font-semibold text-gray-900 dark:text-white"},e.title),e.all&&t("button",{type:"button","data-goto":a.page(e.opens),className:"oui-btn"},e.all)),t("div",{className:"max-h-[min(26rem,70dvh)] overflow-y-auto"},t(ba,{items:vp(e.items)}))))}},Sl={},Fh=e=>(Sl[e]||(Sl[e]=vl(t(fa,{state:e,title:""})).querySelector(".w-14").outerHTML),Sl[e]),$l=(e,a)=>({"data-oui-part":e,"data-oui-props":JSON.stringify(a)}),Mp=Object.fromEntries(Object.entries(Ih).map(([e,{view:a,attrs:r,after:o,...n}])=>[e,{...n,part:!0,render:(i,s)=>{let l={t:s.t,edit:s.edit,id:s.id,index:s.index,fieldId:s.fieldId,blocks:s.blocks,page:s.pageNamed,has:c=>s.edit||s.blocks(c).length>0};return cp(a(i,l),s,{...r?r(i):{},...$l(e,i)},o&&(c=>o(c,i,l)))}}]));var zh=["text","bold","mono","number","badge"],jh=e=>Bt(e).map(a=>{let[r,o,n]=a.split("|").map(i=>i.trim());return{header:r,key:o||r.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:zh.includes(n)?n:"text"}}),Sp={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Uh=e=>{let a=String(e).trim().toLowerCase();return Object.keys(Sp).find(r=>Sp[r].includes(a))||""},_l=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",Al=["gray","blue","green","red","amber","violet"],Wh=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],Hh=e=>Al.includes(e)?e:"gray",$p={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},Dp=(e,a,r,o)=>w("span",{class:`oui-glyph-tile oui-glyph-${o?"lg":"md"} oui-hue-${Hh(r)}`,"aria-hidden":"true"},e.icon(a)),Tl=(e,{label:a,sub:r,status:o,icon:n,hue:i,dot:s,dotTitle:l,end:c,opens:d,selected:u})=>w("button",{type:"button",class:["oui-col-row",u&&"is-selected",i&&Al.includes(i)&&`oui-hue-${i}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":u?"page":null},s&&w("span",{class:`oui-dot oui-dot-${s}`,title:l||null}),n&&Dp(e,n,i),w("span",{class:"oui-col-text"},w("span",{class:"oui-col-label"},a||"Row"),r&&w("span",{class:"oui-col-sub"},r)),o&&w("span",{class:"oui-col-status"},o),c,w("span",{class:"oui-col-chev"},e.icon("chevronRight"))),_p=e=>e&&w("div",{class:"oui-col-head"},w("h2",{class:"oui-col-title"},e)),Tp=e=>w("label",{class:"oui-col-search"},e.icon("search"),w("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),Ap=(e,a,r)=>{let n=2*Math.PI*11,i=Math.max(0,Math.min(100,Number(e)||0)),s=`${r} ${Math.round(i)}%`;return w("span",{class:"oui-mini-ring",title:s,"aria-label":s,role:"img"},pt(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${n.toFixed(2)}" stroke-dashoffset="${(n*(1-i/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},ti=e=>e!==""&&e!=null&&Number.isFinite(Number(e)),qh=(e,a)=>(ti(e)||ti(a))&&w("span",{class:"oui-rings"},ti(e)&&Ap(e,Number(e)>85?"#ef4444":"#3b82f6","CPU"),ti(a)&&Ap(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),Ep=()=>{let[,...e]=ka();return[fe("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...e]},Lp=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],ai=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Gh=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,De={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Bo,empty:"Buttons"}},fields:[A("title","Title"),A("subtitle","Line under it"),wt()],render:(e,a)=>w("header",a.attrs({class:"oui-header"}),w("div",{class:"oui-header-title"},e.icon&&w("span",{class:"oui-icon-tile"},a.icon(e.icon)),w("div",null,w("h1",null,e.title),e.subtitle&&w("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Bo,empty:"Buttons"}},fields:[A("title","Title"),A("subtitle","Line under it"),qe("glass","Always glass",{hint:"See-through even when the app is solid."}),...ka()],render:(e,a)=>{let r=a.slot("actions","div",{class:"oui-row"}),o=(e.title||e.subtitle||r)&&w("div",{class:"oui-card-header"},w("div",null,e.title&&w("h3",null,e.title),e.subtitle&&w("p",null,e.subtitle)),r);return w("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...ia(e)}),o,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[fe("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[fe("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>w("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>w("div",a.attrs({class:"oui-tabs-box"}),w("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((r,o)=>w("button",{type:"button",role:"tab","aria-selected":String(o===0),"aria-controls":`tab-${r.id}`,tabindex:o?"-1":null,"data-tab-for":a.edit?r.id:null},r.props.icon&&a.icon(r.props.icon),w("span",null,r.props.label||"Tab"),r.props.count!==""&&r.props.count!=null&&w("span",{class:"oui-tab-count"},r.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs, a tabbed card or side tabs: drop it on them",onlyIn:["tabs","tabcard","sidetabs"],props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[A("label","Name"),wt(),A("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."}),A("subtitle","Line under the name",{placeholder:"None",hint:"In a tabbed card only."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0,...a.parent&&a.parent!=="tabs"?$l("tab",e):{}})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[qe("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),A("sideTitle","Name of the sections",{show:e=>e.side,hint:"On the back button of the list, on a phone."}),A("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),fe("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),fe("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),fe("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:e=>e.side})],render:(e,a)=>{let r=(o,n)=>w("div",{class:"oui-cols-back"},w("button",{type:"button",class:"oui-back-btn","data-cols-back":n},a.icon("chevronLeft"),w("span",null,o||"Back")));return w("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":e.narrowBelow||"768","data-rail-below":e.side?e.railBelow||"0":null,style:e.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(e.height)||520}px`}),e.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":e.sideTitle||null}),w("div",{class:"oui-cols-list"},e.side&&r(e.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),w("div",{class:"oui-cols-main"},r(e.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[A("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(e,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":e.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[A("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),A("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),me("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${Al.join(", ")}; the status a few words on the right; opens the name of a column view.`}),A("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),qe("filter","A filter field above")],render:(e,a)=>{let r=Number(e.selected)||0;return w("div",a.attrs({class:"oui-col-block"}),_p(e.title),e.filter&&Tp(a),e.caption&&w("div",{class:"oui-col-caption"},e.caption),w("div",{class:"oui-col-group",role:"navigation","aria-label":e.title||e.caption||null},Bt(e.items).map((o,n)=>{let[i,s,l,c,d]=o.split("|").map(u=>u.trim());return Tl(a,{label:i,icon:s,hue:l,status:c,opens:d,selected:n+1===r})})),e.filter&&w("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[A("title","Title above",{placeholder:"None"}),A("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),wt("allIcon","Its icon",{show:e=>e.all}),A("allOpens","It opens",{placeholder:"overview",show:e=>e.all,hint:"The name of a column view."}),me("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),A("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),fe("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(e,a)=>{let r=Bt(e.items).map(i=>i.split("|").map(s=>s.trim())),o=e.selected===""||e.selected==null?-1:Number(e.selected)||0,n=e.filter==="on"||e.filter!=="off"&&r.length>=4;return w("div",a.attrs({class:"oui-col-block"}),_p(e.title),n&&Tp(a),w("div",{role:"navigation","aria-label":e.title||null},e.all&&w("div",{class:"oui-col-group"},Tl(a,{label:e.all,icon:e.allIcon,hue:"blue",status:String(r.length),opens:e.allOpens,selected:o===0})),r.length>0&&w("div",{class:"oui-col-group"},r.map(([i,s,l,c,d,u],m)=>{let p=$p[s]?s:"stop";return Tl(a,{label:i,sub:l,dot:p,dotTitle:$p[p],opens:u,selected:o===m+1,end:p==="run"&&qh(c,d)})}))),n&&w("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[wt(),fe("hue","Hue",Wh,{hint:"Muted: the glyph alone is coloured. Related things share one."}),fe("size","Size",[["md","As in a list"],["lg","Large"]]),A("label","Words beside it",{placeholder:"None"}),A("sub","Line under them",{placeholder:"None",show:e=>e.label})],render:(e,a)=>{let r=Dp(a,e.icon,e.hue,e.size==="lg");return e.label?w("div",a.attrs({class:"oui-col-tile"}),r,w("span",{class:"oui-col-text"},w("span",{class:"oui-col-label"},e.label),e.sub&&w("span",{class:"oui-col-sub"},e.sub))):w("span",a.attrs({class:"oui-col-tile"}),r)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[me("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),A("title","Title"),A("subtitle","Line under it"),...Ep(),me("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(e,a)=>{let r=Bt(e.tabs),o=Bt(e.actions).map(n=>n.split("|").map(i=>i.trim()));return w("div",a.attrs({class:"oui-col-flow"}),r.length>0&&w("div",{class:"oui-detail-top"},w("div",{class:"oui-detail-tabs"},w("div",{class:"oui-segmented",role:"tablist"},r.map((n,i)=>w("button",{type:"button",role:"tab","aria-selected":String(i===0)},n))))),w("section",{class:"oui-card",...ia(e)},(e.title||e.subtitle)&&w("div",{class:"oui-card-header"},w("div",null,e.title&&w("h3",null,e.title),e.subtitle&&w("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),o.length>0&&w("div",{class:"oui-action-row"},o.map(([n,i,s,l])=>w("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(s)&&`oui-btn-${s}`].filter(Boolean).join(" "),"data-toast":l||null},i&&a.icon(i),n))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[A("title","Title"),A("subtitle","Line under it"),...Ep()],render:(e,a)=>w("section",a.attrs({class:"oui-card",...ia(e)}),(e.title||e.subtitle)&&w("div",{class:"oui-card-header"},w("div",null,e.title&&w("h3",null,e.title),e.subtitle&&w("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[A("text","Text"),fe("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...Mt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>w(e.level||"h2",a.attrs(yt(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[me("text","Text",{hint:"A new line starts a new line."}),fe("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),fe("size","Size",[["","Normal"],["small","Small"]]),...Mt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>w("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...yt(e)}),String(e.text||"").split(`
`).flatMap((r,o)=>o?[w("br"),r]:[r]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[me("text","Text"),fe("tone","Colour",Lp)],render:(e,a)=>w("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[A("text","Text"),fe("tone","Colour",[["none","Grey"],...Lp]),qe("dot","A dot before the word")],render:(e,a)=>w("span",a.attrs({class:_l(e.tone)}),e.dot&&w("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[me("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),qe("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let r=Bt(e.items).map(o=>{let[n,i]=o.split("|").map(s=>s.trim());return w("span",{class:_l(["success","warning","error","info"].includes(i)?i:"")},n)});return e.joined?w("span",a.attrs({class:"oui-chips"}),r):w("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),r)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[A("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),A("alt","What it shows",{hint:"Read out to people who cannot see it."}),fe("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>w("img",a.attrs({src:e.src||Gh,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[me("text","Code")],render:(e,a)=>w("pre",a.attrs({}),w("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[me("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>w("div",a.attrs({}),pt(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[A("label","Label"),A("value","Value"),...Mt("Which field holds the figure, a.b for one inside another.","orders.today"),...ka()],render:(e,a)=>w("div",a.attrs({class:"oui-stat",...yt(e),...ia(e)}),w("div",{class:"oui-stat-label"},e.label),w("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[A("label","Label"),A("value","Value"),...Mt("Which field holds the value, a.b for one inside another.","id"),...ka()],render:(e,a)=>w("div",a.attrs({class:"oui-tile",...yt(e),...ia(e)}),w("div",{class:"oui-tile-label"},e.label),w("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[A("label","Label"),A("value","Percent",{placeholder:"0\u2013100"}),...Mt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let r=Math.max(0,Math.min(100,Number(e.value)||0));return w("div",a.attrs({"data-progress":!0,...yt(e)}),w("div",{class:"oui-row",style:"justify-content: space-between"},w("span",{class:"oui-small"},e.label),w("span",{class:"oui-small oui-muted","data-percent":!0},`${r}%`)),w("div",{class:"oui-progress"},w("span",{style:`width: ${r}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[A("label","Label"),A("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),A("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),fe("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...Mt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let r=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),o=r?Math.round(Number(e.value)):null,n=e.tone==="accent"?"oui-ring-accent":o>=90?"oui-ring-error":o>=70?"oui-ring-warn":"";return w("div",a.attrs({class:["oui-ring",n].filter(Boolean).join(" "),style:r?`--p: ${Math.max(0,o)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...yt(e)}),w("span",{class:"oui-ring-dial"},r?`${o}%`:"\u2014"),e.label&&w("span",{class:"oui-ring-label"},e.label),e.sub&&w("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[me("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),me("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),A("empty","When the list is empty"),...Mt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let r=jh(e.columns),o=(n,i)=>n.kind==="badge"?w("td",null,i&&w("span",{class:_l(Uh(i))},i)):n.kind==="bold"?w("td",null,w("b",null,i)):w("td",{class:n.kind==="mono"?"oui-mono":n.kind==="number"?"oui-num":null},i);return w("div",a.attrs({class:"oui-table-wrap"}),w("table",{class:"oui-table",...yt(e),"data-empty":e.empty||null},w("thead",null,w("tr",null,r.map(n=>w("th",{"data-key":n.key,"data-kind":n.kind!=="text"?n.kind:null,class:n.kind==="number"?"oui-num":null},n.header)))),w("tbody",null,Bt(e.rows).map(n=>{let i=n.split("|").map(s=>s.trim());return w("tr",null,r.map((s,l)=>o(s,i[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[A("submit","Button"),wt("icon","Button icon"),A("message","Says when sent",{hint:"In a toast at the foot of the screen."}),A("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),fe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),A("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>w("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),w("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},w("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[A("label","Label"),A("name","Name",{hint:"What the server gets it as."}),fe("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),A("placeholder","Grey example inside"),A("value","Starts with"),A("hint","Hint under it"),qe("required","Must be filled in")],render:(e,a)=>{let r=a.fieldId(e.name);return w("div",a.attrs({}),w("label",{for:r},e.label),w("input",{id:r,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&w("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[A("label","Label"),A("name","Name",{hint:"What the server gets it as."}),A("placeholder","Grey example inside"),me("value","Starts with"),fe("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),A("hint","Hint under it")],render:(e,a)=>{let r=a.fieldId(e.name);return w("div",a.attrs({}),w("label",{for:r},e.label),w("textarea",{id:r,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&w("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[A("label","Label"),A("name","Name",{hint:"What the server gets it as."}),me("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),A("value","Picked at first",{hint:"The value of a choice."}),A("hint","Hint under it")],render:(e,a)=>{let r=a.fieldId(e.name);return w("div",a.attrs({}),w("label",{for:r},e.label),w("select",{id:r,name:e.name||null},Ro(e.options).map(o=>w("option",{value:o.value!==o.label?o.value:null,selected:o.value===e.value},o.label))),e.hint&&w("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[A("label","Words beside it"),A("name","Name",{hint:"The server gets true or false."}),qe("checked","Ticked at first")],render:(e,a)=>w("label",a.attrs({class:"oui-check"}),w("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[A("label","Setting"),A("hint","Hint under it"),A("name","Name",{hint:"The server gets true or false."}),qe("checked","On at first")],render:(e,a)=>w("label",a.attrs({class:"oui-setting"}),w("span",null,e.label,e.hint&&w("span",{class:"oui-hint"},e.hint)),w("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[A("label","Label"),A("name","Name",{hint:"The server gets the number."}),A("min","Lowest"),A("max","Highest"),A("step","In steps of"),A("value","Starts at"),A("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),A("hint","Hint under it")],render:(e,a)=>{let r=a.fieldId(e.name),o=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,n=o(e.min,0),i=o(e.max,100),s=Math.min(Math.max(o(e.value,n),Math.min(n,i)),Math.max(n,i)),l=i>n?Math.round((s-n)/(i-n)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return w("div",a.attrs({}),w("label",{for:r},e.label),w("div",{class:"oui-slider-row"},w("input",{id:r,type:"range",class:"oui-slider",name:e.name||null,min:String(n),max:String(i),step:e.step||null,value:String(s),"data-unit":c||null,style:`--p: ${l}`}),w("output",{class:"oui-slider-value",for:r},`${s}${c}`)),e.hint&&w("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[A("label","Label"),A("name","Name",{hint:"The server gets the picked point\u2019s value."}),me("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),A("value","Picked at first",{hint:"The value of a point."}),fe("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),A("hint","Hint under it")],render:(e,a)=>{let r=a.fieldId(e.name),o=Ro(e.options),n=o.length,i=Math.max(0,o.findIndex(d=>d.value===e.value)),s=(e.names||(n<=5?"all":"value"))==="all",l=d=>n>1?`calc(12px + (100% - 24px) * ${Math.round(d/(n-1)*1e4)/1e4})`:"12px",c=o[i]?o[i].label:"";return w("div",a.attrs({}),w("label",{for:r},e.label),w("select",{id:r,class:"oui-steps",name:e.name||null,"data-names":e.names||null},o.map((d,u)=>w("option",{value:d.value!==d.label?d.value:null,selected:u===i},d.label))),w("div",{class:s?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${n>1?Math.round(i/(n-1)*1e4)/1e4:0}`},w("div",{class:"oui-steps-main"},w("div",{class:"oui-steps-track"},w("span",{class:"oui-steps-fill"}),o.map((d,u)=>w("span",{class:u<=i?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(u)}`})),w("span",{class:"oui-steps-knob"})),w("div",{class:"oui-steps-names"},s&&o.map((d,u)=>w("span",{class:[u===0?"oui-first":u===n-1?"oui-last":"",u===i?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===n-1?"100%":l(u)}`},d.label))),w("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,n-1)),step:"1",value:String(i),"aria-label":e.label||null,"aria-valuetext":c||null})),w("span",{class:"oui-steps-value"},s?"":c)),e.hint&&w("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[A("label","Label"),A("name","Name",{hint:"What the server gets it as."}),me("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),A("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>w("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&w("span",{class:"oui-label"},e.label),w("div",{class:"oui-choices"},Ro(e.options).map(r=>w("label",{class:"oui-check"},w("input",{type:"radio",name:e.name||null,value:r.value,checked:r.value===e.value}),r.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[me("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),A("value","Picked at first"),A("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let r=Ro(e.options),o=r.some(n=>n.value===e.value)?e.value:r[0]&&r[0].value;return w("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),r.map(n=>w("button",{type:"button",role:"tab",value:n.value!==n.label?n.value:null,"aria-selected":String(n.value===o)},n.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[A("label","Words"),wt(),fe("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),qe("iconOnly","The icon alone",{hint:"The words become its tooltip."}),fe("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["dialog","Open a dialog"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),A("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),A("dialog","Dialog",{placeholder:"dialog",show:e=>e.action==="dialog",hint:"The name of a dialog on this page."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},A("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),qe("newTab","In a new tab",{show:e=>e.action==="link"}),A("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),fe("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),A("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let r=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),o=e.iconOnly&&e.icon,n={class:r,title:o?e.label:null,"aria-label":o?e.label:null},i=[e.icon&&a.icon(e.icon),!o&&e.label];if(e.action==="link")return w("a",a.attrs({...n,href:ai(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),i);let s={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},dialog:{"data-open-dialog":e.dialog||"dialog"},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return w("button",a.attrs({type:"button",...n,...s,"data-confirm":e.action!=="none"&&e.confirm||null}),i)}}};Object.assign(De,Mp);var El=["Layout","Cards","Pictures","Columns","Content","Data","Forms","Actions"],vt=()=>`b${Math.random().toString(36).slice(2,9)}`,O=(e,a)=>{let r=De[e],o={id:vt(),type:e,props:{...r.props,...a}};return r.slots&&(o.slots=Object.fromEntries(Object.keys(r.slots).map(n=>[n,[]]))),o},It=(e,a,r)=>{let o=De[r];if(o&&o.onlyIn&&![].concat(o.onlyIn).includes(e))return!1;if(!e)return!0;if(o&&o.pageOnly)return!1;let n=De[e].slots[a];return n.rejects&&n.rejects.includes(r)?!1:!n.accepts||n.accepts.includes(r)};var Ga=2,mt=(e,a,r)=>(e.slots[a]=r,e),qa=(e,a)=>mt(O("card",e),"body",a),Zt=(e,a)=>mt(O("columns",a),"body",e),Ft=(e,a,r=[])=>mt(mt(O("sectioncard",e),"body",a),"actions",r),ri=(e,a)=>mt(O("dialog",e),"body",a),Ll=(e,a)=>mt(O("step",{label:e}),"body",a),Io=(e,a,r,o="")=>O("button",{label:a,icon:e,iconOnly:!0,variant:o,action:"dialog",dialog:r}),Ar=(e,a=[])=>mt(O("header",e),"actions",a),Er={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[Ar({title:e,subtitle:"",icon:"file"})]},overview:{label:"Overview",icon:"main",hint:"How it is in one sentence, then network, storage, apps and machines",page:{title:"Overview",icon:"main"},blocks:e=>[Ar({title:e,subtitle:"Everything at a glance",icon:"main"},[O("bell",{items:`Backup finished | 10 min ago | ok | 42 GB copied
Photos can be updated | 1 h ago | info
Test of all drives passed | yesterday | ok`}),O("menu",{items:`Check for updates | upgrade | | No updates.
Restart | refresh | | Restarting. | Restart the server?
Turn off | power | danger | Turning off. | Turn the server off?`})]),O("statecard",{title:"Everything is running",note:"Up for 12 days",rings:`CPU | 12
Memory | 41
Temperature | 48 | 48 \xB0C`}),Zt([Ft({title:"Network",note:"Connected",tone:"ok"},[O("path"),O("spark",{label:"Received and sent",value:"48 MB/s"})]),O("volume",{title:"Storage"})],{min:"lg"}),Zt([Ft({title:"Apps"},[O("apps",{items:`Photos | image | ok
Music | music | ok
Backup | backup | ok
Mail | mail | ok
Calendar | calendar | ok
Notes | fileText | warn | Update
Chat | chat | off`})],[Io("plus","Add an app","add-app","primary")]),Ft({title:"Machines",note:"2 of 3 running"},[O("things",{items:`web-01 | server | 4 cores \xB7 8 GB | ok
desktop | monitor | 6 cores \xB7 16 GB | ok
build-01 | terminal | 8 cores \xB7 16 GB | off`})])],{min:"lg"}),ri({name:"add-app",title:"Add an app",save:"Add",icon:"plus",message:"The app is being added."},[O("select",{label:"App",name:"app",options:`gallery | Gallery
wiki | Wiki
recipes | Recipes`,value:"gallery"}),O("switchtile",{icon:"power",label:"Start with the server",note:"",name:"autostart",checked:!0})])]},storage:{label:"Storage",icon:"storage",hint:"Volumes with their drives, controllers with what hangs on them",page:{title:"Storage",icon:"storage"},blocks:e=>[Ar({title:e,subtitle:"Volumes and drives",icon:"storage"},[Io("plus","New volume","new-volume","primary"),O("menu",{items:`Test all drives | activity | | The test has started.
Look for new drives | refresh | | No new drives.`})]),O("statecard",{state:"warning",title:"One drive needs a look",finding:"Disk 4 is warm: 52 \xB0C",so:"Give it more air, or see whether a fan has stopped.",rings:""}),Zt([mt(O("volume",{title:"data",state:"warn",chips:"RAID 6; btrfs",used:"56",free:"7 TB free",of:"of 16 TB",safe:"2 drives may fail.",drives:`Disk 1 | hdd | ok | 8 TB
Disk 2 | hdd | ok | 8 TB
Disk 3 | hdd | ok | 8 TB
Disk 4 | hdd | warn | 8 TB
SSD 1 | ssd | ok | 1 TB | cache`}),"actions",[Io("edit","Change","edit-volume")]),O("volume",{title:"media",chips:"RAID 1; btrfs",used:"31",free:"2.8 TB free",of:"of 4 TB",safe:"1 drive may fail.",drives:`Disk 5 | hdd | ok | 4 TB
Disk 6 | hdd | ok | 4 TB`})],{min:"lg"}),Ft({title:"Drives by controller"},[Zt([O("wired",{note:"6 drives",items:`Disk 1 | hdd | ok | 31 \xB0C
Disk 2 | hdd | ok | 32 \xB0C
Disk 3 | hdd | ok | 31 \xB0C
Disk 4 | hdd | warn | 52 \xB0C
Disk 5 | hdd | ok | 34 \xB0C
Disk 6 | hdd | ok | 33 \xB0C`}),O("wired",{icon:"ssd",label:"NVMe",note:"2 drives",items:`SSD 1 | ssd | ok | 41 \xB0C
System | ssd | ok | 38 \xB0C`})],{min:"lg"})]),mt(O("stepdialog",{name:"new-volume",title:"New volume",message:"The volume is being created."}),"body",[Ll("Name",[O("input",{label:"Name",name:"volume",placeholder:"data",required:!0,hint:""}),O("choicecards",{label:"How many drives may fail",name:"protection",value:"one",min:"140",items:`one | One | guarded | A drive\u2019s worth of space protects the rest | Recommended
two | Two | done | Safer with many drives
none | None | fast | All the space, no protection`})]),Ll("Drives",[O("checkbox",{label:"Disk 7, 8 TB",name:"disk7",checked:!0}),O("checkbox",{label:"Disk 8, 8 TB",name:"disk8",checked:!0}),O("checkbox",{label:"Disk 9, 8 TB",name:"disk9",checked:!0}),O("notice",{tone:"warning",text:"What is on these drives now will be erased."})]),Ll("Overview",[O("review",{items:`Name | {volume} | 1
May fail | {protection} | 1
Disk 7 | {disk7} | 2
Disk 8 | {disk8} | 2
Disk 9 | {disk9} | 2`})])]),ri({name:"edit-volume",title:"data",message:"Saved."},[O("input",{label:"Name",name:"name",value:"data",required:!0,placeholder:"",hint:""}),O("switchtile",{icon:"shieldCheck",label:"Check every month",note:"Reads everything once and repairs what does not match",name:"scrub",checked:!0})])]},network:{label:"Network",icon:"network",hint:"Whether it is connected, the ports, and who is on it",page:{title:"Network",icon:"network"},blocks:e=>[Ar({title:e,subtitle:"Ports, addresses and devices",icon:"network"},[O("menu",{items:`Test the connection | speedtest | | The test has started.
Look for devices | refresh | | Looking for devices.`})]),O("statecard",{title:"Connected to the internet",note:"For 12 days without a break",icon:"globe",rings:""}),Ft({title:"The way out"},[O("path",{items:`Internet | globe | ok | connected
Router | router | ok | 192.0.2.1
LAN 1 | ethernet | ok | full speed | 2.5 Gb/s
Server | server | ok | | | self`})]),Zt([Ft({title:"LAN 1",chips:"2.5 Gb/s; Automatic address",state:"ok"},[O("facts",{items:`IPv4 | 192.0.2.10
MAC | 02:00:5e:00:53:01`}),O("spark",{label:"Received and sent",value:"48 MB/s"})],[Io("edit","Change","edit-lan")]),Ft({title:"LAN 2",note:"No cable",state:"stop"},[O("facts",{items:`IPv4 | none
MAC | 02:00:5e:00:53:02`})])],{min:"lg"}),Ft({title:"Who is connected"},[O("waymap",{items:`1 | Router | router
2 | This server | server | | | self
3 | Laptop | monitor | 192.0.2.21
3 | Phone | smartphone | 192.0.2.22
3 | Television | tv | 192.0.2.23
3 | Camera | camera | not reachable | error`,links:`Router > This server
This server > Laptop
This server > Phone
This server > Television
This server > Camera | error`})]),ri({name:"edit-lan",title:"LAN 1",message:"Saved."},[O("choicecards",{label:"Address",name:"address",value:"auto",min:"180",items:`auto | Automatic | bridge | The router gives one | Recommended
fixed | Fixed | isolated | Always the one below`}),O("input",{label:"IPv4",name:"ipv4",placeholder:"192.0.2.10",hint:"For a fixed address only."})])]},settings:{label:"Settings",icon:"settings",hint:"Fields, choices and switches, saved together",page:{title:"Settings",icon:"settings"},blocks:e=>[Ar({title:e,subtitle:"How the app behaves",icon:"settings"}),mt(O("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[Zt([Ft({title:"General"},[O("input",{label:"Name",name:"name",value:"server",required:!0,placeholder:"",hint:""}),O("select",{label:"Language",name:"language",options:`en | English
de | Deutsch
fr | Fran\xE7ais
es | Espa\xF1ol
ru | \u0420\u0443\u0441\u0441\u043A\u0438\u0439`,value:"en"}),O("input",{label:"Email",name:"email",type:"email",placeholder:"you@example.com",hint:"Messages go to this address."})]),Ft({title:"Messages"},[O("switchtile",{icon:"warning",label:"Something needs a look",note:"At once",name:"mail_problems",checked:!0}),O("switchtile",{icon:"backup",label:"A backup has finished",note:"After each one",name:"mail_backup",checked:!1}),O("switchtile",{icon:"calendar",label:"Summary",note:"Every Monday morning",name:"mail_weekly",checked:!0})])],{min:"lg"}),Ft({title:"Updates"},[O("choicecards",{label:"",name:"updates",value:"night",items:`night | At night | | Installed between 2 and 5 | Recommended
ask | Ask first | | A message when there is one
never | By hand | | Only when you look for them`})])])]},list:{label:"List",icon:"list",hint:"One table, its \u201C+\u201D opens a dialog",page:{title:"Users",icon:"user"},blocks:e=>[Ar({title:e,subtitle:"Who may sign in",icon:"user"},[Io("plus","New user","new-user","primary")]),qa({title:"",subtitle:""},[O("table",{columns:`Name | name | bold
Email | email
Group | group
Status | status | badge`,rows:`Alex Morgan | alex@example.com | Admins | Active
Sam Lee | sam@example.com | Family | Active
Guest | guest@example.com | Guests | Blocked`,empty:"No users yet."})]),ri({name:"new-user",title:"New user",message:"The user was added."},[O("input",{label:"Name",name:"name",required:!0,placeholder:"",hint:""}),O("input",{label:"Email",name:"email",type:"email",placeholder:"name@example.com",hint:""}),O("select",{label:"Group",name:"group",options:`family | Family
guests | Guests
admins | Admins`,value:"family"})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let e=O("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(o,n)=>mt(O("colpane",{name:o}),"body",n),r=o=>O("colgroup",o);return e.slots.side=[r({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),r({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],e.slots.list=[a("general",[r({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[r({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[r({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[r({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[r({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],e.slots.main=[a("about",[qa({title:"About",subtitle:"This system"},[Zt([O("tile",{label:"Name",value:"office-01"}),O("tile",{label:"Version",value:"1.1.4"}),O("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[qa({title:"Date and time"},[mt(O("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[O("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),O("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[qa({title:"Language"},[O("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[O("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),O("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[qa({title:"Firewall"},[O("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[qa({title:"Disks"},[O("progress",{label:"Used",value:"61"})])]),a("backup",[mt(O("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[O("text",{text:"Copying 1,204 files."})])])],[e]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let e=O("colshell",{side:!1,listTitle:"Machines"}),a=(n,i)=>mt(O("colpane",{name:n}),"body",i),r=(n,i)=>mt(O("detail",n),"body",i),o=(n,i,s)=>Zt([O("tile",{label:"CPU",value:n}),O("tile",{label:"Memory",value:i}),O("tile",{label:"Disk",value:s})],{min:"sm"});return e.slots.list=[O("machines",{selected:"0"}),O("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],e.slots.main=[a("overview",[Zt([O("stat",{label:"Running",value:"2"}),O("stat",{label:"Paused",value:"1"}),O("stat",{label:"Stopped",value:"1"})],{min:"sm"}),qa({title:"Load",subtitle:"All machines together"},[Zt([O("ring",{label:"CPU",value:"55"}),O("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[r({},[o("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[r({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[o("87%","20 of 32 GB","410 GB")])]),a("win11",[r({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[O("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[r({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[O("text",{text:"Stopped.",tone:"muted"})])])],[e]}}},oi=(e,a)=>{let r=Er[e]||Er.blank,o=a||r.page.title;return{id:vt(),title:o,icon:r.page.icon,section:"",blocks:r.blocks(o)}},sa=e=>({id:vt(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),ni=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[sa({label:"My profile",icon:"user",page:e}),sa({label:"Change password",icon:"key",page:e}),sa({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),Dl=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||ni((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),Ol=()=>{let e=[...["overview","storage","network"].map(a=>oi(a)),...["list","settings"].map(a=>({...oi(a),section:"Admin"}))];return{v:Ga,name:"Sample Server",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:ni(e[4].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:e}};var ii=Object.keys(dt),Pl={},Vh=e=>{if(!(e in Pl)){let a=document.createElement("div");Ht(t("svg",null,dt[e]),a),Pl[e]=a.firstChild?a.firstChild.innerHTML:""}return Pl[e]},Lt=e=>dt[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Vh(e)}</svg>`:"";var Rl=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
   both to be credited wherever One UI is used (see NOTICE).

   For a page with no build step: ordinary HTML and a small set of named
   classes, no Tailwind. The values are the Tailwind preset's (src/one-ui.css)
   - zinc for surfaces and text, the accent from the same --accent-*
   variables, the same radii and wash - so a plain page and an app look alike.
   one-ui-plain.js applies the stored mode, colour and surface.

   Element styles are wrapped in :where() so they carry no specificity: any
   rule a page writes for its own elements wins without !important. */

:root {
    /* The default (Blue) preset, so the first frame is right before
       one-ui-plain.js has run. */
    --accent-50: 239 246 255;
    --accent-100: 219 234 254;
    --accent-200: 191 219 254;
    --accent-300: 147 197 253;
    --accent-400: 96 165 250;
    --accent-500: 59 130 246;
    --accent-600: 37 99 235;
    --accent-700: 29 78 216;
    --accent-800: 30 64 175;
    --accent-900: 30 58 138;
    --accent-950: 23 37 84;
    --accent-on: 255 255 255;

    --oui-bg: #f5f5f7;
    --oui-surface: #ffffff;
    --oui-surface-2: #fafafa;             /* zinc-50: a table row under the pointer */
    --oui-band: rgb(228 228 231 / 0.5);   /* a card's title band, never the accent */
    --oui-sunken: rgb(244 244 245 / 0.6); /* tiles, code, inner panels */
    --oui-border: rgb(228 228 231 / 0.8);
    --oui-field: rgb(228 228 231 / 0.8);
    --oui-text: #18181b;
    --oui-text-2: #52525b;
    --oui-muted: #71717a;
    --oui-accent-text: rgb(var(--accent-700));
    --oui-wash-1: rgb(var(--accent-100) / 0.45);
    --oui-wash-2: rgb(var(--accent-200) / 0.22);
    --oui-panel-edge: none;
    --oui-blur: none;

    color-scheme: light;
}

.dark {
    --oui-bg: #131316;
    --oui-surface: #27272a;
    --oui-surface-2: rgb(255 255 255 / 0.03);
    --oui-band: rgb(24 24 27 / 0.3);
    --oui-sunken: rgb(24 24 27 / 0.4);
    --oui-border: rgb(63 63 70 / 0.7);
    --oui-field: #3f3f46;
    --oui-text: #fafafa;
    --oui-text-2: #d4d4d8;
    --oui-muted: #a1a1aa;
    --oui-accent-text: rgb(var(--accent-300));
    --oui-wash-1: rgb(var(--accent-500) / 0.16);
    --oui-wash-2: rgb(var(--accent-600) / 0.10);

    color-scheme: dark;
}

/* Glass: every card a little see-through over a stronger wash. On <html>
   for the whole page, or .oui-glass on one card. */
.glass {
    --oui-surface: rgb(255 255 255 / 0.5);
    --oui-panel-edge: 0 1px 3px rgb(0 0 0 / 0.06);
    --oui-blur: blur(16px) saturate(1.4);
    --oui-wash-1: rgb(var(--accent-300) / 0.55);
    --oui-wash-2: rgb(var(--accent-400) / 0.35);
}

.dark.glass {
    --oui-surface: rgb(39 39 42 / 0.45);
    --oui-panel-edge: 0 8px 24px rgb(0 0 0 / 0.25);
    --oui-wash-1: rgb(var(--accent-500) / 0.30);
    --oui-wash-2: rgb(var(--accent-600) / 0.22);
}

/* ---------------------------------------------------------------- base */

:where(html) {
    -webkit-text-size-adjust: 100%;
}

/* Phones: never wider than the screen. A page that is, even by a few pixels,
   lets Safari pan sideways and then draws dialogs cut off. */
:where(html, body) { overflow-x: clip; max-width: 100%; }

:where(body) {
    margin: 0;
    min-height: 100vh;
    padding: 1.5rem;
    box-sizing: border-box;
    font: 14px/1.6 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: var(--oui-text);
    background-color: var(--oui-bg);
    background-image:
        radial-gradient(60rem 40rem at 0% 0%, var(--oui-wash-1), transparent 60%),
        radial-gradient(50rem 40rem at 100% 100%, var(--oui-wash-2), transparent 60%);
    background-attachment: fixed;
    -webkit-font-smoothing: antialiased;
}

:where(*, ::before, ::after) { box-sizing: border-box; }

:where(h1, h2, h3) {
    margin: 0 0 0.5rem;
    line-height: 1.25;
    color: var(--oui-text);
}
:where(h1) { font-size: 1.25rem; font-weight: 700; }
:where(h2) { font-size: 1rem; font-weight: 600; }
:where(h3) { font-size: 0.875rem; font-weight: 600; }

:where(p) { margin: 0 0 0.75rem; color: var(--oui-text-2); }

:where(a) { color: var(--oui-accent-text); text-decoration: none; }
:where(a:hover) { text-decoration: underline; }

:where(code, pre, kbd) {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.8125rem;
}
:where(code) {
    padding: 0.1rem 0.35rem;
    border-radius: 0.375rem;
    background: var(--oui-sunken);
}
:where(pre) {
    margin: 0;
    padding: 0.75rem 1rem;
    border-radius: 0.75rem;
    background: var(--oui-sunken);
    overflow: auto;
    max-height: 24rem;
}
:where(pre code) { padding: 0; background: none; }

:where(hr) { border: 0; border-top: 1px solid var(--oui-border); margin: 1rem 0; }

/* Form fields: a light fill, no outline, the ring marks the one being typed
   in. The same height as a button, so a field and its button line up. */
:where(input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea) {
    width: 100%;
    padding: 0.25rem 0.625rem;
    font: inherit;
    font-size: 0.875rem;
    color: var(--oui-text);
    background: var(--oui-field);
    border: 0;
    border-radius: 0.5rem;
}
:where(input, select, textarea):focus {
    outline: none;
    box-shadow: 0 0 0 2px rgb(var(--accent-500));
}

/* Phones and tablets: Safari zooms into a field whose text is smaller than
   16 px when it gets the focus. At 16 px it does not, and pinch zoom still
   works (unlike maximum-scale=1). */
@media (pointer: coarse) {
    :where(input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea) { font-size: 16px; }
}
:where(input[type=range]) { accent-color: rgb(var(--accent-600)); }

/* Checkboxes and radios drawn as the apps draw them (src/one-ui.css): a grey
   box like a field, a solid accent fill with the tick when checked, the tick
   in the colour of text on the accent. one-ui-plain.js sets --accent-check
   and --accent-dot from the stored colour. A checkbox that is an oui-switch
   is left to the switch. */
:where(input[type=checkbox]:not(.oui-switch), input[type=radio]) {
    appearance: none;
    -webkit-appearance: none;
    display: inline-block;
    flex-shrink: 0;
    vertical-align: middle;
    width: 1rem;
    height: 1rem;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0.3rem;
    background-color: rgb(228 228 231);
    background-position: center;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    box-shadow: inset 0 0 0 1.5px rgb(161 161 170 / 0.55);
    cursor: pointer;
    transition: background-color 150ms ease, box-shadow 150ms ease;
}
:where(input[type=radio]) { border-radius: 9999px; }
:where(input[type=checkbox]:not(.oui-switch), input[type=radio]):hover:not(:disabled):not(:checked) {
    box-shadow: inset 0 0 0 1.5px rgb(var(--accent-500));
}
:where(input[type=checkbox]:not(.oui-switch), input[type=radio]):checked {
    background-color: rgb(var(--accent-600));
    box-shadow: none;
}
:where(input[type=checkbox]:not(.oui-switch)):checked {
    background-image: var(--accent-check, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"));
}
:where(input[type=radio]):checked {
    background-image: var(--accent-dot, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='3' fill='white'/%3E%3C/svg%3E"));
}
:where(input[type=checkbox], input[type=radio]):focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; box-shadow: none; }
:where(input[type=checkbox], input[type=radio]):disabled { opacity: 0.5; cursor: not-allowed; }
:where(.dark input[type=checkbox]:not(.oui-switch), .dark input[type=radio]) {
    background-color: rgb(63 63 70);
    box-shadow: inset 0 0 0 1.5px rgb(113 113 122 / 0.6);
}
:where(.dark input[type=checkbox]:not(.oui-switch), .dark input[type=radio]):hover:not(:disabled):not(:checked) {
    box-shadow: inset 0 0 0 1.5px rgb(var(--accent-400));
}
:where(.dark input[type=checkbox]:not(.oui-switch), .dark input[type=radio]):checked {
    background-color: rgb(var(--accent-500));
    box-shadow: none;
}

:where(label),
.oui-label {
    display: block;
    margin-bottom: 0.125rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--oui-text-2);
}

/* The line under a field that explains it. */
.oui-hint { margin: 0.125rem 0 0; font-size: 0.75rem; color: var(--oui-muted); }

/* A checkbox or radio with its words beside it, at the size of body text:
   <label class="oui-check"><input type="checkbox"> Card</label>. */
.oui-check {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--oui-text);
    cursor: pointer;
}
/* Several of them under one label. */
.oui-choices { display: flex; flex-direction: column; gap: 0.375rem; margin-top: 0.25rem; }

/* A setting: its name (and a hint under it) on the left, an oui-switch on the
   right. A label, so the name flips the switch too. */
.oui-setting {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--oui-text);
    cursor: pointer;
}
.oui-setting .oui-hint { display: block; font-weight: 400; }

/* ---------------------------------------------------------------- layout */

/* The page column. Optional: a page that wants the full width skips it. */
.oui-page {
    max-width: 64rem;
    margin: 0 auto;
}

/* The page heading: the icon on an accent tile, the name and a line about
   it, and the page's buttons on the right. */
.oui-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
}
.oui-header-title {
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 0;
}
.oui-header h1 { margin: 0; }
.oui-header p { margin: 0.125rem 0 0; font-size: 0.875rem; }
.oui-header-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.oui-icon-tile {
    flex-shrink: 0;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.375rem;
    line-height: 1;
    color: rgb(var(--accent-on));
    background: linear-gradient(to bottom right, rgb(var(--accent-400)), rgb(var(--accent-600)));
    box-shadow: 0 4px 6px -1px rgb(var(--accent-500) / 0.2);
}
.oui-icon-tile svg { width: 1.375rem; height: 1.375rem; }

/* A vertical stack of cards with the app's spacing between them. */
.oui-stack > * + * { margin-top: 1rem; }

/* Equal columns that fold to one on a narrow window. */
.oui-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
}

/* A row of things side by side, wrapping when there is no room. */
.oui-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
}

/* ---------------------------------------------------------------- cards */

.oui-card {
    background: var(--oui-surface);
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: var(--oui-panel-edge);
    -webkit-backdrop-filter: var(--oui-blur);
    backdrop-filter: var(--oui-blur);
}
.oui-card.oui-glass {
    background: rgb(255 255 255 / 0.5);
    box-shadow: 0 1px 3px rgb(0 0 0 / 0.06);
    -webkit-backdrop-filter: blur(16px) saturate(1.4);
    backdrop-filter: blur(16px) saturate(1.4);
}
.dark .oui-card.oui-glass {
    background: rgb(39 39 42 / 0.45);
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);
}
/* The tinted title band: its fill marks it, with no line under it. */
.oui-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: var(--oui-band);
}
.oui-card-header h2,
.oui-card-header h3 { margin: 0; font-size: 0.875rem; font-weight: 600; }
.oui-card-header p { margin: 0.125rem 0 0; font-size: 0.75rem; color: var(--oui-muted); }
.oui-card-body { padding: 1rem; }
.oui-card-body > :last-child { margin-bottom: 0; }

/* One fact in a box: a small label above the value. */
.oui-tile {
    padding: 0.5rem 0.75rem;
    border-radius: 0.75rem;
    background: var(--oui-sunken);
}
.oui-tile-label { font-size: 0.75rem; color: var(--oui-muted); }
.oui-tile-value {
    font-size: 0.875rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    color: var(--oui-text);
    overflow-wrap: anywhere;
}

/* A bigger figure in a box: a headline number. */
.oui-stat {
    padding: 0.625rem 0.75rem;
    border-radius: 0.75rem;
    background: var(--oui-sunken);
}
.oui-stat-label { font-size: 0.75rem; font-weight: 600; color: var(--oui-text-2); }
.oui-stat-value {
    margin-top: 0.125rem;
    font-size: 1.125rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--oui-text);
}

/* The status corner: a thing's state on its card, figure or fact. A line
   along the box's upper-left corner that follows its rounding and fades out
   along both edges, with a soft glow of the same colour in the corner.

     data-oui-state="ok"     green: runs, or protects (also "run")
     data-oui-state="warn"   amber: paused, or needs a look (also "pause")
     data-oui-state="error"  red: failed, or found something
     data-oui-state="busy"   blue, breathing: starting, working (also "start")
     data-oui-state="stop"   grey: stopped, switched off
     data-oui-state=""       nothing

   Green and grey are for what runs or protects (a machine, a service, a
   firewall). A reading with a plain "fine" (free memory, a temperature, a
   disk's health) sets nothing while it is fine, so it only ever shows amber
   or red: a page full of green says nothing. On a short box the line ends
   halfway down its left side instead of running round its corner. */
[data-oui-state] { position: relative; }
[data-oui-state]::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    border-top: 3px solid var(--oui-state, #9ca3af);
    border-left: 3px solid var(--oui-state, #9ca3af);
    background: radial-gradient(16rem 8rem at 0 0, color-mix(in srgb, var(--oui-state, #9ca3af) 18%, transparent), transparent 75%);
    -webkit-mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%);
    -webkit-mask-composite: source-in;
    mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%);
    mask-composite: intersect;
}
[data-oui-state="ok"], [data-oui-state="run"] { --oui-state: #22c55e; }
[data-oui-state="warn"], [data-oui-state="pause"] { --oui-state: #f59e0b; }
[data-oui-state="error"] { --oui-state: #ef4444; }
[data-oui-state="busy"], [data-oui-state="start"] { --oui-state: #3b82f6; }
[data-oui-state="busy"]::after, [data-oui-state="start"]::after { animation: oui-state-breathe 1.8s ease-in-out infinite; }
[data-oui-state="stop"] { --oui-state: #9ca3af; }
.dark [data-oui-state="stop"] { --oui-state: #52525b; }
[data-oui-state=""]::after { content: none; }
@keyframes oui-state-breathe { 50% { opacity: 0.4; } }
@media (prefers-reduced-motion: reduce) {
    [data-oui-state="busy"]::after, [data-oui-state="start"]::after { animation: none; }
}

/* ---------------------------------------------------------------- buttons
   No button has a border: each is a fill that steps darker on hover. */

/* An icon beside the word, as every button has one; 14 px like Button's. */
.oui-btn svg { width: 0.875rem; height: 0.875rem; flex: none; }

.oui-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    padding: 0.25rem 0.625rem;
    font: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.5;
    border: 0;
    border-radius: 0.5rem;
    cursor: pointer;
    text-decoration: none;
    transition: background-color 150ms, box-shadow 150ms;
    color: var(--oui-text);
    background: rgb(228 228 231 / 0.7);
}
.dark .oui-btn { background: #3f3f46; }
.oui-btn:hover { background: #e4e4e7; text-decoration: none; }
.dark .oui-btn:hover { background: #52525b; }
.oui-btn:focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }
.oui-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.oui-btn-primary,
.dark .oui-btn-primary {
    color: rgb(var(--accent-on));
    background: rgb(var(--accent-600));
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
}
.oui-btn-primary:hover,
.dark .oui-btn-primary:hover { background: rgb(var(--accent-700)); }

.oui-btn-outline { color: rgb(var(--accent-700)); background: rgb(var(--accent-100)); }
.oui-btn-outline:hover { background: rgb(var(--accent-200) / 0.7); }
.dark .oui-btn-outline { color: rgb(var(--accent-400)); background: rgb(var(--accent-900) / 0.3); }
.dark .oui-btn-outline:hover { background: rgb(var(--accent-900) / 0.5); }

.oui-btn-success,
.dark .oui-btn-success { color: #fff; background: #16a34a; }
.oui-btn-success:hover,
.dark .oui-btn-success:hover { background: #15803d; }

.oui-btn-danger,
.dark .oui-btn-danger { color: #fff; background: #dc2626; box-shadow: none; }
.oui-btn-danger:hover,
.dark .oui-btn-danger:hover { background: #b91c1c; }

.oui-btn-warning,
.dark .oui-btn-warning { color: #fff; background: #ca8a04; }
.oui-btn-warning:hover,
.dark .oui-btn-warning:hover { background: #a16207; }

/* No fill until hovered, for a row of quiet actions. */
.oui-btn-ghost { color: var(--oui-text-2); background: transparent; }
.dark .oui-btn-ghost { background: transparent; }
.oui-btn-ghost:hover { background: rgb(228 228 231 / 0.6); }
.dark .oui-btn-ghost:hover { background: rgb(255 255 255 / 0.1); }

/* An icon on its own: square, the word in title and aria-label. */
.oui-btn-icon { padding: 0.375rem; }
.oui-btn-icon svg { width: 1rem; height: 1rem; }

/* ---------------------------------------------------------------- choosers */

/* A row of views, the chosen one lifted out as a white pill. Buttons inside,
   with aria-selected="true" on the chosen one. */
.oui-segmented {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.125rem;
    padding: 0.25rem;
    border-radius: 0.75rem;
    background: rgb(228 228 231 / 0.6);
}
.dark .oui-segmented { background: rgb(39 39 42 / 0.8); }
.oui-segmented > button {
    padding: 0.25rem 0.75rem;
    font: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--oui-text-2);
    background: none;
    border: 0;
    border-radius: 0.5rem;
    cursor: pointer;
}
.oui-segmented > button:hover { color: var(--oui-text); }
.oui-segmented > button[aria-selected="true"] {
    color: var(--oui-text);
    background: #fff;
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
}
.dark .oui-segmented > button[aria-selected="true"] { background: #3f3f46; }

/* The views of one page across the top, as PageTabs draws them: they share
   the width, and where they do not fit in one row they go on in a second,
   every name whole. The open one on white with the accent line along its
   foot. A <button role="tab"> for each, aria-controls naming its panel;
   one-ui-plain.js switches them (and Left/Right from the keyboard).

   <div class="oui-tabs" role="tablist">
       <button type="button" role="tab" aria-selected="true" aria-controls="t-sum"><svg>\u2026</svg>Summary</button>
       <button type="button" role="tab" aria-selected="false" aria-controls="t-files">Files<span class="oui-tab-count">12</span></button>
   </div>
   <div class="oui-tab-panel" role="tabpanel" id="t-sum">\u2026</div>
   <div class="oui-tab-panel" role="tabpanel" id="t-files" hidden>\u2026</div> */
.oui-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 1px;
    overflow: hidden;
    border-radius: 1rem;
    background: rgb(228 228 231 / 0.5);
}
.dark .oui-tabs { background: rgb(24 24 27 / 0.3); }
.oui-tabs > button {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.625rem 0.75rem;
    border: 0;
    font: inherit;
    font-size: 0.875rem;
    font-weight: 600;
    white-space: nowrap;
    color: var(--oui-text-2);
    background: none;
    cursor: pointer;
    transition: background-color 150ms;
}
.oui-tabs > button:hover { background: rgb(255 255 255 / 0.6); }
.dark .oui-tabs > button:hover { background: rgb(255 255 255 / 0.05); }
.oui-tabs > button:focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: -2px; }
.oui-tabs > button > svg { width: 1rem; height: 1rem; flex-shrink: 0; }
.oui-tabs > button[aria-selected="true"] { color: rgb(var(--accent-700)); background: #fff; }
.dark .oui-tabs > button[aria-selected="true"] { color: rgb(var(--accent-300)); background: #27272a; }
.oui-tabs > button[aria-selected="true"]::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: rgb(var(--accent-500));
}
.dark .oui-tabs > button[aria-selected="true"]::after { background: rgb(var(--accent-400)); }
.oui-tab-count { font-size: 0.75rem; font-weight: 400; color: #a1a1aa; font-variant-numeric: tabular-nums; }
.oui-tab-panel { margin-top: 1rem; }
.oui-tab-panel[hidden] { display: none; }

/* An on/off switch: a checkbox with the class. */
.oui-switch {
    appearance: none;
    -webkit-appearance: none;
    position: relative;
    width: 2.75rem;
    height: 1.5rem;
    margin: 0;
    border-radius: 9999px;
    background: #d4d4d8;
    cursor: pointer;
    transition: background-color 200ms;
    vertical-align: middle;
}
.dark .oui-switch { background: #52525b; }
.oui-switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
    transition: transform 200ms;
}
.oui-switch:checked,
.dark .oui-switch:checked { background: rgb(var(--accent-600)); }
.oui-switch:checked::after { transform: translateX(1.25rem); }
.oui-switch:focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }

/* ---------------------------------------------------------------- sliders
   Two, in the switch's colours and with its knob:

     <div class="oui-slider-row">
       <input type="range" class="oui-slider" min="0" max="100" value="40" data-unit=" %">
       <output class="oui-slider-value">40 %</output>
     </div>
       Any value between min and max. The accent runs up to the knob (--p,
       0..1, kept by one-ui-plain.js); the <output> beside it shows the value
       as it moves.

     <select class="oui-steps" name="level">
       <option value="low">Low</option><option value="mid" selected>Medium</option>\u2026
     </select>
       One of a few fixed points, in order, drawn as a long switch: a dot for
       each, its name under it (more than five, or names that do not fit:
       only the chosen one's, beside it). one-ui-plain.js draws it after the
       select, which stays the form's field (hidden, its value and "change"
       as before). The page builder writes the drawing out too
       (.oui-steps-ui after the select), so it shows without the script. */

input.oui-slider {
    -webkit-appearance: none;
    appearance: none;
    flex: 1;
    width: 100%;
    min-width: 6rem;
    height: 1.5rem;
    margin: 0;
    padding: 0;
    background: transparent;
    cursor: pointer;
    vertical-align: middle;
    --p: 0;
}
input.oui-slider:focus { box-shadow: none; }
input.oui-slider:disabled { opacity: 0.5; cursor: default; }
input.oui-slider::-webkit-slider-runnable-track {
    height: 0.375rem;
    border-radius: 9999px;
    background: linear-gradient(to right, rgb(var(--accent-600)) 0 calc(10px + (100% - 20px) * var(--p)), #d4d4d8 0);
}
.dark input.oui-slider::-webkit-slider-runnable-track {
    background: linear-gradient(to right, rgb(var(--accent-600)) 0 calc(10px + (100% - 20px) * var(--p)), #52525b 0);
}
input.oui-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    margin-top: -7px;
    border: 0;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 3px rgb(0 0 0 / 0.25);
}
input.oui-slider::-moz-range-track { height: 0.375rem; border-radius: 9999px; background: #d4d4d8; }
.dark input.oui-slider::-moz-range-track { background: #52525b; }
input.oui-slider::-moz-range-progress { height: 0.375rem; border-radius: 9999px; background: rgb(var(--accent-600)); }
input.oui-slider::-moz-range-thumb { width: 20px; height: 20px; border: 0; border-radius: 9999px; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 0.25); }
input.oui-slider:focus-visible { outline: none; }
input.oui-slider:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 2px var(--oui-surface), 0 0 0 4px rgb(var(--accent-500)); }
input.oui-slider:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 2px var(--oui-surface), 0 0 0 4px rgb(var(--accent-500)); }

.oui-slider-row { display: flex; align-items: center; gap: 0.75rem; }
.oui-slider-value {
    flex: none;
    min-width: 3.5rem;
    text-align: right;
    font-size: 0.875rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--oui-text);
}

select.oui-steps { display: none !important; }
.oui-steps-ui {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    width: 100%;
    max-width: 28rem;
    min-width: 10rem;
    --p: 0;
}
.oui-steps-ui[hidden] { display: none; }
.oui-steps-ui.oui-disabled { opacity: 0.5; }
/* The track on the line of a field beside it (a field is 2rem: the track's
   1.5rem with .25rem above and below). */
.oui-steps-main { position: relative; flex: 1; min-width: 0; padding: 0.25rem 0; }
.oui-steps-all .oui-steps-main { padding-bottom: 1.75rem; }
.oui-steps-track { position: relative; height: 1.5rem; border-radius: 9999px; background: #d4d4d8; }
.dark .oui-steps-track { background: #52525b; }
.oui-steps-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    border-radius: 9999px;
    background: rgb(var(--accent-600));
    width: calc(24px + (100% - 24px) * var(--p));
    transition: width 200ms;
}
.oui-steps-dot {
    position: absolute;
    top: 50%;
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    transform: translate(-50%, -50%);
    background: rgb(113 113 122 / 0.5);
}
.dark .oui-steps-dot { background: rgb(255 255 255 / 0.3); }
.oui-steps-dot.oui-on,
.dark .oui-steps-dot.oui-on { background: rgb(255 255 255 / 0.7); }
.oui-steps-knob {
    position: absolute;
    top: 2px;
    left: calc(2px + (100% - 24px) * var(--p));
    width: 20px;
    height: 20px;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 3px rgb(0 0 0 / 0.25);
    transition: left 200ms;
    pointer-events: none;
}
.oui-steps-ui:has(.oui-steps-input:focus-visible) .oui-steps-knob { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }
.oui-steps-names { position: absolute; left: 0; right: 0; top: 2rem; height: 1.25rem; pointer-events: none; }
.oui-steps-ui:not(.oui-steps-all) .oui-steps-names { visibility: hidden; }
.oui-steps-names span {
    position: absolute;
    top: 0;
    white-space: nowrap;
    transform: translateX(-50%);
    font-size: 0.75rem;
    line-height: 1.25rem;
    color: var(--oui-muted);
}
.oui-steps-names span.oui-first { transform: none; }
.oui-steps-names span.oui-last { transform: translateX(-100%); }
.oui-steps-names span.oui-on { font-weight: 600; color: var(--oui-text); }
.oui-steps-value {
    flex: none;
    min-width: 3.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 2rem;
    color: var(--oui-text);
}
.oui-steps-value:empty { display: none; }
/* Invisible over the track and the names; its 20 px thumb is the knob, so a
   click lands where the knob is drawn. */
input.oui-steps-input {
    -webkit-appearance: none;
    appearance: none;
    position: absolute;
    top: 0;
    left: 2px;
    width: calc(100% - 4px);
    height: 100%;
    margin: 0;
    padding: 0;
    opacity: 0;
    background: transparent;
    cursor: pointer;
}
input.oui-steps-input:disabled { cursor: default; }
input.oui-steps-input::-webkit-slider-runnable-track { height: 100%; background: transparent; border: 0; }
input.oui-steps-input::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 20px; height: 20px; border: 0; }
input.oui-steps-input::-moz-range-track { height: 100%; background: transparent; border: 0; }
input.oui-steps-input::-moz-range-thumb { width: 20px; height: 20px; border: 0; }
@media (prefers-reduced-motion: reduce) { .oui-steps-fill, .oui-steps-knob { transition: none; } }

/* ---------------------------------------------------------------- badges
   Status colours stay fixed whatever the accent: green is running and red is
   failed under every theme. info follows the accent. */

.oui-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.125rem 0.625rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
    color: #27272a;
    background: #f4f4f5;
}
.dark .oui-badge { color: #d4d4d8; background: #3f3f46; }
.oui-badge-success { color: #166534; background: #dcfce7; }
.oui-badge-warning { color: #854d0e; background: #fef9c3; }
.oui-badge-error   { color: #991b1b; background: #fee2e2; }
.oui-badge-info    { color: rgb(var(--accent-800)); background: rgb(var(--accent-100)); }
.dark .oui-badge-success { color: #4ade80; background: rgb(20 83 45 / 0.3); }
.dark .oui-badge-warning { color: #facc15; background: rgb(113 63 18 / 0.3); }
.dark .oui-badge-error   { color: #f87171; background: rgb(127 29 29 / 0.3); }
.dark .oui-badge-info    { color: rgb(var(--accent-400)); background: rgb(var(--accent-900) / 0.3); }

/* The figures of ONE thing as one pill: oui-badge spans inside an
   oui-chips, its segments divided by a thin rule - ( 13 GB free | 14 GB
   usable ). Each segment keeps its own colour. */
.oui-chips {
    display: inline-flex;
    align-items: stretch;
    border-radius: 9999px;
    overflow: hidden;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
}
.oui-chips > .oui-badge { border-radius: 0; padding: 0.125rem 0.5rem; font-weight: 500; }
.oui-chips > .oui-badge + .oui-badge { box-shadow: inset 1px 0 0 rgb(0 0 0 / 0.1); }
.dark .oui-chips > .oui-badge + .oui-badge { box-shadow: inset 1px 0 0 rgb(255 255 255 / 0.1); }

/* A status dot, for a name that carries its state beside it. */
.oui-dot { width: 0.5rem; height: 0.5rem; border-radius: 9999px; background: #a1a1aa; display: inline-block; }
.oui-dot-success { background: #22c55e; }
.oui-dot-warning { background: #f59e0b; }
.oui-dot-error   { background: #ef4444; }

/* ---------------------------------------------------------------- notices */

.oui-notice {
    padding: 0.5rem 0.75rem;
    border-radius: 0.75rem;
    font-size: 0.875rem;
    color: rgb(var(--accent-800));
    background: rgb(var(--accent-50));
}
.dark .oui-notice { color: rgb(var(--accent-300)); background: rgb(var(--accent-900) / 0.2); }
.oui-notice-success { color: #166534; background: #f0fdf4; }
.oui-notice-warning { color: #92400e; background: #fffbeb; }
.oui-notice-error   { color: #991b1b; background: #fef2f2; }
.dark .oui-notice-success { color: #86efac; background: rgb(20 83 45 / 0.2); }
.dark .oui-notice-warning { color: #fcd34d; background: rgb(120 53 15 / 0.2); }
.dark .oui-notice-error   { color: #fca5a5; background: rgb(127 29 29 / 0.2); }

/* A thin progress bar: the outer track, the inner fill with a width. */
.oui-progress {
    height: 0.375rem;
    border-radius: 9999px;
    background: #e4e4e7;
    overflow: hidden;
}
.dark .oui-progress { background: #3f3f46; }
.oui-progress > span {
    display: block;
    height: 100%;
    border-radius: 9999px;
    background: rgb(var(--accent-500));
}

/* A share of a fixed whole as a dial, as Ring draws it: green below 70,
   amber to 90, red above (oui-ring-warn, oui-ring-error), or the accent
   (oui-ring-accent) where a high figure is no warning. --p is the percent;
   with no figure, leave --p out and write a dash.

   <div class="oui-ring" style="--p: 64">
       <span class="oui-ring-dial">64%</span>
       <span class="oui-ring-label">CPU</span>
   </div> */
.oui-ring {
    --oui-ring: #22c55e;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
    vertical-align: top;
}
.oui-ring-warn { --oui-ring: #f59e0b; }
.oui-ring-error { --oui-ring: #ef4444; }
.oui-ring-accent { --oui-ring: rgb(var(--accent-500)); }
.oui-ring-dial {
    position: relative;
    width: 3.5rem;
    height: 3.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--oui-text-2);
}
.oui-ring-dial::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 9999px;
    background: conic-gradient(var(--oui-ring) calc(min(var(--p, 0), 100) * 1%), rgb(0 0 0 / 0.1) 0);
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4.5px));
    mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4.5px));
}
.dark .oui-ring-dial::before { background: conic-gradient(var(--oui-ring) calc(min(var(--p, 0), 100) * 1%), rgb(255 255 255 / 0.1) 0); }
.oui-ring-label { margin-top: 0.25rem; max-width: 100%; font-size: 11px; color: var(--oui-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oui-ring-sub { max-width: 100%; font-size: 11px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: var(--oui-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* ---------------------------------------------------------------- tables */

.oui-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.875rem;
}
.oui-table th {
    text-align: left;
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--oui-muted);
    border-bottom: 1px solid var(--oui-border);
}
.oui-table td {
    padding: 0.625rem 0.75rem;
    color: var(--oui-text-2);
    border-bottom: 1px solid var(--oui-border);
}
.oui-table tr:last-child td { border-bottom: 0; }
.oui-table tbody tr:hover td { background: var(--oui-surface-2); }
/* A column of figures, right-aligned so the digits line up. */
.oui-table .oui-num { text-align: right; font-variant-numeric: tabular-nums; }
/* Around a table, so a wide one scrolls sideways on a phone rather than
   widening the page. */
.oui-table-wrap { overflow-x: auto; }
.oui-table-wrap .oui-table { white-space: nowrap; }

/* ---------------------------------------------------------------- toasts
   OneUI.toast('Saved.') shows a short confirmation at the bottom middle for
   three seconds; a click dismisses it. On the clearer glass of a menu. */

.oui-toasts {
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(1.5rem + env(safe-area-inset-bottom));
    z-index: 60;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 0 1rem;
    pointer-events: none;
}
.oui-toast {
    pointer-events: auto;
    max-width: min(36rem, 100%);
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.625rem 1rem;
    border: 0;
    border-radius: 0.75rem;
    font: inherit;
    font-size: 0.875rem;
    text-align: left;
    color: var(--oui-text);
    background: var(--oui-surface);
    box-shadow: var(--oui-panel-edge, none), 0 10px 25px rgb(0 0 0 / 0.15);
    -webkit-backdrop-filter: var(--oui-blur);
    backdrop-filter: var(--oui-blur);
    cursor: pointer;
    animation: oui-rise-in 160ms ease-out;
}
.oui-toast::before {
    content: "";
    flex-shrink: 0;
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 9999px;
    background: rgb(34 197 94 / 0.15) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='%2316a34a' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 0.8rem no-repeat;
}
/* A neutral note: an accent dot in place of the tick. */
.oui-toast-info::before {
    background: radial-gradient(circle, rgb(var(--accent-500)) 0 3px, rgb(var(--accent-500) / 0.15) 3.5px);
}
.glass .oui-toast { background: rgb(255 255 255 / 0.3); }
.dark.glass .oui-toast { background: rgb(39 39 42 / 0.3); }
@keyframes oui-rise-in {
    from { opacity: 0; transform: translateY(0.5rem); }
    to { opacity: 1; transform: none; }
}

/* ---------------------------------------------------------------- dialogs
   A question to say yes to, as Modal asks it: one readable surface (near
   white in light mode, also under glass), the title, the words and the
   buttons on the right. OneUI.confirm('Delete this?') opens one and answers
   true or false; a <dialog class="oui-dialog"> of your own works the same:
   <dialog class="oui-dialog"><h2>\u2026</h2><p>\u2026</p>
   <div class="oui-dialog-actions"><button class="oui-btn">Cancel</button>\u2026</div></dialog> */

.oui-dialog {
    width: min(28rem, calc(100vw - 1rem));
    max-height: calc(100dvh - 1rem);
    padding: 0;
    border: 0;
    border-radius: 1rem;
    color: var(--oui-text);
    background: #fff;
    box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
    animation: oui-rise-in 140ms ease-out;
}
.dark .oui-dialog { background: #27272a; }
.glass .oui-dialog { background: rgb(255 255 255 / 0.94); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
.dark.glass .oui-dialog { background: rgb(39 39 42 / 0.85); }
.oui-dialog::backdrop { background: rgb(0 0 0 / 0.4); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
.oui-dialog > h2 { margin: 0; padding: 0.875rem 1.25rem 0; font-size: 1rem; font-weight: 600; }
.oui-dialog > p { margin: 0; padding: 0.5rem 1.25rem 1.25rem; font-size: 0.875rem; color: var(--oui-text-2); }
.oui-dialog-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    background: rgb(0 0 0 / 0.04);
}
.dark .oui-dialog-actions { background: rgb(255 255 255 / 0.04); }

/* ---------------------------------------------------------------- menus
   A drop-down from a <details>, so it opens with no script:
   <details class="oui-menu"><summary class="oui-btn">\u2026</summary>
   <div class="oui-menu-panel">\u2026</div></details>. A menu floats over the
   page, so under glass it is clearer than the cards. */

.oui-menu { position: relative; }
.oui-menu > summary { list-style: none; }
.oui-menu > summary::-webkit-details-marker { display: none; }
.oui-menu-panel {
    position: absolute;
    top: calc(100% + 0.5rem);
    right: 0;
    z-index: 50;
    min-width: 15rem;
    padding: 0.75rem;
    border-radius: 1rem;
    color: var(--oui-text);
    background: var(--oui-surface);
    box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.15), 0 8px 10px -6px rgb(0 0 0 / 0.1);
    animation: oui-rise-in 120ms ease-out;
}
.oui-menu-panel > * + * { margin-top: 0.75rem; }
.glass .oui-menu-panel {
    background: rgb(255 255 255 / 0.3);
    -webkit-backdrop-filter: blur(12px) saturate(1.8);
    backdrop-filter: blur(12px) saturate(1.8);
}
.dark.glass .oui-menu-panel { background: rgb(39 39 42 / 0.3); }

/* A colour to pick, as the appearance menu's dots. aria-pressed="true" on
   the one picked. */
.oui-swatch {
    width: 1.75rem;
    height: 1.75rem;
    padding: 0;
    border: 0;
    border-radius: 9999px;
    cursor: pointer;
}
.oui-swatch[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--oui-surface), 0 0 0 4px currentColor; }
.oui-swatch:focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }

/* Two choices side by side, as the appearance menu's Light | Dark and
   Solid | Glass: <div class="oui-modes"><button class="oui-mode"
   aria-pressed="true"><svg>\u2026</svg>Light</button>\u2026</div>. */
.oui-look { display: grid; gap: 0.375rem; }
.oui-look .oui-label { margin: 0.125rem 0 0; font-size: 0.75rem; font-weight: 600; color: var(--oui-muted); }
.oui-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 0.25rem; }
.oui-mode {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    padding: 0.375rem 0.5rem;
    border: 0;
    border-radius: 0.5rem;
    font: inherit;
    font-size: 0.8125rem;
    color: var(--oui-text);
    background: rgb(0 0 0 / 0.05);
    cursor: pointer;
    transition: background-color 150ms;
}
.oui-mode:hover { background: rgb(0 0 0 / 0.1); }
.dark .oui-mode { background: rgb(255 255 255 / 0.1); }
.dark .oui-mode:hover { background: rgb(255 255 255 / 0.15); }
.oui-mode[aria-pressed="true"],
.dark .oui-mode[aria-pressed="true"] { color: rgb(var(--accent-700)); background: rgb(var(--accent-100)); }
.dark .oui-mode[aria-pressed="true"] { color: rgb(var(--accent-300)); background: rgb(var(--accent-900) / 0.5); }
.oui-mode svg { width: 1rem; height: 1rem; }

/* ---------------------------------------------------------------- user menu
   The account top right, as AccountMenu draws it: the initials on an accent
   disc and the name; opened, a card of who is signed in, then entries, those
   in red (Sign out) last.

   <details class="oui-menu oui-user">
       <summary><span class="oui-avatar">AM</span><span class="oui-user-name">Alex Morgan</span><svg>\u2026</svg></summary>
       <div class="oui-menu-panel" role="menu">
           <div class="oui-user-card"><span class="oui-avatar oui-avatar-lg">AM</span>
               <div><b>Alex Morgan</b><small><span class="oui-tag">Admin</span><span>\u2026</span></small></div></div>
           <button class="oui-menu-item"><svg>\u2026</svg><span>My profile</span></button>
           <hr class="oui-menu-rule">
           <button class="oui-menu-item oui-menu-item-danger"><svg>\u2026</svg><span>Sign out</span></button>
       </div>
   </details> */

.oui-user > summary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0.5rem 0.25rem 0.25rem;
    border-radius: 0.75rem;
    cursor: pointer;
    transition: background-color 150ms;
}
.oui-user > summary:hover { background: rgb(255 255 255 / 0.7); }
.dark .oui-user > summary:hover { background: rgb(255 255 255 / 0.1); }
.oui-user > summary > svg { width: 0.875rem; height: 0.875rem; flex-shrink: 0; color: var(--oui-muted); }
.oui-user-name {
    max-width: 8rem;
    font-size: 0.875rem;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.oui-avatar {
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 700;
    color: rgb(var(--accent-on));
    background: linear-gradient(to bottom right, rgb(var(--accent-400)), rgb(var(--accent-600)));
}
.oui-avatar-lg { width: 2.5rem; height: 2.5rem; font-size: 0.875rem; box-shadow: 0 1px 2px rgb(0 0 0 / 0.08); }

/* A number waiting for someone (open reports, say) as a red pill: at the end
   of a menu entry, or on the user's disc (inside the oui-avatar), so it shows
   before the menu is opened. */
.oui-count {
    flex-shrink: 0;
    min-width: 1.25rem;
    height: 1.25rem;
    padding: 0 0.375rem;
    box-sizing: border-box;
    border-radius: 9999px;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.25rem;
    text-align: center;
    color: #fff;
    background: #ef4444;
}
.oui-count[hidden] { display: none; }
.oui-avatar { position: relative; }
.oui-avatar > .oui-count {
    position: absolute;
    top: -0.25rem;
    right: -0.375rem;
    min-width: 1rem;
    height: 1rem;
    padding: 0 0.25rem;
    font-size: 10px;
    line-height: 1rem;
    box-shadow: 0 0 0 2px #fff;
}
.dark .oui-avatar > .oui-count { box-shadow: 0 0 0 2px #18181b; }

.oui-user .oui-menu-panel { width: 16rem; max-width: calc(100vw - 2rem); padding: 0.375rem; }
.oui-user .oui-menu-panel > * + * { margin-top: 0; }
.oui-user-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.375rem;
    padding: 0.625rem;
    border-radius: 0.5rem;
    background: linear-gradient(to bottom right, rgb(var(--accent-500) / 0.15), transparent);
}
.oui-user-card > div { min-width: 0; }
.oui-user-card b { display: block; font-size: 0.875rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.oui-user-card small { display: flex; align-items: center; gap: 0.375rem; min-width: 0; font-size: 0.75rem; color: var(--oui-muted); }
.oui-user-card small > span:last-child { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.oui-user-card [hidden] { display: none; }
.oui-tag {
    flex-shrink: 0;
    padding: 0 0.375rem;
    border-radius: 0.25rem;
    font-size: 0.625rem;
    font-weight: 600;
    letter-spacing: 0.025em;
    text-transform: uppercase;
    color: #b45309;
    background: rgb(245 158 11 / 0.15);
}
.dark .oui-tag { color: #fcd34d; }
.oui-user .oui-look { padding: 0 0.625rem 0.25rem; }

/* One entry of a menu: an icon and its words, a button or a link. */
.oui-menu-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.375rem 0.625rem;
    border: 0;
    border-radius: 0.5rem;
    font: inherit;
    font-size: 0.875rem;
    text-align: left;
    text-decoration: none;
    color: var(--oui-text-2);
    background: none;
    cursor: pointer;
    transition: background-color 150ms;
}
.oui-menu-item:hover { background: rgb(0 0 0 / 0.05); }
.dark .oui-menu-item:hover { background: rgb(255 255 255 / 0.1); }
.oui-menu-item > svg { width: 1rem; height: 1rem; flex-shrink: 0; color: var(--oui-muted); }
.oui-menu-item > span { flex: 1; }
.oui-menu-item > .oui-count { flex: 0 0 auto; }
.oui-menu-item:disabled { opacity: 0.5; cursor: progress; }
.oui-menu-back { font-weight: 600; color: var(--oui-text); }
.oui-menu-item-danger,
.oui-menu-item-danger > svg { color: #dc2626; }
.oui-menu-item-danger:hover { background: #fef2f2; }
.dark .oui-menu-item-danger,
.dark .oui-menu-item-danger > svg { color: #f87171; }
.dark .oui-menu-item-danger:hover { background: rgb(127 29 29 / 0.3); }
.oui-menu-rule { margin: 0.375rem 0; border: 0; border-top: 1px solid rgb(0 0 0 / 0.05); }
.dark .oui-menu-rule { border-top-color: rgb(255 255 255 / 0.1); }

/* ---------------------------------------------------------------- app
   A whole app on one page, laid out as AppShell lays it out: the title bar
   across the top, the page list down the left and the page beside it, which
   scrolls in its own column. On a phone the page list is a row of pills
   under the title bar and the whole page scrolls as one.

   <body class="oui-app">
       <header class="oui-titlebar">
           <div class="oui-brand"><span class="oui-logo">A</span><div><h2>App</h2><p>\u2026</p></div></div>
           \u2026buttons, an oui-menu\u2026
       </header>
       <aside class="oui-sidebar">
           <nav class="oui-nav"><a href="#home" aria-current="page"><svg>\u2026</svg>Home</a>\u2026</nav>
           <p class="oui-credits">\u2026</p>
       </aside>
       <main class="oui-main">\u2026the page\u2026<p class="oui-credits oui-main-credits">\u2026</p></main>
   </body>

   With no page list, oui-app-single: the page takes the width and the credit
   moves to its foot. */

.oui-app {
    padding: 0;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    display: grid;
    grid-template-columns: 16rem minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas: "bar bar" "nav main";
}
.oui-app.oui-app-single {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "bar" "main";
}

.oui-titlebar {
    grid-area: bar;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.625rem 1.5rem;
    padding-top: max(0.625rem, env(safe-area-inset-top));
}
.oui-brand { display: flex; align-items: center; gap: 1rem; min-width: 0; }
.oui-brand h2 { margin: 0; font-size: 1rem; font-weight: 600; }
.oui-brand p { margin: 0; font-size: 0.875rem; color: var(--oui-muted); }
.oui-brand h2,
.oui-brand p { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.oui-logo {
    flex-shrink: 0;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    color: rgb(var(--accent-on));
    background: linear-gradient(to bottom right, rgb(var(--accent-400)), rgb(var(--accent-600)));
}

.oui-sidebar {
    grid-area: nav;
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 1rem 0.75rem;
}
.oui-nav { flex: 1; display: flex; flex-direction: column; gap: 0.125rem; }
.oui-nav-section {
    padding: 0.75rem 0.75rem 0.375rem;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #a1a1aa;
}
.dark .oui-nav-section { color: #71717a; }
/* Everything but the current page is transparent until hovered, so the
   page list reads as part of the ground; the current one is a card-coloured
   pill with the accent bar down its left edge, its label in the colour every
   row has. */
.oui-nav a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.625rem 0.75rem;
    border-radius: 0.75rem;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.25;
    color: #3f3f46;
    text-decoration: none;
    transition: background-color 150ms;
}
.dark .oui-nav a { color: #e4e4e7; }
.oui-nav a svg { flex: none; width: 1.25rem; height: 1.25rem; color: #71717a; }
.dark .oui-nav a svg { color: #a1a1aa; }
.oui-nav a:hover { background: rgb(255 255 255 / 0.6); text-decoration: none; }
.dark .oui-nav a:hover { background: rgb(255 255 255 / 0.05); }
.oui-nav a[aria-current="page"] {
    font-weight: 600;
    background: var(--oui-surface);
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.05), inset 4px 0 0 rgb(var(--accent-500) / 0.65);
    -webkit-backdrop-filter: var(--oui-blur);
    backdrop-filter: var(--oui-blur);
}
.dark .oui-nav a[aria-current="page"] {
    box-shadow: inset 4px 0 0 rgb(var(--accent-400) / 0.65);
}
.oui-nav a[aria-current="page"] svg { color: rgb(var(--accent-600)); }
.dark .oui-nav a[aria-current="page"] svg { color: rgb(var(--accent-400)); }
/* <nav class="oui-nav oui-nav-corner">: the current page marked by the
   status corner's shape in the accent instead of the bar. */
.oui-nav-corner a { position: relative; }
.oui-nav-corner a[aria-current="page"] { box-shadow: 0 1px 2px rgb(0 0 0 / 0.05); }
.dark .oui-nav-corner a[aria-current="page"] { box-shadow: none; }
.oui-nav-corner a[aria-current="page"]::after {
    --oui-mark: rgb(var(--accent-500));
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    border-top: 3px solid var(--oui-mark);
    border-left: 3px solid var(--oui-mark);
    background: radial-gradient(10rem 5rem at 0 0, color-mix(in srgb, var(--oui-mark) 22%, transparent), transparent 75%);
    -webkit-mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%);
    -webkit-mask-composite: source-in;
    mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%);
    mask-composite: intersect;
}
.dark .oui-nav-corner a[aria-current="page"]::after { --oui-mark: rgb(var(--accent-400)); }
/* <nav class="oui-nav oui-nav-raised">: the navigation mark of the columns
   layout and the loaders (owner, 2026-12-21): the current page a step deeper
   than the ground, with a bar in the accent down its whole left edge; no
   card fill, no shadow. */
.oui-nav-raised a[aria-current="page"] {
    background: rgb(0 0 0 / 0.06);
    box-shadow: inset 4px 0 0 0 rgb(var(--accent-500) / 0.65);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
}
.dark .oui-nav-raised a[aria-current="page"] {
    background: rgb(255 255 255 / 0.1);
    box-shadow: inset 4px 0 0 0 rgb(var(--accent-400) / 0.65);
}
/* <nav class="oui-nav oui-nav-tile">: the navigation mark of the columns
   layout, the loaders and Ignis (owner, 2026-12-22, "filled tile"): the
   current page a step deeper than the ground, its icon on a tile filled in
   the accent, the glyph in the accent's contrast colour; no card fill, no
   bar, no edge (edges belong to the status corner). The tile reaches out
   around the icon without moving it. The page builder's default. */
.oui-nav-tile a[aria-current="page"] {
    background: rgb(0 0 0 / 0.06);
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
}
.dark .oui-nav-tile a[aria-current="page"] { background: rgb(255 255 255 / 0.1); box-shadow: none; }
.oui-nav-tile a[aria-current="page"] svg {
    box-sizing: content-box;
    padding: 0.3rem;
    margin: -0.3rem;
    border-radius: 0.45rem;
    background: rgb(var(--accent-500));
    color: rgb(var(--accent-on));
}
.dark .oui-nav-tile a[aria-current="page"] svg { background: rgb(var(--accent-400)); color: rgb(var(--accent-on)); }
.oui-sidebar > .oui-credits { margin: 0; padding: 0.75rem 0.75rem 0; text-align: center; }

.oui-main {
    grid-area: main;
    min-width: 0;
    overflow-y: auto;
    padding: 1.5rem;
    padding-left: 0.75rem;
}
.oui-app-single .oui-main { padding-left: 1.5rem; }
.oui-main-credits { display: none; margin: 1.5rem 0 0; text-align: center; }
.oui-app-single .oui-main-credits { display: block; }

@media (max-width: 767px) {
    .oui-app { display: block; height: auto; overflow: visible; }
    .oui-titlebar { padding-left: 1rem; padding-right: 1rem; }
    .oui-user-name,
    .oui-user > summary > svg { display: none; }
    .oui-user > summary { padding-right: 0.25rem; }
    .oui-sidebar { padding: 0 1rem 0.5rem; overflow-x: auto; }
    .oui-nav { flex-direction: row; gap: 0.25rem; }
    .oui-nav-section,
    .oui-sidebar > .oui-credits { display: none; }
    .oui-nav a { white-space: nowrap; padding: 0.375rem 0.75rem; font-size: 0.875rem; gap: 0.5rem; }
    .oui-nav a svg { width: 1rem; height: 1rem; }
    .oui-nav a[aria-current="page"],
    .dark .oui-nav a[aria-current="page"] { box-shadow: 0 1px 2px rgb(0 0 0 / 0.05); }
    .oui-nav-tile a[aria-current="page"],
    .dark .oui-nav-tile a[aria-current="page"] { box-shadow: none; }
    .oui-main,
    .oui-app-single .oui-main { padding: 0.5rem 1rem calc(1.5rem + env(safe-area-inset-bottom)); overflow: visible; }
    .oui-main-credits { display: block; }
}

/* ---------------------------------------------------------------- text */

.oui-muted { color: var(--oui-muted); }
.oui-small { font-size: 0.75rem; }
.oui-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.oui-credits { font-size: 0.75rem; color: var(--oui-muted); }
`;var Op=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
(() => {
  // src/i18n/tk.js
  var tk = (text) => text;

  // src/theme.js
  var DEFAULT_ACCENT = "blue";
  var DARK_ON = "26 26 26";
  var ACCENT_PRESETS = [
    {
      id: "red",
      label: tk("Red"),
      shades: {
        50: "254 242 242",
        100: "254 226 226",
        200: "254 202 202",
        300: "252 165 165",
        400: "248 113 113",
        500: "232 68 68",
        600: "209 43 43",
        700: "176 32 32",
        800: "146 28 28",
        900: "122 28 28",
        950: "69 10 10"
      }
    },
    {
      id: "blue",
      label: tk("Blue"),
      shades: {
        50: "239 246 255",
        100: "219 234 254",
        200: "191 219 254",
        300: "147 197 253",
        400: "96 165 250",
        500: "59 130 246",
        600: "37 99 235",
        700: "29 78 216",
        800: "30 64 175",
        900: "30 58 138",
        950: "23 37 84"
      }
    },
    {
      id: "amber",
      label: tk("Amber"),
      on: DARK_ON,
      swatch: 500,
      shades: {
        50: "255 251 235",
        100: "254 243 199",
        200: "253 230 138",
        300: "253 224 138",
        400: "252 211 77",
        500: "251 191 36",
        600: "245 158 11",
        700: "217 119 6",
        800: "120 53 15",
        900: "69 26 3",
        950: "50 19 2"
      }
    },
    {
      id: "graphite",
      label: tk("Graphite"),
      shades: {
        50: "248 250 252",
        100: "241 245 249",
        200: "226 232 240",
        300: "203 213 225",
        400: "148 163 184",
        500: "100 116 139",
        600: "71 85 105",
        700: "51 65 85",
        800: "30 41 59",
        900: "15 23 42",
        950: "2 6 23"
      }
    },
    // Soft at 400-600, where buttons and the dot are, and dark from 700 down,
    // so the light theme's 700 labels still read on white (5:1).
    {
      id: "green",
      label: tk("Pastel Green"),
      on: DARK_ON,
      shades: {
        50: "240 253 244",
        100: "220 252 231",
        200: "193 241 211",
        300: "160 228 186",
        400: "134 214 164",
        500: "110 199 145",
        600: "88 180 125",
        700: "46 125 80",
        800: "32 96 61",
        900: "22 70 45",
        950: "12 40 26"
      }
    }
  ];
  var RETIRED = {
    orange: "amber",
    slate: "graphite",
    rose: "red",
    fuchsia: "red",
    emerald: "green",
    lime: "green",
    cyan: "blue",
    violet: "blue"
  };
  var findPreset = (id) => ACCENT_PRESETS.find((p) => p.id === id);
  function applyAccent(id, fallback = DEFAULT_ACCENT, root = typeof document === "undefined" ? null : document.documentElement) {
    if (!root) return;
    const preset = findPreset(id) || findPreset(fallback) || findPreset(DEFAULT_ACCENT);
    Object.keys(preset.shades).forEach((shade) => {
      root.style.setProperty(\`--accent-\${shade}\`, preset.shades[shade]);
    });
    root.style.setProperty("--accent-on", preset.on || "255 255 255");
    root.style.setProperty("--accent-safe", preset.safe || "22 163 74");
    const on = \`rgb(\${(preset.on || "255 255 255").split(" ").join(",")})\`;
    const svg = (body) => \`url("data:image/svg+xml,\${encodeURIComponent(
      \`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>\${body}</svg>\`
    )}")\`;
    root.style.setProperty("--accent-check", svg(
      \`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='\${on}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>\`
    ));
    root.style.setProperty("--accent-dot", svg(\`<circle cx='8' cy='8' r='3' fill='\${on}'/>\`));
  }
  function applyDark(on) {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", !!on);
  }
  function applyGlass(on) {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("glass", !!on);
  }
  var MENU_STYLES = [
    { id: "one", label: tk("One UI") },
    { id: "corner", label: tk("Corner") },
    { id: "simple", label: tk("Simple") }
  ];
  function readStoredAccent(key = "accentColor", fallback = DEFAULT_ACCENT) {
    try {
      let saved = localStorage.getItem(key);
      if (saved && RETIRED[saved]) saved = RETIRED[saved];
      if (saved && findPreset(saved)) return saved;
    } catch (e) {
    }
    return fallback;
  }
  function readStoredDark(key = "darkMode") {
    try {
      const saved = localStorage.getItem(key);
      if (saved === "true" || saved === "false") return saved === "true";
    } catch (e) {
    }
    return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function readStoredGlass(key = "surfaceGlass") {
    try {
      return localStorage.getItem(key) === "true";
    } catch (e) {
      return false;
    }
  }
  function storeValue(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (e) {
    }
  }

  // src/toast.js
  var TOAST_MS = 3e3;
  var stay = TOAST_MS;
  var most = 3;
  var seq = 0;
  var list = [];
  var subs = /* @__PURE__ */ new Set();
  var emit = () => subs.forEach((fn) => fn(list));
  var dismissToast = (id) => {
    const before = list.length;
    list = list.filter((x) => x.id !== id);
    if (list.length !== before) emit();
  };
  var toast = (message, kind = "success") => {
    if (message == null || message === "" || message === false) return;
    seq += 1;
    const id = seq;
    list = list.filter((x) => x.message !== message);
    list = [...list, { id, message, kind }].slice(-most);
    emit();
    setTimeout(() => dismissToast(id), stay);
  };
  var subscribeToasts = (fn) => {
    subs.add(fn);
    fn(list);
    return () => subs.delete(fn);
  };

  // plain/sliders.js
  var clamp = (x) => Math.min(1, Math.max(0, x));
  var hook = (el, proto, props, after) => {
    props.forEach((k) => {
      const d = Object.getOwnPropertyDescriptor(proto, k);
      if (!d || !d.set) return;
      Object.defineProperty(el, k, {
        configurable: true,
        get() {
          return d.get.call(this);
        },
        set(v) {
          d.set.call(this, v);
          after();
        }
      });
    });
  };
  var drawRange = (inp) => {
    const min = inp.min === "" ? 0 : Number(inp.min);
    const max = inp.max === "" ? 100 : Number(inp.max);
    inp.style.setProperty("--p", String(max > min ? clamp((Number(inp.value) - min) / (max - min)) : 0));
    const row = inp.closest(".oui-slider-row");
    const out = row && row.querySelector(".oui-slider-value");
    if (out) out.textContent = inp.value + (inp.dataset.unit || "");
    inp.setAttribute("aria-valuetext", inp.value + (inp.dataset.unit || ""));
  };
  var wireRange = (inp) => {
    drawRange(inp);
    inp.addEventListener("input", () => drawRange(inp));
    inp.addEventListener("change", () => drawRange(inp));
    hook(inp, HTMLInputElement.prototype, ["value", "valueAsNumber"], () => drawRange(inp));
    new MutationObserver(() => drawRange(inp)).observe(inp, { attributes: true, attributeFilter: ["min", "max", "value"] });
  };
  var stepAt = (i, n) => n > 1 ? \`calc(12px + (100% - 24px) * \${i / (n - 1)})\` : "12px";
  var make = (tag, cls) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  };
  var wireSteps = (sel) => {
    let box = sel.nextElementSibling;
    if (!box || !box.classList.contains("oui-steps-ui")) {
      box = make("div", "oui-steps-ui");
      const main = make("div", "oui-steps-main");
      const track2 = make("div", "oui-steps-track");
      track2.append(make("span", "oui-steps-fill"), make("span", "oui-steps-knob"));
      const inp2 = make("input", "oui-steps-input");
      inp2.type = "range";
      inp2.min = "0";
      inp2.step = "1";
      main.append(track2, make("div", "oui-steps-names"), inp2);
      box.append(main, make("span", "oui-steps-value"));
      sel.after(box);
    }
    const track = box.querySelector(".oui-steps-track");
    const knob = box.querySelector(".oui-steps-knob");
    const names = box.querySelector(".oui-steps-names");
    const valueText = box.querySelector(".oui-steps-value");
    const inp = box.querySelector(".oui-steps-input");
    const label = () => sel.getAttribute("aria-label") || (sel.id && document.querySelector(\`label[for="\${CSS.escape(sel.id)}"]\`) || {}).textContent || "";
    let shape = "";
    const draw = () => {
      const opts2 = [...sel.options];
      const n = opts2.length;
      const idx = Math.max(0, sel.selectedIndex);
      const want = (sel.dataset.names || (n <= 5 ? "all" : "value")) === "all";
      const key = \`\${n}|\${want}|\${opts2.map((o) => o.textContent).join("\\n")}\`;
      if (key !== shape) {
        shape = key;
        track.querySelectorAll(".oui-steps-dot").forEach((d) => d.remove());
        opts2.forEach((o, i) => {
          const d = make("span", "oui-steps-dot");
          d.style.left = stepAt(i, n);
          track.insertBefore(d, knob);
        });
        names.replaceChildren();
        if (want) {
          opts2.forEach((o, i) => {
            const s = make("span", i === 0 ? "oui-first" : i === n - 1 ? "oui-last" : "");
            s.textContent = o.textContent.trim();
            s.style.left = i === 0 ? "0" : i === n - 1 ? "100%" : stepAt(i, n);
            names.appendChild(s);
          });
        }
        inp.max = String(Math.max(0, n - 1));
      }
      const r = [...names.children].map((c) => c.getBoundingClientRect());
      let crowded = false;
      if (r.some((x) => x.width > 0)) {
        for (let i = 0; i + 1 < r.length; i++) if (r[i].right + 8 > r[i + 1].left) crowded = true;
      }
      const all = want && !crowded;
      box.classList.toggle("oui-steps-all", all);
      box.style.setProperty("--p", String(n > 1 ? idx / (n - 1) : 0));
      track.querySelectorAll(".oui-steps-dot").forEach((d, i) => d.classList.toggle("oui-on", i <= idx));
      names.querySelectorAll("span").forEach((s, i) => s.classList.toggle("oui-on", i === idx));
      const text = opts2[idx] ? opts2[idx].textContent.trim() : "";
      valueText.textContent = all ? "" : text;
      if (inp.value !== String(idx)) inp.value = String(idx);
      inp.setAttribute("aria-valuetext", text);
      const nm = label().trim();
      if (nm) inp.setAttribute("aria-label", nm);
      inp.disabled = sel.disabled;
      box.classList.toggle("oui-disabled", sel.disabled);
      box.hidden = sel.hidden;
    };
    inp.addEventListener("input", () => {
      const i = Number(inp.value);
      if (i === sel.selectedIndex) return;
      sel.selectedIndex = i;
      sel.dispatchEvent(new Event("input", { bubbles: true }));
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    });
    sel.addEventListener("change", draw);
    hook(sel, HTMLSelectElement.prototype, ["value", "selectedIndex"], draw);
    new MutationObserver(draw).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["disabled", "hidden", "selected", "aria-label"] });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => draw()).observe(names);
    draw();
  };
  function watchSliders(root = document) {
    const seen = /* @__PURE__ */ new WeakSet();
    const scan = (n) => {
      if (!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11) return;
      const list2 = [];
      if (n.matches && n.matches("input.oui-slider, select.oui-steps")) list2.push(n);
      if (n.querySelectorAll) n.querySelectorAll("input.oui-slider, select.oui-steps").forEach((e) => list2.push(e));
      list2.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.tagName === "SELECT") wireSteps(el);
        else wireRange(el);
      });
    };
    scan(root);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(scan)));
    mo.observe(root.documentElement || root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }

  // plain/tabs.js
  var tabsOf = (row) => Array.from(row.querySelectorAll(':scope > [role="tab"]'));
  function showTab(tab) {
    const row = tab.closest(".oui-tabs");
    if (!row) return;
    for (const t of tabsOf(row)) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = t.getAttribute("aria-controls") && document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    }
    row.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: tab.value || tab.id || tab.getAttribute("aria-controls") }));
  }
  function watchTabs(doc = document) {
    doc.addEventListener("click", (e) => {
      const tab = e.target.closest && e.target.closest('.oui-tabs > [role="tab"]');
      if (tab && !tab.disabled) showTab(tab);
    });
    doc.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tab = e.target.closest && e.target.closest('.oui-tabs > [role="tab"]');
      if (!tab) return;
      const list2 = tabsOf(tab.parentNode).filter((t) => !t.disabled);
      const next = list2[(list2.indexOf(tab) + (e.key === "ArrowRight" ? 1 : list2.length - 1)) % list2.length];
      if (next) {
        e.preventDefault();
        showTab(next);
        next.focus();
      }
    });
  }

  // plain/dialog.js
  var make2 = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  function confirmDialog(question, { text = "", ok = "OK", cancel = "Cancel", danger = false } = {}) {
    if (typeof HTMLDialogElement !== "function" || !document.body) {
      return Promise.resolve(window.confirm(text ? \`\${question}

\${text}\` : question));
    }
    return new Promise((resolve) => {
      const d = make2("dialog", "oui-dialog");
      d.setAttribute("aria-label", question);
      d.append(make2("h2", "", question));
      if (text) d.append(make2("p", "", text));
      else d.querySelector("h2").style.paddingBottom = "1.25rem";
      const row = make2("div", "oui-dialog-actions");
      const no = make2("button", "oui-btn", cancel);
      const yes = make2("button", danger ? "oui-btn oui-btn-danger" : "oui-btn oui-btn-primary", ok);
      no.type = "button";
      yes.type = "button";
      row.append(no, yes);
      d.append(row);
      let answer = false;
      no.addEventListener("click", () => d.close());
      yes.addEventListener("click", () => {
        answer = true;
        d.close();
      });
      d.addEventListener("click", (e) => {
        if (e.target !== d) return;
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
      d.addEventListener("close", () => {
        d.remove();
        resolve(answer);
      });
      document.body.append(d);
      d.showModal();
      yes.focus();
    });
  }

  // plain/entry.js
  var opts = document.currentScript && document.currentScript.dataset || {};
  var ACCENT_KEY = opts.accentKey || "accentColor";
  var DARK_KEY = opts.darkKey || "darkMode";
  var GLASS_KEY = opts.glassKey || "surfaceGlass";
  var DEFAULT = opts.defaultAccent || "blue";
  var OWN = ACCENT_PRESETS.some((p) => p.id === opts.accent) ? opts.accent : null;
  var picked = {};
  var dark = () => "dark" in picked ? picked.dark : readStoredDark(DARK_KEY);
  var accent = () => "accent" in picked ? picked.accent : OWN || readStoredAccent(ACCENT_KEY, DEFAULT);
  var glass = () => "glass" in picked ? picked.glass : readStoredGlass(GLASS_KEY);
  function applyAll() {
    applyDark(dark());
    applyAccent(accent(), DEFAULT);
    applyGlass(glass());
  }
  applyAll();
  window.addEventListener("storage", (e) => {
    if (e.key === null || e.key === DARK_KEY || e.key === ACCENT_KEY || e.key === GLASS_KEY) {
      picked = {};
      applyAll();
    }
  });
  var toastBox = null;
  var drawToasts = (list2) => {
    if (!toastBox) {
      if (!list2.length || !document.body) return;
      toastBox = document.createElement("div");
      toastBox.className = "oui-toasts";
      toastBox.setAttribute("role", "status");
      toastBox.setAttribute("aria-live", "polite");
      document.body.appendChild(toastBox);
    }
    toastBox.replaceChildren(...list2.map((x) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = x.kind === "info" ? "oui-toast oui-toast-info" : "oui-toast";
      b.textContent = x.message;
      b.addEventListener("click", () => dismissToast(x.id));
      return b;
    }));
  };
  subscribeToasts(drawToasts);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => watchSliders(document));
  else watchSliders(document);
  watchTabs(document);
  window.OneUI = {
    presets: ACCENT_PRESETS,
    // OneUI.toast('Saved.') or OneUI.toast('Synced', 'info').
    toast,
    // await OneUI.confirm('Delete this?', { ok: 'Delete', danger: true }): true or false.
    confirm: confirmDialog,
    setDark(on) {
      picked.dark = !!on;
      storeValue(DARK_KEY, !!on);
      applyAll();
    },
    setAccent(id) {
      picked.accent = ACCENT_PRESETS.some((p) => p.id === id) ? id : DEFAULT;
      storeValue(ACCENT_KEY, id);
      applyAll();
    },
    setGlass(on) {
      picked.glass = !!on;
      storeValue(GLASS_KEY, !!on);
      applyAll();
    },
    get dark() {
      return dark();
    },
    get accent() {
      return accent();
    },
    get glass() {
      return glass();
    }
  };
})();
`;var Pp=`// The app's own script, written by the One UI page builder: it shows one page\r
// at a time, does what the buttons say, sends the forms and fills the page\r
// with what the server answers. Plain JavaScript with no build step: change\r
// anything you like.\r
(() => {\r
    // ------------------------------------------------------------ the server\r
\r
    // Where the server is. Every address in the page that starts with "/" is\r
    // read from here: '' for the server this page itself comes from, or a full\r
    // address such as 'https://api.example.com'.\r
    const API_BASE = '';\r
\r
    // Sent with every request, say a token: { Authorization: 'Bearer \u2026' }.\r
    const API_HEADERS = {};\r
\r
    // The buttons of a question asked first (data-confirm), in the app's\r
    // language.\r
    const WORDS = { ok: 'OK', cancel: 'Cancel' };\r
\r
    // Every request goes through here, so this is the one place to change how\r
    // the app talks to its server. It answers with the parsed JSON, or throws\r
    // with the server's own message when the answer is not a 2xx.\r
    async function api(path, method = 'GET', body) {\r
        let url = /^[a-z]+:/i.test(path) ? path : API_BASE + path;\r
        const init = { method, headers: { Accept: 'application/json', ...API_HEADERS } };\r
        if (body !== undefined && method === 'GET') {\r
            url += (url.includes('?') ? '&' : '?') + new URLSearchParams(body);\r
        } else if (body !== undefined) {\r
            init.headers['Content-Type'] = 'application/json';\r
            init.body = JSON.stringify(body);\r
        }\r
        const res = await fetch(url, init);\r
        const type = res.headers.get('content-type') || '';\r
        const data = type.includes('json') ? await res.json() : await res.text();\r
        if (!res.ok) {\r
            // The server's own words: a JSON { message } or a short text. An\r
            // error page in HTML is not shown; its status is.\r
            const text = typeof data === 'string' && !/^\\s*</.test(data) && data.trim().slice(0, 200);\r
            const why = (data && (data.message || data.error)) || text || '';\r
            throw new Error(why || \`\${res.status} \${res.statusText}\`);\r
        }\r
        return data;\r
    }\r
\r
    // What the page reads and sends is written on it, in data- attributes:\r
    //\r
    //   data-source="/api/stats"   read this address when the page is shown\u2026\r
    //   data-field="orders.today"  \u2026and show this field of the answer\r
    //   data-refresh="30"          \u2026and read it again every 30 seconds\r
    //\r
    //   a table      takes a list of objects; each <th data-key="\u2026"> is a field\r
    //   a form       data-source fills its fields by name; data-action="/api/\u2026"\r
    //                with data-method sends them as JSON when it is submitted\r
    //   a button     data-action calls the address, data-goto="page" opens a\r
    //                page, data-toast says something, data-reload reads the\r
    //                page's data again, data-confirm asks first, data-then\r
    //                goes to an address once data-action has answered\r
    //   the user     data-source on the user menu says who is signed in\r
    //   a corner     data-state-source (with data-state-field and\r
    //                data-state-refresh) colours a box's status corner,\r
    //                data-oui-state, from the word the server answers with\r
    //   a ring       data-ring with data-source: a share, 0 to 1 or a percent\r
    //   page tabs    switched by one-ui-plain.js; every tab's panel is read\r
    //                with its page\r
\r
    // ------------------------------------------------------------ helpers\r
\r
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));\r
    const pick = (data, path) => (path ? path.split('.').reduce((v, k) => (v == null ? v : v[k]), data) : data);\r
    const shown = (v) => (v == null ? '\u2014' : typeof v === 'number' ? v.toLocaleString() : String(v));\r
    const make = (tag, cls, text) => {\r
        const e = document.createElement(tag);\r
        if (cls) e.className = cls;\r
        if (text !== undefined) e.textContent = text;\r
        return e;\r
    };\r
\r
    // The colour of a status word in a badge column: green for done, amber\r
    // for waiting, red for failed. Add the words your server uses.\r
    const TONES = {\r
        success: ['active', 'approved', 'complete', 'completed', 'delivered', 'done', 'enabled', 'ok', 'online', 'paid', 'ready', 'running', 'success', 'yes'],\r
        warning: ['away', 'busy', 'draft', 'due', 'open', 'pending', 'processing', 'waiting', 'warning'],\r
        error: ['blocked', 'cancelled', 'canceled', 'declined', 'disabled', 'error', 'failed', 'no', 'offline', 'overdue', 'refunded', 'stopped'],\r
        info: ['info', 'new', 'shipped', 'updated'],\r
    };\r
    const toneOf = (word) => Object.keys(TONES).find((t) => TONES[t].includes(String(word).trim().toLowerCase()));\r
\r
    // The colour of a status corner (data-state-source): green runs, amber\r
    // needs a look, red failed, blue is busy, grey stopped. A word that is\r
    // not here, or a reading that is fine, shows no corner. Add the words\r
    // your server uses; it may also send ok, warn, error, busy or stop.\r
    const STATES = {\r
        ok: ['ok', 'run', 'running', 'active', 'online', 'up', 'enabled', 'on', 'protected', 'healthy'],\r
        warn: ['warn', 'warning', 'pause', 'paused', 'degraded', 'pending', 'waiting', 'suspended'],\r
        error: ['error', 'failed', 'fail', 'down', 'offline', 'critical', 'crashed', 'blocked'],\r
        busy: ['busy', 'start', 'starting', 'stopping', 'restarting', 'updating', 'syncing', 'processing'],\r
        stop: ['stop', 'stopped', 'off', 'disabled', 'inactive', 'shutoff'],\r
    };\r
    const stateOf = (word) => Object.keys(STATES).find((t) => STATES[t].includes(String(word).trim().toLowerCase())) || '';\r
\r
    // A message at the top of the page that is shown, for what went wrong.\r
    // A confirmation is a toast; an error stays until it is dealt with.\r
    function pageError(text) {\r
        const page = current();\r
        let box = page.querySelector(':scope > [data-page-error]');\r
        if (!text) { if (box) box.remove(); return; }\r
        if (!box) {\r
            box = make('div', 'oui-notice oui-notice-error');\r
            box.setAttribute('role', 'alert');\r
            box.dataset.pageError = '';\r
            page.prepend(box);\r
        }\r
        box.textContent = text;\r
    }\r
\r
    // ------------------------------------------------------------ reading\r
\r
    function fillTable(table, rows) {\r
        if (!Array.isArray(rows)) throw new Error('the answer is not a list (set the field the list is in)');\r
        const cols = $$('thead th', table).map((th) => ({ key: th.dataset.key, kind: th.dataset.kind || 'text' }));\r
        const body = table.tBodies[0] || table.createTBody();\r
        if (!rows.length) {\r
            const td = make('td', 'oui-muted', table.dataset.empty || 'Nothing here yet.');\r
            td.colSpan = cols.length;\r
            body.replaceChildren(make('tr'));\r
            body.rows[0].append(td);\r
            return;\r
        }\r
        body.replaceChildren(...rows.map((row) => {\r
            const tr = make('tr');\r
            for (const col of cols) {\r
                const v = pick(row, col.key);\r
                const td = tr.insertCell();\r
                if (col.kind === 'badge') {\r
                    const tone = toneOf(v);\r
                    if (v != null && v !== '') td.append(make('span', tone ? \`oui-badge oui-badge-\${tone}\` : 'oui-badge', shown(v)));\r
                } else if (col.kind === 'bold') {\r
                    td.append(make('b', '', shown(v)));\r
                } else {\r
                    td.textContent = shown(v);\r
                    if (col.kind === 'mono') td.className = 'oui-mono';\r
                    if (col.kind === 'number') td.className = 'oui-num';\r
                }\r
            }\r
            return tr;\r
        }));\r
    }\r
\r
    function fillForm(form, data) {\r
        if (!data || typeof data !== 'object') return;\r
        for (const f of form.elements) {\r
            if (!f.name || !(f.name in data)) continue;\r
            const v = data[f.name];\r
            if (f.type === 'checkbox') f.checked = !!v;\r
            else if (f.type === 'radio') f.checked = f.value === String(v);\r
            else f.value = v == null ? '' : v;\r
        }\r
        for (const seg of $$('.oui-segmented[data-name]', form)) {\r
            if (seg.dataset.name in data) select(seg, String(data[seg.dataset.name]));\r
        }\r
    }\r
\r
    // A number from 0 to 1 is a share, anything larger a percent.\r
    function fillProgress(box, v) {\r
        const n = Number(v) || 0;\r
        const pct = Math.max(0, Math.min(100, Math.round(n > 0 && n <= 1 ? n * 100 : n)));\r
        box.querySelector('.oui-progress > span').style.width = \`\${pct}%\`;\r
        const label = box.querySelector('[data-percent]');\r
        if (label) label.textContent = \`\${pct}%\`;\r
    }\r
\r
    // A ring: green below 70, amber to 90, red above, unless it is in the\r
    // app's colour (data-ring="accent"). No figure: an empty dial and a dash.\r
    function fillRing(ring, v) {\r
        const known = v != null && v !== '' && !Number.isNaN(Number(v));\r
        const n = Number(v);\r
        const pct = known ? Math.round(n > 0 && n <= 1 ? n * 100 : n) : null;\r
        ring.style.setProperty('--p', known ? String(Math.max(0, pct)) : '0');\r
        ring.querySelector('.oui-ring-dial').textContent = known ? \`\${pct}%\` : '\u2014';\r
        ring.classList.toggle('oui-ring-warn', known && ring.dataset.ring !== 'accent' && pct >= 70 && pct < 90);\r
        ring.classList.toggle('oui-ring-error', known && ring.dataset.ring !== 'accent' && pct >= 90);\r
    }\r
\r
    function fill(el, data) {\r
        const v = pick(data, el.dataset.field);\r
        if (el.matches('table')) fillTable(el, v);\r
        else if (el.matches('form')) fillForm(el, v);\r
        else if (el.matches('[data-progress]')) fillProgress(el, v);\r
        else if (el.matches('[data-ring]')) fillRing(el, v);\r
        else if (el.matches('[data-oui-part]')) el.dispatchEvent(new CustomEvent('oui-fill', { bubbles: true, detail: v }));\r
        else if (el.matches('.oui-stat')) el.querySelector('.oui-stat-value').textContent = shown(v);\r
        else if (el.matches('.oui-tile')) el.querySelector('.oui-tile-value').textContent = shown(v);\r
        else el.textContent = shown(v);\r
    }\r
\r
    async function load(el) {\r
        el.setAttribute('aria-busy', 'true');\r
        try {\r
            fill(el, await api(el.dataset.source));\r
            return true;\r
        } catch (e) {\r
            console.warn(\`Could not read \${el.dataset.source}:\`, e);\r
            pageError(\`Could not read \${el.dataset.source}: \${e.message}\`);\r
            return false;\r
        } finally {\r
            el.removeAttribute('aria-busy');\r
        }\r
    }\r
\r
    // A status corner from the server: the word in its field picks the\r
    // colour. When it cannot be read, the corner goes red.\r
    async function loadState(el) {\r
        try {\r
            const v = pick(await api(el.dataset.stateSource), el.dataset.stateField);\r
            el.dataset.ouiState = v == null ? '' : stateOf(v);\r
            return true;\r
        } catch (e) {\r
            console.warn(\`Could not read \${el.dataset.stateSource}:\`, e);\r
            el.dataset.ouiState = 'error';\r
            pageError(\`Could not read \${el.dataset.stateSource}: \${e.message}\`);\r
            return false;\r
        }\r
    }\r
\r
    // Everything the page that is shown reads, and the timers that read it\r
    // again. Only the page that is shown is read, and nothing while the\r
    // window is hidden.\r
    let timers = [];\r
    async function loadPage(page) {\r
        timers.forEach(clearInterval);\r
        timers = [];\r
        const sources = $$('[data-source]', page);\r
        const states = $$('[data-state-source]', page);\r
        const ok = await Promise.all([...sources.map(load), ...states.map(loadState)]);\r
        if (ok.every(Boolean)) pageError('');\r
        for (const el of sources) {\r
            const every = Number(el.dataset.refresh);\r
            if (every > 0) timers.push(setInterval(() => { if (!document.hidden) load(el); }, every * 1000));\r
        }\r
        for (const el of states) {\r
            const every = Number(el.dataset.stateRefresh);\r
            if (every > 0) timers.push(setInterval(() => { if (!document.hidden) loadState(el); }, every * 1000));\r
        }\r
    }\r
\r
    // ------------------------------------------------------------ pages\r
\r
    // Each page is a <section data-page="name">, shown when the address ends\r
    // in #name; the first page when it ends in nothing.\r
    const pages = $$('[data-page]');\r
    const current = () => pages.find((p) => \`#\${p.dataset.page}\` === location.hash) || pages[0];\r
    const appName = document.title;\r
\r
    function route() {\r
        const page = current();\r
        for (const p of pages) p.hidden = p !== page;\r
        for (const a of $$('.oui-nav a')) {\r
            if (a.getAttribute('href') === \`#\${page.dataset.page}\`) a.setAttribute('aria-current', 'page');\r
            else a.removeAttribute('aria-current');\r
        }\r
        const title = page.querySelector('h1');\r
        document.title = title && pages.length > 1 ? \`\${title.textContent} \xB7 \${appName}\` : appName;\r
        const main = document.querySelector('.oui-main');\r
        if (main) main.scrollTop = 0;\r
        loadPage(page);\r
    }\r
    window.addEventListener('hashchange', route);\r
\r
    // ------------------------------------------------------------ buttons\r
\r
    function select(seg, value) {\r
        for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-selected', String((b.value || b.textContent) === value));\r
    }\r
\r
    document.addEventListener('click', async (e) => {\r
        // A link to one of the pages changes only the address's #name, also\r
        // where the page sits in a frame whose base address is another's.\r
        const link = e.target.closest('a[href^="#"]');\r
        if (link && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) {\r
            const name = link.getAttribute('href').slice(1);\r
            if (pages.some((p) => p.dataset.page === name)) {\r
                e.preventDefault();\r
                if (location.hash !== \`#\${name}\`) location.hash = name;\r
                return;\r
            }\r
        }\r
\r
        // A view switcher: mark the one picked and tell whoever listens, as\r
        // seg.addEventListener('change', (e) => e.detail).\r
        const tab = e.target.closest('.oui-segmented > button');\r
        if (tab) {\r
            const value = tab.value || tab.textContent;\r
            select(tab.parentNode, value);\r
            tab.parentNode.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: value }));\r
            return;\r
        }\r
\r
        const b = e.target.closest('button[data-goto], button[data-toast], button[data-reload], button[data-action]');\r
        if (!b) return;\r
        if (b.dataset.confirm && !(await OneUI.confirm(b.dataset.confirm, { ok: WORDS.ok, cancel: WORDS.cancel, danger: b.matches('.oui-btn-danger, .oui-menu-item-danger') }))) return;\r
        if (b.dataset.goto) location.hash = b.dataset.goto;\r
        if (b.dataset.toast) OneUI.toast(b.dataset.toast);\r
        if ('reload' in b.dataset) {\r
            b.disabled = true;\r
            await loadPage(current());\r
            b.disabled = false;\r
        }\r
        if (b.dataset.action) {\r
            b.disabled = true;\r
            try {\r
                await api(b.dataset.action, b.dataset.method || 'POST');\r
                // Somewhere else next, as after signing out.\r
                if (b.dataset.then) { location.href = b.dataset.then; return; }\r
                OneUI.toast(b.dataset.success || 'Done.');\r
                pageError('');\r
                await loadPage(current());\r
            } catch (err) {\r
                pageError(err.message);\r
            } finally {\r
                b.disabled = false;\r
            }\r
        }\r
    });\r
\r
    // ------------------------------------------------------------ forms\r
\r
    // The form's fields by name: a checkbox as true or false, a number as a\r
    // number, the picked radio's value and a view switcher's with data-name.\r
    function valuesOf(form) {\r
        const out = {};\r
        for (const f of form.elements) {\r
            if (!f.name || f.disabled || f.type === 'submit' || f.type === 'button') continue;\r
            if (f.type === 'checkbox') out[f.name] = f.checked;\r
            else if (f.type === 'radio') { if (f.checked) out[f.name] = f.value; }\r
            else if (f.type === 'number' || f.type === 'range') out[f.name] = f.value === '' ? null : Number(f.value);\r
            else out[f.name] = f.value;\r
        }\r
        for (const seg of $$('.oui-segmented[data-name]', form)) {\r
            const on = seg.querySelector('[aria-selected="true"]');\r
            out[seg.dataset.name] = on ? on.value || on.textContent : null;\r
        }\r
        return out;\r
    }\r
\r
    // A form that cannot be sent says why inside itself, above its button.\r
    function formError(form, text) {\r
        let box = form.querySelector('[data-form-error]');\r
        if (!text) { if (box) box.remove(); return; }\r
        if (!box) {\r
            box = make('div', 'oui-notice oui-notice-error');\r
            box.setAttribute('role', 'alert');\r
            box.dataset.formError = '';\r
            box.style.marginTop = '1rem';\r
            form.lastElementChild.before(box);\r
        }\r
        box.textContent = text;\r
    }\r
\r
    document.addEventListener('submit', async (e) => {\r
        const form = e.target;\r
        e.preventDefault();\r
        const data = valuesOf(form);\r
        formError(form, '');\r
        if (!form.dataset.action) {\r
            // Nowhere to send it yet: say it was saved, and show what would\r
            // have gone in the browser's console.\r
            console.info('Form (no data-action yet):', data);\r
            OneUI.toast(form.dataset.success || 'Saved.');\r
            form.dispatchEvent(new CustomEvent('oui-sent', { bubbles: true }));\r
            return;\r
        }\r
        const buttons = $$('button[type="submit"]', form);\r
        buttons.forEach((b) => { b.disabled = true; });\r
        try {\r
            await api(form.dataset.action, form.dataset.method || 'POST', data);\r
            OneUI.toast(form.dataset.success || 'Saved.');\r
            form.dispatchEvent(new CustomEvent('oui-sent', { bubbles: true }));\r
        } catch (err) {\r
            formError(form, err.message);\r
        } finally {\r
            buttons.forEach((b) => { b.disabled = false; });\r
        }\r
    });\r
\r
    // ------------------------------------------------------------ appearance\r
\r
    // Light or dark, solid or glass, and the colour if visitors may pick one:\r
    // in the sun menu top right, or one step into the user menu.\r
    // one-ui-plain.js remembers the choice.\r
    function syncLook() {\r
        for (const b of $$('[data-set-dark]')) b.setAttribute('aria-pressed', String((b.dataset.setDark === 'true') === OneUI.dark));\r
        for (const b of $$('[data-set-glass]')) b.setAttribute('aria-pressed', String((b.dataset.setGlass === 'true') === OneUI.glass));\r
        for (const b of $$('[data-look-colours] > button')) b.setAttribute('aria-pressed', String(b.dataset.accent === OneUI.accent));\r
    }\r
    for (const row of $$('[data-look-colours]')) {\r
        for (const p of OneUI.presets) {\r
            const b = make('button', 'oui-swatch');\r
            b.type = 'button';\r
            b.title = p.label;\r
            b.setAttribute('aria-label', p.label);\r
            b.dataset.accent = p.id;\r
            b.style.background = b.style.color = \`rgb(\${p.shades[p.swatch || 600]})\`;\r
            row.append(b);\r
        }\r
    }\r
    document.addEventListener('click', (e) => {\r
        const b = e.target.closest('[data-set-dark], [data-set-glass], [data-look-colours] > button');\r
        if (!b) return;\r
        if (b.dataset.setDark) OneUI.setDark(b.dataset.setDark === 'true');\r
        else if (b.dataset.setGlass) OneUI.setGlass(b.dataset.setGlass === 'true');\r
        else OneUI.setAccent(b.dataset.accent);\r
        syncLook();\r
    });\r
    for (const m of $$('details.oui-menu')) m.addEventListener('toggle', syncLook);\r
    syncLook();\r
\r
    // ------------------------------------------------------------ the user\r
\r
    // The user menu top right: who is signed in, Appearance one step in, and\r
    // the app's entries, which do what a button does. data-source is the\r
    // address that says who is signed in: { name, tag, subtitle }.\r
    const user = document.querySelector('[data-user]');\r
    if (user) {\r
        const entries = user.querySelector('[data-user-main]');\r
        const choices = user.querySelector('[data-user-lookview]');\r
        const showChoices = (on) => {\r
            if (!choices) return;\r
            entries.hidden = on;\r
            choices.hidden = !on;\r
        };\r
        user.addEventListener('toggle', () => { if (!user.open) showChoices(false); });\r
        user.addEventListener('click', (e) => {\r
            if (e.target.closest('[data-user-look]')) showChoices(true);\r
            else if (e.target.closest('[data-user-back]')) showChoices(false);\r
            // An entry closes the menu and then does what it says.\r
            else if (e.target.closest('[data-user-main] .oui-menu-item')) user.open = false;\r
        });\r
\r
        const initials = (name) => {\r
            const p = String(name).trim().split(/\\s+/);\r
            return ((p.length > 1 ? p[0][0] + p[p.length - 1][0] : p[0].slice(0, 2)) || '?').toUpperCase();\r
        };\r
        if (user.dataset.source) {\r
            api(user.dataset.source).then((data) => {\r
                for (const el of $$('[data-field]', user)) {\r
                    const v = pick(data, el.dataset.field);\r
                    const none = v == null || v === '';\r
                    if (!none) el.textContent = String(v);\r
                    if (el.dataset.field !== 'name') el.hidden = none;\r
                }\r
                const name = pick(data, 'name');\r
                if (name) for (const a of $$('[data-initials]', user)) a.textContent = initials(name);\r
                // A number waiting: "badge" on the disc, an entry's from its\r
                // own field (data-count-field). 0 or none hides it.\r
                const count = (el, v) => {\r
                    const n = Number(v) || 0;\r
                    el.textContent = n > 99 ? '99+' : String(n);\r
                    el.hidden = !(n > 0);\r
                };\r
                const badge = user.querySelector('[data-badge]');\r
                if (badge && pick(data, 'badge') !== undefined) count(badge, pick(data, 'badge'));\r
                for (const el of $$('[data-count-field]', user)) count(el, pick(data, el.dataset.countField));\r
            }).catch((e) => console.warn(\`Could not read \${user.dataset.source}:\`, e));\r
        }\r
    }\r
\r
    // ------------------------------------------------------------ columns\r
\r
    // The column shells (.oui-cols, one-ui/columns.css): sections | list |\r
    // content. Laid out by the shell's own width, not the screen's:\r
    //\r
    //   data-narrow-below="768"   one column at a time below it, drilled into\r
    //                             as on a phone: a row opens the next level,\r
    //                             the back button, Back and a swipe right from\r
    //                             the left edge go up one\r
    //   data-rail-below="1100"    the sections as glyphs alone below it\r
    //\r
    // A row (.oui-col-row) takes the mark from the others of its column, and\r
    // with data-opens="name" shows the view <div data-pane="name"> and hides\r
    // the views beside it. A filter field (data-col-filter) hides the rows of\r
    // its list that do not match.\r
    const LEVELS = ['side', 'list', 'main'];\r
\r
    function openPane(scope, name) {\r
        const pane = name && $$('[data-pane]', scope).find((p) => p.dataset.pane === name);\r
        if (!pane) return null;\r
        for (const p of pane.parentNode.children) if (p.hasAttribute('data-pane')) p.hidden = p !== pane;\r
        return pane;\r
    }\r
\r
    function markRow(row) {\r
        const column = row.closest('.oui-cols-side, .oui-cols-list, .oui-cols-main') || row.closest('.oui-col-block') || row.parentNode;\r
        for (const r of $$('.oui-col-row', column)) {\r
            r.classList.toggle('is-selected', r === row);\r
            if (r === row) r.setAttribute('aria-current', 'page');\r
            else r.removeAttribute('aria-current');\r
        }\r
    }\r
\r
    $$('.oui-cols[data-cols]').forEach((shell, n) => {\r
        const side = shell.querySelector(':scope > .oui-cols-side');\r
        const main = shell.querySelector(':scope > .oui-cols-main');\r
        const top = side ? 'side' : 'list';\r
        const narrowBelow = Number(shell.dataset.narrowBelow) || 768;\r
        const railBelow = Number(shell.dataset.railBelow) || 0;\r
        let view = top;\r
        let narrow = false;\r
        const above = (v) => (v === 'main' ? 'list' : top);\r
\r
        const layout = () => {\r
            const w = shell.getBoundingClientRect().width;\r
            if (!w) return; // on a page not shown: laid out when it is\r
            narrow = w < narrowBelow;\r
            shell.dataset.narrow = narrow ? '1' : '0';\r
            shell.dataset.view = narrow ? view : 'all';\r
            if (side) side.classList.toggle('is-rail', !narrow && w < railBelow);\r
        };\r
        // Each level drilled into is an entry in the browser's history, so\r
        // Back goes up a level.\r
        const show = (v, push = true) => {\r
            if (v === view) return;\r
            if (push && narrow && LEVELS.indexOf(v) > LEVELS.indexOf(view)) {\r
                const st = history.state || {};\r
                if (st.ouiShell !== n) history.replaceState({ ...st, ouiShell: n, ouiCols: view }, '');\r
                history.pushState({ ouiShell: n, ouiCols: v, ouiFrom: true }, '');\r
            }\r
            view = v;\r
            layout();\r
            if (narrow && main) main.scrollTop = 0;\r
        };\r
        const back = () => {\r
            const st = history.state;\r
            if (st && st.ouiFrom && st.ouiShell === n && st.ouiCols === view) { history.back(); return; }\r
            show(above(view), false);\r
        };\r
        window.addEventListener('popstate', (e) => {\r
            const st = e.state;\r
            show(st && st.ouiShell === n && LEVELS.includes(st.ouiCols) ? st.ouiCols : top, false);\r
        });\r
\r
        if (typeof ResizeObserver === 'function') {\r
            let raf = 0;\r
            new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); }).observe(shell);\r
        } else {\r
            window.addEventListener('resize', layout);\r
        }\r
        layout();\r
\r
        // The views the marked rows open, at first.\r
        for (const r of $$('.oui-col-row.is-selected[data-opens]', shell)) openPane(shell, r.dataset.opens);\r
\r
        shell.addEventListener('click', (e) => {\r
            if (e.target.closest('[data-cols-back]')) { back(); return; }\r
            const row = e.target.closest('.oui-col-row');\r
            if (!row || e.ctrlKey || e.metaKey || e.shiftKey) return;\r
            const column = row.closest('.oui-cols-side, .oui-cols-list, .oui-cols-main');\r
            openPane(shell, row.dataset.opens);\r
            // The content's back button names the section picked.\r
            if (column && column === side) {\r
                const label = row.querySelector('.oui-col-label');\r
                const to = shell.querySelector('[data-cols-back="list"] span');\r
                if (label && to) to.textContent = label.textContent;\r
            }\r
            if (!column || column === main) return;\r
            show(column === side ? 'list' : 'main');\r
        });\r
\r
        // A swipe right from the left edge goes up a level, as on an iPhone;\r
        // only from the edge and only sideways.\r
        let from = null;\r
        shell.addEventListener('touchstart', (e) => {\r
            const p = e.touches[0];\r
            from = narrow && view !== top && e.touches.length === 1 && p.clientX - shell.getBoundingClientRect().left <= 28\r
                ? { x: p.clientX, y: p.clientY } : null;\r
        }, { passive: true });\r
        shell.addEventListener('touchend', (e) => {\r
            const p = e.changedTouches[0];\r
            if (!from || !p) return;\r
            const dx = p.clientX - from.x;\r
            const dy = Math.abs(p.clientY - from.y);\r
            from = null;\r
            if (dx >= 70 && dy <= 45) back();\r
        }, { passive: true });\r
    });\r
\r
    // Rows anywhere, also outside a shell: the mark, the view they open, and\r
    // Up and Down between them.\r
    document.addEventListener('click', (e) => {\r
        const row = e.target.closest('.oui-col-row');\r
        if (!row) return;\r
        markRow(row);\r
        if (!row.closest('.oui-cols[data-cols]')) openPane(document, row.dataset.opens);\r
    });\r
    document.addEventListener('keydown', (e) => {\r
        const row = e.target.closest && e.target.closest('.oui-col-row');\r
        if (!row || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;\r
        const list = row.closest('[role="navigation"]') || row.parentNode;\r
        const rows = $$('.oui-col-row', list).filter((r) => r.offsetParent !== null);\r
        const i = rows.indexOf(row);\r
        const to = { ArrowDown: Math.min(rows.length - 1, i + 1), ArrowUp: Math.max(0, i - 1), Home: 0, End: rows.length - 1 }[e.key];\r
        e.preventDefault();\r
        rows[to].focus();\r
    });\r
    document.addEventListener('input', (e) => {\r
        if (!e.target.matches('[data-col-filter]')) return;\r
        const block = e.target.closest('.oui-col-block');\r
        const q = e.target.value.trim().toLocaleLowerCase();\r
        let any = false;\r
        for (const r of $$('.oui-col-row', block)) {\r
            const hit = !q || r.textContent.toLocaleLowerCase().includes(q);\r
            r.hidden = !hit;\r
            any = any || hit;\r
        }\r
        const none = block.querySelector('[data-col-none]');\r
        if (none) none.hidden = any;\r
    });\r
\r
    // A menu closes on a click anywhere else and on Escape.\r
    const closeMenus = (except) => $$('details.oui-menu[open]').forEach((d) => { if (!d.contains(except)) d.open = false; });\r
    document.addEventListener('click', (e) => closeMenus(e.target));\r
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(null); });\r
\r
    route();\r
})();\r
`;var Rp=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
   an app imports it as it is, with or without the Tailwind preset.
   Reads the accent variables (--accent-300..700, --accent-on as "r g b")
   and .dark / .glass on <html>, as theme.js sets them.

   Like Ignis since 2026-12-20: [sections] | list | content; one column at a
   time when narrow (ColumnsShell sets data-narrow and data-view from its
   own width, so it follows a window, not the screen). No 1px edge around
   any box: fills set them apart; dividers between rows stay. */

/* The menu's three looks and the groups' colours. */
@import './css/menu.css';
/* Nothing under a finger that holds for a menu can be marked. */
@import './css/hold.css';

.oui-cols { position: relative; display: flex; flex: 1 1 auto; min-height: 0; min-width: 0; height: 100%; overflow: hidden; }

/* The sections. */
.oui-cols-side { display: flex; flex-direction: column; flex-shrink: 0; width: 16.5rem; overflow-y: auto; padding: 1rem .5rem 1rem .75rem; transition: width .2s ease; }
/* It ends after its last entry; taller than its room it scrolls and nothing
   in it gets shorter. */
.oui-cols:not([data-narrow="1"]) > .oui-cols-side { align-self: flex-start; max-height: 100%; }
.oui-cols-side > * { flex-shrink: 0; }
.oui-cols-side.is-rail { width: 4.5rem; padding-left: .5rem; padding-right: .5rem; }
.oui-cols-side.is-rail .oui-col-text, .oui-cols-side.is-rail .oui-col-status, .oui-cols-side.is-rail .oui-col-ext,
.oui-cols-side.is-rail .oui-col-search, .oui-cols-side.is-rail .oui-col-head { display: none; }
.oui-cols-side.is-rail .oui-col-row { justify-content: center; padding: .45rem; }
/* A group's caption is a thin line there. */
.oui-cols-side.is-rail .oui-col-caption { height: 1px; padding: 0; margin: .5rem .75rem; background: rgb(0 0 0 / .08); font-size: 0; overflow: hidden; }
.dark .oui-cols-side.is-rail .oui-col-caption { background: rgb(255 255 255 / .08); }
/* Wide, the sections are plain rows on the app's ground; narrow, a grouped
   list like the others. */
.oui-cols-side .oui-col-group { background: transparent; overflow: visible; }
.dark .oui-cols-side .oui-col-group { background: transparent; }
.oui-cols-side .oui-col-group > .oui-col-row { border-radius: .6rem; padding: .375rem .5rem; }
.oui-cols-side .oui-col-group > .oui-col-row + .oui-col-row { border-top: 0; margin-top: 1px; }
.oui-cols-side.is-rail .oui-col-group > .oui-col-row { padding: .45rem; }
.oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group { background: rgb(0 0 0 / .035); overflow: hidden; }
.dark .oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group { background: rgb(255 255 255 / .04); }
.oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group > .oui-col-row { border-radius: 0; margin-top: 0; }
.oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group > .oui-col-row + .oui-col-row { border-top: 1px solid rgb(0 0 0 / .06); }
.dark .oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group > .oui-col-row + .oui-col-row { border-top-color: rgb(255 255 255 / .06); }

/* The list: an inset ground of its own, beside the app's. */
.oui-cols-list { position: relative; z-index: 0; display: flex; flex-direction: column; flex-shrink: 0; width: 18.5rem; overflow: hidden; }
.oui-cols-list::before {
  content: ''; position: absolute; inset: .75rem 0 .75rem .75rem; z-index: -1; border-radius: 1rem; pointer-events: none;
  background-color: #fff; box-shadow: 0 1px 2px rgb(0 0 0 / .05);
}
.dark .oui-cols-list::before { background-color: #27272a; box-shadow: none; }
.glass .oui-cols-list::before {
  background-color: rgb(255 255 255 / .55);
  -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5);
}
.dark.glass .oui-cols-list::before { background-color: rgb(39 39 42 / .5); }
.oui-cols-list-body { flex: 1; min-height: 0; overflow-y: auto; margin: 1.25rem .375rem 1.25rem 1rem; padding: .25rem .375rem 0 .25rem; }
/* The list's box ends after its last entry instead of at the window's foot;
   longer than the window it keeps the window's height and scrolls inside. */
.oui-cols:not([data-narrow="1"]) > .oui-cols-list { align-self: flex-start; max-height: 100%; }
.oui-cols:not([data-narrow="1"]) > .oui-cols-list > .oui-cols-list-body { padding-bottom: .25rem; }

/* The content. */
.oui-cols-main { flex: 1 1 auto; min-width: 0; overflow: auto; padding: 1rem 1.5rem 1.5rem; }
@media (min-width: 640px) { .oui-cols-main { padding-top: 1.25rem; } }

/* A narrow shell: one level at a time. */
.oui-cols[data-narrow="1"] > .oui-cols-side,
.oui-cols[data-narrow="1"] > .oui-cols-list,
.oui-cols[data-narrow="1"] > .oui-cols-main { display: none; }
.oui-cols[data-narrow="1"][data-view="side"] > .oui-cols-side { display: flex; width: 100%; }
.oui-cols[data-narrow="1"][data-view="list"] > .oui-cols-list { display: flex; width: 100%; }
.oui-cols[data-narrow="1"][data-view="main"] > .oui-cols-main { display: block; padding: .75rem 1rem 1.5rem; }
.oui-cols[data-narrow="1"] .oui-cols-list::before { inset: .5rem; }
.oui-cols[data-narrow="1"] .oui-cols-list-body { margin: .75rem .75rem .75rem; padding: .5rem .5rem 1.5rem; }
.oui-cols[data-narrow="1"] .oui-col-title { font-size: 1.875rem; line-height: 1.15; font-weight: 700; white-space: normal; }
.oui-cols[data-narrow="1"] .oui-col-group > .oui-col-row { padding: .625rem .75rem; font-size: 16px; }
.oui-cols[data-narrow="1"] .oui-col-chev { display: block; }
.oui-cols[data-narrow="1"] .oui-col-search input { font-size: 16px; }
.oui-cols[data-narrow="1"] .oui-glyph-tile { width: 1.875rem; height: 1.875rem; }
.oui-cols-list > .oui-cols-back { position: relative; padding: 1rem 1.25rem 0; }
.oui-cols-main > .oui-cols-back { margin: -.25rem 0 .5rem; }
.oui-back-btn {
  display: inline-flex; align-items: center; gap: .125rem; padding: .375rem .25rem; margin-left: -.375rem; border-radius: .5rem;
  font-size: 16px; color: rgb(var(--accent-600)); background: transparent; border: 0; cursor: pointer;
}
.dark .oui-back-btn { color: rgb(var(--accent-400)); }
.oui-back-btn:focus-visible { outline: 2px solid rgb(var(--accent-500)); }

/* The list's head. */
.oui-col-head { display: flex; align-items: center; gap: .5rem; padding: 0 .25rem .65rem; }
.oui-col-title { flex: 1; min-width: 0; margin: 0; font-size: 17px; font-weight: 650; color: #18181b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dark .oui-col-title { color: #fff; }
.oui-col-head-end { display: flex; align-items: center; gap: .375rem; flex-shrink: 0; }

/* Rows. */
.oui-col-row {
  display: flex; align-items: center; gap: .65rem; width: 100%; padding: .375rem .5rem; border: 0; border-radius: .6rem;
  background: transparent; font: inherit; font-size: 14.5px; line-height: 1.25; text-align: left; color: #3f3f46;
  text-decoration: none; cursor: pointer; transition: background-color .12s ease;
}
.dark .oui-col-row { color: #e4e4e7; }
/* Only where a pointer can rest: on touch the ground would stay on the row
   tapped last. */
@media (hover: hover) {
  .oui-col-row:hover { background: rgb(0 0 0 / .045); }
  .dark .oui-col-row:hover { background: rgb(255 255 255 / .06); }
}
.oui-col-row:focus-visible { outline: 2px solid rgb(var(--accent-500)); outline-offset: -2px; }
.oui-col-text { flex: 1; min-width: 0; }
/* A little more than its line inside the clipped box, without taking room: in a
   font whose letters reach higher the dots of an "\xDC" were cut off. */
.oui-col-label { padding-block: .2em; margin-block: -.2em; }
.oui-col-label { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.oui-col-sub { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: 400; color: #71717a; margin-top: 1px; }
.dark .oui-col-sub { color: #a1a1aa; }
.oui-col-status { flex-shrink: 0; font-size: 12px; font-variant-numeric: tabular-nums; color: #71717a; }
.dark .oui-col-status { color: #a1a1aa; }
.oui-col-chev { display: none; flex-shrink: 0; opacity: .45; }
.oui-col-ext { flex-shrink: 0; opacity: .5; }
/* The selected row, in the sections and in the lists alike (owner,
   2026-12-22, variant F "filled tile": one navigation mark everywhere, the
   loaders included): a step deeper than the ground, no bar and no edge (edges
   and corners belong to the status corner alone), and the row's glyph tile
   filled in the row's hue (the accent where a row has none, as machine rows),
   the glyph in a contrasting colour. A row without a glyph gets the step
   alone; on a tablet rail the filled tile alone shows it. Translucent, so
   solid, glass and a wallpaper get the same step. */
.oui-col-row.is-selected {
  border-radius: .6rem; background: rgb(0 0 0 / .06); color: #18181b;
  --nav-mark: var(--hue, rgb(var(--accent-500)));
}
.dark .oui-col-row.is-selected {
  background: rgb(255 255 255 / .1); color: #fff;
  --nav-mark: var(--hue, rgb(var(--accent-400)));
}
.oui-col-row.is-selected .oui-glyph-tile { background: var(--nav-mark); color: #fff; }
.oui-col-row.is-selected:not([class*="oui-hue-"]) .oui-glyph-tile { color: rgb(var(--accent-on)); }
/* On the tablet rail the row shrinks to its tile, the step around it. */
.oui-cols-side.is-rail .oui-col-row { width: auto; }
.oui-col-row.is-selected .oui-col-label { font-weight: 600; }
.oui-col-row.is-selected .oui-col-status { color: rgb(var(--accent-700)); }
.dark .oui-col-row.is-selected .oui-col-status { color: rgb(var(--accent-300)); }

/* While the sections column shows its names, the list has no title of its
   own: the selected section names it right beside it (the owner,
   2026-12-22; the list's aria-label still does for a screen reader), and
   its first row starts at the top, level with the content. The same for an
   app whose own header names the list (ColumnsShell named, data-named="1").
   Else, on the icon rail and on a phone the title stays: nothing else names
   it. The list carries no actions ("+" for a new machine): they stand top
   right in the page's header, with its other actions (owner, 2026-12-22). */
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head { display: none; }

/* Groups: inset, a divider between rows. */
.oui-col-group { border-radius: .8rem; background: rgb(0 0 0 / .035); overflow: hidden; }
.dark .oui-col-group { background: rgb(255 255 255 / .04); }
.oui-col-group + .oui-col-group, .oui-col-group + .oui-col-caption { margin-top: .75rem; }
.oui-col-group > .oui-col-row { border-radius: 0; padding: .5rem .65rem; }
.oui-col-group > .oui-col-row.is-selected { border-radius: .6rem; }
/* A row with a status corner keeps its rounding, selected or not and on a
   phone too, so the corner line follows it (the ::after inherits it). */
.oui-col-group > .oui-col-row.oui-state-edge,
.oui-cols[data-narrow="1"] .oui-col-group > .oui-col-row.oui-state-edge,
.oui-cols[data-narrow="1"] .oui-cols-side .oui-col-group > .oui-col-row.oui-state-edge { border-radius: .6rem; }
.oui-col-group > .oui-col-row + .oui-col-row { border-top: 1px solid rgb(0 0 0 / .06); }
.dark .oui-col-group > .oui-col-row + .oui-col-row { border-top-color: rgb(255 255 255 / .06); }
.oui-col-caption { padding: .25rem .6rem .3rem; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #71717a; }
.dark .oui-col-caption { color: #a1a1aa; }
.oui-col-group + .oui-col-caption { padding-top: .9rem; margin-top: 0; }
.oui-col-none { padding: .75rem .6rem; font-size: 13px; color: #71717a; }
.dark .oui-col-none { color: #a1a1aa; }

/* A filter for a long list. */
.oui-col-search {
  display: flex; align-items: center; gap: .5rem; margin: 0 0 .6rem; padding: .375rem .625rem; border-radius: .6rem;
  background: rgb(0 0 0 / .05); color: #52525b;
}
.dark .oui-col-search { background: rgb(255 255 255 / .07); color: #d4d4d8; }
.oui-col-search > svg { flex-shrink: 0; opacity: .6; }
.oui-col-search:focus-within { outline: 2px solid rgb(var(--accent-500)); outline-offset: -2px; }
.oui-col-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; font-size: 14px; color: inherit; padding: 0; box-shadow: none; }
.oui-col-search input::-webkit-search-cancel-button { opacity: .6; }

/* A glyph on its neutral tile, the glyph in its hue. */
.oui-glyph-tile {
  width: 1.625rem; height: 1.625rem; flex-shrink: 0; border-radius: .45rem; display: grid; place-items: center;
  background: rgb(0 0 0 / .055); color: var(--hue);
}
.oui-glyph-lg { width: 1.75rem; height: 1.75rem; }
.dark .oui-glyph-tile { background: rgb(255 255 255 / .08); }
.oui-glyph-tile svg, .oui-glyph-html, .oui-glyph-html svg { display: block; width: 15px; height: 15px; }
.oui-glyph-lg svg { width: 18px; height: 18px; }
.oui-hue-blue { --hue: #3f74d0; } .dark .oui-hue-blue { --hue: #7ba7ee; }
.oui-hue-green { --hue: #2f9466; } .dark .oui-hue-green { --hue: #62c48f; }
.oui-hue-red { --hue: #c9514d; } .dark .oui-hue-red { --hue: #ee8580; }
.oui-hue-amber { --hue: #b97e12; } .dark .oui-hue-amber { --hue: #e5b554; }
.oui-hue-violet { --hue: #7a5fcc; } .dark .oui-hue-violet { --hue: #a991ea; }
.oui-hue-gray { --hue: #6b6b74; } .dark .oui-hue-gray { --hue: #a1a1aa; }

/* A thing's state as a dot. */
.oui-dot { display: inline-block; width: .55rem; height: .55rem; border-radius: 999px; flex-shrink: 0; background: #9ca3af; }
.dark .oui-dot { background: #71717a; }
.oui-dot-run, .dark .oui-dot-run { background: #22c55e; }
.oui-dot-pause, .dark .oui-dot-pause { background: #f59e0b; }
.oui-dot-error, .dark .oui-dot-error { background: #ef4444; }
.oui-dot-busy, .dark .oui-dot-busy { background: #3b82f6; }

/* Rings. */
.oui-ring { display: inline-flex; align-items: center; }
.oui-rings { display: inline-flex; align-items: center; gap: .25rem; flex-shrink: 0; }
.oui-rings-card { gap: .75rem; }
/* A card's ring: its name and figure beside it. */
.oui-ring-card { gap: .375rem; font-size: 11px; line-height: 1.25; color: #6b7280; }
.dark .oui-ring-card { color: #9ca3af; }
.oui-ring-card svg { display: block; flex-shrink: 0; }
.oui-ring-figure { display: inline-block; min-width: 2.25rem; font-weight: 600; color: #1f2937; font-variant-numeric: tabular-nums; }
.dark .oui-ring-figure { color: #e5e7eb; }
/* An overview's ring: fills its cell up to 7rem, the figure inside. */
.oui-ring-large { flex-direction: column; gap: .375rem; min-width: 0; }
.oui-ring-large-box { position: relative; width: 100%; max-width: 7rem; aspect-ratio: 1; }
.oui-ring-large-svg { display: block; width: 100%; height: 100%; }
.oui-ring-large-figure { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; font-weight: 600; color: #1f2937; font-variant-numeric: tabular-nums; }
.dark .oui-ring-large-figure { color: #f3f4f6; }
.oui-ring-large-label { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .75rem; color: #6b7280; }
.dark .oui-ring-large-label { color: #9ca3af; }

/* A thing's content: its views as tabs and the page's controls in one row,
   its actions in one row under its card that never wraps. */
.oui-detail-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
.oui-detail-tabs { min-width: 0; }
.oui-detail-end { display: flex; align-items: center; gap: .5rem; flex-shrink: 0; }
.oui-action-row { display: flex; flex-wrap: nowrap; align-items: center; gap: .5rem; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.oui-action-row::-webkit-scrollbar { display: none; }
.oui-action-row > * { flex-shrink: 0; }

/* The status corner: a line along a card's upper-left corner, following its
   rounding and fading out along both edges. Green runs, amber pauses or
   warns, red failed, blue is busy (and breathes), grey is stopped. Only for
   the state of things that run or matter, and for attention anywhere; never
   green or grey on a plain on/off setting (its switch says it). On ::after,
   so no overflow: hidden (the card's menus open inside it). */
/* By class, or by data-oui-state as <Card>, <InfoTile> and <SectionCard> set
   it, for apps that have this file and not one-ui.css. Its position stands in
   a layer: a box placed absolutely by a class keeps its place. */
.oui-state-edge { position: relative; }
@layer components { [data-oui-state] { position: relative; } }
.oui-state-edge::after, [data-oui-state]:not([data-oui-state=''])::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  border-top: 3px solid var(--oui-state, #9ca3af); border-left: 3px solid var(--oui-state, #9ca3af);
  -webkit-mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); -webkit-mask-composite: source-in;
  mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); mask-composite: intersect;
}
.oui-state-run, .oui-state-ok, [data-oui-state='run'], [data-oui-state='ok'] { --oui-state: #22c55e; }
.oui-state-pause, .oui-state-warn, [data-oui-state='pause'], [data-oui-state='warn'] { --oui-state: #f59e0b; }
.oui-state-error, [data-oui-state='error'] { --oui-state: #ef4444; }
.oui-state-start, .oui-state-busy, [data-oui-state='start'], [data-oui-state='busy'] { --oui-state: #3b82f6; }
[data-oui-state='start']::after, [data-oui-state='busy']::after, .oui-state-start::after, .oui-state-busy::after { animation: oui-state-breathe 1.8s ease-in-out infinite; }
[data-oui-state='stop'], .oui-state-stop { --oui-state: #9ca3af; }
.dark [data-oui-state='stop'], .dark .oui-state-stop { --oui-state: #52525b; }
@keyframes oui-state-breathe { 50% { opacity: .4; } }
@media (prefers-reduced-motion: reduce) {
  [data-oui-state='start']::after, [data-oui-state='busy']::after, .oui-state-start::after, .oui-state-busy::after { animation: none; }
}

/* A page's list inside a window (WindowColumns, columns.jsx; the rows are
   columns.css): on the left, as an app's sections sit in its own frame. By the
   window's width: wide with names, medium the glyphs alone, narrow one level
   at a time. Never collapsible, and without a title: the title bar names it. */
.oui-wcol { flex-shrink: 0; width: 16rem; overflow-y: auto; overscroll-behavior: contain; padding: .25rem .25rem 1rem .75rem; }
.oui-wcols[data-list="1"] > .oui-wcol { display: block; }
.oui-wcol .oui-col-head { display: none; }
.oui-wcol .oui-col-group, .dark .oui-wcol .oui-col-group { background: transparent; overflow: visible; border-radius: 0; }
.oui-wcol .oui-col-group > .oui-col-row { border-radius: .6rem; padding: .375rem .5rem; }
.oui-wcol .oui-col-group > .oui-col-row + .oui-col-row { border-top: 0; margin-top: 1px; }
.oui-wcol .oui-col-group + .oui-col-group { margin-top: .5rem; }
.oui-wcol .oui-col-caption { padding: .6rem .5rem .25rem; }
/* The glyphs alone, a state dot on the tile's corner. */
.oui-wcols[data-size="rail"] > .oui-wcol { width: 4.75rem; padding: .25rem .5rem 1rem; }
.oui-wcols[data-size="rail"] .oui-wcol :is(.oui-col-search, .oui-col-caption) { display: none; }
.oui-wcols[data-size="rail"] .oui-wcol .oui-col-row { position: relative; justify-content: center; padding: .45rem; }
.oui-wcols[data-size="rail"] .oui-wcol .oui-col-row > :not(.oui-glyph-tile):not(.oui-dot) { display: none; }
.oui-wcols[data-size="rail"] .oui-wcol .oui-col-row > .oui-dot { position: absolute; top: .3rem; left: .3rem; width: .5rem; height: .5rem; }
/* One level at a time. */
.oui-wcols[data-view="list"] > .oui-wcol { width: 100%; padding-right: .75rem; }
.oui-wcols[data-view="list"] > .oui-win-page { display: none; }
.oui-wcols[data-view="main"] > .oui-wcol { display: none; }
.oui-wcols[data-size="drill"] .oui-wcol .oui-col-chev { display: block; }
.oui-wback { margin: 0 0 .5rem; }
`;var Bp=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
   icontile, detail, statuscard), on top of src/columns.css, in the files the
   builder writes and on its canvas. Plain markup without Preact: the slots
   are elements of their own, icons are bare <svg>s sized here, and the
   back buttons are always there, shown only while the shell is narrow. */
.oui-col-stack { display: flex; flex-direction: column; gap: .75rem; }
.oui-col-flow, .oui-col-pane { display: flex; flex-direction: column; gap: 1rem; min-width: 0; }
.oui-cols-list .oui-col-pane { gap: .75rem; }
.oui-cols-side { gap: .75rem; }
.oui-col-pane[hidden], .oui-col-none[hidden], .oui-col-row[hidden] { display: none; }
.oui-cols:not([data-narrow="1"]) .oui-cols-back { display: none; }
.oui-back-btn svg { width: 18px; height: 18px; flex-shrink: 0; }
.oui-col-chev svg { display: block; width: 14px; height: 14px; }
.oui-col-search > svg { width: 15px; height: 15px; }
.oui-col-search input, .oui-col-search input:focus { width: auto; height: auto; border: 0; box-shadow: none; outline: 0; background: transparent; }
.oui-col-head h2.oui-col-title { margin: 0; }
.oui-mini-ring { display: inline-flex; align-items: center; }
.oui-mini-ring svg { display: block; }
.oui-col-tile { display: inline-flex; align-items: center; gap: .65rem; min-width: 0; }
.oui-col-tile .oui-col-text { min-width: 0; }
.oui-col-row .oui-dot { width: .55rem; height: .55rem; }
/* The selection mark (The app > Selected page and row marked by), on
   <body>: columns.css draws the filled tile (oui-mark-tile, the default);
   "Raised" and "Left bar" put the bar in the row's hue down its left edge
   instead (the loaders' mark until 2026-12-21), "A corner" the status
   corner's shape in the row's hue; their tiles stay neutral. */
.oui-mark-raised .oui-col-row.is-selected .oui-glyph-tile, .oui-mark-bar .oui-col-row.is-selected .oui-glyph-tile,
.oui-mark-corner .oui-col-row.is-selected .oui-glyph-tile { background: rgb(0 0 0 / .055); color: var(--hue); }
.dark .oui-mark-raised .oui-col-row.is-selected .oui-glyph-tile, .dark .oui-mark-bar .oui-col-row.is-selected .oui-glyph-tile,
.dark .oui-mark-corner .oui-col-row.is-selected .oui-glyph-tile { background: rgb(255 255 255 / .08); }
.oui-mark-raised .oui-col-row.is-selected, .oui-mark-bar .oui-col-row.is-selected { box-shadow: inset 4px 0 0 0 color-mix(in srgb, var(--nav-mark) 65%, transparent); }
.oui-mark-raised .oui-cols[data-narrow="1"] .oui-col-row.is-selected, .oui-mark-bar .oui-cols[data-narrow="1"] .oui-col-row.is-selected { box-shadow: none; }
.oui-mark-corner .oui-col-row.is-selected { position: relative; }
.oui-mark-corner .oui-col-row.is-selected::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  border-top: 3px solid var(--nav-mark); border-left: 3px solid var(--nav-mark);
  -webkit-mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); -webkit-mask-composite: source-in;
  mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); mask-composite: intersect;
}
`;var Ip=`/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */
@layer properties;
:root, :host {
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;
  --color-red-50: oklch(97.1% 0.013 17.38);
  --color-red-100: oklch(93.6% 0.032 17.717);
  --color-red-300: oklch(80.8% 0.114 19.571);
  --color-red-400: oklch(70.4% 0.191 22.216);
  --color-red-500: oklch(63.7% 0.237 25.331);
  --color-red-600: oklch(57.7% 0.245 27.325);
  --color-red-700: oklch(50.5% 0.213 27.518);
  --color-red-800: oklch(44.4% 0.177 26.899);
  --color-red-900: oklch(39.6% 0.141 25.723);
  --color-orange-400: oklch(75% 0.183 55.934);
  --color-orange-500: oklch(70.5% 0.213 47.604);
  --color-orange-700: oklch(55.3% 0.195 38.402);
  --color-amber-50: oklch(98.7% 0.022 95.277);
  --color-amber-100: oklch(96.2% 0.059 95.617);
  --color-amber-300: oklch(87.9% 0.169 91.605);
  --color-amber-400: oklch(82.8% 0.189 84.429);
  --color-amber-500: oklch(76.9% 0.188 70.08);
  --color-amber-600: oklch(66.6% 0.179 58.318);
  --color-amber-700: oklch(55.5% 0.163 48.998);
  --color-amber-800: oklch(47.3% 0.137 46.201);
  --color-amber-900: oklch(41.4% 0.112 45.904);
  --color-yellow-100: oklch(97.3% 0.071 103.193);
  --color-yellow-400: oklch(85.2% 0.199 91.936);
  --color-yellow-500: oklch(79.5% 0.184 86.047);
  --color-yellow-600: oklch(68.1% 0.162 75.834);
  --color-yellow-700: oklch(55.4% 0.135 66.442);
  --color-yellow-800: oklch(47.6% 0.114 61.907);
  --color-yellow-900: oklch(42.1% 0.095 57.708);
  --color-green-50: oklch(98.2% 0.018 155.826);
  --color-green-100: oklch(96.2% 0.044 156.743);
  --color-green-300: oklch(87.1% 0.15 154.449);
  --color-green-400: oklch(79.2% 0.209 151.711);
  --color-green-500: oklch(72.3% 0.219 149.579);
  --color-green-600: oklch(62.7% 0.194 149.214);
  --color-green-700: oklch(52.7% 0.154 150.069);
  --color-green-800: oklch(44.8% 0.119 151.328);
  --color-green-900: oklch(39.3% 0.095 152.535);
  --color-emerald-400: oklch(76.5% 0.177 163.223);
  --color-emerald-500: oklch(69.6% 0.17 162.48);
  --color-emerald-600: oklch(59.6% 0.145 163.225);
  --color-teal-400: oklch(77.7% 0.152 181.912);
  --color-teal-500: oklch(70.4% 0.14 182.503);
  --color-teal-600: oklch(60% 0.118 184.704);
  --color-cyan-500: oklch(71.5% 0.143 215.221);
  --color-sky-400: oklch(74.6% 0.16 232.661);
  --color-sky-500: oklch(68.5% 0.169 237.323);
  --color-sky-600: oklch(58.8% 0.158 241.966);
  --color-violet-400: oklch(70.2% 0.183 293.541);
  --color-violet-500: oklch(60.6% 0.25 292.717);
  --color-violet-600: oklch(54.1% 0.281 293.009);
  --color-pink-400: oklch(71.8% 0.202 349.761);
  --color-pink-500: oklch(65.6% 0.241 354.308);
  --color-pink-600: oklch(59.2% 0.249 0.584);
  --color-zinc-800: oklch(27.4% 0.006 286.033);
  --color-black: #000;
  --color-white: #fff;
  --spacing: 0.25rem;
  --container-md: 28rem;
  --container-4xl: 56rem;
  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --text-sm: 0.875rem;
  --text-sm--line-height: calc(1.25 / 0.875);
  --text-base: 1rem;
  --text-base--line-height: calc(1.5 / 1);
  --text-lg: 1.125rem;
  --text-lg--line-height: calc(1.75 / 1.125);
  --text-xl: 1.25rem;
  --text-xl--line-height: calc(1.75 / 1.25);
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --tracking-tight: -0.025em;
  --tracking-normal: 0em;
  --tracking-wide: 0.025em;
  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --animate-spin: spin 1s linear infinite;
  --animate-pulse: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  --default-transition-duration: 150ms;
  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
:where(.oui-r) {
  margin: 0;
  padding: 0;
  border: 0 solid;
  font: inherit;
  color: inherit;
  background: none;
  list-style: none;
  text-decoration: none;
  border-radius: 0;
  text-align: inherit;
}
:where(button.oui-r) {
  text-align: center;
  cursor: pointer;
}
:where(svg.oui-r) {
  display: block;
  flex-shrink: 0;
  vertical-align: middle;
}
:where(label.oui-r) {
  display: block;
}
:where(input.oui-r) {
  width: auto;
}
.oui-part [hidden], .oui-part[hidden] {
  display: none !important;
}
.panel {
  background-color: #fff;
}
.dark .panel {
  background-color: #27272a;
}
.glass .panel, .panel.panel-glass {
  position: relative;
  isolation: isolate;
  background-color: transparent;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.06);
}
.glass .panel::before, .panel.panel-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  background-color: rgb(255 255 255 / 0.5);
  box-shadow: none;
  -webkit-backdrop-filter: blur(16px) saturate(1.5);
  backdrop-filter: blur(16px) saturate(1.5);
}
.dark.glass .panel, .dark .panel.panel-glass {
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);
}
.dark.glass .panel::before, .dark .panel.panel-glass::before {
  background-color: rgb(39 39 42 / 0.45);
  box-shadow: none;
}
.glass .panel.panel-menu::before, .panel.panel-glass.panel-menu::before {
  background-color: rgb(255 255 255 / 0.3);
  -webkit-backdrop-filter: blur(12px) saturate(1.8);
  backdrop-filter: blur(12px) saturate(1.8);
}
.dark.glass .panel.panel-menu::before, .dark .panel.panel-glass.panel-menu::before {
  background-color: rgb(39 39 42 / 0.3);
}
.glass .panel.panel-dialog::before, .panel.panel-glass.panel-dialog::before {
  background-color: rgb(255 255 255 / 0.94);
}
.dark.glass .panel.panel-dialog::before, .dark .panel.panel-glass.panel-dialog::before {
  background-color: rgb(39 39 42 / 0.85);
}
.glass .panel:has(details[open], [aria-expanded="true"]), .panel.panel-glass:has(details[open], [aria-expanded="true"]) {
  z-index: 10;
}
.\\@container\\/step {
  container-type: inline-size;
  container-name: step;
}
.\\@container {
  container-type: inline-size;
}
.pointer-events-none {
  pointer-events: none;
}
.visible {
  visibility: visible;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
}
.sr-only\\! {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip-path: inset(50%) !important;
  white-space: nowrap !important;
  border-width: 0 !important;
}
.absolute {
  position: absolute;
}
.fixed {
  position: fixed;
}
.relative {
  position: relative;
}
.inset-0 {
  inset: 0px;
}
.inset-x-0 {
  inset-inline: 0px;
}
.inset-y-0 {
  inset-block: 0px;
}
.-top-0\\.5 {
  top: calc(var(--spacing) * -0.5);
}
.-top-1 {
  top: calc(var(--spacing) * -1);
}
.-top-1\\.5 {
  top: calc(var(--spacing) * -1.5);
}
.top-0 {
  top: 0px;
}
.top-1\\/2 {
  top: calc(1 / 2 * 100%);
}
.top-2 {
  top: calc(var(--spacing) * 2);
}
.top-4 {
  top: calc(var(--spacing) * 4);
}
.top-6 {
  top: calc(var(--spacing) * 6);
}
.top-\\[9px\\] {
  top: 9px;
}
.top-\\[calc\\(50\\%-1px\\)\\] {
  top: calc(50% - 1px);
}
.-right-0\\.5 {
  right: calc(var(--spacing) * -0.5);
}
.-right-1 {
  right: calc(var(--spacing) * -1);
}
.-right-1\\.5 {
  right: calc(var(--spacing) * -1.5);
}
.right-0 {
  right: 0px;
}
.right-1 {
  right: var(--spacing);
}
.-bottom-0\\.5 {
  bottom: calc(var(--spacing) * -0.5);
}
.-bottom-1 {
  bottom: calc(var(--spacing) * -1);
}
.-bottom-3 {
  bottom: calc(var(--spacing) * -3);
}
.bottom-0 {
  bottom: 0px;
}
.-left-\\[13px\\] {
  left: calc(13px * -1);
}
.left-0 {
  left: 0px;
}
.left-2 {
  left: calc(var(--spacing) * 2);
}
.left-2\\.5 {
  left: calc(var(--spacing) * 2.5);
}
.left-\\[5px\\] {
  left: 5px;
}
.left-\\[21px\\] {
  left: 21px;
}
.z-10 {
  z-index: 10;
}
.order-2 {
  order: 2;
}
.order-last {
  order: 9999;
}
.col-span-3 {
  grid-column: span 3 / span 3;
}
.-mx-1 {
  margin-inline: calc(var(--spacing) * -1);
}
.-mx-5 {
  margin-inline: calc(var(--spacing) * -5);
}
.mx-auto {
  margin-inline: auto;
}
.-my-0\\.5 {
  margin-block: calc(var(--spacing) * -0.5);
}
.-my-1 {
  margin-block: calc(var(--spacing) * -1);
}
.-mt-0\\.5 {
  margin-top: calc(var(--spacing) * -0.5);
}
.-mt-1 {
  margin-top: calc(var(--spacing) * -1);
}
.mt-0\\.5 {
  margin-top: calc(var(--spacing) * 0.5);
}
.mt-1 {
  margin-top: var(--spacing);
}
.mt-1\\.5 {
  margin-top: calc(var(--spacing) * 1.5);
}
.mt-2 {
  margin-top: calc(var(--spacing) * 2);
}
.mt-2\\.5 {
  margin-top: calc(var(--spacing) * 2.5);
}
.mt-3 {
  margin-top: calc(var(--spacing) * 3);
}
.mt-\\[3px\\] {
  margin-top: 3px;
}
.mt-\\[13px\\] {
  margin-top: 13px;
}
.mt-auto {
  margin-top: auto;
}
.-mr-1 {
  margin-right: calc(var(--spacing) * -1);
}
.mr-1 {
  margin-right: var(--spacing);
}
.mr-1\\.5 {
  margin-right: calc(var(--spacing) * 1.5);
}
.mr-auto {
  margin-right: auto;
}
.mb-0\\.5 {
  margin-bottom: calc(var(--spacing) * 0.5);
}
.mb-1 {
  margin-bottom: var(--spacing);
}
.mb-2 {
  margin-bottom: calc(var(--spacing) * 2);
}
.-ml-1 {
  margin-left: calc(var(--spacing) * -1);
}
.ml-1\\.5 {
  margin-left: calc(var(--spacing) * 1.5);
}
.ml-auto {
  margin-left: auto;
}
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.line-clamp-4 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}
.block {
  display: block;
}
.flex {
  display: flex;
}
.grid {
  display: grid;
}
.hidden {
  display: none;
}
.inline-block {
  display: inline-block;
}
.inline-flex {
  display: inline-flex;
}
.inline-grid {
  display: inline-grid;
}
.aspect-square {
  aspect-ratio: 1 / 1;
}
.h-0\\.5 {
  height: calc(var(--spacing) * 0.5);
}
.h-1\\.5 {
  height: calc(var(--spacing) * 1.5);
}
.h-2 {
  height: calc(var(--spacing) * 2);
}
.h-2\\.5 {
  height: calc(var(--spacing) * 2.5);
}
.h-3 {
  height: calc(var(--spacing) * 3);
}
.h-3\\.5 {
  height: calc(var(--spacing) * 3.5);
}
.h-4 {
  height: calc(var(--spacing) * 4);
}
.h-5 {
  height: calc(var(--spacing) * 5);
}
.h-6 {
  height: calc(var(--spacing) * 6);
}
.h-7 {
  height: calc(var(--spacing) * 7);
}
.h-8 {
  height: calc(var(--spacing) * 8);
}
.h-9 {
  height: calc(var(--spacing) * 9);
}
.h-10 {
  height: calc(var(--spacing) * 10);
}
.h-14 {
  height: calc(var(--spacing) * 14);
}
.h-16 {
  height: calc(var(--spacing) * 16);
}
.h-24 {
  height: calc(var(--spacing) * 24);
}
.h-52 {
  height: calc(var(--spacing) * 52);
}
.h-\\[1\\.05rem\\] {
  height: 1.05rem;
}
.h-\\[1\\.125rem\\] {
  height: 1.125rem;
}
.h-\\[17px\\] {
  height: 17px;
}
.h-\\[18px\\] {
  height: 18px;
}
.h-\\[88px\\] {
  height: 88px;
}
.h-\\[calc\\(50\\%\\+5px\\)\\] {
  height: calc(50% + 5px);
}
.h-\\[calc\\(50\\%\\+8px\\)\\] {
  height: calc(50% + 8px);
}
.h-auto {
  height: auto;
}
.h-full {
  height: 100%;
}
.h-px {
  height: 1px;
}
.max-h-\\[min\\(26rem\\,70dvh\\)\\] {
  max-height: min(26rem, 70dvh);
}
.min-h-0 {
  min-height: 0px;
}
.min-h-8 {
  min-height: calc(var(--spacing) * 8);
}
.min-h-9 {
  min-height: calc(var(--spacing) * 9);
}
.min-h-64 {
  min-height: calc(var(--spacing) * 64);
}
.w-0\\.5 {
  width: calc(var(--spacing) * 0.5);
}
.w-1\\.5 {
  width: calc(var(--spacing) * 1.5);
}
.w-2 {
  width: calc(var(--spacing) * 2);
}
.w-2\\.5 {
  width: calc(var(--spacing) * 2.5);
}
.w-3 {
  width: calc(var(--spacing) * 3);
}
.w-3\\.5 {
  width: calc(var(--spacing) * 3.5);
}
.w-4 {
  width: calc(var(--spacing) * 4);
}
.w-5 {
  width: calc(var(--spacing) * 5);
}
.w-6 {
  width: calc(var(--spacing) * 6);
}
.w-7 {
  width: calc(var(--spacing) * 7);
}
.w-8 {
  width: calc(var(--spacing) * 8);
}
.w-9 {
  width: calc(var(--spacing) * 9);
}
.w-10 {
  width: calc(var(--spacing) * 10);
}
.w-14 {
  width: calc(var(--spacing) * 14);
}
.w-16 {
  width: calc(var(--spacing) * 16);
}
.w-32 {
  width: calc(var(--spacing) * 32);
}
.w-\\[5\\.5rem\\] {
  width: 5.5rem;
}
.w-\\[13px\\] {
  width: 13px;
}
.w-\\[17px\\] {
  width: 17px;
}
.w-\\[18px\\] {
  width: 18px;
}
.w-\\[78px\\] {
  width: 78px;
}
.w-full {
  width: 100%;
}
.w-px {
  width: 1px;
}
.max-w-4xl {
  max-width: var(--container-4xl);
}
.max-w-5 {
  max-width: calc(var(--spacing) * 5);
}
.max-w-36 {
  max-width: calc(var(--spacing) * 36);
}
.max-w-48 {
  max-width: calc(var(--spacing) * 48);
}
.max-w-56 {
  max-width: calc(var(--spacing) * 56);
}
.max-w-\\[5\\.75rem\\] {
  max-width: 5.75rem;
}
.max-w-\\[40\\%\\] {
  max-width: 40%;
}
.max-w-\\[45\\%\\] {
  max-width: 45%;
}
.max-w-full {
  max-width: 100%;
}
.max-w-md {
  max-width: var(--container-md);
}
.min-w-0 {
  min-width: 0px;
}
.min-w-3 {
  min-width: calc(var(--spacing) * 3);
}
.min-w-4 {
  min-width: calc(var(--spacing) * 4);
}
.min-w-56 {
  min-width: calc(var(--spacing) * 56);
}
.min-w-\\[1\\.05rem\\] {
  min-width: 1.05rem;
}
.flex-1 {
  flex: 1;
}
.flex-\\[1_0_0\\] {
  flex: 1 0 0;
}
.flex-\\[1_1_12rem\\] {
  flex: 1 1 12rem;
}
.flex-\\[3_1_0\\] {
  flex: 3 1 0;
}
.flex-\\[7_1_0\\] {
  flex: 7 1 0;
}
.shrink-0 {
  flex-shrink: 0;
}
.grow {
  flex-grow: 1;
}
.basis-40 {
  flex-basis: calc(var(--spacing) * 40);
}
.basis-48 {
  flex-basis: calc(var(--spacing) * 48);
}
.basis-\\[4\\.75rem\\] {
  flex-basis: 4.75rem;
}
.basis-\\[11rem\\] {
  flex-basis: 11rem;
}
.basis-\\[19rem\\] {
  flex-basis: 19rem;
}
.basis-full {
  flex-basis: 100%;
}
.-translate-y-1\\/2 {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.-rotate-90 {
  rotate: calc(90deg * -1);
}
.rotate-180 {
  rotate: 180deg;
}
.transform {
  transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,);
}
.animate-pulse {
  animation: var(--animate-pulse);
}
.animate-spin {
  animation: var(--animate-spin);
}
.cursor-pointer {
  cursor: pointer;
}
.resize {
  resize: both;
}
.scrollbar-thin {
  scrollbar-width: thin;
}
.list-none {
  list-style-type: none;
}
.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}
.grid-cols-\\[minmax\\(0\\,1fr\\)_5rem\\] {
  grid-template-columns: minmax(0,1fr) 5rem;
}
.grid-cols-\\[minmax\\(0\\,1fr\\)_minmax\\(9rem\\,34\\%\\)_minmax\\(0\\,1fr\\)\\] {
  grid-template-columns: minmax(0,1fr) minmax(9rem,34%) minmax(0,1fr);
}
.grid-cols-\\[minmax\\(0\\,1fr\\)_minmax\\(12rem\\,38\\%\\)_minmax\\(0\\,1fr\\)\\] {
  grid-template-columns: minmax(0,1fr) minmax(12rem,38%) minmax(0,1fr);
}
.grid-cols-\\[repeat\\(auto-fill\\,minmax\\(8\\.5rem\\,1fr\\)\\)\\] {
  grid-template-columns: repeat(auto-fill,minmax(8.5rem,1fr));
}
.grid-cols-\\[repeat\\(auto-fill\\,minmax\\(72px\\,1fr\\)\\)\\] {
  grid-template-columns: repeat(auto-fill,minmax(72px,1fr));
}
.grid-rows-\\[1fr_auto_1fr\\] {
  grid-template-rows: 1fr auto 1fr;
}
.flex-col {
  flex-direction: column;
}
.flex-nowrap\\! {
  flex-wrap: nowrap !important;
}
.flex-wrap {
  flex-wrap: wrap;
}
.place-items-center {
  place-items: center;
}
.content-center {
  align-content: center;
}
.content-start {
  align-content: flex-start;
}
.items-baseline {
  align-items: baseline;
}
.items-center {
  align-items: center;
}
.items-end {
  align-items: flex-end;
}
.items-start {
  align-items: flex-start;
}
.items-stretch {
  align-items: stretch;
}
.justify-between {
  justify-content: space-between;
}
.justify-center {
  justify-content: center;
}
.justify-end {
  justify-content: flex-end;
}
.justify-evenly {
  justify-content: space-evenly;
}
.justify-items-center {
  justify-items: center;
}
.gap-0\\.5 {
  gap: calc(var(--spacing) * 0.5);
}
.gap-1 {
  gap: var(--spacing);
}
.gap-1\\.5 {
  gap: calc(var(--spacing) * 1.5);
}
.gap-2 {
  gap: calc(var(--spacing) * 2);
}
.gap-2\\.5 {
  gap: calc(var(--spacing) * 2.5);
}
.gap-3 {
  gap: calc(var(--spacing) * 3);
}
.gap-4 {
  gap: calc(var(--spacing) * 4);
}
:where(.space-y-0\\.5 > :not(:last-child)) {
  --tw-space-y-reverse: 0;
  margin-block-start: calc(calc(var(--spacing) * 0.5) * var(--tw-space-y-reverse));
  margin-block-end: calc(calc(var(--spacing) * 0.5) * calc(1 - var(--tw-space-y-reverse)));
}
:where(.space-y-2 > :not(:last-child)) {
  --tw-space-y-reverse: 0;
  margin-block-start: calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));
  margin-block-end: calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)));
}
:where(.space-y-4 > :not(:last-child)) {
  --tw-space-y-reverse: 0;
  margin-block-start: calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));
  margin-block-end: calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)));
}
:where(.space-y-5 > :not(:last-child)) {
  --tw-space-y-reverse: 0;
  margin-block-start: calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));
  margin-block-end: calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)));
}
.gap-x-1\\.5 {
  column-gap: calc(var(--spacing) * 1.5);
}
.gap-x-2 {
  column-gap: calc(var(--spacing) * 2);
}
.gap-x-2\\.5 {
  column-gap: calc(var(--spacing) * 2.5);
}
.gap-x-3 {
  column-gap: calc(var(--spacing) * 3);
}
.gap-x-4 {
  column-gap: calc(var(--spacing) * 4);
}
.gap-x-6 {
  column-gap: calc(var(--spacing) * 6);
}
.gap-x-7 {
  column-gap: calc(var(--spacing) * 7);
}
.gap-x-8 {
  column-gap: calc(var(--spacing) * 8);
}
:where(.space-x-3 > :not(:last-child)) {
  --tw-space-x-reverse: 0;
  margin-inline-start: calc(calc(var(--spacing) * 3) * var(--tw-space-x-reverse));
  margin-inline-end: calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-x-reverse)));
}
.gap-y-0\\.5 {
  row-gap: calc(var(--spacing) * 0.5);
}
.gap-y-1 {
  row-gap: var(--spacing);
}
.gap-y-1\\.5 {
  row-gap: calc(var(--spacing) * 1.5);
}
.gap-y-2 {
  row-gap: calc(var(--spacing) * 2);
}
.gap-y-2\\.5 {
  row-gap: calc(var(--spacing) * 2.5);
}
.gap-y-3 {
  row-gap: calc(var(--spacing) * 3);
}
.gap-y-4 {
  row-gap: calc(var(--spacing) * 4);
}
:where(.divide-x > :not(:last-child)) {
  --tw-divide-x-reverse: 0;
  border-inline-style: var(--tw-border-style);
  border-inline-start-width: calc(1px * var(--tw-divide-x-reverse));
  border-inline-end-width: calc(1px * calc(1 - var(--tw-divide-x-reverse)));
}
:where(.divide-y > :not(:last-child)) {
  --tw-divide-y-reverse: 0;
  border-bottom-style: var(--tw-border-style);
  border-top-style: var(--tw-border-style);
  border-top-width: calc(1px * var(--tw-divide-y-reverse));
  border-bottom-width: calc(1px * calc(1 - var(--tw-divide-y-reverse)));
}
:where(.divide-black\\/10 > :not(:last-child)) {
  border-color: color-mix(in srgb, #000 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-black) 10%, transparent);
  }
}
:where(.divide-gray-200 > :not(:last-child)) {
  border-color: #e4e4e7;
}
:where(.divide-gray-200\\/70 > :not(:last-child)) {
  border-color: color-mix(in oklab, #e4e4e7 70%, transparent);
}
.self-center {
  align-self: center;
}
.self-end {
  align-self: flex-end;
}
.self-start {
  align-self: flex-start;
}
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.overflow-hidden {
  overflow: hidden;
}
.overflow-visible {
  overflow: visible;
}
.overflow-x-auto {
  overflow-x: auto;
}
.overflow-y-auto {
  overflow-y: auto;
}
.rounded {
  border-radius: 0.25rem;
}
.rounded-2xl {
  border-radius: var(--radius-2xl);
}
.rounded-\\[3px\\] {
  border-radius: 3px;
}
.rounded-\\[4px\\] {
  border-radius: 4px;
}
.rounded-full {
  border-radius: calc(infinity * 1px);
}
.rounded-lg {
  border-radius: var(--radius-lg);
}
.rounded-md {
  border-radius: var(--radius-md);
}
.rounded-sm {
  border-radius: var(--radius-sm);
}
.rounded-xl {
  border-radius: var(--radius-xl);
}
.rounded-t-2xl {
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
}
.rounded-t-xl {
  border-top-left-radius: var(--radius-xl);
  border-top-right-radius: var(--radius-xl);
}
.rounded-tl {
  border-top-left-radius: 0.25rem;
}
.border {
  border-style: var(--tw-border-style);
  border-width: 1px;
}
.border-2 {
  border-style: var(--tw-border-style);
  border-width: 2px;
}
.border-4 {
  border-style: var(--tw-border-style);
  border-width: 4px;
}
.border-b {
  border-bottom-style: var(--tw-border-style);
  border-bottom-width: 1px;
}
.border-l {
  border-left-style: var(--tw-border-style);
  border-left-width: 1px;
}
.border-dashed {
  --tw-border-style: dashed;
  border-style: dashed;
}
.border-black\\/\\[0\\.06\\] {
  border-color: color-mix(in srgb, #000 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-black) 6%, transparent);
  }
}
.border-blue-200 {
  border-color: rgb(var(--accent-200));
}
.border-gray-100 {
  border-color: #f4f4f5;
}
.border-gray-200 {
  border-color: #e4e4e7;
}
.border-gray-200\\/80 {
  border-color: color-mix(in oklab, #e4e4e7 80%, transparent);
}
.border-gray-300 {
  border-color: #d4d4d8;
}
.border-gray-400\\/70 {
  border-color: color-mix(in oklab, #a1a1aa 70%, transparent);
}
.border-transparent {
  border-color: transparent;
}
.border-t-blue-600 {
  border-top-color: rgb(var(--accent-600));
}
.bg-\\[rgb\\(var\\(--accent-safe\\,22_163_74\\)\\)\\] {
  background-color: rgb(var(--accent-safe,22 163 74));
}
.bg-amber-50 {
  background-color: var(--color-amber-50);
}
.bg-amber-100 {
  background-color: var(--color-amber-100);
}
.bg-amber-500 {
  background-color: var(--color-amber-500);
}
.bg-amber-500\\/15 {
  background-color: color-mix(in srgb, oklch(76.9% 0.188 70.08) 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-amber-500) 15%, transparent);
  }
}
.bg-black\\/5 {
  background-color: color-mix(in srgb, #000 5%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 5%, transparent);
  }
}
.bg-black\\/\\[0\\.03\\] {
  background-color: color-mix(in srgb, #000 3%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 3%, transparent);
  }
}
.bg-black\\/\\[0\\.04\\] {
  background-color: color-mix(in srgb, #000 4%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 4%, transparent);
  }
}
.bg-black\\/\\[0\\.06\\] {
  background-color: color-mix(in srgb, #000 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 6%, transparent);
  }
}
.bg-blue-50 {
  background-color: rgb(var(--accent-50));
}
.bg-blue-100 {
  background-color: rgb(var(--accent-100));
}
.bg-blue-400 {
  background-color: rgb(var(--accent-400));
}
.bg-blue-500 {
  background-color: rgb(var(--accent-500));
}
.bg-blue-500\\/8 {
  background-color: rgb(var(--accent-500));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-500)) 8%, transparent);
  }
}
.bg-blue-500\\/10 {
  background-color: rgb(var(--accent-500));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-500)) 10%, transparent);
  }
}
.bg-blue-500\\/12 {
  background-color: rgb(var(--accent-500));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-500)) 12%, transparent);
  }
}
.bg-blue-600 {
  background-color: rgb(var(--accent-600));
}
.bg-cyan-500 {
  background-color: var(--color-cyan-500);
}
.bg-emerald-500\\/12 {
  background-color: color-mix(in srgb, oklch(69.6% 0.17 162.48) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-emerald-500) 12%, transparent);
  }
}
.bg-gray-100 {
  background-color: #f4f4f5;
}
.bg-gray-100\\/60 {
  background-color: color-mix(in oklab, #f4f4f5 60%, transparent);
}
.bg-gray-100\\/70 {
  background-color: color-mix(in oklab, #f4f4f5 70%, transparent);
}
.bg-gray-100\\/80 {
  background-color: color-mix(in oklab, #f4f4f5 80%, transparent);
}
.bg-gray-200 {
  background-color: #e4e4e7;
}
.bg-gray-200\\/50 {
  background-color: color-mix(in oklab, #e4e4e7 50%, transparent);
}
.bg-gray-200\\/70 {
  background-color: color-mix(in oklab, #e4e4e7 70%, transparent);
}
.bg-gray-200\\/80 {
  background-color: color-mix(in oklab, #e4e4e7 80%, transparent);
}
.bg-gray-300 {
  background-color: #d4d4d8;
}
.bg-gray-400 {
  background-color: #a1a1aa;
}
.bg-gray-500\\/10 {
  background-color: color-mix(in oklab, #71717a 10%, transparent);
}
.bg-green-50 {
  background-color: var(--color-green-50);
}
.bg-green-100 {
  background-color: var(--color-green-100);
}
.bg-green-500 {
  background-color: var(--color-green-500);
}
.bg-green-500\\/12 {
  background-color: color-mix(in srgb, oklch(72.3% 0.219 149.579) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-500) 12%, transparent);
  }
}
.bg-green-600 {
  background-color: var(--color-green-600);
}
.bg-green-600\\/15 {
  background-color: color-mix(in srgb, oklch(62.7% 0.194 149.214) 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-600) 15%, transparent);
  }
}
.bg-orange-500\\/12 {
  background-color: color-mix(in srgb, oklch(70.5% 0.213 47.604) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-orange-500) 12%, transparent);
  }
}
.bg-pink-500\\/12 {
  background-color: color-mix(in srgb, oklch(65.6% 0.241 354.308) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-pink-500) 12%, transparent);
  }
}
.bg-red-50 {
  background-color: var(--color-red-50);
}
.bg-red-100 {
  background-color: var(--color-red-100);
}
.bg-red-500 {
  background-color: var(--color-red-500);
}
.bg-red-500\\/12 {
  background-color: color-mix(in srgb, oklch(63.7% 0.237 25.331) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-red-500) 12%, transparent);
  }
}
.bg-red-500\\/15 {
  background-color: color-mix(in srgb, oklch(63.7% 0.237 25.331) 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-red-500) 15%, transparent);
  }
}
.bg-red-600 {
  background-color: var(--color-red-600);
}
.bg-sky-500\\/12 {
  background-color: color-mix(in srgb, oklch(68.5% 0.169 237.323) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-sky-500) 12%, transparent);
  }
}
.bg-teal-500\\/12 {
  background-color: color-mix(in srgb, oklch(70.4% 0.14 182.503) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-teal-500) 12%, transparent);
  }
}
.bg-transparent {
  background-color: transparent;
}
.bg-violet-500 {
  background-color: var(--color-violet-500);
}
.bg-violet-500\\/12 {
  background-color: color-mix(in srgb, oklch(60.6% 0.25 292.717) 12%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-violet-500) 12%, transparent);
  }
}
.bg-white {
  background-color: var(--color-white);
}
.bg-yellow-100 {
  background-color: var(--color-yellow-100);
}
.bg-yellow-500\\/15 {
  background-color: color-mix(in srgb, oklch(79.5% 0.184 86.047) 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-yellow-500) 15%, transparent);
  }
}
.bg-yellow-600 {
  background-color: var(--color-yellow-600);
}
.stroke-black\\/10 {
  stroke: color-mix(in srgb, #000 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    stroke: color-mix(in oklab, var(--color-black) 10%, transparent);
  }
}
.object-contain {
  object-fit: contain;
}
.object-cover {
  object-fit: cover;
}
.p-0\\.5 {
  padding: calc(var(--spacing) * 0.5);
}
.p-1 {
  padding: var(--spacing);
}
.p-1\\.5 {
  padding: calc(var(--spacing) * 1.5);
}
.p-2 {
  padding: calc(var(--spacing) * 2);
}
.p-3 {
  padding: calc(var(--spacing) * 3);
}
.p-4 {
  padding: calc(var(--spacing) * 4);
}
.p-px {
  padding: 1px;
}
.px-1 {
  padding-inline: var(--spacing);
}
.px-1\\.5 {
  padding-inline: calc(var(--spacing) * 1.5);
}
.px-1\\.5\\! {
  padding-inline: calc(var(--spacing) * 1.5) !important;
}
.px-2 {
  padding-inline: calc(var(--spacing) * 2);
}
.px-2\\! {
  padding-inline: calc(var(--spacing) * 2) !important;
}
.px-2\\.5 {
  padding-inline: calc(var(--spacing) * 2.5);
}
.px-3 {
  padding-inline: calc(var(--spacing) * 3);
}
.px-4 {
  padding-inline: calc(var(--spacing) * 4);
}
.py-0\\! {
  padding-block: 0px !important;
}
.py-0\\.5 {
  padding-block: calc(var(--spacing) * 0.5);
}
.py-1 {
  padding-block: var(--spacing);
}
.py-1\\.5 {
  padding-block: calc(var(--spacing) * 1.5);
}
.py-2 {
  padding-block: calc(var(--spacing) * 2);
}
.py-2\\.5 {
  padding-block: calc(var(--spacing) * 2.5);
}
.py-3 {
  padding-block: calc(var(--spacing) * 3);
}
.py-6 {
  padding-block: calc(var(--spacing) * 6);
}
.py-8 {
  padding-block: calc(var(--spacing) * 8);
}
.py-12 {
  padding-block: calc(var(--spacing) * 12);
}
.py-14 {
  padding-block: calc(var(--spacing) * 14);
}
.py-px {
  padding-block: 1px;
}
.pt-2 {
  padding-top: calc(var(--spacing) * 2);
}
.pt-3\\.5 {
  padding-top: calc(var(--spacing) * 3.5);
}
.pr-2 {
  padding-right: calc(var(--spacing) * 2);
}
.pr-9\\! {
  padding-right: calc(var(--spacing) * 9) !important;
}
.pb-1\\.5 {
  padding-bottom: calc(var(--spacing) * 1.5);
}
.pb-2 {
  padding-bottom: calc(var(--spacing) * 2);
}
.pl-2 {
  padding-left: calc(var(--spacing) * 2);
}
.pl-3 {
  padding-left: calc(var(--spacing) * 3);
}
.pl-5 {
  padding-left: calc(var(--spacing) * 5);
}
.pl-8 {
  padding-left: calc(var(--spacing) * 8);
}
.pl-11 {
  padding-left: calc(var(--spacing) * 11);
}
.pl-\\[4\\.5rem\\] {
  padding-left: 4.5rem;
}
.pl-\\[34px\\] {
  padding-left: 34px;
}
.pl-\\[52px\\] {
  padding-left: 52px;
}
.text-center {
  text-align: center;
}
.text-left {
  text-align: left;
}
.text-right {
  text-align: right;
}
.align-bottom {
  vertical-align: bottom;
}
.font-mono {
  font-family: var(--font-mono);
}
.font-mono\\! {
  font-family: var(--font-mono) !important;
}
.text-base {
  font-size: var(--text-base);
  line-height: var(--tw-leading, var(--text-base--line-height));
}
.text-lg {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
}
.text-sm {
  font-size: var(--text-sm);
  line-height: var(--tw-leading, var(--text-sm--line-height));
}
.text-xl {
  font-size: var(--text-xl);
  line-height: var(--tw-leading, var(--text-xl--line-height));
}
.text-xs {
  font-size: var(--text-xs);
  line-height: var(--tw-leading, var(--text-xs--line-height));
}
.text-\\[10px\\] {
  font-size: 10px;
}
.text-\\[10px\\]\\! {
  font-size: 10px !important;
}
.text-\\[11px\\] {
  font-size: 11px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.leading-4 {
  --tw-leading: calc(var(--spacing) * 4);
  line-height: calc(var(--spacing) * 4);
}
.leading-5 {
  --tw-leading: calc(var(--spacing) * 5);
  line-height: calc(var(--spacing) * 5);
}
.leading-6 {
  --tw-leading: calc(var(--spacing) * 6);
  line-height: calc(var(--spacing) * 6);
}
.leading-\\[1\\.34\\] {
  --tw-leading: 1.34;
  line-height: 1.34;
}
.leading-\\[1\\.125rem\\] {
  --tw-leading: 1.125rem;
  line-height: 1.125rem;
}
.leading-\\[1\\.40625rem\\] {
  --tw-leading: 1.40625rem;
  line-height: 1.40625rem;
}
.leading-\\[14px\\] {
  --tw-leading: 14px;
  line-height: 14px;
}
.leading-none {
  --tw-leading: 1;
  line-height: 1;
}
.leading-snug {
  --tw-leading: var(--leading-snug);
  line-height: var(--leading-snug);
}
.leading-tight {
  --tw-leading: var(--leading-tight);
  line-height: var(--leading-tight);
}
.font-bold {
  --tw-font-weight: var(--font-weight-bold);
  font-weight: var(--font-weight-bold);
}
.font-medium {
  --tw-font-weight: var(--font-weight-medium);
  font-weight: var(--font-weight-medium);
}
.font-normal {
  --tw-font-weight: var(--font-weight-normal);
  font-weight: var(--font-weight-normal);
}
.font-semibold {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.tracking-normal {
  --tw-tracking: var(--tracking-normal);
  letter-spacing: var(--tracking-normal);
}
.tracking-tight {
  --tw-tracking: var(--tracking-tight);
  letter-spacing: var(--tracking-tight);
}
.tracking-wide {
  --tw-tracking: var(--tracking-wide);
  letter-spacing: var(--tracking-wide);
}
.break-words {
  overflow-wrap: break-word;
}
.wrap-anywhere {
  overflow-wrap: anywhere;
}
.wrap-break-word {
  overflow-wrap: break-word;
}
.break-all {
  word-break: break-all;
}
.hyphens-auto {
  -webkit-hyphens: auto;
  hyphens: auto;
}
.whitespace-normal {
  white-space: normal;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.text-\\[rgb\\(var\\(--accent-safe\\,22_163_74\\)\\)\\] {
  color: rgb(var(--accent-safe,22 163 74));
}
.text-amber-500 {
  color: var(--color-amber-500);
}
.text-amber-600 {
  color: var(--color-amber-600);
}
.text-amber-700 {
  color: var(--color-amber-700);
}
.text-amber-800 {
  color: var(--color-amber-800);
}
.text-blue-500 {
  color: rgb(var(--accent-500));
}
.text-blue-600 {
  color: rgb(var(--accent-600));
}
.text-blue-700 {
  color: rgb(var(--accent-700));
}
.text-blue-800 {
  color: rgb(var(--accent-800));
}
.text-cyan-500 {
  color: var(--color-cyan-500);
}
.text-emerald-600 {
  color: var(--color-emerald-600);
}
.text-gray-400 {
  color: #a1a1aa;
}
.text-gray-500 {
  color: #71717a;
}
.text-gray-600 {
  color: #52525b;
}
.text-gray-700 {
  color: #3f3f46;
}
.text-gray-800 {
  color: #27272a;
}
.text-gray-900 {
  color: #18181b;
}
.text-green-500 {
  color: var(--color-green-500);
}
.text-green-600 {
  color: var(--color-green-600);
}
.text-green-700 {
  color: var(--color-green-700);
}
.text-green-800 {
  color: var(--color-green-800);
}
.text-on-accent {
  color: rgb(var(--accent-on));
}
.text-onaccent {
  color: rgb(var(--accent-on));
}
.text-orange-700 {
  color: var(--color-orange-700);
}
.text-pink-600 {
  color: var(--color-pink-600);
}
.text-red-500 {
  color: var(--color-red-500);
}
.text-red-600 {
  color: var(--color-red-600);
}
.text-red-700 {
  color: var(--color-red-700);
}
.text-red-800 {
  color: var(--color-red-800);
}
.text-sky-600 {
  color: var(--color-sky-600);
}
.text-teal-600 {
  color: var(--color-teal-600);
}
.text-violet-500 {
  color: var(--color-violet-500);
}
.text-violet-600 {
  color: var(--color-violet-600);
}
.text-white {
  color: var(--color-white);
}
.text-yellow-700 {
  color: var(--color-yellow-700);
}
.text-yellow-800 {
  color: var(--color-yellow-800);
}
.normal-case {
  text-transform: none;
}
.uppercase {
  text-transform: uppercase;
}
.tabular-nums {
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,);
}
.placeholder-gray-400::placeholder {
  color: #a1a1aa;
}
.opacity-0 {
  opacity: 0%;
}
.opacity-50 {
  opacity: 50%;
}
.opacity-55 {
  opacity: 55%;
}
.opacity-60 {
  opacity: 60%;
}
.opacity-70 {
  opacity: 70%;
}
.opacity-100 {
  opacity: 100%;
}
.shadow {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-\\[inset_3px_0_0_0_rgb\\(var\\(--accent-500\\)\\)\\] {
  --tw-shadow: inset 3px 0 0 0 var(--tw-shadow-color, rgb(var(--accent-500)));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-sm {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-xs {
  --tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.05));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring-1 {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring-2 {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring-blue-500 {
  --tw-ring-color: rgb(var(--accent-500));
}
.ring-gray-300 {
  --tw-ring-color: #d4d4d8;
}
.ring-white {
  --tw-ring-color: var(--color-white);
}
.outline-hidden {
  --tw-outline-style: none;
  outline-style: none;
  @media (forced-colors: active) {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}
.outline {
  outline-style: var(--tw-outline-style);
  outline-width: 1px;
}
.grayscale {
  --tw-grayscale: grayscale(100%);
  filter: var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,);
}
.filter {
  filter: var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,);
}
.transition-\\[d\\] {
  transition-property: d;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[height\\] {
  transition-property: height;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[stroke-dashoffset\\] {
  transition-property: stroke-dashoffset;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\] {
  transition-property: width;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-all {
  transition-property: all;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-colors {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-transform {
  transition-property: transform, translate, scale, rotate;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.duration-200 {
  --tw-duration: 200ms;
  transition-duration: 200ms;
}
.duration-300 {
  --tw-duration: 300ms;
  transition-duration: 300ms;
}
.duration-500 {
  --tw-duration: 500ms;
  transition-duration: 500ms;
}
.ease-out {
  --tw-ease: var(--ease-out);
  transition-timing-function: var(--ease-out);
}
.outline-none {
  --tw-outline-style: none;
  outline-style: none;
}
.select-none {
  -webkit-user-select: none;
  user-select: none;
}
.ring-inset {
  --tw-ring-inset: inset;
}
.group-open\\/fold\\:rotate-90:is(:where(.group\\/fold):is([open], :popover-open, :open) *) {
  rotate: 90deg;
}
.group-focus-within\\:opacity-100:is(:where(.group):focus-within *) {
  opacity: 100%;
}
@media (hover: hover) {
  .group-hover\\:opacity-100:is(:where(.group):hover *) {
    opacity: 100%;
  }
  .group-hover\\/pt\\:bg-gray-200:is(:where(.group\\/pt):hover *) {
    background-color: #e4e4e7;
  }
}
.group-has-checked\\/sw\\:bg-green-600\\/15:is(:where(.group\\/sw):has(:checked) *) {
  background-color: color-mix(in srgb, oklch(62.7% 0.194 149.214) 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-600) 15%, transparent);
  }
}
.group-has-checked\\/sw\\:text-green-600:is(:where(.group\\/sw):has(:checked) *) {
  color: var(--color-green-600);
}
.group-aria-selected\\/step\\:bg-blue-500\\!:is(:where(.group\\/step)[aria-selected="true"] *) {
  background-color: rgb(var(--accent-500)) !important;
}
.group-aria-selected\\/step\\:text-on-accent:is(:where(.group\\/step)[aria-selected="true"] *) {
  color: rgb(var(--accent-on));
}
.group-aria-selected\\/tab\\:text-gray-900:is(:where(.group\\/tab)[aria-selected="true"] *) {
  color: #18181b;
}
.group-aria-selected\\/tab\\:opacity-100:is(:where(.group\\/tab)[aria-selected="true"] *) {
  opacity: 100%;
}
.group-data-done\\/step\\:bg-green-600\\!:is(:where(.group\\/step)[data-done] *) {
  background-color: var(--color-green-600) !important;
}
.group-data-done\\/step\\:text-white:is(:where(.group\\/step)[data-done] *) {
  color: var(--color-white);
}
@media (hover: hover) {
  .hover\\:bg-black\\/5:hover {
    background-color: color-mix(in srgb, #000 5%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-black\\/5:hover {
      background-color: color-mix(in oklab, var(--color-black) 5%, transparent);
    }
  }
  .hover\\:bg-black\\/\\[0\\.03\\]:hover {
    background-color: color-mix(in srgb, #000 3%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-black\\/\\[0\\.03\\]:hover {
      background-color: color-mix(in oklab, var(--color-black) 3%, transparent);
    }
  }
  .hover\\:bg-black\\/\\[0\\.04\\]:hover {
    background-color: color-mix(in srgb, #000 4%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-black\\/\\[0\\.04\\]:hover {
      background-color: color-mix(in oklab, var(--color-black) 4%, transparent);
    }
  }
  .hover\\:bg-black\\/\\[0\\.06\\]:hover {
    background-color: color-mix(in srgb, #000 6%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-black\\/\\[0\\.06\\]:hover {
      background-color: color-mix(in oklab, var(--color-black) 6%, transparent);
    }
  }
  .hover\\:bg-blue-200\\/70:hover {
    background-color: rgb(var(--accent-200));
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-blue-200\\/70:hover {
      background-color: color-mix(in oklab, rgb(var(--accent-200)) 70%, transparent);
    }
  }
  .hover\\:bg-blue-700:hover {
    background-color: rgb(var(--accent-700));
  }
  .hover\\:bg-gray-100:hover {
    background-color: #f4f4f5;
  }
  .hover\\:bg-gray-200:hover {
    background-color: #e4e4e7;
  }
  .hover\\:bg-gray-200\\/60:hover {
    background-color: color-mix(in oklab, #e4e4e7 60%, transparent);
  }
  .hover\\:bg-gray-200\\/70:hover {
    background-color: color-mix(in oklab, #e4e4e7 70%, transparent);
  }
  .hover\\:bg-green-700:hover {
    background-color: var(--color-green-700);
  }
  .hover\\:bg-red-700:hover {
    background-color: var(--color-red-700);
  }
  .hover\\:bg-white\\/60:hover {
    background-color: color-mix(in srgb, #fff 60%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .hover\\:bg-white\\/60:hover {
      background-color: color-mix(in oklab, var(--color-white) 60%, transparent);
    }
  }
  .hover\\:bg-yellow-700:hover {
    background-color: var(--color-yellow-700);
  }
  .hover\\:text-gray-900:hover {
    color: #18181b;
  }
  .hover\\:opacity-100:hover {
    opacity: 100%;
  }
}
.focus\\:ring-2:focus {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.focus\\:ring-blue-500:focus {
  --tw-ring-color: rgb(var(--accent-500));
}
.focus\\:outline-hidden:focus {
  --tw-outline-style: none;
  outline-style: none;
  @media (forced-colors: active) {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}
.focus\\:outline-none:focus {
  --tw-outline-style: none;
  outline-style: none;
}
.focus-visible\\:ring-2:focus-visible {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.focus-visible\\:ring-blue-500:focus-visible {
  --tw-ring-color: rgb(var(--accent-500));
}
.focus-visible\\:ring-gray-500:focus-visible {
  --tw-ring-color: #71717a;
}
.focus-visible\\:ring-green-500:focus-visible {
  --tw-ring-color: var(--color-green-500);
}
.focus-visible\\:ring-red-500:focus-visible {
  --tw-ring-color: var(--color-red-500);
}
.focus-visible\\:ring-yellow-500:focus-visible {
  --tw-ring-color: var(--color-yellow-500);
}
.focus-visible\\:ring-offset-2:focus-visible {
  --tw-ring-offset-width: 2px;
  --tw-ring-offset-shadow: var(--tw-ring-inset,) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
}
.focus-visible\\:ring-inset:focus-visible {
  --tw-ring-inset: inset;
}
.disabled\\:cursor-not-allowed:disabled {
  cursor: not-allowed;
}
.disabled\\:opacity-50:disabled {
  opacity: 50%;
}
.has-checked\\:border-blue-400:has(:checked) {
  border-color: rgb(var(--accent-400));
}
.has-checked\\:bg-blue-50:has(:checked) {
  background-color: rgb(var(--accent-50));
}
.has-focus-visible\\:ring-2:has(:focus-visible) {
  --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.has-focus-visible\\:ring-blue-500:has(:focus-visible) {
  --tw-ring-color: rgb(var(--accent-500));
}
.aria-selected\\:bg-white[aria-selected="true"] {
  background-color: var(--color-white);
}
.aria-selected\\:bg-white\\/80[aria-selected="true"] {
  background-color: color-mix(in srgb, #fff 80%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 80%, transparent);
  }
}
.aria-selected\\:font-semibold[aria-selected="true"] {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.aria-selected\\:text-blue-600[aria-selected="true"] {
  color: rgb(var(--accent-600));
}
.aria-selected\\:text-gray-900[aria-selected="true"] {
  color: #18181b;
}
@media (prefers-reduced-motion: reduce) {
  .motion-reduce\\:animate-none {
    animation: none;
  }
  .motion-reduce\\:transition-none {
    transition-property: none;
  }
}
@media (width < 64rem) {
  .max-lg\\:w-full {
    width: 100%;
  }
}
@media (width < 40rem) {
  .max-sm\\:hidden {
    display: none;
  }
  .max-sm\\:w-24 {
    width: calc(var(--spacing) * 24);
  }
  .max-sm\\:grow {
    flex-grow: 1;
  }
  .max-sm\\:flex-col-reverse {
    flex-direction: column-reverse;
  }
  .max-sm\\:rounded-t-xl {
    border-top-left-radius: var(--radius-xl);
    border-top-right-radius: var(--radius-xl);
  }
  .max-sm\\:px-3 {
    padding-inline: calc(var(--spacing) * 3);
  }
  .max-sm\\:px-4 {
    padding-inline: calc(var(--spacing) * 4);
  }
  .max-sm\\:has-aria-\\[selected\\=false\\]\\:hidden:has([aria-selected="false"]) {
    display: none;
  }
}
@media (width >= 40rem) {
  .sm\\:hidden {
    display: none;
  }
  .sm\\:w-56 {
    width: calc(var(--spacing) * 56);
  }
  .sm\\:flex-col {
    flex-direction: column;
  }
  .sm\\:flex-row-reverse {
    flex-direction: row-reverse;
  }
  .sm\\:justify-end {
    justify-content: flex-end;
  }
  .sm\\:gap-2\\.5 {
    gap: calc(var(--spacing) * 2.5);
  }
  .sm\\:rounded-l-xl {
    border-top-left-radius: var(--radius-xl);
    border-bottom-left-radius: var(--radius-xl);
  }
  .sm\\:rounded-r-xl {
    border-top-right-radius: var(--radius-xl);
    border-bottom-right-radius: var(--radius-xl);
  }
  .sm\\:py-5 {
    padding-block: calc(var(--spacing) * 5);
  }
}
@media (width >= 64rem) {
  .lg\\:order-1 {
    order: 1;
  }
  .lg\\:order-2 {
    order: 2;
  }
  .lg\\:order-3 {
    order: 3;
  }
  .lg\\:flex-1 {
    flex: 1;
  }
}
@container (width >= 24rem) {
  .\\@sm\\:w-\\[92px\\] {
    width: 92px;
  }
  .\\@sm\\:text-xs {
    font-size: var(--text-xs);
    line-height: var(--tw-leading, var(--text-xs--line-height));
  }
  .\\@sm\\:text-\\[11px\\] {
    font-size: 11px;
  }
}
@container (width >= 28rem) {
  .\\@md\\:col-span-2 {
    grid-column: span 2 / span 2;
  }
  .\\@md\\:mx-auto {
    margin-inline: auto;
  }
  .\\@md\\:mt-0 {
    margin-top: 0px;
  }
  .\\@md\\:block {
    display: block;
  }
  .\\@md\\:grid {
    display: grid;
  }
  .\\@md\\:w-24 {
    width: calc(var(--spacing) * 24);
  }
  .\\@md\\:w-auto {
    width: auto;
  }
  .\\@md\\:w-fit {
    width: fit-content;
  }
  .\\@md\\:max-w-48 {
    max-width: calc(var(--spacing) * 48);
  }
  .\\@md\\:max-w-52 {
    max-width: calc(var(--spacing) * 52);
  }
  .\\@md\\:max-w-full {
    max-width: 100%;
  }
  .\\@md\\:flex-1 {
    flex: 1;
  }
  .\\@md\\:shrink-0 {
    flex-shrink: 0;
  }
  .\\@md\\:basis-0 {
    flex-basis: 0px;
  }
  .\\@md\\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .\\@md\\:grid-cols-\\[auto_clamp\\(1rem\\,22cqi_-_4\\.5rem\\,8rem\\)_minmax\\(0\\,1fr\\)\\] {
    grid-template-columns: auto clamp(1rem, 22cqi - 4.5rem, 8rem) minmax(0,1fr);
  }
  .\\@md\\:grid-cols-\\[auto_minmax\\(1rem\\,1fr\\)_auto_minmax\\(1\\.5rem\\,1fr\\)_minmax\\(0\\,max-content\\)_minmax\\(1\\.5rem\\,1fr\\)_auto\\] {
    grid-template-columns: auto minmax(1rem,1fr) auto minmax(1.5rem,1fr) minmax(0,max-content) minmax(1.5rem,1fr) auto;
  }
  .\\@md\\:grid-cols-\\[minmax\\(0\\,1fr\\)_5rem_7rem\\] {
    grid-template-columns: minmax(0,1fr) 5rem 7rem;
  }
  .\\@md\\:grid-cols-\\[minmax\\(0\\,1fr\\)_clamp\\(1rem\\,22cqi_-_4\\.5rem\\,8rem\\)_auto_clamp\\(1rem\\,22cqi_-_4\\.5rem\\,8rem\\)_minmax\\(0\\,1fr\\)\\] {
    grid-template-columns: minmax(0,1fr) clamp(1rem, 22cqi - 4.5rem, 8rem) auto clamp(1rem, 22cqi - 4.5rem, 8rem) minmax(0,1fr);
  }
  .\\@md\\:grid-cols-\\[repeat\\(auto-fill\\,minmax\\(96px\\,1fr\\)\\)\\] {
    grid-template-columns: repeat(auto-fill,minmax(96px,1fr));
  }
  .\\@md\\:flex-row {
    flex-direction: row;
  }
  .\\@md\\:flex-nowrap {
    flex-wrap: nowrap;
  }
  .\\@md\\:justify-start {
    justify-content: flex-start;
  }
  .\\@md\\:gap-1\\.5 {
    gap: calc(var(--spacing) * 1.5);
  }
  .\\@md\\:gap-2\\.5 {
    gap: calc(var(--spacing) * 2.5);
  }
  .\\@md\\:py-0 {
    padding-block: 0px;
  }
  .\\@md\\:pl-0 {
    padding-left: 0px;
  }
  .\\@md\\:text-left {
    text-align: left;
  }
  .\\@md\\:text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }
  .\\@md\\:text-xs {
    font-size: var(--text-xs);
    line-height: var(--tw-leading, var(--text-xs--line-height));
  }
}
@container (width >= 32rem) {
  .\\@min-\\[32rem\\]\\:h-\\[calc\\(50\\%\\+5px\\)\\] {
    height: calc(50% + 5px);
  }
  .\\@min-\\[32rem\\]\\:h-\\[calc\\(50\\%\\+8px\\)\\] {
    height: calc(50% + 8px);
  }
  .\\@min-\\[32rem\\]\\:basis-0 {
    flex-basis: 0px;
  }
  .\\@min-\\[32rem\\]\\:flex-row {
    flex-direction: row;
  }
  .\\@min-\\[32rem\\]\\:items-start {
    align-items: flex-start;
  }
  .\\@min-\\[32rem\\]\\:gap-2 {
    gap: calc(var(--spacing) * 2);
  }
  .\\@min-\\[32rem\\]\\:pt-3\\.5 {
    padding-top: calc(var(--spacing) * 3.5);
  }
}
@container (width >= 36rem) {
  .\\@min-\\[36rem\\]\\:grid {
    display: grid;
  }
  .\\@min-\\[36rem\\]\\:hidden {
    display: none;
  }
  .\\@xl\\:block {
    display: block;
  }
  .\\@xl\\:grid-cols-\\[minmax\\(0\\,1fr\\)_5rem_7rem\\] {
    grid-template-columns: minmax(0,1fr) 5rem 7rem;
  }
}
@container (width >= 42rem) {
  .\\@2xl\\:basis-96 {
    flex-basis: calc(var(--spacing) * 96);
  }
  .\\@2xl\\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .\\@2xl\\:gap-3 {
    gap: calc(var(--spacing) * 3);
  }
}
@container (width >= 56rem) {
  .\\@4xl\\:block {
    display: block;
  }
  .\\@4xl\\:flex {
    display: flex;
  }
  .\\@4xl\\:hidden {
    display: none;
  }
  .\\@4xl\\:grid-cols-\\[minmax\\(0\\,1fr\\)_8rem_6rem_8rem_9rem\\] {
    grid-template-columns: minmax(0,1fr) 8rem 6rem 8rem 9rem;
  }
  .\\@4xl\\:grid-cols-\\[minmax\\(0\\,1fr\\)_minmax\\(0\\,14rem\\)_7rem_6rem_8rem\\] {
    grid-template-columns: minmax(0,1fr) minmax(0,14rem) 7rem 6rem 8rem;
  }
}
:where(.dark\\:divide-white\\/10:is(.dark *) > :not(:last-child)) {
  border-color: color-mix(in srgb, #fff 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 10%, transparent);
  }
}
:where(.dark\\:divide-white\\/\\[0\\.07\\]:is(.dark *) > :not(:last-child)) {
  border-color: color-mix(in srgb, #fff 7.000000000000001%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 7.000000000000001%, transparent);
  }
}
.dark\\:border-blue-800:is(.dark *) {
  border-color: rgb(var(--accent-800));
}
.dark\\:border-gray-700\\/70:is(.dark *) {
  border-color: color-mix(in oklab, #3f3f46 70%, transparent);
}
.dark\\:border-white\\/5:is(.dark *) {
  border-color: color-mix(in srgb, #fff 5%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 5%, transparent);
  }
}
.dark\\:border-white\\/10:is(.dark *) {
  border-color: color-mix(in srgb, #fff 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 10%, transparent);
  }
}
.dark\\:border-white\\/20:is(.dark *) {
  border-color: color-mix(in srgb, #fff 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 20%, transparent);
  }
}
.dark\\:border-white\\/25:is(.dark *) {
  border-color: color-mix(in srgb, #fff 25%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 25%, transparent);
  }
}
.dark\\:border-white\\/\\[0\\.07\\]:is(.dark *) {
  border-color: color-mix(in srgb, #fff 7.000000000000001%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-white) 7.000000000000001%, transparent);
  }
}
.dark\\:border-t-blue-400:is(.dark *) {
  border-top-color: rgb(var(--accent-400));
}
.dark\\:bg-amber-900\\/20:is(.dark *) {
  background-color: color-mix(in srgb, oklch(41.4% 0.112 45.904) 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-amber-900) 20%, transparent);
  }
}
.dark\\:bg-amber-900\\/40:is(.dark *) {
  background-color: color-mix(in srgb, oklch(41.4% 0.112 45.904) 40%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-amber-900) 40%, transparent);
  }
}
.dark\\:bg-blue-400:is(.dark *) {
  background-color: rgb(var(--accent-400));
}
.dark\\:bg-blue-400\\/10:is(.dark *) {
  background-color: rgb(var(--accent-400));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-400)) 10%, transparent);
  }
}
.dark\\:bg-blue-500\\/20:is(.dark *) {
  background-color: rgb(var(--accent-500));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-500)) 20%, transparent);
  }
}
.dark\\:bg-blue-500\\/20\\!:is(.dark *) {
  background-color: rgb(var(--accent-500)) !important;
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-500)) 20%, transparent) !important;
  }
}
.dark\\:bg-blue-600:is(.dark *) {
  background-color: rgb(var(--accent-600));
}
.dark\\:bg-blue-900\\/20:is(.dark *) {
  background-color: rgb(var(--accent-900));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-900)) 20%, transparent);
  }
}
.dark\\:bg-blue-900\\/30:is(.dark *) {
  background-color: rgb(var(--accent-900));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-900)) 30%, transparent);
  }
}
.dark\\:bg-gray-500:is(.dark *) {
  background-color: #71717a;
}
.dark\\:bg-gray-700:is(.dark *) {
  background-color: #3f3f46;
}
.dark\\:bg-gray-700\\/60:is(.dark *) {
  background-color: color-mix(in oklab, #3f3f46 60%, transparent);
}
.dark\\:bg-gray-700\\/70:is(.dark *) {
  background-color: color-mix(in oklab, #3f3f46 70%, transparent);
}
.dark\\:bg-gray-800:is(.dark *) {
  background-color: #27272a;
}
.dark\\:bg-gray-900\\/30:is(.dark *) {
  background-color: color-mix(in oklab, #18181b 30%, transparent);
}
.dark\\:bg-gray-900\\/40:is(.dark *) {
  background-color: color-mix(in oklab, #18181b 40%, transparent);
}
.dark\\:bg-gray-900\\/50:is(.dark *) {
  background-color: color-mix(in oklab, #18181b 50%, transparent);
}
.dark\\:bg-green-900\\/20:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.3% 0.095 152.535) 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-900) 20%, transparent);
  }
}
.dark\\:bg-green-900\\/30:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.3% 0.095 152.535) 30%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-900) 30%, transparent);
  }
}
.dark\\:bg-green-900\\/40:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.3% 0.095 152.535) 40%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-green-900) 40%, transparent);
  }
}
.dark\\:bg-red-900\\/20:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.6% 0.141 25.723) 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-red-900) 20%, transparent);
  }
}
.dark\\:bg-red-900\\/30:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.6% 0.141 25.723) 30%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-red-900) 30%, transparent);
  }
}
.dark\\:bg-red-900\\/40:is(.dark *) {
  background-color: color-mix(in srgb, oklch(39.6% 0.141 25.723) 40%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-red-900) 40%, transparent);
  }
}
.dark\\:bg-white\\/5:is(.dark *) {
  background-color: color-mix(in srgb, #fff 5%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 5%, transparent);
  }
}
.dark\\:bg-white\\/10:is(.dark *) {
  background-color: color-mix(in srgb, #fff 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
  }
}
.dark\\:bg-white\\/15:is(.dark *) {
  background-color: color-mix(in srgb, #fff 15%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 15%, transparent);
  }
}
.dark\\:bg-white\\/20:is(.dark *) {
  background-color: color-mix(in srgb, #fff 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 20%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.03\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 3%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 3%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.04\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 4%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 4%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.05\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 5%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 5%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.06\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 6%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.07\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 7.000000000000001%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 7.000000000000001%, transparent);
  }
}
.dark\\:bg-white\\/\\[0\\.08\\]:is(.dark *) {
  background-color: color-mix(in srgb, #fff 8%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 8%, transparent);
  }
}
.dark\\:bg-yellow-900\\/30:is(.dark *) {
  background-color: color-mix(in srgb, oklch(42.1% 0.095 57.708) 30%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-yellow-900) 30%, transparent);
  }
}
.dark\\:stroke-white\\/10:is(.dark *) {
  stroke: color-mix(in srgb, #fff 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    stroke: color-mix(in oklab, var(--color-white) 10%, transparent);
  }
}
.dark\\:text-amber-300:is(.dark *) {
  color: var(--color-amber-300);
}
.dark\\:text-amber-400:is(.dark *) {
  color: var(--color-amber-400);
}
.dark\\:text-blue-300:is(.dark *) {
  color: rgb(var(--accent-300));
}
.dark\\:text-blue-300\\!:is(.dark *) {
  color: rgb(var(--accent-300)) !important;
}
.dark\\:text-blue-400:is(.dark *) {
  color: rgb(var(--accent-400));
}
.dark\\:text-emerald-400:is(.dark *) {
  color: var(--color-emerald-400);
}
.dark\\:text-gray-100:is(.dark *) {
  color: #f4f4f5;
}
.dark\\:text-gray-200:is(.dark *) {
  color: #e4e4e7;
}
.dark\\:text-gray-300:is(.dark *) {
  color: #d4d4d8;
}
.dark\\:text-gray-400:is(.dark *) {
  color: #a1a1aa;
}
.dark\\:text-gray-500:is(.dark *) {
  color: #71717a;
}
.dark\\:text-green-300:is(.dark *) {
  color: var(--color-green-300);
}
.dark\\:text-green-400:is(.dark *) {
  color: var(--color-green-400);
}
.dark\\:text-green-500:is(.dark *) {
  color: var(--color-green-500);
}
.dark\\:text-orange-400:is(.dark *) {
  color: var(--color-orange-400);
}
.dark\\:text-pink-400:is(.dark *) {
  color: var(--color-pink-400);
}
.dark\\:text-red-300:is(.dark *) {
  color: var(--color-red-300);
}
.dark\\:text-red-400:is(.dark *) {
  color: var(--color-red-400);
}
.dark\\:text-sky-400:is(.dark *) {
  color: var(--color-sky-400);
}
.dark\\:text-teal-400:is(.dark *) {
  color: var(--color-teal-400);
}
.dark\\:text-violet-400:is(.dark *) {
  color: var(--color-violet-400);
}
.dark\\:text-white:is(.dark *) {
  color: var(--color-white);
}
.dark\\:text-yellow-400:is(.dark *) {
  color: var(--color-yellow-400);
}
.dark\\:ring-gray-600:is(.dark *) {
  --tw-ring-color: #52525b;
}
.dark\\:ring-zinc-800:is(.dark *) {
  --tw-ring-color: var(--color-zinc-800);
}
@media (hover: hover) {
  .dark\\:group-hover\\/pt\\:bg-white\\/\\[0\\.12\\]:is(.dark *):is(:where(.group\\/pt):hover *) {
    background-color: color-mix(in srgb, #fff 12%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:group-hover\\/pt\\:bg-white\\/\\[0\\.12\\]:is(.dark *):is(:where(.group\\/pt):hover *) {
      background-color: color-mix(in oklab, var(--color-white) 12%, transparent);
    }
  }
}
.dark\\:group-has-checked\\/sw\\:text-green-400:is(.dark *):is(:where(.group\\/sw):has(:checked) *) {
  color: var(--color-green-400);
}
.dark\\:group-aria-selected\\/tab\\:text-white:is(.dark *):is(:where(.group\\/tab)[aria-selected="true"] *) {
  color: var(--color-white);
}
@media (hover: hover) {
  .dark\\:hover\\:bg-blue-900\\/50:is(.dark *):hover {
    background-color: rgb(var(--accent-900));
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:hover\\:bg-blue-900\\/50:is(.dark *):hover {
      background-color: color-mix(in oklab, rgb(var(--accent-900)) 50%, transparent);
    }
  }
  .dark\\:hover\\:bg-gray-600:is(.dark *):hover {
    background-color: #52525b;
  }
  .dark\\:hover\\:bg-gray-700:is(.dark *):hover {
    background-color: #3f3f46;
  }
  .dark\\:hover\\:bg-white\\/5:is(.dark *):hover {
    background-color: color-mix(in srgb, #fff 5%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:hover\\:bg-white\\/5:is(.dark *):hover {
      background-color: color-mix(in oklab, var(--color-white) 5%, transparent);
    }
  }
  .dark\\:hover\\:bg-white\\/10:is(.dark *):hover {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:hover\\:bg-white\\/10:is(.dark *):hover {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:hover\\:bg-white\\/\\[0\\.04\\]:is(.dark *):hover {
    background-color: color-mix(in srgb, #fff 4%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:hover\\:bg-white\\/\\[0\\.04\\]:is(.dark *):hover {
      background-color: color-mix(in oklab, var(--color-white) 4%, transparent);
    }
  }
  .dark\\:hover\\:bg-white\\/\\[0\\.06\\]:is(.dark *):hover {
    background-color: color-mix(in srgb, #fff 6%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:hover\\:bg-white\\/\\[0\\.06\\]:is(.dark *):hover {
      background-color: color-mix(in oklab, var(--color-white) 6%, transparent);
    }
  }
  .dark\\:hover\\:text-white:is(.dark *):hover {
    color: var(--color-white);
  }
}
.dark\\:focus-visible\\:ring-offset-gray-800:is(.dark *):focus-visible {
  --tw-ring-offset-color: #27272a;
}
.dark\\:has-checked\\:border-blue-600:is(.dark *):has(:checked) {
  border-color: rgb(var(--accent-600));
}
.dark\\:has-checked\\:bg-blue-900\\/20:is(.dark *):has(:checked) {
  background-color: rgb(var(--accent-900));
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, rgb(var(--accent-900)) 20%, transparent);
  }
}
.dark\\:aria-selected\\:bg-gray-800:is(.dark *)[aria-selected="true"] {
  background-color: #27272a;
}
.dark\\:aria-selected\\:bg-gray-800\\/80:is(.dark *)[aria-selected="true"] {
  background-color: color-mix(in oklab, #27272a 80%, transparent);
}
.dark\\:aria-selected\\:text-blue-400:is(.dark *)[aria-selected="true"] {
  color: rgb(var(--accent-400));
}
.dark\\:aria-selected\\:text-white:is(.dark *)[aria-selected="true"] {
  color: var(--color-white);
}
.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker {
  display: none;
}
@media (hover:none) {
  .\\[\\@media\\(hover\\:none\\)\\]\\:opacity-100 {
    opacity: 100%;
  }
}
.oui-part {
  line-height: 1.5;
}
.oui-dialog-box {
  width: min(34rem, calc(100vw - 1rem));
  max-height: calc(100dvh - 1rem);
  padding: 0;
  border: 0;
  border-radius: 1rem;
  color: var(--oui-text);
  background: #fff;
  overflow: auto;
}
dialog.oui-dialog-box {
  margin: auto;
}
.oui-dialog-box:not(.oui-dialog-shown) {
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);
}
.oui-dialog-box.oui-dialog-wide {
  width: min(46rem, calc(100vw - 1rem));
}
.dark .oui-dialog-box {
  background: #27272a;
}
.oui-dialog-box::backdrop {
  background: rgb(0 0 0 / .4);
  backdrop-filter: blur(4px);
}
.oui-dialog-box > form {
  margin: 0;
}
.oui-dialog-shown {
  margin-inline: auto;
  max-width: 100%;
  max-height: none;
  overflow: visible;
  box-shadow: 0 0 0 1px rgb(var(--accent-500) / .35);
}
@media (width < 40rem) {
  .oui-dialog-box:not(.oui-dialog-shown) {
    width: 100vw;
    max-width: none;
    height: 100dvh;
    max-height: none;
    border-radius: 0;
  }
  .oui-dialog-box:not(.oui-dialog-shown) > form {
    min-height: 100%;
    display: flex;
    flex-direction: column;
  }
  .oui-dialog-box:not(.oui-dialog-shown) > form > .oui-stack, .oui-dialog-box:not(.oui-dialog-shown) > form > .oui-tabs-panels {
    flex: 1;
  }
}
.oui-more, .oui-bell {
  display: inline-block;
}
.oui-more > .oui-menu-panel {
  min-width: 13rem;
  padding: .375rem;
}
.oui-more > .oui-menu-panel > * + * {
  margin-top: 0;
}
.oui-bell > .oui-menu-panel {
  width: min(24rem, calc(100vw - 2rem));
}
.oui-part .oui-tabs-panels > * {
  margin-top: 0;
}
@property --tw-translate-x {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-y {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-z {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-rotate-x {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-y {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-z {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-x {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-y {
  syntax: "*";
  inherits: false;
}
@property --tw-space-y-reverse {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-space-x-reverse {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-divide-x-reverse {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-divide-y-reverse {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-leading {
  syntax: "*";
  inherits: false;
}
@property --tw-font-weight {
  syntax: "*";
  inherits: false;
}
@property --tw-tracking {
  syntax: "*";
  inherits: false;
}
@property --tw-ordinal {
  syntax: "*";
  inherits: false;
}
@property --tw-slashed-zero {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-figure {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-ring-inset {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}
@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false;
}
@property --tw-duration {
  syntax: "*";
  inherits: false;
}
@property --tw-ease {
  syntax: "*";
  inherits: false;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}
@layer properties {
  @supports ((-webkit-hyphens: none) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
    *, ::before, ::after, ::backdrop {
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-translate-z: 0;
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-space-y-reverse: 0;
      --tw-space-x-reverse: 0;
      --tw-divide-x-reverse: 0;
      --tw-border-style: solid;
      --tw-divide-y-reverse: 0;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-tracking: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-duration: initial;
      --tw-ease: initial;
    }
  }
}
`;var Fp=`// What One UI's cards, pictures and dialogs need at run time, with no build
// step: the lines of the maps and of the mainboard, tabs, dialogs and their
// steps, values that are copied or covered, and what the server answers.
const all = (sel, root) => Array.from(root.querySelectorAll(sel));
const svgEl = (doc, tag, attrs) => {
    const e = doc.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
    return e;
};
const f1 = (n) => n.toFixed(1);

// ------------------------------------------------------------ lines

// A way map (data-way-links: [{ from, to, state }]): from the right edge of
// a point to the left edge of the next one's picture, as they stand.
const WIRE = {
    ok: 'text-green-600', warning: 'text-amber-500', error: 'text-red-500', busy: 'text-blue-500', off: 'text-gray-400 dark:text-gray-500',
};
function drawWays(map) {
    const o = map.getBoundingClientRect();
    if (!o.width) return;
    const points = all('[data-point]', map);
    const at = (id) => points.find((p) => p.dataset.point === id);
    map.querySelector(':scope > svg').replaceChildren(...JSON.parse(map.dataset.wayLinks).flatMap((l) => {
        const a = at(l.from);
        const b = at(l.to);
        if (!a || !b) return [];
        const g = a.querySelector('[data-glyph]').getBoundingClientRect();
        const w = a.querySelector('[data-words]').getBoundingClientRect();
        const t = b.querySelector('[data-glyph]').getBoundingClientRect();
        const x1 = (w.left >= g.right - 1 && w.width ? w.right + 6 : g.right) - o.left;
        const y1 = g.top + g.height / 2 - o.top;
        const x2 = t.left - o.left;
        const y2 = t.top + t.height / 2 - o.top;
        const m = (x1 + x2) / 2;
        return [svgEl(map.ownerDocument, 'path', {
            d: \`M\${f1(x1)} \${f1(y1)}C\${f1(m)} \${f1(y1)} \${f1(m)} \${f1(y2)} \${f1(x2)} \${f1(y2)}\`,
            stroke: 'currentColor', 'stroke-width': 2, 'stroke-dasharray': l.state === 'off' ? '5 5' : null, class: WIRE[l.state] || WIRE.off,
        })];
    }));
}

// The mainboard: a stub from each name, the names of one place gathered on
// an upright line, and from it one line to the place in the drawing (in its
// own 120 x 120).
const PLACES = { cpu: [49.5, 36], igpu: [49.5, 43], port: [20, 98], slot: [38, 69.5], nvme: [38, 82.5], ram: [93, 38], sata: [77, 107] };
function drawBoard(box) {
    const b = box.getBoundingClientRect();
    const p = box.querySelector('[data-board-pic]').getBoundingClientRect();
    if (!b.width || !p.width) return;
    const groups = {};
    for (const n of all('[data-board-at]', box)) {
        const r = n.getBoundingClientRect();
        const left = r.left < p.left;
        const g = groups[n.dataset.boardAt] || (groups[n.dataset.boardAt] = { left, rows: [] });
        g.rows.push({ x: (left ? r.right + 6 : r.left - 6) - b.left, y: r.top + 10 - b.top });
    }
    const doc = box.ownerDocument;
    box.querySelector('[data-board-lines]').replaceChildren(...Object.entries(groups).map(([at, { left, rows }]) => {
        const x = left ? p.left - b.left - 4 : p.right - b.left + 4;
        const ys = rows.map((r) => r.y);
        const top = Math.min(...ys);
        const foot = Math.max(...ys);
        const tx = p.left - b.left + (PLACES[at][0] / 120) * p.width;
        const ty = p.top - b.top + (PLACES[at][1] / 120) * p.height;
        const from = Math.min(foot, Math.max(top, ty));
        const g = svgEl(doc, 'g', {});
        g.append(
            svgEl(doc, 'path', {
                opacity: 0.75,
                d: \`\${rows.map((r) => \`M\${f1(r.x)} \${f1(r.y)}H\${f1(x)}\`).join('')}\${foot > top ? \`M\${f1(x)} \${f1(top)}V\${f1(foot)}\` : ''}M\${f1(x)} \${f1(from)}L\${f1(tx)} \${f1(ty)}\`,
            }),
            svgEl(doc, 'circle', { cx: f1(tx), cy: f1(ty), r: 3, fill: 'currentColor', stroke: 'none' }),
        );
        return g;
    }));
}

export function drawLines(root) {
    all('[data-way-links]', root).forEach(drawWays);
    all('[data-board-wide]', root).forEach(drawBoard);
}

// ------------------------------------------------------------ menus

// What an open menu or bell shows, on the screen whole: under its button,
// its right edge at the button's, moved in where the screen ends, above it
// where there is no room below. Fixed, so no card cuts it off.
const MENUS = 'details.oui-more[open], details.oui-bell[open]';
export function placeMenus(doc) {
    for (const m of all(MENUS, doc)) {
        const s = m.querySelector('summary').getBoundingClientRect();
        const p = m.querySelector('.oui-menu-panel');
        const { innerWidth: w, innerHeight: h } = doc.defaultView;
        Object.assign(p.style, { position: 'fixed', inset: '0 auto auto 0', margin: '0', maxHeight: \`\${h - 16}px\`, overflowY: 'auto' });
        // Where 0, 0 is: a box with a filter around it (glass) moves it.
        const o = p.getBoundingClientRect();
        const x = Math.max(8, Math.min(w - 8 - o.width, s.right - o.width));
        const below = s.bottom + 6 + o.height <= h - 8 || s.top < h - s.bottom;
        const y = below ? Math.min(s.bottom + 6, Math.max(8, h - 8 - o.height)) : Math.max(8, s.top - 6 - o.height);
        p.style.left = \`\${x - o.left}px\`;
        p.style.top = \`\${y - o.top}px\`;
    }
}

// ------------------------------------------------------------ tabs

// The tab opened, its panel shown and the others beside it hidden.
export function openTab(tab) {
    const list = tab.closest('[role="tablist"]');
    const doc = tab.ownerDocument;
    const tabs = all('[role="tab"]', list);
    tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        if (on) t.removeAttribute('tabindex'); else t.tabIndex = -1;
        const panel = doc.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
    });
    if (list.hasAttribute('data-part-steps')) showStep(list, tabs, tabs.indexOf(tab));
    drawLines(doc);
}

// A dialog in steps: those done are marked, Back from the second on, the
// button that sends only at the last.
function showStep(list, tabs, at) {
    const form = list.closest('form');
    const last = at >= tabs.length - 1;
    tabs.forEach((t, i) => t.toggleAttribute('data-done', i < at));
    form.querySelector('[data-step-back]').hidden = at === 0;
    form.querySelector('[data-step-next]').hidden = last;
    form.querySelector('button[type="submit"]').hidden = !last;
    for (const n of all('[data-entered]', form)) {
        const f = form.elements[n.dataset.entered];
        const box = f && f.type === 'checkbox';
        const one = f && f.value !== undefined && !box ? f.value : '';
        // A choice by its name, not by the value the server gets.
        const radio = one && f.length && !f.options ? Array.from(f).find((r) => r.checked).closest('label') : null;
        const chosen = f && f.selectedOptions ? f.selectedOptions[0] && f.selectedOptions[0].textContent
            : radio ? (radio.querySelector('.font-semibold') || radio).textContent.trim() : null;
        n.textContent = box ? (f.checked ? '\u2713' : '\u2014') : chosen || one || '\u2014';
    }
}

// ------------------------------------------------------------ the server

const pick = (data, path) => (path === '.' ? data : path.split('.').reduce((v, k) => (v == null ? v : v[k]), data));
const words = (v) => (v == null ? '\u2014' : typeof v === 'number' ? v.toLocaleString() : String(v));
const CORNER = { ok: 'ok', warning: 'warn', error: 'error', busy: 'busy', unknown: 'warn', quiet: 'stop' };

// A part filled with what was answered: each value by its field (data-key),
// a ring by its own (data-ring), the state of a page's head by "state".
function fillPart(part, data) {
    if (data == null) return;
    for (const n of all('[data-key]', part)) {
        const v = pick(data, n.dataset.key);
        if (v !== undefined) n.textContent = v === null && /^(finding|so)$/.test(n.dataset.key) ? '' : words(v);
    }
    for (const n of all('[data-ring]', part)) {
        const v = Number(pick(data, n.dataset.ring));
        const arc = all('circle', n)[1];
        if (pick(data, n.dataset.ring) == null || Number.isNaN(v) || !arc) continue;
        const pct = Math.max(0, Math.min(100, v));
        arc.setAttribute('stroke-dashoffset', String(Number(arc.getAttribute('stroke-dasharray')) * (1 - pct / 100)));
        arc.classList.remove('text-blue-500', 'text-amber-500', 'text-red-500');
        arc.classList.add(pct >= 95 ? 'text-red-500' : pct >= 85 ? 'text-amber-500' : 'text-blue-500');
        const text = n.querySelector('svg + span');
        if (text) (text.firstElementChild || text).textContent = \`\${Math.round(v)}%\`;
    }
    const looks = all('[data-look]', part);
    if (looks.length && CORNER[data.state]) {
        part.dataset.ouiState = CORNER[data.state];
        if (looks.length > 1) looks.forEach((n) => { n.hidden = n.dataset.look !== data.state; });
    }
}

// ------------------------------------------------------------ the page

async function copy(text, doc) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        // No clipboard over plain http: the old way.
        const t = doc.createElement('textarea');
        t.value = text;
        t.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        doc.body.append(t);
        t.select();
        const ok = doc.execCommand('copy');
        t.remove();
        return ok;
    }
}

export function watchParts(doc) {
    const close = (d) => { if (d) d.close(); };
    doc.addEventListener('click', async (e) => {
        const on = (sel) => e.target.closest(sel);
        // A menu closes on a click beside it, and once an entry is picked.
        for (const m of all(MENUS, doc)) {
            if (!m.contains(e.target) || on('.oui-menu-panel [role="menuitem"], .oui-menu-panel [data-goto]')) m.open = false;
        }
        const tab = on('[data-part-tabs] [role="tab"]');
        if (tab) { openTab(tab); return; }
        const opens = on('[data-open-dialog]');
        if (opens) {
            const name = opens.dataset.openDialog;
            const same = (root) => root && all('dialog[data-dialog]', root).find((d) => d.dataset.dialog === name);
            const d = same(opens.closest('[data-page]')) || same(doc);
            if (!d || d.open) return;
            const first = d.querySelector('[data-part-steps] [role="tab"]');
            if (first) openTab(first);
            d.showModal();
            drawLines(d);
            return;
        }
        const dialog = on('dialog[data-dialog]');
        if (dialog && (on('[data-dialog-close]') || e.target === dialog)) { close(dialog); return; }
        // The steps: Next once what is asked here is filled in; a step done
        // can be gone back to.
        const steps = dialog && dialog.querySelector('[data-part-steps]');
        if (steps) {
            const tabs = all('[role="tab"]', steps);
            const at = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
            const to = on('[data-step-next]') ? at + 1 : on('[data-step-back]') ? at - 1
                : on('[data-step-to]') ? Number(on('[data-step-to]').dataset.stepTo) - 1 : tabs.indexOf(on('[role="tab"]'));
            if (tabs[to] && (to < at || to === at + 1)) {
                const here = doc.getElementById(tabs[at].getAttribute('aria-controls'));
                if (to < at || all('input, select, textarea', here).every((f) => f.reportValidity())) openTab(tabs[to]);
                return;
            }
        }
        const copies = on('[data-copy]');
        if (copies) {
            const box = copies.closest('[data-copied]');
            const says = box.querySelector('[aria-live]');
            const ok = await copy(copies.dataset.copy, doc);
            says.textContent = ok ? box.dataset.copied : box.dataset.copyFailed;
            says.classList.remove('sr-only', 'opacity-0');
            setTimeout(() => { says.textContent = ''; }, 2000);
            return;
        }
        const eye = on('[data-secret] button');
        if (eye) {
            const box = eye.closest('[data-secret]');
            const shown = box.dataset.secret !== 'shown';
            box.dataset.secret = shown ? 'shown' : 'hidden';
            box.firstElementChild.textContent = shown ? box.dataset.value : '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022';
            eye.setAttribute('aria-pressed', String(shown));
            eye.title = shown ? box.dataset.hide : box.dataset.show;
            eye.setAttribute('aria-label', [eye.title, box.dataset.what].filter(Boolean).join(': '));
        }
    });
    doc.addEventListener('keydown', (e) => {
        const tab = e.target.closest && e.target.closest('[data-part-tabs] [role="tab"]');
        const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (tab && by) {
            const tabs = all('[role="tab"]', tab.closest('[role="tablist"]'));
            const next = tabs[(tabs.indexOf(tab) + by + tabs.length) % tabs.length];
            e.preventDefault();
            openTab(next);
            next.focus();
        } else if (e.key === 'Escape') {
            for (const m of all(MENUS, doc)) m.open = false;
        } else if (e.key === 'Enter' && e.target.matches('dialog input') && e.target.form) {
            // Enter in a step goes on, it does not send what is not asked yet.
            const next = e.target.form.querySelector('[data-step-next]');
            if (next && !next.hidden) { e.preventDefault(); next.click(); }
        }
    });
    // An open menu is put in its place; what was new in a bell has been seen.
    doc.addEventListener('toggle', (e) => {
        if (!e.target.matches(MENUS)) return;
        placeMenus(doc);
        const n = e.target.matches('.oui-bell') && e.target.querySelector('[data-new]');
        if (n) n.remove();
    }, true);
    const follow = () => placeMenus(doc);
    doc.addEventListener('scroll', follow, true);
    window.addEventListener('resize', follow);
    // The page's own script tells what was answered and what was sent.
    doc.addEventListener('oui-fill', (e) => fillPart(e.target, e.detail));
    doc.addEventListener('oui-sent', (e) => close(e.target.closest('dialog[data-dialog]')));

    const again = new ResizeObserver(() => requestAnimationFrame(() => drawLines(doc)));
    for (const n of all('[data-way-links], [data-board-wide]', doc)) again.observe(n);
    drawLines(doc);
}
`;var li=e=>{let a=new Set,r={};for(let o of e.pages){let n=String(o.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",i=n;for(let s=2;a.has(i);s+=1)i=`${n}-${s}`;a.add(i),r[o.id]=i}return r},zp=()=>["One UI by ",w("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),w("br"),"Designed by ",w("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Il=(e,a,r=0,o=null)=>{let n=De[e.type];if(!n)return null;let i=d=>e.slots&&e.slots[d]||[],s=d=>a.edit?{"data-slot":`${e.id}:${d}`,"data-empty":n.slots[d].empty,class:n.slots[d].optional?"oui-optional":null}:{},l=(d,u)=>[d,u].filter(Boolean).join(" ")||null,c={attrs:d=>a.edit?{...d,"data-bid":e.id,"data-type":e.type}:d,slot:(d,u,m)=>{let p=i(d);if(!p.length&&n.slots[d].optional&&!a.edit)return null;let g=s(d);return w(u,{...m,...g,class:l(m&&m.class,g.class)},p.map((f,h)=>Il(f,a,h,e.type)))},container:(d,u,m)=>{let p=s(d);return w(u,c.attrs({...m,...p,class:l(m&&m.class,p.class)}),i(d).map((g,f)=>Il(g,a,f,e.type)))},icon:d=>d?pt(Lt(d)):null,fieldId:d=>{let u=`f-${String(d||"field").replace(/[^\w-]+/g,"-")}`,m=u;for(let p=2;a.ids.has(m);p+=1)m=`${u}-${p}`;return a.ids.add(m),m},pageSlug:d=>a.slugs[d]||null,pageNamed:d=>d&&a.titles[d.toLowerCase()]||void 0,t:a.t,parent:o,id:e.id,index:r,blocks:i,edit:!!a.edit};return n.render({...n.props,...e.props},c)},Hp=(e,a,r)=>w("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:r,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((o,n)=>Il(o,a,n))),tx=(e,a,r)=>{let o=l=>w("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===r?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&pt(Lt(l.icon)),w("span",null,l.title)),n=e.pages.filter(l=>!l.section),i=[...new Set(e.pages.filter(l=>l.section).map(l=>l.section))],s=lx[Xp(e)];return w("nav",{class:`oui-nav${s}`,"aria-label":a.t("Pages")},n.map(o),i.map(l=>[w("div",{class:"oui-nav-section"},l),e.pages.filter(c=>c.section===l).map(o)]))},qp=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],jp={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen",Close:"Schlie\xDFen",Back:"Zur\xFCck",Next:"Weiter",Steps:"Schritte",Change:"\xC4ndern",Copy:"Kopieren",Copied:"Kopiert","Press Ctrl+C":"Dr\xFCck Strg+C",Show:"Anzeigen",Hide:"Verbergen",Name:"Name",Size:"Gr\xF6\xDFe",Changed:"Ge\xE4ndert","Your data":"Deine Daten",Protection:"Schutz","very fast":"sehr schnell",fast:"schnell",normal:"normal",slower:"langsamer",slow:"langsam"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler",Close:"Fermer",Back:"Retour",Next:"Suivant",Steps:"\xC9tapes",Change:"Modifier",Copy:"Copier",Copied:"Copi\xE9","Press Ctrl+C":"Appuie sur Ctrl+C",Show:"Afficher",Hide:"Masquer",Name:"Nom",Size:"Taille",Changed:"Modifi\xE9","Your data":"Tes donn\xE9es",Protection:"Protection","very fast":"tr\xE8s rapide",fast:"rapide",normal:"normal",slower:"plus lent",slow:"lent"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar",Close:"Cerrar",Back:"Atr\xE1s",Next:"Siguiente",Steps:"Pasos",Change:"Cambiar",Copy:"Copiar",Copied:"Copiado","Press Ctrl+C":"Pulsa Ctrl+C",Show:"Mostrar",Hide:"Ocultar",Name:"Nombre",Size:"Tama\xF1o",Changed:"Modificado","Your data":"Tus datos",Protection:"Protecci\xF3n","very fast":"muy r\xE1pido",fast:"r\xE1pido",normal:"normal",slower:"m\xE1s lento",slow:"lento"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",Close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",Back:"\u041D\u0430\u0437\u0430\u0434",Next:"\u0414\u0430\u043B\u0435\u0435",Steps:"\u0428\u0430\u0433\u0438",Change:"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",Copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",Copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E","Press Ctrl+C":"\u041D\u0430\u0436\u043C\u0438 Ctrl+C",Show:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",Hide:"\u0421\u043A\u0440\u044B\u0442\u044C",Name:"\u0418\u043C\u044F",Size:"\u0420\u0430\u0437\u043C\u0435\u0440",Changed:"\u0418\u0437\u043C\u0435\u043D\u0451\u043D","Your data":"\u0422\u0432\u043E\u0438 \u0434\u0430\u043D\u043D\u044B\u0435",Protection:"\u0417\u0430\u0449\u0438\u0442\u0430","very fast":"\u043E\u0447\u0435\u043D\u044C \u0431\u044B\u0441\u0442\u0440\u043E",fast:"\u0431\u044B\u0441\u0442\u0440\u043E",normal:"\u043E\u0431\u044B\u0447\u043D\u043E",slower:"\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",slow:"\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E"}},Gp=e=>a=>jp[e]&&jp[e][a]||a,si=(e,a,r,o)=>w("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},pt(Lt(r)),o),Vp=(e,a)=>w("div",{class:"oui-look"},w("span",{class:"oui-label"},a("Mode")),w("div",{class:"oui-modes"},si("data-set-dark","false","sun",a("Light")),si("data-set-dark","true","moon",a("Dark"))),w("span",{class:"oui-label"},a("Surface")),w("div",{class:"oui-modes"},si("data-set-glass","false","stop",a("Solid")),si("data-set-glass","true","layers",a("Glass"))),e.colours?[w("span",{class:"oui-label"},a("Colour")),w("div",{class:"oui-row","data-look-colours":!0})]:null),ax=(e,a)=>w("details",{class:"oui-menu","data-look":!0},w("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},pt(Lt("sun"))),w("div",{class:"oui-menu-panel"},Vp(e,a.t))),rx=e=>Number(e)>99?"99+":String(Number(e)||""),Kp=(e,a)=>w("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},rx(e)),ox=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Up=(e,a,r)=>{let o=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",n=e.count||r&&e.countField,i=[e.icon&&pt(Lt(e.icon)),w("span",null,e.label||"Entry"),n&&Kp(e.count,{"data-count-field":r&&e.countField||null})];if(e.action==="link")return w("a",{class:o,role:"menuitem",href:ai(e.href)},i);let s={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?ai(e.then):null}:{}}[e.action]||{};return w("button",{type:"button",class:o,role:"menuitem",...s,"data-confirm":e.confirm||null},i)},nx=(e,a)=>{let r=e.user,o=r.items||[],n=o.filter(u=>!u.danger),i=o.filter(u=>u.danger),s=ox(r.name),l=()=>w("hr",{class:"oui-menu-rule"}),c=a.t,d=r.badge||r.source?Kp(r.badge,{"data-badge":!0}):null;return w("details",{class:"oui-menu oui-user","data-user":!0,"data-source":r.source||null,"data-bid":a.edit?"@user":null},w("summary",{"aria-label":c("Account"),title:c("Account")},w("span",{class:"oui-avatar"},w("span",{"data-initials":!0},s),d),w("span",{class:"oui-user-name","data-field":"name"},r.name||"Account"),pt(Lt("chevronDown"))),w("div",{class:"oui-menu-panel",role:"menu"},w("div",{class:"oui-user-card"},w("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},s),w("div",null,w("b",{"data-field":"name"},r.name||"Account"),w("small",null,w("span",{class:"oui-tag","data-field":"tag",hidden:!r.tag},r.tag||""),w("span",{"data-field":"subtitle",hidden:!r.subtitle},r.subtitle||"")))),w("div",{"data-user-main":!0},r.look?w("button",{type:"button",class:"oui-menu-item","data-user-look":!0},pt(Lt("sun")),w("span",null,c("Appearance")),pt(Lt("chevronRight"))):null,r.look&&n.length?l():null,n.map(u=>Up(u,a,!!r.source)),i.length&&(r.look||n.length)?l():null,i.map(u=>Up(u,a,!!r.source))),r.look?w("div",{"data-user-lookview":!0,hidden:!0},w("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},pt(Lt("chevronLeft")),w("span",null,c("Appearance"))),Vp(e,c)):null))},ix=(e,a)=>w("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},w("div",{class:"oui-brand"},w("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),w("div",null,w("h2",null,e.name||"My app"),e.subtitle&&w("p",null,e.subtitle))),e.top==="user"?nx(e,a):e.top==="look"?ax(e,a):null),Yp=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,Jp=(e,a,r)=>{let o=Yp(e),n=a.edit?e.pages.filter(s=>s.id===r):e.pages,i=r||e.pages[0]&&e.pages[0].id;return[ix(e,a),o&&w("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},tx(e,a,i),w("p",{class:"oui-credits"},zp())),w("main",{class:"oui-main"},n.map((s,l)=>Hp(s,a,!a.edit&&l>0)),w("p",{class:"oui-credits oui-main-credits"},zp()))]},sx=["tile","raised","bar","corner"],Xp=e=>sx.includes(e.mark)?e.mark:"bar",lx={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},Fl=e=>`${Yp(e)?"oui-app":"oui-app oui-app-single"} oui-mark-${Xp(e)}`,zl=(e,a)=>({edit:a,slugs:li(e),titles:Object.fromEntries(Object.entries(li(e)).map(([r,o])=>[String(e.pages.find(n=>n.id===r).title||"").toLowerCase(),o])),ids:new Set,t:Gp(e.lang)}),Zp=(e,a)=>Jp(Dl(e),zl(e,!0),a).filter(Boolean).map(Kn).join(""),Qp=(e,a)=>{let r=zl(e,!1),o=e.pages.find(n=>n.id===a)||e.pages[0];return`${Yn(Hp(o,r,!1))}
`},em=`${Rp.replace(/^@import [^\n]*\n/gm,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${Bp.trim()}`,cx=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),tm=e=>e.some(a=>cx.has(a.type)||Object.values(a.slots||{}).some(tm)),dx=e=>e.pages.some(a=>tm(a.blocks||[])),am=Ip.trim(),rm=e=>e.some(a=>(De[a.type]||{}).part||Object.values(a.slots||{}).some(rm)),Wp=e=>e.pages.some(a=>rm(a.blocks||[])),ux=`(() => {
${Fp.replace(/^export /gm,"").trim()}

watchParts(document);
})();
`,Bl=e=>e.replace(/<\/(script)/gi,"<\\/$1"),px=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,ci=(e,{inline:a=!0}={})=>{let r=Dl(e),o=zl(r,!1),n=Jp(r,o,null).filter(Boolean).map(m=>Yn(m,"")).join(`

`),i=r.accent||"blue",s=r.colours?"data-default-accent":"data-accent",l=Gp(r.lang),c=Pp.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(r.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(r).replace(/</g,"\\u003c"),u=va((r.logo||r.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${va(r.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${va(r.name||"My app")}</title>`,`    <link rel="icon" href="${va(px(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${Rl}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${s}="${va(i)}">
${Bl(Op)}
    <\/script>`:`    <script src="one-ui-plain.js" ${s}="${va(i)}"><\/script>`,dx(r)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${em}
    </style>`:null,Wp(r)?`    <style>
/* One UI's cards, pictures and figures: made from its own components. */
${am}
    </style>`:null,"</head>",`<body class="${Fl(r)}">`,"",n,"",`<script>
${Bl(c)}<\/script>`,Wp(r)?`<script>
${Bl(ux)}<\/script>`:null,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var om=`${Rl}
${em}
${am}`;var mx={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},Va=e=>e&&typeof e=="object"&&!Array.isArray(e),Qt=(e,a="")=>e==null?a:String(e),jl=(e,a,r)=>{if(!Va(e))return null;let o=Qt(e.type),n=Va(e.props)?{...e.props}:{};De[o]||(r.push(`An element of an unknown kind (\u201C${o||"none"}\u201D) is kept as a box of your own HTML.`),n={html:`<!-- \u201C${o||"unknown"}\u201D from the imported project: ${JSON.stringify(n).replace(/--/g,"- -").slice(0,400)} -->`},o="html");let i=De[o],s=typeof e.id=="string"&&e.id?e.id:vt();for(;a.has(s);)s=vt();a.add(s);let l={id:s,type:o,props:{...i.props,...n}};if(i.slots){l.slots={};let c=Object.keys(i.slots),d=Va(e.slots)?e.slots:{};for(let u of c)l.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>jl(m,a,r)).filter(Boolean);for(let u of Object.keys(d))!c.includes(u)&&Array.isArray(d[u])&&l.slots[c[0]].push(...d[u].map(m=>jl(m,a,r)).filter(Boolean))}return l},nm={tabs:"tab",tabcard:"tab",sidetabs:"tab",stepdialog:"step"},Ul=(e,a,r,o)=>{let n=[];for(let i of e){if(i.slots)for(let s of Object.keys(i.slots))i.slots[s]=Ul(i.slots[s],i.type,s,o);if(It(a,r,i.type))n.push(i);else if(i.type==="tab"||i.type==="step")n.push(...Ul(i.slots.body,a,r,o));else if(nm[a]){let s=O(nm[a],{label:De[i.type].label});s.slots.body=[i],n.push(s)}else o.push(i)}return n},gx=(e,a)=>e.flatMap(r=>{let o=[],n=Ul([r],null,"root",o);return o.length&&a.push(`${o.length===1?"A page header was":`${o.length} page headers were`} inside a card or columns and now ${o.length===1?"is":"are"} on the page, after it.`),[...n,...o]}),fx=(e,a)=>{let r=new Set,o=new Set,n=(Array.isArray(e.pages)?e.pages:[]).filter(Va).map((s,l)=>{let c=typeof s.id=="string"&&s.id?s.id:`p${vt().slice(1)}`;for(;o.has(c);)c=`p${vt().slice(1)}`;o.add(c);let d=gx((Array.isArray(s.blocks)?s.blocks:[]).map(u=>jl(u,r,a)).filter(Boolean),a);return{...s,id:c,title:Qt(s.title,`Page ${l+1}`),icon:Qt(s.icon,"file"),section:Qt(s.section),blocks:d}}),i=Va(e.user)?e.user:ni((n.find(s=>/setting/i.test(s.title))||{}).id||"");return{...e,name:Qt(e.name,"My app"),subtitle:Qt(e.subtitle),logo:Qt(e.logo).slice(0,2),accent:Qt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:Qt(e.api),pages:n,user:{...i,badge:Qt(i.badge),items:(Array.isArray(i.items)?i.items:[]).filter(Va).map(s=>sa({...s,id:typeof s.id=="string"&&s.id?s.id:vt()}))}}},di=e=>{if(!Va(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],r=Number.isInteger(e.v)&&e.v>0?e.v:1,o=JSON.parse(JSON.stringify(e));r>Ga&&a.push(`It was made with a newer page builder (version ${r}; this one is ${Ga}). What this one does not know is kept as HTML of your own or left out.`);for(let n=r;n<Ga;n+=1)o=mx[n](o);return o=fx({...o,v:Ga},a),r<Ga&&a.unshift(`Brought up to date from page builder version ${r}.`),{project:o,notes:a,from:r}};var bx=20*1024*1024,ea=class extends Error{},pe=e=>e?e.textContent.replace(/\s+/g," ").trim():"",it=e=>e?Array.from(e.children):[],ve=(e,a)=>e&&e.classList&&e.classList.contains(a),te=(e,a)=>e&&e.getAttribute(a)||"",ui=null,Lr=e=>{if(!e)return"";if(!ui){ui=new Map;let a=document.createElement("div");for(let r of ii)a.innerHTML=Lt(r),a.firstChild&&ui.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),r)}return ui.get(e.innerHTML.replace(/\s+/g," ").trim())||""},Dr=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Wl=(e,a)=>["success","warning","error","info"].find(r=>ve(e,`${a}-${r}`))||"",Ka=e=>({source:te(e,"data-source"),field:te(e,"data-field"),refresh:te(e,"data-refresh")}),Hl=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:te(e,"data-state-source"),stateField:te(e,"data-state-field"),stateRefresh:te(e,"data-state-refresh")};let a=te(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},im=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:te(e,"href"),newTab:te(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(te(e,"data-goto"))}:e.hasAttribute("data-open-dialog")?{action:"dialog",dialog:te(e,"data-open-dialog")}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:te(e,"data-action"),method:te(e,"data-method")||"POST",message:te(e,"data-success"),then:te(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:te(e,"data-toast")}:{action:"none"},pi=e=>e.map(([a,r])=>a&&a!==r?`${a} | ${r}`:r).join(`
`),hx=(e,a)=>{let r=e.tagName.toLowerCase(),o=l=>l.flatMap(c=>Gl(c,a)),n=(l,c,d)=>(l.slots[c]=d,l),i=De[te(e,"data-oui-part")];if(i){let l={};try{l=JSON.parse(te(e,"data-oui-props"))||{}}catch{}let c=O(te(e,"data-oui-part"),l);for(let d of Object.keys(i.slots||{})){let u=c.type==="tab"?e:Array.from(e.querySelectorAll("[data-oui-slot]")).find(m=>te(m,"data-oui-slot")===d&&m.parentElement.closest("[data-oui-part]")===e);c.slots[d]=o(it(u))}return c}if(r==="header"&&ve(e,"oui-header")){let l=e.querySelector(".oui-header-title");return n(O("header",{title:pe(l&&l.querySelector("h1")),subtitle:pe(l&&l.querySelector("p")),icon:Lr(Dr(e.querySelector(".oui-icon-tile")))}),"actions",o(it(e.querySelector(".oui-header-actions"))))}if(ve(e,"oui-card")){let l=e.querySelector(":scope > .oui-card-header"),c=e.querySelector(":scope > .oui-card-body"),d=O("card",{title:pe(l&&l.querySelector("h3")),subtitle:pe(l&&l.querySelector(":scope > div > p")),glass:ve(e,"oui-glass"),...Hl(e)});return d.slots.actions=o(it(l&&l.querySelector(":scope > .oui-row"))),d.slots.body=o(c?it(c):it(e).filter(u=>u!==l)),d}if(ve(e,"oui-tabs-box")){let c=it(e.querySelector(":scope > .oui-tabs")).map(d=>{let u=e.ownerDocument.getElementById(te(d,"aria-controls"));return n(O("tab",{label:pe(d.querySelector("span:not(.oui-tab-count)"))||pe(d),icon:Lr(Dr(d)),count:pe(d.querySelector(".oui-tab-count"))}),"body",o(it(u)))});return n(O("tabs"),"body",c)}if(ve(e,"oui-grid")){let l=te(e,"style");return n(O("columns",{min:/10rem/.test(l)?"sm":/20rem/.test(l)?"lg":"md"}),"body",o(it(e)))}if(ve(e,"oui-chips"))return O("chips",{joined:!0,items:it(e).map(l=>`${pe(l)} | ${Wl(l,"oui-badge")||"none"}`).join(`
`)});if(ve(e,"oui-row")){let l=te(e,"style");return n(O("row",{justify:/space-between/.test(l)?"between":/flex-end/.test(l)?"end":"start"}),"body",o(it(e)))}if(r==="hr")return O("divider");if(/^h[1-6]$/.test(r))return O("heading",{level:r>"h3"?"h3":r,text:pe(e),...Ka(e)});if(r==="p"&&!ve(e,"oui-hint")){let l=[],c="";return e.childNodes.forEach(d=>{d.nodeName==="BR"?(l.push(c),c=""):c+=d.textContent}),l.push(c),O("text",{text:l.map(d=>d.replace(/\s+/g," ").trim()).join(`
`),tone:ve(e,"oui-muted")?"muted":"",size:ve(e,"oui-small")?"small":"",...Ka(e)})}if(ve(e,"oui-notice"))return O("notice",{text:pe(e),tone:Wl(e,"oui-notice")||"info"});if(ve(e,"oui-badge"))return O("badge",{text:pe(e),tone:Wl(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(r==="img"){let l=te(e,"src"),c=/height:\s*(\d+)px/.exec(te(e,"style"));return O("image",{src:l.startsWith("data:image/svg+xml")?"":l,alt:te(e,"alt"),height:c?c[1]:""})}if(r==="pre")return O("code",{text:e.textContent});if(ve(e,"oui-stat"))return O("stat",{label:pe(e.querySelector(".oui-stat-label")),value:pe(e.querySelector(".oui-stat-value")),...Ka(e),...Hl(e)});if(ve(e,"oui-tile"))return O("tile",{label:pe(e.querySelector(".oui-tile-label")),value:pe(e.querySelector(".oui-tile-value")),...Ka(e),...Hl(e)});if(ve(e,"oui-ring")){let l=pe(e.querySelector(".oui-ring-dial"));return O("ring",{label:pe(e.querySelector(".oui-ring-label")),sub:pe(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(l)?String(parseFloat(l)):"",tone:ve(e,"oui-ring-accent")?"accent":"",...Ka(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&r==="div"){let l=e.querySelector(".oui-progress > span"),c=/width:\s*([\d.]+)%/.exec(te(l,"style")),d=e.querySelector(".oui-small:not([data-percent])");return O("progress",{label:pe(d),value:c?c[1]:"0",...Ka(e)})}if(ve(e,"oui-progress")){let l=/width:\s*([\d.]+)%/.exec(te(e.querySelector("span"),"style"));return O("progress",{label:"",value:l?l[1]:"0"})}let s=r==="table"?e:ve(e,"oui-table-wrap")&&e.querySelector("table");if(s){let c=Array.from(s.querySelectorAll("thead th")).map(u=>{let m=te(u,"data-kind"),p=te(u,"data-key");return[pe(u),p,m].filter((g,f)=>f===0||g).join(" | ")}),d=Array.from(s.querySelectorAll("tbody tr")).map(u=>Array.from(u.cells).map(pe).join(" | "));return O("table",{columns:c.join(`
`),rows:d.join(`
`),empty:te(s,"data-empty")||"Nothing here yet.",...Ka(s)})}if(r==="form"){let l=e.querySelector('button[type="submit"]'),c=e.querySelector(":scope > .oui-stack"),d=c?it(c):it(e).filter(u=>!(l&&u.contains(l)));return n(O("form",{submit:pe(l)||"Save",icon:Lr(Dr(l)),message:te(e,"data-success"),url:te(e,"data-action"),method:te(e,"data-method")||"POST",source:te(e,"data-source")}),"body",o(d))}if(r==="label"&&ve(e,"oui-setting")){let l=e.querySelector("input"),c=e.querySelector(":scope > span"),d=c&&c.querySelector(".oui-hint"),u=c?Array.from(c.childNodes).filter(m=>m!==d).map(m=>m.textContent).join("").trim():pe(e);return O("switch",{label:u,hint:pe(d),name:te(l,"name"),checked:!!(l&&l.hasAttribute("checked"))})}if(r==="label"&&ve(e,"oui-check")){let l=e.querySelector("input");return O("checkbox",{label:pe(e),name:te(l,"name"),checked:!!(l&&l.hasAttribute("checked"))})}if(te(e,"role")==="radiogroup"){let l=Array.from(e.querySelectorAll('input[type="radio"]')),c=l.find(d=>d.hasAttribute("checked"));return O("radios",{label:pe(e.querySelector(".oui-label"))||te(e,"aria-label"),name:te(l[0],"name"),options:pi(l.map(d=>[te(d,"value"),pe(d.closest("label"))])),value:c?te(c,"value"):""})}if(ve(e,"oui-segmented")){let l=Array.from(e.querySelectorAll(":scope > button")),c=l.find(d=>te(d,"aria-selected")==="true");return O("segmented",{options:pi(l.map(d=>[te(d,"value"),pe(d)])),value:c?te(c,"value")||pe(c):"",name:te(e,"data-name")})}if((r==="button"||r==="a")&&ve(e,"oui-btn")){let l=["primary","outline","ghost","success","warning","danger"].find(u=>ve(e,`oui-btn-${u}`))||"",c=Lr(Dr(e)),d=ve(e,"oui-btn-icon");return O("button",{label:(d?te(e,"aria-label")||te(e,"title"):pe(e))||"Button",icon:c,variant:l,iconOnly:d&&!!c,confirm:te(e,"data-confirm"),...im(e,a.slugToId)})}if(r==="div"&&!e.className){let l=e.querySelector(":scope > label"),c=pe(e.querySelector(":scope > .oui-hint")),d={label:pe(l),hint:c},u=e.querySelector("input.oui-slider");if(u)return O("slider",{...d,name:te(u,"name"),min:te(u,"min")||"0",max:te(u,"max")||"100",step:te(u,"step"),value:te(u,"value"),unit:te(u,"data-unit").trim()});let m=e.querySelector(":scope > select.oui-steps");if(m){let h=Array.from(m.options),b=h.find(S=>S.hasAttribute("selected"))||h[0];return O("steps",{...d,name:te(m,"name"),options:pi(h.map(S=>[te(S,"value"),pe(S)])),value:b?te(b,"value")||pe(b):"",names:te(m,"data-names")})}let p=e.querySelector(":scope > select");if(p){let h=Array.from(p.options),b=h.find(S=>S.hasAttribute("selected"))||h[0];return O("select",{...d,name:te(p,"name"),options:pi(h.map(S=>[te(S,"value"),pe(S)])),value:b?te(b,"value")||pe(b):""})}let g=e.querySelector(":scope > textarea");if(g)return O("textarea",{...d,name:te(g,"name"),placeholder:te(g,"placeholder"),value:g.textContent,rows:["2","3","5","8"].includes(te(g,"rows"))?te(g,"rows"):"3"});let f=e.querySelector(":scope > input");if(f&&l)return O("input",{...d,name:te(f,"name"),type:te(f,"type")||"text",placeholder:te(f,"placeholder"),value:te(f,"value"),required:f.hasAttribute("required")})}return null},xx=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||ve(e,"oui-credits")||ve(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function Gl(e,a){if(xx(e))return[];let r=hx(e,a);if(r)return[r];let o=e.tagName.toLowerCase();if(["div","section","main","article"].includes(o)&&!e.id&&it(e).length&&Array.from(e.attributes).every(i=>i.name==="class"&&/^(oui-stack|oui-page)?$/.test(i.value.trim())))return it(e).flatMap(i=>Gl(i,a));let n=`${o}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(n,(a.kept.get(n)||0)+1),[O("html",{html:e.outerHTML})]}var wx=e=>{let a=e.body,r=Array.from(e.querySelectorAll("[data-page]")),o=e.querySelector(".oui-titlebar"),n=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let s=(r.length?r:[e.querySelector(".oui-main")||a]).map((b,S)=>{let y=te(b,"data-page"),L=y&&n.find(E=>te(E,"href")===`#${y}`),D="";if(L){for(let E=L.previousElementSibling;E;E=E.previousElementSibling)if(ve(E,"oui-nav-section")){D=pe(E);break}}return{el:b,slug:y,page:{id:`p${vt().slice(1)}`,title:pe(L&&L.querySelector("span"))||pe(b.querySelector("h1"))||(y?y.replace(/-/g," "):`Page ${S+1}`),icon:Lr(Dr(L))||"file",section:D,blocks:[]}}}),l={kept:new Map,slugToId:b=>(s.find(S=>S.slug===b)||{page:{}}).page.id||""};for(let b of s){let S=b.el===a?it(a).filter(y=>!ve(y,"oui-titlebar")&&!ve(y,"oui-sidebar")):it(b.el);b.page.blocks=S.flatMap(y=>Gl(y,l))}let c={v:2,pages:s.map(b=>b.page)},d=[];if(o){c.name=pe(o.querySelector(".oui-brand h2"))||"My app",c.subtitle=pe(o.querySelector(".oui-brand p")),c.logo=pe(o.querySelector(".oui-logo")).slice(0,2);let b=o.querySelector(".oui-user");if(c.top=b?"user":o.querySelector("[data-look]")?"look":"none",b){let S=Array.from(b.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(y=>!y.hasAttribute("data-user-look"));c.user={name:pe(b.querySelector(".oui-user-name"))||"Account",tag:pe(b.querySelector(".oui-tag")),subtitle:pe(b.querySelector('[data-field="subtitle"]')),source:te(b,"data-source"),badge:pe(b.querySelector("[data-badge]")),look:!!b.querySelector("[data-user-look]"),items:S.map(y=>sa({label:pe(y.querySelector("span"))||pe(y),icon:Lr(Dr(y)),danger:ve(y,"oui-menu-item-danger"),confirm:te(y,"data-confirm"),count:pe(y.querySelector(".oui-count")).replace("+",""),countField:te(y.querySelector(".oui-count"),"data-count-field"),...im(y,l.slugToId)}))}}}let u=e.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(u&&ve(u,"oui-nav-corner")?"corner":u&&ve(u,"oui-nav-raised")?"raised":u&&ve(u,"oui-nav-tile")?"tile":"bar"),c.nav=ve(a,"oui-app-single")&&s.length>1?"never":"auto";let p=e.querySelector("script[data-accent], script[data-default-accent]");p&&(c.accent=te(p,"data-accent")||te(p,"data-default-accent"),c.colours=p.hasAttribute("data-default-accent"));let g=te(e.documentElement,"lang");["en","de","fr","es","ru"].includes(g)&&(c.lang=g);let f=Array.from(e.querySelectorAll("script:not([src])")).map(b=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(b.textContent)).find(Boolean);if(f)try{c.api=f[1].startsWith('"')?JSON.parse(f[1]):f[1].slice(1,-1)}catch{}if(!c.pages.reduce((b,S)=>b+S.blocks.length,0)&&!o)return null;if(l.kept.size){let b=Array.from(l.kept).map(([S,y])=>y>1?`${S} (${y}\xD7)`:S).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${b}.`)}return{project:c,notes:d,frame:!!o}},yx=e=>{let a;try{a=JSON.parse(e)}catch(o){throw new ea(`This looks like JSON, but it can\u2019t be read: ${o.message}.`)}let r=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!r||!Array.isArray(r.pages))throw new ea('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return r},sm=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new ea("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>bx)throw new ea("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new ea("This is not a text file: the page builder imports HTML files and JSON.");let r=a.trim();if(r[0]==="{"||r[0]==="[")return{...ql(yx(r)),kind:"json",frame:!0};if(!r.includes("<"))throw new ea("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let o=new DOMParser().parseFromString(a,"text/html"),n=o.querySelector("script#one-ui-builder"),i=[];if(n)try{return{...ql(JSON.parse(n.textContent)),kind:"file",frame:!0}}catch(c){i.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let s=wx(o);if(!s)throw new ea("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=ql(s.project);return{project:l.project,notes:[...i,...s.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:s.frame}};function ql(e){try{return di(e)}catch(a){throw new ea(`This is not a page builder project. ${a.message}`)}}var lm=e=>{let a=r=>(r||[]).reduce((o,n)=>o+(n.type==="html"?1:0)+Object.values(n.slots||{}).reduce((i,s)=>i+a(s),0),0);return e.pages.reduce((r,o)=>r+a(o.blocks),0)};var Je=(e,a,r=null,o="root")=>{for(let n=0;n<e.length;n+=1){let i=e[n];if(i.id===a)return{block:i,list:e,index:n,parent:r,slot:o};if(i.slots)for(let s of Object.keys(i.slots)){let l=Je(i.slots[s],a,i,s);if(l)return l}}return null},Vl=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",cm=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[r,o]=a.split(":"),n=Je(e.blocks,r);return!n||!n.block.slots||!n.block.slots[o]?null:{list:n.block.slots[o],parent:n.block,slot:o}},dm=(e,a)=>e.id===a||Object.values(e.slots||{}).some(r=>r.some(o=>dm(o,a))),Fo=e=>({...e,id:vt(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,r])=>[a,r.map(Fo)]))}),Kl=(e,a,r,o)=>{let n=Je(e.blocks,a),i=cm(e,r);if(!n||!i||i.parent&&dm(n.block,i.parent.id))return!1;let s=o;return n.list===i.list&&n.index<s&&(s-=1),n.list.splice(n.index,1),i.list.splice(Math.max(0,Math.min(s,i.list.length)),0,n.block),!0},Yl=(e,a,r,o)=>{let n=cm(e,r);return n?(n.list.splice(o==null?n.list.length:Math.max(0,Math.min(o,n.list.length)),0,a),!0):!1};var Ya=(e,a)=>Array.from(a.querySelectorAll(e)),mi=(e,a,r)=>{let o=e.createElementNS("http://www.w3.org/2000/svg",a);for(let[n,i]of Object.entries(r))i!=null&&o.setAttribute(n,i);return o},je=e=>e.toFixed(1),um={ok:"text-green-600",warning:"text-amber-500",error:"text-red-500",busy:"text-blue-500",off:"text-gray-400 dark:text-gray-500"};function vx(e){let a=e.getBoundingClientRect();if(!a.width)return;let r=Ya("[data-point]",e),o=n=>r.find(i=>i.dataset.point===n);e.querySelector(":scope > svg").replaceChildren(...JSON.parse(e.dataset.wayLinks).flatMap(n=>{let i=o(n.from),s=o(n.to);if(!i||!s)return[];let l=i.querySelector("[data-glyph]").getBoundingClientRect(),c=i.querySelector("[data-words]").getBoundingClientRect(),d=s.querySelector("[data-glyph]").getBoundingClientRect(),u=(c.left>=l.right-1&&c.width?c.right+6:l.right)-a.left,m=l.top+l.height/2-a.top,p=d.left-a.left,g=d.top+d.height/2-a.top,f=(u+p)/2;return[mi(e.ownerDocument,"path",{d:`M${je(u)} ${je(m)}C${je(f)} ${je(m)} ${je(f)} ${je(g)} ${je(p)} ${je(g)}`,stroke:"currentColor","stroke-width":2,"stroke-dasharray":n.state==="off"?"5 5":null,class:um[n.state]||um.off})]}))}var pm={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],ram:[93,38],sata:[77,107]};function kx(e){let a=e.getBoundingClientRect(),r=e.querySelector("[data-board-pic]").getBoundingClientRect();if(!a.width||!r.width)return;let o={};for(let i of Ya("[data-board-at]",e)){let s=i.getBoundingClientRect(),l=s.left<r.left;(o[i.dataset.boardAt]||(o[i.dataset.boardAt]={left:l,rows:[]})).rows.push({x:(l?s.right+6:s.left-6)-a.left,y:s.top+10-a.top})}let n=e.ownerDocument;e.querySelector("[data-board-lines]").replaceChildren(...Object.entries(o).map(([i,{left:s,rows:l}])=>{let c=s?r.left-a.left-4:r.right-a.left+4,d=l.map(b=>b.y),u=Math.min(...d),m=Math.max(...d),p=r.left-a.left+pm[i][0]/120*r.width,g=r.top-a.top+pm[i][1]/120*r.height,f=Math.min(m,Math.max(u,g)),h=mi(n,"g",{});return h.append(mi(n,"path",{opacity:.75,d:`${l.map(b=>`M${je(b.x)} ${je(b.y)}H${je(c)}`).join("")}${m>u?`M${je(c)} ${je(u)}V${je(m)}`:""}M${je(c)} ${je(f)}L${je(p)} ${je(g)}`}),mi(n,"circle",{cx:je(p),cy:je(g),r:3,fill:"currentColor",stroke:"none"})),h}))}function Jl(e){Ya("[data-way-links]",e).forEach(vx),Ya("[data-board-wide]",e).forEach(kx)}var Nx="details.oui-more[open], details.oui-bell[open]";function Xl(e){for(let a of Ya(Nx,e)){let r=a.querySelector("summary").getBoundingClientRect(),o=a.querySelector(".oui-menu-panel"),{innerWidth:n,innerHeight:i}=e.defaultView;Object.assign(o.style,{position:"fixed",inset:"0 auto auto 0",margin:"0",maxHeight:`${i-16}px`,overflowY:"auto"});let s=o.getBoundingClientRect(),l=Math.max(8,Math.min(n-8-s.width,r.right-s.width)),d=r.bottom+6+s.height<=i-8||r.top<i-r.bottom?Math.min(r.bottom+6,Math.max(8,i-8-s.height)):Math.max(8,r.top-6-s.height);o.style.left=`${l-s.left}px`,o.style.top=`${d-s.top}px`}}function mm(e){let a=e.closest('[role="tablist"]'),r=e.ownerDocument,o=Ya('[role="tab"]',a);o.forEach(n=>{let i=n===e;n.setAttribute("aria-selected",String(i)),i?n.removeAttribute("tabindex"):n.tabIndex=-1;let s=r.getElementById(n.getAttribute("aria-controls"));s&&(s.hidden=!i)}),a.hasAttribute("data-part-steps")&&Cx(a,o,o.indexOf(e)),Jl(r)}function Cx(e,a,r){let o=e.closest("form"),n=r>=a.length-1;a.forEach((i,s)=>i.toggleAttribute("data-done",s<r)),o.querySelector("[data-step-back]").hidden=r===0,o.querySelector("[data-step-next]").hidden=n,o.querySelector('button[type="submit"]').hidden=!n;for(let i of Ya("[data-entered]",o)){let s=o.elements[i.dataset.entered],l=s&&s.type==="checkbox",c=s&&s.value!==void 0&&!l?s.value:"",d=c&&s.length&&!s.options?Array.from(s).find(m=>m.checked).closest("label"):null,u=s&&s.selectedOptions?s.selectedOptions[0]&&s.selectedOptions[0].textContent:d?(d.querySelector(".font-semibold")||d).textContent.trim():null;i.textContent=l?s.checked?"\u2713":"\u2014":u||c||"\u2014"}}var Mx=`
html { scrollbar-width: thin; }
body { -webkit-user-select: none; user-select: none; }
.is-moving, .is-moving * { cursor: grabbing !important; }
[data-bid] { cursor: default; }
[data-bid]:not([data-bid="@app"]):hover { outline: 1px dashed rgb(var(--accent-500) / 0.7); outline-offset: 2px; }
[data-bid].is-picked, [data-bid].is-picked:hover { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }
.is-dragged { opacity: 0.35; }
[data-bid] input, [data-bid] select, [data-bid] textarea, [data-bid] summary,
[data-bid] button:not([data-bid]), [data-bid] a:not([data-bid]):not([data-page-id]) { pointer-events: none; }
[data-slot]:empty {
  display: flex; align-items: center; justify-content: center; min-height: 3.5rem;
  border: 2px dashed rgb(161 161 170 / 0.45); border-radius: 0.75rem;
}
[data-slot]:empty::before { content: attr(data-empty); font-size: 0.75rem; color: var(--oui-muted); padding: 0 0.5rem; text-align: center; }
[data-slot="@root"]:empty { min-height: 14rem; }
[data-slot][hidden] { display: none !important; }
.oui-optional:empty, body:not(.is-dragging) .oui-part :has(> .oui-optional:only-child:empty) { display: none; }
[data-bid] button[data-tab-for] { pointer-events: auto; cursor: pointer; }
[data-bid] button.oui-col-row, [data-bid] button.oui-back-btn { pointer-events: auto; }
.is-dragging .oui-optional:empty { display: flex; min-height: 2rem; min-width: 6rem; }
.is-drop-target:empty { border-color: rgb(var(--accent-500)); background: rgb(var(--accent-500) / 0.08); }
#drop-line { position: fixed; z-index: 1000; display: none; pointer-events: none; border-radius: 2px; background: rgb(var(--accent-500)); box-shadow: 0 0 0 2px rgb(var(--accent-500) / 0.25); }
#sel-tag {
  position: fixed; z-index: 1000; display: none; pointer-events: none; padding: 2px 6px; border-radius: 4px;
  font: 600 11px/16px ui-sans-serif, system-ui, sans-serif; color: rgb(var(--accent-on)); background: rgb(var(--accent-500));
}
`,Sx="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",$x=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${Sx}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${om}</style><style>${Mx}</style></head><body class="oui-app"></body></html>`,_x=1080,Tx={desktop:null,tablet:820,phone:390},Ax=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},Ex=["tabs","tabcard","sidetabs","stepdialog"].map(e=>`[data-type="${e}"]`).join(", "),gm=12,Zl=(e,a,r,o)=>{let n=e.elementFromPoint(a,r);if(!n||o.id&&n.closest(`[data-bid="${o.id}"]`))return null;let i=n.closest("[data-slot]");!i&&n.closest(".oui-main")&&(i=e.querySelector('[data-slot="@root"]'));let s=null;for(;i&&i.dataset.slot!=="@root";){let g=e.querySelector(`[data-bid="${i.dataset.slot.split(":")[0]}"]`);if(!g)break;let f=g.getBoundingClientRect();if(r-f.top>=gm&&f.bottom-r>=gm)break;s=g,i=g.parentElement&&g.parentElement.closest("[data-slot]")}for(;i;){let g=i.dataset.slot,[f,h]=g==="@root"?[null,null]:g.split(":"),b=f&&e.querySelector(`[data-bid="${f}"]`);if(!b||It(b.dataset.type,h,o.type))break;s=b,i=b.parentElement&&b.parentElement.closest("[data-slot]")}if(!i||i.dataset.slot==="@root"&&!It(null,"root",o.type))return null;let l=Array.from(i.children).filter(g=>g.dataset.bid);if(!l.length)return{key:i.dataset.slot,index:0,slot:i};let c=Ax(i),d=s;if(!d){let g=1/0;for(let f of l){let h=f.getBoundingClientRect(),b=Math.max(h.left-a,0,a-h.right)+4*Math.max(h.top-r,0,r-h.bottom);b<g&&(g=b,d=f)}}let u=d.getBoundingClientRect(),m=c&&r>=u.top&&r<=u.bottom,p=m?a<u.left+u.width/2:r<u.top+u.height/2;return{key:i.dataset.slot,index:l.indexOf(d)+(p?0:1),slot:i,best:d,before:p,across:m,kids:l}},gi=(e,a)=>{let r=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){r.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),r.style.display="none";return}let o=a.best.getBoundingClientRect(),n=a.kids.indexOf(a.best),i=a.kids[a.before?n-1:n+1],s=i&&i.getBoundingClientRect(),l=r.style;if(a.across){let c=a.before?o.left:o.right,d=s&&Math.abs(s.top-o.top)<o.height?(c+(a.before?s.right:s.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${o.top}px`,width:"3px",height:`${o.height}px`})}else{let c=a.before?o.top:o.bottom,d=s&&(a.before?s.bottom<=o.top:s.top>=o.bottom)?(c+(a.before?s.bottom:s.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${o.left}px`,top:`${d-1.5}px`,width:`${o.width}px`,height:"3px"})}},bm=e=>e.closest(".oui-cols-side")?"side":e.closest(".oui-cols-list")?"list":e.closest(".oui-cols-main")?"main":null,fm=(e,a,r)=>{e.querySelectorAll('[data-type="colshell"]').forEach(o=>{let n=o.dataset.bid,i=r[n]||(r[n]={view:null,panes:{}}),s=o.querySelector(":scope > .oui-cols-side"),l=s?"side":"list",c=Array.from(o.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(b=>b.dataset.opens),d=a?a.dataset.bid:null,u=d!==i.picked;i.picked=d,new Set(Array.from(o.querySelectorAll('[data-type="colpane"]')).map(b=>b.parentNode)).forEach(b=>{let S=Array.from(b.children).filter(E=>E.dataset.type==="colpane"),y=b.dataset.slot,L=a&&S.find(E=>E.contains(a));L&&u&&(i.panes[y]=L.dataset.bid);let D=S.find(E=>E.dataset.bid===i.panes[y])||S.find(E=>c.includes(E.dataset.pane))||S[0];S.forEach(E=>{E.hidden=E!==D})});let p=a&&a!==o&&o.contains(a)&&bm(a);p&&u&&(i.view=p);let g=i.view==="side"&&!s?l:i.view||l,f=o.getBoundingClientRect().width,h=f<(Number(o.dataset.narrowBelow)||768);o.dataset.narrow=h?"1":"0",o.dataset.view=h?g:"all",s&&s.classList.toggle("is-rail",!h&&f<(Number(o.dataset.railBelow)||0))})},Lx=(e,a,r,o)=>{let n=a.closest('[data-type="colshell"]');if(!n)return!1;let i=r[n.dataset.bid]||(r[n.dataset.bid]={view:null,panes:{}}),s=n.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return i.view=l.dataset.colsBack,i.picked=o,!0;let c=a.closest(".oui-col-row");if(!c)return!1;i.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,u=d&&Array.from(n.querySelectorAll('[data-type="colpane"]')).find(p=>p.dataset.pane===d);u&&(i.panes[u.parentNode.dataset.slot]=u.dataset.bid);let m=bm(c);return s&&m!=="main"&&(i.view=m==="side"?"list":"main"),!0},Dx=({project:e,pageId:a,selected:r,device:o,drag:n,onSelect:i,onPage:s,onDrop:l,onKey:c,onMenu:d})=>{let u=z(null),m=z(null),[p,g]=k(null),[f,h]=k({w:0,h:0}),b=z({}),S=z({}),y=z({});b.current={onSelect:i,onPage:s,onDrop:l,onKey:c,onMenu:d,selected:r},V(()=>{let M=new ResizeObserver(([W])=>h({w:W.contentRect.width,h:W.contentRect.height}));return M.observe(u.current),()=>M.disconnect()},[]);let L=M=>{let W=M.getElementById("sel-tag"),B=b.current.selected,j=B&&B!=="@app"&&M.querySelector(`[data-bid="${B}"]`);if(!W)return;if(!j){W.style.display="none";return}let ae=j.getBoundingClientRect();if(!ae.width&&!ae.height){W.style.display="none";return}W.textContent=B==="@user"?"User menu":(De[j.dataset.type]||{}).label||"",Object.assign(W.style,{display:"block",left:`${Math.max(0,ae.left-2)}px`,top:`${Math.max(0,ae.top-22)}px`})},D=()=>{let M=m.current.contentDocument,W=null,B=()=>{n.current=null,W=null,gi(M,null),M.body.classList.remove("is-dragging"),M.querySelectorAll(".is-dragged").forEach(F=>F.classList.remove("is-dragged"))};M.addEventListener("click",F=>{if(F.preventDefault(),ae)return;let H=F.target.closest("[data-page-id]");if(H){b.current.onPage(H.dataset.pageId);return}let Y=F.target.closest("[data-tab-for]");if(Y){b.current.onSelect(Y.dataset.tabFor);return}if(Lx(M,F.target,y.current,b.current.selected)){let xe=F.target.closest("[data-cols-back]"),Q=xe?b.current.selected:F.target.closest("[data-bid]").dataset.bid;if(fm(M,Q&&M.querySelector(`[data-bid="${Q}"]`),y.current),xe)return}let re=F.target.closest("[data-bid]");b.current.onSelect(re?re.dataset.bid:null)},!0),M.addEventListener("submit",F=>F.preventDefault(),!0),M.addEventListener("contextmenu",F=>{if(F.preventDefault(),j&&j.moving)return;let H=m.current.getBoundingClientRect(),Y=H.width/m.current.offsetWidth||1,re=F.target.closest("[data-bid]");b.current.onMenu({id:re?re.dataset.bid:null,x:H.left+F.clientX*Y,y:H.top+F.clientY*Y})}),M.addEventListener("keydown",F=>b.current.onKey(F)),M.addEventListener("scroll",()=>{L(M),Xl(M)},!0);let j=null,ae=!1;M.addEventListener("dragstart",F=>F.preventDefault()),M.addEventListener("pointerdown",F=>{if(F.button!==0||F.pointerType==="touch")return;let H=F.target.closest("[data-bid]");!H||H.dataset.bid.startsWith("@")||(j={el:H,id:H.dataset.bid,type:H.dataset.type,x:F.clientX,y:F.clientY,moving:!1})}),M.addEventListener("pointermove",F=>{if(!j)return;if(!j.moving){if(Math.hypot(F.clientX-j.x,F.clientY-j.y)<6)return;j.moving=!0,n.current={id:j.id,type:j.type},b.current.onSelect(j.id),j.el.classList.add("is-dragged"),M.body.classList.add("is-dragging","is-moving");try{j.el.setPointerCapture(F.pointerId)}catch{}}let H=M.defaultView,Y=M.querySelector(".oui-main"),re=F.clientY<40?-14:F.clientY>H.innerHeight-40?14:0;re&&(Y&&Y.scrollHeight>Y.clientHeight?Y.scrollTop+=re:H.scrollBy(0,re)),W=Zl(M,F.clientX,F.clientY,n.current),gi(M,W)});let ue=F=>{if(!j)return;let H=j;if(j=null,!H.moving)return;let Y=F.type==="pointerup"?W:null;B(),M.body.classList.remove("is-moving"),ae=!0,setTimeout(()=>{ae=!1},0),Y&&b.current.onDrop({id:H.id,type:H.type},Y.key,Y.index)};M.addEventListener("pointerup",ue),M.addEventListener("pointercancel",ue),M.addEventListener("dragover",F=>{n.current&&(W=Zl(M,F.clientX,F.clientY,n.current),gi(M,W),W&&(F.preventDefault(),F.dataTransfer.dropEffect=n.current.id?"move":"copy"))}),M.addEventListener("dragleave",F=>{(!F.relatedTarget||F.relatedTarget.ownerDocument!==M)&&(W=null,gi(M,null))}),M.addEventListener("drop",F=>{F.preventDefault();let H=n.current,Y=W||H&&Zl(M,F.clientX,F.clientY,H);B(),H&&Y&&b.current.onDrop(H,Y.key,Y.index)}),M.addEventListener("dragend",B),M.clearDrag=B,g(M)};V(()=>{if(!p)return;let M=()=>{n.current&&p.body.classList.add("is-dragging")},W=()=>p.clearDrag();return document.addEventListener("dragstart",M),document.addEventListener("dragend",W),()=>{document.removeEventListener("dragstart",M),document.removeEventListener("dragend",W)}},[p]);let E=e.accent;V(()=>{if(!p)return;let M=document.documentElement,W=()=>{p.documentElement.classList.toggle("dark",M.classList.contains("dark")),p.documentElement.classList.toggle("glass",M.classList.contains("glass")),p.documentElement.setAttribute("style",M.getAttribute("style")||""),Gr(E,"blue",p.documentElement)};W();let B=new MutationObserver(W);return B.observe(M,{attributes:!0,attributeFilter:["class","style"]}),()=>B.disconnect()},[p,E]),V(()=>{if(!p)return;let M=p.querySelector(".oui-main"),W=M?M.scrollTop:0,B=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=Fl(e);let j=p.createElement("template");j.innerHTML=`${Zp(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,j.content.querySelectorAll("meta, base").forEach(ue=>ue.remove()),p.body.replaceChildren(j.content);let ae=p.querySelector(".oui-main");ae&&(ae.scrollTop=W),p.scrollingElement&&(p.scrollingElement.scrollTop=B)},[p,e,a]),V(()=>{if(!p)return;p.querySelectorAll(".is-picked").forEach(W=>W.classList.remove("is-picked"));let M=r&&p.querySelector(`[data-bid="${r}"]`);if(p.querySelectorAll('details[data-bid]:not([data-type="fold"])').forEach(W=>{W.open=W.dataset.bid===r}),p.querySelectorAll(Ex).forEach(W=>{let B=F=>Array.from(W.querySelectorAll(F)).filter(H=>H.parentElement.closest("[data-bid]")===W),j=B('[data-type="tab"], [data-type="step"]');if(!j.length)return;let ae=M&&j.find(F=>F.contains(M));ae&&(S.current[W.dataset.bid]=ae.dataset.bid);let ue=j.find(F=>F.dataset.bid===S.current[W.dataset.bid])||j[0];j.forEach(F=>{F.hidden=F!==ue}),B("[data-tab-for]").forEach(F=>{let H=F.dataset.tabFor===ue.dataset.bid;F.setAttribute("aria-selected",String(H)),H&&W.dataset.type==="stepdialog"&&mm(F)})}),fm(p,M,y.current),Jl(p),Xl(p),M){M.classList.add("is-picked");let W=M.getBoundingClientRect(),B=p.defaultView;(W.bottom<0||W.top>B.innerHeight)&&M.scrollIntoView({block:"center"})}L(p)},[p,e,a,r,o,f.w]);let q=Tx[o]||Math.max(f.w,_x),$=f.w?Math.min(1,f.w/q):1,J=o!=="desktop";return t("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${J?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:$x,sandbox:"allow-same-origin allow-scripts",onLoad:D,className:`absolute top-0 border-0 bg-transparent ${J?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${q}px`,height:`${f.h/$}px`,left:`${Math.max(0,(f.w-q*$)/2)}px`,transform:`scale(${$})`,transformOrigin:"top left"}}))},hm=Dx;var Or=({icon:e,title:a,subtitle:r,actions:o,children:n})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(ut,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),r&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},r))),o&&t("div",{className:"flex items-center gap-0.5 shrink-0"},o)),t("div",{className:"p-3 space-y-3"},n)),Ox=({value:e,onChange:a,optional:r})=>{let[o,n]=k(!1),[i,s]=k(""),l=ii.filter(c=>c.toLowerCase().includes(i.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>n(!o),"aria-expanded":o,className:`${Ue} flex! items-center gap-2 text-left`},e?t(_,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(_,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${o?"rotate-180":""}`})),o&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Ue,placeholder:"Find an icon",value:i,onInput:c=>s(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},r&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),n(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(_,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),n(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(_,{icon:c}))))))},Px=({f:e,value:a,onChange:r,pages:o})=>{let n=`insp-${e.key}`,i=e.hint&&t("p",{className:aa},e.hint);if(e.type==="toggle")return t("div",null,t(Rt,{size:"sm",checked:!!a,onChange:r},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),i);let s;if(e.type==="textarea")s=t("textarea",{id:n,rows:e.rows||3,spellcheck:!e.mono,className:`${Ue} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>r(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...o.map(c=>[c.id,c.title])]:e.options;s=t("select",{id:n,className:Ue,value:a??"",onChange:c=>r(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?s=t(Ox,{value:a,onChange:r,optional:!0}):e.type==="accent"?s=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},ua.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>r(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Ta(l)}}))):s=t("input",{id:n,className:Ue,value:a??"",placeholder:e.placeholder,onInput:l=>r(l.currentTarget.value)});return t("div",null,t("label",{className:ze,htmlFor:e.type==="icon"||e.type==="accent"?void 0:n},e.label),s,i)},Ja=({fields:e,values:a,onChange:r,pages:o})=>e.filter(n=>!n.show||n.show(a)).map(n=>t(Px,{key:n.key,f:n,value:a[n.key],onChange:i=>r(n.key,i),pages:o})),xm=({block:e,pages:a,onProp:r,onParent:o,onUp:n,onDown:i,onCopy:s,onDelete:l})=>{let c=De[e.type],d=c.fields.filter(m=>m.group!=="backend"),u=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(N,null,t(Or,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(N,null,o&&t(U,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Pick what holds it"),t(U,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:n},"Move up (Alt+\u2191)"),t(U,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:i},"Move down (Alt+\u2193)"),t(U,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate (Ctrl+D)"),t(U,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(Ja,{fields:d,values:e.props,onChange:r,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&t(Or,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(Ja,{fields:u,values:e.props,onChange:r,pages:a})))},wm=({project:e,page:a,onPage:r,onLeft:o,onRight:n,onCopy:i,onDelete:s})=>t(Or,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${li(e)[a.id]}`,actions:t(N,null,t(U,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Earlier in the page list"),t(U,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:n},"Later in the page list"),t(U,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate the page"),t(U,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:s,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(Ja,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:r})),Ql=({project:e,onApp:a,onUser:r,onRestart:o})=>t(Or,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(Ja,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:qp,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(n,i)=>a(n,n==="logo"?i.slice(0,2):i)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(U,{variant:"secondary",size:"xs",icon:"user",onClick:r},"The user menu"),t(U,{variant:"secondary",size:"xs",icon:"rollback",onClick:o},"Start again from the sample"))),Rx=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],Bx=({items:e,pages:a,onItems:r,onAdd:o})=>{let[n,i]=k(null);return t("div",{className:"space-y-1.5"},e.map((s,l)=>t("div",{key:s.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":n===s.id,onClick:()=>i(n===s.id?null:s.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${s.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},s.icon?t(_,{icon:s.icon,size:14,className:s.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},s.label||"Entry")),t(U,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>r(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(U,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>r(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(U,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>r(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),n===s.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(Ja,{fields:Rx,values:s,pages:a,onChange:(c,d)=>r(u=>{u[l][c]=d},`entry:${s.id}:${c}`)})))),t(U,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>i(o())},"Entry"))},ym=({project:e,onUser:a,onItems:r,onAdd:o,onApp:n})=>{let i=e.user;return t(N,null,t(Or,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(U,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:n},"The app\u2019s settings")},t(Ja,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:i,onChange:a}),t("div",null,t("span",{className:ze},"Entries"),t(Bx,{items:i.items||[],pages:e.pages,onItems:r,onAdd:o}))),t(Or,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(Ja,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:i,onChange:a})))};var Nm="oneui_builder",Ix=100,Fx=()=>{try{let e=JSON.parse(localStorage.getItem(Nm));if(e&&Array.isArray(e.pages)&&e.pages.length)return di(e).project}catch{}return Ol()},ec=e=>JSON.parse(JSON.stringify(e)),ac=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,rc=(e,a,r="text/html")=>{let o=URL.createObjectURL(new Blob([a],{type:r})),n=document.createElement("a");n.href=o,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e4)},vm=e=>{let a=O(e);if(e==="form"&&(a.slots.body=[O("input")]),e==="tabs"){let r=O("tab",{label:"Overview",icon:"main"});r.slots.body=[O("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[r,O("tab",{label:"Details",icon:"list"})]}if(e==="tabcard"||e==="sidetabs"){let r=O("tab",{label:"Overview",icon:"main"});r.slots.body=[O("figures")];let o=O("tab",{label:"Details",icon:"list"});o.slots.body=[O("facts")],a.slots.body=[r,o]}if(e==="dialog"&&(a.slots.body=[O("input")]),e==="stepdialog"){let r=["Kind","Name","Overview"].map(o=>O("step",{label:o}));r[0].slots.body=[O("choicecards",{label:""})],r[1].slots.body=[O("input",{label:"Name",name:"name",placeholder:"",required:!0})],r[2].slots.body=[O("review",{items:`Kind | {network} | 1
Name | {name} | 2`})],a.slots.body=r}return e==="sectioncard"&&(a.slots.body=[O("figures")]),e==="fold"&&(a.slots.body=[O("things")]),a},zx=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),El.map(r=>t("div",{key:r},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},r),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(De).filter(([,o])=>o.group===r).map(([o,n])=>t("button",{key:o,type:"button",draggable:!0,title:n.hint||n.label,onDragStart:i=>{e.current={type:o},i.dataTransfer.effectAllowed="copy",i.dataTransfer.setData("text/plain",o)},onDragEnd:()=>{e.current=null},onClick:()=>a(o),className:`${ht} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(_,{icon:n.icon,size:18}),t("span",{className:"max-w-full truncate"},n.label))))))),jx=({open:e,onClose:a,project:r,pageId:o})=>{let[n,i]=k("app"),[s,l]=k("inline"),c=Hr(()=>e?n==="app"?ci(r,{inline:s==="inline"}):n==="project"?`${JSON.stringify(r,null,2)}
`:Qp(r,o):"",[e,n,s,r,o]),d=r.pages.find(u=>u.id===o);return t(We,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(N,null,t(U,{variant:"secondary",icon:"copy",onClick:async()=>we(await zn(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),n==="app"&&t(U,{icon:"download",onClick:()=>rc(ac(r),c)},"Download"),n==="project"&&t(U,{icon:"download",onClick:()=>rc(ac(r).replace(/\.html$/,".json"),c,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(Vt,{value:n,onChange:i,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),n==="app"&&t(Vt,{value:s,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},n==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page. The columns, cards, pictures and dialogs also need the style and script of the whole app\u2019s file.":n==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":s==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(N,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},Ux=({open:e,onClose:a,onAdd:r})=>{let[o,n]=k("blank"),[i,s]=k("");V(()=>{e&&(n("blank"),s(""))},[e]);let l=()=>r(o,i.trim()||Er[o].page.title);return t(We,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:ze,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Ue,value:i,placeholder:Er[o].page.title,onInput:c=>s(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:ze},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(Er).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>n(c),"aria-pressed":o===c,className:`${ht} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${o===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(_,{icon:d.icon,size:20,className:o===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Wx=({open:e,onClose:a,onImport:r})=>{let[o,n]=k(""),[i,s]=k(""),[l,c]=k(""),[d,u]=k(!1),m=z(null);V(()=>{e||(n(""),s(""),c(""),u(!1))},[e]);let p=async f=>{if(f){if(c(""),f.size>20*1024*1024){c(`${f.name} is too large to be a page (more than 20 MB).`);return}try{n(await f.text()),s(f.name)}catch(h){c(`${f.name} could not be read: ${h.message}`)}}};return t(We,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(r(o,i||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(U,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},i||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:f=>{p(f.currentTarget.files[0]),f.currentTarget.value=""}}),t("div",null,t("label",{className:ze,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Ue} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:o,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:f=>{n(f.currentTarget.value),s(""),c("")},onDragOver:f=>{f.dataTransfer.types.includes("Files")&&(f.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:f=>{f.dataTransfer.files.length&&(f.preventDefault(),u(!1),p(f.dataTransfer.files[0]))}})),l&&t(na,{tone:"error"},l)))},kt=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),Hx=({open:e,onClose:a})=>t(We,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(kt,null,"https://api.example.com"),". It is ",t(kt,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(kt,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(kt,null,"/api/stats")," and field ",t(kt,null,"orders.today")," shows ",t(kt,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(kt,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a ",t("b",null,"State")," takes the whole head of a page, ",t(kt,null,'{ "state": "warning", "title": "One drive needs a look", "finding": "Disk 4 is warm" }'),", and each ring the field named on its line; figures, facts and a volume read their fields the same way"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(kt,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms, dialogs and buttons"),t("p",null,"A ",t("b",null,"Dialog")," is a form of its own, opened by a button set to ",t("b",null,"Open a dialog")," with the dialog\u2019s name; it closes once the server has taken it. A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(kt,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(kt,null,"/api/me"),", answering ",t(kt,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(kt,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(kt,null,"data-")," attribute on its element, and the script explains itself."))),km=(e,a,r,o="auto")=>{let n=It(null,"root",a)?{key:"@root",index:null}:null,i=r&&r!=="@app"&&Je(e.blocks,r);if(!i)return n;if(o!=="after"){let l=De[i.block.type],d=(l.slots?Object.keys(l.slots).sort((u,m)=>+!!l.slots[u].optional-+!!l.slots[m].optional):[]).find(u=>It(i.block.type,u,a));if(d)return{key:`${i.block.id}:${d}`,index:null};if(o==="inside")return null}let s=i;for(;s&&!It(s.parent&&s.parent.type,s.slot,a);)s=s.parent?Je(e.blocks,s.parent.id):null;return s?{key:Vl(s),index:s.index+1}:n},tc=(e,a=()=>!0)=>El.map(r=>({label:r,items:Object.entries(De).filter(([o,n])=>n.group===r&&a(o)).map(([o,n])=>({label:n.label,icon:n.icon,onClick:()=>e(o)}))})).filter(r=>r.items.length),qx=({theme:e,onExit:a})=>{let[r,o]=k(Fx),[n,i]=k(()=>r.pages[0].id),[s,l]=k(null),[c,d]=k("desktop"),[u,m]=k(null),[p,g]=k(null),[f,h]=k(null),b=z({past:[],future:[],key:null,at:0}),S=z(null),y=z(null),L=z(null),D=r.pages.find(T=>T.id===n)||r.pages[0];V(()=>{let T=setTimeout(()=>{try{localStorage.setItem(Nm,JSON.stringify(r))}catch{}},300);return()=>clearTimeout(T)},[r]);let E=(T,K=null)=>{let G=b.current,le=Date.now();K&&K===G.key&&le-G.at<1500||(G.past.push(JSON.stringify(r)),G.past.length>Ix&&G.past.shift()),G.future=[],G.key=K,G.at=le;let C=ec(r);T(C,C.pages.find(X=>X.id===D.id)||C.pages[0]),o(C)},q=T=>{let K=JSON.parse(T);o(K),K.pages.some(G=>G.id===n)||i(K.pages[0].id),s&&!s.startsWith("@")&&!K.pages.some(G=>Je(G.blocks,s))&&l(null)},$=()=>{let T=b.current;T.past.length&&(T.future.push(JSON.stringify(r)),T.key=null,q(T.past.pop()))},J=()=>{let T=b.current;T.future.length&&(T.past.push(JSON.stringify(r)),T.key=null,q(T.future.pop()))},M=s&&s!=="@app"?Je(D.blocks,s):null,W=(T,K,G)=>{let le=!1;if(!km(D,T.type,K,G)){we(T.type==="tab"?"A tab goes in page tabs, a tabbed card or side tabs: pick them, or drop it on them.":T.type==="step"?"A step goes in a step dialog: pick one, or drop it on it.":`${De[T.type].label} can\u2019t go there.`,"info");return}E((C,X)=>{let se=km(X,T.type,K,G);se&&(le=Yl(X,T,se.key,se.index))}),le&&l(T.id)},B=(T,K=s,G="auto")=>W(vm(T),K,G),j=(T,K,G)=>{if(T.id)E((le,C)=>Kl(C,T.id,K,G)),l(T.id);else{let le=vm(T.type);E((C,X)=>Yl(X,le,K,G)),l(le.id)}},ae=(T,K)=>E((G,le)=>{Je(le.blocks,s).block.props[T]=K},`${s}:${T}`),ue=(T,K=s)=>{let G=K&&Je(D.blocks,K);if(!G)return;let le=G.index+T;if(le>=0&&le<G.list.length){E((X,se)=>{let ke=Je(se.blocks,K);ke.list.splice(ke.index,1),ke.list.splice(le,0,ke.block)});return}if(!G.parent)return;let C=Je(D.blocks,G.parent.id);It(C.parent?C.parent.type:null,C.slot,G.block.type)&&E((X,se)=>{Kl(se,K,Vl(C),C.index+(T>0?1:0))})},F=(T=s)=>{let K=T&&Je(D.blocks,T);if(!K)return;let G=Fo(K.block);E((le,C)=>{let X=Je(C.blocks,T);X.list.splice(X.index+1,0,G)}),l(G.id)},H=(T=s)=>{let K=T&&Je(D.blocks,T);if(!K)return;let G=K.list[K.index+1]||K.list[K.index-1]||K.parent;E((le,C)=>{let X=Je(C.blocks,T);X.list.splice(X.index,1)}),l(G?G.id:null)},Y=(T=s)=>{let K=T&&Je(D.blocks,T);K&&(y.current=ec(K.block))},re=(T=s)=>{Y(T),H(T)},xe=(T=s,K="after")=>{y.current&&W(Fo(y.current),T,K)},Q=(T,K)=>E((G,le)=>{le[T]=K},`page:${D.id}:${T}`),ee=(T,K)=>E(G=>{G[T]=K},`app:${T}`),Ae=(T,K)=>E(G=>{G.user[T]=K},`user:${T}`),Ee=(T,K=null)=>E(G=>{T(G.user.items)},K),he=()=>{let T=sa({label:"New entry",icon:"file",page:D.id});return Ee(K=>{let G=K.findIndex(le=>le.danger);K.splice(G<0?K.length:G,0,T)}),l("@user"),T.id},$e=(T,K)=>{let G=oi(T,K);E(le=>{le.pages.splice(le.pages.findIndex(C=>C.id===D.id)+1,0,G)}),i(G.id),l(null),m(null)},_e=T=>E(K=>{let G=K.pages.findIndex(C=>C.id===D.id),le=G+T;le<0||le>=K.pages.length||K.pages.splice(le,0,K.pages.splice(G,1)[0])}),ge=()=>{let T={...ec(D),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${D.title} (copy)`};T.blocks=T.blocks.map(Fo),E(K=>{K.pages.splice(K.pages.findIndex(G=>G.id===D.id)+1,0,T)}),i(T.id),l(null)},Ge=()=>{let T=r.pages.findIndex(G=>G.id===D.id),K=r.pages[T+1]||r.pages[T-1];E(G=>{G.pages=G.pages.filter(le=>le.id!==D.id)}),i(K.id),l(null),m(null),we(`\u201C${D.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},gt=T=>{E(K=>{Object.keys(K).forEach(G=>delete K[G]),Object.assign(K,T)}),i(T.pages[0].id),l(null)},Za=()=>{gt(Ol()),m(null)},jt=()=>{let T=window.open("","_blank");if(!T){we("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}T.opener=null;let K=T.document;K.title=`${r.name||"My app"} (preview)`;let G=K.createElement("style");G.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",K.head.appendChild(G);let le=K.createElement("iframe");le.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),le.setAttribute("title",r.name||"My app"),le.srcdoc=ci(r),K.body.appendChild(le)},ft=()=>rc(ac(r),ci(r)),St=(T,K)=>{let G;try{G=sm(T)}catch(ke){return ke.message||String(ke)}G.frame?gt(G.project):(E(ke=>{ke.pages.push(...G.project.pages)}),i(G.project.pages[0].id),l(null)),m(null);let le=G.project.pages.length,C=`${le} page${le===1?"":"s"}`;we(G.frame?`Imported ${K}: ${C}.`:`Imported ${K}: ${C} added.`);let X=[...G.notes],se=lm(G.project);return se&&X.push(`It has HTML of its own in ${se===1?"one place":`${se} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),g(X.length?{tone:G.kind==="markup"||se?"warning":"info",title:`What happened to ${K}`,lines:X}:null),""},Ca=({id:T,x:K,y:G})=>{let le=!!y.current,C=le&&y.current.type;if(T==="@user"){l("@user"),h({x:K,y:G,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:he},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(T==="@app"){l("@app"),h({x:K,y:G,title:r.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:jt},{label:"Download",icon:"download",onClick:ft}]});return}let X=T&&Je(D.blocks,T);if(!X){l(null),h({x:K,y:G,title:D.title,items:[{label:"Add",icon:"plus",items:tc(tt=>B(tt,null))},{label:"Paste",icon:"download",disabled:!le,onClick:()=>xe(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!b.current.past.length,onClick:$},{label:"Redo",icon:"refresh",disabled:!b.current.future.length,onClick:J}]});return}l(T);let se=De[X.block.type],ke=!!se.slots,Nt=tt=>ke&&Object.keys(se.slots).some(ta=>It(X.block.type,ta,tt));h({x:K,y:G,title:se.label,items:[{label:"Add after it",icon:"plus",items:tc(tt=>B(tt,T,"after"))},ke&&{label:"Add inside it",icon:"layers",items:tc(tt=>B(tt,T,"inside"),Nt)},"separator",{label:"Cut",icon:"swap",onClick:()=>re(T)},{label:"Copy",icon:"copy",onClick:()=>Y(T)},{label:"Paste after it",icon:"download",disabled:!le,onClick:()=>xe(T,"after")},ke&&{label:"Paste inside it",icon:"download",disabled:!le||!Nt(C),onClick:()=>xe(T,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>F(T)},"separator",{label:"Move up",icon:"arrowUp",disabled:X.index===0,onClick:()=>ue(-1,T)},{label:"Move down",icon:"arrowDown",disabled:X.index===X.list.length-1,onClick:()=>ue(1,T)},X.parent&&{label:`Pick the ${De[X.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(X.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>H(T)}]})},lt=z(null);lt.current=T=>{let K=T.target;if(u||f||K&&K.closest&&K.closest('input, textarea, select, [contenteditable="true"]'))return;let G=T.ctrlKey||T.metaKey,le=T.key.toLowerCase();G&&le==="z"?(T.preventDefault(),T.shiftKey?J():$()):G&&le==="y"?(T.preventDefault(),J()):G&&le==="d"&&M?(T.preventDefault(),F()):G&&le==="c"&&M?(T.preventDefault(),Y()):G&&le==="x"&&M?(T.preventDefault(),re()):G&&le==="v"&&y.current?(T.preventDefault(),xe()):(T.key==="Delete"||T.key==="Backspace")&&M?(T.preventDefault(),H()):T.altKey&&T.key==="ArrowUp"&&M?(T.preventDefault(),ue(-1)):T.altKey&&T.key==="ArrowDown"&&M?(T.preventDefault(),ue(1)):T.key==="Escape"&&l(null)},V(()=>{let T=K=>lt.current(K);return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[]);let Ve=b.current;return t("div",{ref:L,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(U,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(_,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(U,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:$,disabled:!Ve.past.length},"Undo (Ctrl+Z)"),t(U,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:J,disabled:!Ve.future.length},"Redo (Ctrl+Y)"),t(U,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(U,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(U,{variant:"outline",icon:"external",onClick:jt},"Preview"),t(U,{icon:"download",onClick:ft},"Download"),t(U,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(sr,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(Vt,{value:D.id,onChange:T=>{i(T),l(null)},items:r.pages.map(T=>({id:T.id,label:T.title||"Untitled"}))}),t(U,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(Vt,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&t(na,{tone:p.tone,title:p.title,onClose:()=>g(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(T=>t("li",{key:T},T)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(zx,{drag:S,onAdd:T=>B(T)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(hm,{project:r,pageId:D.id,selected:s,device:c,drag:S,onSelect:l,onPage:T=>{i(T),l(null)},onDrop:j,onKey:T=>lt.current(T),onMenu:Ca})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},M?t(xm,{block:M.block,pages:r.pages,onProp:ae,onParent:M.parent?()=>l(M.parent.id):null,onUp:()=>ue(-1),onDown:()=>ue(1),onCopy:()=>F(),onDelete:()=>H()}):s==="@user"&&r.top==="user"?t(ym,{project:r,onUser:Ae,onItems:Ee,onAdd:he,onApp:()=>l("@app")}):t(N,null,s!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),s==="@app"&&t(Ql,{project:r,onApp:ee,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(wm,{project:r,page:D,onPage:Q,onLeft:()=>_e(-1),onRight:()=>_e(1),onCopy:ge,onDelete:()=>m("delete-page")}),s!=="@app"&&t(Ql,{project:r,onApp:ee,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(Da,{menu:f,onClose:()=>h(null)}),t(jx,{open:u==="code",onClose:()=>m(null),project:r,pageId:D.id}),t(Ux,{open:u==="page",onClose:()=>m(null),onAdd:$e}),t(Hx,{open:u==="help",onClose:()=>m(null)}),t(Wx,{open:u==="import",onClose:()=>m(null),onImport:St}),t(We,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${D.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:Ge,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(We,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:Za,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(eo,null))},Cm=qx;var _m=6e4,Mm=60*_m,fi=e=>e.map(a=>t("code",{key:a,className:"mr-1.5"},a)),st=({title:e,uses:a,children:r,...o})=>t(Ne,{title:e,subtitle:fi(a),...o},r),Sm={ok:{title:"Everything is running",note:"Last checked 2 minutes ago"},warning:{title:"One drive needs a look",finding:{text:"Disk 4 is warm: 52 \xB0C",so:"Give it more air, or see whether a fan has stopped."}},error:{title:"A drive has failed",finding:{text:"Disk 2 does not answer",so:"Put in a new one; the data is still there.",tone:"error"}},busy:{title:"A drive is being filled again",note:"41 % done, about 3 hours to go"},unknown:{title:"The drives could not be read",note:"The next try is in a minute"}},Xa=Date.now(),Tm=[{text:"An update is ready",when:"now",tone:"info"},{text:"Backup finished",detail:"42 GB copied",when:"10 min ago",tone:"ok",at:Xa-10*_m},{text:"Disk 4 is warm",when:"3 h ago",tone:"warning",at:Xa-3*Mm},{text:"web-01 was started",when:"yesterday",tone:"info",at:Xa-26*Mm}],Gx=[{label:"Photos",icon:"image",state:"ok"},{label:"Music",icon:"music",state:"ok"},{label:"Backup",icon:"backup",state:"ok"},{label:"Notes",icon:"fileText",state:"warning",note:"Update",noteTone:"warning"},{label:"Chat",icon:"chat",state:"off"},{label:"Add",icon:"plus",dashed:!0}],Vx=[1,2,3,4].map(e=>({name:`Disk ${e}`,temp:e===4?52:ce(29,36),state:e===4?"warning":"ok"})),Am=()=>{let[e,a]=k("ok"),[r,o]=k(!0),[n,i]=k(!1),[s,l]=k(!1),c=ce(8,30);return t(Ln,null,t(Ct,{icon:"image",title:"Pictures & states",subtitle:"Pages that say how it is before they say anything else"},t(Ts,{items:Tm,store:"oneui-demo-notices",onAll:()=>we("The longer history opens here.","info")})),t(fa,{key:e,state:e,...Sm[e],actions:t(Ps,{onClick:()=>l(!0)}),rings:[{key:"cpu",label:"CPU",pct:c,tone:br(c)},{key:"memory",label:"Memory",pct:41,tone:br(41)},{key:"storage",label:"Storage",pct:88,tone:br(88)}]}),t("div",{className:"flex flex-wrap items-center gap-2 px-1"},t("span",{className:"text-sm text-gray-600 dark:text-gray-400"},fi(["StateCard"]),"as it is when it is"),Object.keys(Sm).map(d=>t(U,{key:d,variant:d===e?"primary":"secondary",icon:{ok:"check",warning:"warning",error:"error",busy:"refresh",unknown:"help"}[d],onClick:()=>a(d)},d))),s&&t(Os,{onClose:()=>l(!1)},t(Pa,{title:"System",items:[["Model","Example 4-bay"],["Processor","8 cores, 3.2 GHz"],["Memory","32 GB"],["Up for","12 days"],["Hottest","52 \xB0C",{tone:"warn"}]]}),t(Pa,{title:"Network",items:[["IPv4","192.0.2.10"],["MAC","02:00:5e:00:53:01",{mono:!0}]]})),t(fr,null,t(Oa,{title:"Network",note:"Connected",tone:"ok"},t(xa,{large:!0,points:[{id:"net",icon:"globe",label:"Internet",state:"ok",detail:"connected"},{id:"router",icon:"router",label:"Router",state:"ok",detail:"192.0.2.1"},{id:"me",icon:"server",label:"This server",state:"ok",note:"2.5 Gb/s",self:!0}]}),t("div",{className:"mt-3"},t(go,{label:"Received and sent",height:56,points:24,series:[{key:"in",tone:"text-blue-500",values:Array.from({length:24},(d,u)=>10+u+ce(0,14))},{key:"out",tone:"text-green-500",values:Array.from({length:24},()=>ce(2,9))}]}))),t(Oa,{title:"data",chips:t(Re,{joined:!0,small:!0,items:[{label:"RAID 6"},{label:"btrfs"}]}),state:"warn",actions:t(Mo,{icon:"edit",label:"Change",onClick:()=>we("A dialog opens here.","info")})},t("div",{className:"flex flex-wrap items-center gap-6"},t(Ye,{size:92,pct:56,value:"56%",tone:br(56)}),t("div",{className:"flex-1 min-w-52"},t(Ba,{items:[{label:"free",value:"7 TB"},{label:"may fail",value:"2 drives",tone:"ok"},{label:"hottest",value:"52 \xB0C",sub:"Disk 4",tone:"warn"}]}))))),t(st,{title:"What hangs on what",uses:["WiredTiles","DrivePicture"],icon:"controller"},t($s,{icon:"controller",label:"SATA controller",note:"4 drives"},Vx.map(d=>t("div",{key:d.name,className:`rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40 oui-state-edge ${d.state==="ok"?"oui-state-ok":"oui-state-warn"}`},t(At,{kind:"hdd",state:d.state,width:36}),t("span",null,t("span",{className:"block text-sm font-semibold text-gray-900 dark:text-white"},d.name),t("span",{className:"text-xs text-gray-600 dark:text-gray-400"},d.temp," \xB0C")))))),t(st,{title:"Who is connected with whom",uses:["WayMap"],icon:"network"},t(wo,{label:"The network",columns:[[{id:"net",icon:"globe",label:"Internet",state:"ok"}],[{id:"me",icon:"server",label:"This server",detail:"192.0.2.10",self:!0}],[{id:"laptop",icon:"monitor",label:"Laptop",detail:"192.0.2.21"},{id:"phone",icon:"smartphone",label:"Phone",detail:"192.0.2.22"},{id:"camera",icon:"camera",label:"Camera",detail:"not reachable",state:"error",detailTone:"error"}]],links:[{from:"net",to:"me",state:"ok"},{from:"me",to:"laptop",state:"ok"},{from:"me",to:"phone",state:"ok"},{from:"me",to:"camera",state:"error"}]})),t(fr,null,t(st,{title:"Apps",uses:["AppGrid","AppTile"],icon:"apps"},t(ho,null,Gx.map(d=>t(xo,{key:d.label,...d,onClick:()=>we(`${d.label} opens here.`,"info")})))),t(st,{title:"Machines",uses:["ThingRow","GlyphTile"],icon:"server"},t("div",{className:"space-y-2"},t(Kt,{icon:"server",tone:"on",label:"web-01",note:"4 cores \xB7 8 GB",actions:t(Mo,{icon:"more",label:"More"})}),t(Kt,{icon:"monitor",tone:"warning",mark:"warning",label:"desktop",note:"Asks for a restart",noteTone:"warning",actions:t(U,{icon:"refresh",variant:"secondary"},"Restart")}),t(Kt,{icon:"terminal",tone:"off",dim:!0,label:"build-01",note:"8 cores \xB7 16 GB",actions:t(U,{icon:"start"},"Start")}),t("div",{className:"flex flex-wrap gap-2 pt-1"},t(Tt,{icon:"wifi"}),t(Tt,{icon:"shieldCheck",tone:"on"}),t(Tt,{icon:"thermometer",tone:"warning",mark:"warning"}),t(Tt,{icon:"hardDrive",tone:"error",mark:"error"}),t(Tt,{icon:"music",hue:"#8b5cf6"}),t(Tt,{icon:"refresh",spin:!0}))))),t(st,{title:"On or off",uses:["SwitchTile","TileRows"],icon:"power"},t(Ms,{min:240},t(So,{icon:"wifi",label:"Wireless",note:r?"Two devices are connected":"Off",checked:r,onChange:o}),t(So,{icon:"user",label:"Guests",note:n?"They reach the internet only":"Nobody else gets in",checked:n,onChange:i}),t(So,{icon:"shield",label:"Firewall",note:"Always on here",checked:!0,disabled:!0,onChange:()=>{}}))),t(st,{title:"Machines, cards, fans and temperatures",uses:["MachinePicture","CardPicture","ChipPicture","FanPicture","ThermoPicture"],icon:"monitor"},t("div",{className:"flex flex-wrap items-center justify-around gap-6"},t(Fa,{state:"run",os:"windows",width:150}),t(Fa,{state:"run",os:"linux",width:150}),t(Fa,{state:"off",width:150}),t(ko,{fans:2}),t(No,null),t(Ra,{rpm:1240,state:"ok"}),t(Ra,{rpm:0,state:"error"}),t(Ra,{rpm:null}),t(Ia,{celsius:34,state:"ok"}),t(Ia,{celsius:71,state:"warning"}),t(Ia,{celsius:92,state:"error"}))),t(fr,null,t("div",{className:"space-y-2"},t("div",{className:"px-1 text-sm text-gray-600 dark:text-gray-400"},fi(["Waiting"]),"while the first answer is on its way"),t(Rs,{rows:1})),t("div",{className:"space-y-2"},t("div",{className:"px-1 text-sm text-gray-600 dark:text-gray-400"},fi(["NotRead"]),"when there is none"),t(Bs,{title:"The network could not be read",error:"The server did not answer.",retry:()=>we("Asked again.","info")}))))},oc=86400,Kx=[{key:"photos",name:"Photos",dir:!0,kind:"folder",mtime:Xa/1e3-oc},{key:"plan",name:"Plan.pdf",kind:"pdf",size:24e5,mtime:Xa/1e3-400},{key:"song",name:"Morning.flac",kind:"audio",size:31e6,mtime:Xa/1e3-9*oc},{key:"film",name:"Holiday.mp4",kind:"video",size:11e8,mtime:Xa/1e3-40*oc,badge:"shared"}],$m=Cs([{dev:"nvme0n1",name:"Example SSD 1 TB"},{dev:"nvme1n1",name:"Example SSD 1 TB"},{dev:"sda",name:"Example HDD 8 TB"}]),Em=()=>{let[e,a]=k(new Set),[r,o]=k(new Date),n=Array.from({length:12},(i,s)=>({id:s,kind:s<8?"P-cores":"E-cores",pct:ce(2,96),off:s===11}));return t(Ln,null,t(Ct,{icon:"trend",title:"Figures & files",subtitle:"Values as bars and lines, what happened, folders"}),t(fr,null,t(st,{title:"Memory",uses:["UsageFigures"],icon:"memory"},t(vo,{total:32,rest:"free",items:[{id:"used",label:"Used",text:"12.4 GB",value:12.4,tone:"bg-blue-500",large:!0},{id:"cache",label:"Cache",text:"9.1 GB",value:9.1,tone:"bg-violet-500"},{id:"free",label:"Free",text:"10.5 GB",value:10.5,large:!0}]})),t(st,{title:"Who has how much",uses:["Shares"],icon:"swap"},t(yo,{total:32,items:[{id:"a",label:"web-01",value:8,text:"8 GB"},{id:"b",label:"desktop",value:12,text:"12 GB"}],rest:{label:"Free",text:"12 GB"}})),t(st,{title:"Cores",uses:["CoreBars"],icon:"cores"},t(bo,{cores:n})),t(st,{title:"In short",uses:["FactTile","Figures"],icon:"info"},t("div",{className:"space-y-4"},t(co,{icon:"cpu",caption:"Processor",value:"8 cores",pills:[{label:"3.2 GHz"},{label:"48 \xB0C"}],wrap:!0}),t(Ba,{items:[{label:"Running",value:4},{label:"Stopped",value:1},{label:"Hottest",value:"61 \xB0C",sub:"Disk 4",tone:"warn"}]}),t(Ba,{tiles:!0,items:[{label:"Clock",icon:"gauge",hue:"text-blue-500",value:"3.2 GHz",title:"At most 4.7 GHz"},{label:"Memory",icon:"memory",hue:"text-purple-500",value:"12 GB",title:"Of 32 GB"},{label:"Hottest",icon:"thermometer",hue:"text-cyan-500",value:"61 \xB0C",sub:"Disk 4",tone:"warn"},{label:"Power",icon:"zap",hue:"text-amber-500",value:"34 W"}]}))),t(st,{title:"Exact values",uses:["Facts","Secret","DeviceName"],icon:"list"},t(Pa,{items:[["IPv4","192.0.2.10"],["MAC",t(gr,{key:"mac",value:"02:00:5e:00:53:01",what:"MAC"})],["Serial",t(gr,{key:"sn",value:"EXAMPLE-0001",what:"Serial"})],["System drive",t(_n,{key:"d1",of:$m("nvme0n1")})],["Second drive",t(_n,{key:"d2",of:$m("nvme1n1")})]]})),t(st,{title:"What happened",uses:["Timeline"],icon:"history"},t(ba,{items:Tm})),t(st,{title:"Can and cannot",uses:["CanList","ProsCons"],icon:"check"},t("div",{className:"space-y-4"},t($o,{items:[{id:"h264",ok:!0,label:"H.264 video",note:"Plays everywhere",word:"GPU"},{id:"av1",ok:!1,label:"AV1 video",word:"CPU, slower"},{id:"hdr",ok:null,label:"HDR",note:"Not tried yet"}]}),t(Pn,{pros:["Any two drives may fail.","Can grow by one drive at a time."],cons:["Two drives of space go to the protection."]}))),t(st,{title:"A month",uses:["MonthCalendar"],icon:"calendar"},t("div",{className:"max-w-sm mx-auto"},t(vn,{now:new Date,day:r,onDay:o,marks:i=>i.getDate()%9===4})))),t(st,{title:"A list folded away",uses:["Fold"],icon:"chevronRight"},t(Sn,{title:"In use",count:2,defaultOpen:!0},t("div",{className:"space-y-2"},t(Kt,{icon:"image",tone:"on",label:"Photos",note:"Since 12 days"}),t(Kt,{icon:"music",tone:"on",label:"Music",note:"Since 3 days"}))),t(Sn,{title:"Installed, not running",count:1,badges:[{label:"1 update",status:"info"}]},t(Kt,{icon:"chat",tone:"off",dim:!0,label:"Chat",note:"Stopped"}))),t(st,{title:"A folder",uses:["PlaceList","PathBar","FileView"],icon:"folder"},t("div",{className:"flex max-lg:flex-col gap-4"},t(al,{className:"lg:w-56 shrink-0",path:"/data/shared",onGo:i=>we(i,"info"),folders:async()=>[],sections:[{id:"places",label:"Places",rows:[{path:"/data/shared",label:"Shared",sub:"7 TB free",icon:"folder",pct:56},{path:"/usb",label:"USB stick",sub:"12 GB free",icon:"usb",pct:80}]}]}),t("div",{className:"min-w-0 flex-1"},t(tl,{rows:Kx,selected:e,onSelect:a,onOpen:i=>we(`${i.name} opens here.`,"info"),lookKey:"oneui_demo_files",menuOf:()=>[{key:"F2",label:"Rename",icon:"rename",main:!0,onClick:()=>we("Renamed.")},{key:"Delete",label:"Delete",icon:"trash",tone:"danger",main:!0,onClick:()=>we("Deleted.")}],actions:t(U,{icon:"folderPlus",onClick:()=>we("A new folder.","info")},"New folder"),address:t(el,{path:"/data/shared",parent:"/data",crumbs:[{label:"Shared",path:"/data/shared"}],onNavigate:i=>we(i,"info")})})))),t(na,{tone:"info"},"What is shown elsewhere in the demo: drives and layouts, choices and steps on ",t("b",null,"Forms & settings"),", the mainboard and path on ",t("b",null,"Buttons & badges"),", the photo viewer and the music player on ",t("b",null,"Tables & lists"),"."))};var Ce=new URLSearchParams(location.search);Ce.has("dark")&&at("darkMode",Ce.get("dark")==="1");Ce.has("accent")&&at("accentColor",Ce.get("accent"));Ce.has("glass")&&at("surfaceGlass",Ce.get("glass")==="1");Ce.has("wallpaper")&&at("wallpaper",Ce.get("wallpaper"));Ce.has("layout")&&at("uiLayout",Ce.get("layout"));if(Ce.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var Yx=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"pictures",label:"Pictures & states",icon:"image",section:"Elements"},{id:"figures",label:"Figures & files",icon:"trend",section:"Elements"},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],Jx=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",Xx=e=>`${Math.round(e*100)}%`,bi=({label:e,value:a,detail:r,color:o})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},Xx(a))),t(za,{value:a,tone:o||Jx(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},r)),Zx=()=>{let[e]=k(gl),[a]=k(()=>Vn(5)),[r]=k(()=>fl(5)),[o]=k(()=>hl(5)),[n,i]=k("details"),[s,l]=ys("overview"),[c,d]=k(!1),[u,m]=k(Ce.get("help")==="1"),p=a.filter(f=>f.status!=="success").length,g=()=>{d(!0),setTimeout(()=>{d(!1),we("Up to date.")},700)};return t("div",{className:"space-y-6"},t(Ct,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(vs,{on:s,onChange:l,onRefresh:g,busy:c,every:30}),t(U,{icon:"plus"},"New task")),t(We,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(bi,{label:"Progress",value:e.progress,detail:`${ce(10,60)} of ${ce(61,90)} tasks done`,color:"bg-blue-500"}),t(bi,{label:"Budget used",value:e.budget,detail:`\u20AC${ce(2,40)},${ce(100,999)} of \u20AC${ce(41,60)},000`}),t(bi,{label:"Storage",value:e.storage,detail:`${ce(2,40)} GB of 50 GB`}),t(bi,{label:"Happiness",value:e.happiness,detail:`From ${ce(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(ws,{className:"xl:col-span-2",value:n,onChange:i,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},n==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(Be,{label:"Project ID",value:e.id}),t(Be,{label:"Owner",value:e.owner,mono:!1}),t(Be,{label:"Contact",value:ep(e.owner)}),t(Be,{label:"Office",value:e.city,mono:!1}),t(Be,{label:"Started",value:e.created,mono:!1}),t(Be,{label:"Version",value:pl()})):t("div",{className:"space-y-2"},a.map(f=>t("div",{key:f.name,className:`${ht} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(_,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},f.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.role))),t(Ze,{status:f.status,label:f.statusLabel}))))),t(Ne,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},o.map((f,h)=>t("li",{key:h,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},f.who," ",f.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.ago))))))),t(Ne,{title:"Tasks",subtitle:`${r.filter(f=>f.done).length} of ${r.length} done`,icon:"check",actions:t(U,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,r.map(f=>t("tr",{key:f.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},f.title),t("td",{className:"text-gray-600 dark:text-gray-300"},f.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},f.due),t("td",null,t(Ze,{status:f.status,label:f.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(U,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(U,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},zt=({title:e,subtitle:a,icon:r,children:o})=>t(Ne,{title:e,subtitle:a,icon:r},o),Qx=[{id:"ext4",picture:"blocks",text:"Simple and proven",badge:"Recommended",read:1,write:1,snap:"No"},{id:"xfs",picture:"fast",text:"Fast with large files",read:2,write:2,snap:"No"},{id:"btrfs",picture:"layers",text:"Snapshots and compression",read:0,write:-1,snap:"Yes"}],Lm=[{id:"raid6",title:"Two drives may fail",term:"RAID 6",drives:4,parity:2,use:2,fail:"2 drives",read:1,write:-2,badge:"Recommended",pros:["Any two drives may fail."],cons:["Two drives of space go to the protection."]},{id:"linear",title:"Joined end to end",drives:4,how:"chain",use:4,fail:"none",read:0,write:0},{id:"raid3",title:"Three copies",drives:5,copies:"all",use:0,fail:"",off:"At least 5 drives"}],ew=()=>{let[e,a]=k(!1),[r,o]=k(0),[n,i]=k("ext4"),[s,l]=k("raid6"),[c,d]=k("media"),u=Lm.find(p=>p.id===s);return t(N,null,t(U,{icon:"plus",onClick:()=>{o(0),a(!0)}},"Create volume"),t(Fs,{isOpen:e,onClose:()=>a(!1),title:"Create volume",steps:[{id:"name",label:"Name & file system",problem:c?"":"The volume needs a name."},{id:"safe",label:"Protection"},{id:"check",label:"Review"}],step:r,onStep:o,onFinish:()=>{a(!1),we("Volume created.")},info:r>0&&t(Do,{label:"Space",parts:[{label:"Usable",value:u.use,text:`${u.use*8} TB`,tone:"use"},{label:"For protection",value:4-u.use,text:`${(4-u.use)*8} TB`,tone:"safe"}]})},r===0&&t("div",{className:"space-y-5"},t("label",{className:"block max-w-sm text-sm font-semibold text-gray-900 dark:text-white"},"Name",t("input",{type:"text",className:"mt-2 w-full px-3 py-1.5 rounded-lg text-sm font-normal border border-gray-300 dark:border-transparent bg-white dark:bg-white/10",value:c,onInput:p=>d(p.currentTarget.value)})),t(On,{label:"File system",note:"Cannot be changed later",value:n,onChange:i,min:210},Qx.map(p=>t(Rn,{key:p.id,value:p.id,title:p.id,text:p.text,badge:p.badge,picture:t(ya,{name:p.picture}),facts:[{label:"Speed",value:t(Nr,{items:[{label:"Read",level:p.read},{label:"Write",level:p.write}]})},{label:"Snapshots",value:p.snap,tone:p.snap==="Yes"?"good":"quiet"}]}))),t(kr,{lead:"Compared with each other"})),r===1&&t("div",{className:"space-y-3"},t(Lo,null),t(On,{label:"Protection",value:s,onChange:l},Lm.map(p=>t(Rn,{key:p.id,row:!0,value:p.id,title:p.title,term:p.term,badge:p.badge,disabled:!!p.off,reason:p.off,pros:p.pros,cons:p.cons,picture:t(Eo,{drives:p.drives,parity:p.parity,copies:p.copies,how:p.how}),facts:p.off?[]:[{label:"Usable",value:`${p.use*8} TB`,width:"4rem"},{label:"Speed",value:t(Nr,{items:[{label:"Read",level:p.read},{label:"Write",level:p.write}]}),width:"9rem"},{label:"May fail",value:p.fail,tone:p.fail==="none"?"bad":"good",width:"4.5rem"}]})))),r===2&&t(_o,{onEdit:o,rows:[{label:"Name",value:c,step:0},{label:"File system",value:n,step:0},{label:"Protection",value:u.title,step:1}]})))},Pr=({children:e})=>t("div",{className:`${ht} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),tw=()=>{let[e,a]=k("status"),[r]=k(()=>bl());return t(uo,{side:"left",value:e,onChange:a,label:"Server views",actions:t(U,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${ce(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${r.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(Ye,{label:"CPU",pct:r.cpu}),t(Ye,{label:"Memory",pct:r.memory}),t(Ye,{label:"Storage",pct:r.storage})),e==="storage"&&t("div",{className:"space-y-3"},r.volumes.map(o=>t("div",{key:o.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,o.name),t("span",null,o.pct,"%")),t(za,{value:o.pct/100,tone:o.pct>=90?"bg-red-500":o.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(Pr,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(Re,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${ce(10,99)}`,mono:!0}]})),t(Pr,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(Re,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(Pr,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(Ze,{status:"error",label:"Storage"})),t(Pr,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(Ze,{status:"warning",label:"Network"}))))},aw=()=>{let[e,a]=k(!0),[r,o]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(Rt,{checked:e,onChange:a},"Email me when a task is done"),t(Rt,{checked:r,onChange:o},"Show finished tasks"))},rw=()=>{let[e,a]=k("overview"),[r]=k(gl),[o]=k(()=>fl(4)),[n]=k(()=>Vn(3)),i=o.filter(s=>!s.done).length;return t(uo,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:r.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${o.length-i} of ${o.length} done`,count:i},{id:"people",label:"People",icon:"user",subtitle:`${n.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(Be,{label:"Owner",value:r.owner,mono:!1}),t(Be,{label:"Project ID",value:r.id}),t(Be,{label:"Office",value:r.city,mono:!1}),t(Be,{label:"Started",value:r.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(r.progress*100),"%")),t(za,{value:r.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},o.map(s=>t(Pr,{key:s.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},s.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.owner)),t(Ze,{status:s.status,label:s.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},n.map(s=>t(Pr,{key:s.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},s.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.role)),t(Ze,{status:s.status,label:s.statusLabel})))),e==="settings"&&t(aw,null))},ow={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},nw=()=>{let[e,a]=k("activity"),[r,o]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[n]=k(()=>hl(4)),[i]=k(()=>ce(3,30)),s=ow[e],l=s.find(c=>c.id===r[e])||s[0];return t("div",{className:"space-y-4"},t(Nn,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:i},{id:"settings",label:"Settings",icon:"settings"}]}),t(uo,{side:"left",value:l.id,onChange:c=>o({...r,[e]:c}),tabs:s,label:"Subtabs"},t("ul",{className:"space-y-3"},n.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},nc=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),iw=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(Ct,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(zt,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(U,{icon:"check"},"Primary"),t(U,{variant:"secondary",icon:"edit"},"Secondary"),t(U,{variant:"outline",icon:"plus"},"Outline"),t(U,{variant:"ghost",icon:"more"},"Ghost"),t(U,{variant:"success",icon:"success"},"Success"),t(U,{variant:"warning",icon:"warning"},"Warning"),t(U,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(U,{size:"xs",icon:"plus"},"Extra small"),t(U,{size:"sm",icon:"plus"},"Small"),t(U,{size:"md",icon:"plus"},"Medium"),t(U,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(U,{icon:"download"},"Download"),t(U,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(U,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(U,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(U,{disabled:!0,icon:"ban"},"Disabled")))),t(zt,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(Ze,{status:"success",label:"Done"}),t(Ze,{status:"warning",label:"Waiting"}),t(Ze,{status:"error",label:"Overdue"}),t(Ze,{status:"info",label:`v${pl()}`}),t(Ze,{label:"Archived"}))),t(zt,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(Re,{items:[{label:`${ce(3,9)} online`,status:"success"},{label:`${ce(1,3)} away`,status:"warning"},{label:`${ce(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(Re,{joined:!0,items:[{label:`${ce(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(Re,{joined:!0,items:[{label:`${(Et()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${ce(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(Re,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(zt,{title:"BoardView",subtitle:"A mainboard and what is in it, with live readings",icon:"cpu"},t("div",{className:"relative min-h-60"},t(Ns,{board:"ASRock Z790 PG Lightning",cpu:{type:"Core i5-14400",name:"CPU",pills:[{text:"2.3 GHz"},{text:"47 \xB0C"},{text:"6.4 W"}]},cards:[{key:"gpu",type:"RTX 4070",name:"GPU",pills:[{text:"2.6 GHz"},{text:"84 \xB0C",tone:"warn"}]},{key:"nic",type:"Intel X550T",name:"eth1",pills:[{text:"10 Gb/s"}]}],ports:[{key:"lan",type:"Intel I226-V",name:"eth0",pills:[{text:"2.5 Gb/s"}]}],nvme:[{key:"n1",type:"NVMe SSD 1TB",name:"NVMe 1",pills:[{text:"954 GB"},{text:"36 \xB0C"}]},{key:"n2",type:"NVMe SSD 2TB",name:"NVMe 2",pills:[{text:"1.8 TB"},{text:"38 \xB0C"}]}],memory:{type:"DDR5 5600 MT/s",name:"RAM",pills:[{text:"32 GB"}]},drives:[{key:"d1",type:"HDD 18TB",name:"HDD 1",pills:[{text:"18 TB"},{text:"41 \xB0C"}]}]}))),t(zt,{title:"PathLine",subtitle:"The way from here to there, and where it breaks",icon:"globe"},t(xa,{large:!0,label:"Way to the internet",points:[{id:"net",icon:"globe",label:"Internet",detail:"connected",state:"ok"},{id:"router",icon:"server",label:"Router",detail:"192.168.1.1",state:"ok"},{id:"me",icon:"chip",label:"This device",detail:"192.168.1.20",state:"ok",self:!0,note:"2.5 Gb/s"}]})),t(zt,{title:"DrivePicture",subtitle:"A drive with its state; no mark where nobody has looked",icon:"hardDrive"},t("div",{className:"flex flex-wrap items-end gap-6"},t(At,{kind:"hdd",state:"ok"}),t(At,{kind:"ssd",state:"warning"}),t(At,{kind:"hdd",state:"error"}),t(At,{kind:"ssd"}),t(At,{kind:"hdd",free:!0}))),t(zt,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(Ye,{label:"Storage",pct:ce(20,60)}),t(Ye,{label:"Budget",pct:ce(72,88)}),t(Ye,{label:"Seats",pct:ce(91,99)}),t(Ye,{label:"Not measured",pct:null}),t(Ye,{label:"Cores given",pct:ce(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(zt,{title:"StepDialog and ChoiceCard",subtitle:"A create in a few steps, its choices as cards",icon:"check"},t("div",{className:"space-y-4"},t(ew,null),t(kr,{lead:"Levels"}))),t(zt,{title:"Drawing and PathLine",subtitle:"Small drawings that say what a choice does; the way from here to there",icon:"image"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-3"},["bridge","nat","isolated","bond","guarded","windows","upscable","wifisend","bothways","tohome","cameramotion","television","photo","chat"].map(r=>t(ya,{key:r,name:r}))),t(xr,{label:"Drives"},t(wa,{kind:"hdd",state:"ok",name:"SATA 1",lines:["7.3 TB","34 \xB0C"],says:"Fine"}),t(wa,{kind:"hdd",state:"error",name:"SATA 2",lines:["7.3 TB",{text:"Read errors",tone:"bad"}],says:"Read errors"}),t(wa,{kind:"ssd",state:"ok",name:"M.2 1",lines:["932 GB","41 \xB0C"],says:"Fine"}),t(wa,{kind:"hdd",free:!0,name:"SATA 3",lines:["7.3 TB"],says:"Free"})),t(xa,{label:"Way to the internet",points:[{id:"me",icon:"server",label:"This device",state:"ok",says:"Cable connected"},{id:"router",icon:"network",label:"Router",state:"ok",says:"Answers"},{id:"net",icon:"globe",label:"Internet",state:"unknown",says:"Not checked"}]}))),t(zt,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(Vt,{value:e,onChange:a,items:[{id:"all",label:"All",count:ce(20,90)},{id:"open",label:"Open",count:ce(3,20)},{id:"done",label:"Done",count:ce(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(zt,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(ut,{icon:"user"}),t(ut,{icon:"success",tone:"text-green-600"}),t(ut,{icon:"warning",tone:"text-amber-500"}),t(ut,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(Be,{label:"Order",value:qn("ORD")}),t(Be,{label:"Customer",value:Jt(),mono:!1}),t(Be,{label:"City",value:ul(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(nc,null,"SideTabs on the left, with a count"),t(tw,null)),t("div",{className:"space-y-2"},t(nc,null,"Large SideTabs on the right, the names down the tabs"),t(rw,null))),t("div",{className:"space-y-2"},t(nc,null,"PageTabs, with SideTabs as their subtabs"),t(nw,null)))},sw=()=>{let[e,a]=k(()=>ap(4)),[r,o]=k(Jt),[n,i]=k(!0),[s]=k(()=>Vn(4)),[l,c]=k(()=>[0,2]),[d,u]=k("mentions"),[m,p]=es(),[g,f]=k("08:30"),[h,b]=k(""),[S,y]=k(45),[L,D]=k(2.4),[E,q]=k("normal"),[$,J]=k("15");return V(()=>{if(Ce.get("open")!=="time")return;let M=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(M)},[]),t("div",{className:"space-y-6"},t(Ct,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(Ne,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:ze},"Display name"),t("input",{className:Ue,value:r,onInput:M=>o(M.currentTarget.value)}),t("p",{className:aa},"This is how others see you.")),t("div",null,t("label",{className:ze},"Reminder"),t("select",{className:Ue},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(na,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(U,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),t(U,{icon:"check",onClick:()=>p(r.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(Ne,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:ze},"Starts at"),t(Un,{value:g,onChange:f,label:"Starts at"}),t("p",{className:aa},"In steps of 5 minutes.")),t("div",null,t("label",{className:ze},"Ends at"),t(Un,{value:h,onChange:b,step:15,start:"17:00",label:"Ends at"}),t("p",{className:aa},"In steps of 15 minutes, starting at 17:00.")))),t(Ne,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((M,W)=>t("div",{key:M.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},M.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},M.hint)),t(Rt,{label:M.name,checked:M.on,onChange:B=>a(e.map((j,ae)=>ae===W?{...j,on:B}:j))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(Rt,{checked:n,onChange:i},"Compact rows"),t(Rt,{size:"sm",checked:!n,onChange:M=>i(!M)},"Small, for a toolbar")))),t(Ne,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:ze},"Volume"),t(po,{value:S,onInput:y,format:M=>`${M} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:ze},"Highest clock"),t(po,{value:L,min:.8,max:5.2,step:.1,onInput:D,format:M=>`${M.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:aa},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:ze},"Notify me from"),t(Mn,{"aria-label":"Notify me from",value:E,onChange:q,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:ze},"Lock name"),t("input",{className:Ue,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:ze},"Lock after (minutes)"),t(Mn,{"aria-label":"Lock after",value:$,onChange:J,items:["1","5","10","15","30","60","120"].map(M=>({id:M,label:`${M} min`}))}))),t("p",{className:aa},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(Ne,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:ze},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},s.map((M,W)=>t("label",{key:M.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(W),onChange:B=>c(B.currentTarget.checked?[...l,W]:l.filter(j=>j!==W))}),M.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:ze},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([M,W])=>t("label",{key:M,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===M,onChange:()=>u(M)}),W)))))),t(Ne,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(Cr,{label:"Share link:",value:`https://example.com/share/${ml().slice(0,10)}`}),t(Cr,{label:"Sample key:",value:ml()})))))},lw=["Design","Finance","Marketing","Archive"],cw=(e,a,r)=>[{label:"Open",icon:"external",onClick:()=>we(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>r(a.includes(e.name)?a.filter(o=>o!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:lw.map(o=>({label:o,onClick:()=>we(`Moved ${e.name} to ${o}.`)}))},{label:"Copy link",icon:"link",onClick:()=>we("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>we(`${e.name} was deleted.`)}],dw=()=>{let[e]=k(op);return V(()=>{let a=Ce.get("media");if(!a)return;let r=e.findIndex(o=>o.kind===a);r>=0&&mn(e,r)},[]),t(Ne,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,r)=>t("button",{key:a.name,type:"button",onClick:()=>mn(e,r),className:`${ht} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(_,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},uw=()=>{let[e]=k(()=>Po(7)),[a,r]=k([]),[o,n]=k(Ce.get("media")?"media":"files");return V(()=>{if(Ce.get("rowmenu")!=="1")return;let i=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(i)},[]),t("div",{className:"space-y-6"},t(Ct,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(Nn,{value:o,onChange:n,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),o==="media"?t(dw,null):t(Ne,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(U,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(i=>t("tr",{key:i.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},i.name,a.includes(i.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},i.type),t("td",{className:"text-right tabular-nums"},i.size),t("td",{className:"text-gray-600 dark:text-gray-300"},i.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},i.modified),t("td",null,t(Ze,{status:i.status,label:i.statusLabel})),t("td",{className:"text-right"},t(pa,{items:cw(i,a,r),label:`Actions for ${i.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(Ne,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(Js,{message:"Loading files\u2026",size:10,className:"py-6"})),t(Ne,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(Mr,{icon:"file"},"No files in this folder yet."))))},ic=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],pw=({p:e,startOpen:a,onContextMenu:r})=>{let o=z(null);return V(()=>{if(!a)return;let n=setTimeout(()=>{o.current?.querySelector("button[aria-haspopup]")?.click(),Ce.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(s=>s.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(n)},[]),t(Ne,{onContextMenu:r},t("div",{className:"flex items-start justify-between gap-3",ref:o},t("div",{className:"flex items-center gap-3 min-w-0"},t(ut,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(pa,{items:ic,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(za,{value:e.done/e.total})),t("div",{className:"mt-3"},t(Ze,{status:e.status,label:e.statusLabel})))},mw=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],gw=()=>{let[e]=k(()=>tp(6)),[a,r]=k(()=>Ce.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:ic}:null),o=(i,s)=>{i.preventDefault(),i.stopPropagation(),r({x:i.clientX,y:i.clientY,title:s.name,items:ic})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:i=>{i.target.closest&&i.target.closest('[role="dialog"]')||(i.preventDefault(),r({x:i.clientX,y:i.clientY,items:mw}))}},t(Ct,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((i,s)=>t(pw,{key:i.name,p:i,startOpen:s===1&&Ce.get("menu")==="1",onContextMenu:l=>o(l,i)}))),t(Da,{menu:a,onClose:()=>r(null)}))},fw=()=>{let[e,a]=k(Ce.get("widget")==="1"),[r,o]=k(null);return il(async()=>{e&&o(n=>bl(n))},2e3,e,e),t(Xs,{title:"Host",open:e,onOpenChange:a,loading:!r,badge:r&&{text:`${r.temp}\xB0C`,title:"CPU package"},rings:r?[{label:"CPU",pct:r.cpu},{label:"Memory",pct:r.memory},{label:"Storage",pct:r.storage}]:[],rates:r?[{label:"Network",items:[{key:"\u2193",value:r.rx,tone:"bg-blue-500"},{key:"\u2191",value:r.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:r.read,tone:"bg-green-500"},{key:"Write",value:r.write,tone:"bg-amber-500"}]}]:[],bars:r?r.volumes.map(n=>({label:n.name,pct:n.pct,detail:`${Sr(n.free)} free`})):[]})},bw=e=>{let a=Date.now();return async()=>{let r=Date.now()-a;return r<3e3||e!=="shutdown"&&r>9e3}},hw=({initial:e})=>{let[a,r]=k(e),[o,n]=k(()=>Ce.get("restart")?Ce.get("restart"):null),[i,s]=k(["info","success","warning","error"]),l=`Project ${dl()}`,c=Po(1)[0].name,[d]=k(()=>Po(9).concat(Po(9)).map((m,p)=>`${p+1}. ${m.name}`));V(()=>{if(Ce.get("toast")!=="1")return;let m=setTimeout(()=>we(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${Jt()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${ce(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(Ct,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(Ne,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(U,{variant:"secondary",icon:"expand",onClick:()=>r("info")},"Open a dialog"),t(U,{variant:"danger",icon:"trash",onClick:()=>r("confirm")},"Ask to confirm"),t(U,{variant:"success",icon:"success",onClick:()=>r("success")},"Show success"),t(U,{variant:"secondary",icon:"list",onClick:()=>r("list")},"A dialog with a list"))),t(Ne,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(U,{icon:"check",onClick:()=>we("Saved.")},"Save"),t(U,{variant:"secondary",icon:"info",onClick:()=>we(`${ce(2,9)} files synced.`,"info")},"A neutral note"))),t(Ne,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(U,{variant:"secondary",icon:"refresh",onClick:()=>r("restart")},"Restart the server"),t(U,{variant:"danger",icon:"power",onClick:()=>r("shutdown")},"Shut down"))),t(Ne,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},i.map(m=>t(na,{key:m,tone:m,onClose:()=>s(i.filter(p=>p!==m))},u[m])),!i.length&&t(U,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>s(["info","success","warning","error"])},"Show them again"))),t(Ne,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(Be,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(Be,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(Be,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(Be,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(Be,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(Be,{label:"no state",value:"A reading that is fine",mono:!1}))),t(We,{isOpen:a==="info",onClose:()=>r(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(Be,{label:"Owner",value:Jt(),mono:!1}),t(Be,{label:"Project ID",value:qn("PRJ",4)}))),t(We,{isOpen:a==="confirm",onClose:()=>r(null),title:"Delete this file?",size:"sm",onConfirm:()=>r("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(We,{isOpen:a==="list",onClose:()=>r(null),title:"Pick a file",onConfirm:()=>{r(null),we("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${ht} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(We,{isOpen:a==="restart"||a==="shutdown",onClose:()=>r(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{n(a),r(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),o&&t(xs,{kind:o,check:bw(o),onBack:()=>{n(null),we("The server is back.")}}),t(We,{isOpen:a==="success",onClose:()=>r(null),type:"success",title:"Done",message:"The file was deleted."}))},xw=()=>t("div",{className:"space-y-6"},t(Ct,{icon:"layers",title:"Icons",subtitle:`${Object.keys(dt).length} line icons, by name: <Icon icon="refresh" />`}),t(Ne,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(dt).map(e=>t("div",{key:e,className:`${ht} flex flex-col items-center gap-1.5 py-3 px-1`},t(_,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),ww=()=>t("div",{className:"space-y-6"},t(Ct,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(Ne,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(Ne,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(La,null))),yw={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(za,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},Dm=()=>{},vw=()=>t(Ne,null,t(Mr,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(U,{icon:"maximize",onClick:()=>Dm()},"Open the page builder"))),zo={overview:Zx,components:iw,forms:sw,tables:uw,pictures:Am,figures:Em,menus:gw,dialogs:hw,icons:xw,builder:vw,about:ww},kw=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),Nw=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),Cw=e=>{let a=zo[e];return a?t(a,null):null},Mw=()=>{let e=rl({menuKey:"menuStyle"}),a=ol(),r=nl(),o=z(null);V(()=>{let d=(Ce.get("windows")||"").split(",").filter(m=>zo[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>o.current?.(m))},50);return()=>clearTimeout(u)},[]),bs();let[n,i]=k(Ce.get("page")==="builder");Dm=()=>i(!0);let[s,l]=k(zo[Ce.get("page")]&&Ce.get("page")!=="builder"?Ce.get("page"):"overview"),c=zo[s];return V(()=>{let d=Ce.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),n?t(Cm,{theme:e,onExit:()=>i(!1)}):t(hs,{logo:kw,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${ll}`,theme:e,wallpaper:a,layout:r,renderPage:Cw,desktop:{logo:Nw,openRef:o,initialApp:Ce.has("windows")?null:s},account:Ce.get("account")==="0"?void 0:yw,nav:Yx,active:s,onSelect:d=>{d==="builder"&&r.current!=="desktop"?i(!0):zo[d]&&l(d)}},t(c,{initial:Ce.get("modal")}),Ce.get("widget")!=="0"&&t(fw,null))};Ht(t(Mw,null),document.getElementById("app"));})();
