(()=>{var _r,ge,Yl,sm,aa,Gl,Jl,Xl,oi,Oo,$r,Zl,li,ni,ii,Ql,Po={},Ro=[],lm=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Tr=Array.isArray;function Bt(t,a){for(var r in a)t[r]=a[r];return t}function ci(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function e(t,a,r){var o,n,i,s={};for(i in a)i=="key"?o=a[i]:i=="ref"?n=a[i]:s[i]=a[i];if(arguments.length>2&&(s.children=arguments.length>3?_r.call(arguments,2):r),typeof t=="function"&&t.defaultProps!=null)for(i in t.defaultProps)s[i]===void 0&&(s[i]=t.defaultProps[i]);return Sr(t,s,o,n,null)}function Sr(t,a,r,o,n){var i={type:t,props:a,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:n??++Yl,__i:-1,__u:0};return n==null&&ge.vnode!=null&&ge.vnode(i),i}function k(t){return t.children}function St(t,a){this.props=t,this.context=a}function wa(t,a){if(a==null)return t.__?wa(t.__,t.__i+1):null;for(var r;a<t.__k.length;a++)if((r=t.__k[a])!=null&&r.__e!=null)return r.__e;return typeof t.type=="function"?wa(t):null}function cm(t){if(t.__P&&t.__d){var a=t.__v,r=a.__e,o=[],n=[],i=Bt({},a);i.__v=a.__v+1,ge.vnode&&ge.vnode(i),di(t.__P,i,a,t.__n,t.__P.namespaceURI,32&a.__u?[r]:null,o,r??wa(a),!!(32&a.__u),n),i.__v=a.__v,i.__.__k[i.__i]=i,oc(o,i,n),a.__e=a.__=null,i.__e!=r&&ec(i)}}function ec(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(a){if(a!=null&&a.__e!=null)return t.__e=t.__c.base=a.__e}),ec(t)}function si(t){(!t.__d&&(t.__d=!0)&&aa.push(t)&&!Bo.__r++||Gl!=ge.debounceRendering)&&((Gl=ge.debounceRendering)||Jl)(Bo)}function Bo(){try{for(var t,a=1;aa.length;)aa.length>a&&aa.sort(Xl),t=aa.shift(),a=aa.length,cm(t)}finally{aa.length=Bo.__r=0}}function tc(t,a,r,o,n,i,s,l,c,d,u){var m,p,g,f,h,b,M=o&&o.__k||Ro,v=a.length;for(c=dm(r,a,M,c,v),m=0;m<v;m++)(g=r.__k[m])!=null&&(p=g.__i!=-1&&M[g.__i]||Po,g.__i=m,b=di(t,g,p,n,i,s,l,c,d,u),f=g.__e,g.ref&&p.ref!=g.ref&&(p.ref&&ui(p.ref,null,g),u.push(g.ref,g.__c||f,g)),h==null&&f!=null&&(h=f),4&g.__u?(c=ac(g,c,t),p.__e&&(p.__e=null)):typeof g.type=="function"&&b!==void 0?c=b:f&&(c=f.nextSibling),g.__u&=-7);return r.__e=h,c}function dm(t,a,r,o,n){var i,s,l,c,d,u=r.length,m=u,p=0;for(t.__k=new Array(n),i=0;i<n;i++)(s=a[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=t.__k[i]=Sr(null,s,null,null,null):Tr(s)?s=t.__k[i]=Sr(k,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=t.__k[i]=Sr(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):t.__k[i]=s,c=i+p,s.__=t,s.__b=t.__b+1,l=null,(d=s.__i=um(s,r,c,m))!=-1&&(m--,(l=r[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(n>u?p--:n<u&&p++),typeof s.type!="function"&&(s.__u|=4)):d!=c&&(d==c-1?p--:d==c+1?p++:(d>c?p--:p++,s.__u|=4))):t.__k[i]=null;if(m)for(i=0;i<u;i++)(l=r[i])!=null&&!(2&l.__u)&&(l.__e==o&&(o=wa(l)),ic(l,l));return o}function ac(t,a,r){var o,n;if(typeof t.type=="function"){for(o=t.__k,n=0;o&&n<o.length;n++)o[n]&&(o[n].__=t,a=ac(o[n],a,r));return a}t.__e!=a&&(a&&t.type&&!a.parentNode&&(a=wa(t)),a=r.insertBefore(t.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function yt(t,a){return a=a||[],t==null||typeof t=="boolean"||(Tr(t)?t.some(function(r){yt(r,a)}):a.push(t)),a}function um(t,a,r,o){var n,i,s,l=t.key,c=t.type,d=a[r],u=d!=null&&(2&d.__u)==0;if(d===null&&l==null||u&&l==d.key&&c==d.type)return r;if(o>(u?1:0)){for(n=r-1,i=r+1;n>=0||i<a.length;)if((d=a[s=n>=0?n--:i++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return s}return-1}function Vl(t,a,r){a[0]=="-"?t.setProperty(a,r??""):t[a]=r==null?"":typeof r!="number"||lm.test(a)?r:r+"px"}function Do(t,a,r,o,n){var i,s;e:if(a=="style")if(typeof r=="string")t.style.cssText=r;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(a in o)r&&a in r||Vl(t.style,a,"");if(r)for(a in r)o&&r[a]==o[a]||Vl(t.style,a,r[a])}else if(a[0]=="o"&&a[1]=="n")i=a!=(a=a.replace(Zl,"$1")),s=a.toLowerCase(),a=s in t||a=="onFocusOut"||a=="onFocusIn"?s.slice(2):a.slice(2),t.l||(t.l={}),t.l[a+i]=r,r?o?r[$r]=o[$r]:(r[$r]=li,t.addEventListener(a,i?ii:ni,i)):t.removeEventListener(a,i?ii:ni,i);else{if(n=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in t)try{t[a]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&a[4]!="-"?t.removeAttribute(a):t.setAttribute(a,a=="popover"&&r==1?"":r))}}function Kl(t){return function(a){if(this.l){var r=this.l[a.type+t];if(a[Oo]==null)a[Oo]=li++;else if(a[Oo]<r[$r])return;return r(ge.event?ge.event(a):a)}}}function di(t,a,r,o,n,i,s,l,c,d){var u,m,p,g,f,h,b,M,v,E,L,A,U,$,K,C,j=a.type;if(a.constructor!==void 0)return null;128&r.__u&&(c=!!(32&r.__u),i=[l=a.__e=r.__e]),(u=ge.__b)&&u(a);e:if(typeof j=="function"){m=s.length;try{if(v=a.props,E=j.prototype&&j.prototype.render,L=(u=j.contextType)&&o[u.__c],A=u?L?L.props.value:u.__:o,r.__c?M=(p=a.__c=r.__c).__=p.__E:(E?a.__c=p=new j(v,A):(a.__c=p=new St(v,A),p.constructor=j,p.render=mm),L&&L.sub(p),p.state||(p.state={}),p.__n=o,g=p.__d=!0,p.__h=[],p._sb=[]),E&&p.__s==null&&(p.__s=p.state),E&&j.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=Bt({},p.__s)),Bt(p.__s,j.getDerivedStateFromProps(v,p.__s))),f=p.props,h=p.state,p.__v=a,g)E&&j.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),E&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(E&&j.getDerivedStateFromProps==null&&v!==f&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(v,A),a.__v==r.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(v,p.__s,A)===!1){a.__v!=r.__v&&(p.props=v,p.state=p.__s,p.__d=!1),a.__e=r.__e,a.__k=r.__k,a.__k.some(function(R){R&&(R.__=a)}),Ro.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&s.push(p),l=wa(r);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(v,p.__s,A),E&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(f,h,b)})}if(p.context=A,p.props=v,p.__P=t,p.__e=!1,U=ge.__r,$=0,E)p.state=p.__s,p.__d=!1,U&&U(a),u=p.render(p.props,p.state,p.context),Ro.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,U&&U(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++$<25);p.state=p.__s,p.getChildContext!=null&&(o=Bt(Bt({},o),p.getChildContext())),E&&!g&&p.getSnapshotBeforeUpdate!=null&&(b=p.getSnapshotBeforeUpdate(f,h)),K=u!=null&&u.type===k&&u.key==null?nc(u.props.children):u,l=tc(t,Tr(K)?K:[K],a,r,o,n,i,s,l,c,d),p.base=a.__e,a.__u&=-161,p.__h.length&&s.push(p),M&&(p.__E=p.__=null)}catch(R){if(s.length=m,a.__v=null,c||i!=null){if(R.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i!=null&&(i[i.indexOf(l)]=null),a.__e=l}else if(i!=null)for(C=i.length;C--;)ci(i[C])}else a.__e=r.__e;a.__k==null&&(a.__k=r.__k||[]),R.then||rc(a),ge.__e(R,a,r)}}else i==null&&a.__v==r.__v?(a.__k=r.__k,a.__e=r.__e):l=a.__e=pm(r.__e,a,r,o,n,i,s,c,d);return(u=ge.diffed)&&u(a),128&a.__u?void 0:l}function rc(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(rc))}function oc(t,a,r){for(var o=0;o<r.length;o++)ui(r[o],r[++o],r[++o]);ge.__c&&ge.__c(a,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(i){i.call(n)})}catch(i){ge.__e(i,n.__v)}})}function nc(t){return typeof t!="object"||t==null||t.__b>0?t:Tr(t)?t.map(nc):t.constructor!==void 0?null:Bt({},t)}function pm(t,a,r,o,n,i,s,l,c){var d,u,m,p,g,f,h,b=r.props||Po,M=a.props,v=a.type;if(v=="svg"?n="http://www.w3.org/2000/svg":v=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((g=i[d])&&"setAttribute"in g==!!v&&(v?g.localName==v:g.nodeType==3)){t=g,i[d]=null;break}}if(t==null){if(v==null)return document.createTextNode(M);t=document.createElementNS(n,v,M.is&&M),l&&(ge.__m&&ge.__m(a,i),l=!1),i=null}if(v==null)b===M||l&&t.data==M||(t.data=M);else{if(i=v=="textarea"&&M.defaultValue!=null?null:i&&_r.call(t.childNodes),!l&&i!=null)for(b={},d=0;d<t.attributes.length;d++)b[(g=t.attributes[d]).name]=g.value;for(d in b)g=b[d],d=="dangerouslySetInnerHTML"?m=g:d=="children"||d in M||d=="value"&&"defaultValue"in M||d=="checked"&&"defaultChecked"in M||Do(t,d,null,g,n);for(d in M)g=M[d],d=="children"?p=g:d=="dangerouslySetInnerHTML"?u=g:d=="value"?f=g:d=="checked"?h=g:l&&typeof g!="function"||b[d]===g||Do(t,d,g,b[d],n);if(u)l||m&&(u.__html==m.__html||u.__html==t.innerHTML)||(t.innerHTML=u.__html),a.__k=[];else if(m&&(t.innerHTML=""),tc(a.type=="template"?t.content:t,Tr(p)?p:[p],a,r,o,v=="foreignObject"?"http://www.w3.org/1999/xhtml":n,i,s,i?i[0]:r.__k&&wa(r,0),l,c),i!=null)for(d=i.length;d--;)ci(i[d]);l&&v!="textarea"||(d="value",v=="progress"&&f==null?t.removeAttribute("value"):f!=null&&(f!==t[d]||v=="progress"&&!f||v=="option"&&f!=b[d])&&Do(t,d,f,b[d],n),d="checked",h!=null&&h!=t[d]&&Do(t,d,h,b[d],n))}return t}function ui(t,a,r){try{if(typeof t=="function"){var o=typeof t.__u=="function";o&&t.__u(),o&&a==null||(t.__u=t(a))}else t.current=a}catch(n){ge.__e(n,r)}}function ic(t,a,r){var o,n;if(ge.unmount&&ge.unmount(t),(o=t.ref)&&(o.current&&o.current!=t.__e||ui(o,null,a)),(o=t.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){ge.__e(i,a)}o.base=o.__P=o.__n=null}if(o=t.__k)for(n=0;n<o.length;n++)o[n]&&ic(o[n],a,r||typeof t.type!="function");r||ci(t.__e),t.__c=t.__=t.__e=void 0}function mm(t,a,r){return this.constructor(t,r)}function It(t,a,r){var o,n,i,s;a==document&&(a=document.documentElement),ge.__&&ge.__(t,a),n=(o=typeof r=="function")?null:r&&r.__k||a.__k,i=[],s=[],di(a,t=(!o&&r||a).__k=e(k,null,[t]),n||Po,Po,a.namespaceURI,!o&&r?[r]:n?null:a.firstChild?_r.call(a.childNodes):null,i,!o&&r?r:n?n.__e:a.firstChild,o,s),oc(i,t,s),t.props.children=null}function Ar(t,a,r){var o,n,i,s,l=Bt({},t.props);for(i in t.type&&t.type.defaultProps&&(s=t.type.defaultProps),a)i=="key"?o=a[i]:i=="ref"?n=a[i]:l[i]=a[i]===void 0&&s!=null?s[i]:a[i];return arguments.length>2&&(l.children=arguments.length>3?_r.call(arguments,2):r),Sr(t.type,l,o||t.key,n||t.ref,null)}function _t(t){function a(r){var o,n;return this.getChildContext||(o=new Set,(n={})[a.__c]=this,this.getChildContext=function(){return n},this.componentWillUnmount=function(){o=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&o.forEach(function(s){s.__e=!0,si(s)})},this.sub=function(i){o.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){o&&o.delete(i),s&&s.call(i)}}),r.children}return a.__c="__cC"+Ql++,a.__=t,a.Provider=a.__l=(a.Consumer=function(r,o){return r.children(o)}).contextType=a,a}_r=Ro.slice,ge={__e:function(t,a,r,o){for(var n,i,s;a=a.__;)if((n=a.__c)&&!n.__)try{if((i=n.constructor)&&i.getDerivedStateFromError!=null&&(n.setState(i.getDerivedStateFromError(t)),s=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(t,o||{}),s=n.__d),s)return n.__E=n}catch(l){t=l}throw t}},Yl=0,sm=function(t){return t!=null&&t.constructor===void 0},St.prototype.setState=function(t,a){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Bt({},this.state),typeof t=="function"&&(t=t(Bt({},r),this.props)),t&&Bt(r,t),t!=null&&this.__v&&(a&&this._sb.push(a),si(this))},St.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),si(this))},St.prototype.render=k,aa=[],Jl=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Xl=function(t,a){return t.__v.__b-a.__v.__b},Bo.__r=0,oi=Math.random().toString(8),Oo="__d"+oi,$r="__a"+oi,Zl=/(PointerCapture)$|Capture$/i,li=0,ni=Kl(!1),ii=Kl(!0),Ql=0;var va,Ae,pi,sc,Er=0,fc=[],Pe=ge,lc=Pe.__b,cc=Pe.__r,dc=Pe.diffed,uc=Pe.__c,pc=Pe.unmount,mc=Pe.__;function Lr(t,a){Pe.__h&&Pe.__h(Ae,t,Er||a),Er=0;var r=Ae.__H||(Ae.__H={__:[],__h:[]});return t>=r.__.length&&r.__.push({}),r.__[t]}function y(t){return Er=1,bc(hc,t)}function bc(t,a,r){var o=Lr(va++,2);if(o.t=t,!o.__c&&(o.__=[r?r(a):hc(void 0,a),function(l){var c=o.__N?o.__N[0]:o.__[0],d=o.t(c,l);c!==d&&(o.__N=[d,o.__[1]],o.__c.setState({}))}],o.__c=Ae,!Ae.__f)){var n=function(l,c,d){if(!o.__c.__H)return!0;var u=!1,m=o.__c.props!==l;if(o.__c.__H.__.some(function(g){if(g.__N){u=!0;var f=g.__[0];g.__=g.__N,g.__N=void 0,f!==g.__[0]&&(m=!0)}}),i){var p=i.call(this,l,c,d);return u?p||m:p}return!u||m};Ae.__f=!0;var i=Ae.shouldComponentUpdate,s=Ae.componentWillUpdate;Ae.componentWillUpdate=function(l,c,d){if(this.__e){var u=i;i=void 0,n(l,c,d),i=u}s&&s.call(this,l,c,d)},Ae.shouldComponentUpdate=n}return o.__N||o.__}function G(t,a){var r=Lr(va++,3);!Pe.__s&&gi(r.__H,a)&&(r.__=t,r.u=a,Ae.__H.__h.push(r))}function Ne(t,a){var r=Lr(va++,4);!Pe.__s&&gi(r.__H,a)&&(r.__=t,r.u=a,Ae.__h.push(r))}function B(t){return Er=5,Dr(function(){return{current:t}},[])}function Dr(t,a){var r=Lr(va++,7);return gi(r.__H,a)&&(r.__=t(),r.__H=a,r.__h=t),r.__}function kt(t,a){return Er=8,Dr(function(){return t},a)}function ra(t){var a=Ae.context[t.__c],r=Lr(va++,9);return r.c=t,a?(r.__==null&&(r.__=!0,a.sub(Ae)),a.props.value):t.__}function gm(){for(var t;t=fc.shift();){var a=t.__H;if(t.__P&&a)try{a.__h.some(Io),a.__h.some(mi),a.__h=[]}catch(r){a.__h=[],Pe.__e(r,t.__v)}}}Pe.__b=function(t){Ae=null,lc&&lc(t)},Pe.__=function(t,a){t&&a.__k&&a.__k.__m&&(t.__m=a.__k.__m),mc&&mc(t,a)},Pe.__r=function(t){cc&&cc(t),va=0;var a=(Ae=t.__c).__H;a&&(pi===Ae?(a.__h=[],Ae.__h=[],a.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(a.__h.some(Io),a.__h.some(mi),a.__h=[],va=0)),pi=Ae},Pe.diffed=function(t){dc&&dc(t);var a=t.__c;a&&a.__H&&(a.__H.__h.length&&(fc.push(a)!==1&&sc===Pe.requestAnimationFrame||((sc=Pe.requestAnimationFrame)||fm)(gm)),a.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),pi=Ae=null},Pe.__c=function(t,a){a.some(function(r){try{r.__h.some(Io),r.__h=r.__h.filter(function(o){return!o.__||mi(o)})}catch(o){a.some(function(n){n.__h&&(n.__h=[])}),a=[],Pe.__e(o,r.__v)}}),uc&&uc(t,a)},Pe.unmount=function(t){pc&&pc(t);var a,r=t.__c;r&&r.__H&&(r.__H.__.some(function(o){try{Io(o)}catch(n){a=n}}),r.__H=void 0,a&&Pe.__e(a,r.__v))};var gc=typeof requestAnimationFrame=="function";function fm(t){var a,r=function(){clearTimeout(o),gc&&cancelAnimationFrame(a),setTimeout(t)},o=setTimeout(r,35);gc&&(a=requestAnimationFrame(r))}function Io(t){var a=Ae,r=t.__c;typeof r=="function"&&(t.__c=void 0,r()),Ae=a}function mi(t){var a=Ae;t.__c=t.__(),Ae=a}function gi(t,a){return!t||t.length!==a.length||a.some(function(r,o){return r!==t[o]})}function hc(t,a){return typeof a=="function"?a(t):a}var nt={close:e("path",{d:"M18 6L6 18M6 6l12 12"}),plus:e("path",{d:"M12 5v14M5 12h14"}),minus:e("path",{d:"M5 12h14"}),menu:e("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:e(k,null,e("circle",{cx:"5",cy:"12",r:"1.5"}),e("circle",{cx:"12",cy:"12",r:"1.5"}),e("circle",{cx:"19",cy:"12",r:"1.5"})),trend:e("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:e("path",{d:"M6 9l6 6 6-6"}),chevronRight:e("path",{d:"M9 6l6 6-6 6"}),chevronLeft:e("path",{d:"M15 6l-6 6 6 6"}),sun:e(k,null,e("circle",{cx:"12",cy:"12",r:"4"}),e("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:e("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:e(k,null,e("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),e("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:e(k,null,e("path",{d:"M12 20h9"}),e("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:e(k,null,e("path",{d:"M4 20h16"}),e("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:e(k,null,e("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),e("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),e("path",{d:"M20 3v5h-5"}),e("path",{d:"M4 21v-5h5"})),spinner:e("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:e("path",{d:"M6 4l14 8-14 8V4z"}),stop:e("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:e(k,null,e("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),e("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:e(k,null,e("path",{d:"M9 18V5l12-2v13"}),e("circle",{cx:"6",cy:"18",r:"3"}),e("circle",{cx:"18",cy:"16",r:"3"})),image:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("circle",{cx:"9",cy:"10",r:"2"}),e("path",{d:"M21 16l-5-5-8 9"})),help:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),e("path",{d:"M12 17h.01"})),calendar:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),e("path",{d:"M16 2v4M8 2v4M3 10h18"}),e("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:e(k,null,e("path",{d:"M15 3h6v6"}),e("path",{d:"M9 21H3v-6"}),e("path",{d:"M21 3l-7 7"}),e("path",{d:"M3 21l7-7"})),ban:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M5.6 5.6l12.8 12.8"})),pin:e(k,null,e("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),e("path",{d:"M12 15v6"})),minimize:e("path",{d:"M5 12h14"}),maximize:e("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:e(k,null,e("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),e("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:e(k,null,e("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M11 4v16"}),e("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M8 4v16"}),e("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M9 4v16"})),layoutDesktop:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 8h18"}),e("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 16h18"})),snapLeft:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M12 4v16"}),e("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M12 4v16"}),e("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:e(k,null,e("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),e("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:e(k,null,e("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),e("path",{d:"M9 9h6v6H9z"}),e("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:e("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:e(k,null,e("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),e("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:e(k,null,e("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),e("path",{d:"M17 8l-5-5-5 5"}),e("path",{d:"M12 3v12"})),rollback:e(k,null,e("path",{d:"M9 14L4 9l5-5"}),e("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:e(k,null,e("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),e("path",{d:"M3 3v5h5"}),e("path",{d:"M12 7v5l3 2"})),warning:e(k,null,e("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),e("path",{d:"M12 9v4"}),e("path",{d:"M12 17h.01"})),info:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 11v5"}),e("path",{d:"M12 8h.01"})),success:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M8 12l3 3 5-6"})),error:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M15 9l-6 6M9 9l6 6"})),check:e("path",{d:"M5 12l5 5L20 7"}),gear:e(k,null,e("circle",{cx:"12",cy:"12",r:"3"}),e("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:e(k,null,e("circle",{cx:"11",cy:"11",r:"7"}),e("path",{d:"M20 20l-3.5-3.5"})),download:e(k,null,e("path",{d:"M12 3v12"}),e("path",{d:"M7 10l5 5 5-5"}),e("path",{d:"M5 21h14"})),trash:e(k,null,e("path",{d:"M3 6h18"}),e("path",{d:"M8 6V4h8v2"}),e("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),e("path",{d:"M10 11v6M14 11v6"})),file:e(k,null,e("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M9 13h6M9 17h6"})),external:e(k,null,e("path",{d:"M15 3h6v6"}),e("path",{d:"M10 14L21 3"}),e("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 7v5l3 2"})),logout:e(k,null,e("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),e("path",{d:"M16 17l5-5-5-5"}),e("path",{d:"M21 12H9"})),lock:e(k,null,e("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),e("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:e(k,null,e("path",{d:"M12 2v10"}),e("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:e(k,null,e("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),e("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:e(k,null,e("path",{d:"M12 5v14"}),e("path",{d:"M6 13l6 6 6-6"})),arrowLeft:e(k,null,e("path",{d:"M19 12H5"}),e("path",{d:"M11 6l-6 6 6 6"})),arrowRight:e(k,null,e("path",{d:"M5 12h14"}),e("path",{d:"M13 6l6 6-6 6"})),arrowUp:e(k,null,e("path",{d:"M12 19V5"}),e("path",{d:"M6 11l6-6 6 6"})),upgrade:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 16V8"}),e("path",{d:"M8 12l4-4 4 4"})),zap:e("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:e("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:e(k,null,e("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),e("path",{d:"M18 15l4-4"}),e("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:e(k,null,e("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),e("path",{d:"M10 9v6M14 9v6"}),e("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:e(k,null,e("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),e("path",{d:"M12 14l4-4"}),e("path",{d:"M12 14h.01"})),activity:e("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:e(k,null,e("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),e("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),e("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),e("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:e(k,null,e("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),e("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),e("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:e(k,null,e("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),e("path",{d:"M8 21h8M12 17v4"})),hardDrive:e(k,null,e("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),e("path",{d:"M5.5 13L8 4h8l2.5 9"}),e("path",{d:"M6 17h.01M10 17h.01"})),ssd:e(k,null,e("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),e("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),e("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),e("path",{d:"M19 10v4"})),controller:e(k,null,e("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),e("path",{d:"M6 16v3M10 16v3M14 16v3"}),e("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),e("path",{d:"M14 9h4M14 12h4"})),memory:e(k,null,e("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),e("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),e("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:e(k,null,e("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),e("path",{d:"M9 10V3h6v7"}),e("path",{d:"M11 6h.01M13 6h.01"})),thermometer:e("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:e(k,null,e("path",{d:"M12 22v-5"}),e("path",{d:"M9 8V2M15 8V2"}),e("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:e(k,null,e("path",{d:"M9 18h6M10 22h4"}),e("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:e(k,null,e("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),e("circle",{cx:"12",cy:"13",r:"4"})),video:e(k,null,e("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),e("path",{d:"M16 10l6-3v10l-6-3z"})),os:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 9h18"}),e("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:e(k,null,e("path",{d:"M4 17l6-5-6-5"}),e("path",{d:"M12 19h8"})),package:e(k,null,e("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),e("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:e(k,null,e("path",{d:"M12 3l9 5-9 5-9-5z"}),e("path",{d:"M3 13l9 5 9-5"}),e("path",{d:"M3 17.5l9 5 9-5"})),database:e(k,null,e("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),e("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),e("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:e(k,null,e("path",{d:"M9 6h11M9 12h11M9 18h11"}),e("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:e(k,null,e("path",{d:"M7 4L3 8l4 4"}),e("path",{d:"M3 8h14"}),e("path",{d:"M17 12l4 4-4 4"}),e("path",{d:"M21 16H7"})),tag:e(k,null,e("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),e("path",{d:"M7.5 7.5h.01"})),user:e(k,null,e("circle",{cx:"12",cy:"8",r:"4"}),e("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:e(k,null,e("circle",{cx:"12",cy:"13",r:"8"}),e("path",{d:"M12 9v4l2 2"}),e("path",{d:"M10 2h4"})),heart:e("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:e(k,null,e("path",{d:"M3 11l9-8 9 8"}),e("path",{d:"M5 9.5V20h14V9.5"}),e("path",{d:"M10 20v-6h4v6"})),settings:e(k,null,e("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),e("circle",{cx:"15",cy:"6",r:"2"}),e("circle",{cx:"9",cy:"12",r:"2"}),e("circle",{cx:"17",cy:"18",r:"2"})),addons:e(k,null,e("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:e(k,null,e("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),e("path",{d:"M21 3v6h-6"}),e("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:e(k,null,e("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),e("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:e("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:e(k,null,e("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),e("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:e(k,null,e("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),e("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),e("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:e(k,null,e("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),e("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:e(k,null,e("path",{d:"M3 3v18h18"}),e("path",{d:"M7 15l4-5 3 3 5-7"})),network:e(k,null,e("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),e("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),e("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),e("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:e(k,null,e("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),e("circle",{cx:"9",cy:"11",r:"3"}),e("path",{d:"M15 9h3M15 13h3"}),e("path",{d:"M6 17v3M10 17v3"})),cpu:e(k,null,e("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),e("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),e("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:e(k,null,e("circle",{cx:"12",cy:"12",r:"2"}),e("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),e("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),e("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),e("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:e("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:e(k,null,e("circle",{cx:"8",cy:"15",r:"4"}),e("path",{d:"M10.8 12.2L20 3"}),e("path",{d:"M16 7l3 3"}),e("path",{d:"M14 9l2 2"})),film:e(k,null,e("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),e("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:e(k,null,e("path",{d:"M3 20h18"}),e("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:e(k,null,e("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),e("path",{d:"M12 14l4-4"}),e("path",{d:"M12 14h.01"})),debug:e(k,null,e("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),e("path",{d:"M12 11v9"}),e("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),e("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 11v5"}),e("path",{d:"M12 8h.01"})),docs:e(k,null,e("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),e("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M3 12h18"}),e("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:e("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:e(k,null,e("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),e("path",{d:"M9 12l2 2 4-4"})),sparkles:e(k,null,e("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),e("path",{d:"M19 3v4M17 5h4"}),e("path",{d:"M19 17v4M17 19h4"})),smartphone:e(k,null,e("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),e("path",{d:"M11 18h2"})),chat:e(k,null,e("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),e("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:e(k,null,e("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M9 13h6M9 17h6"})),filePen:e(k,null,e("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:e(k,null,e("path",{d:"M6 11h4"}),e("path",{d:"M8 9v4"}),e("path",{d:"M15 12h.01"}),e("path",{d:"M18 10h.01"}),e("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:e(k,null,e("circle",{cx:"6",cy:"6",r:"2.5"}),e("circle",{cx:"6",cy:"18",r:"2.5"}),e("circle",{cx:"18",cy:"8",r:"2.5"}),e("path",{d:"M6 8.5v7"}),e("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:e(k,null,e("circle",{cx:"12",cy:"12",r:"2"}),e("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),e("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:e(k,null,e("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),e("path",{d:"M8 21h8M12 17v4"}),e("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folder:e("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),folderOpen:e(k,null,e("path",{d:"M3 18V7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1"}),e("path",{d:"M3 18l3.2-7a1.6 1.6 0 0 1 1.5-1H21l-3 8.4a1.6 1.6 0 0 1-1.5 1.1H4.5A1.5 1.5 0 0 1 3 18z"})),folderPlus:e(k,null,e("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),e("path",{d:"M12 10.5v6M9 13.5h6"})),disc:e(k,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("circle",{cx:"12",cy:"12",r:"2.5"})),folderShare:e(k,null,e("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),e("path",{d:"M12 15v3"}),e("circle",{cx:"12",cy:"20",r:"2"}),e("path",{d:"M3 20h7M14 20h7"})),sync:e(k,null,e("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),e("path",{d:"M4 4v5h5"}),e("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),e("path",{d:"M20 20v-5h-5"})),tv:e(k,null,e("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),e("path",{d:"M17 2l-5 5-5-5"})),battery:e(k,null,e("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),e("path",{d:"M22 11v2"}),e("path",{d:"M6 11v2M10 11v2"})),eye:e(k,null,e("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),e("circle",{cx:"12",cy:"12",r:"3"})),mail:e(k,null,e("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),e("path",{d:"M3 7l9 6 9-6"})),router:e(k,null,e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"2"}),e("path",{d:"M7 16.5h.01M11 16.5h.01M16 13V9"}),e("path",{d:"M13.5 6.8a3.5 3.5 0 0 1 5 0"}),e("path",{d:"M11.4 4.4a6.6 6.6 0 0 1 9.2 0"})),wifi:e(k,null,e("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),e("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),e("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),e("circle",{cx:"12",cy:"19",r:"1"}))},S=({icon:t,size:a=16,className:r})=>e("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:r},typeof t=="string"?nt[t]:t),it=({icon:t,tone:a,spin:r=!1,className:o=""})=>e("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${o}`},e(S,{icon:t,size:18,className:r?"animate-spin":void 0}));var Va="blue",xc="26 26 26",oa=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:xc,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:xc,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],wc={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},Fo=t=>oa.find(a=>a.id===t),ya=t=>`rgb(${t.shades[t.swatch||600]})`;function Or(t,a=Va,r=typeof document>"u"?null:document.documentElement){if(!r)return;let o=Fo(t)||Fo(a)||Fo(Va);Object.keys(o.shades).forEach(s=>{r.style.setProperty(`--accent-${s}`,o.shades[s])}),r.style.setProperty("--accent-on",o.on||"255 255 255"),r.style.setProperty("--accent-safe",o.safe||"22 163 74");let n=`rgb(${(o.on||"255 255 255").split(" ").join(",")})`,i=s=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${s}</svg>`)}")`;r.style.setProperty("--accent-check",i(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${n}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),r.style.setProperty("--accent-dot",i(`<circle cx='8' cy='8' r='3' fill='${n}'/>`))}function fi(t){typeof document>"u"||document.documentElement.classList.toggle("dark",!!t)}function bi(t){typeof document>"u"||document.documentElement.classList.toggle("glass",!!t)}var zo=[{id:"one",label:"One UI"},{id:"corner",label:"Corner"},{id:"simple",label:"Simple"}],Pr="one",vc=(t,a=Pr)=>zo.some(r=>r.id===t)?t:a;function hi(t){typeof document>"u"||document.documentElement.setAttribute("data-menu",vc(t))}function xi(t="menuStyle",a=Pr){try{return vc(localStorage.getItem(t),a)}catch{return a}}var Rr=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],Tt=t=>Rr.indexOf(t)!==-1?`oui-tone-${t}`:"";function wi(t="accentColor",a=Va){try{let r=localStorage.getItem(t);if(r&&wc[r]&&(r=wc[r]),r&&Fo(r))return r}catch{}return a}function vi(t="darkMode"){try{let a=localStorage.getItem(t);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function yi(t="surfaceGlass"){try{return localStorage.getItem(t)==="true"}catch{return!1}}function Qe(t,a){try{localStorage.setItem(t,String(a))}catch{}}var bm=t=>{try{let a=JSON.parse(localStorage.getItem(t));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},Ka=t=>[].concat(t?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Br=(t,a,r)=>t&&t[r]||Rr[(r?a.indexOf(r)+1:0)%Rr.length],hm={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},ki=({item:t})=>{let a=Ka(t);return a.length?e("span",{className:"flex items-center gap-1 shrink-0"},a.map((r,o)=>e("span",{key:o,title:r.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${hm[r.tone]||"bg-blue-600 text-on-accent"}`},r.n>99?"99+":r.n))):null},xm="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",wm=({items:t,active:a,onSelect:r,open:o=!0,storageKey:n="sidebarCollapsedSections",footer:i,mark:s="tile",tones:l})=>{let[c,d]=y(()=>bm(n)),u=kt(b=>{d(M=>{let v=new Set(M);v.has(b)?v.delete(b):v.add(b);try{localStorage.setItem(n,JSON.stringify([...v]))}catch{}return v})},[n]),m=t.filter(b=>!b.section),p=[...new Set(t.filter(b=>b.section).map(b=>b.section))],g=b=>`oui-side-row ${b?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${b?s==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${s==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${o?"":"justify-center"}`,f=b=>e("span",{className:`w-2.5 h-2.5 rounded-full ${b.some(M=>M.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),h=b=>{let M=!b.href&&b.id===a,v=Ka(b),E=e(k,null,e("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${M?s==="corner"?"text-blue-600 dark:text-blue-400":xm:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},e(S,{icon:b.icon,size:20}),!o&&v.length>0&&e("span",{className:"absolute -top-0.5 -right-0.5 flex"},f(v))),o&&e("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},e("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${M?"font-semibold":"font-medium"}`},b.label),e(ki,{item:b}),b.href&&e("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return b.href?e("a",{key:b.id,href:b.href,target:"_blank",rel:"noopener noreferrer",title:o?void 0:b.label,className:g(!1)},E):e("button",{key:b.id,type:"button",onClick:()=>r(b.id),title:o?void 0:b.label,"aria-current":M?"page":void 0,className:g(M)},E)};return e("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 self-start max-h-full overflow-hidden ${o?"w-64":"w-0 md:w-20"}`},e("nav",{className:"min-h-0 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&e("div",{className:`oui-side-group space-y-0.5 pb-2 ${Tt(Br(l,p,""))}`},m.map(h)),p.map(b=>{let M=t.filter(A=>A.section===b),v=M.some(A=>A.id===a),E=o&&c.has(b)&&!v,L=`sidebar-section-${b.toLowerCase().replace(/\s+/g,"-")}`;return e("div",{key:b,className:"pt-2"},o?e("button",{type:"button",onClick:()=>u(b),"aria-expanded":!E,"aria-controls":L,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},e(S,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${E?"-rotate-90":""}`}),e("span",{className:"flex-1 text-left"},b),E&&M.some(A=>Ka(A).length)&&f(M.flatMap(Ka)),E&&e("span",{className:"text-[10px] font-normal normal-case tracking-normal"},M.length)):e("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!E&&e("div",{id:L,className:`oui-side-group space-y-0.5 ${Tt(Br(l,p,b))}`},M.map(h)))})),o&&i&&e("div",{className:"oui-sidebar-foot shrink-0 px-6 py-3 text-center"},i))},yc=wm;var Uo=t=>{let a=t>>>0;return()=>{a=a+1831565813>>>0;let r=a;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}},Le=t=>Math.round(t*10)/10,vm=t=>{let a=`M${Le(t[0][0])} ${Le(t[0][1])}`;for(let o=1;o<t.length-1;o+=1){let n=(t[o][0]+t[o+1][0])/2,i=(t[o][1]+t[o+1][1])/2;a+=` Q${Le(t[o][0])} ${Le(t[o][1])} ${Le(n)} ${Le(i)}`}let r=t[t.length-1];return`${a} L${Le(r[0])} ${Le(r[1])}`},Ci=t=>`${t} L1620 1020 L-20 1020 Z`,ka=(t,a,r,o=.55,n=7)=>{let i=Uo(t),s=1<<n,l=new Array(s+1).fill(0);l[0]=i(),l[s]=i();let c=s,d=1;for(;c>1;){let g=c/2;for(let f=g;f<s;f+=c)l[f]=(l[f-g]+l[f+g])/2+(i()-.5)*d;d*=o,c=g}let u=Math.min(...l),m=Math.max(...l),p=l.map((g,f)=>[f/s*1640-20,a-(g-u)/(m-u||1)*r]);return Ci(`M${p.map(g=>`${Le(g[0])} ${Le(g[1])}`).join(" L")}`)},kc=(t,a,r,o,n=0,i=1,s=40)=>{let l=[];for(let c=0;c<=s;c+=1){let d=c/s*1640-20;l.push([d,t+a*Math.sin(d/r*Math.PI*2+o)+n*Math.sin(d/i*Math.PI*2+o*1.7)])}return vm(l)},ym=(t,a,r,o="#fff")=>{let n=Uo(t),i="";for(let s=0;s<a;s+=1){let l=n()>.92;i+=`<circle cx="${Le(n()*1600)}" cy="${Le(n()*r)}" r="${l?1.6:Le(.5+n()*.7)}" fill="${o}" opacity="${Le(.3+n()*.6)}"/>`}return i},jr=(t,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${t}</svg>`,Na=(t,a,r=0,o=1)=>`<linearGradient id="${t}" x1="0" y1="0" x2="${r}" y2="${o}">${a.map(([n,i,s=1])=>`<stop offset="${n}" stop-color="${i}" stop-opacity="${s}"/>`).join("")}</linearGradient>`,Fr=(t,a,r=.5,o=.5,n=.5)=>`<radialGradient id="${t}" cx="${r}" cy="${o}" r="${n}">${a.map(([i,s,l=1])=>`<stop offset="${i}" stop-color="${s}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,jo=(t,a)=>`<filter id="${t}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,km=()=>{let t=Uo(5),a=(o,n,i,s,l)=>n+i*Math.sin(o/s*Math.PI*2+l)+i*.4*Math.sin(o/(s*.43)*Math.PI*2+l*1.7),r=(o,n,i,s,l,c,d)=>{let u="";for(let m=-20;m<1620;m+=d){let p=a(m,o,n,i,s),g=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+s*3))+t()*.2);u+=`<rect x="${Le(m)}" y="${Le(p-g)}" width="${Le(d*.9)}" height="${Le(g)}" fill="url(#${l})" opacity="${Le(.35+t()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return jr(`<rect width="1600" height="1000" fill="url(#sky)"/>${ym(7,190,700)}<g opacity="0.45">${r(300,50,1300,2.4,"gv",220,9)}</g>`+r(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${ka(11,860,150,.5)}" fill="#060c18"/><path d="${ka(12,940,90,.6)}" fill="#010308"/>`,Na("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Na("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Na("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+Fr("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+jo("wide",14)+jo("fine",2))},Nm=()=>jr(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${ka(21,640,230,.52)}" fill="#a05a8c"/><path d="${ka(22,720,210,.55)}" fill="#76406f"/><path d="${ka(23,810,190,.55)}" fill="#4d2a5a"/><path d="${ka(24,900,160,.6)}" fill="#2a1838"/><path d="${ka(25,980,110,.6)}" fill="#160c20"/>`,Na("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+Fr("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Cm=()=>{let t=(a,r,o,n,i,s=1)=>`<path d="${Ci(kc(a,r,o,n,r*.35,o*.37))}" fill="${i}" opacity="${s}"/>`;return jr('<rect width="1600" height="1000" fill="url(#sky)"/>'+t(380,40,1300,.2,"#38bdf8",.45)+t(470,46,1e3,1.4,"#0ea5e9",.7)+t(570,52,1200,2.6,"#0284c7")+t(670,48,900,3.4,"#0369a1")+t(770,44,1100,4.6,"#075985")+t(870,40,800,5.5,"#0c4a6e"),Na("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Mm=()=>{let t=(a,r,o,n,i)=>`<path d="${Ci(kc(a,r,o,n,r*.25,o*.5,30))}" fill="${i}"/>`;return jr('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+t(560,60,1700,.6,"#fcd9a6")+t(650,70,1400,2.2,"#f8bf7c")+t(750,60,1500,3.9,"#ee9b55")+t(850,55,1200,5,"#d9773a")+t(940,40,1e3,1,"#b45a2a"),Na("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+Fr("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},$m=()=>{let t=Uo(31),a=n=>{let i=Math.pow(t(),1.5),s=1e3-i*1e3*.98,l=t()*(1-i*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=n?8+t()*16:1+t()*2.6;return`<circle cx="${Le(t()*1600)}" cy="${Le(s)}" r="${Le(d)}" fill="${c}" opacity="${Le((n?.18:.35)+(1-i)*.55)}"/>`},r="",o="";for(let n=0;n<26;n+=1)r+=a(!0);for(let n=0;n<260;n+=1)o+=a(!1);return jr(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${r}</g><g filter="url(#halo)">${o}</g>${o}`,Na("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+Fr("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+Fr("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+jo("bokeh",9)+jo("halo",4))},Sm=t=>`url("data:image/svg+xml,${encodeURIComponent(t)}")`,Ir=t=>({backgroundImage:Sm(t()),backgroundSize:"cover",backgroundPosition:"center"}),Ni=null,_m=()=>(Ni||(Ni={aurora:Ir(km),mountains:Ir(Nm),waves:Ir(Cm),dunes:Ir(Mm),embers:Ir($m)}),Ni),Wo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Nc=t=>t.drawn?{id:t.id,label:t.label,dark:t.dark,style:_m()[t.drawn]}:t,Ho=()=>Wo.map(Nc),Tm=Wo.map(t=>t.id),zr="wash",qo=(t,a,r="Your picture")=>t==="custom"&&a?{id:"custom",label:r,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Nc(Wo.find(o=>o.id===t)||Wo[0]),Cc=t=>new Promise((a,r)=>{if(!t||!/^image\//.test(t.type)){r(new Error("That is not a picture."));return}let o=URL.createObjectURL(t),n=new Image;n.onload=()=>{try{let i=Math.min(1,2560/n.naturalWidth,1600/n.naturalHeight),s=Math.max(1,Math.round(n.naturalWidth*i)),l=Math.max(1,Math.round(n.naturalHeight*i)),c=document.createElement("canvas");c.width=s,c.height=l;let d=c.getContext("2d");d.drawImage(n,0,0,s,l);let u=d.getImageData(0,0,Math.max(1,Math.round(s/4)),Math.max(1,Math.round(l/2))).data,m=0,p=0;for(let g=0;g<u.length;g+=4*16)m+=.2126*u[g]+.7152*u[g+1]+.0722*u[g+2],p+=1;a({url:c.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(i){r(i)}finally{URL.revokeObjectURL(o)}},n.onerror=()=>{URL.revokeObjectURL(o),r(new Error("The picture could not be read."))},n.src=o}),Mc=(t="wallpaper")=>{try{let a=localStorage.getItem(t);return a==="custom"||Tm.indexOf(a)!==-1?a:zr}catch{return zr}},$c=(t="wallpaperPicture")=>{try{let a=localStorage.getItem(t);if(!a)return null;let r=JSON.parse(a);return r&&typeof r.url=="string"&&r.url.startsWith("data:image/")?{url:r.url,dark:!!r.dark}:null}catch{return null}},Mi=(t,a)=>{try{return a?localStorage.setItem(t,JSON.stringify(a)):localStorage.removeItem(t),!0}catch{return!1}};var Ya=({active:t,onClick:a,icon:r,label:o,disabled:n})=>e("button",{type:"button",onClick:a,"aria-pressed":t,disabled:n,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${t?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},e(S,{icon:r,size:16}),o),$i=({children:t})=>e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},t),Sc=({label:t,active:a,onClick:r,className:o="",style:n,t:i=s=>s})=>e("button",{type:"button",onClick:r,title:t,"aria-label":`${i("Wallpaper")}: ${t}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},e("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${o} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:n}),e("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},t)),Am=({active:t,onClick:a,label:r})=>e("button",{type:"button",onClick:a,"aria-pressed":t,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${t?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},r),Go=({dark:t,setDark:a,accent:r,setAccent:o,glass:n,setGlass:i,menu:s,setMenu:l,presets:c=oa,layout:d,wallpaper:u,onDone:m,t:p=g=>g})=>e(k,null,e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Mode")),e("div",{className:"grid grid-cols-2 gap-1"},e(Ya,{active:!t,onClick:()=>a(!1),icon:"sun",label:p("Light")}),e(Ya,{active:t,onClick:()=>a(!0),icon:"moon",label:p("Dark")})),i&&e(k,null,e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Surface")),e("div",{className:"grid grid-cols-2 gap-1"},e(Ya,{active:!n,onClick:()=>i(!1),icon:"stop",label:p("Solid")}),e(Ya,{active:n,onClick:()=>i(!0),icon:"layers",label:p("Glass")}))),l&&e(k,null,e($i,null,p("Menu")),e("div",{className:"grid grid-cols-3 gap-1"},zo.map(g=>e(Am,{key:g.id,active:s===g.id,onClick:()=>l(g.id),label:p(g.label)})))),d&&e(k,null,e($i,null,p("Layout")),e("div",{className:"grid grid-cols-2 gap-1"},e(Ya,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:p("Classic")}),e(Ya,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:p("Desktop")})),!d.available&&e("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},p("The desktop needs a wider window."))),e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Color")),e("div",{className:"flex flex-wrap gap-2.5 p-0.5"},c.map(g=>{let f=g.id===r;return e("button",{key:g.id,type:"button",onClick:()=>o(g.id),title:p(g.label),"aria-label":p(g.label),"aria-pressed":f,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${f?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:ya(g)}})})),u&&e(k,null,e($i,null,p("Wallpaper")),e("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},Ho().map(g=>e(Sc,{key:g.id,label:p(g.label),t:p,active:u.id===g.id,onClick:()=>u.set(g.id),className:g.className,style:g.style})),u.custom&&e(Sc,{label:u.customLabel||p("Your picture"),t:p,active:u.id==="custom",onClick:()=>u.set("custom"),style:{backgroundImage:`url("${u.custom.url}")`}}),e("button",{type:"button",onClick:()=>{m&&m(),u.choose()},title:p("Choose a picture from this computer"),"aria-label":p("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},e("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},e(S,{icon:"upload",size:16})),e("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},p("Your own\u2026")))),u.custom&&e("button",{type:"button",onClick:u.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},e(S,{icon:"trash",size:14}),p("Remove your picture")))),Em=t=>{let{dark:a}=t,r=t.t||(s=>s),[o,n]=y(!1),i=B(null);return G(()=>{if(!o)return;let s=c=>{i.current&&!i.current.contains(c.target)&&n(!1)},l=c=>{c.key==="Escape"&&n(!1)};return document.addEventListener("mousedown",s),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",s),document.removeEventListener("keydown",l)}},[o]),e("div",{className:"relative",ref:i},e("button",{type:"button",onClick:()=>n(!o),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":r("Appearance"),"aria-haspopup":"true","aria-expanded":o,title:r("Appearance")},e(S,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),o&&e("div",{className:`absolute right-0 mt-2 min-w-[200px] ${t.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":r("Appearance")},e(Go,{...t,onDone:()=>n(!1)})))},Ja=Em;var Yt=(t,a,r)=>{G(()=>{if(!t)return;let o=i=>{r.some(s=>s.current&&s.current.contains(i.target))||a(!1)},n=i=>{i.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",n),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",n)}},[t])},Lm=t=>{let a=String(t||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},_c="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Dm=({n:t})=>t>0?e("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},t>99?"99+":t):null,Si=({icon:t,tone:a,onClick:r,children:o})=>e("button",{type:"button",role:"menuitem",onClick:r,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t&&e(S,{icon:t,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),o),Om=({account:t,theme:a,t:r=o=>o})=>{let[o,n]=y(!1),[i,s]=y("main"),l=B(null);Yt(o,n,[l]);let c=t.items||[],d=c.filter(h=>h.tone!=="danger"),u=c.filter(h=>h.tone==="danger"),m=t.initials||Lm(t.name),p=a&&(a.presets||oa).find(h=>h.id===a.accent),g=h=>()=>{n(!1),h.onClick&&h.onClick()},f=e("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return e("div",{className:"relative shrink-0",ref:l},e("button",{type:"button",onClick:()=>{s("main"),n(!o)},"aria-haspopup":"true","aria-expanded":o,"aria-label":(t.label||"Account")+(t.badge>0?` (${t.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},e("span",{className:"relative shrink-0"},e("span",{className:`${_c} w-8 h-8 text-xs`},m),t.badge>0&&e("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},t.badge>99?"99+":t.badge)),e("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},t.name),e(S,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),o&&e("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},e("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},e("div",{className:"flex items-center gap-3"},e("span",{className:`${_c} w-10 h-10 text-sm shadow-sm`},m),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},t.name),(t.tag||t.subtitle)&&e("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},t.tag&&e("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},t.tag),t.subtitle&&e("span",{className:"truncate"},t.subtitle)))),t.extra&&e("div",{className:"mt-3"},t.extra)),i==="look"&&a?e("div",{className:"grid gap-1.5",role:"group","aria-label":r("Appearance")},e("button",{type:"button",onClick:()=>s("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e(S,{icon:"chevronLeft",size:16,className:"text-gray-400"}),r("Appearance")),e("div",{className:"px-2.5 pb-1 grid gap-1.5"},e(Go,{...a,t:r,onDone:()=>n(!1)}))):e(k,null,a&&e(Si,{icon:a.dark?"moon":"sun",onClick:()=>s("look")},e("span",{className:"flex-1"},r("Appearance")),p&&e("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:ya(p)}}),e(S,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&f,d.map(h=>e(Si,{key:h.label,icon:h.icon,onClick:g(h)},e("span",{className:"flex-1"},h.label),e(Dm,{n:h.count}))),u.length>0&&(a||d.length>0)&&f,u.map(h=>e(Si,{key:h.label,icon:h.icon,tone:"danger",onClick:g(h)},h.label)))))},_i=Om;var Vo=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Ti=({name:t,href:a})=>e("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},t),Pm=({compact:t=!1,extra:a=[],className:r=""})=>t?e("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${r}`},e("span",{className:"block whitespace-nowrap"},"One UI by ",e(Ti,{...Vo[0]})),e("span",{className:"block whitespace-nowrap"},"Designed by ",e(Ti,{...Vo[1]}))):e("div",{className:`space-y-3 text-sm ${r}`},[...a,...Vo].map(o=>e("div",{key:o.label,className:"flex justify-between items-baseline gap-4"},e("span",{className:"text-gray-600 dark:text-gray-400"},o.label),o.href?e(Ti,{...o}):e("span",{className:"text-gray-900 dark:text-white text-right"},o.name)))),Ca=Pm;var Rm=3e3,Bm=3;var Tc=0,Ft=[],Ai=new Set,Ac=()=>Ai.forEach(t=>t(Ft)),Ko=t=>{let a=Ft.length;Ft=Ft.filter(r=>r.id!==t),Ft.length!==a&&Ac()},he=(t,a="success")=>{if(t==null||t===""||t===!1)return;Tc+=1;let r=Tc;Ft=Ft.filter(o=>o.message!==t),Ft=[...Ft,{id:r,message:t,kind:a}].slice(-Bm),Ac(),setTimeout(()=>Ko(r),Rm)},Ei=t=>(Ai.add(t),t(Ft),()=>Ai.delete(t));var Im="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",Ec={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},Fm={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var zm=t=>({inset:t==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),jm=({position:t="bottom",top:a=!1,className:r="",children:o})=>{let[n,i]=y([]),s=B(null);G(()=>Ei(i),[]);let l=[].concat(o).filter(Boolean).length,c=n.length+l;return G(()=>{let d=s.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let u=d.matches(":popover-open");c&&!u&&d.showPopover(),!c&&u&&d.hidePopover()}catch{}},[c,a]),e("div",{ref:s,popover:a?"manual":void 0,style:a?{...zm(t),display:c?void 0:"none"}:void 0,className:`fixed inset-x-0 ${t==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${r}`,role:"status","aria-live":"polite"},o,n.map(d=>{let u=Ec[d.kind]||Ec.success;return e("button",{key:d.id,type:"button",onClick:()=>Ko(d.id),className:`${Im} max-w-[min(36rem,100%)] ${Fm[t]}`},e("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${u.tone}`},e(S,{icon:u.icon,size:13})),e("span",{className:"min-w-0"},d.message))}))},Li=()=>{let[t,a]=y("");return[t,o=>{if(o&&typeof o=="object"&&!Array.isArray(o)&&"ok"in o){o.ok?(he(o.text),a("")):a(o);return}o&&he(o),a("")}]},Wr=jm;var Xa={viewer:null,player:null},Di=new Set,Wm=()=>Di.forEach(t=>t(Xa)),Za=t=>{Xa={...Xa,...t},Wm()},Um=new Set(["image","video","audio"]),Yo=(t,a=0)=>{let r=t||[],o=r[Math.min(Math.max(0,a),r.length-1)],n=r.filter(s=>s&&s.url&&Um.has(s.kind));if(!n.length)return;let i=n.includes(o)?o:n[0];if(i.kind==="audio"){let s=n.filter(l=>l.kind==="audio");Za({player:{queue:s,index:s.indexOf(i),started:Date.now()}})}else{let s=n.filter(l=>l.kind!=="audio");Za({viewer:{items:s,index:s.indexOf(i)}})}},Qa=t=>{let a=Xa.viewer;!a||a.items.length<2||Za({viewer:{...a,index:(a.index+t+a.items.length)%a.items.length}})},Ur=t=>{let a=Xa.player;if(!a)return;let r=a.index+t;r<0||r>=a.queue.length||Za({player:{...a,index:r,started:Date.now()}})},Hr=()=>Za({viewer:null}),Oi=()=>Za({player:null}),qr=t=>(Di.add(t),t(Xa),()=>Di.delete(t));var Hm={of:(t,a)=>`${t} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},Jo="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",qm=({text:t,className:a=""})=>{let r={...Hm,...t},[o,n]=y(null);if(G(()=>qr(c=>n(c.viewer)),[]),G(()=>{if(!o)return;let c=u=>{u.key==="Escape"?(u.stopPropagation(),Hr()):u.key==="ArrowRight"?Qa(1):u.key==="ArrowLeft"&&Qa(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",c,!0)}},[!!o]),!o)return null;let i=o.items[o.index],s=o.items.length>1,l=c=>{c.target===c.currentTarget&&Hr()};return e("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":i.name,onClick:l},e("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},e("div",{className:"min-w-0 flex-1"},e("div",{className:"truncate text-sm font-medium"},i.name),s&&e("div",{className:"text-xs text-white/60 tabular-nums"},r.of(o.index+1,o.items.length))),e("a",{className:Jo,href:i.download||i.url,download:i.name,title:r.download,"aria-label":r.download},e(S,{icon:"download",size:18})),e("button",{type:"button",className:Jo,onClick:Hr,title:r.close,"aria-label":r.close},e(S,{icon:"close",size:18}))),e("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:l},i.kind==="video"?e("video",{key:i.url,src:i.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):e("img",{key:i.url,src:i.url,alt:i.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),s&&e("button",{type:"button",className:`${Jo} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Qa(-1),title:r.previous,"aria-label":r.previous},e(S,{icon:"chevronLeft",size:22})),s&&e("button",{type:"button",className:`${Jo} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Qa(1),title:r.next,"aria-label":r.next},e(S,{icon:"chevronRight",size:22}))))},Lc=qm;var Gm={player:"Music player",of:(t,a)=>`${t} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Dc=t=>!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,Pi="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",Vm=({text:t,className:a=""})=>{let r={...Gm,...t},[o,n]=y(null),[i,s]=y(!1),[l,c]=y(0),[d,u]=y(0),m=B(null);G(()=>qr(h=>n(h.player)),[]);let p=o?o.queue[o.index]:null;if(G(()=>{let h=m.current;!h||!p||(c(0),u(0),h.src=p.url,h.play().catch(()=>s(!1)))},[p&&p.url,o&&o.started]),!o||!p)return null;let g=o.queue.length,f=()=>{let h=m.current;h&&(h.paused?h.play().catch(()=>{}):h.pause())};return e("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":r.player},e("audio",{ref:m,preload:"metadata",onPlay:()=>s(!0),onPause:()=>s(!1),onTimeUpdate:h=>c(h.currentTarget.currentTime),onLoadedMetadata:h=>u(h.currentTarget.duration),onDurationChange:h=>u(h.currentTarget.duration),onEnded:()=>{o.index+1<g?Ur(1):s(!1)}}),e("div",{className:"flex items-center gap-2"},e("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},e(S,{icon:"music",size:20})),e("div",{className:"min-w-0 flex-1"},e("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Dc(l)," / ",Dc(d),g>1&&` \xB7 ${r.of(o.index+1,g)}`)),e("button",{type:"button",className:Pi,onClick:()=>Ur(-1),disabled:o.index===0,title:r.previous,"aria-label":r.previous},e(S,{icon:"chevronLeft",size:16})),e("button",{type:"button",onClick:f,title:i?r.pause:r.play,"aria-label":i?r.pause:r.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},e(S,{icon:i?"pause":"start",size:16})),e("button",{type:"button",className:Pi,onClick:()=>Ur(1),disabled:o.index+1>=g,title:r.next,"aria-label":r.next},e(S,{icon:"chevronRight",size:16})),e("button",{type:"button",className:Pi,onClick:()=>{m.current&&m.current.pause(),Oi()},title:r.close,"aria-label":r.close},e(S,{icon:"close",size:16}))),e("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":r.position,onInput:h=>{let b=Number(h.currentTarget.value);m.current&&(m.current.currentTime=b),c(b)}}))},Oc=Vm;var kw=_t(null);var Km=_t(null);var Ym=()=>{let t=[],a=new Set,r=()=>a.forEach(o=>o());return{set:(o,n)=>{let i=t.findIndex(s=>s.key===o);if(i===-1)t=[...t,{key:o,node:n}];else{if(t[i].node===n)return;t=t.map(s=>s.key===o?{key:o,node:n}:s)}r()},drop:o=>{t=t.filter(n=>n.key!==o),r()},get:()=>t,subscribe:o=>(a.add(o),()=>a.delete(o))}},Pc=(t,a)=>{let[r,o]=y(()=>a(t));return Ne(()=>{let n=()=>o(()=>a(t));return n(),t.subscribe(n)},[t]),r},Jm=t=>t.get().length>0,Xm=t=>t.get(),Zm=t=>Pc(t,Jm),Qm=({slot:t})=>e(k,null,Pc(t,Xm).map(a=>e(k,{key:a.key},a.node)));var Rc=({width:t,page:a,wideAt:r=860,railAt:o=600,pageRef:n,pageClass:i="",children:s})=>{let[l]=y(Ym),c=Zm(l),[d,u]=y("list"),m=t>=r?"wide":t>=o?"rail":"drill",p=m==="drill";return e(Km.Provider,{value:{slot:l,page:a,win:!0,drill:p,show:u}},e("div",{className:"oui-wcols","data-size":m,"data-list":c?"1":"0","data-view":p&&c?d:"all"},e("nav",{className:`oui-wcol scrollbar-thin ${Tt(a&&a.tone)}`,"aria-label":a&&a.label},e(Qm,{slot:l})),e("div",{ref:n,className:`oui-win-page ${i}`},p&&c&&e("div",{className:"oui-wback"},e("button",{type:"button",onClick:()=>u("list"),className:"oui-back-btn"},e(S,{icon:nt.chevronLeft,size:18}),a&&a.label)),s)))},e0=["blue","green","red","amber","violet","gray"],t0=t=>`oui-hue-${e0.indexOf(t)!==-1?t:"gray"}`,Bc=({icon:t,hue:a,size:r="md",html:o,children:n})=>e("span",{className:`oui-glyph-tile oui-glyph-${r} ${t0(a)}`,"aria-hidden":"true"},o?e("span",{className:"oui-glyph-html",dangerouslySetInnerHTML:{__html:o}}):n||(t?e(S,{icon:t,size:r==="lg"?18:15}):null));var Ic=t=>{let a=t.currentTarget.classList.contains("oui-col-bar"),r=a&&t.key==="ArrowRight"?"ArrowDown":a&&t.key==="ArrowLeft"?"ArrowUp":t.key;if(["ArrowDown","ArrowUp","Home","End"].indexOf(r)===-1)return;let o=[...t.currentTarget.querySelectorAll("[data-oui-row]")].filter(s=>s.offsetParent!==null);if(!o.length)return;let n=o.indexOf(document.activeElement),i=n;r==="ArrowDown"&&(i=n<0?0:Math.min(o.length-1,n+1)),r==="ArrowUp"&&(i=n<0?0:Math.max(0,n-1)),t.key==="Home"&&(i=0),t.key==="End"&&(i=o.length-1),t.preventDefault(),o[i].focus()};var Xo=_t(!1);var Vr=420,Kr=260,Zo=6,Qo=48,Fc=120,Ri=(t,a)=>{let r=a.w,o=a.h,n=Math.round(r/2),i=Math.round(o/2);switch(t.snap){case"max":return{x:0,y:0,w:r,h:o};case"left":return{x:0,y:0,w:n,h:o};case"right":return{x:n,y:0,w:r-n,h:o};case"tl":return{x:0,y:0,w:n,h:i};case"tr":return{x:n,y:0,w:r-n,h:i};case"bl":return{x:0,y:i,w:n,h:o-i};case"br":return{x:n,y:i,w:r-n,h:o-i};default:return{x:t.x,y:t.y,w:t.w,h:t.h}}},Yr=(t,a)=>{let r=Math.max(Vr,Math.min(t.w,a.w)),o=Math.max(Kr,Math.min(t.h,a.h));return{w:r,h:o,x:Math.max(Fc-r,Math.min(t.x,a.w-Fc)),y:Math.max(0,Math.min(t.y,a.h-40))}},Gr="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",en="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",a0=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],r0=({win:t,app:a,z:r,focused:o,area:n,areaRef:i,text:s,onFocus:l,onChange:c,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:g,onHelp:f,titleExtra:h,onTitleMenu:b,glyph:M,children:v})=>{let E=B(null),L=B(null),A=B(null),U=B(0),$=Ri(t,n),K=X=>{U.current||(U.current=requestAnimationFrame(()=>{U.current=0;let Z=A.current;!Z||!X.next||(Z.style.left=`${X.next.x}px`,Z.style.top=`${X.next.y}px`,Z.style.width=`${X.next.w}px`,Z.style.height=`${X.next.h}px`)}))},C=()=>{U.current&&(cancelAnimationFrame(U.current),U.current=0)};G(()=>C,[]);let j=X=>{let Z=L.current;if(!Z||X.ctrlKey||Z.contains(X.target)||X.target.closest&&X.target.closest(".oui-wcol"))return;let _e=X.deltaMode===1?16:X.deltaMode===2?Z.clientHeight:1;Z.scrollBy({top:X.deltaY*_e,left:X.deltaX*_e}),X.preventDefault()},R=X=>{let Z=i.current?i.current.getBoundingClientRect():{left:0,top:0};return{x:X.clientX-Z.left,y:X.clientY-Z.top}},F=X=>{let Z=X.x<=Zo,_e=X.x>=n.w-Zo,Te=X.y<=Zo,fe=X.y>=n.h-Zo,Me=X.x<=Qo,$e=X.x>=n.w-Qo,pe=X.y<=Qo,We=X.y>=n.h-Qo;return Z&&pe||Te&&Me?"tl":_e&&pe||Te&&$e?"tr":Z&&We||fe&&Me?"bl":_e&&We||fe&&$e?"br":Te?"max":Z?"left":_e?"right":null},ee=X=>{if(!(X.button!==0||X.target.closest("button"))){l(),E.current={kind:"move",start:R(X),rect:$,moved:!1,snapped:!!t.snap,snap:null};try{X.currentTarget.setPointerCapture(X.pointerId)}catch{}}},ce=X=>{let Z=E.current;if(!Z||Z.kind!=="move")return;let _e=R(X),Te=_e.x-Z.start.x,fe=_e.y-Z.start.y,Me=!1;if(!Z.moved){if(Math.abs(Te)+Math.abs(fe)<4)return;if(Z.moved=!0,g(!0),Z.snapped){let We=(Z.start.x-Z.rect.x)/Z.rect.w;Z.rect={x:Math.round(Z.start.x-We*t.w),y:0,w:t.w,h:t.h},Z.snapped=!1,Me=!0}}let $e=Yr({...Z.rect,x:Z.rect.x+Te,y:Z.rect.y+fe},n),pe=F(_e);pe!==Z.snap&&(Z.snap=pe,p(pe)),Z.next={x:$e.x,y:$e.y,w:$e.w,h:$e.h},Me?c({...Z.next,snap:void 0}):K(Z)},I=()=>{let X=E.current;E.current=null,!(!X||!X.moved)&&(C(),g(!1),p(null),(X.next||X.snap)&&c({...X.next||{},snap:X.snap||void 0}))},W=X=>Z=>{if(Z.button===0){Z.stopPropagation(),l(),E.current={kind:"size",dir:X,start:R(Z),rect:$},g(!0);try{Z.currentTarget.setPointerCapture(Z.pointerId)}catch{}}},V=X=>{let Z=E.current;if(!Z||Z.kind!=="size")return;let _e=R(X),Te=_e.x-Z.start.x,fe=_e.y-Z.start.y,{x:Me,y:$e,w:pe,h:We}=Z.rect;Z.dir.includes("e")&&(pe=Math.min(Math.max(Vr,Z.rect.w+Te),n.w-Me)),Z.dir.includes("s")&&(We=Math.min(Math.max(Kr,Z.rect.h+fe),n.h-$e)),Z.dir.includes("w")&&(pe=Math.max(Vr,Z.rect.w-Te),Me=Z.rect.x+Z.rect.w-pe,Me<0&&(pe+=Me,Me=0)),Z.dir.includes("n")&&(We=Math.max(Kr,Z.rect.h-fe),$e=Z.rect.y+Z.rect.h-We,$e<0&&(We+=$e,$e=0)),Z.next={x:Me,y:$e,w:pe,h:We},K(Z)},te=()=>{let X=E.current;X&&(E.current=null,C(),g(!1),X.next&&c({...X.next,snap:void 0}))},be=t.snap==="max";return e("section",{ref:A,"data-win":t.id,role:"dialog","aria-label":a.label,style:{left:`${$.x}px`,top:`${$.y}px`,width:`${$.w}px`,height:`${$.h}px`,zIndex:r,display:t.min?"none":void 0},onPointerDownCapture:l,onWheel:j,className:`absolute flex flex-col overflow-clip oui-win ${be?"":"rounded-2xl"} ${o?"shadow-2xl":"shadow-xl"}`},e("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:ee,onPointerMove:ce,onPointerUp:I,onPointerCancel:I,onDblClick:X=>{X.target.closest("button")||m()},onContextMenu:b},e("div",{className:`flex items-center gap-2 min-w-0 ${o?"":"opacity-60"}`},e("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},M(a,14)),e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),e("div",{className:"flex items-center gap-0.5 shrink-0"},h&&h(`${Gr} ${en}`),f&&e("button",{type:"button",className:`${Gr} ${en} text-[13px] font-semibold`,onClick:f,"aria-label":s.help,title:s.help},"?"),e("button",{type:"button",className:`${Gr} ${en}`,onClick:u,"aria-label":s.minimize,title:s.minimize},e(S,{icon:"minimize",size:14})),e("button",{type:"button",className:`${Gr} ${en}`,onClick:m,"aria-label":be?s.restore:s.maximize,title:be?s.restore:s.maximize},e(S,{icon:be?"restoreWindow":"maximize",size:13})),e("button",{type:"button",className:`${Gr} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":s.close,title:s.close},e(S,{icon:"close",size:15})))),e(Rc,{width:$.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:L,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},e(Xo.Provider,{value:!0},v)),!be&&a0.map(([X,Z])=>e("div",{key:X,className:`absolute ${Z}`,onPointerDown:W(X),onPointerMove:V,onPointerUp:te,onPointerCancel:te})))},zc=r0;var er="application/x-oneui-app",o0=["max","left","right","tl","tr","bl","br"],n0=["sm","md","lg"],tn=t=>typeof t=="number"&&Number.isFinite(t)?t:null,jc=t=>{if(!t||typeof t.id!="string")return null;let a=tn(t.x),r=tn(t.y),o=tn(t.w),n=tn(t.h);if(a===null||r===null||o===null||n===null)return null;let i={id:t.id,x:a,y:r,w:o,h:n,min:!!t.min};return o0.indexOf(t.snap)!==-1&&(i.snap=t.snap),i},Bi=t=>Array.isArray(t)?t.filter(a=>typeof a=="string"):null,i0=t=>({wins:[],stack:[],shortcuts:t.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),Wc=(t,a)=>{let r=i0(a);try{let o=localStorage.getItem(t);if(!o)return r;let n=JSON.parse(o);if(!n||typeof n!="object")return r;let i=Array.isArray(n.wins)?n.wins.map(jc).filter(Boolean):[],s=i.map(m=>m.id),l=(Bi(n.stack)||[]).filter(m=>s.indexOf(m)!==-1);s.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};n.geo&&typeof n.geo=="object"&&Object.keys(n.geo).forEach(m=>{let p=jc({id:m,...n.geo[m]});p&&(c[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};n.names&&typeof n.names=="object"&&Object.keys(n.names).forEach(m=>{typeof n.names[m]=="string"&&n.names[m].trim()&&(d[m]=n.names[m].slice(0,40))});let u={};return n.iconPos&&typeof n.iconPos=="object"&&Object.keys(n.iconPos).forEach(m=>{let p=n.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:i,stack:l,shortcuts:Bi(n.shortcuts)||r.shortcuts,geo:c,pinned:Bi(n.pinned)||[],names:d,iconSize:n0.indexOf(n.iconSize)!==-1?n.iconSize:"md",hideIcons:!!n.hideIcons,pinnedNames:n.pinnedNames!==!1,autoArrange:n.autoArrange!==!1,iconPos:u}}catch{return r}},Uc=(t,a)=>{try{localStorage.setItem(t,JSON.stringify({wins:a.wins.map(({id:r,x:o,y:n,w:i,h:s,min:l,snap:c})=>({id:r,x:o,y:n,w:i,h:s,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var s0=({start:t,end:a,onContextMenu:r,className:o="",children:n})=>e("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${o}`},e("div",{className:"relative shrink-0 min-w-0"},t),e("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:r},n),e("div",{className:"flex items-center gap-1.5 shrink-0"},a)),Hc=s0;var l0="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",qc={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},Gc={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},an=_t(!1),c0=t=>yt(t).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),d0=t=>typeof t.props?.className=="string"?Ar(t,{className:t.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):t,u0=({children:t,variant:a="primary",size:r="sm",icon:o,iconOnly:n=!1,keepLabel:i=!1,gap:s=!0,spin:l=!1,iconSize:c,className:d="",...u})=>{let m=ra(an),p=B(!1),g=yt(t),f=o?[]:g.filter(U=>U&&typeof U=="object"),h=o?[typeof o=="string"?nt[o]:o]:f.map(U=>U.props?.icon).map(U=>typeof U=="string"?nt[U]:U),b=c0(t);typeof m=="function"&&h.length&&h.every(Boolean)&&!h.includes(nt.spinner)&&(p.current=h.every(U=>m(U,b)));let M=!n&&!i&&!!m&&!!b&&(typeof m=="function"?p.current:h.length>0),v=n||M,E={};M?(E["aria-label"]=u["aria-label"]||b,E.title=u.title||b):n&&typeof t=="string"&&(E["aria-label"]=u["aria-label"]||t,E.title=u.title||t);let L=c||(v?r==="xs"?14:16:r==="xs"?12:14),A=M||n&&r==="sm"?"h-7 px-2 text-sm":`${Gc[r]||Gc.sm} ${n?r==="xs"?"px-1.5!":"px-2!":""}`;return e("button",{type:"button",className:`${l0} ${s?"gap-1.5":""} ${qc[a]||qc.primary} ${A} ${d}`,...u,...E},o&&e(S,{icon:o,size:L,className:l?"shrink-0 animate-spin":"shrink-0"}),M?f.map(d0):!n&&t)},z=u0;var Ii=t=>{let a=t&&t.closest?t.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-t.getBoundingClientRect().bottom+8)):8},p0=()=>{let t=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(t),r=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(r&&r.firstDay)return r.firstDay%7}catch{}return/^en-US$|^en$/.test(t)?0:1},m0=(t,a)=>{let r=new Date(t.getFullYear(),t.getMonth(),1);r.setDate(1-(r.getDay()-a+7)%7);let o=[],n=new Date(r);do{let i=[];for(let s=0;s<7;s+=1)i.push(new Date(n)),n.setDate(n.getDate()+1);o.push(i)}while(n.getMonth()===t.getMonth());return o},Vc=(t,a)=>t.getFullYear()===a.getFullYear()&&t.getMonth()===a.getMonth()&&t.getDate()===a.getDate(),Kc={today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings"},rn=({now:t,text:a,locale:r,firstDay:o,day:n,onDay:i,marks:s,onMonth:l})=>{let c={...Kc,...a},[d,u]=y(()=>new Date(t.getFullYear(),t.getMonth(),1)),m=m0(d,o===void 0?p0():o),p=m[0].map(b=>b.toLocaleDateString(r,{weekday:"short"})),g=b=>u(new Date(d.getFullYear(),d.getMonth()+b,1)),f=d.getFullYear()===t.getFullYear()&&d.getMonth()===t.getMonth(),h=d.toLocaleDateString(r,{month:"long",year:"numeric"});return G(()=>{if(!l)return;let b=new Date(m[m.length-1][6]);b.setDate(b.getDate()+1),l(m[0][0],b)},[m[0][0].getTime()]),e(k,null,e("div",{className:"flex items-center justify-between mb-2"},e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},h.charAt(0).toLocaleUpperCase(r)+h.slice(1)),e("div",{className:"flex items-center gap-1"},!f&&e(z,{variant:"secondary",icon:"calendar",onClick:()=>{u(new Date(t.getFullYear(),t.getMonth(),1)),i&&i(new Date(t.getFullYear(),t.getMonth(),t.getDate()))}},c.today),e(z,{variant:"secondary",onClick:()=>g(-1),"aria-label":c.previousMonth,title:c.previousMonth},e(S,{icon:"chevronLeft",size:14})),e(z,{variant:"secondary",onClick:()=>g(1),"aria-label":c.nextMonth,title:c.nextMonth},e(S,{icon:"chevronRight",size:14})))),e("div",{className:"grid grid-cols-7 gap-0.5 text-center"},p.map((b,M)=>e("span",{key:`h${M}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},b)),m.flat().map(b=>{let M=Vc(b,t),v=`relative py-1.5 text-sm tabular-nums rounded-lg ${M?"bg-blue-600 text-on-accent font-semibold":b.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,E=b.toLocaleDateString(r,{day:"numeric"});if(!i)return e("span",{key:b.toISOString(),className:v},E);let L=!!n&&Vc(b,n);return e("button",{key:b.toISOString(),type:"button",onClick:()=>i(b),"aria-pressed":L,className:`${v} ${L&&!M?"ring-2 ring-blue-500 ring-inset":""} ${M?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},E,s&&s(b)&&e("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${M?"bg-on-accent":"bg-blue-500"}`}))})))},Fi=({text:t,onSettings:a,locale:r,time:o,firstDay:n,note:i,calendar:s,children:l,onOpen:c})=>{let d={...Kc,...t},[u,m]=y(()=>new Date),[p,g]=y(!1),[f,h]=y(8),b=B(null);Yt(p,g,[b]),G(()=>{let L=setInterval(()=>m(new Date),15e3);return()=>clearInterval(L)},[]);let M=o||{hour:"2-digit",minute:"2-digit"},v=u.toLocaleDateString(r,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),E=p&&i?i(u):null;return e("div",{className:"relative",ref:b},e("button",{type:"button",onClick:()=>{m(new Date),h(Ii(b.current)),!p&&c&&c(),g(!p)},"aria-haspopup":"true","aria-expanded":p,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${p?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:v},u.toLocaleTimeString(r,M)),p&&e("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${f}px`}},e("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},u.toLocaleTimeString(r,M)),e("p",{className:"text-sm text-gray-600 dark:text-gray-300"},v),E&&e("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},E),e("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},e(rn,{now:u,text:d,locale:r,firstDay:n,...s}),typeof l=="function"?l({close:()=>g(!1)}):l),a&&e("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},e(z,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{g(!1),a()}},d.clockSettings))))};var g0=(t,a)=>{let r=[],o=t.filter(n=>!n.section);return o.length&&r.push({name:"",label:a,apps:o}),t.forEach(n=>{if(!n.section)return;let i=r.find(s=>s.name===n.section);i||(i={name:n.section,label:n.sectionLabel||n.section,apps:[]},r.push(i)),i.apps.push(n)}),r},zi=(t,a)=>e(S,{icon:t.icon,size:a}),ji=t=>t.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",Wi=(t,a)=>t.color?{background:`linear-gradient(135deg, ${t.color}b3, ${t.color})`,...a?{boxShadow:`0 4px 10px -3px ${t.color}66`}:{}}:void 0,f0=({apps:t,text:a,glyph:r,onOpen:o,onContextMenu:n,appMenu:i,onClose:s,footer:l,gap:c=8})=>{let[d,u]=y(""),m=B(null);G(()=>{m.current&&m.current.focus()},[]);let p=d.trim().toLowerCase(),g=p?t.filter(b=>`${b.label} ${b.words||""} ${b.subtitle||""} ${b.sectionLabel||b.section||""}`.toLowerCase().includes(p)):t.filter(b=>!b.unlisted),f=p?[{name:"results",label:a.results,apps:g}]:g0(g,a.apps),h=b=>e("button",{key:b.id,type:"button",onClick:()=>o(b.id),onContextMenu:b.href?void 0:n(i(b.id,"launcher")),draggable:!b.href,onDragStart:M=>{M.dataTransfer.effectAllowed="copyMove",M.dataTransfer.setData(er,b.id),M.dataTransfer.setData("text/plain",b.label),setTimeout(s,0)},title:b.subtitle||b.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e("span",{className:`relative w-11 h-11 rounded-2xl ${ji(b)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:Wi(b,!0)},r(b,22),b.href&&e("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),e("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},b.label));return e("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${c}px`}},e("div",{className:"relative mb-2"},e(S,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),e("input",{ref:m,type:"search",value:d,onInput:b=>u(b.currentTarget.value),onKeyDown:b=>{b.key==="Enter"&&g.length&&o(g[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),e("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},f.map(b=>e("div",{key:b.name,className:"pt-1"},e("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${b.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:b.apps[0]?.color&&b.name!=="results"?{color:b.apps[0].color}:void 0},b.label),e("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},b.apps.map(h)))),!g.length&&e("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),l&&e("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},l))},b0=({apps:t,wins:a,focusedId:r,title:o,logo:n,text:i,clock:s,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:g,pinnedNames:f,onBarMenu:h,onClosePill:b,onShowDesktop:M,tray:v,footer:E,glyph:L=zi,brand:A})=>{let[U,$]=y(!1),[K,C]=y(8),j=B(null);Yt(U,$,[j]);let R=W=>t.find(V=>V.id===W),F=W=>V=>{let te=V.currentTarget.closest("header");W({clientX:V.clientX,clientY:te?te.getBoundingClientRect().bottom+4:V.clientY,preventDefault:()=>V.preventDefault(),stopPropagation:()=>V.stopPropagation()})},ee=(g||[]).filter(R).concat(a.map(W=>W.id).filter(W=>(g||[]).indexOf(W)===-1)),ce=()=>{C(Ii(j.current)),$(!U)},I=e("div",{ref:j,className:"relative"},A?A({open:U,onClick:ce,title:i.apps}):e("button",{type:"button",onClick:ce,"aria-haspopup":"true","aria-expanded":U,title:i.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${U?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof n=="string"?e("img",{src:n,alt:"",className:"h-7 w-7 rounded-lg"}):n,o&&e("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},o),e(S,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),U&&e(f0,{apps:t,text:i,glyph:L,appMenu:m,onContextMenu:p,onOpen:W=>{$(!1),c(W)},onClose:()=>$(!1),footer:E,gap:K}));return e(Hc,{start:I,onContextMenu:h,end:e(k,null,v,s&&e(Fi,{text:i,onSettings:l}),M&&e("button",{type:"button",onClick:M,title:i.showDesktop,"aria-label":i.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e(S,{icon:"showDesktop",size:18})))},ee.map(W=>{let V=R(W);if(!V)return null;let te=a.find(X=>X.id===W),be=te&&W===r&&!te.min;return te?e("button",{key:W,type:"button",onClick:()=>d(W),onMouseDown:X=>{X.button===1&&X.preventDefault()},onAuxClick:X=>{X.button===1&&(X.preventDefault(),b(W))},onContextMenu:F(u(W)),title:i.closeHint(V.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${be?"panel shadow-sm text-gray-900 dark:text-white":te.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${be?"text-blue-600 dark:text-blue-400":""}`},L(V,16)),e("span",{className:"max-w-[10rem] truncate"},V.label),e("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${be?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):e("button",{key:W,type:"button",onClick:()=>c(W),onContextMenu:F(u(W)),title:V.label,"aria-label":V.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${f?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},f?e(k,null,e("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},L(V,16)),e("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},V.label)):L(V,17))}))},Yc=b0;var h0=64,Hi="rounded-xl panel panel-menu shadow-xl p-1",Jc="min-w-44 w-max max-w-72",x0="min-w-44 w-max max-w-[22rem]",Xc=(t,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${t.disabled?"text-gray-400 dark:text-gray-600":t.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,w0=t=>(t||[]).some(a=>a&&(a.icon||a.checked!==void 0)),Zc=({item:t,column:a})=>a?e("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},t.checked?e(S,{icon:"check",size:16}):t.icon&&e(S,{icon:t.icon,size:16})):null,qi=t=>[...t.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===t),Gi=(t,a)=>{let r=t.currentTarget;if(t.key==="ArrowLeft"&&a){t.preventDefault(),t.stopPropagation(),a();return}if(t.key!=="ArrowDown"&&t.key!=="ArrowUp")return;t.preventDefault(),t.stopPropagation();let o=qi(r);if(!o.length)return;let n=o.indexOf(document.activeElement);(t.key==="ArrowDown"?o[(n+1)%o.length]:o[(n-1+o.length)%o.length]).focus()},v0=({item:t,onPick:a,column:r})=>{let[o,n]=y(!1),[i,s]=y({left:!1,up:!1}),l=B(null),c=B(null),d=B(null),u=g=>{if(clearTimeout(d.current),!o&&l.current){let f=l.current.getBoundingClientRect(),h=t.items.filter(Boolean).length;s({left:f.right+360>window.innerWidth,up:f.top+h*34+16>window.innerHeight})}n(g?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>n(!1),180)};G(()=>()=>clearTimeout(d.current),[]),G(()=>{if(o!=="focus"||!c.current)return;let g=qi(c.current)[0];g&&g.focus()},[o]);let p=()=>{n(!1),l.current?.querySelector("button")?.focus()};return e("div",{ref:l,className:"relative",onMouseEnter:()=>u(!1),onMouseLeave:m},e("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!o,disabled:t.disabled,title:t.title,className:Xc(t,o),onClick:()=>o?n(!1):u(!0),onKeyDown:g=>{g.key==="ArrowRight"&&(g.preventDefault(),g.stopPropagation(),u(!0))}},e(Zc,{item:t,column:r}),e("span",{className:"truncate flex-1"},t.label),e(S,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),o&&!t.disabled&&e("div",{ref:c,role:"menu","aria-label":t.label,className:`absolute z-10 ${x0} ${Hi} ${i.left?"right-full mr-1":"left-full ml-1"} ${i.up?"bottom-0":"-top-1"}`,onKeyDown:g=>Gi(g,p)},e(Vi,{items:t.items,onPick:a})))},Vi=({items:t,onPick:a,column:r=w0(t)})=>e(k,null,t.filter(Boolean).map((o,n)=>{if(o==="separator")return e("div",{key:`sep${n}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(o.items)return e(v0,{key:o.label,item:o,onPick:a,column:r});let i=o.checked!==void 0;return e("button",{key:o.label,type:"button",role:i?"menuitemcheckbox":"menuitem","aria-checked":i?!!o.checked:void 0,disabled:o.disabled,title:o.title,className:Xc(o),onClick:()=>{o.stay||a(),o.onClick&&o.onClick()}},e(Zc,{item:o,column:r}),e("span",{className:"truncate"},o.label))})),Qc=(t,a,r,o)=>{G(()=>{if(!t)return;let n=l=>{a.current&&l.target instanceof Node&&a.current.contains(l.target)||r()},i=l=>{a.current&&!a.current.contains(l.target)&&r()},s=l=>{l.key==="Escape"&&(l.preventDefault(),r())};return document.addEventListener("mousedown",i,!0),document.addEventListener("keydown",s),o&&(document.addEventListener("scroll",n,!0),window.addEventListener("resize",n),window.addEventListener("blur",n)),()=>{document.removeEventListener("mousedown",i,!0),document.removeEventListener("keydown",s),o&&(document.removeEventListener("scroll",n,!0),window.removeEventListener("resize",n),window.removeEventListener("blur",n))}},[t])},Ui=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{Ui=!0},!0),document.addEventListener("pointerdown",()=>{Ui=!1},!0));var ed=t=>{(Ui&&qi(t)[0]||t).focus({preventScroll:!0})},td=(t,a)=>{let r=B(null);Ne(()=>{if(t)return r.current=document.activeElement,()=>{let o=document.activeElement,n=r.current;(!o||o===document.body||a.current&&a.current.contains(o))&&n&&n.isConnected&&n.focus&&n.focus({preventScroll:!0})}},[t])},ad=({menu:t,onClose:a,label:r="Actions"})=>{let o=B(null);return td(!!t,o),Ne(()=>{let n=o.current;if(!t||!n)return;let i=n.offsetWidth,s=n.offsetHeight,l=t.x+i+8>window.innerWidth?Math.max(8,t.x-i):t.x,c=t.y-s,d=t.y+s+8<=window.innerHeight?t.y:c>=h0?c:Math.max(8,window.innerHeight-s-8);n.style.left=`${l}px`,n.style.top=`${d}px`,ed(n)},[t]),Qc(!!t,o,a,!0),t?e("div",{ref:o,role:"menu",tabIndex:-1,"aria-label":t.title||r,className:`fixed z-50 focus:outline-hidden ${Jc} ${Hi}`,style:{left:`${t.x}px`,top:`${t.y}px`},onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},onKeyDown:n=>Gi(n)},t.title&&e("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},t.title),e(Vi,{items:t.items,onPick:a})):null},Jr=({label:t}={})=>{let[a,r]=y(null),o=kt(()=>r(null),[]),n=kt(l=>c=>{let d=typeof l=="function"?l():l;!d||!d.filter(Boolean).length||(c.preventDefault(),c.stopPropagation(),r({x:c.clientX,y:c.clientY,items:d}))},[]),i=B({timer:null,x:0,y:0,fired:!1}),s=kt(l=>{let c=i.current,d=()=>{clearTimeout(c.timer),c.timer=null};return{onTouchStart:u=>{d(),c.fired=!1,u.touches.length===1&&(c.x=u.touches[0].clientX,c.y=u.touches[0].clientY,c.timer=setTimeout(()=>{if(c.timer=null,c.fired=!0,n(l)({clientX:c.x,clientY:c.y,preventDefault(){},stopPropagation(){}}),navigator.vibrate)try{navigator.vibrate(10)}catch{}},550))},onTouchMove:u=>{c.timer&&(Math.abs(u.touches[0].clientX-c.x)>10||Math.abs(u.touches[0].clientY-c.y)>10)&&d()},onTouchEnd:u=>{d(),c.fired&&(c.fired=!1,u.preventDefault())},onTouchCancel:d}},[n]);return{onContextMenu:n,onLongPress:s,closeContextMenu:o,contextMenu:a?e(ad,{menu:a,onClose:o,label:t}):null}},na=({items:t,label:a="More actions",icon:r="more",text:o,align:n="right",className:i=""})=>{let[s,l]=y(!1),c=B(null),d=B(null);td(s,d),Qc(s,c,()=>l(!1),!0),Ne(()=>{let m=d.current;if(!s||!m||!c.current)return;let p=c.current.getBoundingClientRect(),g=m.offsetWidth,f=m.offsetHeight,h=Math.max(8,Math.min(n==="left"?p.left:p.right-g,document.documentElement.clientWidth-g-8)),b=window.innerHeight-p.bottom,M=f+12>b&&p.top>b?Math.max(8,p.top-4-f):p.bottom+4;m.style.left=`${h}px`,m.style.top=`${M}px`,m.style.visibility="visible",ed(m)},[s]);let u=(t||[]).filter(Boolean);return u.length?e("div",{className:`relative shrink-0 ${i}`,ref:c},e("button",{type:"button",onClick:()=>l(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":o?`${a}: ${o}`:a,className:`inline-flex items-center justify-center ${o?"gap-1.5 h-8 pl-2.5 pr-2 text-sm whitespace-nowrap":"w-8 h-8"} rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},o?e(k,null,o,e(S,{icon:"chevronDown",size:14,className:"opacity-60"})):e(S,{icon:r,size:16})),s&&e("div",{ref:d,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${Jc} ${Hi} ${u.some(m=>m.items)?"":"max-h-[calc(100dvh-1rem)] overflow-y-auto scrollbar-thin"}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:m=>Gi(m)},e(Vi,{items:u,onPick:()=>l(!1)}))):null},Ki=(t=!0)=>{G(()=>{if(!t)return;let a=r=>{let o=r.target;o&&o.closest&&o.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||r.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[t])},Ma=ad;var y0={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",chooseWallpaper:"Wallpaper\u2026",yourPicture:"Your picture",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name",actions:"Actions"},rd=t=>{let a=t.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],er)?null:a.getData(er)||"pending"},od={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},k0={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},N0=.75,C0=.25,M0=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},$0=(t,a,r,o,n)=>{let i={};if(a)return t.forEach((u,m)=>{i[u]={c:Math.floor(m/n),r:m%n}}),i;let s=new Set,l=(u,m)=>`${u},${m}`,c=[];t.forEach(u=>{let m=r[u];m&&m.c<o&&m.r<n&&!s.has(l(m.c,m.r))?(i[u]={c:m.c,r:m.r},s.add(l(m.c,m.r))):c.push(u)});let d=0;return c.forEach(u=>{for(;s.has(l(Math.floor(d/n),d%n));)d+=1;i[u]={c:Math.floor(d/n),r:d%n},s.add(l(i[u].c,i[u].r))}),i},nd=t=>{let a=(t||[]).filter(Boolean);return a.length?["separator",...a]:[]},id=1120,sd=740,tr=30,S0=t=>{let[a,r]=y({w:1280,h:720,measured:!1});return G(()=>{let o=t.current;if(!o)return;let n=()=>{o.clientWidth>0&&o.clientHeight>0&&r({w:o.clientWidth,h:o.clientHeight,measured:!0})};if(n(),typeof ResizeObserver>"u")return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n);let i=new ResizeObserver(n);return i.observe(o),()=>i.disconnect()},[]),a},_0=({apps:t=[],renderApp:a,title:r,logo:o,tray:n,wallpaper:i,storageKey:s="oneui_desktop",store:l,defaultIcons:c,initialApp:d,onFocusChange:u,onHelp:m,titleExtra:p,clock:g=!0,onClockSettings:f,openRef:h,footer:b,text:M,glyph:v=zi,appItems:E,desktopItems:L,onWallpaper:A,notices:U,onFront:$,onWindowFocus:K,brand:C,showDesktopButton:j=!0})=>{let R={...y0,...M};R.helpFor||(R.helpFor=x=>`${R.help}: ${x}`),R.newNameFor||(R.newNameFor=x=>`${R.newName}: ${x}`),R.closeHint||(R.closeHint=x=>`${x} - ${R.middleClick}`);let F=l||{read:()=>Wc(s,c||ce.map(x=>x.id)),write:x=>Uc(s,x)},ee=t.filter(x=>x&&x.id),ce=ee.filter(x=>!x.href),I=B(null),W=S0(I),[V,te]=y(()=>F.read()),[be,X]=y(null),[Z,_e]=y(!1),[Te,fe]=y(null),[Me,$e]=y(null),[pe,We]=y({}),[ct,Ha]=y(null),Pt=B(null),dt=x=>ce.find(O=>O.id===x),vt=V.wins.filter(x=>dt(x.id)),ha=V.stack.filter(x=>vt.some(O=>O.id===x)),rt=ha.filter(x=>{let O=vt.find(P=>P.id===x);return O&&!O.min}),Ue=rt.length?rt[rt.length-1]:null;G(()=>{let x=setTimeout(()=>F.write(V),300);return()=>clearTimeout(x)},[V,s]),G(()=>l&&l.subscribe?l.subscribe(x=>te(O=>({...O,...x}))):void 0,[l]),G(()=>{$&&$(Ue),u&&Ue&&u(Ue)},[Ue]);let _=x=>O=>{let P=(typeof x=="function"?x():x)||[];P.filter(Boolean).length&&(O.preventDefault(),O.stopPropagation(),Ha({x:O.clientX,y:O.clientY,items:P}))},q=(x,O)=>te(P=>({...P,wins:P.wins.map(le=>le.id===x?{...le,...O}:le)})),H=(x,O)=>({...x,stack:x.stack.filter(P=>P!==O).concat(O)}),ie=kt(x=>{te(O=>{let P=O.wins.find(re=>re.id===x);if(!P||(K&&K(10+2*O.stack.filter(re=>re!==x&&O.wins.some(Se=>Se.id===re)).length),O.stack[O.stack.length-1]===x&&!P.min))return O;let le=H(O,x);return P.min?{...le,wins:le.wins.map(re=>re.id===x?{...re,min:!1}:re)}:le})},[]),N=kt(x=>{let O=ee.find(P=>P.id===x&&P.href);if(O){window.open(O.href,"_blank","noopener");return}Pt.current=null,te(P=>{if(P.wins.some(ot=>ot.id===x)){let ot=H(P,x);return{...ot,wins:ot.wins.map(ri=>ri.id===x?{...ri,min:!1}:ri)}}let le=P.wins.length%8,re=I.current?{w:I.current.clientWidth,h:I.current.clientHeight}:W,Se=Math.min(id,re.w-48),Ve=Math.min(sd,re.h-32),He=Yr(P.geo[x]||{w:Se,h:Ve,x:Math.max(0,Math.min(140+le*tr,re.w-Se-8)),y:Math.max(0,Math.min(12+le*tr,re.h-Ve-8))},re);return{...P,wins:P.wins.concat({id:x,...He,min:!1}),stack:P.stack.filter(ot=>ot!==x).concat(x)}})},[W,t]);G(()=>{h&&(h.current=N)},[N]),G(()=>{d&&dt(d)&&!V.wins.length&&N(d)},[]);let Y=x=>te(O=>{let P=O.wins.find(le=>le.id===x);return{...O,wins:O.wins.filter(le=>le.id!==x),stack:O.stack.filter(le=>le!==x),geo:P?{...O.geo,[x]:{x:P.x,y:P.y,w:P.w,h:P.h}}:O.geo}}),ne=x=>q(x,{min:!0}),ve=(x,O)=>te(P=>{let le=H(P,x);return{...le,wins:le.wins.map(re=>re.id===x?{...re,min:!1,snap:O}:re)}}),ht=x=>{let O=V.wins.find(P=>P.id===x);ve(x,O&&O.snap==="max"?void 0:"max")},Ze=x=>{let O=vt.find(P=>P.id===x);O&&(!O.min&&x===Ue?ne(x):ie(x))},Kt=()=>{if(rt.length)Pt.current=rt.slice(),te(x=>({...x,wins:x.wins.map(O=>({...O,min:!0}))}));else if(Pt.current){let x=Pt.current;Pt.current=null,te(O=>({...O,wins:O.wins.map(P=>x.indexOf(P.id)!==-1?{...P,min:!1}:P),stack:O.stack.filter(P=>x.indexOf(P)===-1).concat(x)}))}},Mr=()=>te(x=>{let O=x.stack.filter(re=>x.wins.some(Se=>Se.id===re&&!Se.min)),P=Math.min(id,W.w-48-O.length*tr),le=Math.min(sd,W.h-16-O.length*tr);return{...x,wins:x.wins.map(re=>{let Se=O.indexOf(re.id);return Se===-1?re:{...re,snap:void 0,...Yr({x:24+Se*tr,y:8+Se*tr,w:P,h:le},W)}})}}),qa=()=>te(x=>{let O=x.stack.filter(He=>x.wins.some(ot=>ot.id===He&&!ot.min)),P=O.length;if(!P)return x;let le=Math.max(1,Math.min(P,Math.round(Math.sqrt(P*(W.w/W.h)/1.4))||1)),re=Math.ceil(P/le),Se=Math.floor(W.w/le),Ve=Math.floor(W.h/re);return{...x,wins:x.wins.map(He=>{let ot=O.indexOf(He.id);return ot===-1?He:{...He,snap:void 0,x:ot%le*Se,y:Math.floor(ot/le)*Ve,w:Math.max(Vr,Se),h:Math.max(Kr,Ve)}})}}),em=()=>te(x=>({...x,wins:[],stack:[],geo:x.wins.reduce((O,P)=>({...O,[P.id]:{x:P.x,y:P.y,w:P.w,h:P.h}}),x.geo)})),Qn=x=>te(O=>({...O,shortcuts:O.shortcuts.indexOf(x)===-1?O.shortcuts.concat(x):O.shortcuts.filter(P=>P!==x)})),tm=x=>te(O=>({...O,pinned:O.pinned.indexOf(x)===-1?O.pinned.concat(x):O.pinned.filter(P=>P!==x)})),ei=(x,O)=>te(P=>{let le=dt(x),re={...P.names},Se=(O||"").trim().slice(0,40);return!Se||le&&Se===le.label?delete re[x]:re[x]=Se,{...P,names:re}}),Fl=x=>V.names[x.id]||x.label,am=()=>te(x=>({...x,iconPos:{},shortcuts:x.shortcuts.slice().sort((O,P)=>{let le=(x.names[O]||dt(O)&&dt(O).label||O).toLowerCase(),re=(x.names[P]||dt(P)&&dt(P).label||P).toLowerCase();return le<re?-1:le>re?1:0})}));G(()=>{let x=()=>setTimeout(()=>{let O=document.activeElement;if(O&&O.tagName==="IFRAME"){let P=O.closest("[data-win]");P&&ie(P.getAttribute("data-win"))}},0);return window.addEventListener("blur",x),()=>window.removeEventListener("blur",x)},[ie]),G(()=>{let x=O=>{if(!O.altKey||!O.shiftKey||O.ctrlKey||O.metaKey)return;let P=O.key.toLowerCase();P==="w"&&Ue&&(O.preventDefault(),Y(Ue)),P==="m"&&Ue&&(O.preventDefault(),ne(Ue)),P==="d"&&(O.preventDefault(),Kt())};return document.addEventListener("keydown",x),()=>document.removeEventListener("keydown",x)}),G(()=>{W.measured&&te(x=>{let O=!1,P=x.wins.map(le=>{let re=Yr(le,W);return re.x!==le.x||re.y!==le.y||re.w!==le.w||re.h!==le.h?(O=!0,{...le,...re}):le});return O?{...x,wins:P}:x})},[W.w,W.h,W.measured]);let zl=x=>We(O=>({...O,[x]:(O[x]||0)+1})),jl=()=>({label:R.pinnedNames,checked:V.pinnedNames,onClick:()=>te(x=>({...x,pinnedNames:!x.pinnedNames}))}),To=(x,O)=>()=>{if(ee.find(Ve=>Ve.id===x&&Ve.href))return[{label:R.open,icon:"external",onClick:()=>N(x)},O==="desktop"&&{label:R.removeDesktop,icon:"trash",onClick:()=>Qn(x)}];let le=dt(x);if(!le)return[];let re=vt.find(Ve=>Ve.id===x);return[!(re&&!re.min&&x===Ue)&&{label:re?re.min?R.restore:R.bringFront:R.open,icon:re&&re.min?"restoreWindow":"expand",onClick:()=>N(x)},!re&&{label:R.openMax,icon:"maximize",onClick:()=>{N(x),ve(x,"max")}},re&&!re.min&&{label:R.minimize,icon:"minimize",onClick:()=>ne(x)},re&&{label:re.snap==="max"?R.restoreSize:R.maximize,icon:re.snap==="max"?"restoreWindow":"maximize",onClick:()=>ht(x)},re&&{label:R.leftHalf,icon:"snapLeft",onClick:()=>ve(x,"left")},re&&{label:R.rightHalf,icon:"snapRight",onClick:()=>ve(x,"right")},"separator",V.shortcuts.indexOf(x)===-1?{label:R.addDesktop,icon:"plus",onClick:()=>te(Ve=>({...Ve,shortcuts:Ve.shortcuts.concat(x),hideIcons:!1}))}:{label:R.removeDesktop,icon:"trash",onClick:()=>Qn(x)},{label:V.pinned.indexOf(x)===-1?R.pin:R.unpin,icon:"pin",onClick:()=>tm(x)},O==="desktop"&&{label:R.rename,icon:"rename",onClick:()=>fe(x)},O==="desktop"&&V.names[x]&&{label:R.ownName,icon:"refresh",onClick:()=>ei(x,"")},m&&{label:R.helpFor(le.label),icon:"help",onClick:()=>m(x)},re&&{label:R.reload,icon:"refresh",onClick:()=>zl(x)},...nd(E&&E(le,{open:()=>N(x),close:()=>Y(x),reload:()=>zl(x)})),O==="taskbar"&&"separator",O==="taskbar"&&jl(),re&&"separator",re&&{label:R.close,icon:"close",danger:!0,onClick:()=>Y(x)}]},rm=()=>[jl(),"separator",{label:R.showDesktop,icon:"showDesktop",onClick:Kt},{label:R.cascade,icon:"layers",onClick:Mr,disabled:!rt.length},{label:R.tile,icon:"apps",onClick:qa,disabled:!rt.length}],Wl=V.shortcuts.map(x=>ee.find(O=>O.id===x)).filter(Boolean),Ao=M0(),Eo=od[V.iconSize].w*Ao,Lo=od[V.iconSize].h*Ao,Ga=N0*Ao,ta=C0*Ao,Ul=Math.max(1,Math.floor((W.w-2*Ga+ta)/(Eo+ta))),ti=Math.max(1,Math.floor((W.h-2*Ga+ta)/(Lo+ta))),xa=$0(Wl.map(x=>x.id),V.autoArrange,V.iconPos,Ul,ti),Hl=x=>({left:`${Ga+x.c*(Eo+ta)}px`,top:`${Ga+x.r*(Lo+ta)}px`,width:`${Eo}px`,height:`${Lo}px`}),ql=x=>{let O=I.current.getBoundingClientRect(),P=Math.max(0,Math.floor((x.clientX-O.left-Ga)/(Eo+ta))),le=Math.max(0,Math.min(ti-1,Math.floor((x.clientY-O.top-Ga)/(Lo+ta))));return{c:V.autoArrange?P:Math.min(Ul-1,P),r:le}},om=(x,O)=>te(P=>{let le=P.shortcuts.indexOf(x)===-1?P.shortcuts.concat(x):P.shortcuts.slice();if(P.autoArrange){let He=le.filter(ot=>ot!==x);return He.splice(Math.min(O.c*ti+O.r,He.length),0,x),{...P,shortcuts:He,hideIcons:!1}}let re={};Object.keys(xa).forEach(He=>{re[He]={...xa[He]}});let Se=re[x],Ve=Object.keys(re).find(He=>He!==x&&re[He].c===O.c&&re[He].r===O.r);return Ve&&(Se?re[Ve]=Se:delete re[Ve]),re[x]={c:O.c,r:O.r},{...P,shortcuts:le,iconPos:re,hideIcons:!1}}),nm=()=>te(x=>{if(x.autoArrange){let P={};return Object.keys(xa).forEach(le=>{P[le]={...xa[le]}}),{...x,autoArrange:!1,iconPos:P}}let O=x.shortcuts.slice().sort((P,le)=>{let re=xa[P],Se=xa[le];return!re||!Se?(re?-1:0)+(Se?1:0):re.c-Se.c||re.r-Se.r});return{...x,autoArrange:!0,shortcuts:O}}),Rt=i&&i.set?i:null,ai=Rt?Rt.current:i&&(i.style||i.className)?i:qo("wash"),im=()=>[{label:R.view,icon:"apps",items:[{label:R.large,checked:V.iconSize==="lg",onClick:()=>te(x=>({...x,iconSize:"lg"}))},{label:R.medium,checked:V.iconSize==="md",onClick:()=>te(x=>({...x,iconSize:"md"}))},{label:R.small,checked:V.iconSize==="sm",onClick:()=>te(x=>({...x,iconSize:"sm"}))},"separator",{label:V.hideIcons?R.showIcons:R.hideIcons,icon:V.hideIcons?"expand":"ban",onClick:()=>te(x=>({...x,hideIcons:!x.hideIcons}))}]},{label:R.arrange,icon:"list",items:[{label:R.autoArrange,checked:V.autoArrange,onClick:nm},{label:R.sortName,icon:"list",onClick:am,disabled:V.shortcuts.length<2},"separator",{label:R.cascade,icon:"layers",onClick:Mr,disabled:!rt.length},{label:R.tile,icon:"apps",onClick:qa,disabled:!rt.length}]},A&&{label:R.chooseWallpaper,icon:"image",onClick:A},!A&&Rt&&{label:R.wallpaper,icon:"image",items:[...Ho().map(x=>({label:x.label,checked:Rt.id===x.id,onClick:()=>Rt.set(x.id)})),Rt.custom&&{label:Rt.customLabel||R.yourPicture,checked:Rt.id==="custom",onClick:()=>Rt.set("custom")},"separator",{label:R.ownPicture,icon:"upload",onClick:Rt.choose}]},"separator",{label:R.showDesktop,icon:"showDesktop",onClick:Kt},{label:R.closeAll,icon:"close",onClick:em,disabled:!vt.length},...nd(L&&L())];return e("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${ai.className||""} ${Z?"oui-busy":""}`,style:ai.style},e(Yc,{apps:ee,wins:vt,focusedId:Ue,title:r,logo:o,text:R,clock:g,onClockSettings:f,onOpen:N,onPill:Ze,onPillMenu:x=>_(To(x,"taskbar")),appMenu:To,onContextMenu:_,pinned:V.pinned,pinnedNames:V.pinnedNames,onBarMenu:_(rm),onClosePill:Y,onShowDesktop:j?Kt:null,glyph:v,brand:C,tray:n,footer:b}),e("div",{ref:I,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},e("div",{className:"absolute inset-0",onContextMenu:_(im),onDragOver:x=>{if(!rd(x))return;x.preventDefault(),x.dataTransfer.dropEffect="move";let O=ql(x);$e(P=>P&&P.c===O.c&&P.r===O.r?P:O)},onDragLeave:x=>{x.currentTarget.contains(x.relatedTarget)||$e(null)},onDrop:x=>{let O=rd(x);$e(null),O&&(x.preventDefault(),om(O,ql(x)))}},b&&e("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},b),Me&&!V.hideIcons&&e("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:Hl(Me)}),!V.hideIcons&&Wl.map(x=>{let O=k0[V.iconSize];return e("div",{key:x.id,className:"absolute",style:Hl(xa[x.id])},e("button",{type:"button",draggable:Te!==x.id,onDragStart:P=>{P.dataTransfer.effectAllowed="move",P.dataTransfer.setData(er,x.id),P.dataTransfer.setData("text/plain",x.label)},onDragEnd:()=>$e(null),onClick:()=>{Te!==x.id&&N(x.id)},onKeyDown:P=>{Te!==x.id&&(P.key==="Delete"&&(P.preventDefault(),Qn(x.id)),P.key==="F2"&&(P.preventDefault(),fe(x.id)))},onContextMenu:_(To(x.id,"desktop")),title:x.subtitle||x.label,className:`group w-full h-full flex flex-col items-center justify-center ${O.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},e("span",{className:`${O.tile} shrink-0 rounded-2xl ${ji(x)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:Wi(x)},v(x,O.glyph)),Te===x.id?e("input",{ref:P=>{P&&document.activeElement!==P&&(P.focus(),P.select())},defaultValue:Fl(x),maxLength:40,"aria-label":R.newNameFor(x.label),onClick:P=>P.stopPropagation(),onKeyDown:P=>{P.stopPropagation(),P.key==="Enter"&&(ei(x.id,P.currentTarget.value),fe(null)),P.key==="Escape"&&fe(null)},onBlur:P=>{ei(x.id,P.currentTarget.value),fe(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):e("span",{className:`${O.text} font-medium leading-tight line-clamp-2 ${ai.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},Fl(x))))})),vt.map(x=>{let O=dt(x.id);return e(zc,{key:x.id,win:x,app:O,text:R,z:10+2*ha.indexOf(x.id),focused:x.id===Ue,area:W,areaRef:I,onFocus:()=>ie(x.id),onChange:P=>q(x.id,P),onClose:()=>Y(x.id),onMinimize:()=>ne(x.id),onToggleMax:()=>ht(x.id),onSnapPreview:X,onBusy:_e,onHelp:m?()=>m(x.id):null,titleExtra:p?P=>p(x.id,P):null,onTitleMenu:_(To(x.id,"title")),glyph:v},e(k,{key:pe[x.id]||0},a(x.id,N)))}),be&&(()=>{let x=Ri({snap:be},W);return e("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${x.x+6}px`,top:`${x.y+6}px`,width:`${x.w-12}px`,height:`${x.h-12}px`}})})(),U&&e("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},U)),e(Ma,{menu:ct,onClose:()=>Ha(null),label:R.actions}))},ld=_0;var T0={pages:"Pages",openMenu:"Open the menu",closeMenu:"Close the menu",sidebarNames:"Sidebar with names",sidebarIcons:"Sidebar with icons only"},dd="(min-width: 768px)",A0=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(dd).matches,E0=()=>{let[t,a]=y(A0);return G(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=window.matchMedia(dd),o=()=>a(r.matches);return o(),r.addEventListener?r.addEventListener("change",o):r.addListener(o),()=>r.removeEventListener?r.removeEventListener("change",o):r.removeListener(o)},[]),t},cd=({logo:t,title:a,subtitle:r,actions:o,theme:n,account:i,menuButton:s})=>e("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},e("div",{className:"flex items-center justify-between gap-4"},e("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},s,typeof t=="string"?e("img",{src:t,alt:"",className:"h-10 w-10 shrink-0"}):t,e("div",{className:"min-w-0"},e("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),r&&e("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},r))),e("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},o,i?e(_i,{account:i,theme:n}):n&&e(Ja,{...n})))),L0=({nav:t,active:a,onSelect:r,onClose:o,panelRef:n,text:i,tones:s})=>{let l=t.filter(u=>!u.section),c=[...new Set(t.filter(u=>u.section).map(u=>u.section))],d=u=>{let m=!u.href&&u.id===a,p=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,g=e(k,null,e(S,{icon:u.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),e("span",{className:"flex-1 min-w-0 truncate text-[15px]"},u.label),e(ki,{item:u}),u.href&&e("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return u.href?e("a",{key:u.id,href:u.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:o,className:p},g):e("button",{key:u.id,type:"button",role:"menuitem",onClick:()=>{o(),r(u.id)},"aria-current":m?"page":void 0,className:p},g)};return e("div",{ref:n,role:"menu","aria-label":i.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},e("div",{className:Tt(Br(s,c,""))},l.map(d)),c.map(u=>e("div",{key:u,className:`pt-1.5 ${Tt(Br(s,c,u))}`},e("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},u),t.filter(m=>m.section===u).map(d))))},D0=({nav:t,open:a,onClick:r,buttonRef:o,text:n})=>{let i=t.flatMap(Ka).filter(d=>d.tone!=="quiet"),s=i.filter(d=>d.tone==="danger"),l=(s.length?s:i).reduce((d,u)=>d+(Number(u.n)||0),0),c=i.map(d=>d.title).filter(Boolean).join(" \xB7 ");return e("button",{ref:o,type:"button",onClick:r,"aria-label":a?n.closeMenu:n.openMenu,"aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},e(S,{icon:a?"close":"menu",size:24}),!a&&l>0&&e("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${s.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},l>99?"99+":l))},O0=({logo:t,title:a,subtitle:r,actions:o,theme:n,account:i,nav:s=[],active:l,onSelect:c,navMark:d="bar",navTones:u,credits:m=!0,overlays:p=!0,mediaText:g,wallpaper:f,layout:h,renderPage:b,desktop:M,text:v,children:E})=>{let L={...T0,...v},A=E0(),[U,$]=y(!0),[K,C]=y(!1),j=B(null),R=B(null);Yt(K,C,[j,R]),G(()=>{A&&C(!1)},[A]);let F=n&&{...n,wallpaper:f,layout:h&&b?h:void 0},ee={logo:t,title:a,subtitle:r,actions:o,theme:F,account:i},ce=!!(h&&b&&h.current==="desktop"&&h.available),I=e(k,null,p&&e(k,null,e(Wr,null),e(Lc,{text:g}),e(Oc,{text:g,className:!ce&&s.length>0?U?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),f&&f.input);if(ce)return e("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},e(ld,{apps:s,renderApp:b,title:a,logo:t,wallpaper:f,initialApp:l,onFocusChange:c,footer:m?e(Ca,{compact:!0}):null,tray:e(k,null,o,i?e(_i,{account:i,theme:F}):F&&e(Ja,{...F})),...M}),I);let W=f?f.current:null,V=W?`${W.className||""} ${W.id!=="wash"?"has-wallpaper":""}`:"app-wash",te=W&&W.style;return A?e("div",{className:`flex h-dvh flex-col ${V} text-gray-900 dark:text-gray-100`,style:te},e(cd,{...ee,menuButton:s.length>0&&e("button",{type:"button",onClick:()=>$(!U),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":U?L.sidebarIcons:L.sidebarNames,title:U?L.sidebarIcons:L.sidebarNames,"aria-expanded":U},e(S,{icon:U?"sidebarIcons":"sidebarText",size:20}))}),e("div",{className:"flex flex-1 overflow-hidden min-h-0"},s.length>0&&e(yc,{items:s,active:l,onSelect:c,mark:d,tones:u,open:U,footer:m?e(Ca,{compact:!0}):null}),e("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},E)),I):e("div",{className:`min-h-dvh ${V} text-gray-900 dark:text-gray-100`,style:te&&{...te,backgroundAttachment:"fixed"}},e(cd,{...ee}),e("main",{className:`min-w-0 px-4 pt-2 ${s.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},E,m&&e("div",{className:"pt-6 text-center text-xs text-gray-500"},e(Ca,{compact:!0}))),s.length>0&&e(k,null,K&&e(L0,{nav:s,active:l,onSelect:c,onClose:()=>C(!1),panelRef:j,text:L,tones:u}),e(D0,{nav:s,open:K,onClick:()=>C(!K),buttonRef:R,text:L})),I)},Yi=O0;var P0={restarting:t=>`${t} is restarting\u2026`,back:t=>`${t} is back`,late:t=>`${t} has not answered yet`,notRestarted:t=>`${t} has not restarted`,shuttingDown:t=>`${t} is shutting down\u2026`,off:t=>`${t} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},R0=async()=>{let t=new AbortController,a=setTimeout(()=>t.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:t.signal})).ok}catch{return!1}finally{clearTimeout(a)}},B0=({kind:t="restart",name:a="The server",check:r=R0,onBack:o=()=>window.location.reload(),text:n})=>{let i={...P0,...n},s=v=>typeof i[v]=="function"?i[v](a):i[v],[l,c]=y(!1),[d,u]=y(!1),[m,p]=y(!1);G(()=>{let v=Date.now(),E=!1,L=!1,A=null,U=async()=>{if(E)return;let $=await r();if(E)return;if(!$&&!L&&(L=!0,c(!0)),$&&L&&t!=="shutdown"){u(!0),A=setTimeout(o,2500);return}if(!$&&t==="shutdown")return;let K=Date.now()-v;(!L&&K>2*60*1e3||K>10*60*1e3)&&p(!0),A=setTimeout(U,3e3)};return A=setTimeout(U,2e3),()=>{E=!0,clearTimeout(A)}},[t]);let g=t==="shutdown",f=g&&l,h=d||f?"done":m?"late":"waiting",b=s(g?f?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),M=s(g?f?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return e("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":b},e("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},e("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${h==="done"?g?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":h==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},h==="done"?e(S,{icon:g?"power":"check",size:30}):h==="late"?e(S,{icon:"warning",size:30}):e("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),e("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},b),e("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},M),(h==="late"||h==="done"&&!g)&&e("div",{className:"mt-6 flex justify-center"},e(z,{icon:"refresh",onClick:()=>window.location.reload()},i.reload))))},Ji=B0;var I0=({tab:t,icon:a=t?.icon,title:r=t?.label,subtitle:o=t?.subtitle,warning:n=t?.warning,onHelp:i,helpLabel:s="Help",tabs:l,children:c})=>{let d=ra(Xo),u=e("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},e("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&e("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},e(S,{icon:a,size:22})),e("div",{className:"min-w-0"},!d&&e("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},r),o&&e("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},o),n&&e("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},e(S,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),e("span",null,n)))),(c||i)&&e("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,i&&e("button",{type:"button",onClick:i,title:s,"aria-label":s,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?e("div",null,u,e("div",{className:"mt-4"},l)):u},xt=I0;var F0=({items:t,value:a,onChange:r,tone:o,ground:n="panel",label:i})=>e("div",{className:`oui-page-bar ${n==="panel"?"panel rounded-2xl":"is-inset"}`},e("div",{role:"tablist","aria-label":i,onKeyDown:Ic,className:`oui-col-bar oui-col-group ${Tt(o)}`},t.map(s=>{let l=s.id===a;return e("button",{key:s.id,type:"button",role:"tab","data-oui-row":!0,"aria-selected":l,title:s.title,disabled:s.disabled,onClick:()=>r(s.id),className:`oui-col-row ${l?"is-selected":""} ${s.hue?`oui-hue-${s.hue}`:""}`},(s.icon||s.glyph)&&e(Bc,{icon:s.icon},s.glyph),e("span",{className:"oui-col-text"},e("span",{className:"oui-col-label"},s.label)),s.count!=null&&e("span",{className:"oui-col-status"},s.count))}))),z0=({bar:t=!1,items:a,value:r,onChange:o,...n})=>t?e(F0,{items:a,value:r,onChange:o,...n}):e("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},a.map(i=>{let s=i.id===r;return e("button",{key:i.id,type:"button",role:"tab","aria-selected":s,onClick:()=>o(i.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${s?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&e(S,{icon:i.icon,size:16,className:"shrink-0"}),e("span",null,i.label),i.count!=null&&e("span",{className:"text-xs text-gray-400 tabular-nums"},i.count),s&&e("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),on=z0;var ud={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},j0=({status:t="default",label:a,title:r,children:o,className:n=""})=>e("span",{title:r,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${ud[t]||ud.default} ${n}`},a??o);var Ke=j0;var W0="dark:bg-blue-500/20! dark:text-blue-300!",U0="py-0! text-[10px]!",pd={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},H0={success:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},q0=({items:t,className:a="",joined:r=!1,small:o=!1,tile:n=!1,plain:i=!1})=>{let s=(t||[]).filter(Boolean);if(!s.length)return null;if(i)return e("p",{className:`text-sm tabular-nums text-gray-600 dark:text-gray-400 ${a}`},s.map((c,d)=>e(k,{key:`${d}-${c.label}`},d>0&&" \xB7 ",e("span",{title:c.title,className:H0[c.status]},c.label))));let l=c=>e(k,null,c.icon&&e(S,{icon:c.icon,size:o?10:11,className:c.flip?"rotate-180":""}),c.label);return r&&(s.length>1||n)?e("span",{className:`${n?"oui-pill flex-wrap rounded-lg":"rounded-full"} inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${o?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},s.map((c,d)=>e("span",{key:`${d}-${c.label}`,title:c.title||(!n&&typeof c.label=="string"?c.label:void 0),className:`inline-flex items-center gap-1 ${n?"px-1.5 grow":"px-2"} ${n||typeof c.label=="string"&&c.label.length>16?"min-w-0":"shrink-0"} ${o?"":"py-0.5"} ${c.mono?"font-mono":""} ${c.tone||pd[c.status]||pd.default}`},c.icon&&e(S,{icon:c.icon,size:o?10:11,className:`shrink-0 ${c.flip?"rotate-180":""}`}),e("span",{className:n?"min-w-0 whitespace-normal wrap-anywhere":"truncate"},c.label)))):e("span",{className:`inline-flex flex-wrap items-center gap-1 ${o?"shrink-0":""} ${a}`},s.map((c,d)=>c.tone?e("span",{key:`${d}-${c.label}`,title:c.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${o?"text-[10px]":"py-0.5 text-xs"} ${c.mono?"font-mono":""} ${c.tone}`},l(c)):e(Ke,{key:`${d}-${c.label}`,status:c.status,title:c.title,className:`oui-chip px-2! tabular-nums ${c.status==="info"?W0:""} ${o?U0:""} ${c.mono?"font-mono!":""}`},l(c))))},De=q0;var G0=({title:t,subtitle:a,pills:r,children:o,className:n="",bodyClass:i,actions:s,icon:l,iconTone:c,iconSpin:d=!1,overflow:u="hidden",glass:m=!1,flush:p=!1,fill:g=!1,state:f,...h})=>{!r&&a&&a.type===De&&(r=a,a=null);let b=`${i!==void 0?i:p?"":"p-4"} ${g?"flex-1 min-h-0":""}`;return e("div",{...h,"data-oui-state":f||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${u==="visible"?"overflow-visible":"overflow-hidden"} ${g?"h-full flex flex-col":""} ${n}`},(t||s||r)&&e("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},e("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},l&&e(it,{icon:l,tone:c,spin:d}),e("div",{className:"min-w-0"},t&&e("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},t),a&&e("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(r||s)&&e("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},r&&e("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},r),s&&e("div",{className:`flex flex-wrap items-center justify-end max-w-full ${r?"oui-head-actions gap-1.5":"gap-2"}`},s))),e("div",{className:b},o))},ut="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",Oe=({label:t,value:a,mono:r=!0,tone:o,extra:n,truncate:i=!1,className:s="",state:l})=>e("div",{className:`${ut} px-3 py-2 ${i?"min-w-0":""} ${s}`,"data-oui-state":l||void 0},e("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${i?"truncate":""}`},t),e("div",{className:`text-sm ${r?"font-mono":"font-medium"} ${i?"truncate":"wrap-break-word"} ${o||"text-gray-900 dark:text-white"}`},i?e("span",{className:"font-semibold"},a):a,n&&e("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},n))),Xr=({icon:t,badge:a,caption:r,value:o,title:n,mono:i,dim:s,wrap:l,pills:c,onClick:d,className:u=""})=>{let m=e("span",{className:`${c&&!r?"min-w-0":"block"} text-sm font-semibold ${l?c?"wrap-anywhere":"line-clamp-2 break-words":"truncate"} ${i?"font-mono":""} ${s?"text-gray-400 dark:text-gray-500":"text-gray-900 dark:text-white"}`},o),p=c&&e(De,{joined:!0,small:!0,tile:!0,items:c,className:`${r?"ml-auto":""} ${s?"opacity-60":""}`}),g=c&&r,f=e(k,null,e("span",{className:"relative shrink-0 w-8 h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center text-gray-500 dark:text-gray-400"},e(S,{icon:t,size:16}),a&&e("span",{className:`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-zinc-800 ${a}`})),e("span",{className:`min-w-0 ${g?"flex-1 self-start":""}`},g?e("span",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-0.5"},e("span",{className:"oui-fact-cap grow min-w-0 text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums",style:{flexBasis:`min(${String(r).length+1}ch, 2.5rem)`}},r),p):!c&&e("span",{className:"block text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums"},r),c&&!r?e("span",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-1"},m,p):m)),h=`${ut} ${u} min-w-0 flex items-center gap-3 px-3 py-2.5 text-left`;return d?e("button",{type:"button",onClick:d,title:n,className:`${h} hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors`},f):e("div",{title:n,className:h},f)},ye=G0;var V0=({items:t,value:a,onChange:r,className:o="",size:n="sm"})=>e("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${o}`},t.map(i=>{let s=i.id===a;return e("button",{key:i.id,type:"button",role:"tab","aria-selected":s,title:i.title,disabled:i.disabled,onClick:()=>r(i.id),className:`whitespace-nowrap ${n==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${s?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},i.icon&&e(S,{icon:i.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),i.label,i.count!=null&&e("span",{className:`ml-1.5 text-xs tabular-nums ${s?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},i.count))})),zt=V0;var Ye=16,ia=12,sa=8,K0=({W:t,H:a,t:r,h:o,x:n,flat:i})=>{let s=t+n;return[`M${Ye} 0H${t-Ye}A${Ye} ${Ye} 0 0 1 ${t} ${Ye}`,i?`V${r}`:`V${r-sa}A${sa} ${sa} 0 0 0 ${t+sa} ${r}`,`H${s-ia}A${ia} ${ia} 0 0 1 ${s} ${r+ia}V${r+o-ia}A${ia} ${ia} 0 0 1 ${s-ia} ${r+o}`,`H${t+sa}A${sa} ${sa} 0 0 0 ${t} ${r+o+sa}`,`V${a-Ye}A${Ye} ${Ye} 0 0 1 ${t-Ye} ${a}H${Ye}A${Ye} ${Ye} 0 0 1 0 ${a-Ye}V${Ye}A${Ye} ${Ye} 0 0 1 ${Ye} 0Z`].join("")},Y0=(t,a,r)=>{let o=t.W+t.x,n=a?"":` transform="translate(${o} 0) scale(-1 1)"`,i=`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${t.H}" viewBox="0 0 ${o} ${t.H}"><path${n} d="${K0(t)}" ${r}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(i)}")`},J0=({tabs:t=[],value:a,onChange:r,side:o="right",size:n="sm",title:i,subtitle:s,icon:l,actions:c,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:g="Views",children:f})=>{let h=B(null),b=B(null),M=o!=="left",v=n==="lg",E=t.find(F=>F.id===a)||t[0],L=d&&(i!==void 0?!!(i||c):!!(E&&E.label)),[A,U]=y(null);Ne(()=>{let F=b.current&&b.current.querySelector('[role="tabpanel"]'),ee=L&&F?F.firstElementChild:null;if(!ee){U(null);return}let ce=()=>U(ee.offsetHeight);if(ce(),typeof ResizeObserver>"u")return;let I=new ResizeObserver(ce);return I.observe(ee),()=>I.disconnect()},[L,a]);let[$,K]=y(null),C=E&&t[0]&&E.id===t[0].id;Ne(()=>{let F=b.current&&b.current.querySelector('[role="tabpanel"]');if(!F||!h.current)return;let ee=()=>{let I=h.current.querySelector('[aria-selected="true"]');if(!I||!h.current.offsetParent){K(null);return}let W=F.getBoundingClientRect(),V=I.getBoundingClientRect();K({W:Math.round(W.width),H:Math.round(W.height),t:Math.round(V.top-W.top),h:Math.round(V.height),x:(v?44:36)-2,flat:L&&C})};if(ee(),typeof ResizeObserver>"u")return;let ce=new ResizeObserver(ee);return ce.observe(F),ce.observe(h.current),()=>ce.disconnect()},[a,v,L,t.length]);let R=e("div",{ref:h,role:"tablist","aria-label":g,"aria-orientation":"vertical",onKeyDown:F=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(F.key)===-1)return;F.preventDefault();let ee=t.filter(V=>!V.disabled),ce=ee.findIndex(V=>V.id===a),I=ce;F.key==="ArrowDown"&&(I=(ce+1)%ee.length),F.key==="ArrowUp"&&(I=(ce-1+ee.length)%ee.length),F.key==="Home"&&(I=0),F.key==="End"&&(I=ee.length-1),r(ee[I].id);let W=h.current&&h.current.querySelector(`[data-tab="${ee[I].id}"]`);W&&W.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${v?"w-11":"w-9"} pb-6 ${L?"":"pt-6"} ${M?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:L?{paddingTop:`${A??60}px`}:void 0},t.map(F=>{let ee=F.id===E?.id,ce=F.count!=null&&F.count!==0;return e("button",{key:F.id,type:"button",role:"tab","data-tab":F.id,"aria-selected":ee,"aria-label":F.label,tabIndex:ee?0:-1,disabled:F.disabled,onClick:()=>r(F.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${M?"rounded-r-xl":"rounded-l-xl"} ${v?`${M?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${ee?`panel oui-sidetab-on ${v?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${v?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},ee&&!(L&&F.id===t[0].id)&&e("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-tl":"oui-curve-tr"}`}),ee&&e("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-bl":"oui-curve-br"}`}),e(S,{icon:F.icon||"layers",size:16,className:`shrink-0 ${v?M?"rotate-90":"-rotate-90":""}`}),v&&e("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${M?"":"rotate-180"}`},F.label),ce&&e("span",{className:`absolute -top-1 ${M?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${F.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},F.count>99?"99+":F.count),!ee&&!v&&e("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${M?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},F.label,ce?` \xB7 ${F.count}`:""))}));return e("div",{className:p},t.length>1&&e("div",{className:"sm:hidden mb-2"},e(zt,{size:"xs",value:a,onChange:r,items:t.map(F=>({id:F.id,label:F.label,count:F.count,disabled:F.disabled}))})),e("div",{ref:b,className:`relative isolate flex items-stretch ${$?"oui-has-shape":""}`},R,e(ye,{role:"tabpanel","aria-label":E?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${M?"order-1":"order-2"} ${$?`oui-tabbed ${M?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:$?{"--oui-x":`${$.x}px`,"--oui-shape":Y0($,M,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?i!==void 0?i:E?.label:void 0,subtitle:d?i!==void 0?s:E?.subtitle:void 0,icon:d?i!==void 0?l:E?.icon:void 0,actions:d?c:void 0},f)))},Zr=J0;var X0=({tabs:t,value:a,onChange:r,children:o,className:n="",glass:i=!1})=>t.length===1?e(ye,{title:t[0].title,subtitle:t[0].subtitle,icon:t[0].icon,iconTone:t[0].iconTone,className:n,glass:i},o):e("div",{className:`panel ${i?"panel-glass":""} rounded-2xl overflow-hidden ${n}`},e("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${t.length}, minmax(0, 1fr))`}},t.map((s,l)=>{let c=s.id===a;return e("button",{key:s.id,type:"button",role:"tab","aria-selected":c,onClick:()=>r(s.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&e(it,{icon:s.icon,tone:s.iconTone,className:c?"":"opacity-70"}),e("span",{className:"min-w-0"},e("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},s.title),s.subtitle&&e("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},s.subtitle)),c&&e("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),e("div",{className:"p-4",role:"tabpanel"},o)),Xi=X0;var md={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},nn=({checked:t,disabled:a,onChange:r,size:o="md",className:n="",...i})=>{let s=md[o]||md.md;return e("span",{className:`relative inline-flex shrink-0 ${n}`},e("input",{...i,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!t,disabled:a,onChange:r}),e("span",{"aria-hidden":"true",className:`block ${s.track} rounded-full transition-colors duration-200 ${t?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${s.knob} rounded-full bg-white shadow transition-transform duration-200 ${t?s.on:""} ${a?"opacity-80":""}`}))},Z0=({checked:t,onChange:a,disabled:r,label:o,size:n="md",className:i="",children:s})=>{let l=e(nn,{size:n,checked:t,disabled:r,"aria-label":s?void 0:o,className:s?"":i,onChange:c=>{a&&a(c.currentTarget.checked)}});return s?e("label",{className:`inline-flex items-start gap-3 ${n==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${r?"cursor-default":"cursor-pointer"} ${i}`},l,e("span",{className:"min-w-0 pt-0.5 select-none"},s)):l},At=Z0;var Q0=(t,a,r)=>r>a?Math.min(1,Math.max(0,(Number(t)-a)/(r-a))):0;function Qr({value:t,min:a=0,max:r=100,step:o=1,onInput:n,onChange:i,format:s=String,showValue:l=!0,ends:c=!1,disabled:d,className:u="",...m}){let p=Q0(t,a,r),g=s(Number(t));return e("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},e("div",{className:"relative flex-1 min-w-0"},e("div",{className:"relative h-6",style:{"--p":p}},e("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),e("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),e("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:r,step:o,value:t,disabled:d,"aria-valuetext":g,onInput:f=>n&&n(Number(f.currentTarget.value)),onChange:f=>i&&i(Number(f.currentTarget.value))}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},g)),c&&e("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},e("span",null,s(a)),e("span",null,s(r)))),l&&e("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},g))}function sn({items:t,value:a,onChange:r,names:o,disabled:n,className:i="",...s}){let l=t.length,c=Math.max(0,t.findIndex(v=>v.id===a)),d=l>1?c/(l-1):0,u=(o||(l<=5?"all":"value"))==="all",[m,p]=y(!1),g=B(null);Ne(()=>{let v=g.current;if(!v)return;let E=()=>{let A=[...v.children].map($=>$.getBoundingClientRect()),U=!1;if(A.some($=>$.width>0))for(let $=0;$+1<A.length;$++)A[$].right+8>A[$+1].left&&(U=!0);p(U)};E();let L=typeof ResizeObserver<"u"?new ResizeObserver(E):null;return L&&L.observe(v),()=>L&&L.disconnect()},[u,l,t.map(v=>v.label).join(`
`)]);let f=u&&!m,h=v=>l>1?`calc(12px + (100% - 24px) * ${v/(l-1)})`:"12px",b=t[c]?t[c].label:"",M="calc((var(--oui-field-h, 28px) - 24px) / 2)";return e("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${n?"opacity-50":""} ${i}`},e("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:M}},e("div",{className:"relative h-6"},e("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),e("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),t.map((v,E)=>e("span",{key:v.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${E<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:h(E)}}))),u&&e("div",{"aria-hidden":"true",ref:g,className:`relative ${f?"h-5 mt-1":"h-0 invisible"}`},t.map((v,E)=>e("span",{key:v.id,className:`absolute top-0 whitespace-nowrap text-xs ${E===0?"":E===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${E===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:E===0?"0":E===l-1?"100%":h(E)}},v.label))),e("input",{...s,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:f?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:n,"aria-valuetext":b,onInput:v=>{let E=t[Number(v.currentTarget.value)];E&&E.id!==a&&r&&r(E.id)}}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${M} + 2px)`}})),!f&&e("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},b))}var Zi=(t,a=!0,r="oneui_autorefresh")=>{let o=`${r}:${t}`,[n,i]=y(()=>{try{let l=localStorage.getItem(o);return l?l==="on":a}catch{return a}});return[n,l=>{i(l);try{localStorage.setItem(o,l?"on":"off")}catch{}}]},eg=({on:t,onChange:a,onRefresh:r,busy:o=!1,every:n,label:i="Auto-refresh",refreshLabel:s="Refresh",everyLabel:l=c=>`Updating every ${c}s`})=>e("div",{className:"flex items-center gap-2"},e("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:n?l(n):void 0},e(nn,{checked:t,onChange:c=>a(c.currentTarget.checked)}),e("span",null,i)),r&&e(z,{variant:"secondary",icon:"refresh",spin:o,onClick:r,disabled:o},s)),Qi=eg;var tg=t=>{try{return t?localStorage.getItem(t):null}catch{return null}},ag=({title:t,count:a,badges:r=[],store:o,defaultOpen:n=!1,forceOpen:i=!1,children:s,className:l=""})=>{let[c,d]=y(()=>{let g=tg(o);return g===null?n:g==="1"}),u=c||i,m=()=>{let g=!u;d(g);try{o&&localStorage.setItem(o,g?"1":"0")}catch{}},p=r.filter(Boolean);return e("section",{className:`oui-fold space-y-2 ${l}`},e("h3",null,e("button",{type:"button","aria-expanded":u,disabled:i&&!c,onClick:m,className:"w-full flex items-center gap-1.5 px-1 py-1.5 rounded-lg text-left text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 enabled:hover:text-gray-800 dark:enabled:hover:text-gray-200 enabled:hover:bg-black/5 dark:enabled:hover:bg-white/5"},e(S,{icon:"chevronRight",size:14,className:`shrink-0 transition-transform ${u?"rotate-90":""}`}),e("span",{className:"min-w-0 truncate"},t),a!=null&&e("span",{className:"font-normal tabular-nums"},a),p.length>0&&e("span",{className:"ml-auto shrink-0 normal-case tracking-normal"},e(De,{items:p})))),u&&s)},ln=ag;var rg=440,og=620,cn=.42,ng=.5,ig=24,eo=4,es=8,sg=5,lg={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],nvmeR:[61,82.5],ram:[93,38],sata:[77,107]};var cg={"":"bg-gray-500/10 text-gray-700 dark:text-gray-200",warn:"bg-amber-500/15 text-amber-700 dark:text-amber-400",bad:"bg-red-500/15 text-red-700 dark:text-red-400"},ar=()=>e("svg",{viewBox:"0 0 120 120",className:"w-full h-full",fill:"none","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},e("g",{className:"text-gray-600 dark:text-gray-300",stroke:"currentColor"},e("path",{d:"M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35"}),e("rect",{x:"17",y:"19",width:"6",height:"6",rx:"0.6"}),e("rect",{x:"16",y:"29",width:"8",height:"20",rx:"0.6"}),e("rect",{x:"17",y:"53",width:"6",height:"6",rx:"0.6"}),e("rect",{x:"16",y:"94",width:"8",height:"8",rx:"0.6"}),e("rect",{x:"32",y:"22",width:"35",height:"35",rx:"3"}),e("rect",{x:"74",y:"27",width:"8",height:"40",rx:"1"}),e("rect",{x:"89",y:"27",width:"8",height:"40",rx:"1"}),e("rect",{x:"71",y:"104",width:"12",height:"6"})),e("g",{className:"text-blue-500",stroke:"currentColor"},e("rect",{x:"42",y:"32",width:"15",height:"15"}),e("path",{d:"M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4"}),e("rect",{x:"32",y:"66",width:"35",height:"7",rx:"1"}),e("rect",{x:"32",y:"79",width:"35",height:"7",rx:"1"}),e("rect",{x:"32",y:"92",width:"35",height:"7",rx:"1"}),e("circle",{cx:"88",cy:"88",r:"6.5"}),e("path",{d:"M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0"}))),fd=({cpu:t,graphics:a=[],cards:r=[],ports:o=[],nvme:n=[],memory:i,drives:s=[],more:l=d=>`and ${d} more`,onMore:c={}})=>{let d=(M,v,E,L)=>(M.length<=v?M:[...M.slice(0,v-1),{key:`${E}-more`,name:l(M.length-v+1),onClick:L}]).map(A=>({...A,at:E})),u=d(r,eo,"slot",c.cards),m=d(o,eo,"port",c.ports),p=(t?1:0)+a.length+u.length+m.length,g=Math.min(n.length,eo),f=p+g>sg&&1+Math.min(s.length,es)+g<p+g,h=d(n,f?Math.max(eo,es-s.length):eo,f?"nvmeR":"nvme",c.nvme),b=M=>M.filter(Boolean).map(v=>({...v,pills:(v.pills||[]).filter(E=>E&&E.text)}));return{left:b([t&&{...t,key:"cpu",at:"cpu"},...a.map(M=>({...M,at:"igpu"})),...u,...f?[]:h,...m]),right:b([i&&{...i,key:"ram",at:"ram"},...f?h:[],...d(s,es,"sata",c.drives)])}},bd=({p:t,big:a})=>e("span",{title:t.title,className:`px-1.5 py-px rounded-md ${a?"text-[11px] leading-4":"text-[10px] leading-[14px]"} font-medium tabular-nums whitespace-nowrap ${cg[t.tone||""]}`},t.text),dg=({part:t,side:a,big:r})=>{let o=t.onClick?"button":"div",n=a==="left";return e(o,{type:t.onClick?"button":void 0,onClick:t.onClick,title:[t.name,t.title].filter(Boolean).join(" \xB7 "),"data-at":t.at,className:`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n?"items-end text-right self-end":"items-start text-left self-start"}`},e("span",{className:`max-w-full ${r?"line-clamp-2 break-words text-[13px] leading-5":"block truncate text-[11px] leading-4"} font-medium text-gray-900 dark:text-white`},t.type||t.name),t.pills.length>0&&e("span",{className:`flex flex-wrap gap-1 ${n?"justify-end":""}`},t.pills.map(i=>e(bd,{key:i.text,p:i,big:r}))))},hd=({className:t="",...a})=>{let{left:r,right:o}=fd(a);return e("ul",{className:`oui-board-list min-w-0 divide-y divide-gray-200/70 dark:divide-white/[0.07] ${t}`},[...r,...o].map(n=>{let i=n.onClick?"button":"div";return e("li",{key:`${n.at}-${n.key}`},e(i,{type:n.onClick?"button":void 0,onClick:n.onClick,title:[n.name,n.title].filter(Boolean).join(" \xB7 "),className:"w-full flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-left"},e("span",{className:"min-w-0 text-[13px] leading-5 font-medium text-gray-900 dark:text-white wrap-anywhere"},n.type||n.name),n.pills.length>0&&e("span",{className:"ml-auto flex flex-wrap justify-end gap-1"},n.pills.map(s=>e(bd,{key:s.text,p:s,big:!0})))))}))},gd=({parts:t,side:a,big:r})=>{let o=[];return t.forEach(n=>{let i=o[o.length-1];i&&i[0].at===n.at?i.push(n):o.push([n])}),e("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},o.map(n=>e("div",{key:n[0].at,className:"flex flex-col gap-1.5 min-w-0"},n.map(i=>e(dg,{key:i.key,part:i,side:a,big:r})))))},ug=(t,a,r,o)=>{let n=t.getBoundingClientRect(),i=a.getBoundingClientRect();if(!n.width||!i.width)return[];let s={};return t.querySelectorAll(".oui-board-item").forEach(l=>{let c=l.getBoundingClientRect(),d=c.left<i.left;(s[l.dataset.at]||(s[l.dataset.at]={left:d,rows:[]})).rows.push({x:(d?c.right+6:c.left-6)-n.left,y:c.top+(o?10:8)-n.top})}),Object.keys(s).map(l=>{let{left:c,rows:d}=s[l],u=c?i.left-n.left-4:i.right-n.left+4,m=d.map(v=>v.y),p=Math.min(...m),g=Math.max(...m),f=i.left-n.left+r[l][0]/120*i.width,h=i.top-n.top+r[l][1]/120*i.height,b=Math.min(g,Math.max(p,h)),M=d.map(v=>`M${v.x.toFixed(1)} ${v.y.toFixed(1)}H${u.toFixed(1)}`).join("")+(g>p?`M${u.toFixed(1)} ${p.toFixed(1)}V${g.toFixed(1)}`:"")+`M${u.toFixed(1)} ${b.toFixed(1)}L${f.toFixed(1)} ${h.toFixed(1)}`;return{at:l,d:M,tx:f,ty:h}})},pg=({onWide:t,drawing:a,at:r,lineClass:o="text-blue-500 dark:text-blue-400",large:n,list:i,board:s,boardTitle:l,children:c,...d})=>{let u=B(null),m=B(null),[p,g]=y(!1),[f,h]=y(!1),[b,M]=y(cn),[v,E]=y(0),[L,A]=y([]);G(()=>{t&&t(p)},[p]);let U=()=>{let C=u.current;if(!C)return;let j=C.clientWidth>=rg,R=!!n&&C.clientWidth>=og;g(j),h(R),R&&M(Math.round(Math.min(ng,Math.max(cn,(C.clientHeight-(s?ig:0))/C.clientWidth))*200)/200);let F=j&&m.current&&m.current.previousElementSibling;E(F&&s?Math.max(0,Math.round(F.getBoundingClientRect().top-m.current.getBoundingClientRect().top)):0);let ee=j&&m.current?ug(C,m.current,{...lg,...r},R):[];A(ce=>JSON.stringify(ce)===JSON.stringify(ee)?ce:ee)};Ne(U),G(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",U),()=>window.removeEventListener("resize",U);let C=new ResizeObserver(()=>requestAnimationFrame(U));return C.observe(u.current),()=>C.disconnect()},[]);let $=p?fd(d):null,K=(C,j)=>s&&e("p",{title:l||s,style:j,className:`oui-board-name truncate text-center ${f?"text-sm":"text-[13px]"} leading-6 h-6 font-semibold text-gray-900 dark:text-white ${C}`},s);return i&&!p?e("div",{ref:u},K("pl-2"),e("div",{ref:m,className:"group/pic relative w-full max-w-56 aspect-square mx-auto"},e("div",{className:"absolute inset-0"},a||e(ar,null)),c),e(hd,{...d,className:"mt-3"})):e("div",{ref:u,style:p&&f?{gridTemplateColumns:`minmax(0,1fr) minmax(15rem,${b*100}%) minmax(0,1fr)`}:void 0,className:p?`relative h-full grid content-center ${f?"":"grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)]"} gap-x-7`:"absolute inset-0"},p?K("col-span-3",{marginTop:-v,marginBottom:v,paddingLeft:"1.6%"}):K("absolute inset-x-0 top-0 pl-2"),p&&e(gd,{parts:$.left,side:"left",big:f}),e("div",{ref:m,style:p&&f&&b>cn?{marginBlock:`${(cn/b-1)*50}%`}:void 0,className:`group/pic ${p?"relative w-full aspect-square self-center":s?"absolute inset-x-0 bottom-0 top-6":"absolute inset-0"}`},e("div",{className:"absolute inset-0"},a||e(ar,null)),c),p&&e(gd,{parts:$.right,side:"right",big:f}),p&&e("svg",{className:`absolute inset-0 w-full h-full pointer-events-none ${o}`,fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"},L.map(C=>e("g",{key:C.at},e("path",{d:C.d,opacity:"0.75"}),e("circle",{cx:C.tx,cy:C.ty,r:"3",fill:"currentColor",stroke:"none"})))))},ts=pg;var mg=t=>{let a=String(t||"").replace(/\((R|TM|C)\)/gi,"").replace(/\s+/g," ").trim();return/^unknown$/i.test(a)?"":a},gg=t=>String(t).replace(/^(nvme\d+n\d+|mmcblk\d+|sata\d+|sas\d+)p\d+$/,"$1").replace(/^([svx]+d[a-z]+)\d+$/,"$1"),as=t=>{let a=(t||[]).filter(o=>o&&o.dev).map(o=>({dev:String(o.dev),name:mg(o.name),short:o.short||String(o.dev)})),r={};return a.forEach(o=>{o.name&&(r[o.name]=(r[o.name]||0)+1)}),o=>{let n=gg(o),i=a.find(l=>l.dev===n)||a.find(l=>/^nvme\d+$/.test(n)&&l.dev.startsWith(`${n}n`))||a.find(l=>l.dev===n.replace(/^(nvme\d+)n\d+$/,"$1"))||{short:String(o)};if(!i.name)return{dev:String(o),short:i.short,name:i.short,twin:!1,known:!1,text:i.short};let s=r[i.name]>1;return{dev:String(o),short:i.short,name:i.name,twin:s,known:!0,text:s?`${i.name} (${i.short})`:i.name}}},fg=({of:t,title:a,plain:r=!1,wrap:o=!1,className:n=""})=>e("span",{className:`oui-device group/dev inline-flex items-baseline gap-1.5 min-w-0 max-w-full rounded-sm ${o?"flex-wrap":""} ${n}`,title:a||[t.name,t.name!==t.dev&&t.dev].filter(Boolean).join(" \xB7 "),tabIndex:r||!t.known?void 0:0},e("span",{className:o?"min-w-0 wrap-anywhere":"truncate"},t.name),t.known&&!r&&e("span",{className:"shrink-0 font-mono font-normal text-[11px] text-gray-500 dark:text-gray-400 hidden group-focus/dev:inline"},t.short)),dn=fg;var xd=(t,a)=>{if(t<1)return[];let r=Math.ceil(t/Math.max(1,a)),o=Math.floor(t/r),n=Array.from({length:r},(i,s)=>o+(s<t%r?1:0));return n[0]>1&&n[r-1]===1?[n.pop(),...n]:n},bg=({min:t=208,gap:a=8,max:r=6,className:o="",children:n})=>{let i=B(null),[s,l]=y(1),c=yt(n).filter(m=>m&&typeof m=="object"),d=()=>{i.current&&l(Math.min(r,Math.max(1,Math.floor((i.current.clientWidth+a)/(t+a)))))};Ne(d),Ne(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d);let m=new ResizeObserver(()=>requestAnimationFrame(d));return m.observe(i.current),()=>m.disconnect()},[]);let u=xd(c.length,s).flatMap(m=>Array(m).fill(m));return e("div",{ref:i,className:`flex flex-wrap ${o}`,style:{gap:`${a}px`}},c.map((m,p)=>e("div",{key:m.key??p,className:"flex min-w-0 *:w-full",style:{flex:`1 1 calc((100% - ${(u[p]-1)*a}px) / ${u[p]} - 0.5px)`}},m)))},rs=bg;var wd="absolute bg-blue-400 dark:bg-blue-600",os=21,un=34,vd=12,yd=14,hg=({icon:t,label:a,note:r,title:o})=>e("div",{"data-head":!0,title:o,className:"flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/80 dark:bg-white/10"},t&&e("span",{className:"shrink-0 text-blue-600 dark:text-blue-400"},e(S,{icon:t,size:20})),e("span",{className:"min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere"},a),r!=null&&e("span",{className:"shrink-0 text-xs text-gray-500 dark:text-gray-400"},r)),xg=({icon:t,label:a,note:r,title:o,min:n=208,gap:i=8,className:s="",children:l})=>{let c=B(null),[d,u]=y(!1),m=yt(l).filter(h=>h&&typeof h=="object"),p=()=>{c.current&&u(c.current.clientWidth>=2*(n+un+vd)+i)};Ne(p),Ne(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p);let h=new ResizeObserver(()=>requestAnimationFrame(p));return h.observe(c.current),()=>h.disconnect()},[m.length]);let g=Math.ceil(m.length/2),f=d?[m.slice(0,g),m.slice(g)]:[m];return e("div",{ref:c,role:"group","aria-label":typeof a=="string"?a:void 0,className:`min-w-0 rounded-2xl bg-gray-100/60 dark:bg-white/[0.03] ${s}`,style:{padding:`${vd}px`}},e(hg,{icon:t,label:a,note:r,title:o}),m.length>0&&e("div",{className:"flex items-start",style:{gap:`${i}px`}},f.map((h,b)=>e("div",{key:b,"data-column":h.length,className:"min-w-0 flex-1 basis-0"},h.map((M,v)=>e("div",{key:M.key??v,className:"relative flex",style:{paddingTop:`${v?8:yd}px`,paddingLeft:`${un}px`}},e("span",{"aria-hidden":"true",className:wd,style:{left:`${os}px`,width:"2px",top:0,height:v===h.length-1?`calc(50% + ${(v?8:yd)/2+1}px)`:"100%"}}),e("div",{"data-wired":!0,className:"relative flex min-w-0 flex-1 basis-0"},e("span",{"aria-hidden":"true",className:wd,style:{left:`${os-un}px`,width:`${un-os}px`,top:"calc(50% - 1px)",height:"2px"}}),e("div",{className:"flex w-full min-w-0 *:w-full"},M))))))))},ns=xg;var wg={ok:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},vg={warning:"warn",error:"error"},yg=(t,a)=>{let r=B(null),[o,n]=y(0),i=B(a);return Ne(()=>{i.current!==a&&(i.current=a,n(0))},[a]),Ne(()=>{let s=r.current;if(!t||!s)return;let l=()=>n(d=>{let u=s.clientWidth;if(d)return u>d?0:d;let[m,p]=s.children;if(!p||!u)return 0;let g=m.getBoundingClientRect(),f=p.getBoundingClientRect(),h=parseFloat(getComputedStyle(m).lineHeight)||24;return f.top>=g.bottom-2||g.height>h*1.6||f.height>44||p.scrollWidth>p.clientWidth+1?u:0});l();let c=new ResizeObserver(l);return c.observe(s),()=>c.disconnect()},[t,a,o]),[r,!o]},kg=({title:t,note:a,tone:r,chips:o,actions:n,fill:i,state:s,children:l,className:c="",...d})=>{let[u,m]=yg(!!o,typeof t=="string"?t:""),p=o&&m;return e("section",{"aria-label":typeof t=="string"?t:void 0,className:`@container min-w-0 rounded-2xl panel p-4 ${i?"flex flex-col ":""}${c}`,"data-oui-state":(s??(a?vg[r]:""))||void 0,...d},e("div",{ref:u,className:"flex flex-wrap items-center gap-x-3 gap-y-1.5 min-h-8"},e("h3",{className:"min-w-0 text-base font-semibold text-gray-900 dark:text-white"},t),(a||n||p)&&e("div",{className:"ml-auto min-w-0 flex flex-wrap items-center justify-end gap-2"},p&&e("span",{"data-chips":"row",className:"min-w-0 inline-flex"},o),a&&e("span",{className:`text-sm font-medium ${wg[r]||"text-gray-600 dark:text-gray-400"}`},a),n)),o&&!m&&e("div",{"data-chips":"text",className:"mt-1"},Ar(o,{plain:!0})),e("div",{className:`mt-3 ${i?"flex-1 min-h-0 flex flex-col":""}`},l))},$a=kg;var Nd=t=>t>=90?"text-red-500":t>=70?"text-amber-500":"text-green-500",is=22,kd=2*Math.PI*is,Ng=t=>`${t}%`,Cg=({pct:t,label:a,value:r,sub:o,title:n,tone:i,size:s=56,format:l=Ng})=>{let c=t!=null&&!Number.isNaN(Number(t)),d=c?Math.max(0,Math.min(100,Number(t))):0,u=r!==void 0?r:c?l(Math.round(Number(t))):"\u2014";return e("div",{className:"flex flex-col items-center min-w-0",title:n},e("div",{className:"relative shrink-0",style:{width:`${s}px`,height:`${s}px`}},e("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},e("circle",{cx:"28",cy:"28",r:is,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&e("circle",{cx:"28",cy:"28",r:is,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":kd,"stroke-dashoffset":kd*(1-d/100),className:`${i||Nd(Number(t))} transition-[stroke-dashoffset] duration-500`})),e("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${s>=88?"text-lg font-bold":s>=64?"text-xs":"text-[11px]"}`},u)),a&&e("span",{className:"mt-1 text-[11px] leading-tight text-center text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto max-w-full"},a),o&&e("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},o))},qe=Cg;var Cd={ok:["shieldCheck","bg-green-600/15 text-green-600 dark:text-green-400","ok"],warning:["warning","bg-amber-500/15 text-amber-600 dark:text-amber-400","warn"],error:["warning","bg-red-500/15 text-red-600 dark:text-red-400","error"],unknown:["help","bg-amber-500/15 text-amber-600 dark:text-amber-400","warn"],busy:["refresh","bg-gray-500/10 text-gray-500 dark:text-gray-400","busy"],quiet:["shield","bg-gray-500/10 text-gray-500 dark:text-gray-400","stop"]},Mg=({value:t,pct:a})=>t??(a==null||Number.isNaN(Number(a))?"\u2014":`${Math.round(Number(a))}%`),$g=({state:t,title:a,finding:r,note:o,icon:n,actions:i,rings:s,label:l,children:c,className:d=""})=>{let[u,m,p]=Cd[t]||Cd.quiet,g=r&&!["warn","error"].includes(p)?r.tone==="error"?"error":"warn":p;return e("section",{"aria-label":l,"data-state":t,className:`@container rounded-2xl panel ${g?`oui-state-edge oui-state-${g}`:""} ${d}`},e("div",{className:"p-4 flex flex-wrap items-center gap-x-4 gap-y-4"},e("span",{className:`w-14 h-14 rounded-2xl grid place-items-center shrink-0 ${m}`},e(S,{icon:n||u,size:30})),e("div",{role:"status",className:"min-w-0 flex-1 basis-48"},e("h2",{className:"text-xl font-bold leading-snug text-gray-900 dark:text-white"},a),r?e("p",{className:"mt-0.5 text-sm",title:r.title},e("span",{className:`font-medium ${r.tone==="error"?"text-red-600 dark:text-red-400":"text-amber-700 dark:text-amber-400"}`},r.text),r.so&&e("span",{className:"block text-gray-600 dark:text-gray-300"},r.so)):o&&e("p",{className:"mt-0.5 text-sm text-gray-600 dark:text-gray-300"},o)),i&&e("div",{className:"flex flex-wrap items-center gap-2"},i),s&&s.length>0&&e("div",{className:"flex gap-1 @2xl:gap-3 max-@2xl:w-full max-@2xl:justify-between"},s.map(f=>{let h=f.onClick?"button":"div";return e(h,{key:f.key,type:f.onClick?"button":void 0,onClick:f.onClick,title:f.title,"data-ring":f.key,className:`min-w-0 rounded-xl p-1 ${f.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},e(qe,{size:68,pct:f.pct,tone:f.tone,value:e("span",{className:"text-sm font-bold text-gray-900 dark:text-white"},Mg(f))}),e("span",{className:"block mt-1 text-center text-xs text-gray-500 dark:text-gray-400"},f.label))})),c&&e("div",{className:"w-full"},c)))},la=$g;var Md={ok:"bg-green-500",warning:"bg-amber-500",error:"bg-red-500",info:"bg-blue-500",off:"bg-gray-400"},Sg=({items:t,empty:a,label:r,className:o=""})=>{let n=(t||[]).filter(Boolean);return n.length?e("ul",{"aria-label":r,className:`space-y-0.5 ${o}`},n.map((i,s)=>{let l=i.onClick?"button":"div";return e("li",{key:i.id||s,"data-tone":i.tone,className:"relative pl-5"},s<n.length-1&&e("span",{"aria-hidden":"true",className:"absolute left-[5px] top-4 -bottom-3 w-0.5 bg-gray-200 dark:bg-white/10"}),e("span",{"aria-hidden":"true",className:`absolute left-0 top-[9px] w-3 h-3 rounded-full ${Md[i.tone]||Md.info}`}),e(l,{type:i.onClick?"button":void 0,onClick:i.onClick,title:i.title,className:`w-full min-w-0 text-left rounded-lg px-2 py-1 ${i.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},e("span",{className:"flex items-baseline gap-3"},e("span",{className:"min-w-0 text-sm text-gray-900 dark:text-white wrap-anywhere"},i.text),i.when&&e("span",{className:"ml-auto shrink-0 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap"},i.when)),i.detail&&e("span",{className:"block truncate text-xs text-gray-500 dark:text-gray-400"},i.detail),i.says&&e("span",{className:"sr-only"},i.says)))})):a?e("p",{className:`text-sm text-gray-500 dark:text-gray-400 ${o}`},a):null},ca=Sg;var _g=864e5,Tg=t=>{try{let a=JSON.parse(localStorage.getItem(t));if(a&&Number.isFinite(a.at))return{at:a.at,ids:Array.isArray(a.ids)?a.ids:[]}}catch{}return{at:Date.now()-_g,ids:[]}},$d=(t,a)=>(t||[]).filter(r=>r&&(r.counts??(r.tone==="warning"||r.tone==="error"))&&(r.at==null?!a.ids.includes(r.id):r.at>a.at)),Ag=({items:t,store:a="oui-notices",onOpen:r,onAll:o,error:n,empty:i="Nothing happened yet.",title:s="Notifications",allLabel:l="Show all",newLabel:c=u=>`${u} new`,className:d=""})=>{let[u,m]=y(!1),[p,g]=y(()=>Tg(a)),f=B(null);Yt(u,m,[f]);let h=(t||[]).filter(Boolean),b=$d(h,p).length;G(()=>{if(!u||!b)return;let v={at:Math.max(p.at,...h.map(E=>E.at||0)),ids:h.filter(E=>E.at==null).map(E=>E.id)};try{localStorage.setItem(a,JSON.stringify(v))}catch{}g(v)},[u,b]);let M=()=>{!u&&r&&r(),m(!u)};return e("div",{className:`relative ${d}`,ref:f},e("button",{type:"button",onClick:M,title:s,"aria-label":b?`${s}, ${c(b)}`:s,"aria-haspopup":"dialog","aria-expanded":u,className:"relative p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},e(S,{icon:"bell",size:20}),b>0&&e("span",{"data-new":!0,className:"absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center"},b>9?"9+":b)),u&&e("div",{role:"dialog","aria-label":s,className:"absolute right-0 mt-2 w-96 max-sm:fixed max-sm:inset-x-2 max-sm:top-14 max-sm:mt-0 max-sm:w-auto rounded-xl panel panel-dialog shadow-xl z-50 p-2"},e("div",{className:"flex items-center justify-between gap-2 px-2 pt-1 pb-1.5"},e("h2",{className:"text-sm font-semibold text-gray-900 dark:text-white"},s),o&&e("button",{type:"button",onClick:()=>{m(!1),o()},className:"px-2.5 py-1 rounded-lg text-xs font-medium text-gray-900 dark:text-white bg-gray-200/70 dark:bg-white/10 hover:bg-gray-300/70 dark:hover:bg-white/15 transition-colors"},l)),e("div",{className:"max-h-[min(26rem,70dvh)] overflow-y-auto scrollbar-thin px-2 pb-1"},n&&e("p",{className:"pb-1.5 text-sm text-gray-600 dark:text-gray-400"},n),e(ca,{label:s,empty:n?void 0:i,items:h.map(v=>({...v,onClick:v.onClick&&(()=>{m(!1),v.onClick()})}))}))))},ss=Ag;var Eg={warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400"},Lg=({title:t,items:a,least:r,className:o=""})=>{let n=(a||[]).filter(i=>i&&i[1]!==null&&i[1]!==void 0&&i[1]!==!1&&i[1]!=="");return n.length?e("section",{"aria-label":t,className:`@container min-w-0 ${o}`},t&&e("h3",{className:"mb-1 text-sm font-semibold text-gray-900 dark:text-white"},t),e("dl",{className:`oui-facts grid ${r?"gap-x-6":"grid-cols-1 @md:grid-cols-2 gap-x-8"}`,style:r?{gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, ${r}px), 1fr))`}:void 0},n.map(([i,s,l={}],c)=>e("div",{key:`${c}-${i}`,title:l.title,className:`min-w-0 flex items-baseline justify-between gap-3 py-1.5 border-b border-black/[0.06] dark:border-white/[0.07] ${l.wide?"@md:col-span-2":""}`},e("dt",{className:"shrink-0 text-sm text-gray-600 dark:text-gray-400"},i),e("dd",{className:`min-w-0 text-sm text-right wrap-anywhere tabular-nums ${l.mono?"font-mono":""} ${Eg[l.tone]||"text-gray-900 dark:text-white"}`},s))))):null},Sa=Lg;var Dg=({series:t,max:a,least:r=1,points:o=40,height:n=44,label:i,className:s=""})=>{let l=a||Math.max(r,...t.flatMap(m=>m.values.filter(p=>p!=null))),c=100,d=(m,p)=>c-(m.values.length-1-p)/(o-1)*c,u=m=>38-Math.max(0,Math.min(m,l))/l*35;return e("svg",{role:i?"img":void 0,"aria-label":i,"aria-hidden":i?void 0:"true",viewBox:"0 0 100 40",preserveAspectRatio:"none",className:`block w-full ${s}`,style:{height:`${n}px`}},e("line",{x1:"0",x2:"100",y1:"39",y2:"39","stroke-width":"1","vector-effect":"non-scaling-stroke",className:"stroke-black/10 dark:stroke-white/10"}),t.map(m=>{let p=m.values.map((f,h)=>f==null?null:[d(m,h),u(f)]).filter(f=>f&&f[0]>=-3);if(p.length<2)return null;let g=p.map((f,h)=>`${h?"L":"M"}${f[0].toFixed(2)},${f[1].toFixed(2)}`).join("");return e("g",{key:m.key,className:m.tone||"text-blue-500"},e("path",{d:`${g}L${p[p.length-1][0].toFixed(2)},39L${p[0][0].toFixed(2)},39Z`,fill:"currentColor","fill-opacity":"0.12"}),e("path",{d:g,fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round","stroke-linecap":"round","vector-effect":"non-scaling-stroke"}))}))},to=Dg;var ls={ok:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},_a=({rpm:t,state:a,size:r=72,className:o=""})=>{let n=Number(t),i=t!=null&&t!==""&&Number.isFinite(n),s=i&&n>0,l=s?Math.max(.45,Math.min(4,1440/n)):0;return e("svg",{"aria-hidden":"true","data-turning":s?"yes":"no",viewBox:"0 0 72 72",width:r,height:r,fill:"none",stroke:"currentColor","stroke-width":"2",className:`oui-fan block shrink-0 ${ls[a]||(s?ls.ok:ls.off)} ${o}`},e("rect",{x:"2",y:"2",width:"68",height:"68",rx:"12",fill:"currentColor","fill-opacity":"0.1","stroke-dasharray":i?void 0:"5 4"}),e("circle",{cx:"36",cy:"36",r:"28"}),e("g",{className:s?"animate-spin motion-reduce:animate-none":"",style:{transformOrigin:"36px 36px",animationDuration:s?`${l}s`:void 0}},[0,72,144,216,288].map(c=>e("path",{key:c,transform:`rotate(${c} 36 36)`,d:"M36 31C33 22 37 13 46 12C49 19 46 27 40 32Z",fill:"currentColor","fill-opacity":"0.45","stroke-width":"1.5","stroke-linejoin":"round"}))),e("circle",{cx:"36",cy:"36",r:"5",fill:"currentColor"}),[[10,10],[62,10],[10,62],[62,62]].map(([c,d])=>e("circle",{key:`${c}-${d}`,cx:c,cy:d,r:"1.6",fill:"currentColor",stroke:"none"})))};var Sd={ok:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400"},_d=({children:t})=>e("dd",{className:"oui-figure-pill flex h-[1.125rem] min-w-0 flex-[1_0_0] flex-wrap overflow-hidden"},e("i",{"aria-hidden":"true",className:"h-full w-px"}),e("span",{className:"whitespace-nowrap rounded-md bg-gray-200/70 px-1.5 text-[11px] leading-[1.125rem] tabular-nums text-gray-600 dark:bg-white/[0.08] dark:text-gray-300"},t)),Td=t=>[t.title,typeof t.sub=="string"&&t.sub].filter(Boolean).join(`
`)||void 0,Og=({items:t,label:a,least:r=92,large:o=1/0,tiles:n=!1,className:i=""})=>{let s=(t||[]).filter(l=>l&&l.value!==null&&l.value!==void 0&&l.value!==!1&&l.value!=="");return s.length?n?e("dl",{"aria-label":a,className:`oui-figures grid gap-2 min-w-0 ${i}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${Math.max(r,128)}px), 1fr))`}},s.map(l=>e("div",{key:l.label,title:Td(l),className:"min-w-0 flex flex-col gap-0.5 rounded-xl bg-gray-100/80 px-3 py-2 dark:bg-white/[0.05]"},e("dt",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"},l.icon&&e(S,{icon:l.icon,size:14,className:`shrink-0 ${l.hue||""}`}),e("span",{className:"min-w-0 wrap-break-word"},l.label)),e("div",{className:"mt-auto flex items-center gap-1.5"},e("dd",{className:`min-w-0 truncate text-lg font-bold leading-tight tabular-nums ${Sd[l.tone]||"text-gray-900 dark:text-white"}`},l.value),l.sub&&e(_d,null,l.sub))))):e("dl",{"aria-label":a,className:`oui-figures grid gap-x-3 gap-y-3 min-w-0 ${i}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${r}px), 1fr))`}},s.map((l,c)=>e("div",{key:l.label,title:Td(l),className:"min-w-0 flex flex-col"},e("div",{className:"order-2 flex items-start gap-1.5"},e("dt",{className:"min-w-0 text-xs leading-[1.125rem] text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto"},l.label),l.sub&&e(_d,null,l.sub)),e("dd",{className:`truncate leading-[1.40625rem] tabular-nums ${c<o?"text-lg font-bold":"text-sm font-semibold"} ${Sd[l.tone]||"text-gray-900 dark:text-white"}`},l.value)))):null},Ta=Og;var cs=12,Pg=18,Rg=32,ao=4,Ad=20,Bg=t=>t>=90?"bg-amber-500":"bg-blue-500",Ed=(t,a)=>Math.max(1,Math.floor((t+ao)/(a+ao))),Ig=(t,a,r=cs)=>{let o=Ed(a,r);if(t<=o)return t;for(let n=o;n>=o/2;n-=1)if(t%n===0)return n;return Math.ceil(t/Math.ceil(t/o))},Fg=(t,a,r=cs)=>{let o=(a-Ad*(t.length-1))/t.length,n=t.length>1&&t.every(s=>s<=Ed(o,r)),i=t.map(s=>n?s:Ig(s,a,r));return{beside:n,per:i,wide:i.map(s=>((n?o:a)+ao)/s-ao),rows:n?1:Math.max(...t.map((s,l)=>Math.ceil(s/i[l])))}},zg=({c:t,height:a,wide:r,small:o,figures:n,tone:i,onClick:s,pressed:l})=>{let c=s?"button":"span",d=t.title||`CPU ${t.id}: ${t.off?"off":t.pct==null?"\u2013":`${Math.round(t.pct)}%`}`,u=e(c,{type:s?"button":void 0,onClick:s?()=>s(t):void 0,"aria-pressed":s&&l?!!l(t):void 0,title:d,"data-core":t.id,style:{height:`${a}px`},className:`relative block w-full min-w-0 ${r<18?"rounded-[4px]":"rounded-md"} overflow-hidden ${t.off?"border border-dashed border-gray-400/70 dark:border-white/25":"bg-gray-200/80 dark:bg-white/[0.08]"}`},!t.off&&t.pct!=null&&e("span",{className:`absolute inset-x-0 bottom-0 transition-[height] duration-500 ${i(t.pct)}`,style:{height:`${Math.max(3,Math.min(100,t.pct))}%`}}),e("span",{className:"sr-only"},d));return!n&&t.name==null?u:e("div",{className:"min-w-0"},t.name!=null&&e("span",{"aria-hidden":"true",className:"block mb-0.5 text-center text-[10px] leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400"},t.name),u,n&&e("span",{"aria-hidden":"true",className:`oui-core-figure block mt-0.5 text-center leading-tight whitespace-nowrap tabular-nums text-gray-700 dark:text-gray-300 ${o?"text-[10px]":"text-xs"}`},t.off?"off":o&&t.short||t.value||"\u2013"),t.sub!=null&&e("span",{"aria-hidden":"true",className:`oui-core-figure block text-center leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400 ${o?"text-[10px]":"text-xs"}`},o&&t.subShort||t.sub))},jg=({cores:t,height:a=56,label:r,tone:o=Bg,onClick:n,pressed:i,className:s=""})=>{let l=B(null),[c,d]=y(0);Ne(()=>{let v=l.current,E=()=>d(v.clientWidth);E();let L=new ResizeObserver(E);return L.observe(v),()=>L.disconnect()},[]);let u=[...new Set(t.map(v=>v.kind||""))].map(v=>[v,t.filter(E=>(E.kind||"")===v)]),m=t.some(v=>v.value!=null),{beside:p,per:g,wide:f,rows:h}=Fg(u.map(([,v])=>v.length),c||320,m?Pg:cs),b=Math.min(...f)<Rg,M=h>2?Math.max(20,Math.round(a*2/h)):a;return e("div",{ref:l,role:"group","aria-label":r,"data-beside":p,className:`oui-cores grid min-w-0 ${s}`,style:{gap:p?`${Ad}px`:"12px",gridTemplateColumns:`repeat(${p?u.length:1}, minmax(0, 1fr))`}},u.map(([v,E],L)=>e("div",{key:v,"data-kind":v,className:"min-w-0"},v&&e("div",{className:"mb-1 text-xs text-gray-500 dark:text-gray-400"},v),e("div",{className:"grid",style:{gap:`${ao}px`,gridTemplateColumns:`repeat(${g[L]}, minmax(0, 1fr))`}},E.map(A=>e(zg,{key:A.id,c:A,height:M,wide:f[L],small:b,figures:m,tone:o,onClick:n,pressed:i}))))))},ro=jg;var Wg={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"],off:["bg-gray-400 dark:bg-gray-500",null]},Ug={warning:"text-amber-700 dark:text-amber-400",accent:"text-blue-600 dark:text-blue-400"},Hg=({image:t,icon:a="package",hue:r,label:o,state:n,note:i,noteTone:s,says:l,title:c,dashed:d,small:u,onClick:m,onContextMenu:p,className:g=""})=>{let f=m?"button":"div",h=Wg[n],b=n==="off";return e(f,{type:m?"button":void 0,onClick:m,onContextMenu:p,title:c||l,"data-state":n,className:`min-w-0 flex flex-col items-center rounded-2xl px-1 text-center ${u?"gap-1 py-1":"gap-1.5 py-2"} ${m?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""} ${g}`},e("span",{className:`relative ${u?"w-10 h-10":"w-14 h-14"}`},e("span",{className:`w-full h-full ${u?"rounded-xl":"rounded-2xl"} grid place-items-center overflow-hidden ${b?"opacity-50 grayscale":""} ${d?"border-2 border-dashed border-gray-300 dark:border-white/20 text-gray-500 dark:text-gray-400":t?"":"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"}`,style:r&&!t&&!d?{color:r,background:`${r}26`}:void 0},t?e("img",{src:t,alt:"",className:"w-full h-full object-contain"}):e(S,{icon:a,size:u?20:26})),h&&e("span",{"aria-hidden":"true",className:`absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${h[0]}`},h[1]&&e(S,{icon:h[1],size:11}))),e("span",{className:`w-full text-xs font-medium leading-tight line-clamp-4 wrap-break-word ${b?"text-gray-500 dark:text-gray-400":"text-gray-900 dark:text-white"}`},o),i&&e("span",{className:`${u?"-mt-0.5":"-mt-1"} text-[11px] leading-tight ${Ug[s]||"text-gray-500 dark:text-gray-400"}`},i),l&&e("span",{className:"sr-only"},l))},oo=({children:t,label:a,className:r=""})=>e("div",{role:"group","aria-label":a,className:`grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] @md:grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2 ${r}`},t),no=Hg;var Ld={ok:"text-cyan-500",warning:"text-amber-500",error:"text-red-500"},Aa=({celsius:t,state:a="ok",from:r=15,to:o=100,size:n=48,className:i=""})=>{let s=Number(t),l=t!=null&&t!==""&&Number.isFinite(s),d=36-(l?Math.max(.04,Math.min(1,(s-r)/(o-r))):0)*28;return e("svg",{"aria-hidden":"true","data-state":l?a:"unknown",viewBox:"0 0 24 56",width:n*24/56,height:n,fill:"none",stroke:"currentColor","stroke-width":"2",className:`oui-thermo block shrink-0 ${l?Ld[a]||Ld.ok:"text-gray-400 dark:text-gray-500"} ${i}`},e("path",{d:"M7 34V8a5 5 0 0 1 10 0v26a9 9 0 1 1-10 0Z",fill:"currentColor","fill-opacity":"0.12","stroke-linejoin":"round","stroke-dasharray":l?void 0:"4 3"}),l&&e("circle",{cx:"12",cy:"42",r:"5",fill:"currentColor",stroke:"none"}),l&&e("path",{d:`M12 40V${d.toFixed(1)}`,"stroke-width":"4","stroke-linecap":"round",className:"transition-[d] duration-500"}),[12,19,26].map(u=>e("path",{key:u,d:`M19.5 ${u}h3`,"stroke-width":"1.5","stroke-linecap":"round",className:"text-gray-400 dark:text-gray-500",stroke:"currentColor"})))};var Dd={ok:"text-green-600",warning:"text-amber-500",error:"text-red-500",busy:"text-blue-500",off:"text-gray-400 dark:text-gray-500",unknown:"text-gray-400 dark:text-gray-500"},qg={ok:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},ds={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"]},Gg=({p:t,size:a})=>e("span",{"data-glyph":!0,className:`relative shrink-0 grid place-items-center rounded-2xl ${t.state==="off"?"opacity-55":""} ${t.self&&!t.image?"bg-blue-500 text-onaccent":t.hue||t.image?"":"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"}`,style:{width:`${a}px`,height:`${a}px`,...t.hue&&!t.self&&!t.image?{color:t.hue,background:`${t.hue}26`}:{}}},t.image?e("img",{src:t.image,alt:"",className:"w-full h-full object-contain"}):e(S,{icon:t.icon,size:Math.round(a*.46)}),ds[t.mark||t.state]&&e("span",{"aria-hidden":"true",className:`absolute -bottom-1 -right-1 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${ds[t.mark||t.state][0]}`},e(S,{icon:ds[t.mark||t.state][1],size:11}))),Vg=t=>typeof t!="string"?t:t.split(/\s+/).filter(Boolean).flatMap((a,r)=>[r?" ":null,...a.match(/[^-./_]*[-./_]+|[^-./_]+/g).map((o,n)=>e("span",{key:`${r}.${n}`,"data-part":!0,className:"inline-block max-w-full truncate align-bottom"},o))]),Kg=({p:t,first:a,last:r,alone:o,mid:n})=>{let i=t.onClick?"button":"div",s=!r&&o;return e("div",{"data-point":t.id,"data-state":t.state,className:`min-w-0 flex items-center ${r&&t.below?"flex-wrap gap-x-3 gap-y-1 py-2 @md:flex-nowrap @md:py-0":"gap-3"} ${r?"":`justify-center ${!o||a&&n?"@md:justify-start":""}`}`},e(i,{type:t.onClick?"button":void 0,onClick:t.onClick,title:t.title,className:`min-w-0 max-w-full items-center rounded-xl ${s?"grid grid-rows-[1fr_auto_1fr] justify-items-center":"flex"} ${r?`gap-2.5 text-left ${t.below?"basis-full @md:basis-0 @md:flex-1":"flex-1"}`:s?"text-center":"flex-col text-center @md:flex-row @md:text-left @md:gap-2.5"} ${t.onClick?"transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]":""}`},s&&e("span",{"aria-hidden":"true"}),e(Gg,{p:t,size:t.size||(s?52:42)}),e("span",{"data-words":!0,className:`min-w-0 max-w-full ${r?"":s?"mt-1.5 self-start":"mt-1 @md:mt-0"}`},e("span",{"data-name":typeof t.label=="string"?t.label:void 0,className:`block font-semibold leading-tight text-gray-900 dark:text-white ${r?"text-sm line-clamp-2":s?"text-xs":"text-xs @md:text-sm"}`},Vg(t.label)),t.detail&&e("span",{className:`block mt-0.5 leading-tight wrap-anywhere tabular-nums ${r?"text-xs":"text-[11px] @md:text-xs"} ${qg[t.detailTone]||"text-gray-500 dark:text-gray-400"}`},t.detail))),t.below?e("div",{className:"pl-[52px] @md:pl-0 @md:shrink-0"},t.extra):t.extra)},Yg=(t,a,r)=>{let[o,n]=y([]);return Ne(()=>{let i=t.current;if(!i)return;let s=()=>{i.querySelectorAll("[data-name]").forEach(m=>{[...m.querySelectorAll("[data-part]")].some(p=>p.scrollWidth>p.clientWidth)?m.title=m.dataset.name:m.removeAttribute("title")});let c=i.getBoundingClientRect(),d=m=>[...i.querySelectorAll("[data-point]")].find(p=>p.dataset.point===m),u=a.map(m=>{let p=d(m.from),g=d(m.to);if(!p||!g)return null;let f=p.querySelector("[data-glyph]").getBoundingClientRect(),h=p.querySelector("[data-words]").getBoundingClientRect(),b=g.querySelector("[data-glyph]").getBoundingClientRect(),M=(h.left>=f.right-1&&h.width?h.right+6:f.right)-c.left,v=f.top+f.height/2-c.top,E=b.left-c.left,L=b.top+b.height/2-c.top,A=(M+E)/2;return{id:`${m.from}>${m.to}`,state:m.state||"ok",d:`M${M.toFixed(1)} ${v.toFixed(1)}C${A.toFixed(1)} ${v.toFixed(1)} ${A.toFixed(1)} ${L.toFixed(1)} ${E.toFixed(1)} ${L.toFixed(1)}`}}).filter(Boolean);n(m=>JSON.stringify(m)===JSON.stringify(u)?m:u)};s();let l=new ResizeObserver(s);return l.observe(i),i.querySelectorAll("[data-point]").forEach(c=>l.observe(c)),()=>l.disconnect()},[r]),o},Jg={2:"@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]",3:"@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[minmax(0,1fr)_clamp(1rem,22cqi_-_4.5rem,8rem)_auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]",4:"@md:grid @md:grid-cols-[auto_minmax(1rem,1fr)_auto_minmax(1.5rem,1fr)_minmax(0,max-content)_minmax(1.5rem,1fr)_auto]"},Xg=({columns:t,links:a=[],label:r,row:o=62,wide:n=!1,className:i=""})=>{let s=(t||[]).filter(m=>m&&m.length),l=[],c=s.length>1&&!s[s.length-1].some(m=>m.extra)?Jg[s.length]:void 0,d=B(null),u=Yg(d,a,JSON.stringify([s.map(m=>m.map(p=>[p.id,p.label,p.detail,p.size,!!p.extra])),a.map(m=>[m.from,m.to,m.state])]));return s.forEach((m,p)=>{let g=p===s.length-1;p&&l.push(e("div",{key:`w${p}`,"aria-hidden":"true",className:"flex-1 min-w-4 max-w-5 @md:max-w-48"})),l.push(e("div",{key:`c${p}`,className:`grid min-w-0 ${g?n?"flex-[7_1_0]":"flex-[3_1_0]":m.length===1?`w-16 shrink-0 ${c&&!p?"@md:w-auto":"@md:w-24"}`:"w-[5.5rem] @md:w-auto @md:max-w-52 shrink-0"}`,style:{gridAutoRows:`minmax(${o}px, 1fr)`,alignItems:"center"}},m.map(f=>e(Kg,{key:f.id,p:f,first:!p,last:g,alone:m.length===1,mid:!!c}))))}),e("div",{role:"group","aria-label":r,ref:d,className:`relative flex items-stretch gap-1 @md:gap-1.5 w-full min-w-0 ${c||""} ${i}`},e("svg",{"aria-hidden":"true",fill:"none",className:"absolute inset-0 w-full h-full overflow-visible pointer-events-none"},u.map(m=>e("path",{key:m.id,"data-link":m.id,d:m.d,stroke:"currentColor","stroke-width":"2","stroke-dasharray":m.state==="off"?"5 5":void 0,className:Dd[m.state]||Dd.unknown}))),l)},io=Xg;var Zg="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",Qg=({shown:t,onClick:a,what:r,showLabel:o,hideLabel:n})=>e("button",{type:"button","aria-pressed":t,onClick:i=>{i.stopPropagation(),a()},"aria-label":`${t?n:o}${r?`: ${r}`:""}`,title:t?n:o,className:`shrink-0 grid place-items-center w-7 h-7 -my-1 rounded-lg transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 ${t?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`},e(S,{icon:"eye",size:15})),ef=({value:t,what:a,showLabel:r="Show",hideLabel:o="Hide",className:n=""})=>{let[i,s]=y(!1);return t==null||t===""?null:e("span",{"data-secret":i?"shown":"hidden",className:`inline-flex items-center gap-1 max-w-full ${n}`},e("span",{className:"min-w-0 wrap-anywhere"},i?t:Zg),e(Qg,{shown:i,onClick:()=>s(!i),what:a,showLabel:r,hideLabel:o}))};var rr=ef;var da=["#3b82f6","#22b8cf","#a78bfa","#f59e0b","#ec4899","#34d399","#fb923c","#94a3b8"],Od=t=>da[(t%da.length+da.length)%da.length],tf=({items:t,total:a,rest:r,height:o=26,legend:n=!0,label:i,className:s=""})=>{let l=(t||[]).filter(Boolean).map((u,m)=>({...u,hue:u.hue||Od(m),value:Math.max(0,Number(u.value)||0)})),c=l.reduce((u,m)=>u+m.value,0),d=Math.max(Number(a)||0,c)||1;return e("div",{className:`min-w-0 ${s}`},e("div",{role:"img","aria-label":i||l.map(u=>`${u.label} ${u.text||u.value}`).join(", "),className:"flex gap-0.5 rounded-xl overflow-hidden bg-gray-200 dark:bg-white/10",style:{height:`${o}px`}},l.filter(u=>u.value>0).map(u=>e("span",{key:u.id||u.label,"data-share":u.id||u.label,title:u.title||`${u.label}: ${u.text||u.value}`,className:"h-full transition-[width] duration-500",style:{width:`${u.value/d*100}%`,minWidth:"3px",background:u.hue}}))),n&&e("ul",{className:"mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-600 dark:text-gray-400"},[...l,r&&{...r,id:"-rest",hue:null}].filter(Boolean).map(u=>e("li",{key:u.id||u.label,title:u.title,className:"inline-flex items-center gap-1.5 min-w-0"},e("span",{"aria-hidden":"true",className:`w-2.5 h-2.5 rounded-[3px] shrink-0 ${u.hue?"":"bg-gray-300 dark:bg-white/20"}`,style:u.hue?{background:u.hue}:void 0}),e("span",{className:"min-w-0 wrap-anywhere"},u.label," ",e("b",{className:"font-semibold tabular-nums text-gray-900 dark:text-white"},u.text))))))},so=tf;var af=({x:t})=>e("div",{className:"min-w-0",title:t.title,"data-figure":t.id},e("dd",{className:`tabular-nums break-words text-gray-900 dark:text-white ${t.large?"text-lg leading-6 font-bold":"text-sm font-semibold"}`},t.text),e("dt",{className:"mt-0.5 flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400"},t.tone&&e("span",{"aria-hidden":"true",className:`mt-[3px] w-2.5 h-2.5 rounded-sm shrink-0 ${t.tone}`}),e("span",{className:"min-w-0 break-words"},t.label))),Pd=({items:t,least:a,className:r})=>t.length?e("dl",{className:`grid gap-3 ${r}`,style:{gridTemplateColumns:`repeat(auto-fit, minmax(${t.length===4?`max(${a}px, 34%)`:`${a}px`}, 1fr))`}},t.map(o=>e(af,{key:o.id,x:o}))):null,rf=({items:t,total:a,rest:r,label:o,className:n=""})=>{let i=(t||[]).filter(Boolean),s=i.filter(c=>c.value>0&&c.id!==r),l=c=>a>0?Math.max(0,Math.min(100,c/a*100)):0;return e("div",{className:`oui-usage flex-1 min-w-0 flex flex-col justify-evenly gap-4 ${n}`},e("div",{role:"img","aria-label":`${o?`${o}: `:""}${i.map(c=>`${c.label} ${c.text}`).join(", ")}`,className:"w-full h-5 shrink-0 flex rounded-full overflow-hidden bg-gray-200/80 dark:bg-white/[0.08]"},s.map(c=>e("span",{key:c.id,"data-part":c.id,title:`${c.label}: ${c.text}`,className:`h-full shrink-0 transition-[width] duration-500 ${c.tone}`,style:{width:`${l(c.value)}%`}}))),e(Pd,{items:i.filter(c=>c.large),least:120,className:"shrink-0"}),e(Pd,{items:i.filter(c=>!c.large),least:84,className:"shrink-0"}))},lo=rf;var of="#8e8e93",nf=()=>e("g",{transform:"translate(95 52) scale(.64) translate(-95 -51.5)",fill:"currentColor",stroke:"none"},e("path",{"fill-rule":"evenodd",d:"M95 17c-9.5 0-15 6.8-15 15.5 0 6-1.2 9.8-5.2 15.5C69.5 55.5 66 62 66 69.5c0 7.5 5 14 29 14s29-6.5 29-14c0-7.5-3.5-14-8.8-21.5-4-5.7-5.2-9.5-5.2-15.5C110 23.8 104.5 17 95 17zM95 47c-5.5 0-8.5 2.8-10.5 7.5-2 4.8-4.5 9-4.5 14.5 0 6 5.5 9.5 15 9.5s15-3.5 15-9.5c0-5.5-2.5-9.7-4.5-14.5C103.5 49.8 100.5 47 95 47zM89.5 27.5a3.2 4 0 1 0 0 8a3.2 4 0 1 0 0-8zM100.5 27.5a3.2 4 0 1 0 0 8a3.2 4 0 1 0 0-8z"}),e("ellipse",{cx:"78",cy:"81.5",rx:"12",ry:"5.5",transform:"rotate(-8 78 81.5)"}),e("ellipse",{cx:"112",cy:"81.5",rx:"12",ry:"5.5",transform:"rotate(8 112 81.5)"})),Ea=({state:t="off",os:a,hue:r="#3b82f6",width:o=190,className:n=""})=>{let i=t!=="off",s=t==="error"?"#ef4444":t==="pause"?"#f59e0b":i?r:of;return e("svg",{viewBox:"0 0 190 122",width:o,"data-machine":t,className:`block max-w-full h-auto ${n}`,style:{color:s},fill:"none",stroke:"currentColor","stroke-width":"3","stroke-linejoin":"round","stroke-linecap":"round","aria-hidden":"true"},e("rect",{x:"8",y:"4",width:"174",height:"96",rx:"9",fill:"currentColor","fill-opacity":i?.12:.04,"stroke-dasharray":i?void 0:"7 6"}),e("path",{d:"M70 118h50M95 100v18"}),t==="off"&&e("path",{d:"M95 36v14M84 42a16 16 0 1 0 22 0","stroke-width":"4"}),t==="pause"&&e("path",{d:"M87 38v28M103 38v28","stroke-width":"7"}),t==="error"&&e("path",{d:"M95 32v24M95 69v.5","stroke-width":"7"}),t==="busy"&&e("circle",{cx:"95",cy:"52",r:"15","stroke-width":"4","stroke-dasharray":"62 32"},e("animateTransform",{attributeName:"transform",type:"rotate",from:"0 95 52",to:"360 95 52",dur:"1.4s",repeatCount:"indefinite"})),t==="run"&&(a==="windows"?e("g",{fill:"currentColor",stroke:"none"},[[77,34],[97,34],[77,54],[97,54]].map(([l,c])=>e("rect",{key:`${l}${c}`,x:l,y:c,width:"17",height:"17",rx:"2"}))):a==="linux"?e(nf,null):a&&typeof a=="object"?e("g",{transform:"translate(71 28) scale(2)","stroke-width":"1.9"},a):e("path",{d:"M66 40h58M66 53h40M66 66h50","stroke-width":"4",opacity:".55"})))},co=({fans:t=2,width:a=270,dim:r,className:o=""})=>e("svg",{viewBox:"0 0 270 140",width:a,className:`block max-w-full h-auto ${r?"opacity-50":""} ${o}`,fill:"none","stroke-width":"3.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},e("g",{className:"text-gray-500 dark:text-gray-300",stroke:"currentColor"},e("path",{d:"M14 6v128M14 14H6M14 22h14"}),e("rect",{x:"28",y:"16",width:"232",height:"92",rx:"9"}),e("path",{d:"M58 108v14h92v-14M160 108v14h24v-14M70 122v-8M82 122v-8M94 122v-8M106 122v-8M118 122v-8M130 122v-8"})),e("g",{className:"text-blue-500",stroke:"currentColor"},Array.from({length:t},(n,i)=>{let s=t===1?144:91+i*106;return e("g",{key:i},e("circle",{cx:s,cy:"62",r:"34",fill:"currentColor","fill-opacity":".1"}),e("circle",{cx:s,cy:"62",r:"7",fill:"currentColor"}),[0,60,120,180,240,300].map(l=>e("path",{key:l,d:`M${s} 52c5-8 12-11 19-9`,transform:`rotate(${l} ${s} 62)`})))}))),uo=({width:t=176,dim:a,className:r=""})=>e("svg",{viewBox:"0 0 160 140",width:t,className:`block max-w-full h-auto ${a?"opacity-50":""} ${r}`,fill:"none","stroke-width":"3.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},e("g",{className:"text-gray-500 dark:text-gray-300",stroke:"currentColor"},e("rect",{x:"26",y:"16",width:"108",height:"108",rx:"12"})),e("g",{className:"text-blue-500",stroke:"currentColor"},e("rect",{x:"50",y:"40",width:"60",height:"60",rx:"6",fill:"currentColor","fill-opacity":".12"}),e("path",{d:"M72 58l20 12-20 12z",fill:"currentColor"}),[52,70,88].map(o=>e("path",{key:o,d:`M38 ${o}h12M110 ${o}h12M${o+10} 28v12M${o+10} 100v12`}))));var sf=2e3,Rd={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},po=[],lf=()=>{let t=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=t}};var pn=0,mn=null,cf=()=>(pn||(mn=lf()),pn+=1,()=>{pn-=1,!pn&&mn&&(mn(),mn=null)}),df='canvas, .xterm, [contenteditable="true"], [data-own-escape]',uf=({isOpen:t,onClose:a,title:r,children:o,message:n,size:i="md",footer:s,showFooter:l=!0,saves:c=!1,onConfirm:d,confirmLabel:u="Confirm",confirmVariant:m="primary",confirmIcon:p="check",confirmDisabled:g=!1,headerExtra:f,headerBelow:h=!1,hideClose:b=!1,scrollBody:M=!0,still:v=!1,type:E,iconSize:L,cancelLabel:A="Cancel",closeLabel:U="Close",successLabel:$="Success"})=>{let K=E==="success",C=B(!1),[j,R]=y(!1),F=B(a);F.current=a,G(()=>{if(!t)return;let te={};po.push(te);let be=cf(),X=Z=>{if(Z.key!=="Escape"||Z.defaultPrevented||po[po.length-1]!==te||C.current)return;let _e=Z.composedPath&&Z.composedPath()[0]||Z.target;_e&&_e.closest&&_e.closest(df)||[...document.querySelectorAll('[role="menu"]')].some(Te=>Te.getClientRects().length>0)||(Z.preventDefault(),F.current&&F.current())};return window.addEventListener("keydown",X),()=>{window.removeEventListener("keydown",X),po.splice(po.indexOf(te),1),be(),C.current=!1,R(!1)}},[t]),G(()=>{if(!t||!K||!a)return;let te=setTimeout(a,sf);return()=>clearTimeout(te)},[t,K,a]);let ee=te=>{if(C.current||g||!d)return;let be;C.current=!0;try{be=d(te)}catch(X){throw C.current=!1,X}if(be&&typeof be.then=="function"){R(!0);let X=()=>{C.current=!1,R(!1)};Promise.resolve(be).finally(X)}else C.current=!1};if(!t)return null;let W=s===!1||!l?null:s||(d?e(k,null,(!c||b)&&e(z,{onClick:a,variant:"secondary",icon:"close",iconSize:L},A),e(z,{onClick:ee,variant:m,icon:p,iconSize:L,disabled:j||g},u)):b&&e(z,{onClick:a,variant:"secondary",icon:"close",iconSize:L},U)),V=K?e("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:te=>te.stopPropagation()},e("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},e(S,{icon:"check",size:24})),e("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},r||$),(n||o)&&e("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},n||o)):e("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${Rd[i]||Rd.md} max-sm:max-w-none w-full ${h?"sm:max-h-[calc(100dvh-1.5rem)]":""}`,onClick:te=>te.stopPropagation()},e("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},e("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${f?h?"min-w-0 max-sm:flex-1 sm:shrink-0 sm:whitespace-nowrap":"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},r),f&&e("div",{className:`flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0 ${h?"max-sm:order-last max-sm:w-full":""}`},f),!b&&e("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":U},e(S,{icon:"close",size:20}))),e("div",{className:M?`${h?"min-h-0 ":""}px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible`:"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},o||n&&e("p",{className:"text-sm text-gray-700 dark:text-gray-300"},n)),W&&e("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},W));return e(an.Provider,{value:!1},e("div",{className:`fixed inset-0 m-0! z-50 overflow-y-auto scrollbar-thin ${v?"":"animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none"}`,role:"dialog","aria-modal":"true","aria-label":typeof r=="string"?r:void 0,"data-modal":!0},e("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),e("div",{className:`flex min-h-full items-center justify-center box-border ${K?"p-3":"p-0 sm:p-3"}`},V)))},Fe=uf;var gn=({children:t,className:a="",...r})=>e("div",{className:`@container space-y-4 ${a}`,...r},t),or=({children:t,className:a=""})=>e("div",{className:`grid gap-4 @2xl:grid-cols-2 ${a}`},t),ps=({title:t="All details",onClose:a,children:r,size:o="lg",closeLabel:n})=>e(Fe,{isOpen:!0,onClose:a,title:t,size:o,closeLabel:n},e("div",{className:"@container space-y-5"},r)),mo=({icon:t,label:a,title:r,spin:o,more:n,className:i="",...s})=>e(z,{variant:"secondary",title:r||a,"aria-label":a,className:`h-7 px-2! ${i}`,...s},e(S,{icon:o?"spinner":t,size:16,className:o?"animate-spin":void 0}),n&&e("span",{className:"text-xs tabular-nums"},n)),ms=({onClick:t,label:a="All details",title:r})=>e(mo,{icon:"info",label:a,title:r,onClick:t}),gs=({rows:t=2,label:a="Loading"})=>e("div",{role:"status","aria-label":a,className:"space-y-4"},e("div",{className:"panel rounded-2xl h-[88px] animate-pulse"}),Array.from({length:t},(r,o)=>e("div",{key:o,className:"panel rounded-2xl h-52 animate-pulse"}))),fs=({title:t,error:a,retry:r,busy:o,retryLabel:n="Retry"})=>e(la,{state:"unknown",title:t,note:a,actions:r&&e(z,{variant:"secondary",keepLabel:!0,icon:"refresh",spin:o,onClick:r,disabled:o},n)}),fn="rounded-xl bg-gray-100/70 dark:bg-white/[0.04]",nr=(t,a="text-blue-500")=>t>=95?"text-red-500":t>=85?"text-amber-500":a;var Bd={on:"bg-green-600/15 text-green-600 dark:text-green-400",warning:"bg-amber-500/15 text-amber-600 dark:text-amber-400",error:"bg-red-500/15 text-red-600 dark:text-red-400",off:"bg-gray-500/10 text-gray-500 dark:text-gray-400",self:"bg-blue-500 text-onaccent",plain:"bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200"},us={ok:["bg-green-600","check"],warning:["bg-amber-500","warning"],error:["bg-red-500","close"]},Nt=({icon:t,tone:a="plain",hue:r,mark:o,spin:n,size:i=40,dim:s,className:l=""})=>e("span",{className:`relative grid place-items-center shrink-0 rounded-xl ${r?"":Bd[a]||Bd.plain} ${s?"opacity-55":""} ${l}`,style:{width:`${i}px`,height:`${i}px`,...r?{color:r,background:`${r}26`}:{}}},e(S,{icon:n?"spinner":t,size:Math.round(i/2),className:n?"animate-spin":void 0}),us[o]&&e("span",{"aria-hidden":"true",className:`absolute -bottom-1 -right-1 w-[17px] h-[17px] rounded-full grid place-items-center text-white ${us[o][0]}`},e(S,{icon:us[o][1],size:10}))),go=({icon:t,label:a,note:r,title:o,checked:n,disabled:i,warning:s,onChange:l,actions:c,busy:d,clamp:u,children:m,className:p=""})=>e("div",{className:`${fn} p-3 min-w-0 ${p}`,title:o},e("div",{className:"flex items-center gap-3"},e(Nt,{icon:t,spin:d,tone:s?"warning":n?"on":"off"}),e("div",{className:"min-w-0 flex-1"},e("div",{className:"text-sm font-semibold leading-tight text-gray-900 dark:text-white"},a),r&&e("div",{className:`mt-0.5 text-xs ${u?"line-clamp-2":""} ${s?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},r)),c,e(At,{checked:n,disabled:i||d,onChange:l,label:typeof a=="string"?a:void 0})),m&&e("div",{className:"mt-3"},m)),jt=({icon:t,hue:a,tone:r,mark:o,spin:n,dim:i,label:s,note:l,noteTone:c,title:d,onClick:u,onContextMenu:m,actions:p,children:g,className:f=""})=>{let h=u?"button":"div";return e("div",{className:`${fn} min-w-0 px-3 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 ${f}`,title:d,onContextMenu:m},e(h,{type:u?"button":void 0,onClick:u,className:"min-w-0 flex-[1_1_12rem] flex items-center gap-3 text-left"},e(Nt,{icon:t,hue:a,tone:r,mark:o,spin:n,dim:i}),e("span",{className:"min-w-0"},e("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},s),l&&e("span",{className:`mt-0.5 block text-xs wrap-anywhere ${c==="error"?"text-red-600 dark:text-red-400":c==="warning"?"text-amber-700 dark:text-amber-400":c==="ok"?"text-green-700 dark:text-green-400":"text-gray-600 dark:text-gray-400"}`},l))),g,p&&e("div",{className:"ml-auto flex items-center justify-end gap-1.5"},p))},fo=({items:t,label:a,className:r=""})=>e("ul",{"aria-label":a,className:`grid gap-2 min-w-0 ${r}`},(t||[]).filter(Boolean).map(o=>e("li",{key:o.id||o.label,title:o.title,"data-can":o.ok===null?"unknown":o.ok?"yes":"no",className:`${fn} min-w-0 flex items-center gap-3 px-3 py-2.5`},e("span",{"aria-hidden":"true",className:`w-8 h-8 rounded-full grid place-items-center shrink-0 ${o.ok?"bg-green-600/15 text-green-600 dark:text-green-400":o.bad?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-gray-200 dark:bg-white/[0.07] text-gray-500 dark:text-gray-400"}`},e(S,{icon:o.ok?"check":o.ok===null?"help":o.bad?"warning":"minus",size:16})),e("span",{className:"min-w-0 flex-1"},e("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white"},o.label),o.note&&e("span",{className:"mt-0.5 block text-xs text-gray-600 dark:text-gray-400"},o.note)),o.word&&e("span",{className:`max-w-[45%] text-right text-sm ${o.ok?"text-green-700 dark:text-green-400":o.bad?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},o.word))));var Id={ok:"text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40",warning:"text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40",error:"text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40",off:"text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5",unknown:"text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10"},ir={ok:"bg-green-600",warning:"bg-amber-500",error:"bg-red-500",off:"bg-gray-300 dark:bg-white/15",unknown:"bg-gray-300 dark:bg-white/20"},bs={ok:"check",warning:"warning",error:"close"},pf=({points:t,label:a,size:r,className:o})=>e("ol",{"aria-label":a,className:`flex items-start justify-center w-full min-w-0 ${o}`},t.map((n,i)=>{let s=n.onClick?"button":"span",l=n.state==="error"||n.state==="warning";return e(k,{key:n.id},i>0&&e("li",{"aria-hidden":"true","data-line":n.line||n.state,className:"flex-1 min-w-4 max-w-36 text-center",style:{paddingTop:`${r/2-9}px`}},e("span",{className:"h-[18px] flex items-center"},e("span",{className:`h-0.5 w-full rounded-full ${ir[n.line||n.state]||ir.unknown}`})),n.note&&e("span",{className:"block text-[11px] -mx-5 text-gray-500 dark:text-gray-400 whitespace-nowrap"},n.note)),e("li",{"data-point":n.id,"data-state":n.state,className:"w-[78px] @sm:w-[92px]",style:{minWidth:`${r+12}px`}},e(s,{type:n.onClick?"button":void 0,onClick:n.onClick,title:n.says,className:"group/pt w-full flex flex-col items-center text-center rounded-xl"},e("span",{style:{width:`${r}px`,height:`${r}px`},className:`relative rounded-2xl grid place-items-center transition-colors ${n.self?"bg-blue-500 text-onaccent":`bg-gray-100 dark:bg-white/[0.07] ${n.state==="off"||n.state==="unknown"?"text-gray-400 dark:text-gray-500":"text-gray-700 dark:text-gray-200"}`} ${n.onClick&&!n.self?"group-hover/pt:bg-gray-200 dark:group-hover/pt:bg-white/[0.12]":""}`},e(S,{icon:n.icon,size:Math.round(r*.46)}),l&&e("span",{className:`absolute -top-1.5 -right-1.5 grid place-items-center w-[18px] h-[18px] rounded-full text-white ${ir[n.state]}`},e(S,{icon:bs[n.state],size:11}))),e("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white max-w-full line-clamp-2 break-words"},n.label),n.detail&&e("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere tabular-nums"},n.detail),n.says&&e("span",{className:"sr-only"},n.says))))})),mf=({points:t,label:a,large:r,size:o=48,className:n=""})=>r?e(pf,{points:t,label:a,size:o,className:n}):e("ol",{"aria-label":a,className:`flex items-start w-full min-w-0 ${n}`},t.map((i,s)=>e(k,{key:i.id},s>0&&e("li",{"aria-hidden":"true",className:"flex-1 min-w-3 mt-[13px] flex items-center"},e("span",{className:`h-0.5 w-full rounded-full ${ir[i.line||i.state]||ir.unknown}`})),e("li",{"data-point":i.id,"data-state":i.state,title:i.says,className:"flex flex-col items-center text-center min-w-0 max-w-[40%] px-1"},e("span",{className:`relative grid place-items-center w-7 h-7 rounded-full ${Id[i.state]||Id.unknown}`},e(S,{icon:i.icon,size:15}),bs[i.state]&&e("span",{className:`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${ir[i.state]}`},e(S,{icon:bs[i.state],size:9}))),e("span",{className:"mt-1 text-xs font-medium leading-tight text-gray-900 dark:text-gray-100 max-w-full wrap-break-word hyphens-auto"},i.label),i.detail&&e("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere"},i.detail),i.says&&e("span",{className:"sr-only"},i.says))))),ua=mf;var Fd={ok:"text-blue-500",busy:"text-blue-500",unknown:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},gf={warning:["bg-amber-500 text-white","warning"],error:["bg-red-500 text-white","warning"],busy:["bg-blue-600 text-onaccent","refresh"]},Ct=({kind:t="hdd",state:a="unknown",free:r=!1,width:o=54,className:n=""})=>{let i=!r||a==="warning"||a==="error"?gf[a]:null;return e("span",{"data-drive":t,"data-state":a,"aria-hidden":"true",className:`relative inline-block shrink-0 ${n}`},e("svg",{width:o,height:o*80/54,viewBox:"0 0 54 80",fill:"none",stroke:"currentColor","stroke-width":"2",className:`block ${r&&!i?"text-gray-400 dark:text-gray-500":Fd[a]||Fd.unknown}`},e("rect",{x:"1.5",y:"1.5",width:"51",height:"77",rx:"6",fill:"currentColor","fill-opacity":r?0:.13,"stroke-dasharray":r?"5 4":void 0}),t==="hdd"?e("g",null,e("circle",{cx:"27",cy:"29",r:"18"}),e("circle",{cx:"27",cy:"29",r:"4.5",fill:"currentColor"}),e("path",{d:"M41 62L30 34","stroke-width":"3","stroke-linecap":"round"}),e("circle",{cx:"42",cy:"65",r:"4"})):e("g",null,e("rect",{x:"13",y:"13",width:"28",height:"18",rx:"2.5"}),e("rect",{x:"13",y:"38",width:"28",height:"18",rx:"2.5"}),e("path",{d:"M15 68h24","stroke-width":"3","stroke-dasharray":"3 3"}))),i&&e("span",{className:`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full grid place-items-center ${i[0]}`},e(S,{icon:i[1],size:12})))},ff={bad:"text-red-600 dark:text-red-400 font-medium",warn:"text-amber-700 dark:text-amber-400 font-medium"},pa=({kind:t,state:a,free:r,name:o,lines:n=[],says:i,title:s,selected:l=!1,onClick:c,onContextMenu:d,className:u=""})=>e(c?"button":"div",{...c?{type:"button",onClick:c,"aria-expanded":l}:{},onContextMenu:d,title:s||i,className:`grow basis-[4.75rem] max-w-[5.75rem] min-w-0 rounded-xl px-1 py-2 flex flex-col items-center text-center ${l?"bg-blue-50 dark:bg-white/10":""} ${c?"cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500":""} ${u}`},e(Ct,{kind:t,state:a,free:r}),e("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white w-full line-clamp-2 wrap-anywhere"},o),n.filter(Boolean).map((p,g)=>e("span",{key:g,className:`text-[11px] leading-snug w-full truncate ${ff[p.tone]||"text-gray-500 dark:text-gray-400"}`},p.text||p)),i&&e("span",{className:"sr-only"},i)),sr=({children:t,label:a,className:r=""})=>e("div",{role:"group","aria-label":a,className:`flex flex-wrap gap-y-1 ${r}`},t);var zd=({steps:t,at:a,reach:r=a,onGo:o,brief:n=!1,count:i=(c,d)=>`${c} of ${d}`,label:s="Steps",className:l=""})=>e("nav",{"aria-label":s,className:`text-xs ${l}`},e("ol",{className:"flex items-center gap-2"},t.map((c,d)=>{let u=d===a,m=!u&&d<=r&&!!o,p=e(k,null,e("span",{className:`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold ${u?"bg-blue-500 text-onaccent":d<a?"bg-green-600 text-white":"bg-gray-200 dark:bg-white/10"}`},d<a?e(S,{icon:"check",size:12}):d+1),e("span",{className:n?"sr-only":"whitespace-nowrap"},c.label)),g=`flex items-center gap-1.5 ${u?"text-gray-900 dark:text-white font-semibold":"text-gray-500 dark:text-gray-400"}`;return e("li",{key:c.id,"aria-current":u?"step":void 0,className:`flex items-center gap-2 ${u||a>=t.length&&d===t.length-1?"":"max-sm:hidden"}`},m?e("button",{type:"button",onClick:()=>o(d),className:`${g} rounded-lg px-1 -mx-1 py-0.5 cursor-pointer hover:text-gray-900 dark:hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},p):e("span",{className:g},p),d<t.length-1&&e("span",{className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden","aria-hidden":"true"}))}),e("li",{className:"sm:hidden ml-auto text-gray-500 dark:text-gray-400"},i(Math.min(a+1,t.length),t.length)))),bf={next:"Next",back:"Back",cancel:"Cancel",close:"Close",steps:"Steps"},hf=({isOpen:t,onClose:a,title:r,size:o="xl",steps:n,step:i,onStep:s,onFinish:l,finishLabel:c="Create",finishIcon:d="check",finishVariant:u="primary",brief:m,onBack:p,footer:g,finished:f=!1,still:h=!1,info:b,error:M,busy:v=!1,fast:E,iconSize:L=16,words:A={},headerExtra:U,children:$})=>{let K={...bf,...A},C=Math.max(0,Math.min(i,n.length-1)),j=C>=n.length-1,R=n[C]||{},[F,ee]=y(!1),[ce,I]=y(!1),[W,V]=y(C),te=B(null),be=B(-1),X=v||ce,Z=n.findIndex(pe=>pe.problem),_e=Math.min(W,Z===-1?n.length-1:Z);G(()=>{t||(be.current=-1,V(0),ee(!1))},[t]),G(()=>{if(t&&(ee(!1),V(pe=>Math.max(pe,C)),be.current!==C&&te.current)){let pe=be.current===-1;be.current=C,((pe&&window.matchMedia&&!window.matchMedia("(pointer: coarse)").matches?te.current.querySelector('input[type="text"], input:not([type])'):null)||te.current).focus({preventScroll:!0});let ct=te.current.parentElement;for(;ct&&ct.scrollHeight<=ct.clientHeight;)ct=ct.parentElement;ct&&!pe&&(ct.scrollTop=0)}},[t,C]);let Te=pe=>{X||s(pe)},fe=()=>{if(X||g)return;if(R.problem){ee(!0);return}if(!j){s(C+1);return}let pe=l();return pe&&typeof pe.then=="function"&&(I(!0),Promise.resolve(pe).finally(()=>I(!1))),pe},Me=pe=>{pe.key!=="Enter"||pe.defaultPrevented||pe.isComposing||pe.ctrlKey||pe.altKey||pe.metaKey||pe.target.closest('textarea, button, a, select, summary, [contenteditable="true"], [data-own-enter]')||j&&u==="danger"||(pe.preventDefault(),fe())},$e=F&&R.problem||M;return e(Fe,{isOpen:t,onClose:()=>{X||a()},title:r,size:o,still:h,closeLabel:K.close,headerBelow:!0,headerExtra:n.length>1||U?e(k,null,n.length>1&&e(zd,{steps:n,at:f?n.length:C,reach:_e,onGo:f||g?void 0:Te,brief:m,count:K.count,label:K.steps,className:"max-sm:grow"}),U):void 0,footer:e("div",{className:"w-full min-w-0"},$e&&e("p",{role:"alert",className:"mb-2 text-sm text-red-600 dark:text-red-400"},$e),g?e("div",{className:"flex flex-wrap items-center justify-end gap-2 w-full"},g):e("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5 w-full"},b&&e("div",{className:"max-lg:w-full lg:order-2 lg:flex-1 min-w-0"},b),(C>0||p)&&e(z,{className:"lg:order-1",variant:"secondary",icon:"chevronLeft",iconSize:L,disabled:X,onClick:()=>C?Te(C-1):p()},K.back),e("div",{className:"ml-auto lg:order-3 flex flex-wrap justify-end gap-2"},E,j?e(z,{key:"finish",variant:u,icon:d,iconSize:L,disabled:X,onClick:fe},c):e(z,{key:"next",variant:"primary",icon:"chevronRight",iconSize:L,disabled:X,onClick:fe},K.next))))},e("div",{ref:te,tabIndex:-1,role:"group","aria-label":R.label||(typeof r=="string"?r:void 0),onKeyDown:Me,className:"outline-hidden @container/step"},$))},bo=({rows:t,onEdit:a,editLabel:r="Change",className:o=""})=>e("dl",{className:`rounded-xl bg-gray-100/80 dark:bg-white/5 px-3 divide-y divide-gray-200 dark:divide-white/10 ${o}`},t.filter(Boolean).map(n=>e("div",{key:n.label,className:"flex items-center gap-3 py-2 text-sm"},e("dt",{className:"w-32 max-sm:w-24 shrink-0 text-gray-500 dark:text-gray-400"},n.label),e("dd",{className:"min-w-0 flex-1 text-gray-900 dark:text-white wrap-anywhere"},n.value),a&&n.step!==void 0&&e(z,{size:"sm",variant:"secondary",icon:"edit",iconOnly:!0,"aria-label":`${r}: ${n.label}`,title:`${r}: ${n.label}`,onClick:()=>a(n.step)},r)))),hs=hf;var Wd=_t(null),jd=0,Ud=t=>{let a=B(null);return a.current||(jd+=1,a.current=`${t}${jd}`),a.current},bn=({label:t,note:a,hideLabel:r,value:o,onChange:n,multiple:i=!1,min:s,name:l,disabled:c,className:d="",children:u})=>{let m=Ud("oui-choice-"),p=(g,f)=>{if(!i){n(g);return}let h=o||[];n(f?[...h.filter(b=>b!==g),g]:h.filter(b=>b!==g))};return e("div",{role:i?"group":"radiogroup","aria-labelledby":t?`${m}-l`:void 0,className:`min-w-0 ${d}`},t&&e("div",{className:r?"sr-only":"flex flex-wrap items-baseline justify-between gap-x-3 mb-2"},e("h3",{id:`${m}-l`,className:"text-sm font-semibold text-gray-900 dark:text-white"},t),a&&e("span",{className:"text-xs text-gray-500 dark:text-gray-400"},a)),e(Wd.Provider,{value:{name:l||m,value:o,pick:p,multiple:i,disabled:c}},e("div",{className:`grid ${s?"gap-2.5":"gap-2"}`,style:s?{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${s}px), 1fr))`}:void 0},u)))},xf="border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20",wf="border-transparent bg-gray-100/80 dark:bg-white/5",lr={good:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400",quiet:"text-gray-500 dark:text-gray-400",plain:"text-gray-900 dark:text-white"},hn=({pros:t=[],cons:a=[],goodLabel:r="Good",badLabel:o="Costs",className:n=""})=>e("dl",{className:`text-xs text-gray-600 dark:text-gray-300 space-y-1 ${n}`},[[r,t,lr.good],[o,a,lr.warn]].map(([i,s,l])=>s.filter(Boolean).length>0&&e("div",{key:i,className:"flex gap-2"},e("dt",{className:`shrink-0 font-semibold ${l}`},i),e("dd",{className:"min-w-0 space-y-0.5"},s.filter(Boolean).map((c,d)=>e("div",{key:d},c)))))),vf=({value:t,title:a,term:r,text:o,picture:n,facts:i=[],badge:s,pros:l,cons:c,goodLabel:d,badLabel:u,disabled:m=!1,reason:p,row:g=!1,tip:f,className:h="",children:b})=>{let M=ra(Wd),v=Ud("oui-card-"),E=M.multiple?(M.value||[]).includes(t):M.value===t,L=m||M.disabled,A=s&&e(De,{small:!0,items:[{label:s,status:"info"}]}),U=i.filter(Boolean),$=E&&((l||[]).length>0||(c||[]).length>0||b),K=[o&&`${v}-t`,m&&p&&`${v}-r`].filter(Boolean).join(" ")||void 0;return e("label",{"data-choice":t,title:f,className:`@container/card relative block min-w-0 p-3 rounded-xl border transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 ${E?xf:wf} ${L?"cursor-not-allowed":`cursor-pointer ${E?"":"hover:bg-gray-200/70 dark:hover:bg-white/10"}`} ${h}`},e("input",{type:M.multiple?"checkbox":"radio",name:M.name,value:t,checked:E,disabled:L,"aria-labelledby":`${v}-n`,"aria-describedby":K,onChange:C=>M.pick(t,C.currentTarget.checked),className:"sr-only!"}),g?e("div",{className:m?"opacity-50":""},e("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5"},e("div",{className:"w-[7.5rem] shrink-0 flex items-center"},n),e("div",{className:"min-w-0 flex-1 basis-28"},e("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},e("span",{id:`${v}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,r&&e("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",r,")")),A),o&&e("div",{id:`${v}-t`,className:"text-xs text-gray-600 dark:text-gray-300"},o)),U.length>0&&e("div",{className:"grid gap-x-3 gap-y-2 w-full justify-between grid-cols-[var(--narrow)] @min-[34rem]/card:w-auto @min-[34rem]/card:gap-x-4 @min-[34rem]/card:grid-cols-[var(--wide)]",style:{"--narrow":`repeat(${U.length}, auto)`,"--wide":U.map(C=>C.width||"auto").join(" ")}},U.map(C=>e("div",{key:C.label,className:"min-w-0",title:C.title},e("div",{className:"text-[11px] text-gray-500 dark:text-gray-400"},C.label),e("div",{className:`text-sm font-medium ${lr[C.tone]||lr.plain}`},C.value)))),m&&p&&!U.length&&e("div",{id:`${v}-r`,className:"text-xs text-gray-900 dark:text-white"},p))):e("div",{className:m?"opacity-50":""},e("div",{className:"flex items-center gap-3 @max-[17rem]/card:block"},n&&e("div",{className:"shrink-0 -ml-1"},n),e("div",{className:`min-w-0 flex-1 ${n?"@max-[17rem]/card:mt-2":""}`},e("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},e("span",{id:`${v}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,r&&e("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",r,")")),A),o&&e("div",{id:`${v}-t`,className:"text-xs text-gray-600 dark:text-gray-300 mt-0.5"},o))),U.length>0&&e("div",{className:"mt-3 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-1.5"},U.map(C=>e("div",{key:C.label,className:"flex items-start justify-between gap-2 text-xs",title:C.title},e("span",{className:"text-gray-500 dark:text-gray-400"},C.label),e("span",{className:`font-medium text-right ${lr[C.tone]||lr.plain}`},C.value))))),m&&p&&!(g&&!U.length)&&e("div",{id:`${v}-r`,className:"mt-1.5 text-xs text-gray-600 dark:text-gray-300"},p),$&&e("div",{className:"mt-2.5 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-2"},e(hn,{pros:l,cons:c,goodLabel:d,badLabel:u}),b))},xn=vf;var oe="text-blue-500",ze="text-green-600 dark:text-green-500",xe="text-gray-400 dark:text-gray-500",yf="text-[rgb(var(--accent-safe,22_163_74))]",Cs="bg-[rgb(var(--accent-safe,22_163_74))]",ae=({x:t,y:a,w:r,h:o,r:n=3.5,o:i=.2,c:s=oe,dash:l})=>e("rect",{x:t,y:a,width:r,height:o,rx:n,fill:"currentColor","fill-opacity":i,stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":l,className:s}),J=({d:t,c:a=oe,w:r=1.8,dash:o,o:n})=>e("path",{d:t,stroke:"currentColor","stroke-width":r,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":o,opacity:n,className:a}),xs=({x:t,y:a,c:r=oe,o=.2})=>e("g",null,e(ae,{x:t,y:a,w:18,h:12,r:2,c:r,o}),e(J,{d:`M${t+9} ${a+12}v3M${t+5} ${a+15.5}h8`,c:r})),wn=({x:t,y:a,c:r=oe})=>e("g",null,e(ae,{x:t,y:a,w:20,h:8,r:2,c:r}),e(J,{d:`M${t+4} ${a}v-6M${t+16} ${a}v-6`,c:r}),e(J,{d:`M${t+4} ${a+4}h2M${t+9} ${a+4}h2`,c:r})),ho=({x:t,y:a,r=8,c:o=oe})=>e("g",{className:o,stroke:"currentColor","stroke-width":"1.6"},e("circle",{cx:t,cy:a,r,fill:"currentColor","fill-opacity":".2"}),e("path",{d:`M${t-r} ${a}h${r*2}`}),e("ellipse",{cx:t,cy:a,rx:r*.45,ry:r})),ws=({x:t,y:a,w:r=24,c:o=oe,o:n=.2})=>e("path",{d:`M${t} ${a+3}a2.5 2.5 0 0 1 2.5-2.5h${r*.28}l3 3h${r*.72-8}a2.5 2.5 0 0 1 2.5 2.5v${r*.5}a2.5 2.5 0 0 1-2.5 2.5h-${r-5}a2.5 2.5 0 0 1-2.5-2.5z`,fill:"currentColor","fill-opacity":n,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:o}),Hd=({x:t,y:a,s:r=1,c:o=ze})=>e("g",{className:o,transform:`translate(${t} ${a}) scale(${r})`},e("path",{d:"M13 0l13 4.6v9.6c0 8.6-5.4 15-13 18.8C5.4 29.2 0 22.8 0 14.2V4.6z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round"}),e("path",{d:"M7.5 16l4 4 7.5-8",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"})),pt=({x:t,y:a,c:r=oe})=>e("g",null,e(ae,{x:t,y:a,w:20,h:24,r:3,c:r}),e(J,{d:`M${t+4} ${a+8}h12M${t+4} ${a+16}h12`,c:r})),cr=({x:t,y:a,w:r=24,h:o=32,c:n=oe,o:i=.2})=>e("g",null,e("path",{d:`M${t+3} ${a}h${r-10}l7 7v${o-10}a3 3 0 0 1-3 3h-${r-6}a3 3 0 0 1-3-3v-${o-6}a3 3 0 0 1 3-3z`,fill:"currentColor","fill-opacity":i,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:n}),e(J,{d:`M${t+r-7} ${a}v7h7`,c:n,w:1.6})),Wt=({x:t,y:a,c:r=oe,o=.2})=>e("g",null,e(ae,{x:t,y:a,w:16,h:28,r:3.5,c:r,o}),e(J,{d:`M${t+6} ${a+24}h4`,c:r})),vs=({x:t,y:a,c:r=oe})=>e("g",null,e(J,{d:`M${t-11} ${a-7}a16 16 0 0 1 22 0M${t-6} ${a-2}a9 9 0 0 1 12 0`,c:r}),e("circle",{cx:t,cy:a+3,r:"1.8",fill:"currentColor",className:r})),Jt=({x:t,y:a,w:r=16,c:o=oe})=>e(J,{d:`M${t} ${a}h${r}M${t+r-5} ${a-4}l5 4-5 4`,w:2.2,c:o}),ys=({x:t,y:a,w:r=16,c:o=oe})=>e(J,{d:`M${t+r} ${a}h-${r}M${t+5} ${a-4}l-5 4 5 4`,w:2.2,c:o}),ks=({x:t,y:a,c:r=oe})=>e("g",null,e(ae,{x:t,y:a,w:22,h:30,r:4,c:r,o:.12}),e(J,{d:`M${t+7} ${a-3}h8`,c:r,w:2.4}),e("path",{d:`M${t+12.5} ${a+6}l-6 10h4.5l-1.5 8 6-10h-4.5z`,fill:"currentColor",className:ze})),kf=({x:t,y:a,c:r=oe})=>e("g",null,e("circle",{cx:t,cy:a,r:"6.5",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:r}),e(J,{d:`M${t+6.5} ${a}h19M${t+19} ${a}v6M${t+25} ${a}v5`,c:r,w:2.2})),vn=({x:t,y:a,c:r=oe})=>e("g",null,e(ae,{x:t,y:a,w:30,h:16,r:5,c:r}),e("circle",{cx:t+22,cy:a+8,r:"3.6",stroke:"currentColor","stroke-width":"1.6",className:r}),e(J,{d:`M${t+12} ${a+16}v7M${t+4} ${a+25}h16`,c:r})),qd=({x:t,y:a,r=10,c:o=oe})=>e("g",null,e("circle",{cx:t,cy:a,r,fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:o}),e(J,{d:`M${t} ${a-r*.55}v${r*.55}l${r*.4} ${r*.25}`,c:o})),Nf=t=>[0,1].map(a=>[0,1].map(r=>e(ae,{key:`${a}${r}`,x:10+a*18,y:9+r*18,w:15,h:15,c:a&&r&&t?t:oe}))),Gd={blocks:()=>e("g",{transform:"translate(6 0)"},[0,1,2].map(t=>[0,1].map(a=>e(ae,{key:`${t}${a}`,x:8+t*18,y:9+a*18,w:15,h:15})))),fast:()=>e("g",null,e(ae,{x:22,y:8,w:54,h:15,o:.3}),e(ae,{x:22,y:29,w:40,h:15,o:.3}),e(J,{d:"M6 12h10M10 19h6M6 33h10M10 40h6",o:".6"})),layers:()=>e("g",null,e(ae,{x:34,y:5,w:34,h:26,o:.08}),e(ae,{x:26,y:12,w:34,h:26,o:.14}),e(ae,{x:18,y:19,w:34,h:27,o:.3}),e(J,{d:"M28 32.5a7 7 0 1 0 14 0a7 7 0 1 0-14 0M35 28.5v4l2.8 1.8"})),guarded:()=>e("g",null,Nf(ze),e(Hd,{x:49,y:9})),bridge:()=>e("g",null,e(wn,{x:32,y:11,c:xe}),e(J,{d:"M42 19v9M14 28h56M14 28v4M42 28v4M70 28v4"}),e(xs,{x:5,y:32,c:xe,o:.1}),e(xs,{x:33,y:32}),e(xs,{x:61,y:32})),nat:()=>e("g",null,e(ho,{x:12,y:26}),e(J,{d:"M22 26h8"}),e(ae,{x:30,y:16,w:16,h:20}),e(J,{d:"M34 21h8M34 26h8"}),e(J,{d:"M46 26h8M54 14v24M54 14h5M54 38h5"}),e(ae,{x:59,y:8,w:20,h:12,r:2}),e(ae,{x:59,y:32,w:20,h:12,r:2})),isolated:()=>e("g",null,e("rect",{x:"12",y:"6",width:"60",height:"40",rx:"8",stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":"4 3",className:ze}),e(ae,{x:19,y:19,w:16,h:12,r:2}),e(ae,{x:49,y:19,w:16,h:12,r:2}),e(J,{d:"M35 25h14"})),vlan:()=>e("g",null,e(J,{d:"M6 14h72",c:xe,w:2.4}),e(J,{d:"M6 26h72",w:2.4}),e(J,{d:"M6 38h72",c:ze,w:2.4}),e(ae,{x:24,y:6,w:12,h:40,r:3,o:.15,c:xe}),e("circle",{cx:"58",cy:"26",r:"5",fill:"currentColor",className:oe})),bond:()=>e("g",null,e(ae,{x:6,y:16,w:18,h:20}),e(ae,{x:60,y:16,w:18,h:20,c:xe}),e(J,{d:"M24 21h36",w:2.4}),e(J,{d:"M24 31h36",c:ze,w:2.4,dash:"5 4"})),containers:()=>e("g",null,e(ae,{x:12,y:28,w:17,h:15,r:2}),e(ae,{x:33,y:28,w:17,h:15,r:2}),e(ae,{x:54,y:28,w:17,h:15,r:2}),e(ae,{x:33,y:9,w:17,h:15,r:2,o:.35}),e(J,{d:"M17 32v7M20.5 32v7M24 32v7M38 32v7M41.5 32v7M45 32v7M59 32v7M62.5 32v7M66 32v7M38 13v7M41.5 13v7M45 13v7",w:1.2})),windows:()=>e("g",null,e(ae,{x:14,y:7,w:56,h:38,r:4,o:.08}),e(J,{d:"M14 15h56"}),e(ae,{x:21,y:21,w:24,h:17,r:2.5,o:.3}),e(ae,{x:50,y:21,w:13,h:17,r:2.5}),e(J,{d:"M60 11h1M65 11h1"})),oldscreen:()=>e("g",null,e(ae,{x:20,y:5,w:44,h:32,r:4}),e(ae,{x:26,y:10,w:32,h:21,r:2,o:.08}),e(J,{d:"M34 37l-3 8h22l-3-8"})),rack:()=>e("g",null,[6,20,34].map(t=>e("g",{key:t},e(ae,{x:16,y:t,w:52,h:11,r:2.5}),e(J,{d:`M22 ${t+5.5}h10`}),e("circle",{cx:"61",cy:t+5.5,r:"1.7",fill:"currentColor",className:ze})))),prompt:()=>e("g",null,e(ae,{x:14,y:7,w:56,h:38,r:4,o:.12}),e(J,{d:"M24 18l8 7-8 7M37 33h14",w:2.2})),winsign:()=>e("g",null,[21,43].map(t=>[5,27].map(a=>e(ae,{key:`${t}${a}`,x:t,y:a,w:19,h:19,r:2.5,o:.3})))),winserver:()=>e("g",null,e(ae,{x:14,y:4,w:56,h:10,r:2.5}),e(J,{d:"M20 9h12"}),e("circle",{cx:"63",cy:"9",r:"1.7",fill:"currentColor",className:ze}),e(ae,{x:14,y:17,w:56,h:31,r:3.5,o:.08}),e("circle",{cx:"63",cy:"23",r:"1.7",fill:"currentColor",className:ze}),[31,43].map(t=>[21.5,33.5].map(a=>e("rect",{key:`${t}${a}`,x:t,y:a,width:"10",height:"10",rx:"1.5",fill:"currentColor",className:oe})))),linux:()=>e("g",{className:oe,fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},e("path",{"fill-rule":"evenodd",d:"M42 4.3c-5.89 0-9.3 4.22-9.3 9.61 0 3.72-0.74 6.08-3.22 9.61C26.19 28.17 24.02 32.2 24.02 36.85c0 4.65 3.1 8.68 17.98 8.68s17.98-4.03 17.98-8.68c0-4.65-2.17-8.68-5.46-13.33-2.48-3.53-3.22-5.89-3.22-9.61C51.3 8.52 47.89 4.3 42 4.3zM42 22.9c-3.41 0-5.27 1.74-6.51 4.65-1.24 2.98-2.79 5.58-2.79 8.99 0 3.72 3.41 5.89 9.3 5.89s9.3-2.17 9.3-5.89c0-3.41-1.55-6.01-2.79-8.99C47.27 24.64 45.41 22.9 42 22.9z"}),e("path",{d:"M38.78 12.98v0.93M45.22 12.98v0.93M39.83 17.94l2.17 1.86 2.17-1.86","stroke-width":"2.2","stroke-linecap":"round",fill:"none"}),e("path",{d:"M25.26 42.12c-1.86 2.48 1.24 4.96 5.58 4.96s7.44-1.24 6.82-3.1M58.74 42.12c1.86 2.48-1.24 4.96-5.58 4.96s-7.44-1.24-6.82-3.1","stroke-linecap":"round",fill:"none"})),blank:()=>e("g",null,e(ae,{x:18,y:7,w:48,h:30,r:4,o:.08,dash:"5 4"}),e(J,{d:"M42 37v7M33 45h18"}),e(J,{d:"M37.5 18.5a4.5 4.5 0 1 1 6.5 4q-2 1-2 3M42 29.5v.1",w:2})),folders:()=>e("g",null,e(ws,{x:12,y:7,w:32,o:.1}),e(ws,{x:24,y:17,w:38,o:.3})),computer:()=>e("g",null,e(ae,{x:12,y:8,w:38,h:25,r:3}),e(J,{d:"M31 33v7M22 41h18"}),e(J,{d:"M55 21h16M66 16l5 5-5 5"})),share:()=>e("g",null,e(ws,{x:8,y:14,w:30,o:.3}),e(J,{d:"M42 26h8M50 12v28M50 12h6M50 40h6"}),e(ae,{x:56,y:6,w:20,h:12,r:2}),e(ae,{x:56,y:34,w:20,h:12,r:2})),machines:()=>e("g",null,e(ae,{x:10,y:8,w:64,h:36,r:5,o:.07}),e(ae,{x:17,y:16,w:21,h:15,r:2,o:.3}),e(ae,{x:46,y:16,w:21,h:15,r:2,o:.3}),e(J,{d:"M27.5 31v4M22 36h11M56.5 31v4M51 36h11"})),apps:()=>e("g",null,[0,1,2].map(t=>[0,1].map(a=>e(ae,{key:`${t}${a}`,x:14+t*20,y:7+a*20,w:16,h:16,r:5,o:(t+a)%2?.12:.32})))),router:()=>e("g",null,e(ho,{x:13,y:14}),e(J,{d:"M21 14h12"}),e(wn,{x:34,y:15}),e(J,{d:"M44 23v8M20 31h48M20 31v4M44 31v4M68 31v4"}),e(ae,{x:12,y:35,w:16,h:11,r:2}),e(ae,{x:36,y:35,w:16,h:11,r:2}),e(ae,{x:60,y:35,w:16,h:11,r:2})),mail:()=>e("g",null,e(ae,{x:14,y:10,w:50,h:32,r:4}),e(J,{d:"M15 14l24 16 24-16"}),e("circle",{cx:"66",cy:"12",r:"7",fill:"currentColor",className:"text-green-600 dark:text-green-500"}),e("path",{d:"M62.8 12l2.3 2.3 4-4.4",stroke:"#fff","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),lock:()=>e("g",null,e(ae,{x:24,y:22,w:36,h:25,r:5}),e(J,{d:"M31 22v-6a11 11 0 0 1 22 0v6",w:2.2}),e("circle",{cx:"42",cy:"33",r:"3",fill:"currentColor",className:ze}),e(J,{d:"M42 35v5",c:ze,w:2.2})),media:()=>e("g",null,e(ae,{x:10,y:9,w:46,h:31,r:4}),e("path",{d:"M28 18l13 6.5-13 6.5z",fill:"currentColor",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:oe}),e(J,{d:"M66 36V17l10-3v19"}),e("circle",{cx:"63",cy:"36.5",r:"3.2",fill:"currentColor",className:oe}),e("circle",{cx:"73",cy:"33.5",r:"3.2",fill:"currentColor",className:oe})),back:()=>e("g",null,e(ae,{x:8,y:13,w:26,h:26,o:.1}),e(J,{d:"M59 10a16 16 0 1 1-15.5 12",w:2.2}),e(J,{d:"M42 14l1.5 8.5 8-2.5",w:2.2}),e(J,{d:"M59 17v9.5l6 4",w:2}),e(J,{d:"M15 21h12M15 27h8"})),drive:()=>e("g",null,e(ae,{x:24,y:4,w:36,h:44,r:5,o:.12}),e("circle",{cx:"42",cy:"21",r:"11",stroke:"currentColor","stroke-width":"1.6",className:oe}),e("circle",{cx:"42",cy:"21",r:"2.5",fill:"currentColor",className:oe}),e(J,{d:"M42 21l-8 14"}),e("circle",{cx:"54",cy:"42",r:"1.6",fill:"currentColor",className:oe})),done:()=>e(Hd,{x:24,y:3,s:1.38}),upscable:()=>e("g",null,e(ks,{x:10,y:12}),e(J,{d:"M32 34h8q4 0 4-4v-6q0-4 4-4h6",w:2.2}),e(pt,{x:55,y:13})),upsnetwork:()=>e("g",null,e(ks,{x:8,y:12}),e(J,{d:"M30 27h5M49 27h6"}),e(wn,{x:32,y:23,c:xe}),e(pt,{x:56,y:14})),upsshared:()=>e("g",null,e(ks,{x:4,y:12,c:xe}),e(J,{d:"M26 27h5",c:xe}),e(pt,{x:32,y:15,c:xe}),e(Jt,{x:54,y:27,w:7}),e(pt,{x:63,y:15})),plug:()=>e("g",null,e("path",{d:"M30 20h24v7a12 12 0 0 1-24 0z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e(J,{d:"M36 20V9M48 20V9M42 39v8",w:2.4})),meter:()=>e("g",null,e("path",{d:"M20 40a24 24 0 1 1 44 0",fill:"currentColor","fill-opacity":".12",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round",className:oe}),e(J,{d:"M42 31l10-11M42 11v4M26 18l2.5 2.5M22 32h4M58 32h4"}),e("circle",{cx:"42",cy:"31",r:"3",fill:"currentColor",className:oe})),nearest:()=>e("g",null,e(pt,{x:8,y:14}),e(J,{d:"M31 26h12",dash:"1 5",w:2.2}),e("path",{d:"M58 42c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e("circle",{cx:"58",cy:"23",r:"3.6",fill:"currentColor",className:oe})),picklist:()=>e("g",null,[8,21,34].map((t,a)=>e("g",{key:t},e(ae,{x:16,y:t,w:52,h:10,r:3,o:a===1?.35:.08,c:a===1?oe:xe}),e("circle",{cx:"23",cy:t+5,r:"2",fill:"currentColor",className:a===1?oe:xe})))),globe:()=>e(ho,{x:42,y:26,r:19}),wifisend:()=>e("g",null,e(vs,{x:42,y:17}),e(pt,{x:32,y:25}),e(Wt,{x:8,y:18,c:xe}),e(Wt,{x:60,y:18,c:xe})),wifijoin:()=>e("g",null,e(wn,{x:8,y:26,c:xe}),e(vs,{x:18,y:13,c:xe}),e(ys,{x:34,y:26,w:14}),e(pt,{x:54,y:14})),bothways:()=>e("g",null,e(pt,{x:8,y:14}),e(Jt,{x:34,y:20}),e(ys,{x:34,y:32}),e(pt,{x:56,y:14,c:xe})),sending:()=>e("g",null,e(pt,{x:8,y:14}),e(Jt,{x:34,y:26}),e(pt,{x:56,y:14,c:xe})),receiving:()=>e("g",null,e(pt,{x:8,y:14}),e(ys,{x:34,y:26}),e(Wt,{x:58,y:12,c:xe})),tohome:()=>e("g",null,e(Wt,{x:6,y:12,c:xe}),e(Jt,{x:26,y:26,w:14}),e("path",{d:"M46 25l15-13 15 13M50 23v18h22V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:oe}),e(J,{d:"M61 41v-9"})),throughhome:()=>e("g",null,e(Wt,{x:3,y:12,c:xe}),e(Jt,{x:22,y:26,w:8}),e("path",{d:"M33 25l11-10 11 10M36 23v15h16V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:oe}),e(Jt,{x:56,y:26,w:8}),e(ho,{x:74,y:26,r:7.5})),todevice:()=>e("g",null,e(Wt,{x:12,y:12,c:xe}),e(Jt,{x:34,y:26}),e(pt,{x:56,y:14})),tunnel:()=>e("g",null,e(Wt,{x:6,y:12}),e(ae,{x:26,y:19,w:32,h:14,r:7,o:.12,c:ze}),e(J,{d:"M30 26h24",dash:"3 4",c:ze}),e(pt,{x:62,y:14})),mesh:()=>e("g",null,e(J,{d:"M42 12L18 38M42 12l24 26M18 38h48",c:xe}),e("circle",{cx:"42",cy:"12",r:"7",fill:"currentColor",className:oe}),e("circle",{cx:"18",cy:"38",r:"7",fill:"currentColor",className:oe}),e("circle",{cx:"66",cy:"38",r:"7",fill:"currentColor",className:oe})),quarantine:()=>e("g",null,e(cr,{x:30,y:9,c:"text-red-500"}),e(ae,{x:20,y:4,w:44,h:44,r:5,o:.04,c:xe}),e(J,{d:"M31 4v44M42 4v44M53 4v44",c:xe})),trashed:()=>e("g",null,e(cr,{x:32,y:3,w:20,h:20,c:xe}),e(J,{d:"M24 21h36",c:"text-red-500",w:2.2}),e("path",{d:"M27 25h30l-2.2 19a3 3 0 0 1-3 2.6H32.2a3 3 0 0 1-3-2.6z",fill:"currentColor","fill-opacity":".18",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:"text-red-500"}),e(J,{d:"M37 30.5l.8 10M47 30.5l-.8 10",c:"text-red-500"})),report:()=>e("g",null,e(cr,{x:16,y:9,c:xe}),e("path",{d:"M50 33v-9a9 9 0 0 1 18 0v9l3 4H47z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e(J,{d:"M57 41.5a2.5 2.5 0 0 0 4 0"})),key:()=>e(kf,{x:29,y:24}),askkey:()=>e("g",null,e(ae,{x:12,y:16,w:60,h:20,r:5,o:.1}),e("circle",{cx:"23",cy:"26",r:"2.2",fill:"currentColor",className:oe}),e("circle",{cx:"32",cy:"26",r:"2.2",fill:"currentColor",className:oe}),e("circle",{cx:"41",cy:"26",r:"2.2",fill:"currentColor",className:oe}),e(J,{d:"M50 21v10"})),unlocked:()=>e("g",null,e(ae,{x:24,y:24,w:36,h:23,r:5}),e(J,{d:"M31 24v-8a10 10 0 0 1 19-4",w:2.2}),e("circle",{cx:"42",cy:"35.5",r:"3",fill:"currentColor",className:oe})),webpage:()=>e("g",null,e(ae,{x:12,y:6,w:60,h:40,r:4,o:.08}),e(J,{d:"M12 15h60M18 10.5h1M23 10.5h1"}),e(ae,{x:19,y:21,w:18,h:18,r:2}),e(J,{d:"M43 23h22M43 30h22M43 37h14"})),writing:()=>e("g",null,e(ae,{x:12,y:6,w:60,h:40,r:4,o:.08}),e(J,{d:"M12 15h60M20 23h24M20 30h16"}),e("path",{d:"M42 39l2-7 16-16 5 5-16 16z",fill:"currentColor","fill-opacity":".25",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe})),passon:()=>e("g",null,e(ho,{x:13,y:26}),e(Jt,{x:24,y:26,w:8}),e(ae,{x:35,y:16,w:14,h:20,r:3,o:.35}),e(Jt,{x:52,y:26,w:8}),e(ae,{x:63,y:18,w:17,h:16,r:3,c:xe})),phone:()=>e("g",null,e(Wt,{x:26,y:3,o:.12}),e(Wt,{x:26,y:3}),e(Wt,{x:46,y:18,c:xe})),appwindows:()=>e("g",null,e(ae,{x:8,y:6,w:30,h:24,r:3}),e(J,{d:"M8 12h30"}),e(ae,{x:44,y:12,w:30,h:24,r:3}),e(J,{d:"M44 18h30"}),e(ae,{x:22,y:26,w:30,h:20,r:3,o:.35}),e(J,{d:"M22 32h30"})),fullscreen:()=>e("g",null,e(ae,{x:12,y:6,w:60,h:40,r:4,o:.1}),e(J,{d:"M20 20v-6h7M57 14h7v6M64 32v6h-7M27 38h-7v-6",w:2.2})),shop:()=>e("g",null,e("path",{d:"M24 17h36l3 28H21z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e(J,{d:"M33 22v-7a9 9 0 0 1 18 0v7"}),e("path",{d:"M38 28l10 5.5-10 5.5z",fill:"currentColor",className:ze})),lampsauto:()=>e("g",null,e(ae,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map((t,a)=>e("circle",{key:t,cx:t,cy:"26",r:"4",fill:"currentColor",className:a===1?oe:a===3?xe:ze}))),lampson:()=>e("g",null,e(ae,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map(t=>e("circle",{key:t,cx:t,cy:"26",r:"4",fill:"currentColor",className:ze}))),lampsoff:()=>e("g",null,e(ae,{x:12,y:10,w:60,h:32,r:5,o:.08,c:xe}),[24,36,48,60].map(t=>e("circle",{key:t,cx:t,cy:"26",r:"4",stroke:"currentColor","stroke-width":"1.6",className:xe}))),camera:()=>e(vn,{x:27,y:12}),cameramotion:()=>e("g",null,e(vn,{x:8,y:12}),e("circle",{cx:"60",cy:"14",r:"4",fill:"currentColor",className:ze}),e(J,{d:"M60 19v12M60 31l-5 9M60 31l6 8M52 25l8-3 7 4",c:ze,w:2.2})),cameraalways:()=>e("g",null,e(vn,{x:8,y:12}),e(qd,{x:61,y:26,r:12})),cameraoff:()=>e("g",null,e(vn,{x:27,y:12,c:xe}),e(J,{d:"M22 44L62 8",c:"text-red-500",w:2.2})),television:()=>e("g",null,e(ae,{x:14,y:8,w:56,h:33,r:4,o:.12}),e("path",{d:"M37 17.5l12 7-12 7z",fill:"currentColor",className:oe}),e(J,{d:"M31 46h22",w:2.2})),playlist:()=>e("g",null,e(cr,{x:26,y:6,w:32,h:40,o:.1}),e(J,{d:"M39 20h13M39 28h13M39 36h9"}),e("path",{d:"M31 17.5l4 2.5-4 2.5zM31 25.5l4 2.5-4 2.5zM31 33.5l4 2.5-4 2.5z",fill:"currentColor",className:oe})),aerial:()=>e("g",null,e(vs,{x:42,y:14}),e(J,{d:"M42 19v26M32 45l10-22 10 22M36 36h12",w:2})),nightly:()=>e("g",null,e("path",{d:"M50 36a18 18 0 1 1-10-29 15 15 0 0 0 10 29z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e(J,{d:"M60 10v6M57 13h6M66 24v4M64 26h4"})),hourly:()=>e(qd,{x:42,y:26,r:19}),weekly:()=>e("g",null,e(ae,{x:16,y:9,w:52,h:37,r:5,o:.1}),e(J,{d:"M16 19h52M28 5v8M56 5v8"}),[0,1,2,3].map(t=>e("circle",{key:t,cx:26+t*11,cy:"27",r:"2",fill:"currentColor",className:xe})),e("circle",{cx:"59",cy:"37",r:"4",fill:"currentColor",className:oe})),byhand:()=>e("g",null,e("circle",{cx:"42",cy:"26",r:"19",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:oe}),e("path",{d:"M36 17l15 9-15 9z",fill:"currentColor",className:oe})),photo:()=>e("g",null,e(ae,{x:22,y:5,w:48,h:34,r:4,o:.08,c:xe}),e(ae,{x:14,y:12,w:48,h:34,r:4}),e("circle",{cx:"25",cy:"22",r:"3.5",fill:"currentColor",className:oe}),e(J,{d:"M16 41l13-12 9 8 9-10 13 13"})),music:()=>e("g",null,e(J,{d:"M33 38V12l24-6v26",w:2.2}),e(J,{d:"M33 19l24-6"}),e("circle",{cx:"27",cy:"38",r:"6",fill:"currentColor",className:oe}),e("circle",{cx:"51",cy:"32",r:"6",fill:"currentColor",className:oe})),chat:()=>e("g",null,e("path",{d:"M14 8h34a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H27l-8 7v-7h-5a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e("path",{d:"M58 20h11a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-3v6l-7-6H45a5 5 0 0 1-5-4",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:xe}),e(J,{d:"M19 17h24M19 23h15"})),gamepad:()=>e("g",null,e("path",{d:"M27 14h30c10 0 15 8 15 18 0 8-8 9-12 3l-3-4H27l-3 4c-4 6-12 5-12-3 0-10 5-18 15-18z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe}),e(J,{d:"M28 18v9M23.5 22.5h9",w:2.2}),e("circle",{cx:"54",cy:"20",r:"2.2",fill:"currentColor",className:oe}),e("circle",{cx:"60",cy:"25",r:"2.2",fill:"currentColor",className:oe})),document:()=>e("g",null,e(cr,{x:38,y:6,w:28,h:36,c:xe,o:.08}),e(cr,{x:20,y:10,w:28,h:36}),e(J,{d:"M26 25h16M26 32h16M26 39h9"})),download:()=>e("g",null,e(J,{d:"M42 5v24M32 20l10 10 10-10",w:2.4}),e("path",{d:"M18 32v7a6 6 0 0 0 6 6h36a6 6 0 0 0 6-6v-7",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round",fill:"currentColor","fill-opacity":".12",className:oe})),person:()=>e("g",null,e("circle",{cx:"42",cy:"16",r:"9",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:oe}),e("path",{d:"M24 46c0-10 8-16 18-16s18 6 18 16z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:oe})),graphics:()=>e("g",null,e(ae,{x:14,y:12,w:58,h:26,r:4,o:.12}),e(J,{d:"M10 7v38M22 38v5M29 38v5M36 38v5"}),e("circle",{cx:"33",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:oe}),e("circle",{cx:"56",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:oe})),branches:()=>e("g",null,e(J,{d:"M26 14v24M26 32c0-8 30-4 30-14",w:2}),e("circle",{cx:"26",cy:"10",r:"5",fill:"currentColor",className:oe}),e("circle",{cx:"26",cy:"42",r:"5",fill:"currentColor",className:oe}),e("circle",{cx:"56",cy:"13",r:"5",fill:"currentColor",className:ze}))},xo=Object.keys(Gd),Cf=({name:t,width:a=84,className:r=""})=>{let o=Gd[t];return o?e("svg",{width:a,height:a*52/84,viewBox:"0 0 84 52",fill:"none","aria-hidden":"true","data-drawing":t,className:`shrink-0 ${r}`},o()):null},dr=16,Ns=38,Vd=(t,a,{drives:r,parity:o=0,copies:n})=>n==="all"?t>0:n?t%n!==0:((r-1-a-t)%r+r)%r<o,wo=({drives:t,parity:a=0,copies:r,how:o,max:n=o==="chain"?5:6,label:i,className:s=""})=>{let l=Math.max(1,t||1),c=l>n?n-1:l,d=a&&!r?l-c:0,u=l>c?`+ ${l-c}`:"",m=o==="chain"?11:o==="apart"?9:4,p=c*dr+(c-1)*m+(u?24:0);return e("svg",{width:p,height:Ns,viewBox:`0 0 ${p} ${Ns}`,fill:"none",role:i?"img":void 0,"aria-label":i,"aria-hidden":i?void 0:"true","data-drives":l,"data-how":o||void 0,className:`shrink-0 max-w-full ${s}`},Array.from({length:c},(g,f)=>{let h=f*(dr+m);return e("g",{key:f},e("rect",{x:h+.75,y:"0.75",width:dr-1.5,height:Ns-1.5,rx:"3.5",stroke:"currentColor","stroke-width":"1.3",className:"text-gray-400 dark:text-gray-500"}),[0,1,2,3].map(b=>{let M=Vd(d+f,b,{drives:l,parity:a,copies:r});return e("rect",{key:b,x:h+3.5,y:4+b*8,width:dr-7,height:"6",rx:"1.5",fill:"currentColor","data-block":M?"safe":"data",className:M?yf:oe})}),o==="chain"&&f<c-1&&e("path",{d:`M${h+dr+2} 19h6.5M${h+dr+6} 16l3 3-3 3`,stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round",className:oe}))}),u&&e("text",{x:p-22,y:"23","font-size":"11","font-weight":"600",fill:"currentColor",className:"text-gray-500 dark:text-gray-400"},u))},vo=({data:t="Your data",safe:a="Protection",className:r=""})=>e("p",{className:`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300 ${r}`},[[t,"bg-blue-500"],[a,Cs]].map(([o,n])=>e("span",{key:o,className:"inline-flex items-center gap-1.5"},e("i",{className:`w-2.5 h-2.5 rounded-[3px] ${n}`}),o))),ma=Cf;var yn={use:"bg-blue-500",safe:Cs,idle:"bg-gray-300 dark:bg-white/20"},Mf=({parts:t,label:a,note:r,className:o=""})=>{let n=t.filter(Boolean),i=n.reduce((s,l)=>s+Math.max(0,l.value||0),0);return e("div",{className:`min-w-0 ${o}`},e("div",{className:"flex h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-white/10",role:"img","aria-label":`${a?`${a}: `:""}${n.map(s=>`${s.label} ${s.text}`).join(", ")}`},i>0&&n.map(s=>s.value>0?e("div",{key:s.id||s.label,"data-part":s.tone,className:`${yn[s.tone]||yn.idle} transition-[width] duration-300 motion-reduce:transition-none`,style:{width:`${s.value/i*100}%`}}):null)),e("div",{className:"flex flex-wrap gap-x-4 mt-1.5 text-xs text-gray-600 dark:text-gray-300","aria-hidden":"true"},n.map(s=>e("span",{key:s.id||s.label,title:s.title,className:"whitespace-nowrap"},e("i",{className:`inline-block w-2 h-2 rounded-full mr-1.5 ${yn[s.tone]||yn.idle}`}),s.label," ",e("b",{className:"font-semibold tabular-nums"},s.text))),r&&e("span",{className:"text-gray-500 dark:text-gray-400"},r)))},yo=Mf;var $f={2:"++",1:"+",0:"o","-1":"\u2212","-2":"\u2212\u2212"},Sf={2:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",1:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",0:"bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300","-1":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300","-2":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"},Kd=["very fast","fast","normal","slower","slow"],Yd=(t,a)=>(a||Kd)[2-t],Ms=({level:t,words:a,label:r,title:o,className:n=""})=>{let i=Yd(t,a),s=r?`${r}: ${i}`:i;return e("span",{role:"img","aria-label":o?`${s}. ${o}`:s,title:o?`${s}. ${o}`:s,"data-level":t,className:`inline-grid place-items-center w-7 h-[1.125rem] rounded-full text-xs font-bold leading-none tracking-tight select-none ${Sf[t]} ${n}`},$f[t])},_f=({items:t,words:a,className:r=""})=>e("span",{className:`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${r}`},t.filter(Boolean).map(o=>e("span",{key:o.label,className:"inline-flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 dark:text-gray-300"},e("span",{"aria-hidden":"true"},o.label),e(Ms,{level:o.level,words:a,label:o.label,title:o.title})))),ur=({words:t,lead:a,className:r=""})=>e("p",{className:`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 ${r}`},a&&e("span",null,a),[2,1,0,-1,-2].map(o=>e(k,{key:o},e("span",{className:"inline-flex items-center gap-1 whitespace-nowrap"},e(Ms,{level:o,words:t}),e("span",{"aria-hidden":"true"},Yd(o,t)))))),pr=_f;var kn=async t=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let r=document.execCommand("copy");return document.body.removeChild(a),r}catch{return!1}},Tf=({label:t,value:a,className:r="",copyLabel:o="Copy",copiedLabel:n="Copied",failedLabel:i="Press Ctrl+C"})=>{let[s,l]=y(""),c=B(null);G(()=>()=>clearTimeout(c.current),[]);let d=kt(async u=>{u.preventDefault(),u.stopPropagation();let m=await kn(a);l(m?"copied":"failed"),clearTimeout(c.current),c.current=setTimeout(()=>l(""),m?1500:2500)},[a]);return a?e("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${r}`},t&&e("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},t),e("button",{type:"button",onClick:d,title:o,className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),e("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto ${s==="failed"?"":"sr-only"} transition-opacity ${s?"opacity-100":"opacity-0"} ${s==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},s==="failed"?i:s==="copied"?n:""),e(z,{variant:"secondary",size:"xs",iconOnly:!0,icon:s==="copied"?"check":"copy",onClick:d,"aria-label":o,title:s==="copied"?n:o},o)):null},mr=Tf;function Ef(t,a){for(var r in a)t[r]=a[r];return t}function Jd(t,a){for(var r in t)if(r!=="__source"&&!(r in a))return!0;for(var o in a)if(o!=="__source"&&t[o]!==a[o])return!0;return!1}function Xd(t,a){this.props=t,this.context=a}(Xd.prototype=new St).isPureReactComponent=!0,Xd.prototype.shouldComponentUpdate=function(t,a){return Jd(this.props,t)||Jd(this.state,a)};var Zd=ge.__b;ge.__b=function(t){t.type&&t.type.__f&&t.ref&&(t.props.ref=t.ref,t.ref=null),Zd&&Zd(t)};var vk=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var Lf=ge.__e;ge.__e=function(t,a,r,o){if(t.then){for(var n,i=a;i=i.__;)if((n=i.__c)&&n.__c)return a.__e==null&&(a.__e=r.__e,a.__k=r.__k||[]),n.__c(t,a)}Lf(t,a,r,o)};var Qd=ge.unmount;function nu(t,a,r){return t&&(t.__c&&t.__c.__H&&(t.__c.__H.__.forEach(function(o){typeof o.__c=="function"&&o.__c()}),t.__c.__H=null),(t=Ef({},t)).__c!=null&&(t.__c.__P===r&&(t.__c.__P=a),t.__c.__e=!0,t.__c=null),t.__k=t.__k&&t.__k.map(function(o){return nu(o,a,r)})),t}function iu(t,a,r){return t&&r&&(t.__v=null,t.__k=t.__k&&t.__k.map(function(o){return iu(o,a,r)}),t.__c&&t.__c.__P===a&&(t.__e&&r.appendChild(t.__e),t.__c.__e=!0,t.__c.__P=r)),t}function $s(){this.__u=0,this.o=null,this.__b=null}function su(t){var a=t.__&&t.__.__c;return a&&a.__a&&a.__a(t)}function Nn(){this.i=null,this.l=null}ge.unmount=function(t){var a=t.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&t.__u&&(t.type=null),Qd&&Qd(t)},($s.prototype=new St).__c=function(t,a){var r=a.__c,o=this;o.o==null&&(o.o=[]),o.o.push(r);var n=su(o.__v),i=!1,s=function(){i||o.__z||(i=!0,r.__R=null,n?n(c):c())};r.__R=s;var l=r.__P;r.__P=null;var c=function(){if(!--o.__u){if(o.state.__a){var d=o.state.__a;o.__v.__k[0]=iu(d,d.__c.__P,d.__c.__O)}var u;for(o.setState({__a:o.__b=null});u=o.o.pop();)u.__P=l,u.forceUpdate()}};o.__u++||32&a.__u||o.setState({__a:o.__b=o.__v.__k[0]}),t.then(s,s)},$s.prototype.componentWillUnmount=function(){this.o=[]},$s.prototype.render=function(t,a){if(this.__b){if(this.__v.__k){var r=document.createElement("div"),o=this.__v.__k[0].__c;this.__v.__k[0]=nu(this.__b,r,o.__O=o.__P)}this.__b=null}var n=a.__a&&e(k,null,t.fallback);return n&&(n.__u&=-33),[e(k,null,a.__a?null:t.children),n]};var eu=function(t,a,r){if(++r[1]===r[0]&&t.l.delete(a),t.props.revealOrder&&(t.props.revealOrder[0]!=="t"||!t.l.size))for(r=t.i;r;){for(;r.length>3;)r.pop()();if(r[1]<r[0])break;t.i=r=r[2]}};function Df(t){return this.getChildContext=function(){return t.context},t.children}function Of(t){var a=this,r=t.h;if(a.componentWillUnmount=function(){It(null,a.v),a.v=null,a.h=null},a.h&&a.h!==r&&a.componentWillUnmount(),!a.v){for(var o=a.__v;o!==null&&!o.__m&&o.__!==null;)o=o.__;a.h=r,a.v={nodeType:1,parentNode:r,childNodes:[],__k:{__m:o.__m},contains:function(){return!0},namespaceURI:r.namespaceURI,insertBefore:function(n,i){this.childNodes.push(n),a.h.insertBefore(n,i)},removeChild:function(n){this.childNodes.splice(this.childNodes.indexOf(n)>>>1,1),a.h.removeChild(n)}}}It(e(Df,{context:a.context},t.__v),a.v)}function lu(t,a){var r=e(Of,{__v:t,h:a});return r.containerInfo=a,r}(Nn.prototype=new St).__a=function(t){var a=this,r=su(a.__v),o=a.l.get(t);return o[0]++,function(n){var i=function(){a.props.revealOrder?(o.push(n),eu(a,t,o)):n()};r?r(i):i()}},Nn.prototype.render=function(t){this.i=null,this.l=new Map;var a=yt(t.children);t.revealOrder&&t.revealOrder[0]==="b"&&a.reverse();for(var r=a.length;r--;)this.l.set(a[r],this.i=[1,0,this.i]);return t.children},Nn.prototype.componentDidUpdate=Nn.prototype.componentDidMount=function(){var t=this;this.l.forEach(function(a,r){eu(t,r,a)})};var Pf=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Rf=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Bf=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,If=/[A-Z0-9]/g,Ff=typeof document<"u",zf=function(t){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(t)};St.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(St.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(a){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:a})}})});var tu=ge.event;ge.event=function(t){return tu&&(t=tu(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var cu,jf={configurable:!0,get:function(){return this.class}},au=ge.vnode;ge.vnode=function(t){typeof t.type=="string"&&function(a){var r=a.props,o=a.type,n={},i=o.indexOf("-")==-1;for(var s in r){var l=r[s];if(!(s==="value"&&"defaultValue"in r&&l==null||Ff&&s==="children"&&o==="noscript"||s==="class"||s==="className")){var c=s.toLowerCase();s==="defaultValue"&&"value"in r&&r.value==null?s="value":s==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?s="ondblclick":c!=="onchange"||o!=="input"&&o!=="textarea"||zf(r.type)?c==="onfocus"?s="onfocusin":c==="onblur"?s="onfocusout":Bf.test(s)&&(s=c):c=s="oninput":i&&Rf.test(s)?s=s.replace(If,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&n[s=c]&&(s="oninputCapture"),n[s]=l}}o=="select"&&(n.multiple&&Array.isArray(n.value)&&(n.value=yt(r.children).forEach(function(d){d.props.selected=n.value.indexOf(d.props.value)!=-1})),n.defaultValue!=null&&(n.value=yt(r.children).forEach(function(d){d.props.selected=n.multiple?n.defaultValue.indexOf(d.props.value)!=-1:n.defaultValue==d.props.value}))),r.class&&!r.className?(n.class=r.class,Object.defineProperty(n,"className",jf)):r.className&&(n.class=n.className=r.className),a.props=n}(t),t.$$typeof=Pf,au&&au(t)};var ru=ge.__r;ge.__r=function(t){ru&&ru(t),cu=t.__c};var ou=ge.diffed;ge.diffed=function(t){ou&&ou(t);var a=t.props,r=t.__e;r!=null&&t.type==="textarea"&&"value"in a&&a.value!==r.value&&(r.value=a.value==null?"":a.value),cu=null};var Je="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",Be="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",Xt="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var Wf=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,ko=t=>String(t).padStart(2,"0"),Uf=()=>{let t=new Date;return`${ko(t.getHours())}:${ko(t.getMinutes())}`},Hf=({anchor:t,open:a,onClose:r,children:o,width:n=288})=>{let i=B(null),[s,l]=y(null);if(Ne(()=>{if(!a)return;let d=()=>{if(!t.current)return;if(Wf()){l({sheet:!0});return}let p=t.current.getBoundingClientRect(),g=i.current?i.current.offsetHeight:320,f=Math.min(Math.max(8,p.left),window.innerWidth-n-8),h=p.bottom+6,b=h+g>window.innerHeight-8&&p.top-g-6>8?p.top-g-6:h;l({top:b,left:f})};d();let u=requestAnimationFrame(d),m=p=>{i.current&&p.target instanceof Node&&i.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,t,n]),G(()=>{if(!a)return;let d=m=>{i.current&&i.current.contains(m.target)||t.current&&t.current.contains(m.target)||r()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),r())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,r,t]),!a)return null;let c=s&&s.sheet;return lu(e(k,null,c&&e("div",{className:"fixed inset-0 z-[69] bg-black/30"}),e("div",{ref:i,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:s?s.top:-9999,left:s?s.left:-9999,width:n}},o)),document.body)},Xe=40,qf=5,du=5,uu=({count:t,step:a=1,value:r,fallback:o,onPick:n,label:i})=>{let s=B(null),[l,c]=y(0),d=B(null),u=B(null),m=Math.floor(du/2)*t,p=h=>(h%t+t)%t;Ne(()=>{let h=(m+(r??o))*Xe;s.current.scrollTop=h,c(h),u.current=r??o},[]),G(()=>{let h=s.current;r==null||p(Math.round(h.scrollTop/Xe))===r||h.scrollTo({top:(m+r)*Xe,behavior:"smooth"})},[r]),G(()=>()=>clearTimeout(d.current),[]);let g=()=>{let h=s.current;c(h.scrollTop);let b=p(Math.round(h.scrollTop/Xe));u.current!==b&&(u.current=b,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let M=Math.round(h.scrollTop/Xe),v=p(M);M!==m+v&&(h.scrollTop=(m+v)*Xe),v!==r&&n(v)},150)},f=[];for(let h=0;h<t*du;h++){let b=(h*Xe-l)/Xe,M=Math.min(Math.abs(b),3);f.push(e("div",{key:h,onClick:()=>s.current.scrollTo({top:h*Xe,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${M<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Xe}px`,fontSize:M<.5?"22px":"19px",opacity:1-M*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-b*20))}deg)`}},ko(p(h)*a)))}return e("div",{className:"relative flex-1"},e("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},i),e("div",{className:"relative"},e("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Xe}px`,height:`${Xe}px`}}),e("div",{ref:s,onScroll:g,role:"listbox","aria-label":i,tabIndex:0,onKeyDown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),s.current.scrollBy({top:h.key==="ArrowDown"?Xe:-Xe,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Xe*qf}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},e("div",{style:{height:`${2*Xe}px`}}),f,e("div",{style:{height:`${2*Xe}px`}}))))},Ss="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",Gf={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},Vf=({value:t,onChange:a,step:r=5,start:o="07:00",placeholder:n="--:--",clearable:i=!0,disabled:s,className:l="",label:c="Time",text:d})=>{let u={...Gf,...d},m=60%r===0&&r>0?r:5,p=B(null),[g,f]=y(!1),[h,b]=y(""),[M,v]=t?t.split(":").map(Number):[null,null],[E,L]=o.split(":").map(Number);G(()=>{g&&b(t||"")},[g,t]);let A=($,K,C)=>{a(`${ko($)}:${ko(K)}`),C&&f(!1)},U=()=>{let $=h.trim().replace(/[.,]/,":"),K=/^(\d{1,2})(?::?(\d{2}))?$/.exec($);if(!K)return;let C=Number(K[1]),j=Number(K[2]||0);C<24&&j<60&&A(C,j,!0)};return e(k,null,e("button",{ref:p,type:"button",onClick:()=>f(!g),disabled:s,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":g,className:`${Je} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},e("span",{className:`truncate tabular-nums ${t?"":"text-gray-400 dark:text-gray-500"}`},t||n),e(S,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),e(Hf,{anchor:p,open:g,onClose:()=>f(!1),width:300},e("div",{className:"flex items-center gap-2 mb-2"},e("input",{className:`${Je} text-center text-base font-semibold tabular-nums`,value:h,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:$=>b($.currentTarget.value),onKeyDown:$=>{$.key==="Enter"&&($.preventDefault(),U())},onBlur:U}),e("button",{type:"button",className:`${Ss} whitespace-nowrap`,onClick:()=>{let[$,K]=Uf().split(":").map(Number);A($,K,!0)}},u.now)),e("div",{className:"flex items-center gap-1 px-2"},e(uu,{count:24,value:M,fallback:E||0,label:u.hour,onPick:$=>A($,v??0,!1)}),e("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),e(uu,{key:m,count:60/m,step:m,value:v==null?null:Math.round(v/m)%(60/m),fallback:Math.round((L||0)/m)%(60/m),label:u.minute,onPick:$=>A(M??(E||0),$*m,!1)})),e("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},i&&t?e("button",{type:"button",className:Ss,onClick:()=>{a(""),f(!1)}},u.clear):e("span",null),e("button",{type:"button",className:Ss,onClick:()=>f(!1)},u.done))))},Cn=Vf;var pu={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},_s=({message:t,size:a=16,className:r=""})=>e("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${r}`},e("div",{className:`inline-block ${pu[a]||pu[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),t&&e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},t)),gr=({icon:t="info",picture:a,title:r,action:o,children:n,className:i=""})=>e("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${i}`},a||e(S,{icon:t,size:22,className:"text-gray-400"}),r&&e("p",{className:"text-base font-semibold text-gray-900 dark:text-white"},r),r?e("div",{className:"max-w-md"},n):n,o&&e("div",{className:"mt-1.5"},o)),mu={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},Kf={info:"info",success:"success",warning:"warning",error:"error"},Zt=({tone:t="info",icon:a,title:r,children:o,className:n="",onClose:i})=>e("div",{role:t==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${mu[t]||mu.info} ${n}`},e(S,{icon:a||Kf[t]||"info",size:16,className:"shrink-0 mt-0.5"}),e("div",{className:"min-w-0 flex-1"},r&&e("div",{className:"font-semibold"},r),o),i&&e("button",{type:"button",onClick:i,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},e(S,{icon:"close",size:16}))),La=({value:t,tone:a="bg-blue-500",className:r=""})=>e("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,t))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${r}`},e("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,t*100))}%`}}));var gu=t=>{if(!t||t<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],r=t,o=0;for(;r>=1024&&o<a.length-1;)r/=1024,o+=1;return`${r>=10||o===0?Math.round(r):r.toFixed(1)} ${a[o]}`},fr=t=>{if(!t)return"0 B";let a=["B","KB","MB","GB","TB","PB"],r=t,o=0;for(;r>=1024&&o<a.length-1;)r/=1024,o+=1;return`${r>=10||o===0?Math.round(r):r.toFixed(1)} ${a[o]}`},Yf=t=>t>=90?"red":t>=70?"amber":"green",Jf={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},Xf=t=>Math.max(0,Math.min(100,Number(t)||0)),fu=({children:t,thin:a})=>e("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},t),Zf=({label:t,items:a,peak:r})=>{let o=n=>n>0&&r>0?Math.max(2,Math.min(100,n/r*100)):0;return e("div",{className:`${ut} min-w-0 px-2.5 py-2`},e("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},t),a.map(n=>e("div",{key:n.key,className:"mt-1.5"},e("div",{className:"flex items-baseline justify-between gap-1"},e("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},n.key),e("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},n.text??(n.value==null?"\u2014":gu(n.value)))),e("div",{className:"mt-0.5"},e(fu,{thin:!0},e("div",{className:`h-full rounded-full transition-[width] duration-500 ${n.tone||"bg-blue-500"}`,style:{width:`${o(n.value)}%`}}))))))},Qf=t=>{if(t)try{let a=localStorage.getItem(t);return a===null?void 0:a==="1"}catch{return}},eb=({title:t="Host",badge:a,rings:r=[],rates:o=[],bars:n=[],loading:i=!1,error:s,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[g,f]=y(()=>Qf(u)??c),h=l??g,b=L=>{if(f(L),u)try{localStorage.setItem(u,L?"1":"0")}catch{}d&&d(L)},M=B({});G(()=>{h||(M.current={})},[h]);let v=`panel ${m?"panel-glass":""}`;if(!h)return e("button",{type:"button",onClick:()=>b(!0),title:`Show ${t} statistics`,"aria-label":`Show ${t} statistics`,className:`${p} h-11 w-11 rounded-2xl shadow-lg ${v} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},e(S,{icon:"trend",size:18}));o.forEach(L=>{let A=Math.max(0,...L.items.map(U=>Number(U.value)||0));M.current[L.label]=Math.max(M.current[L.label]||0,A)});let E=!i&&!s;return e("div",{className:`${p} w-72 rounded-2xl shadow-xl ${v}`,role:"region","aria-label":`${t} statistics`},e("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},t),e("div",{className:"flex items-center gap-2"},E&&a&&e("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),e("button",{type:"button",onClick:()=>b(!1),title:"Hide","aria-label":`Hide ${t} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},e(S,{icon:"close",size:16})))),e("div",{className:"px-3.5 pb-3.5 pt-1"},i&&!s&&e("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),s&&e("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof s=="string"?s:"No answer."),E&&e(k,null,r.length>0&&e("div",{className:`grid gap-2 py-1 ${r.length>=3?"grid-cols-3":r.length===2?"grid-cols-2":"grid-cols-1"}`},r.slice(0,3).map(L=>e(qe,{key:L.label,...L}))),o.length>0&&e("div",{className:`mt-2 grid gap-2 ${o.length>1?"grid-cols-2":"grid-cols-1"}`},o.map(L=>e(Zf,{key:L.label,...L,peak:M.current[L.label]}))),n.length>0&&e("div",{className:"mt-3"},n.map(L=>{let A=Xf(L.pct);return e("div",{key:L.label,className:"mt-2 first:mt-0"},e("div",{className:"flex items-baseline justify-between gap-2"},e("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:L.title||L.label},L.label),L.detail&&e("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},L.detail)),e(fu,null,e("div",{className:`h-full rounded-full transition-[width] duration-500 ${Jf[Yf(A)]}`,style:{width:`${A}%`}})))})))))},Ts=eb;var br={now:"Just now",min:t=>`${t} min ago`,hours:t=>`${t} h ago`,yesterday:"Yesterday",days:t=>`${t} days ago`,unused:"Not in use",runs:t=>`${t} (running)`,items:t=>`${t} items`,select:t=>`Select ${t}`,list:"List",tiles:"Tiles",view:"View",marked:"Marked",count:t=>`${t} marked`,unmark:"Unmark all",name:"Name",type:"Type",size:"Size",modified:"Modified",used:"Used by",wasIn:"Was in",by:"Deleted by",deleted:"Deleted",loading:"Loading",empty:"This folder is empty.",up:"Up one folder",location:"Location",search:"Search in this folder",places:"Places",open:t=>`Show the folders in ${t}`,close:t=>`Close ${t}`,none:"No folders here"},bu="bg-violet-500/12 text-violet-600 dark:text-violet-400",tb="bg-black/5 text-gray-500 dark:bg-white/10 dark:text-gray-400",Da={folder:{icon:"folder",tone:"bg-amber-500/15 text-amber-600 dark:text-amber-400"},machine:{icon:"monitor",tone:"bg-sky-500/12 text-sky-600 dark:text-sky-400"},iso:{icon:"disc",tone:bu},disk:{icon:"hardDrive",tone:"bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"},box:{icon:"package",tone:"bg-blue-500/12 text-blue-600 dark:text-blue-400"},image:{icon:"image",tone:bu},video:{icon:"film",tone:"bg-pink-500/12 text-pink-600 dark:text-pink-400"},audio:{icon:"music",tone:"bg-teal-500/12 text-teal-600 dark:text-teal-400"},pdf:{icon:"fileText",tone:"bg-red-500/12 text-red-600 dark:text-red-400"},text:{icon:"fileText",tone:"bg-blue-500/12 text-blue-600 dark:text-blue-400"},doc:{icon:"fileText",tone:"bg-blue-500/12 text-blue-700 dark:text-blue-300"},sheet:{icon:"fileText",tone:"bg-green-500/12 text-green-700 dark:text-green-400"},slides:{icon:"fileText",tone:"bg-orange-500/12 text-orange-700 dark:text-orange-400"},archive:{icon:"package",tone:"bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"},other:{icon:"file",tone:tb}},ab=t=>{try{return localStorage.getItem(t)==="grid"?"grid":"list"}catch{return"list"}},Es=(t,a=br,r)=>{if(!t)return"\u2014";let o=Date.now()/1e3-t;if(o<60)return a.now;if(o<3600)return a.min(Math.floor(o/60));if(o<86400)return a.hours(Math.floor(o/3600));if(o<2*86400)return a.yesterday;if(o<7*86400)return a.days(Math.floor(o/86400));let n=new Date(t*1e3);return n.toLocaleDateString(r,{day:"numeric",month:"short",...n.getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{}})},rb=(t,a)=>t?new Date(t*1e3).toLocaleString(a):void 0,Mn=t=>!!(t.dataTransfer&&Array.from(t.dataTransfer.types||[]).indexOf("Files")!==-1),As="grid gap-x-4 items-center grid-cols-[minmax(0,1fr)_5rem]",hu={plain:`${As} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem]`,users:`${As} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_8rem_6rem_8rem_9rem]`,bin:`${As} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_7rem_6rem_8rem]`},ob=({children:t,warn:a,title:r})=>e("span",{title:r,className:`inline-flex max-w-full truncate px-1.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${a?"bg-amber-500/15 text-amber-700 dark:text-amber-300":"bg-black/5 text-gray-600 dark:bg-white/10 dark:text-gray-300"}`},t),nb=({users:t,w:a})=>t.length===0?e("span",{className:"text-gray-400 dark:text-gray-500"},a.unused):e(k,null,e("span",{className:"inline-flex items-center gap-1.5 min-w-0 px-2 py-0.5 rounded-full text-xs font-medium "+(t[0].running?"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300":"bg-gray-100 text-gray-700 dark:bg-gray-700/60 dark:text-gray-300"),title:t.map(r=>r.running?a.runs(r.name):r.name).join(", ")},e("span",{className:"w-1.5 h-1.5 rounded-full shrink-0 "+(t[0].running?"bg-green-500":"bg-gray-400")}),e("span",{className:"truncate"},t[0].name)),t.length>1&&e("span",{className:"text-xs text-gray-500 dark:text-gray-400 shrink-0"},"+",t.length-1)),xu=({row:t,kinds:a,big:r})=>{let[o,n]=y(!1),i=a&&a[t.kind]||Da[t.kind]||Da.other;return e("span",{className:`relative shrink-0 overflow-hidden flex items-center justify-center ${r?"w-full h-24 rounded-t-xl":"w-8 h-8 rounded-lg"} ${i.tone}`},t.thumb&&!o?e("img",{src:t.thumb,alt:"",loading:"lazy",className:"w-full h-full object-cover",onError:()=>n(!0)}):e(S,{icon:i.icon,size:r?34:16}),t.link&&e("span",{className:"absolute right-0 bottom-0 p-px rounded-tl bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300"},e(S,{icon:"link",size:r?15:10})))},ib=new Set,sb=({actions:t,address:a,banner:r,rows:o,columns:n="plain",loading:i,error:s,empty:l,single:c=!1,selected:d=ib,onSelect:u,onOpen:m,menuOf:p,bgMenu:g,onDrop:f,defaultSort:h="name",kinds:b,lookKey:M="oui_files_look",words:v,locale:E,className:L=""})=>{let A={...br,...v},[U,$]=y(()=>ab(M)),[K,C]=y({key:h,dir:h==="mtime"?-1:1}),[j,R]=y(null),[F,ee]=y(!1),[ce,I]=y(""),W=B(0),V=B(null),te=B(null),{onContextMenu:be,onLongPress:X,contextMenu:Z}=Jr(),_e=N=>{$(N);try{localStorage.setItem(M,N)}catch{}},Te=(N,Y)=>{if(n!=="bin"&&!!N.dir!=!!Y.dir)return N.dir?-1:1;let ne=0;return K.key==="size"?ne=(N.size||0)-(Y.size||0):K.key==="mtime"?ne=(N.mtime||0)-(Y.mtime||0):K.key==="type"&&(ne=String(N.badge||N.note||"").localeCompare(String(Y.badge||Y.note||""))),ne===0&&(ne=N.name.localeCompare(Y.name,void 0,{numeric:!0,sensitivity:"base"})),ne*K.dir},fe=[...o].sort(Te),Me=fe.filter(N=>d.has(N.key)),$e=N=>C(K.key===N?{key:N,dir:-K.dir}:{key:N,dir:N==="name"||N==="type"?1:-1}),pe=(N,{range:Y=!1}={})=>{if(!u)return;if(c){u(d.has(N.key)?new Set:new Set([N.key])),V.current=N.key;return}let ne=new Set(d),ve=fe.findIndex(Ze=>Ze.key===V.current),ht=fe.indexOf(N);Y&&ve!==-1?fe.slice(Math.min(ve,ht),Math.max(ve,ht)+1).forEach(Ze=>ne.add(Ze.key)):ne.has(N.key)?ne.delete(N.key):ne.add(N.key),V.current=N.key,u(ne)},We=N=>p?p(d.has(N.key)?Me:[N]):[],ct=(N,Y)=>{let ne=We(Y).find(ve=>ve&&ve.key===N&&!ve.disabled);return ne&&ne.onClick(),!!ne},Ha=N=>Y=>{if(R(N.key),Y.target&&Y.target.type==="checkbox"||Y.ctrlKey||Y.metaKey||Y.shiftKey){pe(N,{range:Y.shiftKey});return}Y.detail>1||m(N)===!1&&pe(N)},Pt=N=>Y=>{let ne=Y.key;if(Y.altKey||Y.target!==Y.currentTarget&&!(Y.target.type==="checkbox"&&ne!==" "&&ne!=="Enter"))return;if(ne==="Enter"){Y.preventDefault(),m(N)===!1&&pe(N);return}if(ne===" "||ne==="Spacebar"){Y.preventDefault(),pe(N);return}if(ne==="Delete"||ne==="F2"){ct(ne,N)&&Y.preventDefault();return}if(ne==="Escape"&&u&&d.size){u(new Set);return}if((Y.ctrlKey||Y.metaKey)&&ne.toLowerCase()==="a"&&!c&&u){Y.preventDefault(),u(new Set(fe.map(qa=>qa.key)));return}let ve=te.current?[...te.current.querySelectorAll("[data-row]")]:[],ht=ve.indexOf(Y.currentTarget),Ze=U==="grid"?Math.max(1,ve.filter(qa=>qa.offsetTop===ve[0].offsetTop).length):1,Kt={ArrowDown:ht+Ze,ArrowUp:ht-Ze,Home:0,End:ve.length-1,...U==="grid"?{ArrowRight:ht+1,ArrowLeft:ht-1}:{}}[ne];if(Kt===void 0||!ve.length)return;Y.preventDefault();let Mr=ve[Math.max(0,Math.min(ve.length-1,Kt))];Mr.focus(),Mr.scrollIntoView({block:"nearest"})},dt=fe.some(N=>N.key===j)?j:fe[0]&&fe[0].key,vt=N=>{let Y=()=>[{label:d.has(N.key)&&Me.length>1?A.items(Me.length):N.name,disabled:!0,title:N.path},"separator",...We(N)];return{key:N.key,"data-row":"","data-drop":N.dir&&f?N.key:void 0,tabIndex:N.key===dt?0:-1,"aria-selected":d.has(N.key)?"true":"false",title:N.tip,onFocus:()=>R(N.key),onClick:Ha(N),onKeyDown:Pt(N),...p?{onContextMenu:be(Y),...X(Y)}:{},style:{WebkitTouchCallout:"none"}}},ha=(N,Y="")=>u&&e("input",{type:"checkbox",tabIndex:-1,className:`shrink-0 ${Y}`,checked:d.has(N.key),"aria-label":A.select(N.name),onChange:()=>{}}),rt=f?{onDragEnter:N=>{Mn(N)&&(N.preventDefault(),W.current+=1,ee(!0))},onDragOver:N=>{if(!Mn(N))return;N.preventDefault(),N.dataTransfer.dropEffect="copy";let Y=N.target&&N.target.closest?N.target.closest("[data-drop]"):null,ne=Y?Y.getAttribute("data-drop"):"";ne!==ce&&I(ne)},onDragLeave:N=>{Mn(N)&&(W.current=Math.max(0,W.current-1),W.current===0&&(ee(!1),I("")))},onDrop:N=>{if(!Mn(N))return;N.preventDefault(),W.current=0,ee(!1),I("");let Y=N.target&&N.target.closest?N.target.closest("[data-drop]"):null;f(N.dataTransfer,Y&&fe.find(ne=>ne.key===Y.getAttribute("data-drop"))||null)}}:{};G(()=>{W.current=0,ee(!1),I("")},[!!f]);let Ue=Me.length&&p?p(Me).filter(N=>N&&N!=="separator"):[],_=Ue.filter(N=>N.main),q=Ue.filter(N=>!N.main),H=(N,Y,ne="")=>e("button",{type:"button",onClick:()=>$e(N),className:`${ne} hover:text-gray-900 dark:hover:text-white ${K.key===N?"text-gray-900 dark:text-white":""}`},Y,K.key===N?K.dir>0?" \u2191":" \u2193":""),ie=(N,Y,ne)=>e("button",{type:"button","aria-pressed":U===N?"true":"false",title:ne,"aria-label":ne,onClick:()=>_e(N),className:`p-1.5 rounded-lg transition-colors ${U===N?"bg-white dark:bg-white/15 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`},e(S,{icon:Y,size:16}));return e("div",{className:`@container relative min-w-0 flex flex-col ${L} ${F&&!ce?"ring-2 ring-inset ring-blue-500 rounded-2xl":""}`,...rt},e("div",{className:"flex flex-wrap items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-white/10"},e("div",{className:"flex-1 basis-full @2xl:basis-96 min-w-0"},a),e("div",{className:"ml-auto flex flex-wrap items-center justify-end gap-2"},t,e("span",{className:"inline-flex p-0.5 rounded-xl bg-black/5 dark:bg-white/10",role:"group","aria-label":A.view},ie("list","list",A.list),ie("grid","apps",A.tiles)))),r,Me.length>0&&e("div",{className:"flex flex-wrap items-center gap-2 px-4 py-2 border-b border-gray-200 dark:border-white/10 bg-blue-500/8",role:"toolbar","aria-label":A.marked},e("span",{className:"text-sm font-semibold text-gray-900 dark:text-white mr-1"},A.count(Me.length)),_.map(N=>e(z,{key:N.label,variant:"secondary",keepLabel:!0,gap:!0,icon:N.icon,disabled:N.disabled,title:N.title,onClick:N.onClick},N.label)),q.length>0&&e(na,{items:q}),e(z,{variant:"secondary",keepLabel:!0,gap:!0,icon:"close",className:"ml-auto",onClick:()=>u(new Set)},A.unmark)),U==="list"&&fe.length>0&&e("div",{className:`${hu[n]} px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`},H("name",A.name,`text-left ${u?"pl-[4.5rem]":"pl-11"}`),n==="users"&&H("type",A.type,"hidden @4xl:block text-left"),n==="bin"&&H("type",A.wasIn,"hidden @4xl:block text-left"),n==="bin"&&e("span",{className:"hidden @4xl:block"},A.by),H("size",A.size,"text-right"),H("mtime",n==="bin"?A.deleted:A.modified,"hidden @xl:block text-left"),n==="users"&&e("span",{className:"hidden @4xl:block"},A.used)),e("div",{ref:te,className:"min-h-64 flex-1",onContextMenu:g?be(g):void 0},s&&e("p",{className:"text-sm text-red-600 dark:text-red-400 px-4 py-6"},s),!s&&i&&fe.length===0&&e("p",{className:"text-sm text-gray-500 dark:text-gray-400 px-4 py-6"},A.loading),!s&&!i&&fe.length===0&&e("div",{className:"flex flex-col items-center justify-center gap-2 px-4 py-14 text-center"},l||e(k,null,e(S,{icon:"folderOpen",size:28,className:"text-gray-400 dark:text-gray-500"}),e("p",{className:"text-sm text-gray-700 dark:text-gray-300"},A.empty))),U==="list"&&fe.map(N=>{let Y=d.has(N.key);return e("div",{...vt(N),className:`${hu[n]} px-4 py-1.5 text-sm border-b border-gray-100 dark:border-white/5 cursor-pointer select-none transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${Y?"bg-blue-500/10 dark:bg-blue-400/10 shadow-[inset_3px_0_0_0_rgb(var(--accent-500))]":"hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"}${N.dim?" opacity-50":""}${ce===N.key?" ring-2 ring-inset ring-blue-500":""}`},e("span",{className:"flex items-center gap-3 min-w-0"},ha(N),e(xu,{row:N,kinds:b}),e("span",{className:"min-w-0"},e("span",{className:`block truncate ${Y?"font-medium text-gray-900 dark:text-white":"text-gray-800 dark:text-gray-200"}`},N.label||N.name),n==="users"&&N.users&&N.users.length>0&&e("span",{className:"block truncate text-xs text-gray-500 dark:text-gray-400 @4xl:hidden"},A.used," ",N.users.map(ne=>ne.name).join(", ")),N.note&&e("span",{className:`block truncate text-xs text-gray-500 dark:text-gray-400 ${n==="bin"?"@4xl:hidden":""}`},N.note))),n==="users"&&e("span",{className:"hidden @4xl:block min-w-0"},N.badge&&e(ob,{warn:N.warn,title:N.badgeTip},N.badge)),n==="bin"&&e("span",{className:"hidden @4xl:block truncate text-gray-500 dark:text-gray-400",title:N.note},N.note),n==="bin"&&e("span",{className:"hidden @4xl:block truncate text-gray-500 dark:text-gray-400"},N.by),e("span",{className:"text-right tabular-nums text-gray-600 dark:text-gray-300"},N.dir&&!N.size?"\u2014":fr(N.size||0)),e("span",{className:"hidden @xl:block truncate text-gray-500 dark:text-gray-400",title:rb(N.mtime,E)},Es(N.mtime,A,E)),n==="users"&&e("span",{className:"hidden @4xl:flex items-center gap-1.5 min-w-0"},N.users?e(nb,{users:N.users,w:A}):e("span",{className:"text-gray-400 dark:text-gray-500"},"\u2014")))}),U==="grid"&&fe.length>0&&e("div",{className:"grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 p-4"},fe.map(N=>{let Y=d.has(N.key);return e("div",{...vt(N),className:`group relative rounded-xl cursor-pointer select-none outline-none bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-blue-500 ${Y||ce===N.key?"ring-2 ring-blue-500":""}${N.dim?" opacity-50":""}`},ha(N,`absolute z-10 top-2 left-2 ${d.size?"":"opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"}`),e(xu,{row:N,kinds:b,big:!0}),e("span",{className:"block px-2.5 py-2 min-w-0"},e("span",{className:"block text-xs font-semibold wrap-anywhere text-gray-900 dark:text-white"},N.label||N.name),N.users&&N.users.length>0&&e("span",{className:"block text-[11px] wrap-anywhere text-gray-500 dark:text-gray-400"},A.used," ",N.users.map(ne=>ne.name).join(", ")),e("span",{className:"block truncate text-[11px] text-gray-500 dark:text-gray-400"},N.dir&&!N.size?Es(N.mtime,A,E):fr(N.size||0))))}))),Z)},Ls=({path:t,parent:a,onNavigate:r,locations:o=[],filter:n,onFilter:i,onSearch:s,placeholder:l,crumbs:c,words:d,className:u=""})=>{let m={...br,...d},p=c[0],g=o.filter(f=>f&&f.path);return e("div",{className:`flex flex-wrap items-center gap-2 ${u}`},e(z,{variant:"secondary",disabled:a==null,onClick:()=>r(a),title:m.up,"aria-label":m.up,className:"px-2! min-h-9"},e(S,{icon:"arrowUp",size:16})),e("div",{className:"flex-1 min-w-56 flex items-center gap-0.5 min-h-9 px-1.5 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 overflow-x-auto scrollbar-thin",title:t},g.length>1?e("select",{className:"shrink-0 max-w-48 truncate bg-transparent rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none cursor-pointer",value:g.some(f=>f.path===p.path)?p.path:"",onChange:f=>f.target.value&&r(f.target.value),"aria-label":m.location},!g.some(f=>f.path===p.path)&&e("option",{value:""},p.label),g.map(f=>e("option",{key:f.path,value:f.path},f.label))):e("button",{type:"button",className:"shrink-0 rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700",onClick:()=>r(p.path)},p.label),c.slice(1).map((f,h,b)=>e(k,{key:f.path},e(S,{icon:"chevronRight",size:14,className:"shrink-0 text-gray-400"}),e("button",{type:"button",className:`shrink-0 rounded-md px-1.5 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-700 ${h===b.length-1?"font-semibold text-gray-900 dark:text-white":"text-gray-600 dark:text-gray-300"}`,onClick:()=>r(f.path)},f.label)))),i&&e("div",{className:"relative w-full sm:w-56"},e(S,{icon:"search",size:15,className:"absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),e("input",{className:"w-full min-h-9 pl-8 pr-2 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500",value:n,placeholder:l||m.search,onInput:f=>i(f.target.value),onKeyDown:s?f=>{f.key==="Enter"&&s(f.target.value)}:void 0,"aria-label":l||m.search})))},Ds=sb;var lb=(t,a)=>t===a||String(t||"").startsWith(`${a}/`),cb=({sections:t,path:a,folders:r,onGo:o,onError:n,tick:i,words:s,add:l="Add",className:c=""})=>{let d={...br,...s},[u,m]=y({}),[p,g]=y({}),{onContextMenu:f,onLongPress:h,contextMenu:b}=Jr(),M=async $=>{try{let K=await r($);g(C=>({...C,[$]:K}))}catch(K){m(C=>({...C,[$]:!1})),n&&n(K.message)}},v=$=>{u[$]||M($),m(K=>({...K,[$]:!K[$]}))};G(()=>{Object.keys(u).forEach($=>u[$]&&M($))},[i]);let E=t.flatMap($=>$.rows),L=E.filter($=>!$.off&&lb(a,$.path)).sort(($,K)=>K.path.length-$.path.length)[0],A=t.filter($=>$.add),U=($,K,C)=>{let j=!!u[$.path],R=$.path===a||K===0&&$===L&&!j,F=$.menu?()=>$.menu($.path):null;return e(k,{key:$.path},e("div",{className:`relative flex items-center rounded-xl ${R?"bg-blue-500/12":$.off?"":"hover:bg-black/5 dark:hover:bg-white/5"}`,style:{paddingLeft:`${K*.8}rem`},...F?{onContextMenu:f(F),...h(F)}:{}},$.tree?e("button",{type:"button",className:"shrink-0 w-5 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white","aria-expanded":j?"true":"false","aria-label":j?d.close($.label):d.open($.label),onClick:()=>v($.path)},e(S,{icon:"chevronRight",size:13,className:`transition-transform ${j?"rotate-90":""}`})):e("span",{className:"shrink-0 w-5"}),e("button",{type:"button",disabled:$.off,title:$.title||$.path,"aria-current":R?"true":void 0,onClick:()=>o($.path),onKeyDown:ee=>{$.tree&&(ee.key==="ArrowRight"&&!j||ee.key==="ArrowLeft"&&j)&&(ee.preventDefault(),v($.path))},className:`flex-1 min-w-0 flex items-center gap-2.5 py-1.5 pr-2 text-left rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-default ${$.off?"opacity-50":""}`},e(S,{icon:$.icon||"folder",size:K?15:18,className:`shrink-0 ${K?"text-amber-600 dark:text-amber-400":"text-blue-600 dark:text-blue-400"}`}),e("span",{className:"flex-1 min-w-0"},e("span",{className:`block wrap-anywhere text-sm leading-tight ${K?"":"font-medium"} text-gray-900 dark:text-white`},$.label),$.sub&&e("span",{className:"block wrap-anywhere text-xs text-gray-500 dark:text-gray-400"},$.sub),$.pct!==void 0&&e("span",{className:"block h-1 mt-1 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden"},e("span",{className:`block h-full rounded-full ${$.pct>=95?"bg-red-500":$.pct>=85?"bg-amber-500":"bg-blue-500"}`,style:{width:`${Math.max(0,Math.min(100,$.pct))}%`}}))))),j&&(p[$.path]||[]).map(ee=>U({path:ee.path,label:ee.label,tree:ee.more,menu:C.folderMenu},K+1,C)),j&&p[$.path]&&p[$.path].length===0&&e("p",{className:"text-xs text-gray-500 dark:text-gray-400 py-1",style:{paddingLeft:`${K*.8+2.9}rem`}},d.none))};return e("div",{className:`min-w-0 ${c}`},e(ye,{flush:!0,overflow:"visible",className:"hidden @4xl:block self-start"},e("nav",{className:"p-2.5 flex flex-col gap-3","aria-label":d.places},t.filter($=>$.rows.length||$.add).map($=>e("div",{key:$.id,"data-places":$.id},($.label||$.add)&&e("div",{className:"flex items-center justify-between gap-2 pl-5 pr-1 min-h-7"},e("h3",{className:"text-xs font-semibold text-gray-500 dark:text-gray-400"},$.label),$.add&&e(z,{size:"xs",variant:"icon",title:$.add.label,"aria-label":$.add.label,onClick:$.add.run},e(S,{icon:"plus",size:14}))),$.rows.map(K=>U(K,0,$)))))),e("div",{className:"@4xl:hidden flex flex-wrap gap-2",role:"group","aria-label":d.places},E.filter($=>!$.off).map($=>{let K=$===L;return e("button",{key:$.path,type:"button",title:$.title||$.path,"aria-current":K?"true":void 0,onClick:()=>o($.path),...$.menu?{onContextMenu:f(()=>$.menu($.path)),...h(()=>$.menu($.path))}:{},className:`max-w-full min-w-0 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ${K?"bg-blue-500/15 text-blue-700 dark:text-blue-300":"panel text-gray-700 dark:text-gray-200"}`},e(S,{icon:$.icon||"folder",size:16,className:"shrink-0"}),e("span",{className:"truncate"},$.label))}),A.length===1&&e(z,{variant:"secondary",className:"shrink-0 self-center",title:A[0].add.label,"aria-label":A[0].add.label,onClick:A[0].add.run},e(S,{icon:"plus",size:16})),A.length>1&&e("span",{className:"shrink-0 self-center"},e(na,{label:l,icon:"plus",items:A.map($=>({label:$.add.label,onClick:$.add.run}))}))),b)},Os=cb;function Ps({accentKey:t="accentColor",darkKey:a="darkMode",glassKey:r="surfaceGlass",defaultAccent:o=Va,defaultGlass:n=!1,menuKey:i,defaultMenu:s=Pr}={}){let[l,c]=y(()=>vi(a)),[d,u]=y(()=>wi(t,o)),[m,p]=y(()=>{try{if(localStorage.getItem(r)===null)return n}catch{return n}return yi(r)});G(()=>{fi(l),Qe(a,l)},[l,a]),G(()=>{Or(d,o),Qe(t,d)},[d,t,o]),G(()=>{bi(m),Qe(r,m)},[m,r]);let[g,f]=y(()=>i?xi(i,s):"");return G(()=>{i&&(hi(g),Qe(i,g))},[g,i]),{dark:l,setDark:c,accent:d,setAccent:u,glass:m,setGlass:p,...i?{menu:g,setMenu:f}:null}}function Rs({key:t="wallpaper",pictureKey:a="wallpaperPicture",label:r="Your picture"}={}){let[o,n]=y(()=>Mc(t)),[i,s]=y(()=>$c(a)),l=B(null),c=m=>{n(m),Qe(t,m)},d=async m=>{try{let p=await Cc(m);s(p),c("custom"),Mi(a,p)||he("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(p){he(p&&p.message||"The picture could not be used.","info")}},u=o==="custom"&&!i?zr:o;return{id:u,current:qo(u,i,r),set:c,custom:i,customLabel:r,choose:()=>{l.current&&l.current.click()},drop:()=>{s(null),Mi(a,null),o==="custom"&&c(zr)},input:e("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var db=t=>{try{return localStorage.getItem(t)==="desktop"?"desktop":"classic"}catch{return"classic"}};function Bs({key:t="uiLayout",minWidth:a=1024}={}){let r=`(min-width: ${a}px)`,o=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(r).matches,[n,i]=y(()=>db(t)),[s,l]=y(o);return G(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(r),u=()=>l(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[r]),{current:n,set:d=>{let u=d==="desktop"?"desktop":"classic";i(u),Qe(t,u)},available:s}}function Is(t,a,r=!0,o=void 0){let n=B(t);n.current=t;let i=B(null),s=B(0),l=B(!1),c=B(null),d=B(!1);G(()=>{let u=++s.current,m=()=>s.current===u,p=()=>typeof document>"u"||!document.hidden,g=()=>{i.current&&(clearTimeout(i.current),i.current=null)},f=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await n.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,r&&(g(),p()&&(i.current=setTimeout(f,a)))}};c.current=f,g(),f();let h=()=>{if(m()){if(document.hidden){g();return}r&&!l.current&&(g(),f())}};return typeof document<"u"&&document.addEventListener("visibilitychange",h),()=>{m()&&(s.current+=1),g(),typeof document<"u"&&document.removeEventListener("visibilitychange",h)}},[a,r,o])}var ub=new URLSearchParams(location.search),zs=Number(ub.get("seed"))||Math.floor(Math.random()*1e6),Fs=zs>>>0,Mt=()=>{Fs=Fs+1831565813>>>0;let t=Fs;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296},se=(t,a)=>Math.floor(Mt()*(a-t+1))+t,Pa=t=>t[Math.floor(Mt()*t.length)],Ra=(t,a)=>[...t].sort(()=>Mt()-.5).slice(0,a),js=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],wu=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],pb=["Designer","Developer","Product lead","Writer","Researcher","Support"],mb=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],gb=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],fb=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],bb=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],Ws=()=>Pa(js),Ut=()=>Pa(wu),Us=()=>Pa(mb),Hs=()=>`${se(1,9)}.${se(0,20)}.${se(0,99)}`,$n=(t=3,a=97)=>se(t,a)/100,Sn=(t,a=5)=>`${t}-${String(se(0,10**a-1)).padStart(a,"0")}`,vu=t=>`${t.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,qs=()=>Array.from({length:32},()=>se(0,15).toString(16)).join(""),_n=()=>`${se(1,28)} ${Pa(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,Gs=()=>({name:`Project ${Ws()}`,owner:Ut(),members:se(4,24),city:Us(),id:Sn("PRJ",4),created:_n(),progress:$n(20,90),budget:$n(30,95),storage:$n(10,80),happiness:$n(60,98)}),Tn=t=>Ra(wu,t).map(a=>{let r=Mt(),o=r<.55?"success":r<.8?"warning":"default";return{name:a,role:Pa(pb),status:o,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[o]}}),Vs=t=>Ra(gb,t).map(a=>{let r=Mt(),o=r<.4?"success":r<.7?"info":r<.88?"warning":"error";return{title:a,owner:Ut(),due:_n(),status:o,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[o],done:o==="success"}}),No=t=>Ra(fb,t).map(([a,r])=>{let o=Mt(),n=o<.7?"success":o<.9?"info":"warning";return{name:`${a}.${r}`,type:r.toUpperCase(),size:`${(Mt()*40+.2).toFixed(1)} MB`,owner:Ut(),modified:_n(),status:n,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[n]}}),yu=t=>Ra(js,t).map(a=>{let r=se(8,40),o=se(0,r),n=Mt(),i=o===r?"success":n<.6?"info":n<.85?"warning":"error";return{name:`Project ${a}`,owner:Ut(),members:se(3,18),total:r,done:o,due:_n(),status:i,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[i]}}),Oa=(t,a,r,o)=>Math.max(r,Math.min(o,t+(Mt()-.5)*2*a)),hb=1024**3,Ks=t=>{if(!t){let a=["pool","backup","media"].slice(0,se(1,3)).map(r=>{let o=se(2,16)*512*hb,n=se(15,92);return{name:r,pct:n,free:o*(1-n/100)}});return{cpu:se(6,45),memory:se(35,78),storage:Math.round(a.reduce((r,o)=>r+o.pct,0)/a.length),temp:se(38,64),rx:se(20,900)*1024,tx:se(5,300)*1024,read:se(0,60)*1024*1024,write:se(0,20)*1024*1024,volumes:a}}return{...t,cpu:Math.round(Oa(t.cpu,9,1,100)),memory:Math.round(Oa(t.memory,2,5,99)),temp:Math.round(Oa(t.temp,2,30,90)),rx:Oa(t.rx,t.rx*.6,0,1e9),tx:Oa(t.tx,t.tx*.6,0,1e9),read:Oa(t.read,t.read*.7+1024,0,1e9),write:Oa(t.write,t.write*.7+1024,0,1e9)}},ku=t=>Ra([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],t).map(([a,r])=>({name:a,hint:r,on:Mt()<.6})),Ys=t=>Array.from({length:t},()=>({who:Ut(),text:`${Pa(bb)} ${Pa(js)}`,ago:`${se(1,59)} min ago`}));var xb=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],wb=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],vb=(t,a)=>{let[r,o,n]=t,i=300+a%5*120,s=(c,d,u)=>{let m=`M0 ${c}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${c-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${r}'/><stop offset='0.6' stop-color='${o}'/><stop offset='1' stop-color='${n}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${i}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${s(560,50,140)}' fill='${n}' opacity='0.55'/>
<path d='${s(650,40,90)}' fill='${n}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},yb=(t,a)=>{let o=Math.round(22050*a),n=new ArrayBuffer(44+o*2),i=new DataView(n),s=(l,c)=>[...c].forEach((d,u)=>i.setUint8(l+u,d.charCodeAt(0)));s(0,"RIFF"),i.setUint32(4,36+o*2,!0),s(8,"WAVE"),s(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,22050,!0),i.setUint32(28,22050*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),s(36,"data"),i.setUint32(40,o*2,!0);for(let l=0;l<o;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),u=t.reduce((m,p)=>m+Math.sin(2*Math.PI*p*c),0)/t.length;i.setInt16(44+l*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([n],{type:"audio/wav"}))},kb=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],Js=null,Cu=()=>{let t=Ra(xb.map((a,r)=>[a,r]),5).map(([a,r])=>({name:`${a}.svg`,kind:"image",url:vb(wb[r],se(1,40))}));return Js||(Js=kb.map(([a,r])=>({name:a,kind:"audio",url:yb(r,6)}))),[...t,...Js]};var Mu=new Set(["input","img","hr","br","meta","link"]),Nb=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Cb=new Set(["pre","textarea"]),w=(t,a,...r)=>({tag:t,attrs:a||{},kids:r.flat(1/0).filter(o=>o!=null&&o!==!1&&o!=="")}),st=t=>({raw:t}),$u=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),ga=t=>$u(t).replace(/"/g,"&quot;"),Mb=t=>Object.entries(t).filter(([,a])=>a!=null&&a!==!1).map(([a,r])=>r===!0?` ${a}`:` ${a}="${ga(r)}"`).join(""),Xs=t=>`<${t.tag}${Mb(t.attrs)}>`,An=t=>typeof t=="string"?$u(t):t.raw!=null?t.raw:Mu.has(t.tag)?Xs(t):`${Xs(t)}${t.kids.map(An).join("")}</${t.tag}>`,$b=t=>typeof t=="string"||t.raw!=null||Nb.has(t.tag),En=(t,a="",r=120)=>{let o=An(t);return typeof t=="string"||t.raw!=null||Mu.has(t.tag)||!t.kids.length||Cb.has(t.tag)||a.length+o.length<=r&&t.kids.every($b)?a+o:[a+Xs(t),...t.kids.map(n=>En(n,`${a}    `,r)),`${a}</${t.tag}>`].join(`
`)};var T=(t,a,r)=>({key:t,label:a,type:"text",...r}),ue=(t,a,r)=>({key:t,label:a,type:"textarea",...r}),me=(t,a,r,o)=>({key:t,label:a,type:"select",options:r,...o}),je=(t,a,r)=>({key:t,label:a,type:"toggle",...r}),mt=(t="icon",a="Icon",r)=>({key:t,label:a,type:"icon",...r}),Et=t=>String(t||"").split(`
`).map(a=>a.trim()).filter(Boolean),Co=t=>Et(t).map(a=>{let[r,o]=a.split("|").map(n=>n.trim());return{value:r,label:o||r}}),wt=(t,a,r="/api/stats")=>[T("source","Read from",{group:"backend",placeholder:r,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),T("field","Field of the answer",{group:"backend",placeholder:a,hint:t,show:o=>o.source}),me("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:o=>o.source})],gt=t=>({"data-source":t.source||null,"data-field":t.source&&t.field||null,"data-refresh":t.source&&t.refresh||null}),Sb=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],fa=(t="/api/status")=>[me("state","Status corner",Sb,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),T("stateSource","Status from",{group:"backend",placeholder:t,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),T("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),me("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],Qt=t=>t.state==="server"?{"data-oui-state":"","data-state-source":t.stateSource||null,"data-state-field":t.stateSource&&t.stateField||null,"data-state-refresh":t.stateSource&&t.stateRefresh||null}:{"data-oui-state":t.state||null},Mo=["button","badge","segmented","menu","bell"];var Su="h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, button, a, label, input, svg, summary, code, small, figure",Zs=t=>Object.fromEntries(Array.from(t.attributes).map(a=>[a.name,a.value])),_u=(t,a)=>{if(t.nodeType===3)return t.data;if(t.nodeType!==1)return null;let r=t.tagName.toLowerCase();if(r==="oui-slot"){let{name:i,tag:s="div",...l}=Zs(t);return a.slot(i,s,{...l,"data-oui-slot":i})}let o=Array.from(t.childNodes),n=o.some(i=>i.nodeType===3&&i.data.trim())||o.every(i=>i.nodeType===1&&/^(span|b|i|svg|img|small)$/i.test(i.tagName));return!t.querySelector("oui-slot")&&(r==="svg"||n)?st(t.outerHTML):w(r,Zs(t),o.map(i=>_u(i,a)))},Qs=t=>{let a=document.createElement("div");It(t,a);let r=a.cloneNode(!0);return It(null,a),r.firstElementChild||document.createElement("div")},Tu=(t,a,r={},o=null)=>{let n=Qs(t);o&&o(n);let i=/\boui-state-edge oui-state-(\w+)\b/.exec(n.className);i&&(n.className=n.className.replace(i[0],"").trim(),n.setAttribute("data-oui-state",i[1]));for(let u of[...n.matches(Su)?[n]:[],...n.querySelectorAll(Su)])u.classList.add("oui-r");let{class:s,...l}=Zs(n),c=a.attrs({class:`oui-part ${s||""}`.trim(),...l,...r}),d=Array.from(n.childNodes);return w(n.tagName.toLowerCase(),c,d.map(u=>_u(u,a)))};var Ce=t=>Et(t).map(a=>a.split("|").map(r=>r.trim())),Re=t=>t===""||t==null||!Number.isFinite(Number(t))?null:Number(t),_b={ok:"ok",run:"ok",good:"ok",warn:"warning",warning:"warning",error:"error",bad:"error",busy:"busy",off:"off",stop:"off",info:"info"},et=t=>_b[String(t||"").toLowerCase()],Tb={ok:"ok",warning:"warn",error:"error",busy:"busy",off:"stop"},Ab=t=>({warning:"warn",error:"bad"})[et(t)],Eb={ok:"success",success:"success",warn:"warning",warning:"warning",error:"error",info:"info"},Hu=t=>String(t||"").split(";").map(a=>a.trim()).filter(Boolean).map(a=>{let[r,o]=a.split("=").map(n=>n.trim());return{label:r,status:Eb[o],tone:o}}),Ln=t=>Hu(t).map(({label:a,status:r})=>({label:a,status:r})),ba=(t,a,r)=>t.source&&a?e("span",{"data-key":a},r):r,Au=t=>wt(`Where ${t} are in the answer, if they are not at its top.`,"status"),Ht="oui-slot",Dn=()=>e(Ht,{name:"actions",class:"oui-row"}),On={optional:!0,accepts:Mo,empty:"Buttons"},hr=(t,a)=>({empty:t,...a}),Pn="The state is ok, warn, error or off; empty for none.",el="opens is the name of a page.",Eu=(t,a)=>{t&&a&&(t.setAttribute("data-goto",a),t.classList.add("cursor-pointer"))},Lu=t=>Ce(t).map(([a,r,o,n,i])=>({name:a,kind:r==="ssd"||r==="nvme"?"ssd":"hdd",state:o==="free"?"unknown":et(o)||"unknown",free:o==="free",lines:String(n||"").split(",").map(s=>s.trim()).filter(Boolean),cache:i==="cache"})),Du="One a line: Name | hdd or ssd | state | 8 TB, 31 \xB0C | cache. The state is ok, warn, error, busy, off or free (dashed: not used yet). \u201Ccache\u201D puts it in a group of its own.",Ou=({list:t,word:a,label:r,end:o})=>{let n=t.filter(l=>!l.cache),i=t.filter(l=>l.cache),s=(l,c)=>e(pa,{key:c,name:l.name,kind:l.kind,state:l.state,free:l.free,lines:l.lines});return e("div",{className:`flex-1 min-w-0 basis-[19rem] flex flex-wrap items-start gap-x-3 gap-y-2 ${o?"sm:justify-end":""}`},n.length>0&&e(sr,{label:r,className:`flex-1 min-w-0 basis-[11rem] ${o?"sm:justify-end":""}`},n.map(s)),i.length>0&&e("div",{className:"max-w-full pl-3 border-l border-gray-200 dark:border-white/10"},e(sr,{label:a,className:"flex-nowrap!"},i.map(s)),e("p",{className:"text-center text-xs font-semibold text-gray-600 dark:text-gray-400"},a)))},Pu="absolute bg-blue-400 dark:bg-blue-600",Lb=({p:t})=>{let a=Ce(t.items),r=Math.ceil(a.length/2),o=[a.slice(0,r),a.slice(r)].filter(n=>n.length);return e("div",{role:"group","aria-label":t.label||void 0,className:"@container min-w-0 rounded-2xl p-3 bg-gray-100/60 dark:bg-white/[0.03]"},e("div",{className:"flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/80 dark:bg-white/10"},t.icon&&e("span",{className:"shrink-0 text-blue-600 dark:text-blue-400"},e(S,{icon:t.icon,size:20})),e("span",{className:"min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere"},t.label),t.note&&e("span",{className:"shrink-0 text-xs text-gray-500 dark:text-gray-400"},t.note)),e("div",{className:"flex flex-col items-stretch @min-[32rem]:flex-row @min-[32rem]:items-start @min-[32rem]:gap-2"},o.map((n,i)=>e("div",{key:i,className:"min-w-0 flex-1 @min-[32rem]:basis-0"},n.map(([s,l,c,d],u)=>{let m=i===0&&u===0,p=u===n.length-1,g=p&&i===0&&o.length>1,f=et(c);return e("div",{key:u,className:`relative pl-[34px] ${u?"pt-2":m?"pt-3.5":"pt-2 @min-[32rem]:pt-3.5"}`},e("span",{"aria-hidden":"true",className:`${Pu} left-[21px] top-0 w-0.5 ${g?`h-full ${u?"@min-[32rem]:h-[calc(50%+5px)]":"@min-[32rem]:h-[calc(50%+8px)]"}`:p?u?"h-[calc(50%+5px)]":m?"h-[calc(50%+8px)]":"h-[calc(50%+5px)] @min-[32rem]:h-[calc(50%+8px)]":"h-full"}`}),e("div",{className:"relative"},e("span",{"aria-hidden":"true",className:`${Pu} -left-[13px] top-[calc(50%-1px)] w-[13px] h-0.5`}),e("div",{"data-oui-state":Tb[f],className:"min-w-0 rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40"},l==="hdd"||l==="ssd"?e(Ct,{kind:l,state:f||"unknown",width:36}):l&&e(Nt,{icon:l}),e("span",{className:"min-w-0"},e("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},s),d&&e("span",{className:`mt-0.5 block text-xs ${f==="error"?"text-red-600 dark:text-red-400":f==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-600 dark:text-gray-400"}`},d)))))})))))},Rn={cpu:"left",graphics:"left",card:"left",port:"left",nvme:"left",memory:"right",drive:"right"},Db={cpu:"cpu",graphics:"igpu",card:"slot",port:"port",nvme:"nvme",memory:"ram",drive:"sata"},Ob={warning:"bg-amber-500/15 text-amber-700 dark:text-amber-400",error:"bg-red-500/15 text-red-700 dark:text-red-400"},Ru=({s:t,end:a})=>{let r=Hu(t);return r.length>0&&e("span",{className:`flex flex-wrap gap-1 ${a?"justify-end":""}`},r.map(o=>e("span",{key:o.label,className:`px-1.5 py-px rounded-md text-[11px] leading-4 font-medium tabular-nums whitespace-nowrap ${Ob[et(o.tone)]||"bg-gray-500/10 text-gray-700 dark:text-gray-200"}`},o.label)))},Pb=({p:t})=>{let a=Ce(t.items).map(([n,i,s])=>({place:Rn[n]?n:"card",name:i,pills:s})),r="text-[13px] leading-5 font-medium text-gray-900 dark:text-white",o=n=>e("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},Object.keys(Rn).filter(i=>Rn[i]===n&&a.some(s=>s.place===i)).map(i=>e("div",{key:i,className:"flex flex-col gap-1.5 min-w-0"},a.filter(s=>s.place===i).map((s,l)=>e("div",{key:l,"data-board-at":Db[i],className:`relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n==="left"?"items-end text-right self-end":"items-start text-left self-start"}`},e("span",{className:`max-w-full line-clamp-2 break-words ${r}`},s.name),e(Ru,{s:s.pills,end:n==="left"}))))));return e("div",{"data-board":!0,className:"@container min-w-0"},e("div",{"data-board-wide":!0,className:"w-full max-w-4xl mx-auto hidden @min-[36rem]:grid relative content-center gap-x-7 grid-cols-[minmax(0,1fr)_minmax(12rem,38%)_minmax(0,1fr)]"},o("left"),e("div",{"data-board-pic":!0,className:"relative w-full aspect-square self-center"},e(ar,null)),o("right"),e("svg",{"data-board-lines":!0,className:"absolute inset-0 w-full h-full pointer-events-none text-blue-500 dark:text-blue-400",fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"})),e("div",{className:"@min-[36rem]:hidden"},e("div",{className:"w-full max-w-56 aspect-square mx-auto"},e(ar,null)),e("ul",{className:"mt-3 divide-y divide-gray-200/70 dark:divide-white/[0.07]"},a.map((n,i)=>e("li",{key:i,className:"flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5"},e("span",{className:`min-w-0 wrap-anywhere ${r}`},n.name),e("span",{className:"ml-auto"},e(Ru,{s:n.pills,end:!0})))))))},Bu=t=>({id:t.id,...t.props}),tl=(t,a,r)=>({type:"button",role:"tab","aria-selected":String(a===0),"aria-controls":`tab-${t.id}`,tabindex:a?"-1":void 0,"data-tab-for":r.edit?t.id:void 0}),Iu=t=>[T("save",t),mt("icon","Its icon"),T("message","Says when sent",{hint:"In a toast at the foot of the screen; the dialog closes."}),T("url","Send to",{group:"backend",placeholder:"/api/users",hint:"The fields in the dialog go there as JSON, by their names. Empty: nothing is sent."}),me("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:a=>a.url})],Fu=T("name","Name",{hint:"A button with \u201COpen a dialog\u201D and this name opens it."}),Rb=({u:t})=>e("button",{type:"button","data-dialog-close":!0,title:t.t("Close"),"aria-label":t.t("Close"),className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200/70 dark:hover:bg-white/10"},e(S,{icon:"close",size:20})),zu=({p:t,u:a,wide:r,head:o,children:n,foot:i})=>{let s=a.edit?"section":"dialog";return e(s,{"data-dialog":t.name||"dialog","aria-label":t.title||void 0,className:`oui-dialog-box ${a.edit?"oui-dialog-shown":""} ${r?"oui-dialog-wide":""}`},e("form",{method:"dialog","data-action":t.url||void 0,"data-method":t.url?t.method:void 0,"data-success":t.message||void 0},e("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5"},e("h2",{className:"min-w-0 flex-1 text-base font-semibold text-gray-900 dark:text-white"},t.title),o,e(Rb,{u:a})),n,e("div",{className:"flex flex-wrap items-center justify-end gap-2 px-4 py-2.5 bg-black/[0.04] dark:bg-white/[0.04]"},i)))},xr=({name:t})=>t?e(S,{icon:t,size:16}):null,Bb=t=>Number(t)>99?"99+":t,ju=t=>Ce(t).map(([a,r,o,n])=>({text:a,when:r,tone:et(o)||"info",detail:n})),Ib=Object.keys(Da),Wu={accent:"bg-blue-500",green:"bg-green-500",amber:"bg-amber-500",violet:"bg-violet-500",cyan:"bg-cyan-500",grey:"bg-gray-400"},al={accent:"text-blue-500",green:"text-green-500",amber:"text-amber-500",red:"text-red-500",violet:"text-violet-500",cyan:"text-cyan-500"},Fb="group/pick relative block min-w-0 p-3 rounded-xl border border-transparent bg-gray-100/80 dark:bg-white/5 cursor-pointer transition-colors hover:bg-gray-200/70 dark:hover:bg-white/10 has-checked:border-blue-400 dark:has-checked:border-blue-600 has-checked:bg-blue-50 dark:has-checked:bg-blue-900/20 has-focus-visible:ring-2 has-focus-visible:ring-blue-500",rl=({children:t,name:a})=>e("div",{className:"min-w-0 flex flex-col items-center gap-1.5 text-center"},t,a&&e("span",{className:"max-w-full text-xs font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere"},a)),zb=({tone:t,children:a})=>e("span",{className:`-mt-1 text-xs tabular-nums ${t==="error"?"text-red-600 dark:text-red-400":t==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-500 dark:text-gray-400"}`},a),Uu="flex flex-wrap gap-x-6 gap-y-3",jb={statecard:{label:"State",icon:"shieldCheck",group:"Cards",hint:"The head of a page: how it is in one sentence, what is wrong, what puts it right",props:{state:"ok",title:"Everything is running",finding:"",so:"",note:"Last checked 2 minutes ago",icon:"",rings:`CPU | 12
Memory | 41
Storage | 63`,source:"",field:"",refresh:""},slots:{actions:On,body:hr("Drop figures under it",{optional:!0})},fields:[me("state","State",[["ok","Fine"],["warning","Needs a look"],["error","Something failed"],["busy","Busy"],["unknown","Could not be read"],["quiet","Nobody looks"]]),T("title","The sentence",{hint:"How it is, in plain words."}),T("finding","What is wrong",{placeholder:"Nothing",hint:"The worst finding, in its colour."}),T("so","What it means",{show:t=>t.finding}),T("note","A line under it",{show:t=>!t.finding}),mt("icon","Icon in place of the state\u2019s"),ue("rings","Rings",{mono:!0,hint:"Up to four, one a line: Label | percent | text in it | field."}),...wt("Where it is in the answer. It takes state, title, finding and so, and each ring its own field.","status","/api/status")],attrs:gt,view:(t,a)=>e(la,{state:t.state,icon:t.icon||void 0,title:ba(t,"title",t.title),finding:t.finding||t.source?{text:ba(t,"finding",t.finding),so:ba(t,"so",t.so),tone:t.state==="error"?"error":"warning"}:void 0,note:t.note,rings:Ce(t.rings).slice(0,4).map(([r,o,n,i],s)=>({key:i||`r${s}`,label:r,pct:Re(o),value:n||void 0,tone:Re(o)>=95?"text-red-500":Re(o)>=85?"text-amber-500":"text-blue-500"})),actions:a.has("actions")&&e(Dn,null)},a.has("body")&&e(Ht,{name:"body",class:"oui-stack"})),after:(t,a)=>{if(!a.source)return;if(!a.finding){let o={ok:"ok",warning:"warn",error:"error",busy:"busy",unknown:"warn",quiet:"stop"}[a.state];t.className=t.className.replace(/oui-state-(warn|error|ok|busy|stop)\b/,`oui-state-${o}`)}let r=t.querySelector(".w-14");if(r.dataset.look=a.state,!a.icon)for(let o of["ok","warning","error","busy","unknown","quiet"]){if(o===a.state)continue;let n=document.createElement("div");n.innerHTML=Wb(o),n.firstChild.dataset.look=o,n.firstChild.hidden=!0,r.before(n.firstChild)}}},sectioncard:{label:"Section",icon:"maximize",group:"Cards",hint:"A keyword, how it is at the right, and the picture under it",props:{title:"Storage",note:"",tone:"",chips:"",state:"",stateSource:"",stateField:"",stateRefresh:""},slots:{body:hr("Drop a picture or figures"),actions:On},fields:[T("title","Keyword"),T("note","Words at the right",{placeholder:"None",hint:"How it is, in one or two words."}),me("tone","Their colour",[["","Grey"],["ok","Green"],["warning","Amber"],["error","Red"]],{show:t=>t.note}),T("chips","Facts beside the title",{placeholder:"RAID 6; btrfs",hint:"Split by ; and joined into one pill."}),...fa()],attrs:t=>t.state?Qt(t):{},view:(t,a)=>e($a,{title:t.title,note:t.note||void 0,tone:t.tone||void 0,state:t.state==="server"?"":t.state||void 0,chips:t.chips?e(De,{joined:!0,small:!0,items:Ln(t.chips)}):void 0,actions:a.has("actions")&&e(Dn,null)},e(Ht,{name:"body",class:"oui-stack"}))},tabcard:{label:"Tabbed card",icon:"layers",group:"Cards",hint:"A card whose title band is its navigation",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],view:(t,a)=>{let r=a.blocks("body");return e("div",{className:"panel rounded-2xl overflow-hidden"},e("div",{role:"tablist","data-part-tabs":!0,className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${r.length||1}, minmax(0, 1fr))`}},r.map((o,n)=>{let i=Bu(o);return e("button",{key:o.id,...tl(o,n,a),className:`group/tab relative px-4 py-3 max-sm:px-3 flex items-center gap-3 text-left min-w-0 transition-colors hover:bg-white/60 dark:hover:bg-white/5 aria-selected:bg-white/80 dark:aria-selected:bg-gray-800/80 ${n?"border-l border-gray-200/80 dark:border-gray-700/70":""}`},i.icon&&e(it,{icon:i.icon,className:"max-sm:hidden opacity-70 group-aria-selected/tab:opacity-100"}),e("span",{className:"min-w-0"},e("span",{className:"block text-sm font-semibold truncate text-gray-600 dark:text-gray-300 group-aria-selected/tab:text-gray-900 dark:group-aria-selected/tab:text-white"},i.label),i.subtitle&&e("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),e("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400 opacity-0 group-aria-selected/tab:opacity-100"}))})),e(Ht,{name:"body",class:"oui-tabs-panels p-4"}))}},sidetabs:{label:"Side tabs",icon:"sidebarIcons",group:"Cards",hint:"A card with small tabs down its edge",props:{side:"right"},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[me("side","Tabs on the",[["right","Right"],["left","Left"]])],view:(t,a)=>{let r=t.side==="left";return e("div",{className:`flex max-sm:flex-col-reverse items-stretch ${r?"sm:flex-row-reverse":""}`},e("div",{className:"panel rounded-2xl min-w-0 flex-1"},e(Ht,{name:"body",class:"oui-tabs-panels p-4"})),e("div",{role:"tablist","data-part-tabs":!0,"aria-orientation":"vertical",className:"flex sm:flex-col gap-2 sm:gap-2.5 max-sm:px-4 sm:py-5"},a.blocks("body").map((o,n)=>{let i=Bu(o);return e("button",{key:o.id,...tl(o,n,a),title:i.label,"aria-label":i.label,className:`relative shrink-0 w-9 h-9 flex items-center justify-center transition-colors max-sm:rounded-t-xl ${r?"sm:rounded-l-xl":"sm:rounded-r-xl"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white aria-selected:bg-white dark:aria-selected:bg-gray-800 aria-selected:text-blue-600 dark:aria-selected:text-blue-400`},e(S,{icon:i.icon||"layers",size:16}),Number(i.count)>0&&e("span",{className:"absolute -top-1 right-0 min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center bg-blue-500 text-on-accent"},Bb(i.count)))})))}},fold:{label:"Fold",icon:"chevronRight",group:"Cards",hint:"A part of a list folded away until it is wanted",props:{title:"More",count:"3",badges:"",open:!1},slots:{body:hr("Drop what is folded away")},fields:[T("title","Caption"),T("count","How many it holds",{placeholder:"None"}),T("badges","In sight while closed",{placeholder:"1 update = info",hint:"Split by ; with a colour after =: success, warning, error or info."}),je("open","Open at first")],view:(t,a)=>e("details",{className:"group/fold",open:t.open||a.edit},e("summary",{className:"list-none [&::-webkit-details-marker]:hidden flex items-center gap-1.5 px-1 py-1.5 rounded-lg cursor-pointer text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"},e(S,{icon:"chevronRight",size:14,className:"shrink-0 transition-transform group-open/fold:rotate-90"}),e("span",{className:"min-w-0 truncate"},t.title),t.count&&e("span",{className:"font-normal tabular-nums"},t.count),t.badges&&e("span",{className:"ml-auto shrink-0 normal-case tracking-normal"},e(De,{items:Ln(t.badges)}))),e(Ht,{name:"body",class:"oui-stack pt-2"}))},things:{label:"Things",icon:"list",group:"Cards",hint:"Machines, users, jobs: a picture, a name and a line each",props:{items:`web-01 | server | 4 cores \xB7 8 GB | ok | VM | 
nightly copy | backup | Failed at 02:10 | error | |`,wide:!1},fields:[ue("items","Things",{rows:6,mono:!0,hint:`One a line: Name | icon | line under it | state | word at the right | opens. ${Pn} ${el}`}),je("wide","One a row",{hint:"Off: as many beside each other as fit."})],view:(t,a)=>e("div",{className:"grid content-start gap-2",style:{gridTemplateColumns:t.wide?"minmax(0, 1fr)":"repeat(auto-fit, minmax(min(100%, 15rem), 1fr))"}},Ce(t.items).map(([r,o,n,i,s,l],c)=>{let d=et(i);return e(jt,{key:c,icon:o||"package",label:r,note:n,tone:d==="error"?"error":d==="warning"?"warning":d==="ok"?"on":d==="off"?"off":"plain",noteTone:d==="error"||d==="warning"?d:void 0,dim:d==="off",onClick:a.page(l)?()=>{}:void 0,actions:s&&e(De,{small:!0,items:[{label:s}]})})})),after:(t,a,r)=>Ce(a.items).forEach((o,n)=>Eu(t.children[n].querySelector("button"),r.page(o[5])))},wired:{label:"Wired tiles",icon:"controller",group:"Cards",hint:"A controller with its drives, a switch with its devices: what hangs on what",props:{icon:"controller",label:"SATA controller",note:"4 drives",items:`Disk 1 | hdd | ok | 8 TB \xB7 31 \xB0C
Disk 2 | hdd | ok | 8 TB \xB7 32 \xB0C
Disk 3 | hdd | ok | 8 TB \xB7 31 \xB0C
Disk 4 | hdd | warn | 8 TB \xB7 52 \xB0C`},fields:[T("label","What they hang on"),T("note","A word beside it",{placeholder:"None"}),mt(),ue("items","Tiles",{rows:6,mono:!0,hint:"One a line: Name | hdd, ssd or an icon | state | facts. The state is ok, warn, error, busy or off: the tile\u2019s corner."})],view:t=>e(Lb,{p:t})},volume:{label:"Volume",icon:"database",group:"Cards",hint:"How full it is, what it is made of, and whether a drive may fail",props:{title:"data",chips:"RAID 6; btrfs",state:"ok",used:"56",free:"7 TB free",of:"of 16 TB",safe:"2 drives may fail.",guarded:!0,cacheWord:"SSD cache",drives:`Disk 1 | hdd | ok | 8 TB, 31 \xB0C
Disk 2 | hdd | ok | 8 TB, 32 \xB0C
Disk 3 | hdd | ok | 8 TB, 31 \xB0C
Disk 4 | hdd | ok | 8 TB, 33 \xB0C
SSD 1 | ssd | ok | 1 TB | cache`,source:"",field:"",refresh:"",stateSource:"",stateField:"",stateRefresh:""},slots:{actions:On,body:hr("Drop more under it",{optional:!0})},fields:[T("title","Name"),T("chips","Facts beside it",{placeholder:"RAID 6; btrfs",hint:"Split by ; and joined into one pill."}),...fa(),T("used","Percent used",{placeholder:"0\u2013100"}),T("free","What is free"),T("of","Of how much"),ue("drives","Drives",{rows:6,mono:!0,hint:Du}),T("cacheWord","Word under the cache drives"),T("safe","What may fail",{placeholder:"None"}),je("guarded","It is protected",{hint:"A green shield before the line; off, a grey mark."}),...wt("Where it is in the answer. It takes used (a percent), free and of.","volumes.data","/api/storage")],attrs:t=>({...gt(t),...t.state?Qt(t):{}}),view:(t,a)=>{let r=Re(t.used);return e($a,{fill:!0,title:t.title,chips:t.chips?e(De,{joined:!0,small:!0,items:Ln(t.chips)}):void 0,state:t.state==="server"?"":t.state||void 0,actions:a.has("actions")&&e(Dn,null)},e("div",{className:"flex-1 flex flex-wrap items-center gap-x-6 gap-y-4"},e("div",{className:"shrink-0 flex items-center gap-4"},e("div",{"data-ring":"used"},e(qe,{size:92,pct:r,value:r==null?"\u2014":`${Math.round(r)}%`,tone:r>=95?"text-red-500":r>=85?"text-amber-500":"text-blue-500"})),e("div",null,e("div",{className:"text-lg font-bold leading-tight text-gray-900 dark:text-white"},ba(t,"free",t.free)),t.of&&e("div",{className:"mt-0.5 text-xs text-gray-500 dark:text-gray-400"},ba(t,"of",t.of)))),e(Ou,{list:Lu(t.drives),word:t.cacheWord,label:t.title,end:!0})),t.safe&&e("p",{className:"mt-3 flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300"},e("span",{className:t.guarded?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"},e(S,{icon:t.guarded?"shieldCheck":"info",size:14})),e("span",null,t.safe)),a.has("body")&&e(Ht,{name:"body",class:"oui-stack mt-3"}))}},empty:{label:"Empty page",icon:"folderOpen",group:"Cards",hint:"What a page shows before there is anything on it, with the first step",props:{drawing:"folders",title:"No backups yet",text:"A backup keeps a second copy somewhere else."},slots:{actions:On},fields:[me("drawing","Drawing",xo.map(t=>[t,t])),T("title","What it says"),ue("text","A line under it")],view:(t,a)=>e("div",null,e(gr,{picture:e(ma,{name:t.drawing,width:150}),title:t.title,action:a.has("actions")&&e(Dn,null)},t.text))},dialog:{label:"Dialog",icon:"restoreWindow",group:"Cards",hint:"Opened by a button; its button at the bottom sends the fields in it",props:{name:"dialog",title:"New user",save:"Save",icon:"check",message:"Saved.",url:"",method:"POST"},slots:{body:hr("Drop fields in the dialog",{rejects:["form","dialog","stepdialog"]})},fields:[Fu,T("title","Title"),...Iu("Button")],view:(t,a)=>e(zu,{p:t,u:a,foot:e("button",{type:"submit",className:"oui-btn oui-btn-primary"},e(xr,{name:t.icon}),t.save||"Save")},e(Ht,{name:"body",class:"oui-stack px-4 py-3"}))},stepdialog:{label:"Step dialog",icon:"rocket",group:"Cards",hint:"Something set up in two to four steps, the last one an overview",props:{name:"setup",title:"New volume",save:"Create",icon:"check",message:"Created.",url:"",method:"POST"},slots:{body:{accepts:["step"],empty:"Drop steps here"}},fields:[Fu,T("title","Title"),...Iu("Button of the last step")],view:(t,a)=>{let r=a.blocks("body");return e(zu,{p:t,u:a,wide:!0,head:e("ol",{role:"tablist","aria-label":a.t("Steps"),"data-part-steps":!0,className:"flex items-center gap-2 text-xs"},r.map((o,n)=>e("li",{key:o.id,role:"presentation",className:"flex items-center gap-2 max-sm:has-aria-[selected=false]:hidden"},e("button",{...tl(o,n,a),className:"group/step flex items-center gap-1.5 rounded-lg px-1 -mx-1 py-0.5 text-gray-500 dark:text-gray-400 aria-selected:text-gray-900 dark:aria-selected:text-white aria-selected:font-semibold"},e("span",{className:"w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold bg-gray-200 dark:bg-white/10 group-data-done/step:bg-green-600! group-data-done/step:text-white group-aria-selected/step:bg-blue-500! group-aria-selected/step:text-on-accent"},n+1),e("span",{className:"whitespace-nowrap"},o.props.label)),n<r.length-1&&e("span",{"aria-hidden":"true",className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden"})))),foot:e(k,null,e("button",{type:"button","data-step-back":!0,hidden:!0,className:"oui-btn mr-auto"},e(xr,{name:"chevronLeft"}),a.t("Back")),e("button",{type:"button","data-step-next":!0,hidden:r.length<2,className:"oui-btn oui-btn-primary"},e(xr,{name:"chevronRight"}),a.t("Next")),e("button",{type:"submit",hidden:r.length>1,className:"oui-btn oui-btn-primary"},e(xr,{name:t.icon}),t.save||"Save"))},e(Ht,{name:"body",class:"oui-tabs-panels px-4 py-3"}))}},step:{label:"Step",icon:"chevronRight",group:"Cards",hint:"One step of a step dialog",onlyIn:"stepdialog",props:{label:"Step"},slots:{body:hr("Drop what this step asks",{rejects:["form","dialog","stepdialog"]})},fields:[T("label","Name",{hint:"One or two words, in the row of steps."})],view:(t,a)=>e("div",{id:`tab-${a.id}`,role:"group","aria-label":t.label||void 0,hidden:a.index>0},e(Ht,{name:"body",class:"oui-stack"}))},review:{label:"Overview list",icon:"success",group:"Cards",hint:"What was chosen, each line with a pencil back to its step",props:{items:`Name | data | 1
Protection | RAID 6 | 2
Drives | 4 \xD7 8 TB | 1`},fields:[ue("items","Lines",{rows:5,mono:!0,hint:"One a line: Label | value | number of the step the pencil goes to. A value like {name} shows what was entered in the field of that name."})],view:(t,a)=>e(bo,{editLabel:a.t("Change"),onEdit:()=>{},rows:Ce(t.items).map(([r,o,n])=>{let i=/^\{([\w-]+)\}$/.exec(o||"");return{label:r,value:i?e("span",{"data-entered":i[1]},"\u2026"):o,step:Re(n)==null?void 0:Re(n)}})}),after:(t,a)=>{let r=Ce(a.items).map(o=>Re(o[2])).filter(o=>o!=null);t.querySelectorAll("button").forEach((o,n)=>o.setAttribute("data-step-to",r[n]))}},drives:{label:"Drives",icon:"hardDrive",group:"Pictures",hint:"Drives as pictures, each with its state; an SSD cache beside them",props:{items:`Disk 1 | hdd | ok | 8 TB, 31 \xB0C
Disk 2 | hdd | error | 8 TB, 34 \xB0C
SSD 1 | ssd | ok | 1 TB | cache
Disk 3 | hdd | free | 4 TB`,cacheWord:"SSD cache"},fields:[ue("items","Drives",{rows:6,mono:!0,hint:Du}),T("cacheWord","Word under the cache drives")],view:t=>e(Ou,{list:Lu(t.items),word:t.cacheWord})},raidrow:{label:"Drive layout",icon:"layers",group:"Pictures",hint:"How data and protection are spread over drives",props:{drives:"4",kind:"one",legend:!0},fields:[T("drives","Drives"),me("kind","Protection",[["none","None: data on all"],["one","One drive may fail"],["two","Two drives may fail"],["pairs","Pairs"],["mirror","Every drive the same"],["chain","Joined end to end"],["apart","Each on its own"]]),je("legend","What the colours are")],view:(t,a)=>{let r={one:{parity:1},two:{parity:2},pairs:{copies:2},mirror:{copies:"all"},chain:{how:"chain"},apart:{how:"apart"}}[t.kind]||{};return e("div",{className:"space-y-2"},e(wo,{drives:Math.max(1,Math.min(64,Re(t.drives)||1)),...r}),t.legend&&e(vo,{data:a.t("Your data"),safe:a.t("Protection")}))}},board:{label:"Mainboard",icon:"cpu",group:"Pictures",hint:"What sits where in a computer, with its readings",props:{items:`cpu | 8-core processor | 3.2 GHz; 48 \xB0C
graphics | Built-in graphics | Standby
card | Network card 10 GbE | 10 Gb/s
port | Network 2.5 GbE | 2.5 Gb/s
nvme | NVMe SSD 1 TB | 41 \xB0C
memory | DDR5 4800 | 32 GB
drive | Disk 1 | 8 TB; 31 \xB0C
drive | Disk 2 | 8 TB; 55 \xB0C = warn`},fields:[ue("items","Devices",{rows:8,mono:!0,hint:`One a line: place | name | readings split by ; (a colour after =: warn or error). The place is ${Object.keys(Rn).join(", ")}.`})],view:t=>e(Pb,{p:t})},waymap:{label:"Way map",icon:"network",group:"Pictures",hint:"Who is connected with whom, read from left to right",props:{items:`1 | Internet | globe | connected
2 | This server | server | 192.0.2.10 | | self
3 | Laptop | monitor | 192.0.2.21
3 | Phone | smartphone | 192.0.2.22
3 | Printer | resources | not reachable | error`,links:`Internet > This server
This server > Laptop
This server > Phone
This server > Printer | error`},fields:[ue("items","Points",{rows:6,mono:!0,hint:`One a line: column | name | icon | line under it | state | self. ${Pn} self marks this app.`}),ue("links","Lines",{rows:5,mono:!0,hint:"One a line: from > to | state. The state is ok, warn, error, busy or off (dashed)."})],view:t=>{let a=Ce(t.items).map(([o,n,i,s,l,c])=>({col:Re(o)||1,id:n,label:n,icon:i||"server",detail:s,state:et(l),detailTone:["warning","error"].includes(et(l))?et(l):void 0,self:c==="self"})),r=[...new Set(a.map(o=>o.col))].sort((o,n)=>o-n).map(o=>a.filter(n=>n.col===o));return e("div",{className:"@container min-w-0"},e(io,{columns:r}))},after:(t,a)=>{let r=t.firstElementChild;r&&r.setAttribute("data-way-links",JSON.stringify(Ce(a.links).map(([o,n])=>{let[i,s]=o.split(">").map(l=>l.trim());return{from:i,to:s,state:et(n)||"ok"}}).filter(o=>o.from&&o.to)))}},path:{label:"Path",icon:"link",group:"Pictures",hint:"Internet, router, this device: where a connection breaks",props:{items:`Internet | globe | ok | connected
Router | router | ok | 192.0.2.1
Server | server | ok | 192.0.2.10 | 2.5 Gb/s | self`,hint:"",tone:"warning"},fields:[ue("items","Points",{rows:5,mono:!0,hint:`One a line: Name | icon | state | line under it | on the line before it | self. ${Pn} The state is also that of the line before the point.`}),T("hint","A sentence under it",{placeholder:"None",hint:"What to do where it breaks."}),me("tone","Its colour",[["","Grey"],["warning","Amber"],["error","Red"]],{show:t=>t.hint})],view:t=>e("div",{className:"@container min-w-0"},e(ua,{large:!0,points:Ce(t.items).map(([a,r,o,n,i,s],l)=>({id:`p${l}`,label:a,icon:r||"server",state:et(o)||"unknown",detail:n,note:i,self:s==="self"}))}),t.hint&&e("p",{className:`mt-2 text-center text-xs ${t.tone==="error"?"text-red-600 dark:text-red-400":t.tone==="warning"?"text-amber-700 dark:text-amber-400":"text-gray-500 dark:text-gray-400"}`},t.hint))},apps:{label:"App tiles",icon:"apps",group:"Pictures",hint:"Apps as on a phone\u2019s home screen",props:{items:`Photos | image | ok
Music | music | ok
Backup | backup | warn | Update
Chat | chat | off
Add | plus | add`},fields:[ue("items","Apps",{rows:6,mono:!0,hint:`One a line: Name | icon or address of a picture | state | short note | opens. ${Pn} \u201Cadd\u201D is the dashed place for a new one. ${el}`})],view:(t,a)=>e("div",{className:"@container min-w-0"},e(oo,null,Ce(t.items).map(([r,o,n,i,s],l)=>{let c=/[/.]/.test(o||"");return e(no,{key:l,label:r,icon:c?void 0:o||"package",image:c?o:void 0,dashed:n==="add",state:et(n),note:i,noteTone:"warning",onClick:a.page(s)?()=>{}:void 0})}))),after:(t,a,r)=>Ce(a.items).forEach((o,n)=>Eu(t.firstElementChild.children[n],r.page(o[4])))},machine:{label:"Machine",icon:"monitor",group:"Pictures",hint:"A machine as the screen it has, by its state",props:{state:"run",os:"",name:"",width:"190"},fields:[me("state","State",[["run","Running"],["pause","Paused"],["busy","Starting"],["error","Failed"],["off","Off"]]),me("os","On its screen",[["","Text"],["windows","Windows"],["linux","A prompt"]],{show:t=>t.state==="run"}),T("name","Name under it",{placeholder:"None"}),me("width","Size",[["120","Small"],["190","Medium"],["260","Large"]])],view:t=>e(rl,{name:t.name},e(Ea,{state:t.state,os:t.os,width:Re(t.width)||190}))},graphics:{label:"Graphics card",icon:"gpu",group:"Pictures",hint:"A card with its fans, or graphics inside the processor",props:{kind:"card",fans:"2",name:"",dim:!1},fields:[me("kind","It is",[["card","A card"],["chip","Inside the processor"]]),me("fans","Fans",[["1","One"],["2","Two"]],{show:t=>t.kind==="card"}),T("name","Name under it",{placeholder:"None"}),je("dim","Not in use")],view:t=>e(rl,{name:t.name},t.kind==="chip"?e(uo,{dim:t.dim}):e(co,{fans:t.fans==="1"?1:2,dim:t.dim}))},fans:{label:"Fans",icon:"fan",group:"Pictures",hint:"Fans that turn as fast as they do",props:{items:`CPU | 1240
Front | 820
Rear | 0 | error`},fields:[ue("items","Fans",{mono:!0,hint:"One a line: Name | turns a minute | state. No figure: no reading. The state is ok, warn, error or off."})],view:t=>e("div",{className:Uu},Ce(t.items).map(([a,r,o],n)=>e(rl,{key:n,name:a},e(_a,{rpm:r,state:et(o)}),e("span",{className:"order-last"},e(zb,{tone:et(o)},r?`${r} rpm`:"\u2014")))))},thermos:{label:"Thermometers",icon:"thermometer",group:"Pictures",hint:"Temperatures, filled by how hot",props:{items:`CPU | 48
Drives | 34
Board | 71 | warn`},fields:[ue("items","Temperatures",{mono:!0,hint:"One a line: Name | \xB0C | state. No figure: no reading. The state is ok, warn or error."})],view:t=>e("div",{className:Uu},Ce(t.items).map(([a,r,o],n)=>e("div",{key:n,className:"flex items-center gap-2"},e(Aa,{celsius:r,state:et(o)}),e("span",null,e("span",{className:"block text-lg font-bold leading-tight tabular-nums text-gray-900 dark:text-white"},r?`${r} \xB0C`:"\u2014"),e("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},a)))))},drawing:{label:"Drawing",icon:"edit",group:"Pictures",hint:"A small line drawing that says what something does",props:{name:"bridge",width:"120"},fields:[me("name","Drawing",xo.map(t=>[t,t])),me("width","Size",[["84","Small"],["120","Medium"],["200","Large"]])],view:t=>e("div",null,e(ma,{name:t.name,width:Re(t.width)||120}))},figures:{label:"Figures",icon:"trend",group:"Data",hint:"Several values in a row, large, their names under them",props:{items:`Running | 4
Stopped | 1
Cores | 12 | of 16
Hottest | 61 \xB0C | Disk 4 | warn`,source:"",field:"",refresh:""},fields:[ue("items","Figures",{rows:5,mono:!0,hint:"One a line: Name | value | second line | state | field. The state is ok, warn or error."}),...Au("the fields")],attrs:gt,view:t=>e(Ta,{items:Ce(t.items).map(([a,r,o,n,i])=>({label:a,value:ba(t,i,r),sub:o,tone:{ok:"ok",warning:"warn",error:"bad"}[et(n)]}))})},facts:{label:"Facts",icon:"info",group:"Data",hint:"Exact values as name and value, in one or two columns",props:{title:"",items:`Model | Example 4-bay
IPv4 | 192.0.2.10
MAC | 02:00:5e:00:53:01
Uptime | 12 days`,source:"",field:"",refresh:""},fields:[T("title","Heading",{placeholder:"None"}),ue("items","Facts",{rows:5,mono:!0,hint:"One a line: Name | value | state | field. The state is warn or error."}),...Au("the fields")],attrs:gt,view:t=>e(Sa,{title:t.title||void 0,items:Ce(t.items).map(([a,r,o,n])=>[a,ba(t,n,r),{tone:Ab(o)}])})},facttile:{label:"Fact tile",icon:"cores",group:"Data",hint:"One value with its icon and short facts beside it",props:{icon:"cpu",caption:"Processor",value:"8 cores",pills:"3.2 GHz; 48 \xB0C",source:"",field:"",refresh:""},fields:[mt(),T("caption","Caption"),T("value","Value"),T("pills","Beside it",{placeholder:"3.2 GHz; 48 \xB0C = warn",hint:"Split by ; with a colour after =."}),...wt("Which field holds the value, a.b for one inside another.","cpu.cores")],attrs:gt,view:t=>e(Xr,{icon:t.icon||"info",caption:t.caption,value:ba(t,".",t.value),pills:t.pills?Ln(t.pills):void 0,wrap:!0})},usage:{label:"Usage",icon:"memory",group:"Data",hint:"What a memory is made of: a bar and its figures",props:{total:"32",items:`Used | 12.4 GB | 12.4 | accent | large
Cache | 9.1 GB | 9.1 | violet
Free | 10.5 GB | | | large`},fields:[T("total","The whole bar",{hint:"In the unit of the parts below."}),ue("items","Parts",{rows:5,mono:!0,hint:`One a line: Name | what it says | its share of the bar | colour | large. The colour is ${Object.keys(Wu).join(", ")}.`})],view:t=>e(lo,{total:Re(t.total)||0,items:Ce(t.items).map(([a,r,o,n,i],s)=>({id:`u${s}`,label:a,text:r,value:Re(o)||0,tone:Wu[n],large:i==="large"}))})},shares:{label:"Shares",icon:"swap",group:"Data",hint:"A whole and who has how much of it",props:{total:"32",items:`web-01 | 8 | 8 GB
db-01 | 12 | 12 GB`,rest:"Free | 12 GB"},fields:[T("total","The whole",{placeholder:"The parts together"}),ue("items","Parts",{rows:5,mono:!0,hint:"One a line: Name | number | what it says."}),T("rest","What is left",{placeholder:"Free | 12 GB"})],view:t=>{let[a,r]=String(t.rest||"").split("|").map(o=>o.trim());return e(so,{total:Re(t.total),items:Ce(t.items).map(([o,n,i],s)=>({id:`s${s}`,label:o,value:Re(n)||0,text:i||n,hue:da[s%da.length]})),rest:a?{label:a,text:r}:void 0})}},capacity:{label:"Capacity bar",icon:"storage",group:"Data",hint:"What of the space is yours and what protects it",props:{items:`Usable | 16 | 16 TB | use
Protection | 16 | 16 TB | safe`,note:""},fields:[ue("items","Parts",{mono:!0,hint:"One a line: Name | number | what it says | use, safe or idle."}),T("note","A word after them",{placeholder:"None"})],view:t=>e(yo,{note:t.note||void 0,parts:Ce(t.items).map(([a,r,o,n],i)=>({id:`c${i}`,label:a,value:Re(r)||0,text:o||r,tone:n}))})},cores:{label:"Core bars",icon:"cores",group:"Data",hint:"The threads of a processor as bars",props:{items:`P-cores | 34 12 71 8 22 95 14 40
E-cores | 10 6 off 4`},fields:[ue("items","Bars",{mono:!0,hint:"One group a line: Name | percents split by spaces. off is an empty frame."})],view:t=>{let a=0;return e(ro,{cores:Ce(t.items).flatMap(r=>(r.length>1?r[1]:r[0]).split(/[\s,]+/).filter(Boolean).map(o=>({id:a++,kind:r.length>1?r[0]:"",off:o==="off",pct:Re(o)})))})}},spark:{label:"Trend line",icon:"activity",group:"Data",hint:"How a value has moved, with the value beside it",props:{label:"Received",value:"48 MB/s",items:`accent | 4 6 5 9 12 10 18 26 22 31 44 40 48
green | 2 3 2 4 4 5 7 6 9 8 11 10 12`,height:"44"},fields:[T("label","Label",{placeholder:"None"}),T("value","Value now",{placeholder:"None"}),ue("items","Lines",{mono:!0,hint:`One a line: colour | readings split by spaces. The colour is ${Object.keys(al).join(", ")}.`}),me("height","Height",[["44","Low"],["80","Medium"],["140","Tall"]])],view:t=>{let a=Ce(t.items).map(([r,o],n)=>({key:n,tone:al[r]||al.accent,values:String(o||"").split(/[\s,]+/).filter(Boolean).map(Re)}));return e("div",{className:"min-w-0"},(t.label||t.value)&&e("div",{className:"mb-1 flex items-baseline justify-between gap-3"},e("span",{className:"text-xs text-gray-500 dark:text-gray-400"},t.label),e("span",{className:"text-sm font-semibold tabular-nums text-gray-900 dark:text-white"},t.value)),e(to,{series:a,height:Re(t.height)||44,points:Math.max(2,...a.map(r=>r.values.length)),label:t.label||void 0}))}},levels:{label:"Speed marks",icon:"speedtest",group:"Data",hint:"How fast something is, as ++ to \u2212\u2212",props:{items:`Read | 2
Write | -1`,legend:!1,lead:""},fields:[ue("items","Marks",{mono:!0,hint:"One a line: Name | from 2 (very fast) to -2 (slow)."}),je("legend","Explain the marks"),T("lead","Compared with",{show:t=>t.legend,placeholder:"Compared with one drive"})],view:(t,a)=>{let r=["very fast","fast","normal","slower","slow"].map(a.t);return e("div",{className:"space-y-2"},e("div",null,e(pr,{words:r,items:Ce(t.items).map(([o,n])=>({label:o,level:Math.max(-2,Math.min(2,Math.round(Re(n)||0)))}))})),t.legend&&e(ur,{words:r,lead:t.lead||void 0}))}},timeline:{label:"Timeline",icon:"history",group:"Data",hint:"What happened, the newest first",props:{items:`Backup finished | 10 min ago | ok | 42 GB copied
Photos updated | 1 h ago | info
Disk 4 is warm | 3 h ago | warn`},fields:[ue("items","Entries",{rows:6,mono:!0,hint:"One a line: Words | when | state | second line. The state is ok, warn, error, off or info."})],view:t=>e(ca,{items:ju(t.items)})},canlist:{label:"Can and cannot",icon:"check",group:"Data",hint:"What something can do, one line each",props:{items:`yes | H.264 video | Plays everywhere | GPU
no | AV1 video | | CPU, slower
look | Remote access | Needs a certificate |`},fields:[ue("items","Lines",{rows:5,mono:!0,hint:"One a line: yes, no, look or unknown | what | line under it | word at the right."})],view:t=>e(fo,{items:Ce(t.items).map(([a,r,o,n],i)=>({id:`n${i}`,ok:a==="yes"?!0:a==="unknown"?null:!1,bad:a==="look",label:r,note:o,word:n}))})},files:{label:"File list",icon:"folder",group:"Data",hint:"A folder with its files, tinted by what they are",props:{items:`Photos | folder | | Yesterday
Handbook.pdf | pdf | 2.4 MB | 12 May
Holiday.mp4 | video | 1.1 GB | 3 May`},fields:[ue("items","Files",{rows:6,mono:!0,hint:`One a line: Name | kind | size | changed. The kind is ${Ib.join(", ")}.`})],view:(t,a)=>{let r="grid gap-x-4 items-center px-1 grid-cols-[minmax(0,1fr)_5rem] @md:grid-cols-[minmax(0,1fr)_5rem_7rem]";return e("div",{className:"@container min-w-0"},e("div",{className:`${r} pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`},e("span",{className:"pl-11"},a.t("Name")),e("span",{className:"text-right"},a.t("Size")),e("span",{className:"hidden @md:block"},a.t("Changed"))),Ce(t.items).map(([o,n,i,s],l)=>{let c=Da[n]||Da.other;return e("div",{key:l,className:`${r} py-1.5 text-sm border-b border-gray-100 dark:border-white/5`},e("span",{className:"flex items-center gap-3 min-w-0"},e("span",{className:`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${c.tone}`},e(S,{icon:c.icon,size:16})),e("span",{className:"min-w-0 truncate text-gray-800 dark:text-gray-200"},o)),e("span",{className:"text-right tabular-nums text-gray-600 dark:text-gray-300"},i||"\u2014"),e("span",{className:"hidden @md:block truncate text-gray-500 dark:text-gray-400"},s||"\u2014"))}))}},copyfield:{label:"Copy field",icon:"copy",group:"Data",hint:"A value with a button that copies it",props:{label:"Address",value:"https://server.example"},fields:[T("label","Label"),T("value","Value")],view:(t,a)=>e(mr,{label:t.label,value:t.value||" ",copyLabel:a.t("Copy")}),after:(t,a,r)=>{Object.assign(t.dataset,{copied:r.t("Copied"),copyFailed:r.t("Press Ctrl+C")}),t.querySelectorAll("button").forEach(o=>o.setAttribute("data-copy",a.value))}},secret:{label:"Covered value",icon:"eye",group:"Data",hint:"A serial number or a key: dots until it is asked for",props:{label:"Serial",value:"EXAMPLE-0001"},fields:[T("label","Label"),T("value","Value",{hint:"It is in the file as text: this keeps it off the screen, not out of the page."})],view:(t,a)=>e("div",{className:"flex items-baseline justify-between gap-3 text-sm"},t.label&&e("span",{className:"text-gray-600 dark:text-gray-400"},t.label),e("span",{className:"min-w-0 text-gray-900 dark:text-white"},e(rr,{value:t.value||" ",what:t.label,showLabel:a.t("Show"),hideLabel:a.t("Hide")}))),after:(t,a,r)=>Object.assign(t.querySelector("[data-secret]").dataset,{value:a.value,show:r.t("Show"),hide:r.t("Hide"),what:a.label||""})},choicecards:{label:"Choice cards",icon:"success",group:"Forms",hint:"One of a few, each with a drawing and a sentence",props:{label:"Kind of network",name:"network",value:"bridge",min:"180",items:`bridge | At home | bridge | Reachable by every device | Recommended
nat | Behind this server | nat | Goes out, nobody comes in
isolated | On its own | isolated | Only among themselves`},fields:[T("label","Label"),T("name","Name",{hint:"What the server gets it as."}),ue("items","Choices",{rows:6,mono:!0,hint:"One a line: value | name | drawing | sentence | badge. The drawings are those of the \u201CDrawing\u201D element."}),T("value","Picked at first",{hint:"The value of a choice."}),me("min","Narrowest card",[["140","Small"],["180","Medium"],["260","Large"]])],view:t=>e("div",{role:"radiogroup","aria-label":t.label||void 0},t.label&&e("div",{className:"mb-2 text-sm font-semibold text-gray-900 dark:text-white"},t.label),e("div",{className:"grid gap-2.5",style:{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${Re(t.min)||180}px), 1fr))`}},Ce(t.items).map(([a,r,o,n,i])=>e("label",{key:a,className:Fb},e("input",{type:"radio",name:t.name||void 0,value:a,defaultChecked:a===t.value,className:"sr-only!"}),xo.includes(o)&&e("span",{className:"block mb-2 -ml-1"},e(ma,{name:o})),e("span",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},e("span",{className:"text-sm font-semibold text-gray-900 dark:text-white"},r||a),i&&e(De,{small:!0,items:[{label:i,status:"info"}]})),n&&e("span",{className:"mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-300"},n)))))},switchtile:{label:"Switch tile",icon:"power",group:"Forms",hint:"A thing that is on or off, with its picture",props:{icon:"wifi",label:"Wireless",note:"Two devices are connected",name:"wifi",checked:!0},fields:[mt(),T("label","Name of the thing"),T("note","Line under it",{placeholder:"None"}),T("name","Name",{hint:"The server gets true or false."}),je("checked","On at first")],view:t=>e("label",{className:"group/sw rounded-xl bg-gray-100/70 dark:bg-white/[0.04] p-3 min-w-0 flex items-center gap-3 cursor-pointer"},e("span",{className:"grid place-items-center shrink-0 w-10 h-10 rounded-xl bg-gray-500/10 text-gray-500 dark:text-gray-400 group-has-checked/sw:bg-green-600/15 group-has-checked/sw:text-green-600 dark:group-has-checked/sw:text-green-400"},e(S,{icon:t.icon||"power",size:20})),e("span",{className:"min-w-0 flex-1"},e("span",{className:"block text-sm font-semibold leading-tight text-gray-900 dark:text-white"},t.label),t.note&&e("span",{className:"mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-400"},t.note)),e("input",{type:"checkbox",className:"oui-switch",name:t.name||void 0,defaultChecked:!!t.checked}))},menu:{label:"\u201C\u2026\u201D menu",icon:"more",group:"Actions",hint:"The actions that are not needed every day, behind one glyph",props:{label:"More",icon:"more",items:`Rename | rename | | Renamed.
Check now | refresh | | The check has started.
Delete | trash | danger | Deleted. | Delete this for good?`},fields:[T("label","Its name",{hint:"The tooltip."}),mt(),ue("items","Entries",{rows:5,mono:!0,hint:`One a line: Words | icon | danger | says | asks first | opens. danger is red and stands last; ${el}`})],view:(t,a)=>{let r=Ce(t.items),o=([n,i,s,l,c,d],u)=>e("button",{key:u,type:"button",role:"menuitem",className:`oui-menu-item ${s==="danger"?"oui-menu-item-danger":""}`,"data-goto":a.page(d),"data-toast":a.page(d)?void 0:l||void 0,"data-confirm":c||void 0},e(xr,{name:i}),e("span",null,n));return e("details",{className:"oui-menu oui-more"},e("summary",{title:t.label,"aria-label":t.label,className:"oui-btn oui-btn-icon"},e(xr,{name:t.icon||"more"})),e("div",{role:"menu",className:"oui-menu-panel"},r.filter(n=>n[2]!=="danger").map(o),r.some(n=>n[2]==="danger")&&r.some(n=>n[2]!=="danger")&&e("hr",{className:"oui-menu-rule"}),r.filter(n=>n[2]==="danger").map(o)))}},bell:{label:"Bell",icon:"bell",group:"Actions",hint:"What happened, behind the bell, with how many are new",props:{title:"Notifications",count:"2",items:`Backup finished | 10 min ago | ok
Disk 4 is warm | 3 h ago | warn`,all:"",opens:""},fields:[T("title","Its name"),T("count","How many are new",{placeholder:"None",hint:"Gone once it has been opened."}),ue("items","Entries",{rows:5,mono:!0,hint:"One a line: Words | when | state | second line. The state is ok, warn, error, off or info."}),T("all","Button for all of them",{placeholder:"None"}),T("opens","It opens",{placeholder:"Name of a page",show:t=>t.all})],view:(t,a)=>e("details",{className:"oui-menu oui-bell"},e("summary",{title:t.title,"aria-label":t.title,className:"oui-btn oui-btn-ghost oui-btn-icon relative"},e(S,{icon:"bell",size:20}),Number(t.count)>0&&e("span",{"data-new":!0,className:"absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center"},Number(t.count)>9?"9+":t.count)),e("div",{className:"oui-menu-panel"},e("div",{className:"flex items-center justify-between gap-2 pb-1.5"},e("h2",{className:"text-sm font-semibold text-gray-900 dark:text-white"},t.title),t.all&&e("button",{type:"button","data-goto":a.page(t.opens),className:"oui-btn"},t.all)),e("div",{className:"max-h-[min(26rem,70dvh)] overflow-y-auto"},e(ca,{items:ju(t.items)}))))}},ol={},Wb=t=>(ol[t]||(ol[t]=Qs(e(la,{state:t,title:""})).querySelector(".w-14").outerHTML),ol[t]),nl=(t,a)=>({"data-oui-part":t,"data-oui-props":JSON.stringify(a)}),qu=Object.fromEntries(Object.entries(jb).map(([t,{view:a,attrs:r,after:o,...n}])=>[t,{...n,part:!0,render:(i,s)=>{let l={t:s.t,edit:s.edit,id:s.id,index:s.index,fieldId:s.fieldId,blocks:s.blocks,page:s.pageNamed,has:c=>s.edit||s.blocks(c).length>0};return Tu(a(i,l),s,{...r?r(i):{},...nl(t,i)},o&&(c=>o(c,i,l)))}}]));var Ub=["text","bold","mono","number","badge"],Hb=t=>Et(t).map(a=>{let[r,o,n]=a.split("|").map(i=>i.trim());return{header:r,key:o||r.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Ub.includes(n)?n:"text"}}),Gu={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},qb=t=>{let a=String(t).trim().toLowerCase();return Object.keys(Gu).find(r=>Gu[r].includes(a))||""},il=t=>t&&t!=="none"?`oui-badge oui-badge-${t}`:"oui-badge",ll=["gray","blue","green","red","amber","violet"],Gb=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],Vb=t=>ll.includes(t)?t:"gray",Vu={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},Qu=(t,a,r,o)=>w("span",{class:`oui-glyph-tile oui-glyph-${o?"lg":"md"} oui-hue-${Vb(r)}`,"aria-hidden":"true"},t.icon(a)),sl=(t,{label:a,sub:r,status:o,icon:n,hue:i,dot:s,dotTitle:l,end:c,opens:d,selected:u})=>w("button",{type:"button",class:["oui-col-row",u&&"is-selected",i&&ll.includes(i)&&`oui-hue-${i}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":u?"page":null},s&&w("span",{class:`oui-dot oui-dot-${s}`,title:l||null}),n&&Qu(t,n,i),w("span",{class:"oui-col-text"},w("span",{class:"oui-col-label"},a||"Row"),r&&w("span",{class:"oui-col-sub"},r)),o&&w("span",{class:"oui-col-status"},o),c,w("span",{class:"oui-col-chev"},t.icon("chevronRight"))),Ku=t=>t&&w("div",{class:"oui-col-head"},w("h2",{class:"oui-col-title"},t)),Yu=t=>w("label",{class:"oui-col-search"},t.icon("search"),w("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),Ju=(t,a,r)=>{let n=2*Math.PI*11,i=Math.max(0,Math.min(100,Number(t)||0)),s=`${r} ${Math.round(i)}%`;return w("span",{class:"oui-mini-ring",title:s,"aria-label":s,role:"img"},st(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${n.toFixed(2)}" stroke-dashoffset="${(n*(1-i/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},Bn=t=>t!==""&&t!=null&&Number.isFinite(Number(t)),Kb=(t,a)=>(Bn(t)||Bn(a))&&w("span",{class:"oui-rings"},Bn(t)&&Ju(t,Number(t)>85?"#ef4444":"#3b82f6","CPU"),Bn(a)&&Ju(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),Xu=()=>{let[,...t]=fa();return[me("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...t]},Zu=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],In=t=>{let a=String(t||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Yb=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,Ee={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Mo,empty:"Buttons"}},fields:[T("title","Title"),T("subtitle","Line under it"),mt()],render:(t,a)=>w("header",a.attrs({class:"oui-header"}),w("div",{class:"oui-header-title"},t.icon&&w("span",{class:"oui-icon-tile"},a.icon(t.icon)),w("div",null,w("h1",null,t.title),t.subtitle&&w("p",null,t.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Mo,empty:"Buttons"}},fields:[T("title","Title"),T("subtitle","Line under it"),je("glass","Always glass",{hint:"See-through even when the app is solid."}),...fa()],render:(t,a)=>{let r=a.slot("actions","div",{class:"oui-row"}),o=(t.title||t.subtitle||r)&&w("div",{class:"oui-card-header"},w("div",null,t.title&&w("h3",null,t.title),t.subtitle&&w("p",null,t.subtitle)),r);return w("section",a.attrs({class:t.glass?"oui-card oui-glass":"oui-card",...Qt(t)}),o,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[me("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(t,a)=>a.container("body","div",{class:"oui-grid",style:t.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":t.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[me("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(t,a)=>a.container("body","div",{class:"oui-row",style:t.justify==="between"?"justify-content: space-between":t.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(t,a)=>w("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(t,a)=>w("div",a.attrs({class:"oui-tabs-box"}),w("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((r,o)=>w("button",{type:"button",role:"tab","aria-selected":String(o===0),"aria-controls":`tab-${r.id}`,tabindex:o?"-1":null,"data-tab-for":a.edit?r.id:null},r.props.icon&&a.icon(r.props.icon),w("span",null,r.props.label||"Tab"),r.props.count!==""&&r.props.count!=null&&w("span",{class:"oui-tab-count"},r.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs, a tabbed card or side tabs: drop it on them",onlyIn:["tabs","tabcard","sidetabs"],props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[T("label","Name"),mt(),T("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."}),T("subtitle","Line under the name",{placeholder:"None",hint:"In a tabbed card only."})],render:(t,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":t.label||null,hidden:a.index>0,...a.parent&&a.parent!=="tabs"?nl("tab",t):{}})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[je("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),T("sideTitle","Name of the sections",{show:t=>t.side,hint:"On the back button of the list, on a phone."}),T("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),me("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),me("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),me("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:t=>t.side})],render:(t,a)=>{let r=(o,n)=>w("div",{class:"oui-cols-back"},w("button",{type:"button",class:"oui-back-btn","data-cols-back":n},a.icon("chevronLeft"),w("span",null,o||"Back")));return w("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":t.narrowBelow||"768","data-rail-below":t.side?t.railBelow||"0":null,style:t.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(t.height)||520}px`}),t.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":t.sideTitle||null}),w("div",{class:"oui-cols-list"},t.side&&r(t.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),w("div",{class:"oui-cols-main"},r(t.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[T("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(t,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":t.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[T("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),T("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),ue("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${ll.join(", ")}; the status a few words on the right; opens the name of a column view.`}),T("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),je("filter","A filter field above")],render:(t,a)=>{let r=Number(t.selected)||0;return w("div",a.attrs({class:"oui-col-block"}),Ku(t.title),t.filter&&Yu(a),t.caption&&w("div",{class:"oui-col-caption"},t.caption),w("div",{class:"oui-col-group",role:"navigation","aria-label":t.title||t.caption||null},Et(t.items).map((o,n)=>{let[i,s,l,c,d]=o.split("|").map(u=>u.trim());return sl(a,{label:i,icon:s,hue:l,status:c,opens:d,selected:n+1===r})})),t.filter&&w("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[T("title","Title above",{placeholder:"None"}),T("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),mt("allIcon","Its icon",{show:t=>t.all}),T("allOpens","It opens",{placeholder:"overview",show:t=>t.all,hint:"The name of a column view."}),ue("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),T("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),me("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(t,a)=>{let r=Et(t.items).map(i=>i.split("|").map(s=>s.trim())),o=t.selected===""||t.selected==null?-1:Number(t.selected)||0,n=t.filter==="on"||t.filter!=="off"&&r.length>=4;return w("div",a.attrs({class:"oui-col-block"}),Ku(t.title),n&&Yu(a),w("div",{role:"navigation","aria-label":t.title||null},t.all&&w("div",{class:"oui-col-group"},sl(a,{label:t.all,icon:t.allIcon,hue:"blue",status:String(r.length),opens:t.allOpens,selected:o===0})),r.length>0&&w("div",{class:"oui-col-group"},r.map(([i,s,l,c,d,u],m)=>{let p=Vu[s]?s:"stop";return sl(a,{label:i,sub:l,dot:p,dotTitle:Vu[p],opens:u,selected:o===m+1,end:p==="run"&&Kb(c,d)})}))),n&&w("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[mt(),me("hue","Hue",Gb,{hint:"Muted: the glyph alone is coloured. Related things share one."}),me("size","Size",[["md","As in a list"],["lg","Large"]]),T("label","Words beside it",{placeholder:"None"}),T("sub","Line under them",{placeholder:"None",show:t=>t.label})],render:(t,a)=>{let r=Qu(a,t.icon,t.hue,t.size==="lg");return t.label?w("div",a.attrs({class:"oui-col-tile"}),r,w("span",{class:"oui-col-text"},w("span",{class:"oui-col-label"},t.label),t.sub&&w("span",{class:"oui-col-sub"},t.sub))):w("span",a.attrs({class:"oui-col-tile"}),r)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[ue("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),T("title","Title"),T("subtitle","Line under it"),...Xu(),ue("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(t,a)=>{let r=Et(t.tabs),o=Et(t.actions).map(n=>n.split("|").map(i=>i.trim()));return w("div",a.attrs({class:"oui-col-flow"}),r.length>0&&w("div",{class:"oui-detail-top"},w("div",{class:"oui-detail-tabs"},w("div",{class:"oui-segmented",role:"tablist"},r.map((n,i)=>w("button",{type:"button",role:"tab","aria-selected":String(i===0)},n))))),w("section",{class:"oui-card",...Qt(t)},(t.title||t.subtitle)&&w("div",{class:"oui-card-header"},w("div",null,t.title&&w("h3",null,t.title),t.subtitle&&w("p",null,t.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),o.length>0&&w("div",{class:"oui-action-row"},o.map(([n,i,s,l])=>w("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(s)&&`oui-btn-${s}`].filter(Boolean).join(" "),"data-toast":l||null},i&&a.icon(i),n))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[T("title","Title"),T("subtitle","Line under it"),...Xu()],render:(t,a)=>w("section",a.attrs({class:"oui-card",...Qt(t)}),(t.title||t.subtitle)&&w("div",{class:"oui-card-header"},w("div",null,t.title&&w("h3",null,t.title),t.subtitle&&w("p",null,t.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[T("text","Text"),me("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...wt("Which field to show, a.b for one inside another.","title")],render:(t,a)=>w(t.level||"h2",a.attrs(gt(t)),t.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[ue("text","Text",{hint:"A new line starts a new line."}),me("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),me("size","Size",[["","Normal"],["small","Small"]]),...wt("Which field to show, a.b for one inside another.","message")],render:(t,a)=>w("p",a.attrs({class:[t.tone==="muted"&&"oui-muted",t.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...gt(t)}),String(t.text||"").split(`
`).flatMap((r,o)=>o?[w("br"),r]:[r]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[ue("text","Text"),me("tone","Colour",Zu)],render:(t,a)=>w("div",a.attrs({class:t.tone&&t.tone!=="info"?`oui-notice oui-notice-${t.tone}`:"oui-notice",role:t.tone==="error"?"alert":null}),t.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[T("text","Text"),me("tone","Colour",[["none","Grey"],...Zu]),je("dot","A dot before the word")],render:(t,a)=>w("span",a.attrs({class:il(t.tone)}),t.dot&&w("span",{class:["success","warning","error"].includes(t.tone)?`oui-dot oui-dot-${t.tone}`:"oui-dot"}),t.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[ue("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),je("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(t,a)=>{let r=Et(t.items).map(o=>{let[n,i]=o.split("|").map(s=>s.trim());return w("span",{class:il(["success","warning","error","info"].includes(i)?i:"")},n)});return t.joined?w("span",a.attrs({class:"oui-chips"}),r):w("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),r)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[T("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),T("alt","What it shows",{hint:"Read out to people who cannot see it."}),me("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(t,a)=>w("img",a.attrs({src:t.src||Yb,alt:t.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${t.height?`; height: ${t.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[ue("text","Code")],render:(t,a)=>w("pre",a.attrs({}),w("code",null,t.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[ue("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(t,a)=>w("div",a.attrs({}),st(t.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[T("label","Label"),T("value","Value"),...wt("Which field holds the figure, a.b for one inside another.","orders.today"),...fa()],render:(t,a)=>w("div",a.attrs({class:"oui-stat",...gt(t),...Qt(t)}),w("div",{class:"oui-stat-label"},t.label),w("div",{class:"oui-stat-value"},t.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[T("label","Label"),T("value","Value"),...wt("Which field holds the value, a.b for one inside another.","id"),...fa()],render:(t,a)=>w("div",a.attrs({class:"oui-tile",...gt(t),...Qt(t)}),w("div",{class:"oui-tile-label"},t.label),w("div",{class:"oui-tile-value"},t.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[T("label","Label"),T("value","Percent",{placeholder:"0\u2013100"}),...wt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(t,a)=>{let r=Math.max(0,Math.min(100,Number(t.value)||0));return w("div",a.attrs({"data-progress":!0,...gt(t)}),w("div",{class:"oui-row",style:"justify-content: space-between"},w("span",{class:"oui-small"},t.label),w("span",{class:"oui-small oui-muted","data-percent":!0},`${r}%`)),w("div",{class:"oui-progress"},w("span",{style:`width: ${r}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[T("label","Label"),T("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),T("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),me("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...wt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(t,a)=>{let r=t.value!==""&&t.value!=null&&Number.isFinite(Number(t.value)),o=r?Math.round(Number(t.value)):null,n=t.tone==="accent"?"oui-ring-accent":o>=90?"oui-ring-error":o>=70?"oui-ring-warn":"";return w("div",a.attrs({class:["oui-ring",n].filter(Boolean).join(" "),style:r?`--p: ${Math.max(0,o)}`:null,"data-ring":t.tone==="accent"?"accent":"auto",...gt(t)}),w("span",{class:"oui-ring-dial"},r?`${o}%`:"\u2014"),t.label&&w("span",{class:"oui-ring-label"},t.label),t.sub&&w("span",{class:"oui-ring-sub"},t.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[ue("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),ue("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),T("empty","When the list is empty"),...wt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(t,a)=>{let r=Hb(t.columns),o=(n,i)=>n.kind==="badge"?w("td",null,i&&w("span",{class:il(qb(i))},i)):n.kind==="bold"?w("td",null,w("b",null,i)):w("td",{class:n.kind==="mono"?"oui-mono":n.kind==="number"?"oui-num":null},i);return w("div",a.attrs({class:"oui-table-wrap"}),w("table",{class:"oui-table",...gt(t),"data-empty":t.empty||null},w("thead",null,w("tr",null,r.map(n=>w("th",{"data-key":n.key,"data-kind":n.kind!=="text"?n.kind:null,class:n.kind==="number"?"oui-num":null},n.header)))),w("tbody",null,Et(t.rows).map(n=>{let i=n.split("|").map(s=>s.trim());return w("tr",null,r.map((s,l)=>o(s,i[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[T("submit","Button"),mt("icon","Button icon"),T("message","Says when sent",{hint:"In a toast at the foot of the screen."}),T("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),me("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:t=>t.url}),T("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(t,a)=>w("form",a.attrs({"data-action":t.url||null,"data-method":t.url?t.method:null,"data-success":t.message||null,"data-source":t.source||null}),a.slot("body","div",{class:"oui-stack"}),w("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},w("button",{type:"submit",class:"oui-btn oui-btn-primary"},t.icon&&a.icon(t.icon),t.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[T("label","Label"),T("name","Name",{hint:"What the server gets it as."}),me("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),T("placeholder","Grey example inside"),T("value","Starts with"),T("hint","Hint under it"),je("required","Must be filled in")],render:(t,a)=>{let r=a.fieldId(t.name);return w("div",a.attrs({}),w("label",{for:r},t.label),w("input",{id:r,name:t.name||null,type:t.type&&t.type!=="text"?t.type:null,placeholder:t.placeholder||null,value:t.value||null,required:!!t.required}),t.hint&&w("p",{class:"oui-hint"},t.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[T("label","Label"),T("name","Name",{hint:"What the server gets it as."}),T("placeholder","Grey example inside"),ue("value","Starts with"),me("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),T("hint","Hint under it")],render:(t,a)=>{let r=a.fieldId(t.name);return w("div",a.attrs({}),w("label",{for:r},t.label),w("textarea",{id:r,name:t.name||null,rows:t.rows||"3",placeholder:t.placeholder||null},t.value),t.hint&&w("p",{class:"oui-hint"},t.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[T("label","Label"),T("name","Name",{hint:"What the server gets it as."}),ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),T("value","Picked at first",{hint:"The value of a choice."}),T("hint","Hint under it")],render:(t,a)=>{let r=a.fieldId(t.name);return w("div",a.attrs({}),w("label",{for:r},t.label),w("select",{id:r,name:t.name||null},Co(t.options).map(o=>w("option",{value:o.value!==o.label?o.value:null,selected:o.value===t.value},o.label))),t.hint&&w("p",{class:"oui-hint"},t.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[T("label","Words beside it"),T("name","Name",{hint:"The server gets true or false."}),je("checked","Ticked at first")],render:(t,a)=>w("label",a.attrs({class:"oui-check"}),w("input",{type:"checkbox",name:t.name||null,checked:!!t.checked}),t.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[T("label","Setting"),T("hint","Hint under it"),T("name","Name",{hint:"The server gets true or false."}),je("checked","On at first")],render:(t,a)=>w("label",a.attrs({class:"oui-setting"}),w("span",null,t.label,t.hint&&w("span",{class:"oui-hint"},t.hint)),w("input",{type:"checkbox",class:"oui-switch",name:t.name||null,checked:!!t.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[T("label","Label"),T("name","Name",{hint:"The server gets the number."}),T("min","Lowest"),T("max","Highest"),T("step","In steps of"),T("value","Starts at"),T("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),T("hint","Hint under it")],render:(t,a)=>{let r=a.fieldId(t.name),o=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,n=o(t.min,0),i=o(t.max,100),s=Math.min(Math.max(o(t.value,n),Math.min(n,i)),Math.max(n,i)),l=i>n?Math.round((s-n)/(i-n)*1e3)/1e3:0,c=t.unit?` ${t.unit}`:"";return w("div",a.attrs({}),w("label",{for:r},t.label),w("div",{class:"oui-slider-row"},w("input",{id:r,type:"range",class:"oui-slider",name:t.name||null,min:String(n),max:String(i),step:t.step||null,value:String(s),"data-unit":c||null,style:`--p: ${l}`}),w("output",{class:"oui-slider-value",for:r},`${s}${c}`)),t.hint&&w("p",{class:"oui-hint"},t.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[T("label","Label"),T("name","Name",{hint:"The server gets the picked point\u2019s value."}),ue("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),T("value","Picked at first",{hint:"The value of a point."}),me("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),T("hint","Hint under it")],render:(t,a)=>{let r=a.fieldId(t.name),o=Co(t.options),n=o.length,i=Math.max(0,o.findIndex(d=>d.value===t.value)),s=(t.names||(n<=5?"all":"value"))==="all",l=d=>n>1?`calc(12px + (100% - 24px) * ${Math.round(d/(n-1)*1e4)/1e4})`:"12px",c=o[i]?o[i].label:"";return w("div",a.attrs({}),w("label",{for:r},t.label),w("select",{id:r,class:"oui-steps",name:t.name||null,"data-names":t.names||null},o.map((d,u)=>w("option",{value:d.value!==d.label?d.value:null,selected:u===i},d.label))),w("div",{class:s?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${n>1?Math.round(i/(n-1)*1e4)/1e4:0}`},w("div",{class:"oui-steps-main"},w("div",{class:"oui-steps-track"},w("span",{class:"oui-steps-fill"}),o.map((d,u)=>w("span",{class:u<=i?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(u)}`})),w("span",{class:"oui-steps-knob"})),w("div",{class:"oui-steps-names"},s&&o.map((d,u)=>w("span",{class:[u===0?"oui-first":u===n-1?"oui-last":"",u===i?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===n-1?"100%":l(u)}`},d.label))),w("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,n-1)),step:"1",value:String(i),"aria-label":t.label||null,"aria-valuetext":c||null})),w("span",{class:"oui-steps-value"},s?"":c)),t.hint&&w("p",{class:"oui-hint"},t.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[T("label","Label"),T("name","Name",{hint:"What the server gets it as."}),ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),T("value","Picked at first",{hint:"The value of a choice."})],render:(t,a)=>w("div",a.attrs({role:"radiogroup","aria-label":t.label||null}),t.label&&w("span",{class:"oui-label"},t.label),w("div",{class:"oui-choices"},Co(t.options).map(r=>w("label",{class:"oui-check"},w("input",{type:"radio",name:t.name||null,value:r.value,checked:r.value===t.value}),r.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[ue("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),T("value","Picked at first"),T("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(t,a)=>{let r=Co(t.options),o=r.some(n=>n.value===t.value)?t.value:r[0]&&r[0].value;return w("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":t.name||null}),r.map(n=>w("button",{type:"button",role:"tab",value:n.value!==n.label?n.value:null,"aria-selected":String(n.value===o)},n.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[T("label","Words"),mt(),me("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),je("iconOnly","The icon alone",{hint:"The words become its tooltip."}),me("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["dialog","Open a dialog"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),T("message","It says",{show:t=>t.action==="toast"||t.action==="api",hint:"In a toast at the foot of the screen."}),T("dialog","Dialog",{placeholder:"dialog",show:t=>t.action==="dialog",hint:"The name of a dialog on this page."}),{key:"page",label:"Page",type:"page",show:t=>t.action==="page"},T("href","Address",{placeholder:"https://\u2026",show:t=>t.action==="link"}),je("newTab","In a new tab",{show:t=>t.action==="link"}),T("url","Call",{group:"backend",placeholder:"/api/sync",show:t=>t.action==="api",hint:"Then the page\u2019s data is read again."}),me("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:t=>t.action==="api"}),T("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:t=>t.action!=="none"&&t.action!=="link"})],render:(t,a)=>{let r=["oui-btn",t.variant&&`oui-btn-${t.variant}`,t.iconOnly&&t.icon&&"oui-btn-icon"].filter(Boolean).join(" "),o=t.iconOnly&&t.icon,n={class:r,title:o?t.label:null,"aria-label":o?t.label:null},i=[t.icon&&a.icon(t.icon),!o&&t.label];if(t.action==="link")return w("a",a.attrs({...n,href:In(t.href),target:t.newTab?"_blank":null,rel:t.newTab?"noopener":null}),i);let s={toast:{"data-toast":t.message||"Done."},page:{"data-goto":a.pageSlug(t.page)},dialog:{"data-open-dialog":t.dialog||"dialog"},reload:{"data-reload":!0},api:{"data-action":t.url||null,"data-method":t.url?t.method:null,"data-success":t.message||null}}[t.action]||{};return w("button",a.attrs({type:"button",...n,...s,"data-confirm":t.action!=="none"&&t.confirm||null}),i)}}};Object.assign(Ee,qu);var cl=["Layout","Cards","Pictures","Columns","Content","Data","Forms","Actions"],ft=()=>`b${Math.random().toString(36).slice(2,9)}`,D=(t,a)=>{let r=Ee[t],o={id:ft(),type:t,props:{...r.props,...a}};return r.slots&&(o.slots=Object.fromEntries(Object.keys(r.slots).map(n=>[n,[]]))),o},Lt=(t,a,r)=>{let o=Ee[r];if(o&&o.onlyIn&&![].concat(o.onlyIn).includes(t))return!1;if(!t)return!0;if(o&&o.pageOnly)return!1;let n=Ee[t].slots[a];return n.rejects&&n.rejects.includes(r)?!1:!n.accepts||n.accepts.includes(r)};var Ia=2,lt=(t,a,r)=>(t.slots[a]=r,t),Ba=(t,a)=>lt(D("card",t),"body",a),qt=(t,a)=>lt(D("columns",a),"body",t),Dt=(t,a,r=[])=>lt(lt(D("sectioncard",t),"body",a),"actions",r),Fn=(t,a)=>lt(D("dialog",t),"body",a),dl=(t,a)=>lt(D("step",{label:t}),"body",a),$o=(t,a,r,o="")=>D("button",{label:a,icon:t,iconOnly:!0,variant:o,action:"dialog",dialog:r}),wr=(t,a=[])=>lt(D("header",t),"actions",a),vr={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:t=>[wr({title:t,subtitle:"",icon:"file"})]},overview:{label:"Overview",icon:"main",hint:"How it is in one sentence, then network, storage, apps and machines",page:{title:"Overview",icon:"main"},blocks:t=>[wr({title:t,subtitle:"Everything at a glance",icon:"main"},[D("bell",{items:`Backup finished | 10 min ago | ok | 42 GB copied
Photos can be updated | 1 h ago | info
Test of all drives passed | yesterday | ok`}),D("menu",{items:`Check for updates | upgrade | | No updates.
Restart | refresh | | Restarting. | Restart the server?
Turn off | power | danger | Turning off. | Turn the server off?`})]),D("statecard",{title:"Everything is running",note:"Up for 12 days",rings:`CPU | 12
Memory | 41
Temperature | 48 | 48 \xB0C`}),qt([Dt({title:"Network",note:"Connected",tone:"ok"},[D("path"),D("spark",{label:"Received and sent",value:"48 MB/s"})]),D("volume",{title:"Storage"})],{min:"lg"}),qt([Dt({title:"Apps"},[D("apps",{items:`Photos | image | ok
Music | music | ok
Backup | backup | ok
Mail | mail | ok
Calendar | calendar | ok
Notes | fileText | warn | Update
Chat | chat | off`})],[$o("plus","Add an app","add-app","primary")]),Dt({title:"Machines",note:"2 of 3 running"},[D("things",{items:`web-01 | server | 4 cores \xB7 8 GB | ok
desktop | monitor | 6 cores \xB7 16 GB | ok
build-01 | terminal | 8 cores \xB7 16 GB | off`})])],{min:"lg"}),Fn({name:"add-app",title:"Add an app",save:"Add",icon:"plus",message:"The app is being added."},[D("select",{label:"App",name:"app",options:`gallery | Gallery
wiki | Wiki
recipes | Recipes`,value:"gallery"}),D("switchtile",{icon:"power",label:"Start with the server",note:"",name:"autostart",checked:!0})])]},storage:{label:"Storage",icon:"storage",hint:"Volumes with their drives, controllers with what hangs on them",page:{title:"Storage",icon:"storage"},blocks:t=>[wr({title:t,subtitle:"Volumes and drives",icon:"storage"},[$o("plus","New volume","new-volume","primary"),D("menu",{items:`Test all drives | activity | | The test has started.
Look for new drives | refresh | | No new drives.`})]),D("statecard",{state:"warning",title:"One drive needs a look",finding:"Disk 4 is warm: 52 \xB0C",so:"Give it more air, or see whether a fan has stopped.",rings:""}),qt([lt(D("volume",{title:"data",state:"warn",chips:"RAID 6; btrfs",used:"56",free:"7 TB free",of:"of 16 TB",safe:"2 drives may fail.",drives:`Disk 1 | hdd | ok | 8 TB
Disk 2 | hdd | ok | 8 TB
Disk 3 | hdd | ok | 8 TB
Disk 4 | hdd | warn | 8 TB
SSD 1 | ssd | ok | 1 TB | cache`}),"actions",[$o("edit","Change","edit-volume")]),D("volume",{title:"media",chips:"RAID 1; btrfs",used:"31",free:"2.8 TB free",of:"of 4 TB",safe:"1 drive may fail.",drives:`Disk 5 | hdd | ok | 4 TB
Disk 6 | hdd | ok | 4 TB`})],{min:"lg"}),Dt({title:"Drives by controller"},[qt([D("wired",{note:"6 drives",items:`Disk 1 | hdd | ok | 31 \xB0C
Disk 2 | hdd | ok | 32 \xB0C
Disk 3 | hdd | ok | 31 \xB0C
Disk 4 | hdd | warn | 52 \xB0C
Disk 5 | hdd | ok | 34 \xB0C
Disk 6 | hdd | ok | 33 \xB0C`}),D("wired",{icon:"ssd",label:"NVMe",note:"2 drives",items:`SSD 1 | ssd | ok | 41 \xB0C
System | ssd | ok | 38 \xB0C`})],{min:"lg"})]),lt(D("stepdialog",{name:"new-volume",title:"New volume",message:"The volume is being created."}),"body",[dl("Name",[D("input",{label:"Name",name:"volume",placeholder:"data",required:!0,hint:""}),D("choicecards",{label:"How many drives may fail",name:"protection",value:"one",min:"140",items:`one | One | guarded | A drive\u2019s worth of space protects the rest | Recommended
two | Two | done | Safer with many drives
none | None | fast | All the space, no protection`})]),dl("Drives",[D("checkbox",{label:"Disk 7, 8 TB",name:"disk7",checked:!0}),D("checkbox",{label:"Disk 8, 8 TB",name:"disk8",checked:!0}),D("checkbox",{label:"Disk 9, 8 TB",name:"disk9",checked:!0}),D("notice",{tone:"warning",text:"What is on these drives now will be erased."})]),dl("Overview",[D("review",{items:`Name | {volume} | 1
May fail | {protection} | 1
Disk 7 | {disk7} | 2
Disk 8 | {disk8} | 2
Disk 9 | {disk9} | 2`})])]),Fn({name:"edit-volume",title:"data",message:"Saved."},[D("input",{label:"Name",name:"name",value:"data",required:!0,placeholder:"",hint:""}),D("switchtile",{icon:"shieldCheck",label:"Check every month",note:"Reads everything once and repairs what does not match",name:"scrub",checked:!0})])]},network:{label:"Network",icon:"network",hint:"Whether it is connected, the ports, and who is on it",page:{title:"Network",icon:"network"},blocks:t=>[wr({title:t,subtitle:"Ports, addresses and devices",icon:"network"},[D("menu",{items:`Test the connection | speedtest | | The test has started.
Look for devices | refresh | | Looking for devices.`})]),D("statecard",{title:"Connected to the internet",note:"For 12 days without a break",icon:"globe",rings:""}),Dt({title:"The way out"},[D("path",{items:`Internet | globe | ok | connected
Router | router | ok | 192.0.2.1
LAN 1 | ethernet | ok | full speed | 2.5 Gb/s
Server | server | ok | | | self`})]),qt([Dt({title:"LAN 1",chips:"2.5 Gb/s; Automatic address",state:"ok"},[D("facts",{items:`IPv4 | 192.0.2.10
MAC | 02:00:5e:00:53:01`}),D("spark",{label:"Received and sent",value:"48 MB/s"})],[$o("edit","Change","edit-lan")]),Dt({title:"LAN 2",note:"No cable",state:"stop"},[D("facts",{items:`IPv4 | none
MAC | 02:00:5e:00:53:02`})])],{min:"lg"}),Dt({title:"Who is connected"},[D("waymap",{items:`1 | Router | router
2 | This server | server | | | self
3 | Laptop | monitor | 192.0.2.21
3 | Phone | smartphone | 192.0.2.22
3 | Television | tv | 192.0.2.23
3 | Camera | camera | not reachable | error`,links:`Router > This server
This server > Laptop
This server > Phone
This server > Television
This server > Camera | error`})]),Fn({name:"edit-lan",title:"LAN 1",message:"Saved."},[D("choicecards",{label:"Address",name:"address",value:"auto",min:"180",items:`auto | Automatic | bridge | The router gives one | Recommended
fixed | Fixed | isolated | Always the one below`}),D("input",{label:"IPv4",name:"ipv4",placeholder:"192.0.2.10",hint:"For a fixed address only."})])]},settings:{label:"Settings",icon:"settings",hint:"Fields, choices and switches, saved together",page:{title:"Settings",icon:"settings"},blocks:t=>[wr({title:t,subtitle:"How the app behaves",icon:"settings"}),lt(D("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[qt([Dt({title:"General"},[D("input",{label:"Name",name:"name",value:"server",required:!0,placeholder:"",hint:""}),D("select",{label:"Language",name:"language",options:`en | English
de | Deutsch
fr | Fran\xE7ais
es | Espa\xF1ol
ru | \u0420\u0443\u0441\u0441\u043A\u0438\u0439`,value:"en"}),D("input",{label:"Email",name:"email",type:"email",placeholder:"you@example.com",hint:"Messages go to this address."})]),Dt({title:"Messages"},[D("switchtile",{icon:"warning",label:"Something needs a look",note:"At once",name:"mail_problems",checked:!0}),D("switchtile",{icon:"backup",label:"A backup has finished",note:"After each one",name:"mail_backup",checked:!1}),D("switchtile",{icon:"calendar",label:"Summary",note:"Every Monday morning",name:"mail_weekly",checked:!0})])],{min:"lg"}),Dt({title:"Updates"},[D("choicecards",{label:"",name:"updates",value:"night",items:`night | At night | | Installed between 2 and 5 | Recommended
ask | Ask first | | A message when there is one
never | By hand | | Only when you look for them`})])])]},list:{label:"List",icon:"list",hint:"One table, its \u201C+\u201D opens a dialog",page:{title:"Users",icon:"user"},blocks:t=>[wr({title:t,subtitle:"Who may sign in",icon:"user"},[$o("plus","New user","new-user","primary")]),Ba({title:"",subtitle:""},[D("table",{columns:`Name | name | bold
Email | email
Group | group
Status | status | badge`,rows:`Alex Morgan | alex@example.com | Admins | Active
Sam Lee | sam@example.com | Family | Active
Guest | guest@example.com | Guests | Blocked`,empty:"No users yet."})]),Fn({name:"new-user",title:"New user",message:"The user was added."},[D("input",{label:"Name",name:"name",required:!0,placeholder:"",hint:""}),D("input",{label:"Email",name:"email",type:"email",placeholder:"name@example.com",hint:""}),D("select",{label:"Group",name:"group",options:`family | Family
guests | Guests
admins | Admins`,value:"family"})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let t=D("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(o,n)=>lt(D("colpane",{name:o}),"body",n),r=o=>D("colgroup",o);return t.slots.side=[r({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),r({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],t.slots.list=[a("general",[r({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[r({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[r({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[r({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[r({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],t.slots.main=[a("about",[Ba({title:"About",subtitle:"This system"},[qt([D("tile",{label:"Name",value:"office-01"}),D("tile",{label:"Version",value:"1.1.4"}),D("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[Ba({title:"Date and time"},[lt(D("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[D("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),D("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[Ba({title:"Language"},[D("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[D("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),D("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[Ba({title:"Firewall"},[D("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[Ba({title:"Disks"},[D("progress",{label:"Used",value:"61"})])]),a("backup",[lt(D("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[D("text",{text:"Copying 1,204 files."})])])],[t]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let t=D("colshell",{side:!1,listTitle:"Machines"}),a=(n,i)=>lt(D("colpane",{name:n}),"body",i),r=(n,i)=>lt(D("detail",n),"body",i),o=(n,i,s)=>qt([D("tile",{label:"CPU",value:n}),D("tile",{label:"Memory",value:i}),D("tile",{label:"Disk",value:s})],{min:"sm"});return t.slots.list=[D("machines",{selected:"0"}),D("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],t.slots.main=[a("overview",[qt([D("stat",{label:"Running",value:"2"}),D("stat",{label:"Paused",value:"1"}),D("stat",{label:"Stopped",value:"1"})],{min:"sm"}),Ba({title:"Load",subtitle:"All machines together"},[qt([D("ring",{label:"CPU",value:"55"}),D("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[r({},[o("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[r({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[o("87%","20 of 32 GB","410 GB")])]),a("win11",[r({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[D("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[r({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[D("text",{text:"Stopped.",tone:"muted"})])])],[t]}}},zn=(t,a)=>{let r=vr[t]||vr.blank,o=a||r.page.title;return{id:ft(),title:o,icon:r.page.icon,section:"",blocks:r.blocks(o)}},ea=t=>({id:ft(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...t}),jn=(t="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[ea({label:"My profile",icon:"user",page:t}),ea({label:"Change password",icon:"key",page:t}),ea({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),ul=t=>({top:"look",colours:!0,mark:"bar",lang:"en",...t,user:t.user||jn((t.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),pl=()=>{let t=[...["overview","storage","network"].map(a=>zn(a)),...["list","settings"].map(a=>({...zn(a),section:"Admin"}))];return{v:Ia,name:"Sample Server",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:jn(t[4].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:t}};var Wn=Object.keys(nt),ml={},Jb=t=>{if(!(t in ml)){let a=document.createElement("div");It(e("svg",null,nt[t]),a),ml[t]=a.firstChild?a.firstChild.innerHTML:""}return ml[t]},$t=t=>nt[t]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Jb(t)}</svg>`:"";var gl=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var ep=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
(() => {
  // src/theme.js
  var DEFAULT_ACCENT = "blue";
  var DARK_ON = "26 26 26";
  var ACCENT_PRESETS = [
    {
      id: "red",
      label: "Red",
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
      label: "Blue",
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
      label: "Amber",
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
      label: "Graphite",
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
      label: "Pastel Green",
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
`;var tp=`// The app's own script, written by the One UI page builder: it shows one page\r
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
`;var ap=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
   an app imports it as it is, with or without the Tailwind preset.
   Reads the accent variables (--accent-300..700, --accent-on as "r g b")
   and .dark / .glass on <html>, as theme.js sets them.

   Like Ignis since 2026-12-20: [sections] | list | content; one column at a
   time when narrow (ColumnsShell sets data-narrow and data-view from its
   own width, so it follows a window, not the screen). No 1px edge around
   any box: fills set them apart; dividers between rows stay. */

/* The menu's three looks and the groups' colours. */
@import './css/menu.css';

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
`;var rp=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var op=`/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */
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
`;var np=`// What One UI's cards, pictures and dialogs need at run time, with no build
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
`;var Hn=t=>{let a=new Set,r={};for(let o of t.pages){let n=String(o.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",i=n;for(let s=2;a.has(i);s+=1)i=`${n}-${s}`;a.add(i),r[o.id]=i}return r},ip=()=>["One UI by ",w("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),w("br"),"Designed by ",w("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],bl=(t,a,r=0,o=null)=>{let n=Ee[t.type];if(!n)return null;let i=d=>t.slots&&t.slots[d]||[],s=d=>a.edit?{"data-slot":`${t.id}:${d}`,"data-empty":n.slots[d].empty,class:n.slots[d].optional?"oui-optional":null}:{},l=(d,u)=>[d,u].filter(Boolean).join(" ")||null,c={attrs:d=>a.edit?{...d,"data-bid":t.id,"data-type":t.type}:d,slot:(d,u,m)=>{let p=i(d);if(!p.length&&n.slots[d].optional&&!a.edit)return null;let g=s(d);return w(u,{...m,...g,class:l(m&&m.class,g.class)},p.map((f,h)=>bl(f,a,h,t.type)))},container:(d,u,m)=>{let p=s(d);return w(u,c.attrs({...m,...p,class:l(m&&m.class,p.class)}),i(d).map((g,f)=>bl(g,a,f,t.type)))},icon:d=>d?st($t(d)):null,fieldId:d=>{let u=`f-${String(d||"field").replace(/[^\w-]+/g,"-")}`,m=u;for(let p=2;a.ids.has(m);p+=1)m=`${u}-${p}`;return a.ids.add(m),m},pageSlug:d=>a.slugs[d]||null,pageNamed:d=>d&&a.titles[d.toLowerCase()]||void 0,t:a.t,parent:o,id:t.id,index:r,blocks:i,edit:!!a.edit};return n.render({...n.props,...t.props},c)},dp=(t,a,r)=>w("section",{"data-page":a.slugs[t.id],class:"oui-stack",hidden:r,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},t.blocks.map((o,n)=>bl(o,a,n))),oh=(t,a,r)=>{let o=l=>w("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===r?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&st($t(l.icon)),w("span",null,l.title)),n=t.pages.filter(l=>!l.section),i=[...new Set(t.pages.filter(l=>l.section).map(l=>l.section))],s=uh[hp(t)];return w("nav",{class:`oui-nav${s}`,"aria-label":a.t("Pages")},n.map(o),i.map(l=>[w("div",{class:"oui-nav-section"},l),t.pages.filter(c=>c.section===l).map(o)]))},up=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],sp={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen",Close:"Schlie\xDFen",Back:"Zur\xFCck",Next:"Weiter",Steps:"Schritte",Change:"\xC4ndern",Copy:"Kopieren",Copied:"Kopiert","Press Ctrl+C":"Dr\xFCck Strg+C",Show:"Anzeigen",Hide:"Verbergen",Name:"Name",Size:"Gr\xF6\xDFe",Changed:"Ge\xE4ndert","Your data":"Deine Daten",Protection:"Schutz","very fast":"sehr schnell",fast:"schnell",normal:"normal",slower:"langsamer",slow:"langsam"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler",Close:"Fermer",Back:"Retour",Next:"Suivant",Steps:"\xC9tapes",Change:"Modifier",Copy:"Copier",Copied:"Copi\xE9","Press Ctrl+C":"Appuie sur Ctrl+C",Show:"Afficher",Hide:"Masquer",Name:"Nom",Size:"Taille",Changed:"Modifi\xE9","Your data":"Tes donn\xE9es",Protection:"Protection","very fast":"tr\xE8s rapide",fast:"rapide",normal:"normal",slower:"plus lent",slow:"lent"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar",Close:"Cerrar",Back:"Atr\xE1s",Next:"Siguiente",Steps:"Pasos",Change:"Cambiar",Copy:"Copiar",Copied:"Copiado","Press Ctrl+C":"Pulsa Ctrl+C",Show:"Mostrar",Hide:"Ocultar",Name:"Nombre",Size:"Tama\xF1o",Changed:"Modificado","Your data":"Tus datos",Protection:"Protecci\xF3n","very fast":"muy r\xE1pido",fast:"r\xE1pido",normal:"normal",slower:"m\xE1s lento",slow:"lento"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",Close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",Back:"\u041D\u0430\u0437\u0430\u0434",Next:"\u0414\u0430\u043B\u0435\u0435",Steps:"\u0428\u0430\u0433\u0438",Change:"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",Copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",Copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E","Press Ctrl+C":"\u041D\u0430\u0436\u043C\u0438 Ctrl+C",Show:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",Hide:"\u0421\u043A\u0440\u044B\u0442\u044C",Name:"\u0418\u043C\u044F",Size:"\u0420\u0430\u0437\u043C\u0435\u0440",Changed:"\u0418\u0437\u043C\u0435\u043D\u0451\u043D","Your data":"\u0422\u0432\u043E\u0438 \u0434\u0430\u043D\u043D\u044B\u0435",Protection:"\u0417\u0430\u0449\u0438\u0442\u0430","very fast":"\u043E\u0447\u0435\u043D\u044C \u0431\u044B\u0441\u0442\u0440\u043E",fast:"\u0431\u044B\u0441\u0442\u0440\u043E",normal:"\u043E\u0431\u044B\u0447\u043D\u043E",slower:"\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",slow:"\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E"}},pp=t=>a=>sp[t]&&sp[t][a]||a,Un=(t,a,r,o)=>w("button",{type:"button",class:"oui-mode",[t]:a,"aria-pressed":"false"},st($t(r)),o),mp=(t,a)=>w("div",{class:"oui-look"},w("span",{class:"oui-label"},a("Mode")),w("div",{class:"oui-modes"},Un("data-set-dark","false","sun",a("Light")),Un("data-set-dark","true","moon",a("Dark"))),w("span",{class:"oui-label"},a("Surface")),w("div",{class:"oui-modes"},Un("data-set-glass","false","stop",a("Solid")),Un("data-set-glass","true","layers",a("Glass"))),t.colours?[w("span",{class:"oui-label"},a("Colour")),w("div",{class:"oui-row","data-look-colours":!0})]:null),nh=(t,a)=>w("details",{class:"oui-menu","data-look":!0},w("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},st($t("sun"))),w("div",{class:"oui-menu-panel"},mp(t,a.t))),ih=t=>Number(t)>99?"99+":String(Number(t)||""),gp=(t,a)=>w("span",{class:"oui-count",...a,hidden:!(Number(t)>0)},ih(t)),sh=t=>{let a=String(t||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},lp=(t,a,r)=>{let o=t.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",n=t.count||r&&t.countField,i=[t.icon&&st($t(t.icon)),w("span",null,t.label||"Entry"),n&&gp(t.count,{"data-count-field":r&&t.countField||null})];if(t.action==="link")return w("a",{class:o,role:"menuitem",href:In(t.href)},i);let s={page:{"data-goto":a.slugs[t.page]||null},toast:{"data-toast":t.message||"Done."},api:t.url?{"data-action":t.url,"data-method":t.method||"POST","data-success":t.message||null,"data-then":t.then?In(t.then):null}:{}}[t.action]||{};return w("button",{type:"button",class:o,role:"menuitem",...s,"data-confirm":t.confirm||null},i)},lh=(t,a)=>{let r=t.user,o=r.items||[],n=o.filter(u=>!u.danger),i=o.filter(u=>u.danger),s=sh(r.name),l=()=>w("hr",{class:"oui-menu-rule"}),c=a.t,d=r.badge||r.source?gp(r.badge,{"data-badge":!0}):null;return w("details",{class:"oui-menu oui-user","data-user":!0,"data-source":r.source||null,"data-bid":a.edit?"@user":null},w("summary",{"aria-label":c("Account"),title:c("Account")},w("span",{class:"oui-avatar"},w("span",{"data-initials":!0},s),d),w("span",{class:"oui-user-name","data-field":"name"},r.name||"Account"),st($t("chevronDown"))),w("div",{class:"oui-menu-panel",role:"menu"},w("div",{class:"oui-user-card"},w("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},s),w("div",null,w("b",{"data-field":"name"},r.name||"Account"),w("small",null,w("span",{class:"oui-tag","data-field":"tag",hidden:!r.tag},r.tag||""),w("span",{"data-field":"subtitle",hidden:!r.subtitle},r.subtitle||"")))),w("div",{"data-user-main":!0},r.look?w("button",{type:"button",class:"oui-menu-item","data-user-look":!0},st($t("sun")),w("span",null,c("Appearance")),st($t("chevronRight"))):null,r.look&&n.length?l():null,n.map(u=>lp(u,a,!!r.source)),i.length&&(r.look||n.length)?l():null,i.map(u=>lp(u,a,!!r.source))),r.look?w("div",{"data-user-lookview":!0,hidden:!0},w("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},st($t("chevronLeft")),w("span",null,c("Appearance"))),mp(t,c)):null))},ch=(t,a)=>w("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},w("div",{class:"oui-brand"},w("span",{class:"oui-logo"},(t.logo||t.name||"A").slice(0,2)),w("div",null,w("h2",null,t.name||"My app"),t.subtitle&&w("p",null,t.subtitle))),t.top==="user"?lh(t,a):t.top==="look"?nh(t,a):null),fp=t=>t.nav==="never"?!1:t.nav==="always"||t.pages.length>1,bp=(t,a,r)=>{let o=fp(t),n=a.edit?t.pages.filter(s=>s.id===r):t.pages,i=r||t.pages[0]&&t.pages[0].id;return[ch(t,a),o&&w("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},oh(t,a,i),w("p",{class:"oui-credits"},ip())),w("main",{class:"oui-main"},n.map((s,l)=>dp(s,a,!a.edit&&l>0)),w("p",{class:"oui-credits oui-main-credits"},ip()))]},dh=["tile","raised","bar","corner"],hp=t=>dh.includes(t.mark)?t.mark:"bar",uh={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},hl=t=>`${fp(t)?"oui-app":"oui-app oui-app-single"} oui-mark-${hp(t)}`,xl=(t,a)=>({edit:a,slugs:Hn(t),titles:Object.fromEntries(Object.entries(Hn(t)).map(([r,o])=>[String(t.pages.find(n=>n.id===r).title||"").toLowerCase(),o])),ids:new Set,t:pp(t.lang)}),xp=(t,a)=>bp(ul(t),xl(t,!0),a).filter(Boolean).map(An).join(""),wp=(t,a)=>{let r=xl(t,!1),o=t.pages.find(n=>n.id===a)||t.pages[0];return`${En(dp(o,r,!1))}
`},vp=`${ap.replace(/^@import [^\n]*\n/m,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${rp.trim()}`,ph=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),yp=t=>t.some(a=>ph.has(a.type)||Object.values(a.slots||{}).some(yp)),mh=t=>t.pages.some(a=>yp(a.blocks||[])),kp=op.trim(),Np=t=>t.some(a=>(Ee[a.type]||{}).part||Object.values(a.slots||{}).some(Np)),cp=t=>t.pages.some(a=>Np(a.blocks||[])),gh=`(() => {
${np.replace(/^export /gm,"").trim()}

watchParts(document);
})();
`,fl=t=>t.replace(/<\/(script)/gi,"<\\/$1"),fh=t=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${t}</text></svg>`)}`,qn=(t,{inline:a=!0}={})=>{let r=ul(t),o=xl(r,!1),n=bp(r,o,null).filter(Boolean).map(m=>En(m,"")).join(`

`),i=r.accent||"blue",s=r.colours?"data-default-accent":"data-accent",l=pp(r.lang),c=tp.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(r.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(r).replace(/</g,"\\u003c"),u=ga((r.logo||r.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${ga(r.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${ga(r.name||"My app")}</title>`,`    <link rel="icon" href="${ga(fh(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${gl}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${s}="${ga(i)}">
${fl(ep)}
    <\/script>`:`    <script src="one-ui-plain.js" ${s}="${ga(i)}"><\/script>`,mh(r)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${vp}
    </style>`:null,cp(r)?`    <style>
/* One UI's cards, pictures and figures: made from its own components. */
${kp}
    </style>`:null,"</head>",`<body class="${hl(r)}">`,"",n,"",`<script>
${fl(c)}<\/script>`,cp(r)?`<script>
${fl(gh)}<\/script>`:null,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var Cp=`${gl}
${vp}
${kp}`;var bh={1:t=>({top:"look",colours:!0,mark:"bar",...t,lang:t.lang||"en",v:2})},Fa=t=>t&&typeof t=="object"&&!Array.isArray(t),Gt=(t,a="")=>t==null?a:String(t),wl=(t,a,r)=>{if(!Fa(t))return null;let o=Gt(t.type),n=Fa(t.props)?{...t.props}:{};Ee[o]||(r.push(`An element of an unknown kind (\u201C${o||"none"}\u201D) is kept as a box of your own HTML.`),n={html:`<!-- \u201C${o||"unknown"}\u201D from the imported project: ${JSON.stringify(n).replace(/--/g,"- -").slice(0,400)} -->`},o="html");let i=Ee[o],s=typeof t.id=="string"&&t.id?t.id:ft();for(;a.has(s);)s=ft();a.add(s);let l={id:s,type:o,props:{...i.props,...n}};if(i.slots){l.slots={};let c=Object.keys(i.slots),d=Fa(t.slots)?t.slots:{};for(let u of c)l.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>wl(m,a,r)).filter(Boolean);for(let u of Object.keys(d))!c.includes(u)&&Array.isArray(d[u])&&l.slots[c[0]].push(...d[u].map(m=>wl(m,a,r)).filter(Boolean))}return l},Mp={tabs:"tab",tabcard:"tab",sidetabs:"tab",stepdialog:"step"},vl=(t,a,r,o)=>{let n=[];for(let i of t){if(i.slots)for(let s of Object.keys(i.slots))i.slots[s]=vl(i.slots[s],i.type,s,o);if(Lt(a,r,i.type))n.push(i);else if(i.type==="tab"||i.type==="step")n.push(...vl(i.slots.body,a,r,o));else if(Mp[a]){let s=D(Mp[a],{label:Ee[i.type].label});s.slots.body=[i],n.push(s)}else o.push(i)}return n},hh=(t,a)=>t.flatMap(r=>{let o=[],n=vl([r],null,"root",o);return o.length&&a.push(`${o.length===1?"A page header was":`${o.length} page headers were`} inside a card or columns and now ${o.length===1?"is":"are"} on the page, after it.`),[...n,...o]}),xh=(t,a)=>{let r=new Set,o=new Set,n=(Array.isArray(t.pages)?t.pages:[]).filter(Fa).map((s,l)=>{let c=typeof s.id=="string"&&s.id?s.id:`p${ft().slice(1)}`;for(;o.has(c);)c=`p${ft().slice(1)}`;o.add(c);let d=hh((Array.isArray(s.blocks)?s.blocks:[]).map(u=>wl(u,r,a)).filter(Boolean),a);return{...s,id:c,title:Gt(s.title,`Page ${l+1}`),icon:Gt(s.icon,"file"),section:Gt(s.section),blocks:d}}),i=Fa(t.user)?t.user:jn((n.find(s=>/setting/i.test(s.title))||{}).id||"");return{...t,name:Gt(t.name,"My app"),subtitle:Gt(t.subtitle),logo:Gt(t.logo).slice(0,2),accent:Gt(t.accent,"blue"),nav:["auto","always","never"].includes(t.nav)?t.nav:"auto",api:Gt(t.api),pages:n,user:{...i,badge:Gt(i.badge),items:(Array.isArray(i.items)?i.items:[]).filter(Fa).map(s=>ea({...s,id:typeof s.id=="string"&&s.id?s.id:ft()}))}}},Gn=t=>{if(!Fa(t)||!Array.isArray(t.pages)||!t.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],r=Number.isInteger(t.v)&&t.v>0?t.v:1,o=JSON.parse(JSON.stringify(t));r>Ia&&a.push(`It was made with a newer page builder (version ${r}; this one is ${Ia}). What this one does not know is kept as HTML of your own or left out.`);for(let n=r;n<Ia;n+=1)o=bh[n](o);return o=xh({...o,v:Ia},a),r<Ia&&a.unshift(`Brought up to date from page builder version ${r}.`),{project:o,notes:a,from:r}};var wh=20*1024*1024,Vt=class extends Error{},de=t=>t?t.textContent.replace(/\s+/g," ").trim():"",tt=t=>t?Array.from(t.children):[],we=(t,a)=>t&&t.classList&&t.classList.contains(a),Q=(t,a)=>t&&t.getAttribute(a)||"",Vn=null,yr=t=>{if(!t)return"";if(!Vn){Vn=new Map;let a=document.createElement("div");for(let r of Wn)a.innerHTML=$t(r),a.firstChild&&Vn.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),r)}return Vn.get(t.innerHTML.replace(/\s+/g," ").trim())||""},kr=t=>t?Array.from(t.children).find(a=>a.tagName.toLowerCase()==="svg"):null,yl=(t,a)=>["success","warning","error","info"].find(r=>we(t,`${a}-${r}`))||"",za=t=>({source:Q(t,"data-source"),field:Q(t,"data-field"),refresh:Q(t,"data-refresh")}),kl=t=>{if(!t.hasAttribute("data-oui-state"))return{};if(t.hasAttribute("data-state-source"))return{state:"server",stateSource:Q(t,"data-state-source"),stateField:Q(t,"data-state-field"),stateRefresh:Q(t,"data-state-refresh")};let a=Q(t,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},$p=(t,a)=>t.tagName.toLowerCase()==="a"?{action:"link",href:Q(t,"href"),newTab:Q(t,"target")==="_blank"}:t.hasAttribute("data-goto")?{action:"page",page:a(Q(t,"data-goto"))}:t.hasAttribute("data-open-dialog")?{action:"dialog",dialog:Q(t,"data-open-dialog")}:t.hasAttribute("data-reload")?{action:"reload"}:t.hasAttribute("data-action")?{action:"api",url:Q(t,"data-action"),method:Q(t,"data-method")||"POST",message:Q(t,"data-success"),then:Q(t,"data-then")}:t.hasAttribute("data-toast")?{action:"toast",message:Q(t,"data-toast")}:{action:"none"},Kn=t=>t.map(([a,r])=>a&&a!==r?`${a} | ${r}`:r).join(`
`),vh=(t,a)=>{let r=t.tagName.toLowerCase(),o=l=>l.flatMap(c=>Cl(c,a)),n=(l,c,d)=>(l.slots[c]=d,l),i=Ee[Q(t,"data-oui-part")];if(i){let l={};try{l=JSON.parse(Q(t,"data-oui-props"))||{}}catch{}let c=D(Q(t,"data-oui-part"),l);for(let d of Object.keys(i.slots||{})){let u=c.type==="tab"?t:Array.from(t.querySelectorAll("[data-oui-slot]")).find(m=>Q(m,"data-oui-slot")===d&&m.parentElement.closest("[data-oui-part]")===t);c.slots[d]=o(tt(u))}return c}if(r==="header"&&we(t,"oui-header")){let l=t.querySelector(".oui-header-title");return n(D("header",{title:de(l&&l.querySelector("h1")),subtitle:de(l&&l.querySelector("p")),icon:yr(kr(t.querySelector(".oui-icon-tile")))}),"actions",o(tt(t.querySelector(".oui-header-actions"))))}if(we(t,"oui-card")){let l=t.querySelector(":scope > .oui-card-header"),c=t.querySelector(":scope > .oui-card-body"),d=D("card",{title:de(l&&l.querySelector("h3")),subtitle:de(l&&l.querySelector(":scope > div > p")),glass:we(t,"oui-glass"),...kl(t)});return d.slots.actions=o(tt(l&&l.querySelector(":scope > .oui-row"))),d.slots.body=o(c?tt(c):tt(t).filter(u=>u!==l)),d}if(we(t,"oui-tabs-box")){let c=tt(t.querySelector(":scope > .oui-tabs")).map(d=>{let u=t.ownerDocument.getElementById(Q(d,"aria-controls"));return n(D("tab",{label:de(d.querySelector("span:not(.oui-tab-count)"))||de(d),icon:yr(kr(d)),count:de(d.querySelector(".oui-tab-count"))}),"body",o(tt(u)))});return n(D("tabs"),"body",c)}if(we(t,"oui-grid")){let l=Q(t,"style");return n(D("columns",{min:/10rem/.test(l)?"sm":/20rem/.test(l)?"lg":"md"}),"body",o(tt(t)))}if(we(t,"oui-chips"))return D("chips",{joined:!0,items:tt(t).map(l=>`${de(l)} | ${yl(l,"oui-badge")||"none"}`).join(`
`)});if(we(t,"oui-row")){let l=Q(t,"style");return n(D("row",{justify:/space-between/.test(l)?"between":/flex-end/.test(l)?"end":"start"}),"body",o(tt(t)))}if(r==="hr")return D("divider");if(/^h[1-6]$/.test(r))return D("heading",{level:r>"h3"?"h3":r,text:de(t),...za(t)});if(r==="p"&&!we(t,"oui-hint")){let l=[],c="";return t.childNodes.forEach(d=>{d.nodeName==="BR"?(l.push(c),c=""):c+=d.textContent}),l.push(c),D("text",{text:l.map(d=>d.replace(/\s+/g," ").trim()).join(`
`),tone:we(t,"oui-muted")?"muted":"",size:we(t,"oui-small")?"small":"",...za(t)})}if(we(t,"oui-notice"))return D("notice",{text:de(t),tone:yl(t,"oui-notice")||"info"});if(we(t,"oui-badge"))return D("badge",{text:de(t),tone:yl(t,"oui-badge")||"none",dot:!!t.querySelector(".oui-dot")});if(r==="img"){let l=Q(t,"src"),c=/height:\s*(\d+)px/.exec(Q(t,"style"));return D("image",{src:l.startsWith("data:image/svg+xml")?"":l,alt:Q(t,"alt"),height:c?c[1]:""})}if(r==="pre")return D("code",{text:t.textContent});if(we(t,"oui-stat"))return D("stat",{label:de(t.querySelector(".oui-stat-label")),value:de(t.querySelector(".oui-stat-value")),...za(t),...kl(t)});if(we(t,"oui-tile"))return D("tile",{label:de(t.querySelector(".oui-tile-label")),value:de(t.querySelector(".oui-tile-value")),...za(t),...kl(t)});if(we(t,"oui-ring")){let l=de(t.querySelector(".oui-ring-dial"));return D("ring",{label:de(t.querySelector(".oui-ring-label")),sub:de(t.querySelector(".oui-ring-sub")),value:/^-?\d/.test(l)?String(parseFloat(l)):"",tone:we(t,"oui-ring-accent")?"accent":"",...za(t)})}if(t.hasAttribute("data-progress")||t.querySelector(":scope > .oui-progress")&&r==="div"){let l=t.querySelector(".oui-progress > span"),c=/width:\s*([\d.]+)%/.exec(Q(l,"style")),d=t.querySelector(".oui-small:not([data-percent])");return D("progress",{label:de(d),value:c?c[1]:"0",...za(t)})}if(we(t,"oui-progress")){let l=/width:\s*([\d.]+)%/.exec(Q(t.querySelector("span"),"style"));return D("progress",{label:"",value:l?l[1]:"0"})}let s=r==="table"?t:we(t,"oui-table-wrap")&&t.querySelector("table");if(s){let c=Array.from(s.querySelectorAll("thead th")).map(u=>{let m=Q(u,"data-kind"),p=Q(u,"data-key");return[de(u),p,m].filter((g,f)=>f===0||g).join(" | ")}),d=Array.from(s.querySelectorAll("tbody tr")).map(u=>Array.from(u.cells).map(de).join(" | "));return D("table",{columns:c.join(`
`),rows:d.join(`
`),empty:Q(s,"data-empty")||"Nothing here yet.",...za(s)})}if(r==="form"){let l=t.querySelector('button[type="submit"]'),c=t.querySelector(":scope > .oui-stack"),d=c?tt(c):tt(t).filter(u=>!(l&&u.contains(l)));return n(D("form",{submit:de(l)||"Save",icon:yr(kr(l)),message:Q(t,"data-success"),url:Q(t,"data-action"),method:Q(t,"data-method")||"POST",source:Q(t,"data-source")}),"body",o(d))}if(r==="label"&&we(t,"oui-setting")){let l=t.querySelector("input"),c=t.querySelector(":scope > span"),d=c&&c.querySelector(".oui-hint"),u=c?Array.from(c.childNodes).filter(m=>m!==d).map(m=>m.textContent).join("").trim():de(t);return D("switch",{label:u,hint:de(d),name:Q(l,"name"),checked:!!(l&&l.hasAttribute("checked"))})}if(r==="label"&&we(t,"oui-check")){let l=t.querySelector("input");return D("checkbox",{label:de(t),name:Q(l,"name"),checked:!!(l&&l.hasAttribute("checked"))})}if(Q(t,"role")==="radiogroup"){let l=Array.from(t.querySelectorAll('input[type="radio"]')),c=l.find(d=>d.hasAttribute("checked"));return D("radios",{label:de(t.querySelector(".oui-label"))||Q(t,"aria-label"),name:Q(l[0],"name"),options:Kn(l.map(d=>[Q(d,"value"),de(d.closest("label"))])),value:c?Q(c,"value"):""})}if(we(t,"oui-segmented")){let l=Array.from(t.querySelectorAll(":scope > button")),c=l.find(d=>Q(d,"aria-selected")==="true");return D("segmented",{options:Kn(l.map(d=>[Q(d,"value"),de(d)])),value:c?Q(c,"value")||de(c):"",name:Q(t,"data-name")})}if((r==="button"||r==="a")&&we(t,"oui-btn")){let l=["primary","outline","ghost","success","warning","danger"].find(u=>we(t,`oui-btn-${u}`))||"",c=yr(kr(t)),d=we(t,"oui-btn-icon");return D("button",{label:(d?Q(t,"aria-label")||Q(t,"title"):de(t))||"Button",icon:c,variant:l,iconOnly:d&&!!c,confirm:Q(t,"data-confirm"),...$p(t,a.slugToId)})}if(r==="div"&&!t.className){let l=t.querySelector(":scope > label"),c=de(t.querySelector(":scope > .oui-hint")),d={label:de(l),hint:c},u=t.querySelector("input.oui-slider");if(u)return D("slider",{...d,name:Q(u,"name"),min:Q(u,"min")||"0",max:Q(u,"max")||"100",step:Q(u,"step"),value:Q(u,"value"),unit:Q(u,"data-unit").trim()});let m=t.querySelector(":scope > select.oui-steps");if(m){let h=Array.from(m.options),b=h.find(M=>M.hasAttribute("selected"))||h[0];return D("steps",{...d,name:Q(m,"name"),options:Kn(h.map(M=>[Q(M,"value"),de(M)])),value:b?Q(b,"value")||de(b):"",names:Q(m,"data-names")})}let p=t.querySelector(":scope > select");if(p){let h=Array.from(p.options),b=h.find(M=>M.hasAttribute("selected"))||h[0];return D("select",{...d,name:Q(p,"name"),options:Kn(h.map(M=>[Q(M,"value"),de(M)])),value:b?Q(b,"value")||de(b):""})}let g=t.querySelector(":scope > textarea");if(g)return D("textarea",{...d,name:Q(g,"name"),placeholder:Q(g,"placeholder"),value:g.textContent,rows:["2","3","5","8"].includes(Q(g,"rows"))?Q(g,"rows"):"3"});let f=t.querySelector(":scope > input");if(f&&l)return D("input",{...d,name:Q(f,"name"),type:Q(f,"type")||"text",placeholder:Q(f,"placeholder"),value:Q(f,"value"),required:f.hasAttribute("required")})}return null},yh=t=>{let a=t.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||we(t,"oui-credits")||we(t,"oui-toasts")||t.hasAttribute("data-page-error")||t.hasAttribute("data-form-error")};function Cl(t,a){if(yh(t))return[];let r=vh(t,a);if(r)return[r];let o=t.tagName.toLowerCase();if(["div","section","main","article"].includes(o)&&!t.id&&tt(t).length&&Array.from(t.attributes).every(i=>i.name==="class"&&/^(oui-stack|oui-page)?$/.test(i.value.trim())))return tt(t).flatMap(i=>Cl(i,a));let n=`${o}${t.classList.length?`.${Array.from(t.classList).join(".")}`:""}`;return a.kept.set(n,(a.kept.get(n)||0)+1),[D("html",{html:t.outerHTML})]}var kh=t=>{let a=t.body,r=Array.from(t.querySelectorAll("[data-page]")),o=t.querySelector(".oui-titlebar"),n=Array.from(t.querySelectorAll('.oui-nav a[href^="#"]'));if(!t.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let s=(r.length?r:[t.querySelector(".oui-main")||a]).map((b,M)=>{let v=Q(b,"data-page"),E=v&&n.find(A=>Q(A,"href")===`#${v}`),L="";if(E){for(let A=E.previousElementSibling;A;A=A.previousElementSibling)if(we(A,"oui-nav-section")){L=de(A);break}}return{el:b,slug:v,page:{id:`p${ft().slice(1)}`,title:de(E&&E.querySelector("span"))||de(b.querySelector("h1"))||(v?v.replace(/-/g," "):`Page ${M+1}`),icon:yr(kr(E))||"file",section:L,blocks:[]}}}),l={kept:new Map,slugToId:b=>(s.find(M=>M.slug===b)||{page:{}}).page.id||""};for(let b of s){let M=b.el===a?tt(a).filter(v=>!we(v,"oui-titlebar")&&!we(v,"oui-sidebar")):tt(b.el);b.page.blocks=M.flatMap(v=>Cl(v,l))}let c={v:2,pages:s.map(b=>b.page)},d=[];if(o){c.name=de(o.querySelector(".oui-brand h2"))||"My app",c.subtitle=de(o.querySelector(".oui-brand p")),c.logo=de(o.querySelector(".oui-logo")).slice(0,2);let b=o.querySelector(".oui-user");if(c.top=b?"user":o.querySelector("[data-look]")?"look":"none",b){let M=Array.from(b.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(v=>!v.hasAttribute("data-user-look"));c.user={name:de(b.querySelector(".oui-user-name"))||"Account",tag:de(b.querySelector(".oui-tag")),subtitle:de(b.querySelector('[data-field="subtitle"]')),source:Q(b,"data-source"),badge:de(b.querySelector("[data-badge]")),look:!!b.querySelector("[data-user-look]"),items:M.map(v=>ea({label:de(v.querySelector("span"))||de(v),icon:yr(kr(v)),danger:we(v,"oui-menu-item-danger"),confirm:Q(v,"data-confirm"),count:de(v.querySelector(".oui-count")).replace("+",""),countField:Q(v.querySelector(".oui-count"),"data-count-field"),...$p(v,l.slugToId)}))}}}let u=t.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(u&&we(u,"oui-nav-corner")?"corner":u&&we(u,"oui-nav-raised")?"raised":u&&we(u,"oui-nav-tile")?"tile":"bar"),c.nav=we(a,"oui-app-single")&&s.length>1?"never":"auto";let p=t.querySelector("script[data-accent], script[data-default-accent]");p&&(c.accent=Q(p,"data-accent")||Q(p,"data-default-accent"),c.colours=p.hasAttribute("data-default-accent"));let g=Q(t.documentElement,"lang");["en","de","fr","es","ru"].includes(g)&&(c.lang=g);let f=Array.from(t.querySelectorAll("script:not([src])")).map(b=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(b.textContent)).find(Boolean);if(f)try{c.api=f[1].startsWith('"')?JSON.parse(f[1]):f[1].slice(1,-1)}catch{}if(!c.pages.reduce((b,M)=>b+M.blocks.length,0)&&!o)return null;if(l.kept.size){let b=Array.from(l.kept).map(([M,v])=>v>1?`${M} (${v}\xD7)`:M).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${b}.`)}return{project:c,notes:d,frame:!!o}},Nh=t=>{let a;try{a=JSON.parse(t)}catch(o){throw new Vt(`This looks like JSON, but it can\u2019t be read: ${o.message}.`)}let r=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!r||!Array.isArray(r.pages))throw new Vt('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return r},Sp=t=>{let a=String(t||"").replace(/^﻿/,"");if(!a.trim())throw new Vt("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>wh)throw new Vt("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new Vt("This is not a text file: the page builder imports HTML files and JSON.");let r=a.trim();if(r[0]==="{"||r[0]==="[")return{...Nl(Nh(r)),kind:"json",frame:!0};if(!r.includes("<"))throw new Vt("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let o=new DOMParser().parseFromString(a,"text/html"),n=o.querySelector("script#one-ui-builder"),i=[];if(n)try{return{...Nl(JSON.parse(n.textContent)),kind:"file",frame:!0}}catch(c){i.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let s=kh(o);if(!s)throw new Vt("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=Nl(s.project);return{project:l.project,notes:[...i,...s.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:s.frame}};function Nl(t){try{return Gn(t)}catch(a){throw new Vt(`This is not a page builder project. ${a.message}`)}}var _p=t=>{let a=r=>(r||[]).reduce((o,n)=>o+(n.type==="html"?1:0)+Object.values(n.slots||{}).reduce((i,s)=>i+a(s),0),0);return t.pages.reduce((r,o)=>r+a(o.blocks),0)};var Ge=(t,a,r=null,o="root")=>{for(let n=0;n<t.length;n+=1){let i=t[n];if(i.id===a)return{block:i,list:t,index:n,parent:r,slot:o};if(i.slots)for(let s of Object.keys(i.slots)){let l=Ge(i.slots[s],a,i,s);if(l)return l}}return null},Ml=t=>t.parent?`${t.parent.id}:${t.slot}`:"@root",Tp=(t,a)=>{if(a==="@root")return{list:t.blocks,parent:null,slot:"root"};let[r,o]=a.split(":"),n=Ge(t.blocks,r);return!n||!n.block.slots||!n.block.slots[o]?null:{list:n.block.slots[o],parent:n.block,slot:o}},Ap=(t,a)=>t.id===a||Object.values(t.slots||{}).some(r=>r.some(o=>Ap(o,a))),So=t=>({...t,id:ft(),props:{...t.props},slots:t.slots&&Object.fromEntries(Object.entries(t.slots).map(([a,r])=>[a,r.map(So)]))}),$l=(t,a,r,o)=>{let n=Ge(t.blocks,a),i=Tp(t,r);if(!n||!i||i.parent&&Ap(n.block,i.parent.id))return!1;let s=o;return n.list===i.list&&n.index<s&&(s-=1),n.list.splice(n.index,1),i.list.splice(Math.max(0,Math.min(s,i.list.length)),0,n.block),!0},Sl=(t,a,r,o)=>{let n=Tp(t,r);return n?(n.list.splice(o==null?n.list.length:Math.max(0,Math.min(o,n.list.length)),0,a),!0):!1};var ja=(t,a)=>Array.from(a.querySelectorAll(t)),Yn=(t,a,r)=>{let o=t.createElementNS("http://www.w3.org/2000/svg",a);for(let[n,i]of Object.entries(r))i!=null&&o.setAttribute(n,i);return o},Ie=t=>t.toFixed(1),Ep={ok:"text-green-600",warning:"text-amber-500",error:"text-red-500",busy:"text-blue-500",off:"text-gray-400 dark:text-gray-500"};function Ch(t){let a=t.getBoundingClientRect();if(!a.width)return;let r=ja("[data-point]",t),o=n=>r.find(i=>i.dataset.point===n);t.querySelector(":scope > svg").replaceChildren(...JSON.parse(t.dataset.wayLinks).flatMap(n=>{let i=o(n.from),s=o(n.to);if(!i||!s)return[];let l=i.querySelector("[data-glyph]").getBoundingClientRect(),c=i.querySelector("[data-words]").getBoundingClientRect(),d=s.querySelector("[data-glyph]").getBoundingClientRect(),u=(c.left>=l.right-1&&c.width?c.right+6:l.right)-a.left,m=l.top+l.height/2-a.top,p=d.left-a.left,g=d.top+d.height/2-a.top,f=(u+p)/2;return[Yn(t.ownerDocument,"path",{d:`M${Ie(u)} ${Ie(m)}C${Ie(f)} ${Ie(m)} ${Ie(f)} ${Ie(g)} ${Ie(p)} ${Ie(g)}`,stroke:"currentColor","stroke-width":2,"stroke-dasharray":n.state==="off"?"5 5":null,class:Ep[n.state]||Ep.off})]}))}var Lp={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],ram:[93,38],sata:[77,107]};function Mh(t){let a=t.getBoundingClientRect(),r=t.querySelector("[data-board-pic]").getBoundingClientRect();if(!a.width||!r.width)return;let o={};for(let i of ja("[data-board-at]",t)){let s=i.getBoundingClientRect(),l=s.left<r.left;(o[i.dataset.boardAt]||(o[i.dataset.boardAt]={left:l,rows:[]})).rows.push({x:(l?s.right+6:s.left-6)-a.left,y:s.top+10-a.top})}let n=t.ownerDocument;t.querySelector("[data-board-lines]").replaceChildren(...Object.entries(o).map(([i,{left:s,rows:l}])=>{let c=s?r.left-a.left-4:r.right-a.left+4,d=l.map(b=>b.y),u=Math.min(...d),m=Math.max(...d),p=r.left-a.left+Lp[i][0]/120*r.width,g=r.top-a.top+Lp[i][1]/120*r.height,f=Math.min(m,Math.max(u,g)),h=Yn(n,"g",{});return h.append(Yn(n,"path",{opacity:.75,d:`${l.map(b=>`M${Ie(b.x)} ${Ie(b.y)}H${Ie(c)}`).join("")}${m>u?`M${Ie(c)} ${Ie(u)}V${Ie(m)}`:""}M${Ie(c)} ${Ie(f)}L${Ie(p)} ${Ie(g)}`}),Yn(n,"circle",{cx:Ie(p),cy:Ie(g),r:3,fill:"currentColor",stroke:"none"})),h}))}function _l(t){ja("[data-way-links]",t).forEach(Ch),ja("[data-board-wide]",t).forEach(Mh)}var $h="details.oui-more[open], details.oui-bell[open]";function Tl(t){for(let a of ja($h,t)){let r=a.querySelector("summary").getBoundingClientRect(),o=a.querySelector(".oui-menu-panel"),{innerWidth:n,innerHeight:i}=t.defaultView;Object.assign(o.style,{position:"fixed",inset:"0 auto auto 0",margin:"0",maxHeight:`${i-16}px`,overflowY:"auto"});let s=o.getBoundingClientRect(),l=Math.max(8,Math.min(n-8-s.width,r.right-s.width)),d=r.bottom+6+s.height<=i-8||r.top<i-r.bottom?Math.min(r.bottom+6,Math.max(8,i-8-s.height)):Math.max(8,r.top-6-s.height);o.style.left=`${l-s.left}px`,o.style.top=`${d-s.top}px`}}function Dp(t){let a=t.closest('[role="tablist"]'),r=t.ownerDocument,o=ja('[role="tab"]',a);o.forEach(n=>{let i=n===t;n.setAttribute("aria-selected",String(i)),i?n.removeAttribute("tabindex"):n.tabIndex=-1;let s=r.getElementById(n.getAttribute("aria-controls"));s&&(s.hidden=!i)}),a.hasAttribute("data-part-steps")&&Sh(a,o,o.indexOf(t)),_l(r)}function Sh(t,a,r){let o=t.closest("form"),n=r>=a.length-1;a.forEach((i,s)=>i.toggleAttribute("data-done",s<r)),o.querySelector("[data-step-back]").hidden=r===0,o.querySelector("[data-step-next]").hidden=n,o.querySelector('button[type="submit"]').hidden=!n;for(let i of ja("[data-entered]",o)){let s=o.elements[i.dataset.entered],l=s&&s.type==="checkbox",c=s&&s.value!==void 0&&!l?s.value:"",d=c&&s.length&&!s.options?Array.from(s).find(m=>m.checked).closest("label"):null,u=s&&s.selectedOptions?s.selectedOptions[0]&&s.selectedOptions[0].textContent:d?(d.querySelector(".font-semibold")||d).textContent.trim():null;i.textContent=l?s.checked?"\u2713":"\u2014":u||c||"\u2014"}}var _h=`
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
`,Th="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",Ah=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${Th}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${Cp}</style><style>${_h}</style></head><body class="oui-app"></body></html>`,Eh=1080,Lh={desktop:null,tablet:820,phone:390},Dh=t=>{let a=t.ownerDocument.defaultView.getComputedStyle(t);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},Oh=["tabs","tabcard","sidetabs","stepdialog"].map(t=>`[data-type="${t}"]`).join(", "),Op=12,Al=(t,a,r,o)=>{let n=t.elementFromPoint(a,r);if(!n||o.id&&n.closest(`[data-bid="${o.id}"]`))return null;let i=n.closest("[data-slot]");!i&&n.closest(".oui-main")&&(i=t.querySelector('[data-slot="@root"]'));let s=null;for(;i&&i.dataset.slot!=="@root";){let g=t.querySelector(`[data-bid="${i.dataset.slot.split(":")[0]}"]`);if(!g)break;let f=g.getBoundingClientRect();if(r-f.top>=Op&&f.bottom-r>=Op)break;s=g,i=g.parentElement&&g.parentElement.closest("[data-slot]")}for(;i;){let g=i.dataset.slot,[f,h]=g==="@root"?[null,null]:g.split(":"),b=f&&t.querySelector(`[data-bid="${f}"]`);if(!b||Lt(b.dataset.type,h,o.type))break;s=b,i=b.parentElement&&b.parentElement.closest("[data-slot]")}if(!i||i.dataset.slot==="@root"&&!Lt(null,"root",o.type))return null;let l=Array.from(i.children).filter(g=>g.dataset.bid);if(!l.length)return{key:i.dataset.slot,index:0,slot:i};let c=Dh(i),d=s;if(!d){let g=1/0;for(let f of l){let h=f.getBoundingClientRect(),b=Math.max(h.left-a,0,a-h.right)+4*Math.max(h.top-r,0,r-h.bottom);b<g&&(g=b,d=f)}}let u=d.getBoundingClientRect(),m=c&&r>=u.top&&r<=u.bottom,p=m?a<u.left+u.width/2:r<u.top+u.height/2;return{key:i.dataset.slot,index:l.indexOf(d)+(p?0:1),slot:i,best:d,before:p,across:m,kids:l}},Jn=(t,a)=>{let r=t.getElementById("drop-line");if(t.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){r.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),r.style.display="none";return}let o=a.best.getBoundingClientRect(),n=a.kids.indexOf(a.best),i=a.kids[a.before?n-1:n+1],s=i&&i.getBoundingClientRect(),l=r.style;if(a.across){let c=a.before?o.left:o.right,d=s&&Math.abs(s.top-o.top)<o.height?(c+(a.before?s.right:s.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${o.top}px`,width:"3px",height:`${o.height}px`})}else{let c=a.before?o.top:o.bottom,d=s&&(a.before?s.bottom<=o.top:s.top>=o.bottom)?(c+(a.before?s.bottom:s.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${o.left}px`,top:`${d-1.5}px`,width:`${o.width}px`,height:"3px"})}},Rp=t=>t.closest(".oui-cols-side")?"side":t.closest(".oui-cols-list")?"list":t.closest(".oui-cols-main")?"main":null,Pp=(t,a,r)=>{t.querySelectorAll('[data-type="colshell"]').forEach(o=>{let n=o.dataset.bid,i=r[n]||(r[n]={view:null,panes:{}}),s=o.querySelector(":scope > .oui-cols-side"),l=s?"side":"list",c=Array.from(o.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(b=>b.dataset.opens),d=a?a.dataset.bid:null,u=d!==i.picked;i.picked=d,new Set(Array.from(o.querySelectorAll('[data-type="colpane"]')).map(b=>b.parentNode)).forEach(b=>{let M=Array.from(b.children).filter(A=>A.dataset.type==="colpane"),v=b.dataset.slot,E=a&&M.find(A=>A.contains(a));E&&u&&(i.panes[v]=E.dataset.bid);let L=M.find(A=>A.dataset.bid===i.panes[v])||M.find(A=>c.includes(A.dataset.pane))||M[0];M.forEach(A=>{A.hidden=A!==L})});let p=a&&a!==o&&o.contains(a)&&Rp(a);p&&u&&(i.view=p);let g=i.view==="side"&&!s?l:i.view||l,f=o.getBoundingClientRect().width,h=f<(Number(o.dataset.narrowBelow)||768);o.dataset.narrow=h?"1":"0",o.dataset.view=h?g:"all",s&&s.classList.toggle("is-rail",!h&&f<(Number(o.dataset.railBelow)||0))})},Ph=(t,a,r,o)=>{let n=a.closest('[data-type="colshell"]');if(!n)return!1;let i=r[n.dataset.bid]||(r[n.dataset.bid]={view:null,panes:{}}),s=n.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return i.view=l.dataset.colsBack,i.picked=o,!0;let c=a.closest(".oui-col-row");if(!c)return!1;i.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,u=d&&Array.from(n.querySelectorAll('[data-type="colpane"]')).find(p=>p.dataset.pane===d);u&&(i.panes[u.parentNode.dataset.slot]=u.dataset.bid);let m=Rp(c);return s&&m!=="main"&&(i.view=m==="side"?"list":"main"),!0},Rh=({project:t,pageId:a,selected:r,device:o,drag:n,onSelect:i,onPage:s,onDrop:l,onKey:c,onMenu:d})=>{let u=B(null),m=B(null),[p,g]=y(null),[f,h]=y({w:0,h:0}),b=B({}),M=B({}),v=B({});b.current={onSelect:i,onPage:s,onDrop:l,onKey:c,onMenu:d,selected:r},G(()=>{let C=new ResizeObserver(([j])=>h({w:j.contentRect.width,h:j.contentRect.height}));return C.observe(u.current),()=>C.disconnect()},[]);let E=C=>{let j=C.getElementById("sel-tag"),R=b.current.selected,F=R&&R!=="@app"&&C.querySelector(`[data-bid="${R}"]`);if(!j)return;if(!F){j.style.display="none";return}let ee=F.getBoundingClientRect();if(!ee.width&&!ee.height){j.style.display="none";return}j.textContent=R==="@user"?"User menu":(Ee[F.dataset.type]||{}).label||"",Object.assign(j.style,{display:"block",left:`${Math.max(0,ee.left-2)}px`,top:`${Math.max(0,ee.top-22)}px`})},L=()=>{let C=m.current.contentDocument,j=null,R=()=>{n.current=null,j=null,Jn(C,null),C.body.classList.remove("is-dragging"),C.querySelectorAll(".is-dragged").forEach(I=>I.classList.remove("is-dragged"))};C.addEventListener("click",I=>{if(I.preventDefault(),ee)return;let W=I.target.closest("[data-page-id]");if(W){b.current.onPage(W.dataset.pageId);return}let V=I.target.closest("[data-tab-for]");if(V){b.current.onSelect(V.dataset.tabFor);return}if(Ph(C,I.target,v.current,b.current.selected)){let be=I.target.closest("[data-cols-back]"),X=be?b.current.selected:I.target.closest("[data-bid]").dataset.bid;if(Pp(C,X&&C.querySelector(`[data-bid="${X}"]`),v.current),be)return}let te=I.target.closest("[data-bid]");b.current.onSelect(te?te.dataset.bid:null)},!0),C.addEventListener("submit",I=>I.preventDefault(),!0),C.addEventListener("contextmenu",I=>{if(I.preventDefault(),F&&F.moving)return;let W=m.current.getBoundingClientRect(),V=W.width/m.current.offsetWidth||1,te=I.target.closest("[data-bid]");b.current.onMenu({id:te?te.dataset.bid:null,x:W.left+I.clientX*V,y:W.top+I.clientY*V})}),C.addEventListener("keydown",I=>b.current.onKey(I)),C.addEventListener("scroll",()=>{E(C),Tl(C)},!0);let F=null,ee=!1;C.addEventListener("dragstart",I=>I.preventDefault()),C.addEventListener("pointerdown",I=>{if(I.button!==0||I.pointerType==="touch")return;let W=I.target.closest("[data-bid]");!W||W.dataset.bid.startsWith("@")||(F={el:W,id:W.dataset.bid,type:W.dataset.type,x:I.clientX,y:I.clientY,moving:!1})}),C.addEventListener("pointermove",I=>{if(!F)return;if(!F.moving){if(Math.hypot(I.clientX-F.x,I.clientY-F.y)<6)return;F.moving=!0,n.current={id:F.id,type:F.type},b.current.onSelect(F.id),F.el.classList.add("is-dragged"),C.body.classList.add("is-dragging","is-moving");try{F.el.setPointerCapture(I.pointerId)}catch{}}let W=C.defaultView,V=C.querySelector(".oui-main"),te=I.clientY<40?-14:I.clientY>W.innerHeight-40?14:0;te&&(V&&V.scrollHeight>V.clientHeight?V.scrollTop+=te:W.scrollBy(0,te)),j=Al(C,I.clientX,I.clientY,n.current),Jn(C,j)});let ce=I=>{if(!F)return;let W=F;if(F=null,!W.moving)return;let V=I.type==="pointerup"?j:null;R(),C.body.classList.remove("is-moving"),ee=!0,setTimeout(()=>{ee=!1},0),V&&b.current.onDrop({id:W.id,type:W.type},V.key,V.index)};C.addEventListener("pointerup",ce),C.addEventListener("pointercancel",ce),C.addEventListener("dragover",I=>{n.current&&(j=Al(C,I.clientX,I.clientY,n.current),Jn(C,j),j&&(I.preventDefault(),I.dataTransfer.dropEffect=n.current.id?"move":"copy"))}),C.addEventListener("dragleave",I=>{(!I.relatedTarget||I.relatedTarget.ownerDocument!==C)&&(j=null,Jn(C,null))}),C.addEventListener("drop",I=>{I.preventDefault();let W=n.current,V=j||W&&Al(C,I.clientX,I.clientY,W);R(),W&&V&&b.current.onDrop(W,V.key,V.index)}),C.addEventListener("dragend",R),C.clearDrag=R,g(C)};G(()=>{if(!p)return;let C=()=>{n.current&&p.body.classList.add("is-dragging")},j=()=>p.clearDrag();return document.addEventListener("dragstart",C),document.addEventListener("dragend",j),()=>{document.removeEventListener("dragstart",C),document.removeEventListener("dragend",j)}},[p]);let A=t.accent;G(()=>{if(!p)return;let C=document.documentElement,j=()=>{p.documentElement.classList.toggle("dark",C.classList.contains("dark")),p.documentElement.classList.toggle("glass",C.classList.contains("glass")),p.documentElement.setAttribute("style",C.getAttribute("style")||""),Or(A,"blue",p.documentElement)};j();let R=new MutationObserver(j);return R.observe(C,{attributes:!0,attributeFilter:["class","style"]}),()=>R.disconnect()},[p,A]),G(()=>{if(!p)return;let C=p.querySelector(".oui-main"),j=C?C.scrollTop:0,R=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=hl(t);let F=p.createElement("template");F.innerHTML=`${xp(t,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,F.content.querySelectorAll("meta, base").forEach(ce=>ce.remove()),p.body.replaceChildren(F.content);let ee=p.querySelector(".oui-main");ee&&(ee.scrollTop=j),p.scrollingElement&&(p.scrollingElement.scrollTop=R)},[p,t,a]),G(()=>{if(!p)return;p.querySelectorAll(".is-picked").forEach(j=>j.classList.remove("is-picked"));let C=r&&p.querySelector(`[data-bid="${r}"]`);if(p.querySelectorAll('details[data-bid]:not([data-type="fold"])').forEach(j=>{j.open=j.dataset.bid===r}),p.querySelectorAll(Oh).forEach(j=>{let R=I=>Array.from(j.querySelectorAll(I)).filter(W=>W.parentElement.closest("[data-bid]")===j),F=R('[data-type="tab"], [data-type="step"]');if(!F.length)return;let ee=C&&F.find(I=>I.contains(C));ee&&(M.current[j.dataset.bid]=ee.dataset.bid);let ce=F.find(I=>I.dataset.bid===M.current[j.dataset.bid])||F[0];F.forEach(I=>{I.hidden=I!==ce}),R("[data-tab-for]").forEach(I=>{let W=I.dataset.tabFor===ce.dataset.bid;I.setAttribute("aria-selected",String(W)),W&&j.dataset.type==="stepdialog"&&Dp(I)})}),Pp(p,C,v.current),_l(p),Tl(p),C){C.classList.add("is-picked");let j=C.getBoundingClientRect(),R=p.defaultView;(j.bottom<0||j.top>R.innerHeight)&&C.scrollIntoView({block:"center"})}E(p)},[p,t,a,r,o,f.w]);let U=Lh[o]||Math.max(f.w,Eh),$=f.w?Math.min(1,f.w/U):1,K=o!=="desktop";return e("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${K?"bg-gray-200/50 dark:bg-gray-900/40":""}`},e("iframe",{ref:m,title:"The page being built",srcDoc:Ah,sandbox:"allow-same-origin allow-scripts",onLoad:L,className:`absolute top-0 border-0 bg-transparent ${K?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${U}px`,height:`${f.h/$}px`,left:`${Math.max(0,(f.w-U*$)/2)}px`,transform:`scale(${$})`,transformOrigin:"top left"}}))},Bp=Rh;var Nr=({icon:t,title:a,subtitle:r,actions:o,children:n})=>e("section",{className:"panel rounded-2xl overflow-hidden"},e("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},e("div",{className:"flex items-center gap-2.5 min-w-0"},t&&e(it,{icon:t,className:"w-8! h-8!"}),e("div",{className:"min-w-0"},e("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),r&&e("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},r))),o&&e("div",{className:"flex items-center gap-0.5 shrink-0"},o)),e("div",{className:"p-3 space-y-3"},n)),Bh=({value:t,onChange:a,optional:r})=>{let[o,n]=y(!1),[i,s]=y(""),l=Wn.filter(c=>c.toLowerCase().includes(i.toLowerCase()));return e("div",null,e("button",{type:"button",onClick:()=>n(!o),"aria-expanded":o,className:`${Je} flex! items-center gap-2 text-left`},t?e(S,{icon:t}):e("span",{className:"w-4"}),e("span",{className:"flex-1 truncate"},t||"No icon"),e(S,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${o?"rotate-180":""}`})),o&&e("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},e("input",{className:Je,placeholder:"Find an icon",value:i,onInput:c=>s(c.currentTarget.value),"aria-label":"Find an icon"}),e("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},r&&e("button",{type:"button",title:"No icon",onClick:()=>{a(""),n(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},e(S,{icon:"ban"})),l.map(c=>e("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),n(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===t?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},e(S,{icon:c}))))))},Ih=({f:t,value:a,onChange:r,pages:o})=>{let n=`insp-${t.key}`,i=t.hint&&e("p",{className:Xt},t.hint);if(t.type==="toggle")return e("div",null,e(At,{size:"sm",checked:!!a,onChange:r},e("span",{className:"text-sm text-gray-700 dark:text-gray-300"},t.label)),i);let s;if(t.type==="textarea")s=e("textarea",{id:n,rows:t.rows||3,spellcheck:!t.mono,className:`${Je} ${t.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>r(l.currentTarget.value)});else if(t.type==="select"||t.type==="page"){let l=t.type==="page"?[["","Pick a page"],...o.map(c=>[c.id,c.title])]:t.options;s=e("select",{id:n,className:Je,value:a??"",onChange:c=>r(c.currentTarget.value)},l.map(([c,d])=>e("option",{key:c,value:c},d)))}else t.type==="icon"?s=e(Bh,{value:a,onChange:r,optional:!0}):t.type==="accent"?s=e("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":t.label},oa.map(l=>e("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>r(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:ya(l)}}))):s=e("input",{id:n,className:Je,value:a??"",placeholder:t.placeholder,onInput:l=>r(l.currentTarget.value)});return e("div",null,e("label",{className:Be,htmlFor:t.type==="icon"||t.type==="accent"?void 0:n},t.label),s,i)},Wa=({fields:t,values:a,onChange:r,pages:o})=>t.filter(n=>!n.show||n.show(a)).map(n=>e(Ih,{key:n.key,f:n,value:a[n.key],onChange:i=>r(n.key,i),pages:o})),Ip=({block:t,pages:a,onProp:r,onParent:o,onUp:n,onDown:i,onCopy:s,onDelete:l})=>{let c=Ee[t.type],d=c.fields.filter(m=>m.group!=="backend"),u=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(t.props)));return e(k,null,e(Nr,{icon:c.icon,title:c.label,subtitle:c.hint,actions:e(k,null,o&&e(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Pick what holds it"),e(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:n},"Move up (Alt+\u2191)"),e(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:i},"Move down (Alt+\u2193)"),e(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate (Ctrl+D)"),e(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?e(Wa,{fields:d,values:t.props,onChange:r,pages:a}):e("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&e(Nr,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},e(Wa,{fields:u,values:t.props,onChange:r,pages:a})))},Fp=({project:t,page:a,onPage:r,onLeft:o,onRight:n,onCopy:i,onDelete:s})=>e(Nr,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Hn(t)[a.id]}`,actions:e(k,null,e(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Earlier in the page list"),e(z,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:n},"Later in the page list"),e(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate the page"),e(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:s,disabled:t.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},e(Wa,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:r})),El=({project:t,onApp:a,onUser:r,onRestart:o})=>e(Nr,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},e(Wa,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:up,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:t,onChange:(n,i)=>a(n,n==="logo"?i.slice(0,2):i)}),e("div",{className:"pt-1 flex flex-wrap gap-2"},t.top==="user"&&e(z,{variant:"secondary",size:"xs",icon:"user",onClick:r},"The user menu"),e(z,{variant:"secondary",size:"xs",icon:"rollback",onClick:o},"Start again from the sample"))),Fh=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:t=>t.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:t=>t.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:t=>t.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:t=>t.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:t=>t.action==="api"},{key:"message",label:"It says",type:"text",show:t=>t.action==="toast"||t.action==="api"&&!t.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:t=>t.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],zh=({items:t,pages:a,onItems:r,onAdd:o})=>{let[n,i]=y(null);return e("div",{className:"space-y-1.5"},t.map((s,l)=>e("div",{key:s.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},e("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},e("button",{type:"button","aria-expanded":n===s.id,onClick:()=>i(n===s.id?null:s.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${s.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},s.icon?e(S,{icon:s.icon,size:14,className:s.danger?"":"text-gray-500 dark:text-gray-400"}):e("span",{className:"w-3.5"}),e("span",{className:"truncate"},s.label||"Entry")),e(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>r(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),e(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===t.length-1,onClick:()=>r(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),e(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>r(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),n===s.id&&e("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},e(Wa,{fields:Fh,values:s,pages:a,onChange:(c,d)=>r(u=>{u[l][c]=d},`entry:${s.id}:${c}`)})))),e(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>i(o())},"Entry"))},zp=({project:t,onUser:a,onItems:r,onAdd:o,onApp:n})=>{let i=t.user;return e(k,null,e(Nr,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:e(z,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:n},"The app\u2019s settings")},e(Wa,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:i,onChange:a}),e("div",null,e("span",{className:Be},"Entries"),e(zh,{items:i.items||[],pages:t.pages,onItems:r,onAdd:o}))),e(Nr,{icon:"server",title:"Backend",subtitle:"Who is signed in"},e(Wa,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:i,onChange:a})))};var Up="oneui_builder",jh=100,Wh=()=>{try{let t=JSON.parse(localStorage.getItem(Up));if(t&&Array.isArray(t.pages)&&t.pages.length)return Gn(t).project}catch{}return pl()},Ll=t=>JSON.parse(JSON.stringify(t)),Ol=t=>`${String(t.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Pl=(t,a,r="text/html")=>{let o=URL.createObjectURL(new Blob([a],{type:r})),n=document.createElement("a");n.href=o,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e4)},jp=t=>{let a=D(t);if(t==="form"&&(a.slots.body=[D("input")]),t==="tabs"){let r=D("tab",{label:"Overview",icon:"main"});r.slots.body=[D("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[r,D("tab",{label:"Details",icon:"list"})]}if(t==="tabcard"||t==="sidetabs"){let r=D("tab",{label:"Overview",icon:"main"});r.slots.body=[D("figures")];let o=D("tab",{label:"Details",icon:"list"});o.slots.body=[D("facts")],a.slots.body=[r,o]}if(t==="dialog"&&(a.slots.body=[D("input")]),t==="stepdialog"){let r=["Kind","Name","Overview"].map(o=>D("step",{label:o}));r[0].slots.body=[D("choicecards",{label:""})],r[1].slots.body=[D("input",{label:"Name",name:"name",placeholder:"",required:!0})],r[2].slots.body=[D("review",{items:`Kind | {network} | 1
Name | {name} | 2`})],a.slots.body=r}return t==="sectioncard"&&(a.slots.body=[D("figures")]),t==="fold"&&(a.slots.body=[D("things")]),a},Uh=({drag:t,onAdd:a})=>e("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},e("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),cl.map(r=>e("div",{key:r},e("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},r),e("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(Ee).filter(([,o])=>o.group===r).map(([o,n])=>e("button",{key:o,type:"button",draggable:!0,title:n.hint||n.label,onDragStart:i=>{t.current={type:o},i.dataTransfer.effectAllowed="copy",i.dataTransfer.setData("text/plain",o)},onDragEnd:()=>{t.current=null},onClick:()=>a(o),className:`${ut} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},e(S,{icon:n.icon,size:18}),e("span",{className:"max-w-full truncate"},n.label))))))),Hh=({open:t,onClose:a,project:r,pageId:o})=>{let[n,i]=y("app"),[s,l]=y("inline"),c=Dr(()=>t?n==="app"?qn(r,{inline:s==="inline"}):n==="project"?`${JSON.stringify(r,null,2)}
`:wp(r,o):"",[t,n,s,r,o]),d=r.pages.find(u=>u.id===o);return e(Fe,{isOpen:t,onClose:a,title:"The code",size:"xl",footer:e(k,null,e(z,{variant:"secondary",icon:"copy",onClick:async()=>he(await kn(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),n==="app"&&e(z,{icon:"download",onClick:()=>Pl(Ol(r),c)},"Download"),n==="project"&&e(z,{icon:"download",onClick:()=>Pl(Ol(r).replace(/\.html$/,".json"),c,"application/json")},"Download"))},e("div",{className:"space-y-3"},e("div",{className:"flex flex-wrap items-center gap-3"},e(zt,{value:n,onChange:i,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),n==="app"&&e(zt,{value:s,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},n==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page. The columns, cards, pictures and dialogs also need the style and script of the whole app\u2019s file.":n==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":s==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":e(k,null,"The file loads One UI from beside it: put ",e("code",{className:"text-xs"},"one-ui-plain.css")," and ",e("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",e("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),e("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},qh=({open:t,onClose:a,onAdd:r})=>{let[o,n]=y("blank"),[i,s]=y("");G(()=>{t&&(n("blank"),s(""))},[t]);let l=()=>r(o,i.trim()||vr[o].page.title);return e(Fe,{isOpen:t,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},e("div",{className:"space-y-4"},e("div",null,e("label",{className:Be,htmlFor:"new-page-title"},"Name"),e("input",{id:"new-page-title",className:Je,value:i,placeholder:vr[o].page.title,onInput:c=>s(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),e("div",null,e("div",{className:Be},"Start from"),e("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(vr).map(([c,d])=>e("button",{key:c,type:"button",onClick:()=>n(c),"aria-pressed":o===c,className:`${ut} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${o===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},e(S,{icon:d.icon,size:20,className:o===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),e("span",{className:"min-w-0"},e("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),e("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Gh=({open:t,onClose:a,onImport:r})=>{let[o,n]=y(""),[i,s]=y(""),[l,c]=y(""),[d,u]=y(!1),m=B(null);G(()=>{t||(n(""),s(""),c(""),u(!1))},[t]);let p=async f=>{if(f){if(c(""),f.size>20*1024*1024){c(`${f.name} is too large to be a page (more than 20 MB).`);return}try{n(await f.text()),s(f.name)}catch(h){c(`${f.name} could not be read: ${h.message}`)}}};return e(Fe,{isOpen:t,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(r(o,i||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},e("div",{className:"space-y-3"},e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),e("div",{className:"flex flex-wrap items-center gap-2"},e(z,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),e("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},i||"or drop one on the box below")),e("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:f=>{p(f.currentTarget.files[0]),f.currentTarget.value=""}}),e("div",null,e("label",{className:Be,htmlFor:"import-text"},"Or paste the text"),e("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Je} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:o,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:f=>{n(f.currentTarget.value),s(""),c("")},onDragOver:f=>{f.dataTransfer.types.includes("Files")&&(f.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:f=>{f.dataTransfer.files.length&&(f.preventDefault(),u(!1),p(f.dataTransfer.files[0]))}})),l&&e(Zt,{tone:"error"},l)))},bt=({children:t})=>e("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},t),Vh=({open:t,onClose:a})=>e(Fe,{isOpen:t,onClose:a,title:"Linking your backend",size:"lg"},e("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},e("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),e("p",null,"In ",e("b",null,"The app")," (click the title bar on the canvas), set ",e("b",null,"Server address"),", e.g. ",e(bt,null,"https://api.example.com"),". It is ",e(bt,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",e(bt,null,"API_HEADERS")," beside it.")),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),e("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",e("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),e("ul",{className:"list-disc pl-5 mt-1 space-y-1"},e("li",null,"a figure with ",e(bt,null,"/api/stats")," and field ",e(bt,null,"orders.today")," shows ",e(bt,null,'{ "orders": { "today": 128 } }')," as 128"),e("li",null,"a table takes a list of objects, ",e(bt,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),e("li",null,"a progress bar takes 0 to 1, or a percent"),e("li",null,"a ",e("b",null,"State")," takes the whole head of a page, ",e(bt,null,'{ "state": "warning", "title": "One drive needs a look", "finding": "Disk 4 is warm" }'),", and each ring the field named on its line; figures, facts and a volume read their fields the same way"),e("li",null,"a status corner (on a card, figure or fact, ",e("b",null,"Status corner")," set to From the server) takes a word: ",e(bt,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms, dialogs and buttons"),e("p",null,"A ",e("b",null,"Dialog")," is a form of its own, opened by a button set to ",e("b",null,"Open a dialog")," with the dialog\u2019s name; it closes once the server has taken it. A form with ",e("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",e("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",e(bt,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),e("p",null,"Click the user menu top right and set ",e("b",null,"Read from"),", e.g. ",e(bt,null,"/api/me"),", answering ",e(bt,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",e("b",null,"Sign out")," entry calls ",e(bt,null,"/api/logout")," with a POST, then goes to the address under ",e("b",null,"Then go to"),", say your sign-in page.")),e("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",e(bt,null,"data-")," attribute on its element, and the script explains itself."))),Wp=(t,a,r,o="auto")=>{let n=Lt(null,"root",a)?{key:"@root",index:null}:null,i=r&&r!=="@app"&&Ge(t.blocks,r);if(!i)return n;if(o!=="after"){let l=Ee[i.block.type],d=(l.slots?Object.keys(l.slots).sort((u,m)=>+!!l.slots[u].optional-+!!l.slots[m].optional):[]).find(u=>Lt(i.block.type,u,a));if(d)return{key:`${i.block.id}:${d}`,index:null};if(o==="inside")return null}let s=i;for(;s&&!Lt(s.parent&&s.parent.type,s.slot,a);)s=s.parent?Ge(t.blocks,s.parent.id):null;return s?{key:Ml(s),index:s.index+1}:n},Dl=(t,a=()=>!0)=>cl.map(r=>({label:r,items:Object.entries(Ee).filter(([o,n])=>n.group===r&&a(o)).map(([o,n])=>({label:n.label,icon:n.icon,onClick:()=>t(o)}))})).filter(r=>r.items.length),Kh=({theme:t,onExit:a})=>{let[r,o]=y(Wh),[n,i]=y(()=>r.pages[0].id),[s,l]=y(null),[c,d]=y("desktop"),[u,m]=y(null),[p,g]=y(null),[f,h]=y(null),b=B({past:[],future:[],key:null,at:0}),M=B(null),v=B(null),E=B(null),L=r.pages.find(_=>_.id===n)||r.pages[0];G(()=>{let _=setTimeout(()=>{try{localStorage.setItem(Up,JSON.stringify(r))}catch{}},300);return()=>clearTimeout(_)},[r]);let A=(_,q=null)=>{let H=b.current,ie=Date.now();q&&q===H.key&&ie-H.at<1500||(H.past.push(JSON.stringify(r)),H.past.length>jh&&H.past.shift()),H.future=[],H.key=q,H.at=ie;let N=Ll(r);_(N,N.pages.find(Y=>Y.id===L.id)||N.pages[0]),o(N)},U=_=>{let q=JSON.parse(_);o(q),q.pages.some(H=>H.id===n)||i(q.pages[0].id),s&&!s.startsWith("@")&&!q.pages.some(H=>Ge(H.blocks,s))&&l(null)},$=()=>{let _=b.current;_.past.length&&(_.future.push(JSON.stringify(r)),_.key=null,U(_.past.pop()))},K=()=>{let _=b.current;_.future.length&&(_.past.push(JSON.stringify(r)),_.key=null,U(_.future.pop()))},C=s&&s!=="@app"?Ge(L.blocks,s):null,j=(_,q,H)=>{let ie=!1;if(!Wp(L,_.type,q,H)){he(_.type==="tab"?"A tab goes in page tabs, a tabbed card or side tabs: pick them, or drop it on them.":_.type==="step"?"A step goes in a step dialog: pick one, or drop it on it.":`${Ee[_.type].label} can\u2019t go there.`,"info");return}A((N,Y)=>{let ne=Wp(Y,_.type,q,H);ne&&(ie=Sl(Y,_,ne.key,ne.index))}),ie&&l(_.id)},R=(_,q=s,H="auto")=>j(jp(_),q,H),F=(_,q,H)=>{if(_.id)A((ie,N)=>$l(N,_.id,q,H)),l(_.id);else{let ie=jp(_.type);A((N,Y)=>Sl(Y,ie,q,H)),l(ie.id)}},ee=(_,q)=>A((H,ie)=>{Ge(ie.blocks,s).block.props[_]=q},`${s}:${_}`),ce=(_,q=s)=>{let H=q&&Ge(L.blocks,q);if(!H)return;let ie=H.index+_;if(ie>=0&&ie<H.list.length){A((Y,ne)=>{let ve=Ge(ne.blocks,q);ve.list.splice(ve.index,1),ve.list.splice(ie,0,ve.block)});return}if(!H.parent)return;let N=Ge(L.blocks,H.parent.id);Lt(N.parent?N.parent.type:null,N.slot,H.block.type)&&A((Y,ne)=>{$l(ne,q,Ml(N),N.index+(_>0?1:0))})},I=(_=s)=>{let q=_&&Ge(L.blocks,_);if(!q)return;let H=So(q.block);A((ie,N)=>{let Y=Ge(N.blocks,_);Y.list.splice(Y.index+1,0,H)}),l(H.id)},W=(_=s)=>{let q=_&&Ge(L.blocks,_);if(!q)return;let H=q.list[q.index+1]||q.list[q.index-1]||q.parent;A((ie,N)=>{let Y=Ge(N.blocks,_);Y.list.splice(Y.index,1)}),l(H?H.id:null)},V=(_=s)=>{let q=_&&Ge(L.blocks,_);q&&(v.current=Ll(q.block))},te=(_=s)=>{V(_),W(_)},be=(_=s,q="after")=>{v.current&&j(So(v.current),_,q)},X=(_,q)=>A((H,ie)=>{ie[_]=q},`page:${L.id}:${_}`),Z=(_,q)=>A(H=>{H[_]=q},`app:${_}`),_e=(_,q)=>A(H=>{H.user[_]=q},`user:${_}`),Te=(_,q=null)=>A(H=>{_(H.user.items)},q),fe=()=>{let _=ea({label:"New entry",icon:"file",page:L.id});return Te(q=>{let H=q.findIndex(ie=>ie.danger);q.splice(H<0?q.length:H,0,_)}),l("@user"),_.id},Me=(_,q)=>{let H=zn(_,q);A(ie=>{ie.pages.splice(ie.pages.findIndex(N=>N.id===L.id)+1,0,H)}),i(H.id),l(null),m(null)},$e=_=>A(q=>{let H=q.pages.findIndex(N=>N.id===L.id),ie=H+_;ie<0||ie>=q.pages.length||q.pages.splice(ie,0,q.pages.splice(H,1)[0])}),pe=()=>{let _={...Ll(L),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${L.title} (copy)`};_.blocks=_.blocks.map(So),A(q=>{q.pages.splice(q.pages.findIndex(H=>H.id===L.id)+1,0,_)}),i(_.id),l(null)},We=()=>{let _=r.pages.findIndex(H=>H.id===L.id),q=r.pages[_+1]||r.pages[_-1];A(H=>{H.pages=H.pages.filter(ie=>ie.id!==L.id)}),i(q.id),l(null),m(null),he(`\u201C${L.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},ct=_=>{A(q=>{Object.keys(q).forEach(H=>delete q[H]),Object.assign(q,_)}),i(_.pages[0].id),l(null)},Ha=()=>{ct(pl()),m(null)},Pt=()=>{let _=window.open("","_blank");if(!_){he("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}_.opener=null;let q=_.document;q.title=`${r.name||"My app"} (preview)`;let H=q.createElement("style");H.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",q.head.appendChild(H);let ie=q.createElement("iframe");ie.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),ie.setAttribute("title",r.name||"My app"),ie.srcdoc=qn(r),q.body.appendChild(ie)},dt=()=>Pl(Ol(r),qn(r)),vt=(_,q)=>{let H;try{H=Sp(_)}catch(ve){return ve.message||String(ve)}H.frame?ct(H.project):(A(ve=>{ve.pages.push(...H.project.pages)}),i(H.project.pages[0].id),l(null)),m(null);let ie=H.project.pages.length,N=`${ie} page${ie===1?"":"s"}`;he(H.frame?`Imported ${q}: ${N}.`:`Imported ${q}: ${N} added.`);let Y=[...H.notes],ne=_p(H.project);return ne&&Y.push(`It has HTML of its own in ${ne===1?"one place":`${ne} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),g(Y.length?{tone:H.kind==="markup"||ne?"warning":"info",title:`What happened to ${q}`,lines:Y}:null),""},ha=({id:_,x:q,y:H})=>{let ie=!!v.current,N=ie&&v.current.type;if(_==="@user"){l("@user"),h({x:q,y:H,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:fe},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(_==="@app"){l("@app"),h({x:q,y:H,title:r.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Pt},{label:"Download",icon:"download",onClick:dt}]});return}let Y=_&&Ge(L.blocks,_);if(!Y){l(null),h({x:q,y:H,title:L.title,items:[{label:"Add",icon:"plus",items:Dl(Ze=>R(Ze,null))},{label:"Paste",icon:"download",disabled:!ie,onClick:()=>be(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!b.current.past.length,onClick:$},{label:"Redo",icon:"refresh",disabled:!b.current.future.length,onClick:K}]});return}l(_);let ne=Ee[Y.block.type],ve=!!ne.slots,ht=Ze=>ve&&Object.keys(ne.slots).some(Kt=>Lt(Y.block.type,Kt,Ze));h({x:q,y:H,title:ne.label,items:[{label:"Add after it",icon:"plus",items:Dl(Ze=>R(Ze,_,"after"))},ve&&{label:"Add inside it",icon:"layers",items:Dl(Ze=>R(Ze,_,"inside"),ht)},"separator",{label:"Cut",icon:"swap",onClick:()=>te(_)},{label:"Copy",icon:"copy",onClick:()=>V(_)},{label:"Paste after it",icon:"download",disabled:!ie,onClick:()=>be(_,"after")},ve&&{label:"Paste inside it",icon:"download",disabled:!ie||!ht(N),onClick:()=>be(_,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>I(_)},"separator",{label:"Move up",icon:"arrowUp",disabled:Y.index===0,onClick:()=>ce(-1,_)},{label:"Move down",icon:"arrowDown",disabled:Y.index===Y.list.length-1,onClick:()=>ce(1,_)},Y.parent&&{label:`Pick the ${Ee[Y.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(Y.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>W(_)}]})},rt=B(null);rt.current=_=>{let q=_.target;if(u||f||q&&q.closest&&q.closest('input, textarea, select, [contenteditable="true"]'))return;let H=_.ctrlKey||_.metaKey,ie=_.key.toLowerCase();H&&ie==="z"?(_.preventDefault(),_.shiftKey?K():$()):H&&ie==="y"?(_.preventDefault(),K()):H&&ie==="d"&&C?(_.preventDefault(),I()):H&&ie==="c"&&C?(_.preventDefault(),V()):H&&ie==="x"&&C?(_.preventDefault(),te()):H&&ie==="v"&&v.current?(_.preventDefault(),be()):(_.key==="Delete"||_.key==="Backspace")&&C?(_.preventDefault(),W()):_.altKey&&_.key==="ArrowUp"&&C?(_.preventDefault(),ce(-1)):_.altKey&&_.key==="ArrowDown"&&C?(_.preventDefault(),ce(1)):_.key==="Escape"&&l(null)},G(()=>{let _=q=>rt.current(q);return document.addEventListener("keydown",_),()=>document.removeEventListener("keydown",_)},[]);let Ue=b.current;return e("div",{ref:E,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},e("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},e(z,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),e("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},e("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},e(S,{icon:"hammer",size:20})),e("div",{className:"min-w-0"},e("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),e("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),e("div",{className:"flex flex-wrap items-center gap-2"},e(z,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:$,disabled:!Ue.past.length},"Undo (Ctrl+Z)"),e(z,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:K,disabled:!Ue.future.length},"Redo (Ctrl+Y)"),e(z,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),e(z,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),e(z,{variant:"outline",icon:"external",onClick:Pt},"Preview"),e(z,{icon:"download",onClick:dt},"Download"),e(z,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),t&&e(Ja,{...t}))),e("div",{className:"flex flex-wrap items-center gap-2"},e(zt,{value:L.id,onChange:_=>{i(_),l(null)},items:r.pages.map(_=>({id:_.id,label:_.title||"Untitled"}))}),e(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),e("div",{className:"flex-1"}),e(zt,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&e(Zt,{tone:p.tone,title:p.title,onClose:()=>g(null)},e("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(_=>e("li",{key:_},_)))),e("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},e(Uh,{drag:M,onAdd:_=>R(_)}),e("div",{className:"h-[75vh] lg:h-auto min-h-0"},e(Bp,{project:r,pageId:L.id,selected:s,device:c,drag:M,onSelect:l,onPage:_=>{i(_),l(null)},onDrop:F,onKey:_=>rt.current(_),onMenu:ha})),e("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},C?e(Ip,{block:C.block,pages:r.pages,onProp:ee,onParent:C.parent?()=>l(C.parent.id):null,onUp:()=>ce(-1),onDown:()=>ce(1),onCopy:()=>I(),onDelete:()=>W()}):s==="@user"&&r.top==="user"?e(zp,{project:r,onUser:_e,onItems:Te,onAdd:fe,onApp:()=>l("@app")}):e(k,null,s!=="@app"&&e("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),s==="@app"&&e(El,{project:r,onApp:Z,onUser:()=>l("@user"),onRestart:()=>m("restart")}),e(Fp,{project:r,page:L,onPage:X,onLeft:()=>$e(-1),onRight:()=>$e(1),onCopy:pe,onDelete:()=>m("delete-page")}),s!=="@app"&&e(El,{project:r,onApp:Z,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),e(Ma,{menu:f,onClose:()=>h(null)}),e(Hh,{open:u==="code",onClose:()=>m(null),project:r,pageId:L.id}),e(qh,{open:u==="page",onClose:()=>m(null),onAdd:Me}),e(Vh,{open:u==="help",onClose:()=>m(null)}),e(Gh,{open:u==="import",onClose:()=>m(null),onImport:vt}),e(Fe,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${L.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:We,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),e(Fe,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:Ha,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),e(Wr,null))},Hp=Kh;var Kp=6e4,qp=60*Kp,Xn=t=>t.map(a=>e("code",{key:a,className:"mr-1.5"},a)),at=({title:t,uses:a,children:r,...o})=>e(ye,{title:t,subtitle:Xn(a),...o},r),Gp={ok:{title:"Everything is running",note:"Last checked 2 minutes ago"},warning:{title:"One drive needs a look",finding:{text:"Disk 4 is warm: 52 \xB0C",so:"Give it more air, or see whether a fan has stopped."}},error:{title:"A drive has failed",finding:{text:"Disk 2 does not answer",so:"Put in a new one; the data is still there.",tone:"error"}},busy:{title:"A drive is being filled again",note:"41 % done, about 3 hours to go"},unknown:{title:"The drives could not be read",note:"The next try is in a minute"}},Ua=Date.now(),Yp=[{text:"An update is ready",when:"now",tone:"info"},{text:"Backup finished",detail:"42 GB copied",when:"10 min ago",tone:"ok",at:Ua-10*Kp},{text:"Disk 4 is warm",when:"3 h ago",tone:"warning",at:Ua-3*qp},{text:"web-01 was started",when:"yesterday",tone:"info",at:Ua-26*qp}],Yh=[{label:"Photos",icon:"image",state:"ok"},{label:"Music",icon:"music",state:"ok"},{label:"Backup",icon:"backup",state:"ok"},{label:"Notes",icon:"fileText",state:"warning",note:"Update",noteTone:"warning"},{label:"Chat",icon:"chat",state:"off"},{label:"Add",icon:"plus",dashed:!0}],Jh=[1,2,3,4].map(t=>({name:`Disk ${t}`,temp:t===4?52:se(29,36),state:t===4?"warning":"ok"})),Jp=()=>{let[t,a]=y("ok"),[r,o]=y(!0),[n,i]=y(!1),[s,l]=y(!1),c=se(8,30);return e(gn,null,e(xt,{icon:"image",title:"Pictures & states",subtitle:"Pages that say how it is before they say anything else"},e(ss,{items:Yp,store:"oneui-demo-notices",onAll:()=>he("The longer history opens here.","info")})),e(la,{key:t,state:t,...Gp[t],actions:e(ms,{onClick:()=>l(!0)}),rings:[{key:"cpu",label:"CPU",pct:c,tone:nr(c)},{key:"memory",label:"Memory",pct:41,tone:nr(41)},{key:"storage",label:"Storage",pct:88,tone:nr(88)}]}),e("div",{className:"flex flex-wrap items-center gap-2 px-1"},e("span",{className:"text-sm text-gray-600 dark:text-gray-400"},Xn(["StateCard"]),"as it is when it is"),Object.keys(Gp).map(d=>e(z,{key:d,variant:d===t?"primary":"secondary",icon:{ok:"check",warning:"warning",error:"error",busy:"refresh",unknown:"help"}[d],onClick:()=>a(d)},d))),s&&e(ps,{onClose:()=>l(!1)},e(Sa,{title:"System",items:[["Model","Example 4-bay"],["Processor","8 cores, 3.2 GHz"],["Memory","32 GB"],["Up for","12 days"],["Hottest","52 \xB0C",{tone:"warn"}]]}),e(Sa,{title:"Network",items:[["IPv4","192.0.2.10"],["MAC","02:00:5e:00:53:01",{mono:!0}]]})),e(or,null,e($a,{title:"Network",note:"Connected",tone:"ok"},e(ua,{large:!0,points:[{id:"net",icon:"globe",label:"Internet",state:"ok",detail:"connected"},{id:"router",icon:"router",label:"Router",state:"ok",detail:"192.0.2.1"},{id:"me",icon:"server",label:"This server",state:"ok",note:"2.5 Gb/s",self:!0}]}),e("div",{className:"mt-3"},e(to,{label:"Received and sent",height:56,points:24,series:[{key:"in",tone:"text-blue-500",values:Array.from({length:24},(d,u)=>10+u+se(0,14))},{key:"out",tone:"text-green-500",values:Array.from({length:24},()=>se(2,9))}]}))),e($a,{title:"data",chips:e(De,{joined:!0,small:!0,items:[{label:"RAID 6"},{label:"btrfs"}]}),state:"warn",actions:e(mo,{icon:"edit",label:"Change",onClick:()=>he("A dialog opens here.","info")})},e("div",{className:"flex flex-wrap items-center gap-6"},e(qe,{size:92,pct:56,value:"56%",tone:nr(56)}),e("div",{className:"flex-1 min-w-52"},e(Ta,{items:[{label:"free",value:"7 TB"},{label:"may fail",value:"2 drives",tone:"ok"},{label:"hottest",value:"52 \xB0C",sub:"Disk 4",tone:"warn"}]}))))),e(at,{title:"What hangs on what",uses:["WiredTiles","DrivePicture"],icon:"controller"},e(ns,{icon:"controller",label:"SATA controller",note:"4 drives"},Jh.map(d=>e("div",{key:d.name,className:`rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40 oui-state-edge ${d.state==="ok"?"oui-state-ok":"oui-state-warn"}`},e(Ct,{kind:"hdd",state:d.state,width:36}),e("span",null,e("span",{className:"block text-sm font-semibold text-gray-900 dark:text-white"},d.name),e("span",{className:"text-xs text-gray-600 dark:text-gray-400"},d.temp," \xB0C")))))),e(at,{title:"Who is connected with whom",uses:["WayMap"],icon:"network"},e(io,{label:"The network",columns:[[{id:"net",icon:"globe",label:"Internet",state:"ok"}],[{id:"me",icon:"server",label:"This server",detail:"192.0.2.10",self:!0}],[{id:"laptop",icon:"monitor",label:"Laptop",detail:"192.0.2.21"},{id:"phone",icon:"smartphone",label:"Phone",detail:"192.0.2.22"},{id:"camera",icon:"camera",label:"Camera",detail:"not reachable",state:"error",detailTone:"error"}]],links:[{from:"net",to:"me",state:"ok"},{from:"me",to:"laptop",state:"ok"},{from:"me",to:"phone",state:"ok"},{from:"me",to:"camera",state:"error"}]})),e(or,null,e(at,{title:"Apps",uses:["AppGrid","AppTile"],icon:"apps"},e(oo,null,Yh.map(d=>e(no,{key:d.label,...d,onClick:()=>he(`${d.label} opens here.`,"info")})))),e(at,{title:"Machines",uses:["ThingRow","GlyphTile"],icon:"server"},e("div",{className:"space-y-2"},e(jt,{icon:"server",tone:"on",label:"web-01",note:"4 cores \xB7 8 GB",actions:e(mo,{icon:"more",label:"More"})}),e(jt,{icon:"monitor",tone:"warning",mark:"warning",label:"desktop",note:"Asks for a restart",noteTone:"warning",actions:e(z,{icon:"refresh",variant:"secondary"},"Restart")}),e(jt,{icon:"terminal",tone:"off",dim:!0,label:"build-01",note:"8 cores \xB7 16 GB",actions:e(z,{icon:"start"},"Start")}),e("div",{className:"flex flex-wrap gap-2 pt-1"},e(Nt,{icon:"wifi"}),e(Nt,{icon:"shieldCheck",tone:"on"}),e(Nt,{icon:"thermometer",tone:"warning",mark:"warning"}),e(Nt,{icon:"hardDrive",tone:"error",mark:"error"}),e(Nt,{icon:"music",hue:"#8b5cf6"}),e(Nt,{icon:"refresh",spin:!0}))))),e(at,{title:"On or off",uses:["SwitchTile","TileRows"],icon:"power"},e(rs,{min:240},e(go,{icon:"wifi",label:"Wireless",note:r?"Two devices are connected":"Off",checked:r,onChange:o}),e(go,{icon:"user",label:"Guests",note:n?"They reach the internet only":"Nobody else gets in",checked:n,onChange:i}),e(go,{icon:"shield",label:"Firewall",note:"Always on here",checked:!0,disabled:!0,onChange:()=>{}}))),e(at,{title:"Machines, cards, fans and temperatures",uses:["MachinePicture","CardPicture","ChipPicture","FanPicture","ThermoPicture"],icon:"monitor"},e("div",{className:"flex flex-wrap items-center justify-around gap-6"},e(Ea,{state:"run",os:"windows",width:150}),e(Ea,{state:"run",os:"linux",width:150}),e(Ea,{state:"off",width:150}),e(co,{fans:2}),e(uo,null),e(_a,{rpm:1240,state:"ok"}),e(_a,{rpm:0,state:"error"}),e(_a,{rpm:null}),e(Aa,{celsius:34,state:"ok"}),e(Aa,{celsius:71,state:"warning"}),e(Aa,{celsius:92,state:"error"}))),e(or,null,e("div",{className:"space-y-2"},e("div",{className:"px-1 text-sm text-gray-600 dark:text-gray-400"},Xn(["Waiting"]),"while the first answer is on its way"),e(gs,{rows:1})),e("div",{className:"space-y-2"},e("div",{className:"px-1 text-sm text-gray-600 dark:text-gray-400"},Xn(["NotRead"]),"when there is none"),e(fs,{title:"The network could not be read",error:"The server did not answer.",retry:()=>he("Asked again.","info")}))))},Rl=86400,Xh=[{key:"photos",name:"Photos",dir:!0,kind:"folder",mtime:Ua/1e3-Rl},{key:"plan",name:"Plan.pdf",kind:"pdf",size:24e5,mtime:Ua/1e3-400},{key:"song",name:"Morning.flac",kind:"audio",size:31e6,mtime:Ua/1e3-9*Rl},{key:"film",name:"Holiday.mp4",kind:"video",size:11e8,mtime:Ua/1e3-40*Rl,badge:"shared"}],Vp=as([{dev:"nvme0n1",name:"Example SSD 1 TB"},{dev:"nvme1n1",name:"Example SSD 1 TB"},{dev:"sda",name:"Example HDD 8 TB"}]),Xp=()=>{let[t,a]=y(new Set),[r,o]=y(new Date),n=Array.from({length:12},(i,s)=>({id:s,kind:s<8?"P-cores":"E-cores",pct:se(2,96),off:s===11}));return e(gn,null,e(xt,{icon:"trend",title:"Figures & files",subtitle:"Values as bars and lines, what happened, folders"}),e(or,null,e(at,{title:"Memory",uses:["UsageFigures"],icon:"memory"},e(lo,{total:32,rest:"free",items:[{id:"used",label:"Used",text:"12.4 GB",value:12.4,tone:"bg-blue-500",large:!0},{id:"cache",label:"Cache",text:"9.1 GB",value:9.1,tone:"bg-violet-500"},{id:"free",label:"Free",text:"10.5 GB",value:10.5,large:!0}]})),e(at,{title:"Who has how much",uses:["Shares"],icon:"swap"},e(so,{total:32,items:[{id:"a",label:"web-01",value:8,text:"8 GB"},{id:"b",label:"desktop",value:12,text:"12 GB"}],rest:{label:"Free",text:"12 GB"}})),e(at,{title:"Cores",uses:["CoreBars"],icon:"cores"},e(ro,{cores:n})),e(at,{title:"In short",uses:["FactTile","Figures"],icon:"info"},e("div",{className:"space-y-4"},e(Xr,{icon:"cpu",caption:"Processor",value:"8 cores",pills:[{label:"3.2 GHz"},{label:"48 \xB0C"}],wrap:!0}),e(Ta,{items:[{label:"Running",value:4},{label:"Stopped",value:1},{label:"Hottest",value:"61 \xB0C",sub:"Disk 4",tone:"warn"}]}),e(Ta,{tiles:!0,items:[{label:"Clock",icon:"gauge",hue:"text-blue-500",value:"3.2 GHz",title:"At most 4.7 GHz"},{label:"Memory",icon:"memory",hue:"text-purple-500",value:"12 GB",title:"Of 32 GB"},{label:"Hottest",icon:"thermometer",hue:"text-cyan-500",value:"61 \xB0C",sub:"Disk 4",tone:"warn"},{label:"Power",icon:"zap",hue:"text-amber-500",value:"34 W"}]}))),e(at,{title:"Exact values",uses:["Facts","Secret","DeviceName"],icon:"list"},e(Sa,{items:[["IPv4","192.0.2.10"],["MAC",e(rr,{key:"mac",value:"02:00:5e:00:53:01",what:"MAC"})],["Serial",e(rr,{key:"sn",value:"EXAMPLE-0001",what:"Serial"})],["System drive",e(dn,{key:"d1",of:Vp("nvme0n1")})],["Second drive",e(dn,{key:"d2",of:Vp("nvme1n1")})]]})),e(at,{title:"What happened",uses:["Timeline"],icon:"history"},e(ca,{items:Yp})),e(at,{title:"Can and cannot",uses:["CanList","ProsCons"],icon:"check"},e("div",{className:"space-y-4"},e(fo,{items:[{id:"h264",ok:!0,label:"H.264 video",note:"Plays everywhere",word:"GPU"},{id:"av1",ok:!1,label:"AV1 video",word:"CPU, slower"},{id:"hdr",ok:null,label:"HDR",note:"Not tried yet"}]}),e(hn,{pros:["Any two drives may fail.","Can grow by one drive at a time."],cons:["Two drives of space go to the protection."]}))),e(at,{title:"A month",uses:["MonthCalendar"],icon:"calendar"},e("div",{className:"max-w-sm mx-auto"},e(rn,{now:new Date,day:r,onDay:o,marks:i=>i.getDate()%9===4})))),e(at,{title:"A list folded away",uses:["Fold"],icon:"chevronRight"},e(ln,{title:"In use",count:2,defaultOpen:!0},e("div",{className:"space-y-2"},e(jt,{icon:"image",tone:"on",label:"Photos",note:"Since 12 days"}),e(jt,{icon:"music",tone:"on",label:"Music",note:"Since 3 days"}))),e(ln,{title:"Installed, not running",count:1,badges:[{label:"1 update",status:"info"}]},e(jt,{icon:"chat",tone:"off",dim:!0,label:"Chat",note:"Stopped"}))),e(at,{title:"A folder",uses:["PlaceList","PathBar","FileView"],icon:"folder"},e("div",{className:"flex max-lg:flex-col gap-4"},e(Os,{className:"lg:w-56 shrink-0",path:"/data/shared",onGo:i=>he(i,"info"),folders:async()=>[],sections:[{id:"places",label:"Places",rows:[{path:"/data/shared",label:"Shared",sub:"7 TB free",icon:"folder",pct:56},{path:"/usb",label:"USB stick",sub:"12 GB free",icon:"usb",pct:80}]}]}),e("div",{className:"min-w-0 flex-1"},e(Ds,{rows:Xh,selected:t,onSelect:a,onOpen:i=>he(`${i.name} opens here.`,"info"),lookKey:"oneui_demo_files",menuOf:()=>[{key:"F2",label:"Rename",icon:"rename",main:!0,onClick:()=>he("Renamed.")},{key:"Delete",label:"Delete",icon:"trash",tone:"danger",main:!0,onClick:()=>he("Deleted.")}],actions:e(z,{icon:"folderPlus",onClick:()=>he("A new folder.","info")},"New folder"),address:e(Ls,{path:"/data/shared",parent:"/data",crumbs:[{label:"Shared",path:"/data/shared"}],onNavigate:i=>he(i,"info")})})))),e(Zt,{tone:"info"},"What is shown elsewhere in the demo: drives and layouts, choices and steps on ",e("b",null,"Forms & settings"),", the mainboard and path on ",e("b",null,"Buttons & badges"),", the photo viewer and the music player on ",e("b",null,"Tables & lists"),"."))};var ke=new URLSearchParams(location.search);ke.has("dark")&&Qe("darkMode",ke.get("dark")==="1");ke.has("accent")&&Qe("accentColor",ke.get("accent"));ke.has("glass")&&Qe("surfaceGlass",ke.get("glass")==="1");ke.has("wallpaper")&&Qe("wallpaper",ke.get("wallpaper"));ke.has("layout")&&Qe("uiLayout",ke.get("layout"));if(ke.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var Zh=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"pictures",label:"Pictures & states",icon:"image",section:"Elements"},{id:"figures",label:"Figures & files",icon:"trend",section:"Elements"},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],Qh=t=>t>.85?"bg-red-500":t>.7?"bg-amber-500":"bg-blue-500",ex=t=>`${Math.round(t*100)}%`,Zn=({label:t,value:a,detail:r,color:o})=>e("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},e("div",{className:"flex items-baseline justify-between"},e("span",{className:"text-xs text-gray-500 dark:text-gray-400"},t),e("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},ex(a))),e(La,{value:a,tone:o||Qh(a)}),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},r)),tx=()=>{let[t]=y(Gs),[a]=y(()=>Tn(5)),[r]=y(()=>Vs(5)),[o]=y(()=>Ys(5)),[n,i]=y("details"),[s,l]=Zi("overview"),[c,d]=y(!1),[u,m]=y(ke.get("help")==="1"),p=a.filter(f=>f.status!=="success").length,g=()=>{d(!0),setTimeout(()=>{d(!1),he("Up to date.")},700)};return e("div",{className:"space-y-6"},e(xt,{icon:"main",title:"Overview",subtitle:`${t.name} \xB7 ${t.members} members \xB7 started ${t.created}`,onHelp:()=>m(!0)},e(Qi,{on:s,onChange:l,onRefresh:g,busy:c,every:30}),e(z,{icon:"plus"},"New task")),e(Fe,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},e("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},e("p",null,"The overview shows how ",t.name," stands: progress, budget, storage and how the team feels about it."),e("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),e("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},e(Zn,{label:"Progress",value:t.progress,detail:`${se(10,60)} of ${se(61,90)} tasks done`,color:"bg-blue-500"}),e(Zn,{label:"Budget used",value:t.budget,detail:`\u20AC${se(2,40)},${se(100,999)} of \u20AC${se(41,60)},000`}),e(Zn,{label:"Storage",value:t.storage,detail:`${se(2,40)} GB of 50 GB`}),e(Zn,{label:"Happiness",value:t.happiness,detail:`From ${se(20,90)} answers`,color:"bg-green-500"})),e("div",{className:"grid gap-6 xl:grid-cols-3"},e(Xi,{className:"xl:col-span-2",value:n,onChange:i,tabs:[{id:"details",title:"Project details",subtitle:t.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},n==="details"?e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Oe,{label:"Project ID",value:t.id}),e(Oe,{label:"Owner",value:t.owner,mono:!1}),e(Oe,{label:"Contact",value:vu(t.owner)}),e(Oe,{label:"Office",value:t.city,mono:!1}),e(Oe,{label:"Started",value:t.created,mono:!1}),e(Oe,{label:"Version",value:Hs()})):e("div",{className:"space-y-2"},a.map(f=>e("div",{key:f.name,className:`${ut} px-3 py-2 flex items-center justify-between gap-3`},e("div",{className:"flex items-center gap-3 min-w-0"},e(S,{icon:"user",className:"text-gray-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},f.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.role))),e(Ke,{status:f.status,label:f.statusLabel}))))),e(ye,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},e("ul",{className:"space-y-3"},o.map((f,h)=>e("li",{key:h,className:"flex items-start gap-3"},e("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm text-gray-900 dark:text-white"},f.who," ",f.text),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.ago))))))),e(ye,{title:"Tasks",subtitle:`${r.filter(f=>f.done).length} of ${r.length} done`,icon:"check",actions:e(z,{variant:"secondary",size:"xs",icon:"plus"},"Add")},e("table",{className:"data-table w-full text-sm"},e("thead",null,e("tr",null,e("th",null,"Task"),e("th",null,"Owner"),e("th",null,"Due"),e("th",null,"Status"),e("th",{className:"text-right"},"Actions"))),e("tbody",null,r.map(f=>e("tr",{key:f.title},e("td",{className:"font-medium text-gray-900 dark:text-white"},f.title),e("td",{className:"text-gray-600 dark:text-gray-300"},f.owner),e("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},f.due),e("td",null,e(Ke,{status:f.status,label:f.statusLabel})),e("td",{className:"text-right whitespace-nowrap"},e(z,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),e(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},Ot=({title:t,subtitle:a,icon:r,children:o})=>e(ye,{title:t,subtitle:a,icon:r},o),ax=[{id:"ext4",picture:"blocks",text:"Simple and proven",badge:"Recommended",read:1,write:1,snap:"No"},{id:"xfs",picture:"fast",text:"Fast with large files",read:2,write:2,snap:"No"},{id:"btrfs",picture:"layers",text:"Snapshots and compression",read:0,write:-1,snap:"Yes"}],Zp=[{id:"raid6",title:"Two drives may fail",term:"RAID 6",drives:4,parity:2,use:2,fail:"2 drives",read:1,write:-2,badge:"Recommended",pros:["Any two drives may fail."],cons:["Two drives of space go to the protection."]},{id:"linear",title:"Joined end to end",drives:4,how:"chain",use:4,fail:"none",read:0,write:0},{id:"raid3",title:"Three copies",drives:5,copies:"all",use:0,fail:"",off:"At least 5 drives"}],rx=()=>{let[t,a]=y(!1),[r,o]=y(0),[n,i]=y("ext4"),[s,l]=y("raid6"),[c,d]=y("media"),u=Zp.find(p=>p.id===s);return e(k,null,e(z,{icon:"plus",onClick:()=>{o(0),a(!0)}},"Create volume"),e(hs,{isOpen:t,onClose:()=>a(!1),title:"Create volume",steps:[{id:"name",label:"Name & file system",problem:c?"":"The volume needs a name."},{id:"safe",label:"Protection"},{id:"check",label:"Review"}],step:r,onStep:o,onFinish:()=>{a(!1),he("Volume created.")},info:r>0&&e(yo,{label:"Space",parts:[{label:"Usable",value:u.use,text:`${u.use*8} TB`,tone:"use"},{label:"For protection",value:4-u.use,text:`${(4-u.use)*8} TB`,tone:"safe"}]})},r===0&&e("div",{className:"space-y-5"},e("label",{className:"block max-w-sm text-sm font-semibold text-gray-900 dark:text-white"},"Name",e("input",{type:"text",className:"mt-2 w-full px-3 py-1.5 rounded-lg text-sm font-normal border border-gray-300 dark:border-transparent bg-white dark:bg-white/10",value:c,onInput:p=>d(p.currentTarget.value)})),e(bn,{label:"File system",note:"Cannot be changed later",value:n,onChange:i,min:210},ax.map(p=>e(xn,{key:p.id,value:p.id,title:p.id,text:p.text,badge:p.badge,picture:e(ma,{name:p.picture}),facts:[{label:"Speed",value:e(pr,{items:[{label:"Read",level:p.read},{label:"Write",level:p.write}]})},{label:"Snapshots",value:p.snap,tone:p.snap==="Yes"?"good":"quiet"}]}))),e(ur,{lead:"Compared with each other"})),r===1&&e("div",{className:"space-y-3"},e(vo,null),e(bn,{label:"Protection",value:s,onChange:l},Zp.map(p=>e(xn,{key:p.id,row:!0,value:p.id,title:p.title,term:p.term,badge:p.badge,disabled:!!p.off,reason:p.off,pros:p.pros,cons:p.cons,picture:e(wo,{drives:p.drives,parity:p.parity,copies:p.copies,how:p.how}),facts:p.off?[]:[{label:"Usable",value:`${p.use*8} TB`,width:"4rem"},{label:"Speed",value:e(pr,{items:[{label:"Read",level:p.read},{label:"Write",level:p.write}]}),width:"9rem"},{label:"May fail",value:p.fail,tone:p.fail==="none"?"bad":"good",width:"4.5rem"}]})))),r===2&&e(bo,{onEdit:o,rows:[{label:"Name",value:c,step:0},{label:"File system",value:n,step:0},{label:"Protection",value:u.title,step:1}]})))},Cr=({children:t})=>e("div",{className:`${ut} px-3 py-2 flex items-center justify-between gap-3 text-sm`},t),ox=()=>{let[t,a]=y("status"),[r]=y(()=>Ks());return e(Zr,{side:"left",value:t,onChange:a,label:"Server views",actions:e(z,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${se(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${r.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},t==="status"&&e("div",{className:"flex flex-wrap justify-around gap-4 py-2"},e(qe,{label:"CPU",pct:r.cpu}),e(qe,{label:"Memory",pct:r.memory}),e(qe,{label:"Storage",pct:r.storage})),t==="storage"&&e("div",{className:"space-y-3"},r.volumes.map(o=>e("div",{key:o.name},e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},e("span",null,o.name),e("span",null,o.pct,"%")),e(La,{value:o.pct/100,tone:o.pct>=90?"bg-red-500":o.pct>=70?"bg-amber-500":"bg-green-500"})))),t==="network"&&e("div",{className:"space-y-2"},e(Cr,null,e("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),e(De,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${se(10,99)}`,mono:!0}]})),e(Cr,null,e("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),e(De,{items:[{label:"No cable"}]}))),t==="alerts"&&e("div",{className:"space-y-2"},e(Cr,null,e("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),e(Ke,{status:"error",label:"Storage"})),e(Cr,null,e("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),e(Ke,{status:"warning",label:"Network"}))))},nx=()=>{let[t,a]=y(!0),[r,o]=y(!1);return e("div",{className:"flex flex-col items-start gap-3"},e(At,{checked:t,onChange:a},"Email me when a task is done"),e(At,{checked:r,onChange:o},"Show finished tasks"))},ix=()=>{let[t,a]=y("overview"),[r]=y(Gs),[o]=y(()=>Vs(4)),[n]=y(()=>Tn(3)),i=o.filter(s=>!s.done).length;return e(Zr,{side:"right",size:"lg",value:t,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:r.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${o.length-i} of ${o.length} done`,count:i},{id:"people",label:"People",icon:"user",subtitle:`${n.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},t==="overview"&&e("div",{className:"space-y-3"},e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Oe,{label:"Owner",value:r.owner,mono:!1}),e(Oe,{label:"Project ID",value:r.id}),e(Oe,{label:"Office",value:r.city,mono:!1}),e(Oe,{label:"Started",value:r.created,mono:!1})),e("div",null,e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},e("span",null,"Progress"),e("span",null,Math.round(r.progress*100),"%")),e(La,{value:r.progress}))),t==="tasks"&&e("div",{className:"space-y-2"},o.map(s=>e(Cr,{key:s.title},e("div",{className:"min-w-0"},e("div",{className:"font-medium text-gray-900 dark:text-white truncate"},s.title),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.owner)),e(Ke,{status:s.status,label:s.statusLabel})))),t==="people"&&e("div",{className:"space-y-2"},n.map(s=>e(Cr,{key:s.name},e("div",null,e("div",{className:"font-medium text-gray-900 dark:text-white"},s.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.role)),e(Ke,{status:s.status,label:s.statusLabel})))),t==="settings"&&e(nx,null))},sx={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},lx=()=>{let[t,a]=y("activity"),[r,o]=y({summary:"today",activity:"all",files:"recent",settings:"general"}),[n]=y(()=>Ys(4)),[i]=y(()=>se(3,30)),s=sx[t],l=s.find(c=>c.id===r[t])||s[0];return e("div",{className:"space-y-4"},e(on,{value:t,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:i},{id:"settings",label:"Settings",icon:"settings"}]}),e(Zr,{side:"left",value:l.id,onChange:c=>o({...r,[t]:c}),tabs:s,label:"Subtabs"},e("ul",{className:"space-y-3"},n.map((c,d)=>e("li",{key:d,className:"flex items-start gap-3"},e("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},Bl=({children:t})=>e("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},t),cx=()=>{let[t,a]=y("all");return e("div",{className:"space-y-6"},e(xt,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(Ot,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},e("div",{className:"space-y-4"},e("div",{className:"flex flex-wrap gap-2"},e(z,{icon:"check"},"Primary"),e(z,{variant:"secondary",icon:"edit"},"Secondary"),e(z,{variant:"outline",icon:"plus"},"Outline"),e(z,{variant:"ghost",icon:"more"},"Ghost"),e(z,{variant:"success",icon:"success"},"Success"),e(z,{variant:"warning",icon:"warning"},"Warning"),e(z,{variant:"danger",icon:"trash"},"Danger")),e("div",{className:"flex flex-wrap items-center gap-2"},e(z,{size:"xs",icon:"plus"},"Extra small"),e(z,{size:"sm",icon:"plus"},"Small"),e(z,{size:"md",icon:"plus"},"Medium"),e(z,{size:"lg",icon:"plus"},"Large")),e("div",{className:"flex flex-wrap items-center gap-2"},e(z,{icon:"download"},"Download"),e(z,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),e(z,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),e(z,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),e(z,{disabled:!0,icon:"ban"},"Disabled")))),e(Ot,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},e("div",{className:"flex flex-wrap gap-2"},e(Ke,{status:"success",label:"Done"}),e(Ke,{status:"warning",label:"Waiting"}),e(Ke,{status:"error",label:"Overdue"}),e(Ke,{status:"info",label:`v${Hs()}`}),e(Ke,{label:"Archived"}))),e(Ot,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},e("div",{className:"space-y-3"},e(De,{items:[{label:`${se(3,9)} online`,status:"success"},{label:`${se(1,3)} away`,status:"warning"},{label:`${se(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),e("div",{className:"flex flex-wrap items-center gap-2"},e(De,{joined:!0,items:[{label:`${se(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),e(De,{joined:!0,items:[{label:`${(Mt()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${se(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),e(De,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),e(Ot,{title:"BoardView",subtitle:"A mainboard and what is in it, with live readings",icon:"cpu"},e("div",{className:"relative min-h-60"},e(ts,{board:"ASRock Z790 PG Lightning",cpu:{type:"Core i5-14400",name:"CPU",pills:[{text:"2.3 GHz"},{text:"47 \xB0C"},{text:"6.4 W"}]},cards:[{key:"gpu",type:"RTX 4070",name:"GPU",pills:[{text:"2.6 GHz"},{text:"84 \xB0C",tone:"warn"}]},{key:"nic",type:"Intel X550T",name:"eth1",pills:[{text:"10 Gb/s"}]}],ports:[{key:"lan",type:"Intel I226-V",name:"eth0",pills:[{text:"2.5 Gb/s"}]}],nvme:[{key:"n1",type:"NVMe SSD 1TB",name:"NVMe 1",pills:[{text:"954 GB"},{text:"36 \xB0C"}]},{key:"n2",type:"NVMe SSD 2TB",name:"NVMe 2",pills:[{text:"1.8 TB"},{text:"38 \xB0C"}]}],memory:{type:"DDR5 5600 MT/s",name:"RAM",pills:[{text:"32 GB"}]},drives:[{key:"d1",type:"HDD 18TB",name:"HDD 1",pills:[{text:"18 TB"},{text:"41 \xB0C"}]}]}))),e(Ot,{title:"PathLine",subtitle:"The way from here to there, and where it breaks",icon:"globe"},e(ua,{large:!0,label:"Way to the internet",points:[{id:"net",icon:"globe",label:"Internet",detail:"connected",state:"ok"},{id:"router",icon:"server",label:"Router",detail:"192.168.1.1",state:"ok"},{id:"me",icon:"chip",label:"This device",detail:"192.168.1.20",state:"ok",self:!0,note:"2.5 Gb/s"}]})),e(Ot,{title:"DrivePicture",subtitle:"A drive with its state; no mark where nobody has looked",icon:"hardDrive"},e("div",{className:"flex flex-wrap items-end gap-6"},e(Ct,{kind:"hdd",state:"ok"}),e(Ct,{kind:"ssd",state:"warning"}),e(Ct,{kind:"hdd",state:"error"}),e(Ct,{kind:"ssd"}),e(Ct,{kind:"hdd",free:!0}))),e(Ot,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},e("div",{className:"flex flex-wrap items-start gap-6"},e(qe,{label:"Storage",pct:se(20,60)}),e(qe,{label:"Budget",pct:se(72,88)}),e(qe,{label:"Seats",pct:se(91,99)}),e(qe,{label:"Not measured",pct:null}),e(qe,{label:"Cores given",pct:se(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),e(Ot,{title:"StepDialog and ChoiceCard",subtitle:"A create in a few steps, its choices as cards",icon:"check"},e("div",{className:"space-y-4"},e(rx,null),e(ur,{lead:"Levels"}))),e(Ot,{title:"Drawing and PathLine",subtitle:"Small drawings that say what a choice does; the way from here to there",icon:"image"},e("div",{className:"space-y-4"},e("div",{className:"flex flex-wrap gap-3"},["bridge","nat","isolated","bond","guarded","windows","upscable","wifisend","bothways","tohome","cameramotion","television","photo","chat"].map(r=>e(ma,{key:r,name:r}))),e(sr,{label:"Drives"},e(pa,{kind:"hdd",state:"ok",name:"SATA 1",lines:["7.3 TB","34 \xB0C"],says:"Fine"}),e(pa,{kind:"hdd",state:"error",name:"SATA 2",lines:["7.3 TB",{text:"Read errors",tone:"bad"}],says:"Read errors"}),e(pa,{kind:"ssd",state:"ok",name:"M.2 1",lines:["932 GB","41 \xB0C"],says:"Fine"}),e(pa,{kind:"hdd",free:!0,name:"SATA 3",lines:["7.3 TB"],says:"Free"})),e(ua,{label:"Way to the internet",points:[{id:"me",icon:"server",label:"This device",state:"ok",says:"Cable connected"},{id:"router",icon:"network",label:"Router",state:"ok",says:"Answers"},{id:"net",icon:"globe",label:"Internet",state:"unknown",says:"Not checked"}]}))),e(Ot,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},e(zt,{value:t,onChange:a,items:[{id:"all",label:"All",count:se(20,90)},{id:"open",label:"Open",count:se(3,20)},{id:"done",label:"Done",count:se(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),e(Ot,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},e("div",{className:"flex items-center gap-3 mb-3"},e(it,{icon:"user"}),e(it,{icon:"success",tone:"text-green-600"}),e(it,{icon:"warning",tone:"text-amber-500"}),e(it,{icon:"spinner",tone:"text-blue-600",spin:!0})),e("div",{className:"grid gap-3 sm:grid-cols-3"},e(Oe,{label:"Order",value:Sn("ORD")}),e(Oe,{label:"Customer",value:Ut(),mono:!1}),e(Oe,{label:"City",value:Us(),mono:!1})))),e("div",{className:"grid gap-6 xl:grid-cols-2"},e("div",{className:"space-y-2"},e(Bl,null,"SideTabs on the left, with a count"),e(ox,null)),e("div",{className:"space-y-2"},e(Bl,null,"Large SideTabs on the right, the names down the tabs"),e(ix,null))),e("div",{className:"space-y-2"},e(Bl,null,"PageTabs, with SideTabs as their subtabs"),e(lx,null)))},dx=()=>{let[t,a]=y(()=>ku(4)),[r,o]=y(Ut),[n,i]=y(!0),[s]=y(()=>Tn(4)),[l,c]=y(()=>[0,2]),[d,u]=y("mentions"),[m,p]=Li(),[g,f]=y("08:30"),[h,b]=y(""),[M,v]=y(45),[E,L]=y(2.4),[A,U]=y("normal"),[$,K]=y("15");return G(()=>{if(ke.get("open")!=="time")return;let C=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(C)},[]),e("div",{className:"space-y-6"},e(xt,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(ye,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},e("div",{className:"space-y-3"},e("div",null,e("label",{className:Be},"Display name"),e("input",{className:Je,value:r,onInput:C=>o(C.currentTarget.value)}),e("p",{className:Xt},"This is how others see you.")),e("div",null,e("label",{className:Be},"Reminder"),e("select",{className:Je},e("option",null,"Every day at 09:00"),e("option",null,"Every Monday"),e("option",null,"Never"))),e("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},e("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&e(Zt,{tone:"error"},m.text),e("div",{className:"flex justify-end gap-2 pt-1"},e(z,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),e(z,{icon:"check",onClick:()=>p(r.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),e(ye,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},e("div",{className:"grid gap-3 sm:grid-cols-2"},e("div",null,e("label",{className:Be},"Starts at"),e(Cn,{value:g,onChange:f,label:"Starts at"}),e("p",{className:Xt},"In steps of 5 minutes.")),e("div",null,e("label",{className:Be},"Ends at"),e(Cn,{value:h,onChange:b,step:15,start:"17:00",label:"Ends at"}),e("p",{className:Xt},"In steps of 15 minutes, starting at 17:00.")))),e(ye,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},e("div",{className:"space-y-1"},t.map((C,j)=>e("div",{key:C.name,className:"flex items-center justify-between gap-3 py-1.5"},e("div",null,e("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},C.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},C.hint)),e(At,{label:C.name,checked:C.on,onChange:R=>a(t.map((F,ee)=>ee===j?{...F,on:R}:F))}))),e("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},e(At,{checked:n,onChange:i},"Compact rows"),e(At,{size:"sm",checked:!n,onChange:C=>i(!C)},"Small, for a toolbar")))),e(ye,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},e("div",{className:"space-y-4"},e("div",null,e("label",{className:Be},"Volume"),e(Qr,{value:M,onInput:v,format:C=>`${C} %`,"aria-label":"Volume"})),e("div",null,e("label",{className:Be},"Highest clock"),e(Qr,{value:E,min:.8,max:5.2,step:.1,onInput:L,format:C=>`${C.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),e("p",{className:Xt},"With ends: the lowest and highest value under the track.")),e("div",null,e("label",{className:Be},"Notify me from"),e(sn,{"aria-label":"Notify me from",value:A,onChange:U,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),e("div",{className:"flex items-start gap-3"},e("div",{className:"w-40 shrink-0"},e("label",{className:Be},"Lock name"),e("input",{className:Je,value:"Desk",readOnly:!0})),e("div",{className:"flex-1 min-w-0"},e("label",{className:Be},"Lock after (minutes)"),e(sn,{"aria-label":"Lock after",value:$,onChange:K,items:["1","5","10","15","30","60","120"].map(C=>({id:C,label:`${C} min`}))}))),e("p",{className:Xt},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),e(ye,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},e("div",{className:"grid gap-4 sm:grid-cols-2"},e("div",null,e("div",{className:Be},"Who can edit"),e("div",{className:"space-y-1.5 mt-1"},s.map((C,j)=>e("label",{key:C.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},e("input",{type:"checkbox",checked:l.includes(j),onChange:R=>c(R.currentTarget.checked?[...l,j]:l.filter(F=>F!==j))}),C.name)),e("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},e("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),e("div",null,e("div",{className:Be},"Notify me about"),e("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([C,j])=>e("label",{key:C,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},e("input",{type:"radio",name:"notify",checked:d===C,onChange:()=>u(C)}),j)))))),e(ye,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},e("div",{className:"space-y-2"},e(mr,{label:"Share link:",value:`https://example.com/share/${qs().slice(0,10)}`}),e(mr,{label:"Sample key:",value:qs()})))))},ux=["Design","Finance","Marketing","Archive"],px=(t,a,r)=>[{label:"Open",icon:"external",onClick:()=>he(`Opened ${t.name}.`,"info")},{label:"Starred",checked:a.includes(t.name),onClick:()=>r(a.includes(t.name)?a.filter(o=>o!==t.name):[...a,t.name])},{label:"Move to",icon:"swap",items:ux.map(o=>({label:o,onClick:()=>he(`Moved ${t.name} to ${o}.`)}))},{label:"Copy link",icon:"link",onClick:()=>he("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>he(`${t.name} was deleted.`)}],mx=()=>{let[t]=y(Cu);return G(()=>{let a=ke.get("media");if(!a)return;let r=t.findIndex(o=>o.kind===a);r>=0&&Yo(t,r)},[]),e(ye,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},e("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},t.map((a,r)=>e("button",{key:a.name,type:"button",onClick:()=>Yo(t,r),className:`${ut} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?e("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):e("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},e(S,{icon:"music",size:28})),e("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},gx=()=>{let[t]=y(()=>No(7)),[a,r]=y([]),[o,n]=y(ke.get("media")?"media":"files");return G(()=>{if(ke.get("rowmenu")!=="1")return;let i=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(i)},[]),e("div",{className:"space-y-6"},e(xt,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:e(on,{value:o,onChange:n,items:[{id:"files",label:"Files",icon:"file",count:t.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),o==="media"?e(mx,null):e(ye,{title:"Files",subtitle:`${t.length} files`,icon:"file",actions:e(z,{variant:"outline",size:"xs",icon:"upload"},"Upload")},e("table",{className:"data-table w-full text-sm"},e("thead",null,e("tr",null,e("th",null,"Name"),e("th",null,"Type"),e("th",{className:"text-right"},"Size"),e("th",null,"Owner"),e("th",null,"Modified"),e("th",null,"Status"),e("th",null))),e("tbody",null,t.map(i=>e("tr",{key:i.name},e("td",{className:"font-medium text-gray-900 dark:text-white"},i.name,a.includes(i.name)&&e("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),e("td",{className:"text-gray-600 dark:text-gray-300"},i.type),e("td",{className:"text-right tabular-nums"},i.size),e("td",{className:"text-gray-600 dark:text-gray-300"},i.owner),e("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},i.modified),e("td",null,e(Ke,{status:i.status,label:i.statusLabel})),e("td",{className:"text-right"},e(na,{items:px(i,a,r),label:`Actions for ${i.name}`,className:"inline-block"}))))))),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(ye,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},e(_s,{message:"Loading files\u2026",size:10,className:"py-6"})),e(ye,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},e(gr,{icon:"file"},"No files in this folder yet."))))},Il=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],fx=({p:t,startOpen:a,onContextMenu:r})=>{let o=B(null);return G(()=>{if(!a)return;let n=setTimeout(()=>{o.current?.querySelector("button[aria-haspopup]")?.click(),ke.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(s=>s.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(n)},[]),e(ye,{onContextMenu:r},e("div",{className:"flex items-start justify-between gap-3",ref:o},e("div",{className:"flex items-center gap-3 min-w-0"},e(it,{icon:"layers"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},t.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},t.owner," \xB7 ",t.members," members"))),e(na,{items:Il,label:`Actions for ${t.name}`})),e("div",{className:"mt-4 space-y-1.5"},e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},e("span",null,t.done," of ",t.total," tasks"),e("span",null,"due ",t.due)),e(La,{value:t.done/t.total})),e("div",{className:"mt-3"},e(Ke,{status:t.status,label:t.statusLabel})))},bx=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],hx=()=>{let[t]=y(()=>yu(6)),[a,r]=y(()=>ke.get("ctx")==="1"?{x:780,y:392,title:t[4].name,items:Il}:null),o=(i,s)=>{i.preventDefault(),i.stopPropagation(),r({x:i.clientX,y:i.clientY,title:s.name,items:Il})};return e("div",{className:"space-y-6 min-h-full",onContextMenu:i=>{i.target.closest&&i.target.closest('[role="dialog"]')||(i.preventDefault(),r({x:i.clientX,y:i.clientY,items:bx}))}},e(xt,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),e("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},t.map((i,s)=>e(fx,{key:i.name,p:i,startOpen:s===1&&ke.get("menu")==="1",onContextMenu:l=>o(l,i)}))),e(Ma,{menu:a,onClose:()=>r(null)}))},xx=()=>{let[t,a]=y(ke.get("widget")==="1"),[r,o]=y(null);return Is(async()=>{t&&o(n=>Ks(n))},2e3,t,t),e(Ts,{title:"Host",open:t,onOpenChange:a,loading:!r,badge:r&&{text:`${r.temp}\xB0C`,title:"CPU package"},rings:r?[{label:"CPU",pct:r.cpu},{label:"Memory",pct:r.memory},{label:"Storage",pct:r.storage}]:[],rates:r?[{label:"Network",items:[{key:"\u2193",value:r.rx,tone:"bg-blue-500"},{key:"\u2191",value:r.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:r.read,tone:"bg-green-500"},{key:"Write",value:r.write,tone:"bg-amber-500"}]}]:[],bars:r?r.volumes.map(n=>({label:n.name,pct:n.pct,detail:`${fr(n.free)} free`})):[]})},wx=t=>{let a=Date.now();return async()=>{let r=Date.now()-a;return r<3e3||t!=="shutdown"&&r>9e3}},vx=({initial:t})=>{let[a,r]=y(t),[o,n]=y(()=>ke.get("restart")?ke.get("restart"):null),[i,s]=y(["info","success","warning","error"]),l=`Project ${Ws()}`,c=No(1)[0].name,[d]=y(()=>No(9).concat(No(9)).map((m,p)=>`${p+1}. ${m.name}`));G(()=>{if(ke.get("toast")!=="1")return;let m=setTimeout(()=>he(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${Ut()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${se(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return e("div",{className:"space-y-6"},e(xt,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),e(ye,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},e("div",{className:"flex flex-wrap gap-2"},e(z,{variant:"secondary",icon:"expand",onClick:()=>r("info")},"Open a dialog"),e(z,{variant:"danger",icon:"trash",onClick:()=>r("confirm")},"Ask to confirm"),e(z,{variant:"success",icon:"success",onClick:()=>r("success")},"Show success"),e(z,{variant:"secondary",icon:"list",onClick:()=>r("list")},"A dialog with a list"))),e(ye,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},e("div",{className:"flex flex-wrap gap-2"},e(z,{icon:"check",onClick:()=>he("Saved.")},"Save"),e(z,{variant:"secondary",icon:"info",onClick:()=>he(`${se(2,9)} files synced.`,"info")},"A neutral note"))),e(ye,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},e("div",{className:"flex flex-wrap gap-2"},e(z,{variant:"secondary",icon:"refresh",onClick:()=>r("restart")},"Restart the server"),e(z,{variant:"danger",icon:"power",onClick:()=>r("shutdown")},"Shut down"))),e(ye,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},e("div",{className:"space-y-2"},i.map(m=>e(Zt,{key:m,tone:m,onClose:()=>s(i.filter(p=>p!==m))},u[m])),!i.length&&e(z,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>s(["info","success","warning","error"])},"Show them again"))),e(ye,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},e("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},e(Oe,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),e(Oe,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),e(Oe,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),e(Oe,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),e(Oe,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),e(Oe,{label:"no state",value:"A reading that is fine",mono:!1}))),e(Fe,{isOpen:a==="info",onClose:()=>r(null),title:l},e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Oe,{label:"Owner",value:Ut(),mono:!1}),e(Oe,{label:"Project ID",value:Sn("PRJ",4)}))),e(Fe,{isOpen:a==="confirm",onClose:()=>r(null),title:"Delete this file?",size:"sm",onConfirm:()=>r("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),e(Fe,{isOpen:a==="list",onClose:()=>r(null),title:"Pick a file",onConfirm:()=>{r(null),he("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},e("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),e("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>e("label",{key:m,className:`${ut} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},e("input",{type:"radio",name:"pick"})," ",m)))),e(Fe,{isOpen:a==="restart"||a==="shutdown",onClose:()=>r(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{n(a),r(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),o&&e(Ji,{kind:o,check:wx(o),onBack:()=>{n(null),he("The server is back.")}}),e(Fe,{isOpen:a==="success",onClose:()=>r(null),type:"success",title:"Done",message:"The file was deleted."}))},yx=()=>e("div",{className:"space-y-6"},e(xt,{icon:"layers",title:"Icons",subtitle:`${Object.keys(nt).length} line icons, by name: <Icon icon="refresh" />`}),e(ye,null,e("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(nt).map(t=>e("div",{key:t,className:`${ut} flex flex-col items-center gap-1.5 py-3 px-1`},e(S,{icon:t,size:20,className:"text-gray-700 dark:text-gray-200"}),e("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},t)))))),kx=()=>e("div",{className:"space-y-6"},e(xt,{icon:"about",title:"About",subtitle:"Who makes One UI"}),e(ye,null,e("div",{className:"flex items-center gap-5"},e("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),e("div",null,e("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),e("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),e(ye,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},e(Ca,null))),Nx={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:e("div",{className:"grid gap-1"},e("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},e("span",null,"Storage"),e("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),e(La,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},Qp=()=>{},Cx=()=>e(ye,null,e(gr,{icon:"hammer"},e("span",null,"The page builder fills the whole window."),e(z,{icon:"maximize",onClick:()=>Qp()},"Open the page builder"))),_o={overview:tx,components:cx,forms:dx,tables:gx,pictures:Jp,figures:Xp,menus:hx,dialogs:vx,icons:yx,builder:Cx,about:kx},Mx=e("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),$x=e("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),Sx=t=>{let a=_o[t];return a?e(a,null):null},_x=()=>{let t=Ps({menuKey:"menuStyle"}),a=Rs(),r=Bs(),o=B(null);G(()=>{let d=(ke.get("windows")||"").split(",").filter(m=>_o[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>o.current?.(m))},50);return()=>clearTimeout(u)},[]),Ki();let[n,i]=y(ke.get("page")==="builder");Qp=()=>i(!0);let[s,l]=y(_o[ke.get("page")]&&ke.get("page")!=="builder"?ke.get("page"):"overview"),c=_o[s];return G(()=>{let d=ke.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),n?e(Hp,{theme:t,onExit:()=>i(!1)}):e(Yi,{logo:Mx,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${zs}`,theme:t,wallpaper:a,layout:r,renderPage:Sx,desktop:{logo:$x,openRef:o,initialApp:ke.has("windows")?null:s},account:ke.get("account")==="0"?void 0:Nx,nav:Zh,active:s,onSelect:d=>{d==="builder"&&r.current!=="desktop"?i(!0):_o[d]&&l(d)}},e(c,{initial:ke.get("modal")}),ke.get("widget")!=="0"&&e(xx,null))};It(e(_x,null),document.getElementById("app"));})();
