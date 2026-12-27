(()=>{var Ia,le,ci,kd,Pt,si,di,ui,Fr,No,Pa,pi,Ur,Br,zr,mi,Mo={},_o=[],Nd=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Fa=Array.isArray;function ht(t,a){for(var o in a)t[o]=a[o];return t}function Hr(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function e(t,a,o){var r,n,s,i={};for(s in a)s=="key"?r=a[s]:s=="ref"?n=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?Ia.call(arguments,2):o),typeof t=="function"&&t.defaultProps!=null)for(s in t.defaultProps)i[s]===void 0&&(i[s]=t.defaultProps[s]);return Ra(t,i,r,n,null)}function Ra(t,a,o,r,n){var s={type:t,props:a,key:o,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:n??++ci,__i:-1,__u:0};return n==null&&le.vnode!=null&&le.vnode(s),s}function w(t){return t.children}function dt(t,a){this.props=t,this.context=a}function qt(t,a){if(a==null)return t.__?qt(t.__,t.__i+1):null;for(var o;a<t.__k.length;a++)if((o=t.__k[a])!=null&&o.__e!=null)return o.__e;return typeof t.type=="function"?qt(t):null}function Md(t){if(t.__P&&t.__d){var a=t.__v,o=a.__e,r=[],n=[],s=ht({},a);s.__v=a.__v+1,le.vnode&&le.vnode(s),Wr(t.__P,s,a,t.__n,t.__P.namespaceURI,32&a.__u?[o]:null,r,o??qt(a),!!(32&a.__u),n),s.__v=a.__v,s.__.__k[s.__i]=s,xi(r,s,n),a.__e=a.__=null,s.__e!=o&&gi(s)}}function gi(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(a){if(a!=null&&a.__e!=null)return t.__e=t.__c.base=a.__e}),gi(t)}function jr(t){(!t.__d&&(t.__d=!0)&&Pt.push(t)&&!Co.__r++||si!=le.debounceRendering)&&((si=le.debounceRendering)||di)(Co)}function Co(){try{for(var t,a=1;Pt.length;)Pt.length>a&&Pt.sort(ui),t=Pt.shift(),a=Pt.length,Md(t)}finally{Pt.length=Co.__r=0}}function fi(t,a,o,r,n,s,i,c,l,d,p){var m,u,f,x,y,g,M=r&&r.__k||_o,v=a.length;for(l=_d(o,a,M,l,v),m=0;m<v;m++)(f=o.__k[m])!=null&&(u=f.__i!=-1&&M[f.__i]||Mo,f.__i=m,g=Wr(t,f,u,n,s,i,c,l,d,p),x=f.__e,f.ref&&u.ref!=f.ref&&(u.ref&&qr(u.ref,null,f),p.push(f.ref,f.__c||x,f)),y==null&&x!=null&&(y=x),4&f.__u?(l=bi(f,l,t),u.__e&&(u.__e=null)):typeof f.type=="function"&&g!==void 0?l=g:x&&(l=x.nextSibling),f.__u&=-7);return o.__e=y,l}function _d(t,a,o,r,n){var s,i,c,l,d,p=o.length,m=p,u=0;for(t.__k=new Array(n),s=0;s<n;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=t.__k[s]=Ra(null,i,null,null,null):Fa(i)?i=t.__k[s]=Ra(w,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=t.__k[s]=Ra(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):t.__k[s]=i,l=s+u,i.__=t,i.__b=t.__b+1,c=null,(d=i.__i=Cd(i,o,l,m))!=-1&&(m--,(c=o[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(n>p?u--:n<p&&u++),typeof i.type!="function"&&(i.__u|=4)):d!=l&&(d==l-1?u--:d==l+1?u++:(d>l?u--:u++,i.__u|=4))):t.__k[s]=null;if(m)for(s=0;s<p;s++)(c=o[s])!=null&&!(2&c.__u)&&(c.__e==r&&(r=qt(c)),wi(c,c));return r}function bi(t,a,o){var r,n;if(typeof t.type=="function"){for(r=t.__k,n=0;r&&n<r.length;n++)r[n]&&(r[n].__=t,a=bi(r[n],a,o));return a}t.__e!=a&&(a&&t.type&&!a.parentNode&&(a=qt(t)),a=o.insertBefore(t.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function Rt(t,a){return a=a||[],t==null||typeof t=="boolean"||(Fa(t)?t.some(function(o){Rt(o,a)}):a.push(t)),a}function Cd(t,a,o,r){var n,s,i,c=t.key,l=t.type,d=a[o],p=d!=null&&(2&d.__u)==0;if(d===null&&c==null||p&&c==d.key&&l==d.type)return o;if(r>(p?1:0)){for(n=o-1,s=o+1;n>=0||s<a.length;)if((d=a[i=n>=0?n--:s++])!=null&&!(2&d.__u)&&c==d.key&&l==d.type)return i}return-1}function ii(t,a,o){a[0]=="-"?t.setProperty(a,o??""):t[a]=o==null?"":typeof o!="number"||Nd.test(a)?o:o+"px"}function ko(t,a,o,r,n){var s,i;e:if(a=="style")if(typeof o=="string")t.style.cssText=o;else{if(typeof r=="string"&&(t.style.cssText=r=""),r)for(a in r)o&&a in o||ii(t.style,a,"");if(o)for(a in o)r&&o[a]==r[a]||ii(t.style,a,o[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(pi,"$1")),i=a.toLowerCase(),a=i in t||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),t.l||(t.l={}),t.l[a+s]=o,o?r?o[Pa]=r[Pa]:(o[Pa]=Ur,t.addEventListener(a,s?zr:Br,s)):t.removeEventListener(a,s?zr:Br,s);else{if(n=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in t)try{t[a]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&a[4]!="-"?t.removeAttribute(a):t.setAttribute(a,a=="popover"&&o==1?"":o))}}function li(t){return function(a){if(this.l){var o=this.l[a.type+t];if(a[No]==null)a[No]=Ur++;else if(a[No]<o[Pa])return;return o(le.event?le.event(a):a)}}}function Wr(t,a,o,r,n,s,i,c,l,d){var p,m,u,f,x,y,g,M,v,A,C,E,G,Y,ae,N,K=a.type;if(a.constructor!==void 0)return null;128&o.__u&&(l=!!(32&o.__u),s=[c=a.__e=o.__e]),(p=le.__b)&&p(a);e:if(typeof K=="function"){m=i.length;try{if(v=a.props,A=K.prototype&&K.prototype.render,C=(p=K.contextType)&&r[p.__c],E=p?C?C.props.value:p.__:r,o.__c?M=(u=a.__c=o.__c).__=u.__E:(A?a.__c=u=new K(v,E):(a.__c=u=new dt(v,E),u.constructor=K,u.render=$d),C&&C.sub(u),u.state||(u.state={}),u.__n=r,f=u.__d=!0,u.__h=[],u._sb=[]),A&&u.__s==null&&(u.__s=u.state),A&&K.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=ht({},u.__s)),ht(u.__s,K.getDerivedStateFromProps(v,u.__s))),x=u.props,y=u.state,u.__v=a,f)A&&K.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),A&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(A&&K.getDerivedStateFromProps==null&&v!==x&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(v,E),a.__v==o.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(v,u.__s,E)===!1){a.__v!=o.__v&&(u.props=v,u.state=u.__s,u.__d=!1),a.__e=o.__e,a.__k=o.__k,a.__k.some(function(T){T&&(T.__=a)}),_o.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),c=qt(o);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(v,u.__s,E),A&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(x,y,g)})}if(u.context=E,u.props=v,u.__P=t,u.__e=!1,G=le.__r,Y=0,A)u.state=u.__s,u.__d=!1,G&&G(a),p=u.render(u.props,u.state,u.context),_o.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,G&&G(a),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++Y<25);u.state=u.__s,u.getChildContext!=null&&(r=ht(ht({},r),u.getChildContext())),A&&!f&&u.getSnapshotBeforeUpdate!=null&&(g=u.getSnapshotBeforeUpdate(x,y)),ae=p!=null&&p.type===w&&p.key==null?yi(p.props.children):p,c=fi(t,Fa(ae)?ae:[ae],a,o,r,n,s,i,c,l,d),u.base=a.__e,a.__u&=-161,u.__h.length&&i.push(u),M&&(u.__E=u.__=null)}catch(T){if(i.length=m,a.__v=null,l||s!=null){if(T.then){for(a.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),a.__e=c}else if(s!=null)for(N=s.length;N--;)Hr(s[N])}else a.__e=o.__e;a.__k==null&&(a.__k=o.__k||[]),T.then||hi(a),le.__e(T,a,o)}}else s==null&&a.__v==o.__v?(a.__k=o.__k,a.__e=o.__e):c=a.__e=Sd(o.__e,a,o,r,n,s,i,l,d);return(p=le.diffed)&&p(a),128&a.__u?void 0:c}function hi(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(hi))}function xi(t,a,o){for(var r=0;r<o.length;r++)qr(o[r],o[++r],o[++r]);le.__c&&le.__c(a,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(s){s.call(n)})}catch(s){le.__e(s,n.__v)}})}function yi(t){return typeof t!="object"||t==null||t.__b>0?t:Fa(t)?t.map(yi):t.constructor!==void 0?null:ht({},t)}function Sd(t,a,o,r,n,s,i,c,l){var d,p,m,u,f,x,y,g=o.props||Mo,M=a.props,v=a.type;if(v=="svg"?n="http://www.w3.org/2000/svg":v=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((f=s[d])&&"setAttribute"in f==!!v&&(v?f.localName==v:f.nodeType==3)){t=f,s[d]=null;break}}if(t==null){if(v==null)return document.createTextNode(M);t=document.createElementNS(n,v,M.is&&M),c&&(le.__m&&le.__m(a,s),c=!1),s=null}if(v==null)g===M||c&&t.data==M||(t.data=M);else{if(s=v=="textarea"&&M.defaultValue!=null?null:s&&Ia.call(t.childNodes),!c&&s!=null)for(g={},d=0;d<t.attributes.length;d++)g[(f=t.attributes[d]).name]=f.value;for(d in g)f=g[d],d=="dangerouslySetInnerHTML"?m=f:d=="children"||d in M||d=="value"&&"defaultValue"in M||d=="checked"&&"defaultChecked"in M||ko(t,d,null,f,n);for(d in M)f=M[d],d=="children"?u=f:d=="dangerouslySetInnerHTML"?p=f:d=="value"?x=f:d=="checked"?y=f:c&&typeof f!="function"||g[d]===f||ko(t,d,f,g[d],n);if(p)c||m&&(p.__html==m.__html||p.__html==t.innerHTML)||(t.innerHTML=p.__html),a.__k=[];else if(m&&(t.innerHTML=""),fi(a.type=="template"?t.content:t,Fa(u)?u:[u],a,o,r,v=="foreignObject"?"http://www.w3.org/1999/xhtml":n,s,i,s?s[0]:o.__k&&qt(o,0),c,l),s!=null)for(d=s.length;d--;)Hr(s[d]);c&&v!="textarea"||(d="value",v=="progress"&&x==null?t.removeAttribute("value"):x!=null&&(x!==t[d]||v=="progress"&&!x||v=="option"&&x!=g[d])&&ko(t,d,x,g[d],n),d="checked",y!=null&&y!=t[d]&&ko(t,d,y,g[d],n))}return t}function qr(t,a,o){try{if(typeof t=="function"){var r=typeof t.__u=="function";r&&t.__u(),r&&a==null||(t.__u=t(a))}else t.current=a}catch(n){le.__e(n,o)}}function wi(t,a,o){var r,n;if(le.unmount&&le.unmount(t),(r=t.ref)&&(r.current&&r.current!=t.__e||qr(r,null,a)),(r=t.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(s){le.__e(s,a)}r.base=r.__P=r.__n=null}if(r=t.__k)for(n=0;n<r.length;n++)r[n]&&wi(r[n],a,o||typeof t.type!="function");o||Hr(t.__e),t.__c=t.__=t.__e=void 0}function $d(t,a,o){return this.constructor(t,o)}function Gt(t,a,o){var r,n,s,i;a==document&&(a=document.documentElement),le.__&&le.__(t,a),n=(r=typeof o=="function")?null:o&&o.__k||a.__k,s=[],i=[],Wr(a,t=(!r&&o||a).__k=e(w,null,[t]),n||Mo,Mo,a.namespaceURI,!r&&o?[o]:n?null:a.firstChild?Ia.call(a.childNodes):null,s,!r&&o?o:n?n.__e:a.firstChild,r,i),xi(s,t,i),t.props.children=null}function Gr(t,a,o){var r,n,s,i,c=ht({},t.props);for(s in t.type&&t.type.defaultProps&&(i=t.type.defaultProps),a)s=="key"?r=a[s]:s=="ref"?n=a[s]:c[s]=a[s]===void 0&&i!=null?i[s]:a[s];return arguments.length>2&&(c.children=arguments.length>3?Ia.call(arguments,2):o),Ra(t.type,c,r||t.key,n||t.ref,null)}function ut(t){function a(o){var r,n;return this.getChildContext||(r=new Set,(n={})[a.__c]=this,this.getChildContext=function(){return n},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&r.forEach(function(i){i.__e=!0,jr(i)})},this.sub=function(s){r.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){r&&r.delete(s),i&&i.call(s)}}),o.children}return a.__c="__cC"+mi++,a.__=t,a.Provider=a.__l=(a.Consumer=function(o,r){return o.children(r)}).contextType=a,a}Ia=_o.slice,le={__e:function(t,a,o,r){for(var n,s,i;a=a.__;)if((n=a.__c)&&!n.__)try{if((s=n.constructor)&&s.getDerivedStateFromError!=null&&(n.setState(s.getDerivedStateFromError(t)),i=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(t,r||{}),i=n.__d),i)return n.__E=n}catch(c){t=c}throw t}},ci=0,kd=function(t){return t!=null&&t.constructor===void 0},dt.prototype.setState=function(t,a){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ht({},this.state),typeof t=="function"&&(t=t(ht({},o),this.props)),t&&ht(o,t),t!=null&&this.__v&&(a&&this._sb.push(a),jr(this))},dt.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),jr(this))},dt.prototype.render=w,Pt=[],di=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ui=function(t,a){return t.__v.__b-a.__v.__b},Co.__r=0,Fr=Math.random().toString(8),No="__d"+Fr,Pa="__a"+Fr,pi=/(PointerCapture)$|Capture$/i,Ur=0,Br=li(!1),zr=li(!0),mi=0;var Vt,ke,Vr,vi,Ba=0,Ai=[],$e=le,ki=$e.__b,Ni=$e.__r,Mi=$e.diffed,_i=$e.__c,Ci=$e.unmount,Si=$e.__;function za(t,a){$e.__h&&$e.__h(ke,t,Ba||a),Ba=0;var o=ke.__H||(ke.__H={__:[],__h:[]});return t>=o.__.length&&o.__.push({}),o.__[t]}function k(t){return Ba=1,Ti(Ei,t)}function Ti(t,a,o){var r=za(Vt++,2);if(r.t=t,!r.__c&&(r.__=[o?o(a):Ei(void 0,a),function(c){var l=r.__N?r.__N[0]:r.__[0],d=r.t(l,c);l!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=ke,!ke.__f)){var n=function(c,l,d){if(!r.__c.__H)return!0;var p=!1,m=r.__c.props!==c;if(r.__c.__H.__.some(function(f){if(f.__N){p=!0;var x=f.__[0];f.__=f.__N,f.__N=void 0,x!==f.__[0]&&(m=!0)}}),s){var u=s.call(this,c,l,d);return p?u||m:u}return!p||m};ke.__f=!0;var s=ke.shouldComponentUpdate,i=ke.componentWillUpdate;ke.componentWillUpdate=function(c,l,d){if(this.__e){var p=s;s=void 0,n(c,l,d),s=p}i&&i.call(this,c,l,d)},ke.shouldComponentUpdate=n}return r.__N||r.__}function B(t,a){var o=za(Vt++,3);!$e.__s&&Yr(o.__H,a)&&(o.__=t,o.u=a,ke.__H.__h.push(o))}function Re(t,a){var o=za(Vt++,4);!$e.__s&&Yr(o.__H,a)&&(o.__=t,o.u=a,ke.__h.push(o))}function j(t){return Ba=5,ja(function(){return{current:t}},[])}function ja(t,a){var o=za(Vt++,7);return Yr(o.__H,a)&&(o.__=t(),o.__H=a,o.__h=t),o.__}function $t(t,a){return Ba=8,ja(function(){return t},a)}function It(t){var a=ke.context[t.__c],o=za(Vt++,9);return o.c=t,a?(o.__==null&&(o.__=!0,a.sub(ke)),a.props.value):t.__}function Ad(){for(var t;t=Ai.shift();){var a=t.__H;if(t.__P&&a)try{a.__h.some(So),a.__h.some(Kr),a.__h=[]}catch(o){a.__h=[],$e.__e(o,t.__v)}}}$e.__b=function(t){ke=null,ki&&ki(t)},$e.__=function(t,a){t&&a.__k&&a.__k.__m&&(t.__m=a.__k.__m),Si&&Si(t,a)},$e.__r=function(t){Ni&&Ni(t),Vt=0;var a=(ke=t.__c).__H;a&&(Vr===ke?(a.__h=[],ke.__h=[],a.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(a.__h.some(So),a.__h.some(Kr),a.__h=[],Vt=0)),Vr=ke},$e.diffed=function(t){Mi&&Mi(t);var a=t.__c;a&&a.__H&&(a.__H.__h.length&&(Ai.push(a)!==1&&vi===$e.requestAnimationFrame||((vi=$e.requestAnimationFrame)||Td)(Ad)),a.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),Vr=ke=null},$e.__c=function(t,a){a.some(function(o){try{o.__h.some(So),o.__h=o.__h.filter(function(r){return!r.__||Kr(r)})}catch(r){a.some(function(n){n.__h&&(n.__h=[])}),a=[],$e.__e(r,o.__v)}}),_i&&_i(t,a)},$e.unmount=function(t){Ci&&Ci(t);var a,o=t.__c;o&&o.__H&&(o.__H.__.some(function(r){try{So(r)}catch(n){a=n}}),o.__H=void 0,a&&$e.__e(a,o.__v))};var $i=typeof requestAnimationFrame=="function";function Td(t){var a,o=function(){clearTimeout(r),$i&&cancelAnimationFrame(a),setTimeout(t)},r=setTimeout(o,35);$i&&(a=requestAnimationFrame(o))}function So(t){var a=ke,o=t.__c;typeof o=="function"&&(t.__c=void 0,o()),ke=a}function Kr(t){var a=ke;t.__c=t.__(),ke=a}function Yr(t,a){return!t||t.length!==a.length||a.some(function(o,r){return o!==t[r]})}function Ei(t,a){return typeof a=="function"?a(t):a}var Ke={close:e("path",{d:"M18 6L6 18M6 6l12 12"}),plus:e("path",{d:"M12 5v14M5 12h14"}),minus:e("path",{d:"M5 12h14"}),menu:e("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:e(w,null,e("circle",{cx:"5",cy:"12",r:"1.5"}),e("circle",{cx:"12",cy:"12",r:"1.5"}),e("circle",{cx:"19",cy:"12",r:"1.5"})),trend:e("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:e("path",{d:"M6 9l6 6 6-6"}),chevronRight:e("path",{d:"M9 6l6 6-6 6"}),chevronLeft:e("path",{d:"M15 6l-6 6 6 6"}),sun:e(w,null,e("circle",{cx:"12",cy:"12",r:"4"}),e("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:e("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:e(w,null,e("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),e("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:e(w,null,e("path",{d:"M12 20h9"}),e("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:e(w,null,e("path",{d:"M4 20h16"}),e("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:e(w,null,e("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),e("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),e("path",{d:"M20 3v5h-5"}),e("path",{d:"M4 21v-5h5"})),spinner:e("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:e("path",{d:"M6 4l14 8-14 8V4z"}),stop:e("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:e(w,null,e("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),e("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:e(w,null,e("path",{d:"M9 18V5l12-2v13"}),e("circle",{cx:"6",cy:"18",r:"3"}),e("circle",{cx:"18",cy:"16",r:"3"})),image:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("circle",{cx:"9",cy:"10",r:"2"}),e("path",{d:"M21 16l-5-5-8 9"})),help:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),e("path",{d:"M12 17h.01"})),calendar:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),e("path",{d:"M16 2v4M8 2v4M3 10h18"}),e("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:e(w,null,e("path",{d:"M15 3h6v6"}),e("path",{d:"M9 21H3v-6"}),e("path",{d:"M21 3l-7 7"}),e("path",{d:"M3 21l7-7"})),ban:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M5.6 5.6l12.8 12.8"})),pin:e(w,null,e("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),e("path",{d:"M12 15v6"})),minimize:e("path",{d:"M5 12h14"}),maximize:e("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:e(w,null,e("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),e("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:e(w,null,e("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),e("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),e("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),e("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),e("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M11 4v16"}),e("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M8 4v16"}),e("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M9 4v16"})),layoutDesktop:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 8h18"}),e("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 16h18"})),snapLeft:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M12 4v16"}),e("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M12 4v16"}),e("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:e(w,null,e("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),e("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:e(w,null,e("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),e("path",{d:"M9 9h6v6H9z"}),e("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:e("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:e(w,null,e("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),e("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:e(w,null,e("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),e("path",{d:"M17 8l-5-5-5 5"}),e("path",{d:"M12 3v12"})),rollback:e(w,null,e("path",{d:"M9 14L4 9l5-5"}),e("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:e(w,null,e("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),e("path",{d:"M3 3v5h5"}),e("path",{d:"M12 7v5l3 2"})),warning:e(w,null,e("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),e("path",{d:"M12 9v4"}),e("path",{d:"M12 17h.01"})),info:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 11v5"}),e("path",{d:"M12 8h.01"})),success:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M8 12l3 3 5-6"})),error:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M15 9l-6 6M9 9l6 6"})),check:e("path",{d:"M5 12l5 5L20 7"}),gear:e(w,null,e("circle",{cx:"12",cy:"12",r:"3"}),e("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:e(w,null,e("circle",{cx:"11",cy:"11",r:"7"}),e("path",{d:"M20 20l-3.5-3.5"})),download:e(w,null,e("path",{d:"M12 3v12"}),e("path",{d:"M7 10l5 5 5-5"}),e("path",{d:"M5 21h14"})),trash:e(w,null,e("path",{d:"M3 6h18"}),e("path",{d:"M8 6V4h8v2"}),e("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),e("path",{d:"M10 11v6M14 11v6"})),file:e(w,null,e("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M9 13h6M9 17h6"})),external:e(w,null,e("path",{d:"M15 3h6v6"}),e("path",{d:"M10 14L21 3"}),e("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 7v5l3 2"})),logout:e(w,null,e("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),e("path",{d:"M16 17l5-5-5-5"}),e("path",{d:"M21 12H9"})),lock:e(w,null,e("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),e("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:e(w,null,e("path",{d:"M12 2v10"}),e("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:e(w,null,e("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),e("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:e(w,null,e("path",{d:"M12 5v14"}),e("path",{d:"M6 13l6 6 6-6"})),arrowUp:e(w,null,e("path",{d:"M12 19V5"}),e("path",{d:"M6 11l6-6 6 6"})),upgrade:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 16V8"}),e("path",{d:"M8 12l4-4 4 4"})),zap:e("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:e("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:e(w,null,e("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),e("path",{d:"M18 15l4-4"}),e("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:e(w,null,e("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),e("path",{d:"M10 9v6M14 9v6"}),e("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:e(w,null,e("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),e("path",{d:"M12 14l4-4"}),e("path",{d:"M12 14h.01"})),activity:e("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:e(w,null,e("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),e("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),e("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),e("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:e(w,null,e("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),e("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),e("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:e(w,null,e("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),e("path",{d:"M8 21h8M12 17v4"})),hardDrive:e(w,null,e("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),e("path",{d:"M5.5 13L8 4h8l2.5 9"}),e("path",{d:"M6 17h.01M10 17h.01"})),ssd:e(w,null,e("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),e("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),e("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),e("path",{d:"M19 10v4"})),controller:e(w,null,e("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),e("path",{d:"M6 16v3M10 16v3M14 16v3"}),e("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),e("path",{d:"M14 9h4M14 12h4"})),memory:e(w,null,e("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),e("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),e("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:e(w,null,e("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),e("path",{d:"M9 10V3h6v7"}),e("path",{d:"M11 6h.01M13 6h.01"})),thermometer:e("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:e(w,null,e("path",{d:"M12 22v-5"}),e("path",{d:"M9 8V2M15 8V2"}),e("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:e(w,null,e("path",{d:"M9 18h6M10 22h4"}),e("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:e(w,null,e("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),e("circle",{cx:"12",cy:"13",r:"4"})),video:e(w,null,e("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),e("path",{d:"M16 10l6-3v10l-6-3z"})),os:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M3 9h18"}),e("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),e("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:e(w,null,e("path",{d:"M4 17l6-5-6-5"}),e("path",{d:"M12 19h8"})),package:e(w,null,e("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),e("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:e(w,null,e("path",{d:"M12 3l9 5-9 5-9-5z"}),e("path",{d:"M3 13l9 5 9-5"}),e("path",{d:"M3 17.5l9 5 9-5"})),database:e(w,null,e("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),e("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),e("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:e(w,null,e("path",{d:"M9 6h11M9 12h11M9 18h11"}),e("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:e(w,null,e("path",{d:"M7 4L3 8l4 4"}),e("path",{d:"M3 8h14"}),e("path",{d:"M17 12l4 4-4 4"}),e("path",{d:"M21 16H7"})),tag:e(w,null,e("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),e("path",{d:"M7.5 7.5h.01"})),user:e(w,null,e("circle",{cx:"12",cy:"8",r:"4"}),e("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:e(w,null,e("circle",{cx:"12",cy:"13",r:"8"}),e("path",{d:"M12 9v4l2 2"}),e("path",{d:"M10 2h4"})),heart:e("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:e(w,null,e("path",{d:"M3 11l9-8 9 8"}),e("path",{d:"M5 9.5V20h14V9.5"}),e("path",{d:"M10 20v-6h4v6"})),settings:e(w,null,e("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),e("circle",{cx:"15",cy:"6",r:"2"}),e("circle",{cx:"9",cy:"12",r:"2"}),e("circle",{cx:"17",cy:"18",r:"2"})),addons:e(w,null,e("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:e(w,null,e("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),e("path",{d:"M21 3v6h-6"}),e("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:e(w,null,e("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),e("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:e("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:e(w,null,e("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),e("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:e(w,null,e("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),e("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),e("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:e(w,null,e("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),e("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:e(w,null,e("path",{d:"M3 3v18h18"}),e("path",{d:"M7 15l4-5 3 3 5-7"})),network:e(w,null,e("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),e("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),e("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),e("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:e(w,null,e("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),e("circle",{cx:"9",cy:"11",r:"3"}),e("path",{d:"M15 9h3M15 13h3"}),e("path",{d:"M6 17v3M10 17v3"})),cpu:e(w,null,e("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),e("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),e("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:e(w,null,e("circle",{cx:"12",cy:"12",r:"2"}),e("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),e("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),e("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),e("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:e("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:e(w,null,e("circle",{cx:"8",cy:"15",r:"4"}),e("path",{d:"M10.8 12.2L20 3"}),e("path",{d:"M16 7l3 3"}),e("path",{d:"M14 9l2 2"})),film:e(w,null,e("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),e("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:e(w,null,e("path",{d:"M3 20h18"}),e("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:e(w,null,e("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),e("path",{d:"M12 14l4-4"}),e("path",{d:"M12 14h.01"})),debug:e(w,null,e("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),e("path",{d:"M12 11v9"}),e("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),e("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M12 11v5"}),e("path",{d:"M12 8h.01"})),docs:e(w,null,e("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),e("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("path",{d:"M3 12h18"}),e("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:e("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:e(w,null,e("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),e("path",{d:"M9 12l2 2 4-4"})),sparkles:e(w,null,e("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),e("path",{d:"M19 3v4M17 5h4"}),e("path",{d:"M19 17v4M17 19h4"})),smartphone:e(w,null,e("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),e("path",{d:"M11 18h2"})),chat:e(w,null,e("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),e("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:e(w,null,e("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M9 13h6M9 17h6"})),filePen:e(w,null,e("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),e("path",{d:"M14 3v5h5"}),e("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:e(w,null,e("path",{d:"M6 11h4"}),e("path",{d:"M8 9v4"}),e("path",{d:"M15 12h.01"}),e("path",{d:"M18 10h.01"}),e("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:e(w,null,e("circle",{cx:"6",cy:"6",r:"2.5"}),e("circle",{cx:"6",cy:"18",r:"2.5"}),e("circle",{cx:"18",cy:"8",r:"2.5"}),e("path",{d:"M6 8.5v7"}),e("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:e(w,null,e("circle",{cx:"12",cy:"12",r:"2"}),e("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),e("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:e(w,null,e("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),e("path",{d:"M8 21h8M12 17v4"}),e("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folder:e("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),folderOpen:e(w,null,e("path",{d:"M3 18V7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1"}),e("path",{d:"M3 18l3.2-7a1.6 1.6 0 0 1 1.5-1H21l-3 8.4a1.6 1.6 0 0 1-1.5 1.1H4.5A1.5 1.5 0 0 1 3 18z"})),folderPlus:e(w,null,e("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"}),e("path",{d:"M12 10.5v6M9 13.5h6"})),disc:e(w,null,e("circle",{cx:"12",cy:"12",r:"9"}),e("circle",{cx:"12",cy:"12",r:"2.5"})),folderShare:e(w,null,e("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),e("path",{d:"M12 15v3"}),e("circle",{cx:"12",cy:"20",r:"2"}),e("path",{d:"M3 20h7M14 20h7"})),sync:e(w,null,e("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),e("path",{d:"M4 4v5h5"}),e("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),e("path",{d:"M20 20v-5h-5"})),tv:e(w,null,e("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),e("path",{d:"M17 2l-5 5-5-5"})),battery:e(w,null,e("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),e("path",{d:"M22 11v2"}),e("path",{d:"M6 11v2M10 11v2"})),eye:e(w,null,e("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),e("circle",{cx:"12",cy:"12",r:"3"})),mail:e(w,null,e("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),e("path",{d:"M3 7l9 6 9-6"})),router:e(w,null,e("rect",{x:"3",y:"13",width:"18",height:"7",rx:"2"}),e("path",{d:"M7 16.5h.01M11 16.5h.01M16 13V9"}),e("path",{d:"M13.5 6.8a3.5 3.5 0 0 1 5 0"}),e("path",{d:"M11.4 4.4a6.6 6.6 0 0 1 9.2 0"})),wifi:e(w,null,e("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),e("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),e("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),e("circle",{cx:"12",cy:"19",r:"1"}))},L=({icon:t,size:a=16,className:o})=>e("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:o},typeof t=="string"?Ke[t]:t),Qe=({icon:t,tone:a,spin:o=!1,className:r=""})=>e("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${r}`},e(L,{icon:t,size:18,className:o?"animate-spin":void 0}));var ga="blue",Li="26 26 26",Ft=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:Li,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:Li,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Oi={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},$o=t=>Ft.find(a=>a.id===t),Kt=t=>`rgb(${t.shades[t.swatch||600]})`;function Ua(t,a=ga,o=typeof document>"u"?null:document.documentElement){if(!o)return;let r=$o(t)||$o(a)||$o(ga);Object.keys(r.shades).forEach(i=>{o.style.setProperty(`--accent-${i}`,r.shades[i])}),o.style.setProperty("--accent-on",r.on||"255 255 255"),o.style.setProperty("--accent-safe",r.safe||"22 163 74");let n=`rgb(${(r.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;o.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${n}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),o.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${n}'/>`))}function Jr(t){typeof document>"u"||document.documentElement.classList.toggle("dark",!!t)}function Xr(t){typeof document>"u"||document.documentElement.classList.toggle("glass",!!t)}var Ao=[{id:"one",label:"One UI"},{id:"corner",label:"Corner"},{id:"simple",label:"Simple"}],Ha="one",Di=(t,a=Ha)=>Ao.some(o=>o.id===t)?t:a;function Zr(t){typeof document>"u"||document.documentElement.setAttribute("data-menu",Di(t))}function Qr(t="menuStyle",a=Ha){try{return Di(localStorage.getItem(t),a)}catch{return a}}var Wa=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],pt=t=>Wa.indexOf(t)!==-1?`oui-tone-${t}`:"";function en(t="accentColor",a=ga){try{let o=localStorage.getItem(t);if(o&&Oi[o]&&(o=Oi[o]),o&&$o(o))return o}catch{}return a}function tn(t="darkMode"){try{let a=localStorage.getItem(t);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function an(t="surfaceGlass"){try{return localStorage.getItem(t)==="true"}catch{return!1}}function He(t,a){try{localStorage.setItem(t,String(a))}catch{}}var Ed=t=>{try{let a=JSON.parse(localStorage.getItem(t));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},fa=t=>[].concat(t?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),qa=(t,a,o)=>t&&t[o]||Wa[(o?a.indexOf(o)+1:0)%Wa.length],Ld={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},on=({item:t})=>{let a=fa(t);return a.length?e("span",{className:"flex items-center gap-1 shrink-0"},a.map((o,r)=>e("span",{key:r,title:o.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Ld[o.tone]||"bg-blue-600 text-on-accent"}`},o.n>99?"99+":o.n))):null},Od="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",Dd=({items:t,active:a,onSelect:o,open:r=!0,storageKey:n="sidebarCollapsedSections",footer:s,mark:i="tile",tones:c})=>{let[l,d]=k(()=>Ed(n)),p=$t(g=>{d(M=>{let v=new Set(M);v.has(g)?v.delete(g):v.add(g);try{localStorage.setItem(n,JSON.stringify([...v]))}catch{}return v})},[n]),m=t.filter(g=>!g.section),u=[...new Set(t.filter(g=>g.section).map(g=>g.section))],f=g=>`oui-side-row ${g?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${g?i==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${i==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${r?"":"justify-center"}`,x=g=>e("span",{className:`w-2.5 h-2.5 rounded-full ${g.some(M=>M.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),y=g=>{let M=!g.href&&g.id===a,v=fa(g),A=e(w,null,e("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${M?i==="corner"?"text-blue-600 dark:text-blue-400":Od:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},e(L,{icon:g.icon,size:20}),!r&&v.length>0&&e("span",{className:"absolute -top-0.5 -right-0.5 flex"},x(v))),r&&e("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},e("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${M?"font-semibold":"font-medium"}`},g.label),e(on,{item:g}),g.href&&e("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return g.href?e("a",{key:g.id,href:g.href,target:"_blank",rel:"noopener noreferrer",title:r?void 0:g.label,className:f(!1)},A):e("button",{key:g.id,type:"button",onClick:()=>o(g.id),title:r?void 0:g.label,"aria-current":M?"page":void 0,className:f(M)},A)};return e("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${r?"w-64":"w-0 md:w-20"}`},e("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&e("div",{className:`oui-side-group space-y-0.5 pb-2 ${pt(qa(c,u,""))}`},m.map(y)),u.map(g=>{let M=t.filter(E=>E.section===g),v=M.some(E=>E.id===a),A=r&&l.has(g)&&!v,C=`sidebar-section-${g.toLowerCase().replace(/\s+/g,"-")}`;return e("div",{key:g,className:"pt-2"},r?e("button",{type:"button",onClick:()=>p(g),"aria-expanded":!A,"aria-controls":C,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},e(L,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${A?"-rotate-90":""}`}),e("span",{className:"flex-1 text-left"},g),A&&M.some(E=>fa(E).length)&&x(M.flatMap(fa)),A&&e("span",{className:"text-[10px] font-normal normal-case tracking-normal"},M.length)):e("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!A&&e("div",{id:C,className:`oui-side-group space-y-0.5 ${pt(qa(c,u,g))}`},M.map(y)))})),r&&s&&e("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Pi=Dd;var Lo=t=>{let a=t>>>0;return()=>{a=a+1831565813>>>0;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}},Ne=t=>Math.round(t*10)/10,Pd=t=>{let a=`M${Ne(t[0][0])} ${Ne(t[0][1])}`;for(let r=1;r<t.length-1;r+=1){let n=(t[r][0]+t[r+1][0])/2,s=(t[r][1]+t[r+1][1])/2;a+=` Q${Ne(t[r][0])} ${Ne(t[r][1])} ${Ne(n)} ${Ne(s)}`}let o=t[t.length-1];return`${a} L${Ne(o[0])} ${Ne(o[1])}`},nn=t=>`${t} L1620 1020 L-20 1020 Z`,Yt=(t,a,o,r=.55,n=7)=>{let s=Lo(t),i=1<<n,c=new Array(i+1).fill(0);c[0]=s(),c[i]=s();let l=i,d=1;for(;l>1;){let f=l/2;for(let x=f;x<i;x+=l)c[x]=(c[x-f]+c[x+f])/2+(s()-.5)*d;d*=r,l=f}let p=Math.min(...c),m=Math.max(...c),u=c.map((f,x)=>[x/i*1640-20,a-(f-p)/(m-p||1)*o]);return nn(`M${u.map(f=>`${Ne(f[0])} ${Ne(f[1])}`).join(" L")}`)},Ri=(t,a,o,r,n=0,s=1,i=40)=>{let c=[];for(let l=0;l<=i;l+=1){let d=l/i*1640-20;c.push([d,t+a*Math.sin(d/o*Math.PI*2+r)+n*Math.sin(d/s*Math.PI*2+r*1.7)])}return Pd(c)},Rd=(t,a,o,r="#fff")=>{let n=Lo(t),s="";for(let i=0;i<a;i+=1){let c=n()>.92;s+=`<circle cx="${Ne(n()*1600)}" cy="${Ne(n()*o)}" r="${c?1.6:Ne(.5+n()*.7)}" fill="${r}" opacity="${Ne(.3+n()*.6)}"/>`}return s},Ya=(t,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${t}</svg>`,Jt=(t,a,o=0,r=1)=>`<linearGradient id="${t}" x1="0" y1="0" x2="${o}" y2="${r}">${a.map(([n,s,i=1])=>`<stop offset="${n}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,Va=(t,a,o=.5,r=.5,n=.5)=>`<radialGradient id="${t}" cx="${o}" cy="${r}" r="${n}">${a.map(([s,i,c=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${c}"/>`).join("")}</radialGradient>`,To=(t,a)=>`<filter id="${t}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,Id=()=>{let t=Lo(5),a=(r,n,s,i,c)=>n+s*Math.sin(r/i*Math.PI*2+c)+s*.4*Math.sin(r/(i*.43)*Math.PI*2+c*1.7),o=(r,n,s,i,c,l,d)=>{let p="";for(let m=-20;m<1620;m+=d){let u=a(m,r,n,s,i),f=l*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+t()*.2);p+=`<rect x="${Ne(m)}" y="${Ne(u-f)}" width="${Ne(d*.9)}" height="${Ne(f)}" fill="url(#${c})" opacity="${Ne(.35+t()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${p}</g><g filter="url(#fine)">${p}</g>`};return Ya(`<rect width="1600" height="1000" fill="url(#sky)"/>${Rd(7,190,700)}<g opacity="0.45">${o(300,50,1300,2.4,"gv",220,9)}</g>`+o(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${Yt(11,860,150,.5)}" fill="#060c18"/><path d="${Yt(12,940,90,.6)}" fill="#010308"/>`,Jt("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Jt("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Jt("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+Va("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+To("wide",14)+To("fine",2))},Fd=()=>Ya(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${Yt(21,640,230,.52)}" fill="#a05a8c"/><path d="${Yt(22,720,210,.55)}" fill="#76406f"/><path d="${Yt(23,810,190,.55)}" fill="#4d2a5a"/><path d="${Yt(24,900,160,.6)}" fill="#2a1838"/><path d="${Yt(25,980,110,.6)}" fill="#160c20"/>`,Jt("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+Va("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Bd=()=>{let t=(a,o,r,n,s,i=1)=>`<path d="${nn(Ri(a,o,r,n,o*.35,r*.37))}" fill="${s}" opacity="${i}"/>`;return Ya('<rect width="1600" height="1000" fill="url(#sky)"/>'+t(380,40,1300,.2,"#38bdf8",.45)+t(470,46,1e3,1.4,"#0ea5e9",.7)+t(570,52,1200,2.6,"#0284c7")+t(670,48,900,3.4,"#0369a1")+t(770,44,1100,4.6,"#075985")+t(870,40,800,5.5,"#0c4a6e"),Jt("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},zd=()=>{let t=(a,o,r,n,s)=>`<path d="${nn(Ri(a,o,r,n,o*.25,r*.5,30))}" fill="${s}"/>`;return Ya('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+t(560,60,1700,.6,"#fcd9a6")+t(650,70,1400,2.2,"#f8bf7c")+t(750,60,1500,3.9,"#ee9b55")+t(850,55,1200,5,"#d9773a")+t(940,40,1e3,1,"#b45a2a"),Jt("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+Va("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},jd=()=>{let t=Lo(31),a=n=>{let s=Math.pow(t(),1.5),i=1e3-s*1e3*.98,c=t()*(1-s*.6),l=c>.55?"#fde68a":c>.3?"#fb923c":"#f43f5e",d=n?8+t()*16:1+t()*2.6;return`<circle cx="${Ne(t()*1600)}" cy="${Ne(i)}" r="${Ne(d)}" fill="${l}" opacity="${Ne((n?.18:.35)+(1-s)*.55)}"/>`},o="",r="";for(let n=0;n<26;n+=1)o+=a(!0);for(let n=0;n<260;n+=1)r+=a(!1);return Ya(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${o}</g><g filter="url(#halo)">${r}</g>${r}`,Jt("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+Va("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+Va("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+To("bokeh",9)+To("halo",4))},Ud=t=>`url("data:image/svg+xml,${encodeURIComponent(t)}")`,Ga=t=>({backgroundImage:Ud(t()),backgroundSize:"cover",backgroundPosition:"center"}),rn=null,Hd=()=>(rn||(rn={aurora:Ga(Id),mountains:Ga(Fd),waves:Ga(Bd),dunes:Ga(zd),embers:Ga(jd)}),rn),Eo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Ii=t=>t.drawn?{id:t.id,label:t.label,dark:t.dark,style:Hd()[t.drawn]}:t,Oo=()=>Eo.map(Ii),Wd=Eo.map(t=>t.id),Ka="wash",Do=(t,a,o="Your picture")=>t==="custom"&&a?{id:"custom",label:o,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Ii(Eo.find(r=>r.id===t)||Eo[0]),Fi=t=>new Promise((a,o)=>{if(!t||!/^image\//.test(t.type)){o(new Error("That is not a picture."));return}let r=URL.createObjectURL(t),n=new Image;n.onload=()=>{try{let s=Math.min(1,2560/n.naturalWidth,1600/n.naturalHeight),i=Math.max(1,Math.round(n.naturalWidth*s)),c=Math.max(1,Math.round(n.naturalHeight*s)),l=document.createElement("canvas");l.width=i,l.height=c;let d=l.getContext("2d");d.drawImage(n,0,0,i,c);let p=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(c/2))).data,m=0,u=0;for(let f=0;f<p.length;f+=4*16)m+=.2126*p[f]+.7152*p[f+1]+.0722*p[f+2],u+=1;a({url:l.toDataURL("image/jpeg",.85),dark:u>0&&m/u<140})}catch(s){o(s)}finally{URL.revokeObjectURL(r)}},n.onerror=()=>{URL.revokeObjectURL(r),o(new Error("The picture could not be read."))},n.src=r}),Bi=(t="wallpaper")=>{try{let a=localStorage.getItem(t);return a==="custom"||Wd.indexOf(a)!==-1?a:Ka}catch{return Ka}},zi=(t="wallpaperPicture")=>{try{let a=localStorage.getItem(t);if(!a)return null;let o=JSON.parse(a);return o&&typeof o.url=="string"&&o.url.startsWith("data:image/")?{url:o.url,dark:!!o.dark}:null}catch{return null}},sn=(t,a)=>{try{return a?localStorage.setItem(t,JSON.stringify(a)):localStorage.removeItem(t),!0}catch{return!1}};var ba=({active:t,onClick:a,icon:o,label:r,disabled:n})=>e("button",{type:"button",onClick:a,"aria-pressed":t,disabled:n,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${t?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},e(L,{icon:o,size:16}),r),ln=({children:t})=>e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},t),ji=({label:t,active:a,onClick:o,className:r="",style:n,t:s=i=>i})=>e("button",{type:"button",onClick:o,title:t,"aria-label":`${s("Wallpaper")}: ${t}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},e("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${r} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:n}),e("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},t)),qd=({active:t,onClick:a,label:o})=>e("button",{type:"button",onClick:a,"aria-pressed":t,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${t?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},o),Po=({dark:t,setDark:a,accent:o,setAccent:r,glass:n,setGlass:s,menu:i,setMenu:c,presets:l=Ft,layout:d,wallpaper:p,onDone:m,t:u=f=>f})=>e(w,null,e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Mode")),e("div",{className:"grid grid-cols-2 gap-1"},e(ba,{active:!t,onClick:()=>a(!1),icon:"sun",label:u("Light")}),e(ba,{active:t,onClick:()=>a(!0),icon:"moon",label:u("Dark")})),s&&e(w,null,e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Surface")),e("div",{className:"grid grid-cols-2 gap-1"},e(ba,{active:!n,onClick:()=>s(!1),icon:"stop",label:u("Solid")}),e(ba,{active:n,onClick:()=>s(!0),icon:"layers",label:u("Glass")}))),c&&e(w,null,e(ln,null,u("Menu")),e("div",{className:"grid grid-cols-3 gap-1"},Ao.map(f=>e(qd,{key:f.id,active:i===f.id,onClick:()=>c(f.id),label:u(f.label)})))),d&&e(w,null,e(ln,null,u("Layout")),e("div",{className:"grid grid-cols-2 gap-1"},e(ba,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:u("Classic")}),e(ba,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:u("Desktop")})),!d.available&&e("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},u("The desktop needs a wider window."))),e("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Color")),e("div",{className:"flex flex-wrap gap-2.5 p-0.5"},l.map(f=>{let x=f.id===o;return e("button",{key:f.id,type:"button",onClick:()=>r(f.id),title:u(f.label),"aria-label":u(f.label),"aria-pressed":x,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${x?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Kt(f)}})})),p&&e(w,null,e(ln,null,u("Wallpaper")),e("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},Oo().map(f=>e(ji,{key:f.id,label:u(f.label),t:u,active:p.id===f.id,onClick:()=>p.set(f.id),className:f.className,style:f.style})),p.custom&&e(ji,{label:p.customLabel||u("Your picture"),t:u,active:p.id==="custom",onClick:()=>p.set("custom"),style:{backgroundImage:`url("${p.custom.url}")`}}),e("button",{type:"button",onClick:()=>{m&&m(),p.choose()},title:u("Choose a picture from this computer"),"aria-label":u("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},e("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},e(L,{icon:"upload",size:16})),e("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},u("Your own\u2026")))),p.custom&&e("button",{type:"button",onClick:p.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},e(L,{icon:"trash",size:14}),u("Remove your picture")))),Gd=t=>{let{dark:a}=t,o=t.t||(i=>i),[r,n]=k(!1),s=j(null);return B(()=>{if(!r)return;let i=l=>{s.current&&!s.current.contains(l.target)&&n(!1)},c=l=>{l.key==="Escape"&&n(!1)};return document.addEventListener("mousedown",i),document.addEventListener("keydown",c),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",c)}},[r]),e("div",{className:"relative",ref:s},e("button",{type:"button",onClick:()=>n(!r),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":o("Appearance"),"aria-haspopup":"true","aria-expanded":r,title:o("Appearance")},e(L,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),r&&e("div",{className:`absolute right-0 mt-2 min-w-[200px] ${t.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":o("Appearance")},e(Po,{...t,onDone:()=>n(!1)})))},ha=Gd;var Xt=(t,a,o)=>{B(()=>{if(!t)return;let r=s=>{o.some(i=>i.current&&i.current.contains(s.target))||a(!1)},n=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",r),document.addEventListener("keydown",n),()=>{document.removeEventListener("pointerdown",r),document.removeEventListener("keydown",n)}},[t])},Vd=t=>{let a=String(t||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Ui="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Kd=({n:t})=>t>0?e("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},t>99?"99+":t):null,cn=({icon:t,tone:a,onClick:o,children:r})=>e("button",{type:"button",role:"menuitem",onClick:o,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t&&e(L,{icon:t,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),r),Yd=({account:t,theme:a,t:o=r=>r})=>{let[r,n]=k(!1),[s,i]=k("main"),c=j(null);Xt(r,n,[c]);let l=t.items||[],d=l.filter(y=>y.tone!=="danger"),p=l.filter(y=>y.tone==="danger"),m=t.initials||Vd(t.name),u=a&&(a.presets||Ft).find(y=>y.id===a.accent),f=y=>()=>{n(!1),y.onClick&&y.onClick()},x=e("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return e("div",{className:"relative shrink-0",ref:c},e("button",{type:"button",onClick:()=>{i("main"),n(!r)},"aria-haspopup":"true","aria-expanded":r,"aria-label":(t.label||"Account")+(t.badge>0?` (${t.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},e("span",{className:"relative shrink-0"},e("span",{className:`${Ui} w-8 h-8 text-xs`},m),t.badge>0&&e("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},t.badge>99?"99+":t.badge)),e("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},t.name),e(L,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),r&&e("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},e("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},e("div",{className:"flex items-center gap-3"},e("span",{className:`${Ui} w-10 h-10 text-sm shadow-sm`},m),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},t.name),(t.tag||t.subtitle)&&e("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},t.tag&&e("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},t.tag),t.subtitle&&e("span",{className:"truncate"},t.subtitle)))),t.extra&&e("div",{className:"mt-3"},t.extra)),s==="look"&&a?e("div",{className:"grid gap-1.5",role:"group","aria-label":o("Appearance")},e("button",{type:"button",onClick:()=>i("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e(L,{icon:"chevronLeft",size:16,className:"text-gray-400"}),o("Appearance")),e("div",{className:"px-2.5 pb-1 grid gap-1.5"},e(Po,{...a,t:o,onDone:()=>n(!1)}))):e(w,null,a&&e(cn,{icon:a.dark?"moon":"sun",onClick:()=>i("look")},e("span",{className:"flex-1"},o("Appearance")),u&&e("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:Kt(u)}}),e(L,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&x,d.map(y=>e(cn,{key:y.label,icon:y.icon,onClick:f(y)},e("span",{className:"flex-1"},y.label),e(Kd,{n:y.count}))),p.length>0&&(a||d.length>0)&&x,p.map(y=>e(cn,{key:y.label,icon:y.icon,tone:"danger",onClick:f(y)},y.label)))))},dn=Yd;var Ro=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],un=({name:t,href:a})=>e("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},t),Jd=({compact:t=!1,extra:a=[],className:o=""})=>t?e("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${o}`},e("span",{className:"block whitespace-nowrap"},"One UI by ",e(un,{...Ro[0]})),e("span",{className:"block whitespace-nowrap"},"Designed by ",e(un,{...Ro[1]}))):e("div",{className:`space-y-3 text-sm ${o}`},[...a,...Ro].map(r=>e("div",{key:r.label,className:"flex justify-between items-baseline gap-4"},e("span",{className:"text-gray-600 dark:text-gray-400"},r.label),r.href?e(un,{...r}):e("span",{className:"text-gray-900 dark:text-white text-right"},r.name)))),Zt=Jd;var Xd=3e3,Zd=3;var Hi=0,xt=[],pn=new Set,Wi=()=>pn.forEach(t=>t(xt)),Io=t=>{let a=xt.length;xt=xt.filter(o=>o.id!==t),xt.length!==a&&Wi()},we=(t,a="success")=>{if(t==null||t===""||t===!1)return;Hi+=1;let o=Hi;xt=xt.filter(r=>r.message!==t),xt=[...xt,{id:o,message:t,kind:a}].slice(-Zd),Wi(),setTimeout(()=>Io(o),Xd)},mn=t=>(pn.add(t),t(xt),()=>pn.delete(t));var Qd="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",qi={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},eu={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var tu=t=>({inset:t==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),au=({position:t="bottom",top:a=!1,className:o="",children:r})=>{let[n,s]=k([]),i=j(null);B(()=>mn(s),[]);let c=[].concat(r).filter(Boolean).length,l=n.length+c;return B(()=>{let d=i.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let p=d.matches(":popover-open");l&&!p&&d.showPopover(),!l&&p&&d.hidePopover()}catch{}},[l,a]),e("div",{ref:i,popover:a?"manual":void 0,style:a?{...tu(t),display:l?void 0:"none"}:void 0,className:`fixed inset-x-0 ${t==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${o}`,role:"status","aria-live":"polite"},r,n.map(d=>{let p=qi[d.kind]||qi.success;return e("button",{key:d.id,type:"button",onClick:()=>Io(d.id),className:`${Qd} max-w-[min(36rem,100%)] ${eu[t]}`},e("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${p.tone}`},e(L,{icon:p.icon,size:13})),e("span",{className:"min-w-0"},d.message))}))},gn=()=>{let[t,a]=k("");return[t,r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"ok"in r){r.ok?(we(r.text),a("")):a(r);return}r&&we(r),a("")}]},Ja=au;var xa={viewer:null,player:null},fn=new Set,ou=()=>fn.forEach(t=>t(xa)),ya=t=>{xa={...xa,...t},ou()},ru=new Set(["image","video","audio"]),Fo=(t,a=0)=>{let o=t||[],r=o[Math.min(Math.max(0,a),o.length-1)],n=o.filter(i=>i&&i.url&&ru.has(i.kind));if(!n.length)return;let s=n.includes(r)?r:n[0];if(s.kind==="audio"){let i=n.filter(c=>c.kind==="audio");ya({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=n.filter(c=>c.kind!=="audio");ya({viewer:{items:i,index:i.indexOf(s)}})}},wa=t=>{let a=xa.viewer;!a||a.items.length<2||ya({viewer:{...a,index:(a.index+t+a.items.length)%a.items.length}})},Xa=t=>{let a=xa.player;if(!a)return;let o=a.index+t;o<0||o>=a.queue.length||ya({player:{...a,index:o,started:Date.now()}})},Za=()=>ya({viewer:null}),bn=()=>ya({player:null}),Qa=t=>(fn.add(t),t(xa),()=>fn.delete(t));var nu={of:(t,a)=>`${t} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},Bo="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",su=({text:t,className:a=""})=>{let o={...nu,...t},[r,n]=k(null);if(B(()=>Qa(l=>n(l.viewer)),[]),B(()=>{if(!r)return;let l=p=>{p.key==="Escape"?(p.stopPropagation(),Za()):p.key==="ArrowRight"?wa(1):p.key==="ArrowLeft"&&wa(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",l,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",l,!0)}},[!!r]),!r)return null;let s=r.items[r.index],i=r.items.length>1,c=l=>{l.target===l.currentTarget&&Za()};return e("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":s.name,onClick:c},e("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},e("div",{className:"min-w-0 flex-1"},e("div",{className:"truncate text-sm font-medium"},s.name),i&&e("div",{className:"text-xs text-white/60 tabular-nums"},o.of(r.index+1,r.items.length))),e("a",{className:Bo,href:s.download||s.url,download:s.name,title:o.download,"aria-label":o.download},e(L,{icon:"download",size:18})),e("button",{type:"button",className:Bo,onClick:Za,title:o.close,"aria-label":o.close},e(L,{icon:"close",size:18}))),e("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:c},s.kind==="video"?e("video",{key:s.url,src:s.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):e("img",{key:s.url,src:s.url,alt:s.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),i&&e("button",{type:"button",className:`${Bo} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>wa(-1),title:o.previous,"aria-label":o.previous},e(L,{icon:"chevronLeft",size:22})),i&&e("button",{type:"button",className:`${Bo} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>wa(1),title:o.next,"aria-label":o.next},e(L,{icon:"chevronRight",size:22}))))},Gi=su;var iu={player:"Music player",of:(t,a)=>`${t} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Vi=t=>!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,hn="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",lu=({text:t,className:a=""})=>{let o={...iu,...t},[r,n]=k(null),[s,i]=k(!1),[c,l]=k(0),[d,p]=k(0),m=j(null);B(()=>Qa(y=>n(y.player)),[]);let u=r?r.queue[r.index]:null;if(B(()=>{let y=m.current;!y||!u||(l(0),p(0),y.src=u.url,y.play().catch(()=>i(!1)))},[u&&u.url,r&&r.started]),!r||!u)return null;let f=r.queue.length,x=()=>{let y=m.current;y&&(y.paused?y.play().catch(()=>{}):y.pause())};return e("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":o.player},e("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:y=>l(y.currentTarget.currentTime),onLoadedMetadata:y=>p(y.currentTarget.duration),onDurationChange:y=>p(y.currentTarget.duration),onEnded:()=>{r.index+1<f?Xa(1):i(!1)}}),e("div",{className:"flex items-center gap-2"},e("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},e(L,{icon:"music",size:20})),e("div",{className:"min-w-0 flex-1"},e("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:u.name},u.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Vi(c)," / ",Vi(d),f>1&&` \xB7 ${o.of(r.index+1,f)}`)),e("button",{type:"button",className:hn,onClick:()=>Xa(-1),disabled:r.index===0,title:o.previous,"aria-label":o.previous},e(L,{icon:"chevronLeft",size:16})),e("button",{type:"button",onClick:x,title:s?o.pause:o.play,"aria-label":s?o.pause:o.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},e(L,{icon:s?"pause":"start",size:16})),e("button",{type:"button",className:hn,onClick:()=>Xa(1),disabled:r.index+1>=f,title:o.next,"aria-label":o.next},e(L,{icon:"chevronRight",size:16})),e("button",{type:"button",className:hn,onClick:()=>{m.current&&m.current.pause(),bn()},title:o.close,"aria-label":o.close},e(L,{icon:"close",size:16}))),e("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:c,"aria-label":o.position,onInput:y=>{let g=Number(y.currentTarget.value);m.current&&(m.current.currentTime=g),l(g)}}))},Ki=lu;var pf=ut(null);var cu=ut(null);var du=()=>{let t=[],a=new Set,o=()=>a.forEach(r=>r());return{set:(r,n)=>{let s=t.findIndex(i=>i.key===r);if(s===-1)t=[...t,{key:r,node:n}];else{if(t[s].node===n)return;t=t.map(i=>i.key===r?{key:r,node:n}:i)}o()},drop:r=>{t=t.filter(n=>n.key!==r),o()},get:()=>t,subscribe:r=>(a.add(r),()=>a.delete(r))}},Yi=(t,a)=>{let[o,r]=k(()=>a(t));return Re(()=>{let n=()=>r(()=>a(t));return n(),t.subscribe(n)},[t]),o},uu=t=>t.get().length>0,pu=t=>t.get(),mu=t=>Yi(t,uu),gu=({slot:t})=>e(w,null,Yi(t,pu).map(a=>e(w,{key:a.key},a.node)));var Ji=({width:t,page:a,wideAt:o=860,railAt:r=600,pageRef:n,pageClass:s="",children:i})=>{let[c]=k(du),l=mu(c),[d,p]=k("list"),m=t>=o?"wide":t>=r?"rail":"drill",u=m==="drill";return e(cu.Provider,{value:{slot:c,page:a,win:!0,drill:u,show:p}},e("div",{className:"oui-wcols","data-size":m,"data-list":l?"1":"0","data-view":u&&l?d:"all"},e("nav",{className:`oui-wcol scrollbar-thin ${pt(a&&a.tone)}`,"aria-label":a&&a.label},e(gu,{slot:c})),e("div",{ref:n,className:`oui-win-page ${s}`},u&&l&&e("div",{className:"oui-wback"},e("button",{type:"button",onClick:()=>p("list"),className:"oui-back-btn"},e(L,{icon:Ke.chevronLeft,size:18}),a&&a.label)),i)))},fu=["blue","green","red","amber","violet","gray"],bu=t=>`oui-hue-${fu.indexOf(t)!==-1?t:"gray"}`,Xi=({icon:t,hue:a,size:o="md",html:r,children:n})=>e("span",{className:`oui-glyph-tile oui-glyph-${o} ${bu(a)}`,"aria-hidden":"true"},r?e("span",{className:"oui-glyph-html",dangerouslySetInnerHTML:{__html:r}}):n||(t?e(L,{icon:t,size:o==="lg"?18:15}):null));var Zi=t=>{let a=t.currentTarget.classList.contains("oui-col-bar"),o=a&&t.key==="ArrowRight"?"ArrowDown":a&&t.key==="ArrowLeft"?"ArrowUp":t.key;if(["ArrowDown","ArrowUp","Home","End"].indexOf(o)===-1)return;let r=[...t.currentTarget.querySelectorAll("[data-oui-row]")].filter(i=>i.offsetParent!==null);if(!r.length)return;let n=r.indexOf(document.activeElement),s=n;o==="ArrowDown"&&(s=n<0?0:Math.min(r.length-1,n+1)),o==="ArrowUp"&&(s=n<0?0:Math.max(0,n-1)),t.key==="Home"&&(s=0),t.key==="End"&&(s=r.length-1),t.preventDefault(),r[s].focus()};var zo=ut(!1);var to=420,ao=260,jo=6,Uo=48,Qi=120,xn=(t,a)=>{let o=a.w,r=a.h,n=Math.round(o/2),s=Math.round(r/2);switch(t.snap){case"max":return{x:0,y:0,w:o,h:r};case"left":return{x:0,y:0,w:n,h:r};case"right":return{x:n,y:0,w:o-n,h:r};case"tl":return{x:0,y:0,w:n,h:s};case"tr":return{x:n,y:0,w:o-n,h:s};case"bl":return{x:0,y:s,w:n,h:r-s};case"br":return{x:n,y:s,w:o-n,h:r-s};default:return{x:t.x,y:t.y,w:t.w,h:t.h}}},oo=(t,a)=>{let o=Math.max(to,Math.min(t.w,a.w)),r=Math.max(ao,Math.min(t.h,a.h));return{w:o,h:r,x:Math.max(Qi-o,Math.min(t.x,a.w-Qi)),y:Math.max(0,Math.min(t.y,a.h-40))}},eo="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",Ho="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",hu=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],xu=({win:t,app:a,z:o,focused:r,area:n,areaRef:s,text:i,onFocus:c,onChange:l,onClose:d,onMinimize:p,onToggleMax:m,onSnapPreview:u,onBusy:f,onHelp:x,titleExtra:y,onTitleMenu:g,glyph:M,children:v})=>{let A=j(null),C=j(null),E=j(null),G=j(0),Y=xn(t,n),ae=W=>{G.current||(G.current=requestAnimationFrame(()=>{G.current=0;let V=E.current;!V||!W.next||(V.style.left=`${W.next.x}px`,V.style.top=`${W.next.y}px`,V.style.width=`${W.next.w}px`,V.style.height=`${W.next.h}px`)}))},N=()=>{G.current&&(cancelAnimationFrame(G.current),G.current=0)};B(()=>N,[]);let K=W=>{let V=C.current;if(!V||W.ctrlKey||V.contains(W.target)||W.target.closest&&W.target.closest(".oui-wcol"))return;let ve=W.deltaMode===1?16:W.deltaMode===2?V.clientHeight:1;V.scrollBy({top:W.deltaY*ve,left:W.deltaX*ve}),W.preventDefault()},T=W=>{let V=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:W.clientX-V.left,y:W.clientY-V.top}},D=W=>{let V=W.x<=jo,ve=W.x>=n.w-jo,_e=W.y<=jo,Ce=W.y>=n.h-jo,Ee=W.x<=Uo,ye=W.x>=n.w-Uo,ce=W.y<=Uo,qe=W.y>=n.h-Uo;return V&&ce||_e&&Ee?"tl":ve&&ce||_e&&ye?"tr":V&&qe||Ce&&Ee?"bl":ve&&qe||Ce&&ye?"br":_e?"max":V?"left":ve?"right":null},te=W=>{if(!(W.button!==0||W.target.closest("button"))){c(),A.current={kind:"move",start:T(W),rect:Y,moved:!1,snapped:!!t.snap,snap:null};try{W.currentTarget.setPointerCapture(W.pointerId)}catch{}}},ne=W=>{let V=A.current;if(!V||V.kind!=="move")return;let ve=T(W),_e=ve.x-V.start.x,Ce=ve.y-V.start.y,Ee=!1;if(!V.moved){if(Math.abs(_e)+Math.abs(Ce)<4)return;if(V.moved=!0,f(!0),V.snapped){let qe=(V.start.x-V.rect.x)/V.rect.w;V.rect={x:Math.round(V.start.x-qe*t.w),y:0,w:t.w,h:t.h},V.snapped=!1,Ee=!0}}let ye=oo({...V.rect,x:V.rect.x+_e,y:V.rect.y+Ce},n),ce=D(ve);ce!==V.snap&&(V.snap=ce,u(ce)),V.next={x:ye.x,y:ye.y,w:ye.w,h:ye.h},Ee?l({...V.next,snap:void 0}):ae(V)},H=()=>{let W=A.current;A.current=null,!(!W||!W.moved)&&(N(),f(!1),u(null),(W.next||W.snap)&&l({...W.next||{},snap:W.snap||void 0}))},R=W=>V=>{if(V.button===0){V.stopPropagation(),c(),A.current={kind:"size",dir:W,start:T(V),rect:Y},f(!0);try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}}},z=W=>{let V=A.current;if(!V||V.kind!=="size")return;let ve=T(W),_e=ve.x-V.start.x,Ce=ve.y-V.start.y,{x:Ee,y:ye,w:ce,h:qe}=V.rect;V.dir.includes("e")&&(ce=Math.min(Math.max(to,V.rect.w+_e),n.w-Ee)),V.dir.includes("s")&&(qe=Math.min(Math.max(ao,V.rect.h+Ce),n.h-ye)),V.dir.includes("w")&&(ce=Math.max(to,V.rect.w-_e),Ee=V.rect.x+V.rect.w-ce,Ee<0&&(ce+=Ee,Ee=0)),V.dir.includes("n")&&(qe=Math.max(ao,V.rect.h-Ce),ye=V.rect.y+V.rect.h-qe,ye<0&&(qe+=ye,ye=0)),V.next={x:Ee,y:ye,w:ce,h:qe},ae(V)},Z=()=>{let W=A.current;W&&(A.current=null,N(),f(!1),W.next&&l({...W.next,snap:void 0}))},ge=t.snap==="max";return e("section",{ref:E,"data-win":t.id,role:"dialog","aria-label":a.label,style:{left:`${Y.x}px`,top:`${Y.y}px`,width:`${Y.w}px`,height:`${Y.h}px`,zIndex:o,display:t.min?"none":void 0},onPointerDownCapture:c,onWheel:K,className:`absolute flex flex-col overflow-clip oui-win ${ge?"":"rounded-2xl"} ${r?"shadow-2xl":"shadow-xl"}`},e("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:te,onPointerMove:ne,onPointerUp:H,onPointerCancel:H,onDblClick:W=>{W.target.closest("button")||m()},onContextMenu:g},e("div",{className:`flex items-center gap-2 min-w-0 ${r?"":"opacity-60"}`},e("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},M(a,14)),e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),e("div",{className:"flex items-center gap-0.5 shrink-0"},y&&y(`${eo} ${Ho}`),x&&e("button",{type:"button",className:`${eo} ${Ho} text-[13px] font-semibold`,onClick:x,"aria-label":i.help,title:i.help},"?"),e("button",{type:"button",className:`${eo} ${Ho}`,onClick:p,"aria-label":i.minimize,title:i.minimize},e(L,{icon:"minimize",size:14})),e("button",{type:"button",className:`${eo} ${Ho}`,onClick:m,"aria-label":ge?i.restore:i.maximize,title:ge?i.restore:i.maximize},e(L,{icon:ge?"restoreWindow":"maximize",size:13})),e("button",{type:"button",className:`${eo} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},e(L,{icon:"close",size:15})))),e(Ji,{width:Y.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:C,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},e(zo.Provider,{value:!0},v)),!ge&&hu.map(([W,V])=>e("div",{key:W,className:`absolute ${V}`,onPointerDown:R(W),onPointerMove:z,onPointerUp:Z,onPointerCancel:Z})))},el=xu;var va="application/x-oneui-app",yu=["max","left","right","tl","tr","bl","br"],wu=["sm","md","lg"],Wo=t=>typeof t=="number"&&Number.isFinite(t)?t:null,tl=t=>{if(!t||typeof t.id!="string")return null;let a=Wo(t.x),o=Wo(t.y),r=Wo(t.w),n=Wo(t.h);if(a===null||o===null||r===null||n===null)return null;let s={id:t.id,x:a,y:o,w:r,h:n,min:!!t.min};return yu.indexOf(t.snap)!==-1&&(s.snap=t.snap),s},yn=t=>Array.isArray(t)?t.filter(a=>typeof a=="string"):null,vu=t=>({wins:[],stack:[],shortcuts:t.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),al=(t,a)=>{let o=vu(a);try{let r=localStorage.getItem(t);if(!r)return o;let n=JSON.parse(r);if(!n||typeof n!="object")return o;let s=Array.isArray(n.wins)?n.wins.map(tl).filter(Boolean):[],i=s.map(m=>m.id),c=(yn(n.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{c.indexOf(m)===-1&&c.push(m)});let l={};n.geo&&typeof n.geo=="object"&&Object.keys(n.geo).forEach(m=>{let u=tl({id:m,...n.geo[m]});u&&(l[m]={x:u.x,y:u.y,w:u.w,h:u.h})});let d={};n.names&&typeof n.names=="object"&&Object.keys(n.names).forEach(m=>{typeof n.names[m]=="string"&&n.names[m].trim()&&(d[m]=n.names[m].slice(0,40))});let p={};return n.iconPos&&typeof n.iconPos=="object"&&Object.keys(n.iconPos).forEach(m=>{let u=n.iconPos[m];u&&Number.isInteger(u.c)&&Number.isInteger(u.r)&&u.c>=0&&u.r>=0&&u.c<200&&u.r<200&&(p[m]={c:u.c,r:u.r})}),{wins:s,stack:c,shortcuts:yn(n.shortcuts)||o.shortcuts,geo:l,pinned:yn(n.pinned)||[],names:d,iconSize:wu.indexOf(n.iconSize)!==-1?n.iconSize:"md",hideIcons:!!n.hideIcons,pinnedNames:n.pinnedNames!==!1,autoArrange:n.autoArrange!==!1,iconPos:p}}catch{return o}},ol=(t,a)=>{try{localStorage.setItem(t,JSON.stringify({wins:a.wins.map(({id:o,x:r,y:n,w:s,h:i,min:c,snap:l})=>({id:o,x:r,y:n,w:s,h:i,min:c,snap:l})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var ku=({start:t,end:a,onContextMenu:o,className:r="",children:n})=>e("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${r}`},e("div",{className:"relative shrink-0 min-w-0"},t),e("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:o},n),e("div",{className:"flex items-center gap-1.5 shrink-0"},a)),rl=ku;var Nu="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",nl={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},sl={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},qo=ut(!1),Mu=t=>Rt(t).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),_u=t=>typeof t.props?.className=="string"?Gr(t,{className:t.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):t,Cu=({children:t,variant:a="primary",size:o="sm",icon:r,iconOnly:n=!1,keepLabel:s=!1,gap:i=!0,spin:c=!1,iconSize:l,className:d="",...p})=>{let m=It(qo),u=j(!1),f=Rt(t),x=r?[]:f.filter(G=>G&&typeof G=="object"),y=r?[typeof r=="string"?Ke[r]:r]:x.map(G=>G.props?.icon).map(G=>typeof G=="string"?Ke[G]:G),g=Mu(t);typeof m=="function"&&y.length&&y.every(Boolean)&&!y.includes(Ke.spinner)&&(u.current=y.every(G=>m(G,g)));let M=!n&&!s&&!!m&&!!g&&(typeof m=="function"?u.current:y.length>0),v=n||M,A={};M?(A["aria-label"]=p["aria-label"]||g,A.title=p.title||g):n&&typeof t=="string"&&(A["aria-label"]=p["aria-label"]||t,A.title=p.title||t);let C=l||(v?o==="xs"?14:16:o==="xs"?12:14),E=M||n&&o==="sm"?"p-1.5 text-sm":`${sl[o]||sl.sm} ${n?o==="xs"?"px-1.5!":"px-2!":""}`;return e("button",{type:"button",className:`${Nu} ${i?"gap-1.5":""} ${nl[a]||nl.primary} ${E} ${d}`,...p,...A},r&&e(L,{icon:r,size:C,className:c?"shrink-0 animate-spin":"shrink-0"}),M?x.map(_u):!n&&t)},F=Cu;var wn=t=>{let a=t&&t.closest?t.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-t.getBoundingClientRect().bottom+8)):8},Su=()=>{let t=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(t),o=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(o&&o.firstDay)return o.firstDay%7}catch{}return/^en-US$|^en$/.test(t)?0:1},$u=(t,a)=>{let o=new Date(t.getFullYear(),t.getMonth(),1);o.setDate(1-(o.getDay()-a+7)%7);let r=[],n=new Date(o);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(n)),n.setDate(n.getDate()+1);r.push(s)}while(n.getMonth()===t.getMonth());return r},il=(t,a)=>t.getFullYear()===a.getFullYear()&&t.getMonth()===a.getMonth()&&t.getDate()===a.getDate(),ll={today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings"},Au=({now:t,text:a,locale:o,firstDay:r,day:n,onDay:s,marks:i,onMonth:c})=>{let l={...ll,...a},[d,p]=k(()=>new Date(t.getFullYear(),t.getMonth(),1)),m=$u(d,r===void 0?Su():r),u=m[0].map(g=>g.toLocaleDateString(o,{weekday:"short"})),f=g=>p(new Date(d.getFullYear(),d.getMonth()+g,1)),x=d.getFullYear()===t.getFullYear()&&d.getMonth()===t.getMonth(),y=d.toLocaleDateString(o,{month:"long",year:"numeric"});return B(()=>{if(!c)return;let g=new Date(m[m.length-1][6]);g.setDate(g.getDate()+1),c(m[0][0],g)},[m[0][0].getTime()]),e(w,null,e("div",{className:"flex items-center justify-between mb-2"},e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},y.charAt(0).toLocaleUpperCase(o)+y.slice(1)),e("div",{className:"flex items-center gap-1"},!x&&e(F,{variant:"secondary",icon:"calendar",onClick:()=>{p(new Date(t.getFullYear(),t.getMonth(),1)),s&&s(new Date(t.getFullYear(),t.getMonth(),t.getDate()))}},l.today),e(F,{variant:"secondary",onClick:()=>f(-1),"aria-label":l.previousMonth,title:l.previousMonth},e(L,{icon:"chevronLeft",size:14})),e(F,{variant:"secondary",onClick:()=>f(1),"aria-label":l.nextMonth,title:l.nextMonth},e(L,{icon:"chevronRight",size:14})))),e("div",{className:"grid grid-cols-7 gap-0.5 text-center"},u.map((g,M)=>e("span",{key:`h${M}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},g)),m.flat().map(g=>{let M=il(g,t),v=`relative py-1.5 text-sm tabular-nums rounded-lg ${M?"bg-blue-600 text-on-accent font-semibold":g.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,A=g.toLocaleDateString(o,{day:"numeric"});if(!s)return e("span",{key:g.toISOString(),className:v},A);let C=!!n&&il(g,n);return e("button",{key:g.toISOString(),type:"button",onClick:()=>s(g),"aria-pressed":C,className:`${v} ${C&&!M?"ring-2 ring-blue-500 ring-inset":""} ${M?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},A,i&&i(g)&&e("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${M?"bg-on-accent":"bg-blue-500"}`}))})))},cl=({text:t,onSettings:a,locale:o,time:r,firstDay:n,note:s,calendar:i,children:c,onOpen:l})=>{let d={...ll,...t},[p,m]=k(()=>new Date),[u,f]=k(!1),[x,y]=k(8),g=j(null);Xt(u,f,[g]),B(()=>{let C=setInterval(()=>m(new Date),15e3);return()=>clearInterval(C)},[]);let M=r||{hour:"2-digit",minute:"2-digit"},v=p.toLocaleDateString(o,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),A=u&&s?s(p):null;return e("div",{className:"relative",ref:g},e("button",{type:"button",onClick:()=>{m(new Date),y(wn(g.current)),!u&&l&&l(),f(!u)},"aria-haspopup":"true","aria-expanded":u,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${u?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:v},p.toLocaleTimeString(o,M)),u&&e("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${x}px`}},e("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},p.toLocaleTimeString(o,M)),e("p",{className:"text-sm text-gray-600 dark:text-gray-300"},v),A&&e("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},A),e("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},e(Au,{now:p,text:d,locale:o,firstDay:n,...i}),typeof c=="function"?c({close:()=>f(!1)}):c),a&&e("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},e(F,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{f(!1),a()}},d.clockSettings))))};var Tu=(t,a)=>{let o=[],r=t.filter(n=>!n.section);return r.length&&o.push({name:"",label:a,apps:r}),t.forEach(n=>{if(!n.section)return;let s=o.find(i=>i.name===n.section);s||(s={name:n.section,label:n.sectionLabel||n.section,apps:[]},o.push(s)),s.apps.push(n)}),o},vn=(t,a)=>e(L,{icon:t.icon,size:a}),kn=t=>t.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",Nn=(t,a)=>t.color?{background:`linear-gradient(135deg, ${t.color}b3, ${t.color})`,...a?{boxShadow:`0 4px 10px -3px ${t.color}66`}:{}}:void 0,Eu=({apps:t,text:a,glyph:o,onOpen:r,onContextMenu:n,appMenu:s,onClose:i,footer:c,gap:l=8})=>{let[d,p]=k(""),m=j(null);B(()=>{m.current&&m.current.focus()},[]);let u=d.trim().toLowerCase(),f=u?t.filter(g=>`${g.label} ${g.words||""} ${g.subtitle||""} ${g.sectionLabel||g.section||""}`.toLowerCase().includes(u)):t.filter(g=>!g.unlisted),x=u?[{name:"results",label:a.results,apps:f}]:Tu(f,a.apps),y=g=>e("button",{key:g.id,type:"button",onClick:()=>r(g.id),onContextMenu:g.href?void 0:n(s(g.id,"launcher")),draggable:!g.href,onDragStart:M=>{M.dataTransfer.effectAllowed="copyMove",M.dataTransfer.setData(va,g.id),M.dataTransfer.setData("text/plain",g.label),setTimeout(i,0)},title:g.subtitle||g.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e("span",{className:`relative w-11 h-11 rounded-2xl ${kn(g)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:Nn(g,!0)},o(g,22),g.href&&e("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),e("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},g.label));return e("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${l}px`}},e("div",{className:"relative mb-2"},e(L,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),e("input",{ref:m,type:"search",value:d,onInput:g=>p(g.currentTarget.value),onKeyDown:g=>{g.key==="Enter"&&f.length&&r(f[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),e("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},x.map(g=>e("div",{key:g.name,className:"pt-1"},e("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${g.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:g.apps[0]?.color&&g.name!=="results"?{color:g.apps[0].color}:void 0},g.label),e("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},g.apps.map(y)))),!f.length&&e("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),c&&e("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},c))},Lu=({apps:t,wins:a,focusedId:o,title:r,logo:n,text:s,clock:i,onClockSettings:c,onOpen:l,onPill:d,onPillMenu:p,appMenu:m,onContextMenu:u,pinned:f,pinnedNames:x,onBarMenu:y,onClosePill:g,onShowDesktop:M,tray:v,footer:A,glyph:C=vn,brand:E})=>{let[G,Y]=k(!1),[ae,N]=k(8),K=j(null);Xt(G,Y,[K]);let T=R=>t.find(z=>z.id===R),D=R=>z=>{let Z=z.currentTarget.closest("header");R({clientX:z.clientX,clientY:Z?Z.getBoundingClientRect().bottom+4:z.clientY,preventDefault:()=>z.preventDefault(),stopPropagation:()=>z.stopPropagation()})},te=(f||[]).filter(T).concat(a.map(R=>R.id).filter(R=>(f||[]).indexOf(R)===-1)),ne=()=>{N(wn(K.current)),Y(!G)},H=e("div",{ref:K,className:"relative"},E?E({open:G,onClick:ne,title:s.apps}):e("button",{type:"button",onClick:ne,"aria-haspopup":"true","aria-expanded":G,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${G?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof n=="string"?e("img",{src:n,alt:"",className:"h-7 w-7 rounded-lg"}):n,r&&e("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},r),e(L,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),G&&e(Eu,{apps:t,text:s,glyph:C,appMenu:m,onContextMenu:u,onOpen:R=>{Y(!1),l(R)},onClose:()=>Y(!1),footer:A,gap:ae}));return e(rl,{start:H,onContextMenu:y,end:e(w,null,v,i&&e(cl,{text:s,onSettings:c}),M&&e("button",{type:"button",onClick:M,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},e(L,{icon:"showDesktop",size:18})))},te.map(R=>{let z=T(R);if(!z)return null;let Z=a.find(W=>W.id===R),ge=Z&&R===o&&!Z.min;return Z?e("button",{key:R,type:"button",onClick:()=>d(R),onMouseDown:W=>{W.button===1&&W.preventDefault()},onAuxClick:W=>{W.button===1&&(W.preventDefault(),g(R))},onContextMenu:D(p(R)),title:s.closeHint(z.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${ge?"panel shadow-sm text-gray-900 dark:text-white":Z.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${ge?"text-blue-600 dark:text-blue-400":""}`},C(z,16)),e("span",{className:"max-w-[10rem] truncate"},z.label),e("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${ge?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):e("button",{key:R,type:"button",onClick:()=>l(R),onContextMenu:D(p(R)),title:z.label,"aria-label":z.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${x?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},x?e(w,null,e("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},C(z,16)),e("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},z.label)):C(z,17))}))},dl=Lu;var Ou=64,_n="rounded-xl panel panel-menu shadow-xl p-1",ul="min-w-44 w-max max-w-72",Du="min-w-44 w-max max-w-[22rem]",pl=(t,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${t.disabled?"text-gray-400 dark:text-gray-600":t.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,Pu=t=>(t||[]).some(a=>a&&(a.icon||a.checked!==void 0)),ml=({item:t,column:a})=>a?e("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},t.checked?e(L,{icon:"check",size:16}):t.icon&&e(L,{icon:t.icon,size:16})):null,Cn=t=>[...t.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===t),Sn=(t,a)=>{let o=t.currentTarget;if(t.key==="ArrowLeft"&&a){t.preventDefault(),t.stopPropagation(),a();return}if(t.key!=="ArrowDown"&&t.key!=="ArrowUp")return;t.preventDefault(),t.stopPropagation();let r=Cn(o);if(!r.length)return;let n=r.indexOf(document.activeElement);(t.key==="ArrowDown"?r[(n+1)%r.length]:r[(n-1+r.length)%r.length]).focus()},Ru=({item:t,onPick:a,column:o})=>{let[r,n]=k(!1),[s,i]=k({left:!1,up:!1}),c=j(null),l=j(null),d=j(null),p=f=>{if(clearTimeout(d.current),!r&&c.current){let x=c.current.getBoundingClientRect(),y=t.items.filter(Boolean).length;i({left:x.right+360>window.innerWidth,up:x.top+y*34+16>window.innerHeight})}n(f?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>n(!1),180)};B(()=>()=>clearTimeout(d.current),[]),B(()=>{if(r!=="focus"||!l.current)return;let f=Cn(l.current)[0];f&&f.focus()},[r]);let u=()=>{n(!1),c.current?.querySelector("button")?.focus()};return e("div",{ref:c,className:"relative",onMouseEnter:()=>p(!1),onMouseLeave:m},e("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!r,disabled:t.disabled,title:t.title,className:pl(t,r),onClick:()=>r?n(!1):p(!0),onKeyDown:f=>{f.key==="ArrowRight"&&(f.preventDefault(),f.stopPropagation(),p(!0))}},e(ml,{item:t,column:o}),e("span",{className:"truncate flex-1"},t.label),e(L,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),r&&!t.disabled&&e("div",{ref:l,role:"menu","aria-label":t.label,className:`absolute z-10 ${Du} ${_n} ${s.left?"right-full mr-1":"left-full ml-1"} ${s.up?"bottom-0":"-top-1"}`,onKeyDown:f=>Sn(f,u)},e($n,{items:t.items,onPick:a})))},$n=({items:t,onPick:a,column:o=Pu(t)})=>e(w,null,t.filter(Boolean).map((r,n)=>{if(r==="separator")return e("div",{key:`sep${n}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(r.items)return e(Ru,{key:r.label,item:r,onPick:a,column:o});let s=r.checked!==void 0;return e("button",{key:r.label,type:"button",role:s?"menuitemcheckbox":"menuitem","aria-checked":s?!!r.checked:void 0,disabled:r.disabled,title:r.title,className:pl(r),onClick:()=>{r.stay||a(),r.onClick&&r.onClick()}},e(ml,{item:r,column:o}),e("span",{className:"truncate"},r.label))})),gl=(t,a,o,r)=>{B(()=>{if(!t)return;let n=c=>{a.current&&c.target instanceof Node&&a.current.contains(c.target)||o()},s=c=>{a.current&&!a.current.contains(c.target)&&o()},i=c=>{c.key==="Escape"&&(c.preventDefault(),o())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),r&&(document.addEventListener("scroll",n,!0),window.addEventListener("resize",n),window.addEventListener("blur",n)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),r&&(document.removeEventListener("scroll",n,!0),window.removeEventListener("resize",n),window.removeEventListener("blur",n))}},[t])},Mn=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{Mn=!0},!0),document.addEventListener("pointerdown",()=>{Mn=!1},!0));var fl=t=>{(Mn&&Cn(t)[0]||t).focus({preventScroll:!0})},bl=(t,a)=>{let o=j(null);Re(()=>{if(t)return o.current=document.activeElement,()=>{let r=document.activeElement,n=o.current;(!r||r===document.body||a.current&&a.current.contains(r))&&n&&n.isConnected&&n.focus&&n.focus({preventScroll:!0})}},[t])},Iu=({menu:t,onClose:a,label:o="Actions"})=>{let r=j(null);return bl(!!t,r),Re(()=>{let n=r.current;if(!t||!n)return;let s=n.offsetWidth,i=n.offsetHeight,c=t.x+s+8>window.innerWidth?Math.max(8,t.x-s):t.x,l=t.y-i,d=t.y+i+8<=window.innerHeight?t.y:l>=Ou?l:Math.max(8,window.innerHeight-i-8);n.style.left=`${c}px`,n.style.top=`${d}px`,fl(n)},[t]),gl(!!t,r,a,!0),t?e("div",{ref:r,role:"menu",tabIndex:-1,"aria-label":t.title||o,className:`fixed z-50 focus:outline-hidden ${ul} ${_n}`,style:{left:`${t.x}px`,top:`${t.y}px`},onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},onKeyDown:n=>Sn(n)},t.title&&e("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},t.title),e($n,{items:t.items,onPick:a})):null};var Go=({items:t,label:a="More actions",icon:o="more",text:r,align:n="right",className:s=""})=>{let[i,c]=k(!1),l=j(null),d=j(null);bl(i,d),gl(i,l,()=>c(!1),!0),Re(()=>{let m=d.current;if(!i||!m||!l.current)return;let u=l.current.getBoundingClientRect(),f=m.offsetWidth,x=m.offsetHeight,y=Math.max(8,Math.min(n==="left"?u.left:u.right-f,document.documentElement.clientWidth-f-8)),g=window.innerHeight-u.bottom,M=x+12>g&&u.top>g?Math.max(8,u.top-4-x):u.bottom+4;m.style.left=`${y}px`,m.style.top=`${M}px`,m.style.visibility="visible",fl(m)},[i]);let p=(t||[]).filter(Boolean);return p.length?e("div",{className:`relative shrink-0 ${s}`,ref:l},e("button",{type:"button",onClick:()=>c(!i),"aria-haspopup":"menu","aria-expanded":i,title:a,"aria-label":r?`${a}: ${r}`:a,className:`inline-flex items-center justify-center ${r?"gap-1.5 h-8 pl-2.5 pr-2 text-sm whitespace-nowrap":"w-8 h-8"} rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},r?e(w,null,r,e(L,{icon:"chevronDown",size:14,className:"opacity-60"})):e(L,{icon:o,size:16})),i&&e("div",{ref:d,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${ul} ${_n} ${p.some(m=>m.items)?"":"max-h-[calc(100dvh-1rem)] overflow-y-auto scrollbar-thin"}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:m=>Sn(m)},e($n,{items:p,onPick:()=>c(!1)}))):null},An=(t=!0)=>{B(()=>{if(!t)return;let a=o=>{let r=o.target;r&&r.closest&&r.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||o.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[t])},Qt=Iu;var Fu={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",chooseWallpaper:"Wallpaper\u2026",yourPicture:"Your picture",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name",actions:"Actions"},hl=t=>{let a=t.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],va)?null:a.getData(va)||"pending"},xl={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Bu={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},zu=.75,ju=.25,Uu=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Hu=(t,a,o,r,n)=>{let s={};if(a)return t.forEach((p,m)=>{s[p]={c:Math.floor(m/n),r:m%n}}),s;let i=new Set,c=(p,m)=>`${p},${m}`,l=[];t.forEach(p=>{let m=o[p];m&&m.c<r&&m.r<n&&!i.has(c(m.c,m.r))?(s[p]={c:m.c,r:m.r},i.add(c(m.c,m.r))):l.push(p)});let d=0;return l.forEach(p=>{for(;i.has(c(Math.floor(d/n),d%n));)d+=1;s[p]={c:Math.floor(d/n),r:d%n},i.add(c(s[p].c,s[p].r))}),s},yl=t=>{let a=(t||[]).filter(Boolean);return a.length?["separator",...a]:[]},wl=1120,vl=740,ka=30,Wu=t=>{let[a,o]=k({w:1280,h:720,measured:!1});return B(()=>{let r=t.current;if(!r)return;let n=()=>{r.clientWidth>0&&r.clientHeight>0&&o({w:r.clientWidth,h:r.clientHeight,measured:!0})};if(n(),typeof ResizeObserver>"u")return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n);let s=new ResizeObserver(n);return s.observe(r),()=>s.disconnect()},[]),a},qu=({apps:t=[],renderApp:a,title:o,logo:r,tray:n,wallpaper:s,storageKey:i="oneui_desktop",store:c,defaultIcons:l,initialApp:d,onFocusChange:p,onHelp:m,titleExtra:u,clock:f=!0,onClockSettings:x,openRef:y,footer:g,text:M,glyph:v=vn,appItems:A,desktopItems:C,onWallpaper:E,notices:G,onFront:Y,onWindowFocus:ae,brand:N,showDesktopButton:K=!0})=>{let T={...Fu,...M};T.helpFor||(T.helpFor=b=>`${T.help}: ${b}`),T.newNameFor||(T.newNameFor=b=>`${T.newName}: ${b}`),T.closeHint||(T.closeHint=b=>`${b} - ${T.middleClick}`);let D=c||{read:()=>al(i,l||ne.map(b=>b.id)),write:b=>ol(i,b)},te=t.filter(b=>b&&b.id),ne=te.filter(b=>!b.href),H=j(null),R=Wu(H),[z,Z]=k(()=>D.read()),[ge,W]=k(null),[V,ve]=k(!1),[_e,Ce]=k(null),[Ee,ye]=k(null),[ce,qe]=k({}),[ot,bo]=k(null),Ot=j(null),rt=b=>ne.find(S=>S.id===b),Ct=z.wins.filter(b=>rt(b.id)),ho=z.stack.filter(b=>Ct.some(S=>S.id===b)),Ze=ho.filter(b=>{let S=Ct.find($=>$.id===b);return S&&!S.min}),Ge=Ze.length?Ze[Ze.length-1]:null;B(()=>{let b=setTimeout(()=>D.write(z),300);return()=>clearTimeout(b)},[z,i]),B(()=>c&&c.subscribe?c.subscribe(b=>Z(S=>({...S,...b}))):void 0,[c]),B(()=>{Y&&Y(Ge),p&&Ge&&p(Ge)},[Ge]);let _=b=>S=>{let $=(typeof b=="function"?b():b)||[];$.filter(Boolean).length&&(S.preventDefault(),S.stopPropagation(),bo({x:S.clientX,y:S.clientY,items:$}))},P=(b,S)=>Z($=>({...$,wins:$.wins.map(re=>re.id===b?{...re,...S}:re)})),I=(b,S)=>({...b,stack:b.stack.filter($=>$!==S).concat(S)}),oe=$t(b=>{Z(S=>{let $=S.wins.find(X=>X.id===b);if(!$||(ae&&ae(10+2*S.stack.filter(X=>X!==b&&S.wins.some(he=>he.id===X)).length),S.stack[S.stack.length-1]===b&&!$.min))return S;let re=I(S,b);return $.min?{...re,wins:re.wins.map(X=>X.id===b?{...X,min:!1}:X)}:re})},[]),de=$t(b=>{let S=te.find($=>$.id===b&&$.href);if(S){window.open(S.href,"_blank","noopener");return}Ot.current=null,Z($=>{if($.wins.some(Ve=>Ve.id===b)){let Ve=I($,b);return{...Ve,wins:Ve.wins.map(Ir=>Ir.id===b?{...Ir,min:!1}:Ir)}}let re=$.wins.length%8,X=H.current?{w:H.current.clientWidth,h:H.current.clientHeight}:R,he=Math.min(wl,X.w-48),Pe=Math.min(vl,X.h-32),Oe=oo($.geo[b]||{w:he,h:Pe,x:Math.max(0,Math.min(140+re*ka,X.w-he-8)),y:Math.max(0,Math.min(12+re*ka,X.h-Pe-8))},X);return{...$,wins:$.wins.concat({id:b,...Oe,min:!1}),stack:$.stack.filter(Ve=>Ve!==b).concat(b)}})},[R,t]);B(()=>{y&&(y.current=de)},[de]),B(()=>{d&&rt(d)&&!z.wins.length&&de(d)},[]);let me=b=>Z(S=>{let $=S.wins.find(re=>re.id===b);return{...S,wins:S.wins.filter(re=>re.id!==b),stack:S.stack.filter(re=>re!==b),geo:$?{...S.geo,[b]:{x:$.x,y:$.y,w:$.w,h:$.h}}:S.geo}}),Se=b=>P(b,{min:!0}),Le=(b,S)=>Z($=>{let re=I($,b);return{...re,wins:re.wins.map(X=>X.id===b?{...X,min:!1,snap:S}:X)}}),Da=b=>{let S=z.wins.find($=>$.id===b);Le(b,S&&S.snap==="max"?void 0:"max")},St=b=>{let S=Ct.find($=>$.id===b);S&&(!S.min&&b===Ge?Se(b):oe(b))},pa=()=>{if(Ze.length)Ot.current=Ze.slice(),Z(b=>({...b,wins:b.wins.map(S=>({...S,min:!0}))}));else if(Ot.current){let b=Ot.current;Ot.current=null,Z(S=>({...S,wins:S.wins.map($=>b.indexOf($.id)!==-1?{...$,min:!1}:$),stack:S.stack.filter($=>b.indexOf($)===-1).concat(b)}))}},Xs=()=>Z(b=>{let S=b.stack.filter(X=>b.wins.some(he=>he.id===X&&!he.min)),$=Math.min(wl,R.w-48-S.length*ka),re=Math.min(vl,R.h-16-S.length*ka);return{...b,wins:b.wins.map(X=>{let he=S.indexOf(X.id);return he===-1?X:{...X,snap:void 0,...oo({x:24+he*ka,y:8+he*ka,w:$,h:re},R)}})}}),Zs=()=>Z(b=>{let S=b.stack.filter(Oe=>b.wins.some(Ve=>Ve.id===Oe&&!Ve.min)),$=S.length;if(!$)return b;let re=Math.max(1,Math.min($,Math.round(Math.sqrt($*(R.w/R.h)/1.4))||1)),X=Math.ceil($/re),he=Math.floor(R.w/re),Pe=Math.floor(R.h/X);return{...b,wins:b.wins.map(Oe=>{let Ve=S.indexOf(Oe.id);return Ve===-1?Oe:{...Oe,snap:void 0,x:Ve%re*he,y:Math.floor(Ve/re)*Pe,w:Math.max(to,he),h:Math.max(ao,Pe)}})}}),fd=()=>Z(b=>({...b,wins:[],stack:[],geo:b.wins.reduce((S,$)=>({...S,[$.id]:{x:$.x,y:$.y,w:$.w,h:$.h}}),b.geo)})),Or=b=>Z(S=>({...S,shortcuts:S.shortcuts.indexOf(b)===-1?S.shortcuts.concat(b):S.shortcuts.filter($=>$!==b)})),bd=b=>Z(S=>({...S,pinned:S.pinned.indexOf(b)===-1?S.pinned.concat(b):S.pinned.filter($=>$!==b)})),Dr=(b,S)=>Z($=>{let re=rt(b),X={...$.names},he=(S||"").trim().slice(0,40);return!he||re&&he===re.label?delete X[b]:X[b]=he,{...$,names:X}}),Qs=b=>z.names[b.id]||b.label,hd=()=>Z(b=>({...b,iconPos:{},shortcuts:b.shortcuts.slice().sort((S,$)=>{let re=(b.names[S]||rt(S)&&rt(S).label||S).toLowerCase(),X=(b.names[$]||rt($)&&rt($).label||$).toLowerCase();return re<X?-1:re>X?1:0})}));B(()=>{let b=()=>setTimeout(()=>{let S=document.activeElement;if(S&&S.tagName==="IFRAME"){let $=S.closest("[data-win]");$&&oe($.getAttribute("data-win"))}},0);return window.addEventListener("blur",b),()=>window.removeEventListener("blur",b)},[oe]),B(()=>{let b=S=>{if(!S.altKey||!S.shiftKey||S.ctrlKey||S.metaKey)return;let $=S.key.toLowerCase();$==="w"&&Ge&&(S.preventDefault(),me(Ge)),$==="m"&&Ge&&(S.preventDefault(),Se(Ge)),$==="d"&&(S.preventDefault(),pa())};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)}),B(()=>{R.measured&&Z(b=>{let S=!1,$=b.wins.map(re=>{let X=oo(re,R);return X.x!==re.x||X.y!==re.y||X.w!==re.w||X.h!==re.h?(S=!0,{...re,...X}):re});return S?{...b,wins:$}:b})},[R.w,R.h,R.measured]);let ei=b=>qe(S=>({...S,[b]:(S[b]||0)+1})),ti=()=>({label:T.pinnedNames,checked:z.pinnedNames,onClick:()=>Z(b=>({...b,pinnedNames:!b.pinnedNames}))}),xo=(b,S)=>()=>{if(te.find(Pe=>Pe.id===b&&Pe.href))return[{label:T.open,icon:"external",onClick:()=>de(b)},S==="desktop"&&{label:T.removeDesktop,icon:"trash",onClick:()=>Or(b)}];let re=rt(b);if(!re)return[];let X=Ct.find(Pe=>Pe.id===b);return[!(X&&!X.min&&b===Ge)&&{label:X?X.min?T.restore:T.bringFront:T.open,icon:X&&X.min?"restoreWindow":"expand",onClick:()=>de(b)},!X&&{label:T.openMax,icon:"maximize",onClick:()=>{de(b),Le(b,"max")}},X&&!X.min&&{label:T.minimize,icon:"minimize",onClick:()=>Se(b)},X&&{label:X.snap==="max"?T.restoreSize:T.maximize,icon:X.snap==="max"?"restoreWindow":"maximize",onClick:()=>Da(b)},X&&{label:T.leftHalf,icon:"snapLeft",onClick:()=>Le(b,"left")},X&&{label:T.rightHalf,icon:"snapRight",onClick:()=>Le(b,"right")},"separator",z.shortcuts.indexOf(b)===-1?{label:T.addDesktop,icon:"plus",onClick:()=>Z(Pe=>({...Pe,shortcuts:Pe.shortcuts.concat(b),hideIcons:!1}))}:{label:T.removeDesktop,icon:"trash",onClick:()=>Or(b)},{label:z.pinned.indexOf(b)===-1?T.pin:T.unpin,icon:"pin",onClick:()=>bd(b)},S==="desktop"&&{label:T.rename,icon:"rename",onClick:()=>Ce(b)},S==="desktop"&&z.names[b]&&{label:T.ownName,icon:"refresh",onClick:()=>Dr(b,"")},m&&{label:T.helpFor(re.label),icon:"help",onClick:()=>m(b)},X&&{label:T.reload,icon:"refresh",onClick:()=>ei(b)},...yl(A&&A(re,{open:()=>de(b),close:()=>me(b),reload:()=>ei(b)})),S==="taskbar"&&"separator",S==="taskbar"&&ti(),X&&"separator",X&&{label:T.close,icon:"close",danger:!0,onClick:()=>me(b)}]},xd=()=>[ti(),"separator",{label:T.showDesktop,icon:"showDesktop",onClick:pa},{label:T.cascade,icon:"layers",onClick:Xs,disabled:!Ze.length},{label:T.tile,icon:"apps",onClick:Zs,disabled:!Ze.length}],ai=z.shortcuts.map(b=>te.find(S=>S.id===b)).filter(Boolean),yo=Uu(),wo=xl[z.iconSize].w*yo,vo=xl[z.iconSize].h*yo,ma=zu*yo,Dt=ju*yo,oi=Math.max(1,Math.floor((R.w-2*ma+Dt)/(wo+Dt))),Pr=Math.max(1,Math.floor((R.h-2*ma+Dt)/(vo+Dt))),Wt=Hu(ai.map(b=>b.id),z.autoArrange,z.iconPos,oi,Pr),ri=b=>({left:`${ma+b.c*(wo+Dt)}px`,top:`${ma+b.r*(vo+Dt)}px`,width:`${wo}px`,height:`${vo}px`}),ni=b=>{let S=H.current.getBoundingClientRect(),$=Math.max(0,Math.floor((b.clientX-S.left-ma)/(wo+Dt))),re=Math.max(0,Math.min(Pr-1,Math.floor((b.clientY-S.top-ma)/(vo+Dt))));return{c:z.autoArrange?$:Math.min(oi-1,$),r:re}},yd=(b,S)=>Z($=>{let re=$.shortcuts.indexOf(b)===-1?$.shortcuts.concat(b):$.shortcuts.slice();if($.autoArrange){let Oe=re.filter(Ve=>Ve!==b);return Oe.splice(Math.min(S.c*Pr+S.r,Oe.length),0,b),{...$,shortcuts:Oe,hideIcons:!1}}let X={};Object.keys(Wt).forEach(Oe=>{X[Oe]={...Wt[Oe]}});let he=X[b],Pe=Object.keys(X).find(Oe=>Oe!==b&&X[Oe].c===S.c&&X[Oe].r===S.r);return Pe&&(he?X[Pe]=he:delete X[Pe]),X[b]={c:S.c,r:S.r},{...$,shortcuts:re,iconPos:X,hideIcons:!1}}),wd=()=>Z(b=>{if(b.autoArrange){let $={};return Object.keys(Wt).forEach(re=>{$[re]={...Wt[re]}}),{...b,autoArrange:!1,iconPos:$}}let S=b.shortcuts.slice().sort(($,re)=>{let X=Wt[$],he=Wt[re];return!X||!he?(X?-1:0)+(he?1:0):X.c-he.c||X.r-he.r});return{...b,autoArrange:!0,shortcuts:S}}),bt=s&&s.set?s:null,Rr=bt?bt.current:s&&(s.style||s.className)?s:Do("wash"),vd=()=>[{label:T.view,icon:"apps",items:[{label:T.large,checked:z.iconSize==="lg",onClick:()=>Z(b=>({...b,iconSize:"lg"}))},{label:T.medium,checked:z.iconSize==="md",onClick:()=>Z(b=>({...b,iconSize:"md"}))},{label:T.small,checked:z.iconSize==="sm",onClick:()=>Z(b=>({...b,iconSize:"sm"}))},"separator",{label:z.hideIcons?T.showIcons:T.hideIcons,icon:z.hideIcons?"expand":"ban",onClick:()=>Z(b=>({...b,hideIcons:!b.hideIcons}))}]},{label:T.arrange,icon:"list",items:[{label:T.autoArrange,checked:z.autoArrange,onClick:wd},{label:T.sortName,icon:"list",onClick:hd,disabled:z.shortcuts.length<2},"separator",{label:T.cascade,icon:"layers",onClick:Xs,disabled:!Ze.length},{label:T.tile,icon:"apps",onClick:Zs,disabled:!Ze.length}]},E&&{label:T.chooseWallpaper,icon:"image",onClick:E},!E&&bt&&{label:T.wallpaper,icon:"image",items:[...Oo().map(b=>({label:b.label,checked:bt.id===b.id,onClick:()=>bt.set(b.id)})),bt.custom&&{label:bt.customLabel||T.yourPicture,checked:bt.id==="custom",onClick:()=>bt.set("custom")},"separator",{label:T.ownPicture,icon:"upload",onClick:bt.choose}]},"separator",{label:T.showDesktop,icon:"showDesktop",onClick:pa},{label:T.closeAll,icon:"close",onClick:fd,disabled:!Ct.length},...yl(C&&C())];return e("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${Rr.className||""} ${V?"oui-busy":""}`,style:Rr.style},e(dl,{apps:te,wins:Ct,focusedId:Ge,title:o,logo:r,text:T,clock:f,onClockSettings:x,onOpen:de,onPill:St,onPillMenu:b=>_(xo(b,"taskbar")),appMenu:xo,onContextMenu:_,pinned:z.pinned,pinnedNames:z.pinnedNames,onBarMenu:_(xd),onClosePill:me,onShowDesktop:K?pa:null,glyph:v,brand:N,tray:n,footer:g}),e("div",{ref:H,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},e("div",{className:"absolute inset-0",onContextMenu:_(vd),onDragOver:b=>{if(!hl(b))return;b.preventDefault(),b.dataTransfer.dropEffect="move";let S=ni(b);ye($=>$&&$.c===S.c&&$.r===S.r?$:S)},onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ye(null)},onDrop:b=>{let S=hl(b);ye(null),S&&(b.preventDefault(),yd(S,ni(b)))}},g&&e("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},g),Ee&&!z.hideIcons&&e("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:ri(Ee)}),!z.hideIcons&&ai.map(b=>{let S=Bu[z.iconSize];return e("div",{key:b.id,className:"absolute",style:ri(Wt[b.id])},e("button",{type:"button",draggable:_e!==b.id,onDragStart:$=>{$.dataTransfer.effectAllowed="move",$.dataTransfer.setData(va,b.id),$.dataTransfer.setData("text/plain",b.label)},onDragEnd:()=>ye(null),onClick:()=>{_e!==b.id&&de(b.id)},onKeyDown:$=>{_e!==b.id&&($.key==="Delete"&&($.preventDefault(),Or(b.id)),$.key==="F2"&&($.preventDefault(),Ce(b.id)))},onContextMenu:_(xo(b.id,"desktop")),title:b.subtitle||b.label,className:`group w-full h-full flex flex-col items-center justify-center ${S.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},e("span",{className:`${S.tile} shrink-0 rounded-2xl ${kn(b)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:Nn(b)},v(b,S.glyph)),_e===b.id?e("input",{ref:$=>{$&&document.activeElement!==$&&($.focus(),$.select())},defaultValue:Qs(b),maxLength:40,"aria-label":T.newNameFor(b.label),onClick:$=>$.stopPropagation(),onKeyDown:$=>{$.stopPropagation(),$.key==="Enter"&&(Dr(b.id,$.currentTarget.value),Ce(null)),$.key==="Escape"&&Ce(null)},onBlur:$=>{Dr(b.id,$.currentTarget.value),Ce(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):e("span",{className:`${S.text} font-medium leading-tight line-clamp-2 ${Rr.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},Qs(b))))})),Ct.map(b=>{let S=rt(b.id);return e(el,{key:b.id,win:b,app:S,text:T,z:10+2*ho.indexOf(b.id),focused:b.id===Ge,area:R,areaRef:H,onFocus:()=>oe(b.id),onChange:$=>P(b.id,$),onClose:()=>me(b.id),onMinimize:()=>Se(b.id),onToggleMax:()=>Da(b.id),onSnapPreview:W,onBusy:ve,onHelp:m?()=>m(b.id):null,titleExtra:u?$=>u(b.id,$):null,onTitleMenu:_(xo(b.id,"title")),glyph:v},e(w,{key:ce[b.id]||0},a(b.id,de)))}),ge&&(()=>{let b=xn({snap:ge},R);return e("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${b.x+6}px`,top:`${b.y+6}px`,width:`${b.w-12}px`,height:`${b.h-12}px`}})})(),G&&e("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},G)),e(Qt,{menu:ot,onClose:()=>bo(null),label:T.actions}))},kl=qu;var Gu={pages:"Pages",openMenu:"Open the menu",closeMenu:"Close the menu",sidebarNames:"Sidebar with names",sidebarIcons:"Sidebar with icons only"},Ml="(min-width: 768px)",Vu=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Ml).matches,Ku=()=>{let[t,a]=k(Vu);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia(Ml),r=()=>a(o.matches);return r(),o.addEventListener?o.addEventListener("change",r):o.addListener(r),()=>o.removeEventListener?o.removeEventListener("change",r):o.removeListener(r)},[]),t},Nl=({logo:t,title:a,subtitle:o,actions:r,theme:n,account:s,menuButton:i})=>e("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},e("div",{className:"flex items-center justify-between gap-4"},e("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof t=="string"?e("img",{src:t,alt:"",className:"h-10 w-10 shrink-0"}):t,e("div",{className:"min-w-0"},e("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),o&&e("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},o))),e("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},r,s?e(dn,{account:s,theme:n}):n&&e(ha,{...n})))),Yu=({nav:t,active:a,onSelect:o,onClose:r,panelRef:n,text:s,tones:i})=>{let c=t.filter(p=>!p.section),l=[...new Set(t.filter(p=>p.section).map(p=>p.section))],d=p=>{let m=!p.href&&p.id===a,u=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,f=e(w,null,e(L,{icon:p.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),e("span",{className:"flex-1 min-w-0 truncate text-[15px]"},p.label),e(on,{item:p}),p.href&&e("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return p.href?e("a",{key:p.id,href:p.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:r,className:u},f):e("button",{key:p.id,type:"button",role:"menuitem",onClick:()=>{r(),o(p.id)},"aria-current":m?"page":void 0,className:u},f)};return e("div",{ref:n,role:"menu","aria-label":s.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},e("div",{className:pt(qa(i,l,""))},c.map(d)),l.map(p=>e("div",{key:p,className:`pt-1.5 ${pt(qa(i,l,p))}`},e("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},p),t.filter(m=>m.section===p).map(d))))},Ju=({nav:t,open:a,onClick:o,buttonRef:r,text:n})=>{let s=t.flatMap(fa).filter(d=>d.tone!=="quiet"),i=s.filter(d=>d.tone==="danger"),c=(i.length?i:s).reduce((d,p)=>d+(Number(p.n)||0),0),l=s.map(d=>d.title).filter(Boolean).join(" \xB7 ");return e("button",{ref:r,type:"button",onClick:o,"aria-label":a?n.closeMenu:n.openMenu,"aria-expanded":a,title:l||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},e(L,{icon:a?"close":"menu",size:24}),!a&&c>0&&e("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${i.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},c>99?"99+":c))},Xu=({logo:t,title:a,subtitle:o,actions:r,theme:n,account:s,nav:i=[],active:c,onSelect:l,navMark:d="bar",navTones:p,credits:m=!0,overlays:u=!0,mediaText:f,wallpaper:x,layout:y,renderPage:g,desktop:M,text:v,children:A})=>{let C={...Gu,...v},E=Ku(),[G,Y]=k(!0),[ae,N]=k(!1),K=j(null),T=j(null);Xt(ae,N,[K,T]),B(()=>{E&&N(!1)},[E]);let D=n&&{...n,wallpaper:x,layout:y&&g?y:void 0},te={logo:t,title:a,subtitle:o,actions:r,theme:D,account:s},ne=!!(y&&g&&y.current==="desktop"&&y.available),H=e(w,null,u&&e(w,null,e(Ja,null),e(Gi,{text:f}),e(Ki,{text:f,className:!ne&&i.length>0?G?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),x&&x.input);if(ne)return e("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},e(kl,{apps:i,renderApp:g,title:a,logo:t,wallpaper:x,initialApp:c,onFocusChange:l,footer:m?e(Zt,{compact:!0}):null,tray:e(w,null,r,s?e(dn,{account:s,theme:D}):D&&e(ha,{...D})),...M}),H);let R=x?x.current:null,z=R?`${R.className||""} ${R.id!=="wash"?"has-wallpaper":""}`:"app-wash",Z=R&&R.style;return E?e("div",{className:`flex h-dvh flex-col ${z} text-gray-900 dark:text-gray-100`,style:Z},e(Nl,{...te,menuButton:i.length>0&&e("button",{type:"button",onClick:()=>Y(!G),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":G?C.sidebarIcons:C.sidebarNames,title:G?C.sidebarIcons:C.sidebarNames,"aria-expanded":G},e(L,{icon:G?"sidebarIcons":"sidebarText",size:20}))}),e("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&e(Pi,{items:i,active:c,onSelect:l,mark:d,tones:p,open:G,footer:m?e(Zt,{compact:!0}):null}),e("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},A)),H):e("div",{className:`min-h-dvh ${z} text-gray-900 dark:text-gray-100`,style:Z&&{...Z,backgroundAttachment:"fixed"}},e(Nl,{...te}),e("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},A,m&&e("div",{className:"pt-6 text-center text-xs text-gray-500"},e(Zt,{compact:!0}))),i.length>0&&e(w,null,ae&&e(Yu,{nav:i,active:c,onSelect:l,onClose:()=>N(!1),panelRef:K,text:C,tones:p}),e(Ju,{nav:i,open:ae,onClick:()=>N(!ae),buttonRef:T,text:C})),H)},Tn=Xu;var Zu={restarting:t=>`${t} is restarting\u2026`,back:t=>`${t} is back`,late:t=>`${t} has not answered yet`,notRestarted:t=>`${t} has not restarted`,shuttingDown:t=>`${t} is shutting down\u2026`,off:t=>`${t} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Qu=async()=>{let t=new AbortController,a=setTimeout(()=>t.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:t.signal})).ok}catch{return!1}finally{clearTimeout(a)}},ep=({kind:t="restart",name:a="The server",check:o=Qu,onBack:r=()=>window.location.reload(),text:n})=>{let s={...Zu,...n},i=v=>typeof s[v]=="function"?s[v](a):s[v],[c,l]=k(!1),[d,p]=k(!1),[m,u]=k(!1);B(()=>{let v=Date.now(),A=!1,C=!1,E=null,G=async()=>{if(A)return;let Y=await o();if(A)return;if(!Y&&!C&&(C=!0,l(!0)),Y&&C&&t!=="shutdown"){p(!0),E=setTimeout(r,2500);return}if(!Y&&t==="shutdown")return;let ae=Date.now()-v;(!C&&ae>2*60*1e3||ae>10*60*1e3)&&u(!0),E=setTimeout(G,3e3)};return E=setTimeout(G,2e3),()=>{A=!0,clearTimeout(E)}},[t]);let f=t==="shutdown",x=f&&c,y=d||x?"done":m?"late":"waiting",g=i(f?x?"off":"shuttingDown":d?"back":m?c?"late":"notRestarted":"restarting"),M=i(f?x?"offHint":"shutdownHint":d?"reloading":m?c?"slow":"stillAnswering":c?"waitingBack":"waiting");return e("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":g},e("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},e("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${y==="done"?f?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":y==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},y==="done"?e(L,{icon:f?"power":"check",size:30}):y==="late"?e(L,{icon:"warning",size:30}):e("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),e("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},g),e("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},M),(y==="late"||y==="done"&&!f)&&e("div",{className:"mt-6 flex justify-center"},e(F,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},En=ep;var tp=({tab:t,icon:a=t?.icon,title:o=t?.label,subtitle:r=t?.subtitle,warning:n=t?.warning,onHelp:s,helpLabel:i="Help",tabs:c,children:l})=>{let d=It(zo),p=e("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},e("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&e("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},e(L,{icon:a,size:22})),e("div",{className:"min-w-0"},!d&&e("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},o),r&&e("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},r),n&&e("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},e(L,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),e("span",null,n)))),(l||s)&&e("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},l,s&&e("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return c?e("div",null,p,e("div",{className:"mt-4"},c)):p},yt=tp;var ap=({items:t,value:a,onChange:o,tone:r,ground:n="panel",label:s})=>e("div",{className:`oui-page-bar ${n==="panel"?"panel rounded-2xl":"is-inset"}`},e("div",{role:"tablist","aria-label":s,onKeyDown:Zi,className:`oui-col-bar oui-col-group ${pt(r)}`},t.map(i=>{let c=i.id===a;return e("button",{key:i.id,type:"button",role:"tab","data-oui-row":!0,"aria-selected":c,title:i.title,disabled:i.disabled,onClick:()=>o(i.id),className:`oui-col-row ${c?"is-selected":""} ${i.hue?`oui-hue-${i.hue}`:""}`},(i.icon||i.glyph)&&e(Xi,{icon:i.icon},i.glyph),e("span",{className:"oui-col-text"},e("span",{className:"oui-col-label"},i.label)),i.count!=null&&e("span",{className:"oui-col-status"},i.count))}))),op=({bar:t=!1,items:a,value:o,onChange:r,...n})=>t?e(ap,{items:a,value:o,onChange:r,...n}):e("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},a.map(s=>{let i=s.id===o;return e("button",{key:s.id,type:"button",role:"tab","aria-selected":i,onClick:()=>r(s.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${i?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&e(L,{icon:s.icon,size:16,className:"shrink-0"}),e("span",null,s.label),s.count!=null&&e("span",{className:"text-xs text-gray-400 tabular-nums"},s.count),i&&e("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),Vo=op;var _l={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},rp=({status:t="default",label:a,title:o,children:r,className:n=""})=>e("span",{title:o,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${_l[t]||_l.default} ${n}`},a??r);var Ie=rp;var np="dark:bg-blue-500/20! dark:text-blue-300!",sp="py-0! text-[10px]!",Cl={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},ip={success:"text-green-700 dark:text-green-400",warning:"text-amber-700 dark:text-amber-400",error:"text-red-600 dark:text-red-400"},lp=({items:t,className:a="",joined:o=!1,small:r=!1,tile:n=!1,plain:s=!1})=>{let i=(t||[]).filter(Boolean);if(!i.length)return null;if(s)return e("p",{className:`text-sm tabular-nums text-gray-600 dark:text-gray-400 ${a}`},i.map((l,d)=>e(w,{key:`${d}-${l.label}`},d>0&&" \xB7 ",e("span",{title:l.title,className:ip[l.status]},l.label))));let c=l=>e(w,null,l.icon&&e(L,{icon:l.icon,size:r?10:11,className:l.flip?"rotate-180":""}),l.label);return o&&(i.length>1||n)?e("span",{className:`${n?"oui-pill flex-wrap rounded-lg":"rounded-full"} inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${r?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},i.map((l,d)=>e("span",{key:`${d}-${l.label}`,title:l.title||(!n&&typeof l.label=="string"?l.label:void 0),className:`inline-flex items-center gap-1 ${n?"px-1.5 grow":"px-2"} ${n||typeof l.label=="string"&&l.label.length>16?"min-w-0":"shrink-0"} ${r?"":"py-0.5"} ${l.mono?"font-mono":""} ${l.tone||Cl[l.status]||Cl.default}`},l.icon&&e(L,{icon:l.icon,size:r?10:11,className:`shrink-0 ${l.flip?"rotate-180":""}`}),e("span",{className:n?"min-w-0 whitespace-normal wrap-anywhere":"truncate"},l.label)))):e("span",{className:`inline-flex flex-wrap items-center gap-1 ${r?"shrink-0":""} ${a}`},i.map((l,d)=>l.tone?e("span",{key:`${d}-${l.label}`,title:l.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${r?"text-[10px]":"py-0.5 text-xs"} ${l.mono?"font-mono":""} ${l.tone}`},c(l)):e(Ie,{key:`${d}-${l.label}`,status:l.status,title:l.title,className:`oui-chip px-2! tabular-nums ${l.status==="info"?np:""} ${r?sp:""} ${l.mono?"font-mono!":""}`},c(l))))},nt=lp;var cp=({title:t,subtitle:a,pills:o,children:r,className:n="",bodyClass:s,actions:i,icon:c,iconTone:l,iconSpin:d=!1,overflow:p="hidden",glass:m=!1,flush:u=!1,fill:f=!1,state:x,...y})=>{!o&&a&&a.type===nt&&(o=a,a=null);let g=`${s!==void 0?s:u?"":"p-4"} ${f?"flex-1 min-h-0":""}`;return e("div",{...y,"data-oui-state":x||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${p==="visible"?"overflow-visible":"overflow-hidden"} ${f?"h-full flex flex-col":""} ${n}`},(t||i||o)&&e("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},e("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},c&&e(Qe,{icon:c,tone:l,spin:d}),e("div",{className:"min-w-0"},t&&e("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},t),a&&e("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(o||i)&&e("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},o&&e("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},o),i&&e("div",{className:`flex flex-wrap items-center justify-end max-w-full ${o?"oui-head-actions gap-1.5":"gap-2"}`},i))),e("div",{className:g},r))},et="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",Me=({label:t,value:a,mono:o=!0,tone:r,extra:n,truncate:s=!1,className:i="",state:c})=>e("div",{className:`${et} px-3 py-2 ${s?"min-w-0":""} ${i}`,"data-oui-state":c||void 0},e("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${s?"truncate":""}`},t),e("div",{className:`text-sm ${o?"font-mono":"font-medium"} ${s?"truncate":"wrap-break-word"} ${r||"text-gray-900 dark:text-white"}`},s?e("span",{className:"font-semibold"},a):a,n&&e("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},n)));var be=cp;var dp=({items:t,value:a,onChange:o,className:r="",size:n="sm"})=>e("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${r}`},t.map(s=>{let i=s.id===a;return e("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>o(s.id),className:`whitespace-nowrap ${n==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.icon&&e(L,{icon:s.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),s.label,s.count!=null&&e("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),wt=dp;var Fe=16,Bt=12,zt=8,up=({W:t,H:a,t:o,h:r,x:n,flat:s})=>{let i=t+n;return[`M${Fe} 0H${t-Fe}A${Fe} ${Fe} 0 0 1 ${t} ${Fe}`,s?`V${o}`:`V${o-zt}A${zt} ${zt} 0 0 0 ${t+zt} ${o}`,`H${i-Bt}A${Bt} ${Bt} 0 0 1 ${i} ${o+Bt}V${o+r-Bt}A${Bt} ${Bt} 0 0 1 ${i-Bt} ${o+r}`,`H${t+zt}A${zt} ${zt} 0 0 0 ${t} ${o+r+zt}`,`V${a-Fe}A${Fe} ${Fe} 0 0 1 ${t-Fe} ${a}H${Fe}A${Fe} ${Fe} 0 0 1 0 ${a-Fe}V${Fe}A${Fe} ${Fe} 0 0 1 ${Fe} 0Z`].join("")},pp=(t,a,o)=>{let r=t.W+t.x,n=a?"":` transform="translate(${r} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${t.H}" viewBox="0 0 ${r} ${t.H}"><path${n} d="${up(t)}" ${o}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},mp=({tabs:t=[],value:a,onChange:o,side:r="right",size:n="sm",title:s,subtitle:i,icon:c,actions:l,header:d=!0,glass:p=!1,bodyClass:m,className:u="",label:f="Views",children:x})=>{let y=j(null),g=j(null),M=r!=="left",v=n==="lg",A=t.find(D=>D.id===a)||t[0],C=d&&(s!==void 0?!!(s||l):!!(A&&A.label)),[E,G]=k(null);Re(()=>{let D=g.current&&g.current.querySelector('[role="tabpanel"]'),te=C&&D?D.firstElementChild:null;if(!te){G(null);return}let ne=()=>G(te.offsetHeight);if(ne(),typeof ResizeObserver>"u")return;let H=new ResizeObserver(ne);return H.observe(te),()=>H.disconnect()},[C,a]);let[Y,ae]=k(null),N=A&&t[0]&&A.id===t[0].id;Re(()=>{let D=g.current&&g.current.querySelector('[role="tabpanel"]');if(!D||!y.current)return;let te=()=>{let H=y.current.querySelector('[aria-selected="true"]');if(!H||!y.current.offsetParent){ae(null);return}let R=D.getBoundingClientRect(),z=H.getBoundingClientRect();ae({W:Math.round(R.width),H:Math.round(R.height),t:Math.round(z.top-R.top),h:Math.round(z.height),x:(v?44:36)-2,flat:C&&N})};if(te(),typeof ResizeObserver>"u")return;let ne=new ResizeObserver(te);return ne.observe(D),ne.observe(y.current),()=>ne.disconnect()},[a,v,C,t.length]);let T=e("div",{ref:y,role:"tablist","aria-label":f,"aria-orientation":"vertical",onKeyDown:D=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(D.key)===-1)return;D.preventDefault();let te=t.filter(z=>!z.disabled),ne=te.findIndex(z=>z.id===a),H=ne;D.key==="ArrowDown"&&(H=(ne+1)%te.length),D.key==="ArrowUp"&&(H=(ne-1+te.length)%te.length),D.key==="Home"&&(H=0),D.key==="End"&&(H=te.length-1),o(te[H].id);let R=y.current&&y.current.querySelector(`[data-tab="${te[H].id}"]`);R&&R.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${v?"w-11":"w-9"} pb-6 ${C?"":"pt-6"} ${M?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:C?{paddingTop:`${E??60}px`}:void 0},t.map(D=>{let te=D.id===A?.id,ne=D.count!=null&&D.count!==0;return e("button",{key:D.id,type:"button",role:"tab","data-tab":D.id,"aria-selected":te,"aria-label":D.label,tabIndex:te?0:-1,disabled:D.disabled,onClick:()=>o(D.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${M?"rounded-r-xl":"rounded-l-xl"} ${v?`${M?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${te?`panel oui-sidetab-on ${v?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${v?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},te&&!(C&&D.id===t[0].id)&&e("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-tl":"oui-curve-tr"}`}),te&&e("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-bl":"oui-curve-br"}`}),e(L,{icon:D.icon||"layers",size:16,className:`shrink-0 ${v?M?"rotate-90":"-rotate-90":""}`}),v&&e("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${M?"":"rotate-180"}`},D.label),ne&&e("span",{className:`absolute -top-1 ${M?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${D.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},D.count>99?"99+":D.count),!te&&!v&&e("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${M?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},D.label,ne?` \xB7 ${D.count}`:""))}));return e("div",{className:u},t.length>1&&e("div",{className:"sm:hidden mb-2"},e(wt,{size:"xs",value:a,onChange:o,items:t.map(D=>({id:D.id,label:D.label,count:D.count,disabled:D.disabled}))})),e("div",{ref:g,className:`relative isolate flex items-stretch ${Y?"oui-has-shape":""}`},T,e(be,{role:"tabpanel","aria-label":A?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${M?"order-1":"order-2"} ${Y?`oui-tabbed ${M?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:Y?{"--oui-x":`${Y.x}px`,"--oui-shape":pp(Y,M,'fill="#000"')}:void 0,glass:p,bodyClass:m,title:d?s!==void 0?s:A?.label:void 0,subtitle:d?s!==void 0?i:A?.subtitle:void 0,icon:d?s!==void 0?c:A?.icon:void 0,actions:d?l:void 0},x)))},ro=mp;var gp=({tabs:t,value:a,onChange:o,children:r,className:n="",glass:s=!1})=>t.length===1?e(be,{title:t[0].title,subtitle:t[0].subtitle,icon:t[0].icon,iconTone:t[0].iconTone,className:n,glass:s},r):e("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${n}`},e("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${t.length}, minmax(0, 1fr))`}},t.map((i,c)=>{let l=i.id===a;return e("button",{key:i.id,type:"button",role:"tab","aria-selected":l,onClick:()=>o(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${c>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${l?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&e(Qe,{icon:i.icon,tone:i.iconTone,className:l?"":"opacity-70"}),e("span",{className:"min-w-0"},e("span",{className:`block text-sm font-semibold truncate ${l?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&e("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),l&&e("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),e("div",{className:"p-4",role:"tabpanel"},r)),Ln=gp;var Sl={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},Ko=({checked:t,disabled:a,onChange:o,size:r="md",className:n="",...s})=>{let i=Sl[r]||Sl.md;return e("span",{className:`relative inline-flex shrink-0 ${n}`},e("input",{...s,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!t,disabled:a,onChange:o}),e("span",{"aria-hidden":"true",className:`block ${i.track} rounded-full transition-colors duration-200 ${t?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${i.knob} rounded-full bg-white shadow transition-transform duration-200 ${t?i.on:""} ${a?"opacity-80":""}`}))},fp=({checked:t,onChange:a,disabled:o,label:r,size:n="md",className:s="",children:i})=>{let c=e(Ko,{size:n,checked:t,disabled:o,"aria-label":i?void 0:r,className:i?"":s,onChange:l=>{a&&a(l.currentTarget.checked)}});return i?e("label",{className:`inline-flex items-start gap-3 ${n==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${o?"cursor-default":"cursor-pointer"} ${s}`},c,e("span",{className:"min-w-0 pt-0.5 select-none"},i)):c},At=fp;var bp=(t,a,o)=>o>a?Math.min(1,Math.max(0,(Number(t)-a)/(o-a))):0;function no({value:t,min:a=0,max:o=100,step:r=1,onInput:n,onChange:s,format:i=String,showValue:c=!0,ends:l=!1,disabled:d,className:p="",...m}){let u=bp(t,a,o),f=i(Number(t));return e("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${p}`},e("div",{className:"relative flex-1 min-w-0"},e("div",{className:"relative h-6",style:{"--p":u}},e("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),e("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),e("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:o,step:r,value:t,disabled:d,"aria-valuetext":f,onInput:x=>n&&n(Number(x.currentTarget.value)),onChange:x=>s&&s(Number(x.currentTarget.value))}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},f)),l&&e("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},e("span",null,i(a)),e("span",null,i(o)))),c&&e("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},f))}function Yo({items:t,value:a,onChange:o,names:r,disabled:n,className:s="",...i}){let c=t.length,l=Math.max(0,t.findIndex(v=>v.id===a)),d=c>1?l/(c-1):0,p=(r||(c<=5?"all":"value"))==="all",[m,u]=k(!1),f=j(null);Re(()=>{let v=f.current;if(!v)return;let A=()=>{let E=[...v.children].map(Y=>Y.getBoundingClientRect()),G=!1;if(E.some(Y=>Y.width>0))for(let Y=0;Y+1<E.length;Y++)E[Y].right+8>E[Y+1].left&&(G=!0);u(G)};A();let C=typeof ResizeObserver<"u"?new ResizeObserver(A):null;return C&&C.observe(v),()=>C&&C.disconnect()},[p,c,t.map(v=>v.label).join(`
`)]);let x=p&&!m,y=v=>c>1?`calc(12px + (100% - 24px) * ${v/(c-1)})`:"12px",g=t[l]?t[l].label:"",M="calc((var(--oui-field-h, 28px) - 24px) / 2)";return e("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${n?"opacity-50":""} ${s}`},e("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:M}},e("div",{className:"relative h-6"},e("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),e("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),t.map((v,A)=>e("span",{key:v.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${A<=l?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:y(A)}}))),p&&e("div",{"aria-hidden":"true",ref:f,className:`relative ${x?"h-5 mt-1":"h-0 invisible"}`},t.map((v,A)=>e("span",{key:v.id,className:`absolute top-0 whitespace-nowrap text-xs ${A===0?"":A===c-1?"-translate-x-full":"-translate-x-1/2"}
                  ${A===l?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:A===0?"0":A===c-1?"100%":y(A)}},v.label))),e("input",{...i,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:x?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,c-1),step:1,value:l,disabled:n,"aria-valuetext":g,onInput:v=>{let A=t[Number(v.currentTarget.value)];A&&A.id!==a&&o&&o(A.id)}}),e("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${M} + 2px)`}})),!x&&e("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},g))}var On=(t,a=!0,o="oneui_autorefresh")=>{let r=`${o}:${t}`,[n,s]=k(()=>{try{let c=localStorage.getItem(r);return c?c==="on":a}catch{return a}});return[n,c=>{s(c);try{localStorage.setItem(r,c?"on":"off")}catch{}}]},hp=({on:t,onChange:a,onRefresh:o,busy:r=!1,every:n,label:s="Auto-refresh",refreshLabel:i="Refresh",everyLabel:c=l=>`Updating every ${l}s`})=>e("div",{className:"flex items-center gap-2"},e("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:n?c(n):void 0},e(Ko,{checked:t,onChange:l=>a(l.currentTarget.checked)}),e("span",null,s)),o&&e(F,{variant:"secondary",icon:"refresh",spin:r,onClick:o,disabled:r},i)),Dn=hp;var xp=440,yp=620,Jo=.42,wp=.5,so=4,Pn=8,vp=5,kp={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],nvmeR:[61,82.5],ram:[93,38],sata:[77,107]};var Np={"":"bg-gray-500/10 text-gray-700 dark:text-gray-200",warn:"bg-amber-500/15 text-amber-700 dark:text-amber-400",bad:"bg-red-500/15 text-red-700 dark:text-red-400"},Rn=()=>e("svg",{viewBox:"0 0 120 120",className:"w-full h-full",fill:"none","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},e("g",{className:"text-gray-600 dark:text-gray-300",stroke:"currentColor"},e("path",{d:"M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35"}),e("rect",{x:"17",y:"19",width:"6",height:"6",rx:"0.6"}),e("rect",{x:"16",y:"29",width:"8",height:"20",rx:"0.6"}),e("rect",{x:"17",y:"53",width:"6",height:"6",rx:"0.6"}),e("rect",{x:"16",y:"94",width:"8",height:"8",rx:"0.6"}),e("rect",{x:"32",y:"22",width:"35",height:"35",rx:"3"}),e("rect",{x:"74",y:"27",width:"8",height:"40",rx:"1"}),e("rect",{x:"89",y:"27",width:"8",height:"40",rx:"1"}),e("rect",{x:"71",y:"104",width:"12",height:"6"})),e("g",{className:"text-blue-500",stroke:"currentColor"},e("rect",{x:"42",y:"32",width:"15",height:"15"}),e("path",{d:"M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4"}),e("rect",{x:"32",y:"66",width:"35",height:"7",rx:"1"}),e("rect",{x:"32",y:"79",width:"35",height:"7",rx:"1"}),e("rect",{x:"32",y:"92",width:"35",height:"7",rx:"1"}),e("circle",{cx:"88",cy:"88",r:"6.5"}),e("path",{d:"M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0"}))),Al=({cpu:t,graphics:a=[],cards:o=[],ports:r=[],nvme:n=[],memory:s,drives:i=[],more:c=d=>`and ${d} more`,onMore:l={}})=>{let d=(M,v,A,C)=>(M.length<=v?M:[...M.slice(0,v-1),{key:`${A}-more`,name:c(M.length-v+1),onClick:C}]).map(E=>({...E,at:A})),p=d(o,so,"slot",l.cards),m=d(r,so,"port",l.ports),u=(t?1:0)+a.length+p.length+m.length,f=Math.min(n.length,so),x=u+f>vp&&1+Math.min(i.length,Pn)+f<u+f,y=d(n,x?Math.max(so,Pn-i.length):so,x?"nvmeR":"nvme",l.nvme),g=M=>M.filter(Boolean).map(v=>({...v,pills:(v.pills||[]).filter(A=>A&&A.text)}));return{left:g([t&&{...t,key:"cpu",at:"cpu"},...a.map(M=>({...M,at:"igpu"})),...p,...x?[]:y,...m]),right:g([s&&{...s,key:"ram",at:"ram"},...x?y:[],...d(i,Pn,"sata",l.drives)])}},Tl=({p:t,big:a})=>e("span",{title:t.title,className:`px-1.5 py-px rounded-md ${a?"text-[11px] leading-4":"text-[10px] leading-[14px]"} font-medium tabular-nums whitespace-nowrap ${Np[t.tone||""]}`},t.text),Mp=({part:t,side:a,big:o})=>{let r=t.onClick?"button":"div",n=a==="left";return e(r,{type:t.onClick?"button":void 0,onClick:t.onClick,title:[t.name,t.title].filter(Boolean).join(" \xB7 "),"data-at":t.at,className:`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n?"items-end text-right self-end":"items-start text-left self-start"}`},e("span",{className:`max-w-full ${o?"line-clamp-2 break-words text-[13px] leading-5":"block truncate text-[11px] leading-4"} font-medium text-gray-900 dark:text-white`},t.type||t.name),t.pills.length>0&&e("span",{className:`flex flex-wrap gap-1 ${n?"justify-end":""}`},t.pills.map(s=>e(Tl,{key:s.text,p:s,big:o}))))},El=({className:t="",...a})=>{let{left:o,right:r}=Al(a);return e("ul",{className:`oui-board-list min-w-0 divide-y divide-gray-200/70 dark:divide-white/[0.07] ${t}`},[...o,...r].map(n=>{let s=n.onClick?"button":"div";return e("li",{key:`${n.at}-${n.key}`},e(s,{type:n.onClick?"button":void 0,onClick:n.onClick,title:[n.name,n.title].filter(Boolean).join(" \xB7 "),className:"w-full flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-left"},e("span",{className:"min-w-0 text-[13px] leading-5 font-medium text-gray-900 dark:text-white wrap-anywhere"},n.type||n.name),n.pills.length>0&&e("span",{className:"ml-auto flex flex-wrap justify-end gap-1"},n.pills.map(i=>e(Tl,{key:i.text,p:i,big:!0})))))}))},$l=({parts:t,side:a,big:o})=>{let r=[];return t.forEach(n=>{let s=r[r.length-1];s&&s[0].at===n.at?s.push(n):r.push([n])}),e("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},r.map(n=>e("div",{key:n[0].at,className:"flex flex-col gap-1.5 min-w-0"},n.map(s=>e(Mp,{key:s.key,part:s,side:a,big:o})))))},_p=(t,a,o,r)=>{let n=t.getBoundingClientRect(),s=a.getBoundingClientRect();if(!n.width||!s.width)return[];let i={};return t.querySelectorAll(".oui-board-item").forEach(c=>{let l=c.getBoundingClientRect(),d=l.left<s.left;(i[c.dataset.at]||(i[c.dataset.at]={left:d,rows:[]})).rows.push({x:(d?l.right+6:l.left-6)-n.left,y:l.top+(r?10:8)-n.top})}),Object.keys(i).map(c=>{let{left:l,rows:d}=i[c],p=l?s.left-n.left-4:s.right-n.left+4,m=d.map(v=>v.y),u=Math.min(...m),f=Math.max(...m),x=s.left-n.left+o[c][0]/120*s.width,y=s.top-n.top+o[c][1]/120*s.height,g=Math.min(f,Math.max(u,y)),M=d.map(v=>`M${v.x.toFixed(1)} ${v.y.toFixed(1)}H${p.toFixed(1)}`).join("")+(f>u?`M${p.toFixed(1)} ${u.toFixed(1)}V${f.toFixed(1)}`:"")+`M${p.toFixed(1)} ${g.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`;return{at:c,d:M,tx:x,ty:y}})},Cp=({onWide:t,drawing:a,at:o,lineClass:r="text-blue-500 dark:text-blue-400",large:n,list:s,children:i,...c})=>{let l=j(null),d=j(null),[p,m]=k(!1),[u,f]=k(!1),[x,y]=k(Jo),[g,M]=k([]);B(()=>{t&&t(p)},[p]);let v=()=>{let C=l.current;if(!C)return;let E=C.clientWidth>=xp,G=!!n&&C.clientWidth>=yp;m(E),f(G),G&&y(Math.round(Math.min(wp,Math.max(Jo,C.clientHeight/C.clientWidth))*200)/200);let Y=E&&d.current?_p(C,d.current,{...kp,...o},G):[];M(ae=>JSON.stringify(ae)===JSON.stringify(Y)?ae:Y)};Re(v),B(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",v),()=>window.removeEventListener("resize",v);let C=new ResizeObserver(()=>requestAnimationFrame(v));return C.observe(l.current),()=>C.disconnect()},[]);let A=p?Al(c):null;return s&&!p?e("div",{ref:l},e("div",{ref:d,className:"group/pic relative w-full max-w-56 aspect-square mx-auto"},e("div",{className:"absolute inset-0"},a||e(Rn,null)),i),e(El,{...c,className:"mt-3"})):e("div",{ref:l,style:p&&u?{gridTemplateColumns:`minmax(0,1fr) minmax(15rem,${x*100}%) minmax(0,1fr)`}:void 0,className:p?`relative h-full grid content-center ${u?"":"grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)]"} gap-x-7`:"absolute inset-0"},p&&e($l,{parts:A.left,side:"left",big:u}),e("div",{ref:d,style:p&&u&&x>Jo?{marginBlock:`${(Jo/x-1)*50}%`}:void 0,className:`group/pic ${p?"relative w-full aspect-square self-center":"absolute inset-0"}`},e("div",{className:"absolute inset-0"},a||e(Rn,null)),i),p&&e($l,{parts:A.right,side:"right",big:u}),p&&e("svg",{className:`absolute inset-0 w-full h-full pointer-events-none ${r}`,fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"},g.map(C=>e("g",{key:C.at},e("path",{d:C.d,opacity:"0.75"}),e("circle",{cx:C.tx,cy:C.ty,r:"3",fill:"currentColor",stroke:"none"})))))},In=Cp;var Ol=t=>t>=90?"text-red-500":t>=70?"text-amber-500":"text-green-500",Fn=22,Ll=2*Math.PI*Fn,Sp=t=>`${t}%`,$p=({pct:t,label:a,value:o,sub:r,title:n,tone:s,size:i=56,format:c=Sp})=>{let l=t!=null&&!Number.isNaN(Number(t)),d=l?Math.max(0,Math.min(100,Number(t))):0,p=o!==void 0?o:l?c(Math.round(Number(t))):"\u2014";return e("div",{className:"flex flex-col items-center min-w-0",title:n},e("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},e("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},e("circle",{cx:"28",cy:"28",r:Fn,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),l&&e("circle",{cx:"28",cy:"28",r:Fn,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":Ll,"stroke-dashoffset":Ll*(1-d/100),className:`${s||Ol(Number(t))} transition-[stroke-dashoffset] duration-500`})),e("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=88?"text-lg font-bold":i>=64?"text-xs":"text-[11px]"}`},p)),a&&e("span",{className:"mt-1 text-[11px] leading-tight text-center text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto max-w-full"},a),r&&e("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},r))},st=$p;var Ap=2e3,Dl={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},io=[],Tp=()=>{let t=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=t}};var Xo=0,Zo=null,Ep=()=>(Xo||(Zo=Tp()),Xo+=1,()=>{Xo-=1,!Xo&&Zo&&(Zo(),Zo=null)}),Lp='canvas, .xterm, [contenteditable="true"], [data-own-escape]',Op=({isOpen:t,onClose:a,title:o,children:r,message:n,size:s="md",footer:i,showFooter:c=!0,saves:l=!1,onConfirm:d,confirmLabel:p="Confirm",confirmVariant:m="primary",confirmIcon:u="check",confirmDisabled:f=!1,headerExtra:x,headerBelow:y=!1,hideClose:g=!1,scrollBody:M=!0,still:v=!1,type:A,iconSize:C,cancelLabel:E="Cancel",closeLabel:G="Close",successLabel:Y="Success"})=>{let ae=A==="success",N=j(!1),[K,T]=k(!1),D=j(a);D.current=a,B(()=>{if(!t)return;let Z={};io.push(Z);let ge=Ep(),W=V=>{if(V.key!=="Escape"||V.defaultPrevented||io[io.length-1]!==Z||N.current)return;let ve=V.composedPath&&V.composedPath()[0]||V.target;ve&&ve.closest&&ve.closest(Lp)||[...document.querySelectorAll('[role="menu"]')].some(_e=>_e.getClientRects().length>0)||(V.preventDefault(),D.current&&D.current())};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W),io.splice(io.indexOf(Z),1),ge(),N.current=!1,T(!1)}},[t]),B(()=>{if(!t||!ae||!a)return;let Z=setTimeout(a,Ap);return()=>clearTimeout(Z)},[t,ae,a]);let te=Z=>{if(N.current||f||!d)return;let ge;N.current=!0;try{ge=d(Z)}catch(W){throw N.current=!1,W}if(ge&&typeof ge.then=="function"){T(!0);let W=()=>{N.current=!1,T(!1)};Promise.resolve(ge).finally(W)}else N.current=!1};if(!t)return null;let R=i===!1||!c?null:i||(d?e(w,null,(!l||g)&&e(F,{onClick:a,variant:"secondary",icon:"close",iconSize:C},E),e(F,{onClick:te,variant:m,icon:u,iconSize:C,disabled:K||f},p)):g&&e(F,{onClick:a,variant:"secondary",icon:"close",iconSize:C},G)),z=ae?e("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:Z=>Z.stopPropagation()},e("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},e(L,{icon:"check",size:24})),e("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},o||Y),(n||r)&&e("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},n||r)):e("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${Dl[s]||Dl.md} max-sm:max-w-none w-full ${y?"sm:max-h-[calc(100dvh-1.5rem)]":""}`,onClick:Z=>Z.stopPropagation()},e("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},e("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${x?y?"min-w-0 max-sm:flex-1 sm:shrink-0 sm:whitespace-nowrap":"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},o),x&&e("div",{className:`flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0 ${y?"max-sm:order-last max-sm:w-full":""}`},x),!g&&e("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":G},e(L,{icon:"close",size:20}))),e("div",{className:M?`${y?"min-h-0 ":""}px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible`:"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},r||n&&e("p",{className:"text-sm text-gray-700 dark:text-gray-300"},n)),R&&e("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},R));return e(qo.Provider,{value:!1},e("div",{className:`fixed inset-0 m-0! z-50 overflow-y-auto scrollbar-thin ${v?"":"animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none"}`,role:"dialog","aria-modal":"true","aria-label":typeof o=="string"?o:void 0,"data-modal":!0},e("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),e("div",{className:`flex min-h-full items-center justify-center box-border ${ae?"p-3":"p-0 sm:p-3"}`},z)))},Be=Op;var Pl={ok:"text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40",warning:"text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40",error:"text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40",off:"text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5",unknown:"text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10"},Na={ok:"bg-green-600",warning:"bg-amber-500",error:"bg-red-500",off:"bg-gray-300 dark:bg-white/15",unknown:"bg-gray-300 dark:bg-white/20"},Bn={ok:"check",warning:"warning",error:"close"},Dp=({points:t,label:a,size:o,className:r})=>e("ol",{"aria-label":a,className:`flex items-start justify-center w-full min-w-0 ${r}`},t.map((n,s)=>{let i=n.onClick?"button":"span",c=n.state==="error"||n.state==="warning";return e(w,{key:n.id},s>0&&e("li",{"aria-hidden":"true","data-line":n.line||n.state,className:"flex-1 min-w-4 max-w-36 text-center",style:{paddingTop:`${o/2-9}px`}},e("span",{className:"h-[18px] flex items-center"},e("span",{className:`h-0.5 w-full rounded-full ${Na[n.line||n.state]||Na.unknown}`})),n.note&&e("span",{className:"block text-[11px] -mx-5 text-gray-500 dark:text-gray-400 whitespace-nowrap"},n.note)),e("li",{"data-point":n.id,"data-state":n.state,className:"w-[78px] @sm:w-[92px]",style:{minWidth:`${o+12}px`}},e(i,{type:n.onClick?"button":void 0,onClick:n.onClick,title:n.says,className:"group/pt w-full flex flex-col items-center text-center rounded-xl"},e("span",{style:{width:`${o}px`,height:`${o}px`},className:`relative rounded-2xl grid place-items-center transition-colors ${n.self?"bg-blue-500 text-onaccent":`bg-gray-100 dark:bg-white/[0.07] ${n.state==="off"||n.state==="unknown"?"text-gray-400 dark:text-gray-500":"text-gray-700 dark:text-gray-200"}`} ${n.onClick&&!n.self?"group-hover/pt:bg-gray-200 dark:group-hover/pt:bg-white/[0.12]":""}`},e(L,{icon:n.icon,size:Math.round(o*.46)}),c&&e("span",{className:`absolute -top-1.5 -right-1.5 grid place-items-center w-[18px] h-[18px] rounded-full text-white ${Na[n.state]}`},e(L,{icon:Bn[n.state],size:11}))),e("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white max-w-full line-clamp-2 break-words"},n.label),n.detail&&e("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere tabular-nums"},n.detail),n.says&&e("span",{className:"sr-only"},n.says))))})),Pp=({points:t,label:a,large:o,size:r=48,className:n=""})=>o?e(Dp,{points:t,label:a,size:r,className:n}):e("ol",{"aria-label":a,className:`flex items-start w-full min-w-0 ${n}`},t.map((s,i)=>e(w,{key:s.id},i>0&&e("li",{"aria-hidden":"true",className:"flex-1 min-w-3 mt-[13px] flex items-center"},e("span",{className:`h-0.5 w-full rounded-full ${Na[s.line||s.state]||Na.unknown}`})),e("li",{"data-point":s.id,"data-state":s.state,title:s.says,className:"flex flex-col items-center text-center min-w-0 max-w-[40%] px-1"},e("span",{className:`relative grid place-items-center w-7 h-7 rounded-full ${Pl[s.state]||Pl.unknown}`},e(L,{icon:s.icon,size:15}),Bn[s.state]&&e("span",{className:`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${Na[s.state]}`},e(L,{icon:Bn[s.state],size:9}))),e("span",{className:"mt-1 text-xs font-medium leading-tight text-gray-900 dark:text-gray-100 max-w-full wrap-break-word hyphens-auto"},s.label),s.detail&&e("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere"},s.detail),s.says&&e("span",{className:"sr-only"},s.says))))),Qo=Pp;var Rl={ok:"text-blue-500",busy:"text-blue-500",unknown:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},Rp={ok:["bg-green-600 text-white","check"],warning:["bg-amber-500 text-white","warning"],error:["bg-red-500 text-white","warning"],busy:["bg-blue-600 text-onaccent","refresh"]},jt=({kind:t="hdd",state:a="unknown",free:o=!1,width:r=54,className:n=""})=>{let s=!o||a==="warning"||a==="error"?Rp[a]:null;return e("span",{"data-drive":t,"data-state":a,"aria-hidden":"true",className:`relative inline-block shrink-0 ${n}`},e("svg",{width:r,height:r*80/54,viewBox:"0 0 54 80",fill:"none",stroke:"currentColor","stroke-width":"2",className:`block ${o&&!s?"text-gray-400 dark:text-gray-500":Rl[a]||Rl.unknown}`},e("rect",{x:"1.5",y:"1.5",width:"51",height:"77",rx:"6",fill:"currentColor","fill-opacity":o?0:.13,"stroke-dasharray":o?"5 4":void 0}),t==="hdd"?e("g",null,e("circle",{cx:"27",cy:"29",r:"18"}),e("circle",{cx:"27",cy:"29",r:"4.5",fill:"currentColor"}),e("path",{d:"M41 62L30 34","stroke-width":"3","stroke-linecap":"round"}),e("circle",{cx:"42",cy:"65",r:"4"})):e("g",null,e("rect",{x:"13",y:"13",width:"28",height:"18",rx:"2.5"}),e("rect",{x:"13",y:"38",width:"28",height:"18",rx:"2.5"}),e("path",{d:"M15 68h24","stroke-width":"3","stroke-dasharray":"3 3"}))),s&&e("span",{className:`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full grid place-items-center ${s[0]}`},e(L,{icon:s[1],size:12})))},Ip={bad:"text-red-600 dark:text-red-400 font-medium",warn:"text-amber-700 dark:text-amber-400 font-medium"},Ma=({kind:t,state:a,free:o,name:r,lines:n=[],says:s,title:i,selected:c=!1,onClick:l,onContextMenu:d,className:p=""})=>e(l?"button":"div",{...l?{type:"button",onClick:l,"aria-expanded":c}:{},onContextMenu:d,title:i||s,className:`grow basis-[4.75rem] max-w-[5.75rem] min-w-0 rounded-xl px-1 py-2 flex flex-col items-center text-center ${c?"bg-blue-50 dark:bg-white/10":""} ${l?"cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500":""} ${p}`},e(jt,{kind:t,state:a,free:o}),e("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white w-full line-clamp-2 wrap-anywhere"},r),n.filter(Boolean).map((u,f)=>e("span",{key:f,className:`text-[11px] leading-snug w-full truncate ${Ip[u.tone]||"text-gray-500 dark:text-gray-400"}`},u.text||u)),s&&e("span",{className:"sr-only"},s)),zn=({children:t,label:a,className:o=""})=>e("div",{role:"group","aria-label":a,className:`flex flex-wrap gap-y-1 ${o}`},t);var Il=({steps:t,at:a,reach:o=a,onGo:r,brief:n=!1,count:s=(l,d)=>`${l} of ${d}`,label:i="Steps",className:c=""})=>e("nav",{"aria-label":i,className:`text-xs ${c}`},e("ol",{className:"flex items-center gap-2"},t.map((l,d)=>{let p=d===a,m=!p&&d<=o&&!!r,u=e(w,null,e("span",{className:`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold ${p?"bg-blue-500 text-onaccent":d<a?"bg-green-600 text-white":"bg-gray-200 dark:bg-white/10"}`},d<a?e(L,{icon:"check",size:12}):d+1),e("span",{className:n?"sr-only":"whitespace-nowrap"},l.label)),f=`flex items-center gap-1.5 ${p?"text-gray-900 dark:text-white font-semibold":"text-gray-500 dark:text-gray-400"}`;return e("li",{key:l.id,"aria-current":p?"step":void 0,className:`flex items-center gap-2 ${p||a>=t.length&&d===t.length-1?"":"max-sm:hidden"}`},m?e("button",{type:"button",onClick:()=>r(d),className:`${f} rounded-lg px-1 -mx-1 py-0.5 cursor-pointer hover:text-gray-900 dark:hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},u):e("span",{className:f},u),d<t.length-1&&e("span",{className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden","aria-hidden":"true"}))}),e("li",{className:"sm:hidden ml-auto text-gray-500 dark:text-gray-400"},s(Math.min(a+1,t.length),t.length)))),Fp={next:"Next",back:"Back",cancel:"Cancel",close:"Close",steps:"Steps"},Bp=({isOpen:t,onClose:a,title:o,size:r="xl",steps:n,step:s,onStep:i,onFinish:c,finishLabel:l="Create",finishIcon:d="check",finishVariant:p="primary",brief:m,onBack:u,footer:f,finished:x=!1,still:y=!1,info:g,error:M,busy:v=!1,fast:A,iconSize:C=16,words:E={},headerExtra:G,children:Y})=>{let ae={...Fp,...E},N=Math.max(0,Math.min(s,n.length-1)),K=N>=n.length-1,T=n[N]||{},[D,te]=k(!1),[ne,H]=k(!1),[R,z]=k(N),Z=j(null),ge=j(-1),W=v||ne,V=n.findIndex(ce=>ce.problem),ve=Math.min(R,V===-1?n.length-1:V);B(()=>{t||(ge.current=-1,z(0),te(!1))},[t]),B(()=>{if(t&&(te(!1),z(ce=>Math.max(ce,N)),ge.current!==N&&Z.current)){let ce=ge.current===-1;ge.current=N,((ce&&window.matchMedia&&!window.matchMedia("(pointer: coarse)").matches?Z.current.querySelector('input[type="text"], input:not([type])'):null)||Z.current).focus({preventScroll:!0});let ot=Z.current.parentElement;for(;ot&&ot.scrollHeight<=ot.clientHeight;)ot=ot.parentElement;ot&&!ce&&(ot.scrollTop=0)}},[t,N]);let _e=ce=>{W||i(ce)},Ce=()=>{if(W||f)return;if(T.problem){te(!0);return}if(!K){i(N+1);return}let ce=c();return ce&&typeof ce.then=="function"&&(H(!0),Promise.resolve(ce).finally(()=>H(!1))),ce},Ee=ce=>{ce.key!=="Enter"||ce.defaultPrevented||ce.isComposing||ce.ctrlKey||ce.altKey||ce.metaKey||ce.target.closest('textarea, button, a, select, summary, [contenteditable="true"], [data-own-enter]')||K&&p==="danger"||(ce.preventDefault(),Ce())},ye=D&&T.problem||M;return e(Be,{isOpen:t,onClose:()=>{W||a()},title:o,size:r,still:y,closeLabel:ae.close,headerBelow:!0,headerExtra:n.length>1||G?e(w,null,n.length>1&&e(Il,{steps:n,at:x?n.length:N,reach:ve,onGo:x||f?void 0:_e,brief:m,count:ae.count,label:ae.steps,className:"max-sm:grow"}),G):void 0,footer:e("div",{className:"w-full min-w-0"},ye&&e("p",{role:"alert",className:"mb-2 text-sm text-red-600 dark:text-red-400"},ye),f?e("div",{className:"flex flex-wrap items-center justify-end gap-2 w-full"},f):e("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5 w-full"},g&&e("div",{className:"max-lg:w-full lg:order-2 lg:flex-1 min-w-0"},g),(N>0||u)&&e(F,{className:"lg:order-1",variant:"secondary",icon:"chevronLeft",iconSize:C,disabled:W,onClick:()=>N?_e(N-1):u()},ae.back),e("div",{className:"ml-auto lg:order-3 flex flex-wrap justify-end gap-2"},A,K?e(F,{key:"finish",variant:p,icon:d,iconSize:C,disabled:W,onClick:Ce},l):e(F,{key:"next",variant:"primary",icon:"chevronRight",iconSize:C,disabled:W,onClick:Ce},ae.next))))},e("div",{ref:Z,tabIndex:-1,role:"group","aria-label":T.label||(typeof o=="string"?o:void 0),onKeyDown:Ee,className:"outline-hidden @container/step"},Y))},jn=({rows:t,onEdit:a,editLabel:o="Change",className:r=""})=>e("dl",{className:`rounded-xl bg-gray-100/80 dark:bg-white/5 px-3 divide-y divide-gray-200 dark:divide-white/10 ${r}`},t.filter(Boolean).map(n=>e("div",{key:n.label,className:"flex items-center gap-3 py-2 text-sm"},e("dt",{className:"w-32 max-sm:w-24 shrink-0 text-gray-500 dark:text-gray-400"},n.label),e("dd",{className:"min-w-0 flex-1 text-gray-900 dark:text-white wrap-anywhere"},n.value),a&&n.step!==void 0&&e(F,{size:"sm",variant:"secondary",icon:"edit",iconOnly:!0,"aria-label":`${o}: ${n.label}`,title:`${o}: ${n.label}`,onClick:()=>a(n.step)},o)))),Un=Bp;var Bl=ut(null),Fl=0,zl=t=>{let a=j(null);return a.current||(Fl+=1,a.current=`${t}${Fl}`),a.current},er=({label:t,note:a,hideLabel:o,value:r,onChange:n,multiple:s=!1,min:i,name:c,disabled:l,className:d="",children:p})=>{let m=zl("oui-choice-"),u=(f,x)=>{if(!s){n(f);return}let y=r||[];n(x?[...y.filter(g=>g!==f),f]:y.filter(g=>g!==f))};return e("div",{role:s?"group":"radiogroup","aria-labelledby":t?`${m}-l`:void 0,className:`min-w-0 ${d}`},t&&e("div",{className:o?"sr-only":"flex flex-wrap items-baseline justify-between gap-x-3 mb-2"},e("h3",{id:`${m}-l`,className:"text-sm font-semibold text-gray-900 dark:text-white"},t),a&&e("span",{className:"text-xs text-gray-500 dark:text-gray-400"},a)),e(Bl.Provider,{value:{name:c||m,value:r,pick:u,multiple:s,disabled:l}},e("div",{className:`grid ${i?"gap-2.5":"gap-2"}`,style:i?{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${i}px), 1fr))`}:void 0},p)))},zp="border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20",jp="border-transparent bg-gray-100/80 dark:bg-white/5",_a={good:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400",quiet:"text-gray-500 dark:text-gray-400",plain:"text-gray-900 dark:text-white"},jl=({pros:t=[],cons:a=[],goodLabel:o="Good",badLabel:r="Costs",className:n=""})=>e("dl",{className:`text-xs text-gray-600 dark:text-gray-300 space-y-1 ${n}`},[[o,t,_a.good],[r,a,_a.warn]].map(([s,i,c])=>i.filter(Boolean).length>0&&e("div",{key:s,className:"flex gap-2"},e("dt",{className:`shrink-0 font-semibold ${c}`},s),e("dd",{className:"min-w-0 space-y-0.5"},i.filter(Boolean).map((l,d)=>e("div",{key:d},l)))))),Up=({value:t,title:a,term:o,text:r,picture:n,facts:s=[],badge:i,pros:c,cons:l,goodLabel:d,badLabel:p,disabled:m=!1,reason:u,row:f=!1,tip:x,className:y="",children:g})=>{let M=It(Bl),v=zl("oui-card-"),A=M.multiple?(M.value||[]).includes(t):M.value===t,C=m||M.disabled,E=i&&e(nt,{small:!0,items:[{label:i,status:"info"}]}),G=s.filter(Boolean),Y=A&&((c||[]).length>0||(l||[]).length>0||g),ae=[r&&`${v}-t`,m&&u&&`${v}-r`].filter(Boolean).join(" ")||void 0;return e("label",{"data-choice":t,title:x,className:`@container/card relative block min-w-0 p-3 rounded-xl border transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 ${A?zp:jp} ${C?"cursor-not-allowed":`cursor-pointer ${A?"":"hover:bg-gray-200/70 dark:hover:bg-white/10"}`} ${y}`},e("input",{type:M.multiple?"checkbox":"radio",name:M.name,value:t,checked:A,disabled:C,"aria-labelledby":`${v}-n`,"aria-describedby":ae,onChange:N=>M.pick(t,N.currentTarget.checked),className:"sr-only!"}),f?e("div",{className:m?"opacity-50":""},e("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5"},e("div",{className:"w-[7.5rem] shrink-0 flex items-center"},n),e("div",{className:"min-w-0 flex-1 basis-28"},e("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},e("span",{id:`${v}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,o&&e("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",o,")")),E),r&&e("div",{id:`${v}-t`,className:"text-xs text-gray-600 dark:text-gray-300"},r)),G.length>0&&e("div",{className:"grid gap-x-3 gap-y-2 w-full justify-between grid-cols-[var(--narrow)] @min-[34rem]/card:w-auto @min-[34rem]/card:gap-x-4 @min-[34rem]/card:grid-cols-[var(--wide)]",style:{"--narrow":`repeat(${G.length}, auto)`,"--wide":G.map(N=>N.width||"auto").join(" ")}},G.map(N=>e("div",{key:N.label,className:"min-w-0",title:N.title},e("div",{className:"text-[11px] text-gray-500 dark:text-gray-400"},N.label),e("div",{className:`text-sm font-medium ${_a[N.tone]||_a.plain}`},N.value)))),m&&u&&!G.length&&e("div",{id:`${v}-r`,className:"text-xs text-gray-900 dark:text-white"},u))):e("div",{className:m?"opacity-50":""},e("div",{className:"flex items-center gap-3 @max-[17rem]/card:block"},n&&e("div",{className:"shrink-0 -ml-1"},n),e("div",{className:`min-w-0 flex-1 ${n?"@max-[17rem]/card:mt-2":""}`},e("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},e("span",{id:`${v}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,o&&e("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",o,")")),E),r&&e("div",{id:`${v}-t`,className:"text-xs text-gray-600 dark:text-gray-300 mt-0.5"},r))),G.length>0&&e("div",{className:"mt-3 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-1.5"},G.map(N=>e("div",{key:N.label,className:"flex items-start justify-between gap-2 text-xs",title:N.title},e("span",{className:"text-gray-500 dark:text-gray-400"},N.label),e("span",{className:`font-medium text-right ${_a[N.tone]||_a.plain}`},N.value))))),m&&u&&!(f&&!G.length)&&e("div",{id:`${v}-r`,className:"mt-1.5 text-xs text-gray-600 dark:text-gray-300"},u),Y&&e("div",{className:"mt-2.5 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-2"},e(jl,{pros:c,cons:l,goodLabel:d,badLabel:p}),g))},tr=Up;var ee="text-blue-500",ze="text-green-600 dark:text-green-500",ue="text-gray-400 dark:text-gray-500",Hp="text-[rgb(var(--accent-safe,22_163_74))]",Yn="bg-[rgb(var(--accent-safe,22_163_74))]",Q=({x:t,y:a,w:o,h:r,r:n=3.5,o:s=.2,c:i=ee,dash:c})=>e("rect",{x:t,y:a,width:o,height:r,rx:n,fill:"currentColor","fill-opacity":s,stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":c,className:i}),U=({d:t,c:a=ee,w:o=1.8,dash:r,o:n})=>e("path",{d:t,stroke:"currentColor","stroke-width":o,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":r,opacity:n,className:a}),Hn=({x:t,y:a,c:o=ee,o:r=.2})=>e("g",null,e(Q,{x:t,y:a,w:18,h:12,r:2,c:o,o:r}),e(U,{d:`M${t+9} ${a+12}v3M${t+5} ${a+15.5}h8`,c:o})),ar=({x:t,y:a,c:o=ee})=>e("g",null,e(Q,{x:t,y:a,w:20,h:8,r:2,c:o}),e(U,{d:`M${t+4} ${a}v-6M${t+16} ${a}v-6`,c:o}),e(U,{d:`M${t+4} ${a+4}h2M${t+9} ${a+4}h2`,c:o})),lo=({x:t,y:a,r:o=8,c:r=ee})=>e("g",{className:r,stroke:"currentColor","stroke-width":"1.6"},e("circle",{cx:t,cy:a,r:o,fill:"currentColor","fill-opacity":".2"}),e("path",{d:`M${t-o} ${a}h${o*2}`}),e("ellipse",{cx:t,cy:a,rx:o*.45,ry:o})),Wn=({x:t,y:a,w:o=24,c:r=ee,o:n=.2})=>e("path",{d:`M${t} ${a+3}a2.5 2.5 0 0 1 2.5-2.5h${o*.28}l3 3h${o*.72-8}a2.5 2.5 0 0 1 2.5 2.5v${o*.5}a2.5 2.5 0 0 1-2.5 2.5h-${o-5}a2.5 2.5 0 0 1-2.5-2.5z`,fill:"currentColor","fill-opacity":n,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:r}),Ul=({x:t,y:a,s:o=1,c:r=ze})=>e("g",{className:r,transform:`translate(${t} ${a}) scale(${o})`},e("path",{d:"M13 0l13 4.6v9.6c0 8.6-5.4 15-13 18.8C5.4 29.2 0 22.8 0 14.2V4.6z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round"}),e("path",{d:"M7.5 16l4 4 7.5-8",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"})),Je=({x:t,y:a,c:o=ee})=>e("g",null,e(Q,{x:t,y:a,w:20,h:24,r:3,c:o}),e(U,{d:`M${t+4} ${a+8}h12M${t+4} ${a+16}h12`,c:o})),Ca=({x:t,y:a,w:o=24,h:r=32,c:n=ee,o:s=.2})=>e("g",null,e("path",{d:`M${t+3} ${a}h${o-10}l7 7v${r-10}a3 3 0 0 1-3 3h-${o-6}a3 3 0 0 1-3-3v-${r-6}a3 3 0 0 1 3-3z`,fill:"currentColor","fill-opacity":s,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:n}),e(U,{d:`M${t+o-7} ${a}v7h7`,c:n,w:1.6})),vt=({x:t,y:a,c:o=ee,o:r=.2})=>e("g",null,e(Q,{x:t,y:a,w:16,h:28,r:3.5,c:o,o:r}),e(U,{d:`M${t+6} ${a+24}h4`,c:o})),qn=({x:t,y:a,c:o=ee})=>e("g",null,e(U,{d:`M${t-11} ${a-7}a16 16 0 0 1 22 0M${t-6} ${a-2}a9 9 0 0 1 12 0`,c:o}),e("circle",{cx:t,cy:a+3,r:"1.8",fill:"currentColor",className:o})),Tt=({x:t,y:a,w:o=16,c:r=ee})=>e(U,{d:`M${t} ${a}h${o}M${t+o-5} ${a-4}l5 4-5 4`,w:2.2,c:r}),Gn=({x:t,y:a,w:o=16,c:r=ee})=>e(U,{d:`M${t+o} ${a}h-${o}M${t+5} ${a-4}l-5 4 5 4`,w:2.2,c:r}),Vn=({x:t,y:a,c:o=ee})=>e("g",null,e(Q,{x:t,y:a,w:22,h:30,r:4,c:o,o:.12}),e(U,{d:`M${t+7} ${a-3}h8`,c:o,w:2.4}),e("path",{d:`M${t+12.5} ${a+6}l-6 10h4.5l-1.5 8 6-10h-4.5z`,fill:"currentColor",className:ze})),Wp=({x:t,y:a,c:o=ee})=>e("g",null,e("circle",{cx:t,cy:a,r:"6.5",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:o}),e(U,{d:`M${t+6.5} ${a}h19M${t+19} ${a}v6M${t+25} ${a}v5`,c:o,w:2.2})),or=({x:t,y:a,c:o=ee})=>e("g",null,e(Q,{x:t,y:a,w:30,h:16,r:5,c:o}),e("circle",{cx:t+22,cy:a+8,r:"3.6",stroke:"currentColor","stroke-width":"1.6",className:o}),e(U,{d:`M${t+12} ${a+16}v7M${t+4} ${a+25}h16`,c:o})),Hl=({x:t,y:a,r:o=10,c:r=ee})=>e("g",null,e("circle",{cx:t,cy:a,r:o,fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:r}),e(U,{d:`M${t} ${a-o*.55}v${o*.55}l${o*.4} ${o*.25}`,c:r})),qp=t=>[0,1].map(a=>[0,1].map(o=>e(Q,{key:`${a}${o}`,x:10+a*18,y:9+o*18,w:15,h:15,c:a&&o&&t?t:ee}))),Wl={blocks:()=>e("g",{transform:"translate(6 0)"},[0,1,2].map(t=>[0,1].map(a=>e(Q,{key:`${t}${a}`,x:8+t*18,y:9+a*18,w:15,h:15})))),fast:()=>e("g",null,e(Q,{x:22,y:8,w:54,h:15,o:.3}),e(Q,{x:22,y:29,w:40,h:15,o:.3}),e(U,{d:"M6 12h10M10 19h6M6 33h10M10 40h6",o:".6"})),layers:()=>e("g",null,e(Q,{x:34,y:5,w:34,h:26,o:.08}),e(Q,{x:26,y:12,w:34,h:26,o:.14}),e(Q,{x:18,y:19,w:34,h:27,o:.3}),e(U,{d:"M28 32.5a7 7 0 1 0 14 0a7 7 0 1 0-14 0M35 28.5v4l2.8 1.8"})),guarded:()=>e("g",null,qp(ze),e(Ul,{x:49,y:9})),bridge:()=>e("g",null,e(ar,{x:32,y:11,c:ue}),e(U,{d:"M42 19v9M14 28h56M14 28v4M42 28v4M70 28v4"}),e(Hn,{x:5,y:32,c:ue,o:.1}),e(Hn,{x:33,y:32}),e(Hn,{x:61,y:32})),nat:()=>e("g",null,e(lo,{x:12,y:26}),e(U,{d:"M22 26h8"}),e(Q,{x:30,y:16,w:16,h:20}),e(U,{d:"M34 21h8M34 26h8"}),e(U,{d:"M46 26h8M54 14v24M54 14h5M54 38h5"}),e(Q,{x:59,y:8,w:20,h:12,r:2}),e(Q,{x:59,y:32,w:20,h:12,r:2})),isolated:()=>e("g",null,e("rect",{x:"12",y:"6",width:"60",height:"40",rx:"8",stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":"4 3",className:ze}),e(Q,{x:19,y:19,w:16,h:12,r:2}),e(Q,{x:49,y:19,w:16,h:12,r:2}),e(U,{d:"M35 25h14"})),vlan:()=>e("g",null,e(U,{d:"M6 14h72",c:ue,w:2.4}),e(U,{d:"M6 26h72",w:2.4}),e(U,{d:"M6 38h72",c:ze,w:2.4}),e(Q,{x:24,y:6,w:12,h:40,r:3,o:.15,c:ue}),e("circle",{cx:"58",cy:"26",r:"5",fill:"currentColor",className:ee})),bond:()=>e("g",null,e(Q,{x:6,y:16,w:18,h:20}),e(Q,{x:60,y:16,w:18,h:20,c:ue}),e(U,{d:"M24 21h36",w:2.4}),e(U,{d:"M24 31h36",c:ze,w:2.4,dash:"5 4"})),containers:()=>e("g",null,e(Q,{x:12,y:28,w:17,h:15,r:2}),e(Q,{x:33,y:28,w:17,h:15,r:2}),e(Q,{x:54,y:28,w:17,h:15,r:2}),e(Q,{x:33,y:9,w:17,h:15,r:2,o:.35}),e(U,{d:"M17 32v7M20.5 32v7M24 32v7M38 32v7M41.5 32v7M45 32v7M59 32v7M62.5 32v7M66 32v7M38 13v7M41.5 13v7M45 13v7",w:1.2})),windows:()=>e("g",null,e(Q,{x:14,y:7,w:56,h:38,r:4,o:.08}),e(U,{d:"M14 15h56"}),e(Q,{x:21,y:21,w:24,h:17,r:2.5,o:.3}),e(Q,{x:50,y:21,w:13,h:17,r:2.5}),e(U,{d:"M60 11h1M65 11h1"})),oldscreen:()=>e("g",null,e(Q,{x:20,y:5,w:44,h:32,r:4}),e(Q,{x:26,y:10,w:32,h:21,r:2,o:.08}),e(U,{d:"M34 37l-3 8h22l-3-8"})),rack:()=>e("g",null,[6,20,34].map(t=>e("g",{key:t},e(Q,{x:16,y:t,w:52,h:11,r:2.5}),e(U,{d:`M22 ${t+5.5}h10`}),e("circle",{cx:"61",cy:t+5.5,r:"1.7",fill:"currentColor",className:ze})))),prompt:()=>e("g",null,e(Q,{x:14,y:7,w:56,h:38,r:4,o:.12}),e(U,{d:"M24 18l8 7-8 7M37 33h14",w:2.2})),blank:()=>e("g",null,e(Q,{x:18,y:7,w:48,h:30,r:4,o:.08,dash:"5 4"}),e(U,{d:"M42 37v7M33 45h18"}),e(U,{d:"M37.5 18.5a4.5 4.5 0 1 1 6.5 4q-2 1-2 3M42 29.5v.1",w:2})),folders:()=>e("g",null,e(Wn,{x:12,y:7,w:32,o:.1}),e(Wn,{x:24,y:17,w:38,o:.3})),computer:()=>e("g",null,e(Q,{x:12,y:8,w:38,h:25,r:3}),e(U,{d:"M31 33v7M22 41h18"}),e(U,{d:"M55 21h16M66 16l5 5-5 5"})),share:()=>e("g",null,e(Wn,{x:8,y:14,w:30,o:.3}),e(U,{d:"M42 26h8M50 12v28M50 12h6M50 40h6"}),e(Q,{x:56,y:6,w:20,h:12,r:2}),e(Q,{x:56,y:34,w:20,h:12,r:2})),machines:()=>e("g",null,e(Q,{x:10,y:8,w:64,h:36,r:5,o:.07}),e(Q,{x:17,y:16,w:21,h:15,r:2,o:.3}),e(Q,{x:46,y:16,w:21,h:15,r:2,o:.3}),e(U,{d:"M27.5 31v4M22 36h11M56.5 31v4M51 36h11"})),apps:()=>e("g",null,[0,1,2].map(t=>[0,1].map(a=>e(Q,{key:`${t}${a}`,x:14+t*20,y:7+a*20,w:16,h:16,r:5,o:(t+a)%2?.12:.32})))),router:()=>e("g",null,e(lo,{x:13,y:14}),e(U,{d:"M21 14h12"}),e(ar,{x:34,y:15}),e(U,{d:"M44 23v8M20 31h48M20 31v4M44 31v4M68 31v4"}),e(Q,{x:12,y:35,w:16,h:11,r:2}),e(Q,{x:36,y:35,w:16,h:11,r:2}),e(Q,{x:60,y:35,w:16,h:11,r:2})),mail:()=>e("g",null,e(Q,{x:14,y:10,w:50,h:32,r:4}),e(U,{d:"M15 14l24 16 24-16"}),e("circle",{cx:"66",cy:"12",r:"7",fill:"currentColor",className:"text-green-600 dark:text-green-500"}),e("path",{d:"M62.8 12l2.3 2.3 4-4.4",stroke:"#fff","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),lock:()=>e("g",null,e(Q,{x:24,y:22,w:36,h:25,r:5}),e(U,{d:"M31 22v-6a11 11 0 0 1 22 0v6",w:2.2}),e("circle",{cx:"42",cy:"33",r:"3",fill:"currentColor",className:ze}),e(U,{d:"M42 35v5",c:ze,w:2.2})),media:()=>e("g",null,e(Q,{x:10,y:9,w:46,h:31,r:4}),e("path",{d:"M28 18l13 6.5-13 6.5z",fill:"currentColor",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:ee}),e(U,{d:"M66 36V17l10-3v19"}),e("circle",{cx:"63",cy:"36.5",r:"3.2",fill:"currentColor",className:ee}),e("circle",{cx:"73",cy:"33.5",r:"3.2",fill:"currentColor",className:ee})),back:()=>e("g",null,e(Q,{x:8,y:13,w:26,h:26,o:.1}),e(U,{d:"M59 10a16 16 0 1 1-15.5 12",w:2.2}),e(U,{d:"M42 14l1.5 8.5 8-2.5",w:2.2}),e(U,{d:"M59 17v9.5l6 4",w:2}),e(U,{d:"M15 21h12M15 27h8"})),drive:()=>e("g",null,e(Q,{x:24,y:4,w:36,h:44,r:5,o:.12}),e("circle",{cx:"42",cy:"21",r:"11",stroke:"currentColor","stroke-width":"1.6",className:ee}),e("circle",{cx:"42",cy:"21",r:"2.5",fill:"currentColor",className:ee}),e(U,{d:"M42 21l-8 14"}),e("circle",{cx:"54",cy:"42",r:"1.6",fill:"currentColor",className:ee})),done:()=>e(Ul,{x:24,y:3,s:1.38}),upscable:()=>e("g",null,e(Vn,{x:10,y:12}),e(U,{d:"M32 34h8q4 0 4-4v-6q0-4 4-4h6",w:2.2}),e(Je,{x:55,y:13})),upsnetwork:()=>e("g",null,e(Vn,{x:8,y:12}),e(U,{d:"M30 27h5M49 27h6"}),e(ar,{x:32,y:23,c:ue}),e(Je,{x:56,y:14})),upsshared:()=>e("g",null,e(Vn,{x:4,y:12,c:ue}),e(U,{d:"M26 27h5",c:ue}),e(Je,{x:32,y:15,c:ue}),e(Tt,{x:54,y:27,w:7}),e(Je,{x:63,y:15})),plug:()=>e("g",null,e("path",{d:"M30 20h24v7a12 12 0 0 1-24 0z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e(U,{d:"M36 20V9M48 20V9M42 39v8",w:2.4})),meter:()=>e("g",null,e("path",{d:"M20 40a24 24 0 1 1 44 0",fill:"currentColor","fill-opacity":".12",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round",className:ee}),e(U,{d:"M42 31l10-11M42 11v4M26 18l2.5 2.5M22 32h4M58 32h4"}),e("circle",{cx:"42",cy:"31",r:"3",fill:"currentColor",className:ee})),nearest:()=>e("g",null,e(Je,{x:8,y:14}),e(U,{d:"M31 26h12",dash:"1 5",w:2.2}),e("path",{d:"M58 42c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e("circle",{cx:"58",cy:"23",r:"3.6",fill:"currentColor",className:ee})),picklist:()=>e("g",null,[8,21,34].map((t,a)=>e("g",{key:t},e(Q,{x:16,y:t,w:52,h:10,r:3,o:a===1?.35:.08,c:a===1?ee:ue}),e("circle",{cx:"23",cy:t+5,r:"2",fill:"currentColor",className:a===1?ee:ue})))),globe:()=>e(lo,{x:42,y:26,r:19}),wifisend:()=>e("g",null,e(qn,{x:42,y:17}),e(Je,{x:32,y:25}),e(vt,{x:8,y:18,c:ue}),e(vt,{x:60,y:18,c:ue})),wifijoin:()=>e("g",null,e(ar,{x:8,y:26,c:ue}),e(qn,{x:18,y:13,c:ue}),e(Gn,{x:34,y:26,w:14}),e(Je,{x:54,y:14})),bothways:()=>e("g",null,e(Je,{x:8,y:14}),e(Tt,{x:34,y:20}),e(Gn,{x:34,y:32}),e(Je,{x:56,y:14,c:ue})),sending:()=>e("g",null,e(Je,{x:8,y:14}),e(Tt,{x:34,y:26}),e(Je,{x:56,y:14,c:ue})),receiving:()=>e("g",null,e(Je,{x:8,y:14}),e(Gn,{x:34,y:26}),e(vt,{x:58,y:12,c:ue})),tohome:()=>e("g",null,e(vt,{x:6,y:12,c:ue}),e(Tt,{x:26,y:26,w:14}),e("path",{d:"M46 25l15-13 15 13M50 23v18h22V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ee}),e(U,{d:"M61 41v-9"})),throughhome:()=>e("g",null,e(vt,{x:3,y:12,c:ue}),e(Tt,{x:22,y:26,w:8}),e("path",{d:"M33 25l11-10 11 10M36 23v15h16V23",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ee}),e(Tt,{x:56,y:26,w:8}),e(lo,{x:74,y:26,r:7.5})),todevice:()=>e("g",null,e(vt,{x:12,y:12,c:ue}),e(Tt,{x:34,y:26}),e(Je,{x:56,y:14})),tunnel:()=>e("g",null,e(vt,{x:6,y:12}),e(Q,{x:26,y:19,w:32,h:14,r:7,o:.12,c:ze}),e(U,{d:"M30 26h24",dash:"3 4",c:ze}),e(Je,{x:62,y:14})),mesh:()=>e("g",null,e(U,{d:"M42 12L18 38M42 12l24 26M18 38h48",c:ue}),e("circle",{cx:"42",cy:"12",r:"7",fill:"currentColor",className:ee}),e("circle",{cx:"18",cy:"38",r:"7",fill:"currentColor",className:ee}),e("circle",{cx:"66",cy:"38",r:"7",fill:"currentColor",className:ee})),quarantine:()=>e("g",null,e(Ca,{x:30,y:9,c:"text-red-500"}),e(Q,{x:20,y:4,w:44,h:44,r:5,o:.04,c:ue}),e(U,{d:"M31 4v44M42 4v44M53 4v44",c:ue})),trashed:()=>e("g",null,e(Ca,{x:32,y:3,w:20,h:20,c:ue}),e(U,{d:"M24 21h36",c:"text-red-500",w:2.2}),e("path",{d:"M27 25h30l-2.2 19a3 3 0 0 1-3 2.6H32.2a3 3 0 0 1-3-2.6z",fill:"currentColor","fill-opacity":".18",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:"text-red-500"}),e(U,{d:"M37 30.5l.8 10M47 30.5l-.8 10",c:"text-red-500"})),report:()=>e("g",null,e(Ca,{x:16,y:9,c:ue}),e("path",{d:"M50 33v-9a9 9 0 0 1 18 0v9l3 4H47z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e(U,{d:"M57 41.5a2.5 2.5 0 0 0 4 0"})),key:()=>e(Wp,{x:29,y:24}),askkey:()=>e("g",null,e(Q,{x:12,y:16,w:60,h:20,r:5,o:.1}),e("circle",{cx:"23",cy:"26",r:"2.2",fill:"currentColor",className:ee}),e("circle",{cx:"32",cy:"26",r:"2.2",fill:"currentColor",className:ee}),e("circle",{cx:"41",cy:"26",r:"2.2",fill:"currentColor",className:ee}),e(U,{d:"M50 21v10"})),unlocked:()=>e("g",null,e(Q,{x:24,y:24,w:36,h:23,r:5}),e(U,{d:"M31 24v-8a10 10 0 0 1 19-4",w:2.2}),e("circle",{cx:"42",cy:"35.5",r:"3",fill:"currentColor",className:ee})),webpage:()=>e("g",null,e(Q,{x:12,y:6,w:60,h:40,r:4,o:.08}),e(U,{d:"M12 15h60M18 10.5h1M23 10.5h1"}),e(Q,{x:19,y:21,w:18,h:18,r:2}),e(U,{d:"M43 23h22M43 30h22M43 37h14"})),writing:()=>e("g",null,e(Q,{x:12,y:6,w:60,h:40,r:4,o:.08}),e(U,{d:"M12 15h60M20 23h24M20 30h16"}),e("path",{d:"M42 39l2-7 16-16 5 5-16 16z",fill:"currentColor","fill-opacity":".25",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee})),passon:()=>e("g",null,e(lo,{x:13,y:26}),e(Tt,{x:24,y:26,w:8}),e(Q,{x:35,y:16,w:14,h:20,r:3,o:.35}),e(Tt,{x:52,y:26,w:8}),e(Q,{x:63,y:18,w:17,h:16,r:3,c:ue})),phone:()=>e("g",null,e(vt,{x:26,y:3,o:.12}),e(vt,{x:26,y:3}),e(vt,{x:46,y:18,c:ue})),appwindows:()=>e("g",null,e(Q,{x:8,y:6,w:30,h:24,r:3}),e(U,{d:"M8 12h30"}),e(Q,{x:44,y:12,w:30,h:24,r:3}),e(U,{d:"M44 18h30"}),e(Q,{x:22,y:26,w:30,h:20,r:3,o:.35}),e(U,{d:"M22 32h30"})),fullscreen:()=>e("g",null,e(Q,{x:12,y:6,w:60,h:40,r:4,o:.1}),e(U,{d:"M20 20v-6h7M57 14h7v6M64 32v6h-7M27 38h-7v-6",w:2.2})),shop:()=>e("g",null,e("path",{d:"M24 17h36l3 28H21z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e(U,{d:"M33 22v-7a9 9 0 0 1 18 0v7"}),e("path",{d:"M38 28l10 5.5-10 5.5z",fill:"currentColor",className:ze})),lampsauto:()=>e("g",null,e(Q,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map((t,a)=>e("circle",{key:t,cx:t,cy:"26",r:"4",fill:"currentColor",className:a===1?ee:a===3?ue:ze}))),lampson:()=>e("g",null,e(Q,{x:12,y:10,w:60,h:32,r:5,o:.08}),[24,36,48,60].map(t=>e("circle",{key:t,cx:t,cy:"26",r:"4",fill:"currentColor",className:ze}))),lampsoff:()=>e("g",null,e(Q,{x:12,y:10,w:60,h:32,r:5,o:.08,c:ue}),[24,36,48,60].map(t=>e("circle",{key:t,cx:t,cy:"26",r:"4",stroke:"currentColor","stroke-width":"1.6",className:ue}))),camera:()=>e(or,{x:27,y:12}),cameramotion:()=>e("g",null,e(or,{x:8,y:12}),e("circle",{cx:"60",cy:"14",r:"4",fill:"currentColor",className:ze}),e(U,{d:"M60 19v12M60 31l-5 9M60 31l6 8M52 25l8-3 7 4",c:ze,w:2.2})),cameraalways:()=>e("g",null,e(or,{x:8,y:12}),e(Hl,{x:61,y:26,r:12})),cameraoff:()=>e("g",null,e(or,{x:27,y:12,c:ue}),e(U,{d:"M22 44L62 8",c:"text-red-500",w:2.2})),television:()=>e("g",null,e(Q,{x:14,y:8,w:56,h:33,r:4,o:.12}),e("path",{d:"M37 17.5l12 7-12 7z",fill:"currentColor",className:ee}),e(U,{d:"M31 46h22",w:2.2})),playlist:()=>e("g",null,e(Ca,{x:26,y:6,w:32,h:40,o:.1}),e(U,{d:"M39 20h13M39 28h13M39 36h9"}),e("path",{d:"M31 17.5l4 2.5-4 2.5zM31 25.5l4 2.5-4 2.5zM31 33.5l4 2.5-4 2.5z",fill:"currentColor",className:ee})),aerial:()=>e("g",null,e(qn,{x:42,y:14}),e(U,{d:"M42 19v26M32 45l10-22 10 22M36 36h12",w:2})),nightly:()=>e("g",null,e("path",{d:"M50 36a18 18 0 1 1-10-29 15 15 0 0 0 10 29z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e(U,{d:"M60 10v6M57 13h6M66 24v4M64 26h4"})),hourly:()=>e(Hl,{x:42,y:26,r:19}),weekly:()=>e("g",null,e(Q,{x:16,y:9,w:52,h:37,r:5,o:.1}),e(U,{d:"M16 19h52M28 5v8M56 5v8"}),[0,1,2,3].map(t=>e("circle",{key:t,cx:26+t*11,cy:"27",r:"2",fill:"currentColor",className:ue})),e("circle",{cx:"59",cy:"37",r:"4",fill:"currentColor",className:ee})),byhand:()=>e("g",null,e("circle",{cx:"42",cy:"26",r:"19",fill:"currentColor","fill-opacity":".15",stroke:"currentColor","stroke-width":"1.8",className:ee}),e("path",{d:"M36 17l15 9-15 9z",fill:"currentColor",className:ee})),photo:()=>e("g",null,e(Q,{x:22,y:5,w:48,h:34,r:4,o:.08,c:ue}),e(Q,{x:14,y:12,w:48,h:34,r:4}),e("circle",{cx:"25",cy:"22",r:"3.5",fill:"currentColor",className:ee}),e(U,{d:"M16 41l13-12 9 8 9-10 13 13"})),music:()=>e("g",null,e(U,{d:"M33 38V12l24-6v26",w:2.2}),e(U,{d:"M33 19l24-6"}),e("circle",{cx:"27",cy:"38",r:"6",fill:"currentColor",className:ee}),e("circle",{cx:"51",cy:"32",r:"6",fill:"currentColor",className:ee})),chat:()=>e("g",null,e("path",{d:"M14 8h34a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H27l-8 7v-7h-5a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e("path",{d:"M58 20h11a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-3v6l-7-6H45a5 5 0 0 1-5-4",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round",className:ue}),e(U,{d:"M19 17h24M19 23h15"})),gamepad:()=>e("g",null,e("path",{d:"M27 14h30c10 0 15 8 15 18 0 8-8 9-12 3l-3-4H27l-3 4c-4 6-12 5-12-3 0-10 5-18 15-18z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee}),e(U,{d:"M28 18v9M23.5 22.5h9",w:2.2}),e("circle",{cx:"54",cy:"20",r:"2.2",fill:"currentColor",className:ee}),e("circle",{cx:"60",cy:"25",r:"2.2",fill:"currentColor",className:ee})),document:()=>e("g",null,e(Ca,{x:38,y:6,w:28,h:36,c:ue,o:.08}),e(Ca,{x:20,y:10,w:28,h:36}),e(U,{d:"M26 25h16M26 32h16M26 39h9"})),download:()=>e("g",null,e(U,{d:"M42 5v24M32 20l10 10 10-10",w:2.4}),e("path",{d:"M18 32v7a6 6 0 0 0 6 6h36a6 6 0 0 0 6-6v-7",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round",fill:"currentColor","fill-opacity":".12",className:ee})),person:()=>e("g",null,e("circle",{cx:"42",cy:"16",r:"9",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8",className:ee}),e("path",{d:"M24 46c0-10 8-16 18-16s18 6 18 16z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round",className:ee})),graphics:()=>e("g",null,e(Q,{x:14,y:12,w:58,h:26,r:4,o:.12}),e(U,{d:"M10 7v38M22 38v5M29 38v5M36 38v5"}),e("circle",{cx:"33",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:ee}),e("circle",{cx:"56",cy:"25",r:"8",stroke:"currentColor","stroke-width":"1.8",fill:"currentColor","fill-opacity":".2",className:ee})),branches:()=>e("g",null,e(U,{d:"M26 14v24M26 32c0-8 30-4 30-14",w:2}),e("circle",{cx:"26",cy:"10",r:"5",fill:"currentColor",className:ee}),e("circle",{cx:"26",cy:"42",r:"5",fill:"currentColor",className:ee}),e("circle",{cx:"56",cy:"13",r:"5",fill:"currentColor",className:ze}))},Gp=Object.keys(Wl),Vp=({name:t,width:a=84,className:o=""})=>{let r=Wl[t];return r?e("svg",{width:a,height:a*52/84,viewBox:"0 0 84 52",fill:"none","aria-hidden":"true","data-drawing":t,className:`shrink-0 ${o}`},r()):null},Sa=16,Kn=38,ql=(t,a,{drives:o,parity:r=0,copies:n})=>n==="all"?t>0:n?t%n!==0:((o-1-a-t)%o+o)%o<r,Jn=({drives:t,parity:a=0,copies:o,how:r,max:n=r==="chain"?5:6,label:s,className:i=""})=>{let c=Math.max(1,t||1),l=c>n?n-1:c,d=a&&!o?c-l:0,p=c>l?`+ ${c-l}`:"",m=r==="chain"?11:r==="apart"?9:4,u=l*Sa+(l-1)*m+(p?24:0);return e("svg",{width:u,height:Kn,viewBox:`0 0 ${u} ${Kn}`,fill:"none",role:s?"img":void 0,"aria-label":s,"aria-hidden":s?void 0:"true","data-drives":c,"data-how":r||void 0,className:`shrink-0 max-w-full ${i}`},Array.from({length:l},(f,x)=>{let y=x*(Sa+m);return e("g",{key:x},e("rect",{x:y+.75,y:"0.75",width:Sa-1.5,height:Kn-1.5,rx:"3.5",stroke:"currentColor","stroke-width":"1.3",className:"text-gray-400 dark:text-gray-500"}),[0,1,2,3].map(g=>{let M=ql(d+x,g,{drives:c,parity:a,copies:o});return e("rect",{key:g,x:y+3.5,y:4+g*8,width:Sa-7,height:"6",rx:"1.5",fill:"currentColor","data-block":M?"safe":"data",className:M?Hp:ee})}),r==="chain"&&x<l-1&&e("path",{d:`M${y+Sa+2} 19h6.5M${y+Sa+6} 16l3 3-3 3`,stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round",className:ee}))}),p&&e("text",{x:u-22,y:"23","font-size":"11","font-weight":"600",fill:"currentColor",className:"text-gray-500 dark:text-gray-400"},p))},Xn=({data:t="Your data",safe:a="Protection",className:o=""})=>e("p",{className:`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300 ${o}`},[[t,"bg-blue-500"],[a,Yn]].map(([r,n])=>e("span",{key:r,className:"inline-flex items-center gap-1.5"},e("i",{className:`w-2.5 h-2.5 rounded-[3px] ${n}`}),r))),rr=Vp;var nr={use:"bg-blue-500",safe:Yn,idle:"bg-gray-300 dark:bg-white/20"},Kp=({parts:t,label:a,note:o,className:r=""})=>{let n=t.filter(Boolean),s=n.reduce((i,c)=>i+Math.max(0,c.value||0),0);return e("div",{className:`min-w-0 ${r}`},e("div",{className:"flex h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-white/10",role:"img","aria-label":`${a?`${a}: `:""}${n.map(i=>`${i.label} ${i.text}`).join(", ")}`},s>0&&n.map(i=>i.value>0?e("div",{key:i.id||i.label,"data-part":i.tone,className:`${nr[i.tone]||nr.idle} transition-[width] duration-300 motion-reduce:transition-none`,style:{width:`${i.value/s*100}%`}}):null)),e("div",{className:"flex flex-wrap gap-x-4 mt-1.5 text-xs text-gray-600 dark:text-gray-300","aria-hidden":"true"},n.map(i=>e("span",{key:i.id||i.label,title:i.title,className:"whitespace-nowrap"},e("i",{className:`inline-block w-2 h-2 rounded-full mr-1.5 ${nr[i.tone]||nr.idle}`}),i.label," ",e("b",{className:"font-semibold tabular-nums"},i.text))),o&&e("span",{className:"text-gray-500 dark:text-gray-400"},o)))},Zn=Kp;var Yp={2:"++",1:"+",0:"o","-1":"\u2212","-2":"\u2212\u2212"},Jp={2:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",1:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",0:"bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300","-1":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300","-2":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"},Gl=["very fast","fast","normal","slower","slow"],Vl=(t,a)=>(a||Gl)[2-t],Qn=({level:t,words:a,label:o,title:r,className:n=""})=>{let s=Vl(t,a),i=o?`${o}: ${s}`:s;return e("span",{role:"img","aria-label":r?`${i}. ${r}`:i,title:r?`${i}. ${r}`:i,"data-level":t,className:`inline-grid place-items-center w-7 h-[1.125rem] rounded-full text-xs font-bold leading-none tracking-tight select-none ${Jp[t]} ${n}`},Yp[t])},Xp=({items:t,words:a,className:o=""})=>e("span",{className:`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${o}`},t.filter(Boolean).map(r=>e("span",{key:r.label,className:"inline-flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 dark:text-gray-300"},e("span",{"aria-hidden":"true"},r.label),e(Qn,{level:r.level,words:a,label:r.label,title:r.title})))),sr=({words:t,lead:a,className:o=""})=>e("p",{className:`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 ${o}`},a&&e("span",null,a),[2,1,0,-1,-2].map(r=>e(w,{key:r},e("span",{className:"inline-flex items-center gap-1 whitespace-nowrap"},e(Qn,{level:r,words:t}),e("span",{"aria-hidden":"true"},Vl(r,t)))))),ir=Xp;var lr=async t=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let o=document.execCommand("copy");return document.body.removeChild(a),o}catch{return!1}},Zp=({label:t,value:a,className:o="",copyLabel:r="Copy",copiedLabel:n="Copied",failedLabel:s="Press Ctrl+C"})=>{let[i,c]=k(""),l=j(null);B(()=>()=>clearTimeout(l.current),[]);let d=$t(async p=>{p.preventDefault(),p.stopPropagation();let m=await lr(a);c(m?"copied":"failed"),clearTimeout(l.current),l.current=setTimeout(()=>c(""),m?1500:2500)},[a]);return a?e("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${o}`},t&&e("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},t),e("button",{type:"button",onClick:d,title:r,className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),e("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto ${i==="failed"?"":"sr-only"} transition-opacity ${i?"opacity-100":"opacity-0"} ${i==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},i==="failed"?s:i==="copied"?n:""),e(F,{variant:"secondary",size:"xs",iconOnly:!0,icon:i==="copied"?"check":"copy",onClick:d,"aria-label":r,title:i==="copied"?n:r},r)):null},cr=Zp;function em(t,a){for(var o in a)t[o]=a[o];return t}function Kl(t,a){for(var o in t)if(o!=="__source"&&!(o in a))return!0;for(var r in a)if(r!=="__source"&&t[r]!==a[r])return!0;return!1}function Yl(t,a){this.props=t,this.context=a}(Yl.prototype=new dt).isPureReactComponent=!0,Yl.prototype.shouldComponentUpdate=function(t,a){return Kl(this.props,t)||Kl(this.state,a)};var Jl=le.__b;le.__b=function(t){t.type&&t.type.__f&&t.ref&&(t.props.ref=t.ref,t.ref=null),Jl&&Jl(t)};var Xh=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var tm=le.__e;le.__e=function(t,a,o,r){if(t.then){for(var n,s=a;s=s.__;)if((n=s.__c)&&n.__c)return a.__e==null&&(a.__e=o.__e,a.__k=o.__k||[]),n.__c(t,a)}tm(t,a,o,r)};var Xl=le.unmount;function oc(t,a,o){return t&&(t.__c&&t.__c.__H&&(t.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),t.__c.__H=null),(t=em({},t)).__c!=null&&(t.__c.__P===o&&(t.__c.__P=a),t.__c.__e=!0,t.__c=null),t.__k=t.__k&&t.__k.map(function(r){return oc(r,a,o)})),t}function rc(t,a,o){return t&&o&&(t.__v=null,t.__k=t.__k&&t.__k.map(function(r){return rc(r,a,o)}),t.__c&&t.__c.__P===a&&(t.__e&&o.appendChild(t.__e),t.__c.__e=!0,t.__c.__P=o)),t}function es(){this.__u=0,this.o=null,this.__b=null}function nc(t){var a=t.__&&t.__.__c;return a&&a.__a&&a.__a(t)}function dr(){this.i=null,this.l=null}le.unmount=function(t){var a=t.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&t.__u&&(t.type=null),Xl&&Xl(t)},(es.prototype=new dt).__c=function(t,a){var o=a.__c,r=this;r.o==null&&(r.o=[]),r.o.push(o);var n=nc(r.__v),s=!1,i=function(){s||r.__z||(s=!0,o.__R=null,n?n(l):l())};o.__R=i;var c=o.__P;o.__P=null;var l=function(){if(!--r.__u){if(r.state.__a){var d=r.state.__a;r.__v.__k[0]=rc(d,d.__c.__P,d.__c.__O)}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=c,p.forceUpdate()}};r.__u++||32&a.__u||r.setState({__a:r.__b=r.__v.__k[0]}),t.then(i,i)},es.prototype.componentWillUnmount=function(){this.o=[]},es.prototype.render=function(t,a){if(this.__b){if(this.__v.__k){var o=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=oc(this.__b,o,r.__O=r.__P)}this.__b=null}var n=a.__a&&e(w,null,t.fallback);return n&&(n.__u&=-33),[e(w,null,a.__a?null:t.children),n]};var Zl=function(t,a,o){if(++o[1]===o[0]&&t.l.delete(a),t.props.revealOrder&&(t.props.revealOrder[0]!=="t"||!t.l.size))for(o=t.i;o;){for(;o.length>3;)o.pop()();if(o[1]<o[0])break;t.i=o=o[2]}};function am(t){return this.getChildContext=function(){return t.context},t.children}function om(t){var a=this,o=t.h;if(a.componentWillUnmount=function(){Gt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==o&&a.componentWillUnmount(),!a.v){for(var r=a.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;a.h=o,a.v={nodeType:1,parentNode:o,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},namespaceURI:o.namespaceURI,insertBefore:function(n,s){this.childNodes.push(n),a.h.insertBefore(n,s)},removeChild:function(n){this.childNodes.splice(this.childNodes.indexOf(n)>>>1,1),a.h.removeChild(n)}}}Gt(e(am,{context:a.context},t.__v),a.v)}function sc(t,a){var o=e(om,{__v:t,h:a});return o.containerInfo=a,o}(dr.prototype=new dt).__a=function(t){var a=this,o=nc(a.__v),r=a.l.get(t);return r[0]++,function(n){var s=function(){a.props.revealOrder?(r.push(n),Zl(a,t,r)):n()};o?o(s):s()}},dr.prototype.render=function(t){this.i=null,this.l=new Map;var a=Rt(t.children);t.revealOrder&&t.revealOrder[0]==="b"&&a.reverse();for(var o=a.length;o--;)this.l.set(a[o],this.i=[1,0,this.i]);return t.children},dr.prototype.componentDidUpdate=dr.prototype.componentDidMount=function(){var t=this;this.l.forEach(function(a,o){Zl(t,o,a)})};var rm=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,nm=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,sm=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,im=/[A-Z0-9]/g,lm=typeof document<"u",cm=function(t){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(t)};dt.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(dt.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(a){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:a})}})});var Ql=le.event;le.event=function(t){return Ql&&(t=Ql(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var ic,dm={configurable:!0,get:function(){return this.class}},ec=le.vnode;le.vnode=function(t){typeof t.type=="string"&&function(a){var o=a.props,r=a.type,n={},s=r.indexOf("-")==-1;for(var i in o){var c=o[i];if(!(i==="value"&&"defaultValue"in o&&c==null||lm&&i==="children"&&r==="noscript"||i==="class"||i==="className")){var l=i.toLowerCase();i==="defaultValue"&&"value"in o&&o.value==null?i="value":i==="download"&&c===!0?c="":l==="translate"&&c==="no"?c=!1:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?i="ondblclick":l!=="onchange"||r!=="input"&&r!=="textarea"||cm(o.type)?l==="onfocus"?i="onfocusin":l==="onblur"?i="onfocusout":sm.test(i)&&(i=l):l=i="oninput":s&&nm.test(i)?i=i.replace(im,"-$&").toLowerCase():c===null&&(c=void 0),l==="oninput"&&n[i=l]&&(i="oninputCapture"),n[i]=c}}r=="select"&&(n.multiple&&Array.isArray(n.value)&&(n.value=Rt(o.children).forEach(function(d){d.props.selected=n.value.indexOf(d.props.value)!=-1})),n.defaultValue!=null&&(n.value=Rt(o.children).forEach(function(d){d.props.selected=n.multiple?n.defaultValue.indexOf(d.props.value)!=-1:n.defaultValue==d.props.value}))),o.class&&!o.className?(n.class=o.class,Object.defineProperty(n,"className",dm)):o.className&&(n.class=n.className=o.className),a.props=n}(t),t.$$typeof=rm,ec&&ec(t)};var tc=le.__r;le.__r=function(t){tc&&tc(t),ic=t.__c};var ac=le.diffed;le.diffed=function(t){ac&&ac(t);var a=t.props,o=t.__e;o!=null&&t.type==="textarea"&&"value"in a&&a.value!==o.value&&(o.value=a.value==null?"":a.value),ic=null};var je="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",Ae="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",Et="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var um=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,co=t=>String(t).padStart(2,"0"),pm=()=>{let t=new Date;return`${co(t.getHours())}:${co(t.getMinutes())}`},mm=({anchor:t,open:a,onClose:o,children:r,width:n=288})=>{let s=j(null),[i,c]=k(null);if(Re(()=>{if(!a)return;let d=()=>{if(!t.current)return;if(um()){c({sheet:!0});return}let u=t.current.getBoundingClientRect(),f=s.current?s.current.offsetHeight:320,x=Math.min(Math.max(8,u.left),window.innerWidth-n-8),y=u.bottom+6,g=y+f>window.innerHeight-8&&u.top-f-6>8?u.top-f-6:y;c({top:g,left:x})};d();let p=requestAnimationFrame(d),m=u=>{s.current&&u.target instanceof Node&&s.current.contains(u.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(p),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,t,n]),B(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||t.current&&t.current.contains(m.target)||o()},p=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",p,!0)}},[a,o,t]),!a)return null;let l=i&&i.sheet;return sc(e(w,null,l&&e("div",{className:"fixed inset-0 z-[69] bg-black/30"}),e("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${l?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:l?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:n}},r)),document.body)},Ue=40,gm=5,lc=5,cc=({count:t,step:a=1,value:o,fallback:r,onPick:n,label:s})=>{let i=j(null),[c,l]=k(0),d=j(null),p=j(null),m=Math.floor(lc/2)*t,u=y=>(y%t+t)%t;Re(()=>{let y=(m+(o??r))*Ue;i.current.scrollTop=y,l(y),p.current=o??r},[]),B(()=>{let y=i.current;o==null||u(Math.round(y.scrollTop/Ue))===o||y.scrollTo({top:(m+o)*Ue,behavior:"smooth"})},[o]),B(()=>()=>clearTimeout(d.current),[]);let f=()=>{let y=i.current;l(y.scrollTop);let g=u(Math.round(y.scrollTop/Ue));p.current!==g&&(p.current=g,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let M=Math.round(y.scrollTop/Ue),v=u(M);M!==m+v&&(y.scrollTop=(m+v)*Ue),v!==o&&n(v)},150)},x=[];for(let y=0;y<t*lc;y++){let g=(y*Ue-c)/Ue,M=Math.min(Math.abs(g),3);x.push(e("div",{key:y,onClick:()=>i.current.scrollTo({top:y*Ue,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${M<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Ue}px`,fontSize:M<.5?"22px":"19px",opacity:1-M*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-g*20))}deg)`}},co(u(y)*a)))}return e("div",{className:"relative flex-1"},e("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),e("div",{className:"relative"},e("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Ue}px`,height:`${Ue}px`}}),e("div",{ref:i,onScroll:f,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:y=>{(y.key==="ArrowDown"||y.key==="ArrowUp")&&(y.preventDefault(),i.current.scrollBy({top:y.key==="ArrowDown"?Ue:-Ue,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Ue*gm}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},e("div",{style:{height:`${2*Ue}px`}}),x,e("div",{style:{height:`${2*Ue}px`}}))))},ts="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",fm={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},bm=({value:t,onChange:a,step:o=5,start:r="07:00",placeholder:n="--:--",clearable:s=!0,disabled:i,className:c="",label:l="Time",text:d})=>{let p={...fm,...d},m=60%o===0&&o>0?o:5,u=j(null),[f,x]=k(!1),[y,g]=k(""),[M,v]=t?t.split(":").map(Number):[null,null],[A,C]=r.split(":").map(Number);B(()=>{f&&g(t||"")},[f,t]);let E=(Y,ae,N)=>{a(`${co(Y)}:${co(ae)}`),N&&x(!1)},G=()=>{let Y=y.trim().replace(/[.,]/,":"),ae=/^(\d{1,2})(?::?(\d{2}))?$/.exec(Y);if(!ae)return;let N=Number(ae[1]),K=Number(ae[2]||0);N<24&&K<60&&E(N,K,!0)};return e(w,null,e("button",{ref:u,type:"button",onClick:()=>x(!f),disabled:i,"aria-label":l,"aria-haspopup":"dialog","aria-expanded":f,className:`${je} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${c}`},e("span",{className:`truncate tabular-nums ${t?"":"text-gray-400 dark:text-gray-500"}`},t||n),e(L,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),e(mm,{anchor:u,open:f,onClose:()=>x(!1),width:300},e("div",{className:"flex items-center gap-2 mb-2"},e("input",{className:`${je} text-center text-base font-semibold tabular-nums`,value:y,inputMode:"numeric",placeholder:"HH:MM","aria-label":p.type,onInput:Y=>g(Y.currentTarget.value),onKeyDown:Y=>{Y.key==="Enter"&&(Y.preventDefault(),G())},onBlur:G}),e("button",{type:"button",className:`${ts} whitespace-nowrap`,onClick:()=>{let[Y,ae]=pm().split(":").map(Number);E(Y,ae,!0)}},p.now)),e("div",{className:"flex items-center gap-1 px-2"},e(cc,{count:24,value:M,fallback:A||0,label:p.hour,onPick:Y=>E(Y,v??0,!1)}),e("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),e(cc,{key:m,count:60/m,step:m,value:v==null?null:Math.round(v/m)%(60/m),fallback:Math.round((C||0)/m)%(60/m),label:p.minute,onPick:Y=>E(M??(A||0),Y*m,!1)})),e("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&t?e("button",{type:"button",className:ts,onClick:()=>{a(""),x(!1)}},p.clear):e("span",null),e("button",{type:"button",className:ts,onClick:()=>x(!1)},p.done))))},ur=bm;var dc={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},as=({message:t,size:a=16,className:o=""})=>e("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${o}`},e("div",{className:`inline-block ${dc[a]||dc[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),t&&e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},t)),pr=({icon:t="info",picture:a,title:o,action:r,children:n,className:s=""})=>e("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${s}`},a||e(L,{icon:t,size:22,className:"text-gray-400"}),o&&e("p",{className:"text-base font-semibold text-gray-900 dark:text-white"},o),o?e("div",{className:"max-w-md"},n):n,r&&e("div",{className:"mt-1.5"},r)),uc={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},hm={info:"info",success:"success",warning:"warning",error:"error"},ea=({tone:t="info",icon:a,title:o,children:r,className:n="",onClose:s})=>e("div",{role:t==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${uc[t]||uc.info} ${n}`},e(L,{icon:a||hm[t]||"info",size:16,className:"shrink-0 mt-0.5"}),e("div",{className:"min-w-0 flex-1"},o&&e("div",{className:"font-semibold"},o),r),s&&e("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},e(L,{icon:"close",size:16}))),ta=({value:t,tone:a="bg-blue-500",className:o=""})=>e("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,t))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${o}`},e("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,t*100))}%`}}));var pc=t=>{if(!t||t<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],o=t,r=0;for(;o>=1024&&r<a.length-1;)o/=1024,r+=1;return`${o>=10||r===0?Math.round(o):o.toFixed(1)} ${a[r]}`},os=t=>{if(!t)return"0 B";let a=["B","KB","MB","GB","TB","PB"],o=t,r=0;for(;o>=1024&&r<a.length-1;)o/=1024,r+=1;return`${o>=10||r===0?Math.round(o):o.toFixed(1)} ${a[r]}`},xm=t=>t>=90?"red":t>=70?"amber":"green",ym={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},wm=t=>Math.max(0,Math.min(100,Number(t)||0)),mc=({children:t,thin:a})=>e("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},t),vm=({label:t,items:a,peak:o})=>{let r=n=>n>0&&o>0?Math.max(2,Math.min(100,n/o*100)):0;return e("div",{className:`${et} min-w-0 px-2.5 py-2`},e("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},t),a.map(n=>e("div",{key:n.key,className:"mt-1.5"},e("div",{className:"flex items-baseline justify-between gap-1"},e("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},n.key),e("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},n.text??(n.value==null?"\u2014":pc(n.value)))),e("div",{className:"mt-0.5"},e(mc,{thin:!0},e("div",{className:`h-full rounded-full transition-[width] duration-500 ${n.tone||"bg-blue-500"}`,style:{width:`${r(n.value)}%`}}))))))},km=t=>{if(t)try{let a=localStorage.getItem(t);return a===null?void 0:a==="1"}catch{return}},Nm=({title:t="Host",badge:a,rings:o=[],rates:r=[],bars:n=[],loading:s=!1,error:i,open:c,defaultOpen:l=!1,onOpenChange:d,storageKey:p,glass:m=!1,className:u="fixed bottom-4 right-4 z-40"})=>{let[f,x]=k(()=>km(p)??l),y=c??f,g=C=>{if(x(C),p)try{localStorage.setItem(p,C?"1":"0")}catch{}d&&d(C)},M=j({});B(()=>{y||(M.current={})},[y]);let v=`panel ${m?"panel-glass":""}`;if(!y)return e("button",{type:"button",onClick:()=>g(!0),title:`Show ${t} statistics`,"aria-label":`Show ${t} statistics`,className:`${u} h-11 w-11 rounded-2xl shadow-lg ${v} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},e(L,{icon:"trend",size:18}));r.forEach(C=>{let E=Math.max(0,...C.items.map(G=>Number(G.value)||0));M.current[C.label]=Math.max(M.current[C.label]||0,E)});let A=!s&&!i;return e("div",{className:`${u} w-72 rounded-2xl shadow-xl ${v}`,role:"region","aria-label":`${t} statistics`},e("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},e("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},t),e("div",{className:"flex items-center gap-2"},A&&a&&e("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),e("button",{type:"button",onClick:()=>g(!1),title:"Hide","aria-label":`Hide ${t} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},e(L,{icon:"close",size:16})))),e("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&e("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&e("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),A&&e(w,null,o.length>0&&e("div",{className:`grid gap-2 py-1 ${o.length>=3?"grid-cols-3":o.length===2?"grid-cols-2":"grid-cols-1"}`},o.slice(0,3).map(C=>e(st,{key:C.label,...C}))),r.length>0&&e("div",{className:`mt-2 grid gap-2 ${r.length>1?"grid-cols-2":"grid-cols-1"}`},r.map(C=>e(vm,{key:C.label,...C,peak:M.current[C.label]}))),n.length>0&&e("div",{className:"mt-3"},n.map(C=>{let E=wm(C.pct);return e("div",{key:C.label,className:"mt-2 first:mt-0"},e("div",{className:"flex items-baseline justify-between gap-2"},e("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:C.title||C.label},C.label),C.detail&&e("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},C.detail)),e(mc,null,e("div",{className:`h-full rounded-full transition-[width] duration-500 ${ym[xm(E)]}`,style:{width:`${E}%`}})))})))))},rs=Nm;function ns({accentKey:t="accentColor",darkKey:a="darkMode",glassKey:o="surfaceGlass",defaultAccent:r=ga,defaultGlass:n=!1,menuKey:s,defaultMenu:i=Ha}={}){let[c,l]=k(()=>tn(a)),[d,p]=k(()=>en(t,r)),[m,u]=k(()=>{try{if(localStorage.getItem(o)===null)return n}catch{return n}return an(o)});B(()=>{Jr(c),He(a,c)},[c,a]),B(()=>{Ua(d,r),He(t,d)},[d,t,r]),B(()=>{Xr(m),He(o,m)},[m,o]);let[f,x]=k(()=>s?Qr(s,i):"");return B(()=>{s&&(Zr(f),He(s,f))},[f,s]),{dark:c,setDark:l,accent:d,setAccent:p,glass:m,setGlass:u,...s?{menu:f,setMenu:x}:null}}function ss({key:t="wallpaper",pictureKey:a="wallpaperPicture",label:o="Your picture"}={}){let[r,n]=k(()=>Bi(t)),[s,i]=k(()=>zi(a)),c=j(null),l=m=>{n(m),He(t,m)},d=async m=>{try{let u=await Fi(m);i(u),l("custom"),sn(a,u)||we("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(u){we(u&&u.message||"The picture could not be used.","info")}},p=r==="custom"&&!s?Ka:r;return{id:p,current:Do(p,s,o),set:l,custom:s,customLabel:o,choose:()=>{c.current&&c.current.click()},drop:()=>{i(null),sn(a,null),r==="custom"&&l(Ka)},input:e("input",{ref:c,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let u=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",u&&d(u)}})}}var Mm=t=>{try{return localStorage.getItem(t)==="desktop"?"desktop":"classic"}catch{return"classic"}};function is({key:t="uiLayout",minWidth:a=1024}={}){let o=`(min-width: ${a}px)`,r=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(o).matches,[n,s]=k(()=>Mm(t)),[i,c]=k(r);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(o),p=()=>c(d.matches);return p(),d.addEventListener?d.addEventListener("change",p):d.addListener(p),()=>d.removeEventListener?d.removeEventListener("change",p):d.removeListener(p)},[o]),{current:n,set:d=>{let p=d==="desktop"?"desktop":"classic";s(p),He(t,p)},available:i}}function ls(t,a,o=!0,r=void 0){let n=j(t);n.current=t;let s=j(null),i=j(0),c=j(!1),l=j(null),d=j(!1);B(()=>{let p=++i.current,m=()=>i.current===p,u=()=>typeof document>"u"||!document.hidden,f=()=>{s.current&&(clearTimeout(s.current),s.current=null)},x=async()=>{if(m()){if(c.current){d.current=!0;return}c.current=!0;try{await n.current()}finally{c.current=!1}if(!m()){d.current&&l.current&&(d.current=!1,l.current());return}d.current=!1,o&&(f(),u()&&(s.current=setTimeout(x,a)))}};l.current=x,f(),x();let y=()=>{if(m()){if(document.hidden){f();return}o&&!c.current&&(f(),x())}};return typeof document<"u"&&document.addEventListener("visibilitychange",y),()=>{m()&&(i.current+=1),f(),typeof document<"u"&&document.removeEventListener("visibilitychange",y)}},[a,o,r])}var _m=new URLSearchParams(location.search),ds=Number(_m.get("seed"))||Math.floor(Math.random()*1e6),cs=ds>>>0,it=()=>{cs=cs+1831565813>>>0;let t=cs;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296},se=(t,a)=>Math.floor(it()*(a-t+1))+t,oa=t=>t[Math.floor(it()*t.length)],ra=(t,a)=>[...t].sort(()=>it()-.5).slice(0,a),us=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],gc=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],Cm=["Designer","Developer","Product lead","Writer","Researcher","Support"],Sm=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],$m=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],Am=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],Tm=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],ps=()=>oa(us),kt=()=>oa(gc),ms=()=>oa(Sm),gs=()=>`${se(1,9)}.${se(0,20)}.${se(0,99)}`,mr=(t=3,a=97)=>se(t,a)/100,gr=(t,a=5)=>`${t}-${String(se(0,10**a-1)).padStart(a,"0")}`,fc=t=>`${t.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,fs=()=>Array.from({length:32},()=>se(0,15).toString(16)).join(""),fr=()=>`${se(1,28)} ${oa(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,bs=()=>({name:`Project ${ps()}`,owner:kt(),members:se(4,24),city:ms(),id:gr("PRJ",4),created:fr(),progress:mr(20,90),budget:mr(30,95),storage:mr(10,80),happiness:mr(60,98)}),br=t=>ra(gc,t).map(a=>{let o=it(),r=o<.55?"success":o<.8?"warning":"default";return{name:a,role:oa(Cm),status:r,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[r]}}),hs=t=>ra($m,t).map(a=>{let o=it(),r=o<.4?"success":o<.7?"info":o<.88?"warning":"error";return{title:a,owner:kt(),due:fr(),status:r,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[r],done:r==="success"}}),uo=t=>ra(Am,t).map(([a,o])=>{let r=it(),n=r<.7?"success":r<.9?"info":"warning";return{name:`${a}.${o}`,type:o.toUpperCase(),size:`${(it()*40+.2).toFixed(1)} MB`,owner:kt(),modified:fr(),status:n,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[n]}}),bc=t=>ra(us,t).map(a=>{let o=se(8,40),r=se(0,o),n=it(),s=r===o?"success":n<.6?"info":n<.85?"warning":"error";return{name:`Project ${a}`,owner:kt(),members:se(3,18),total:o,done:r,due:fr(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),aa=(t,a,o,r)=>Math.max(o,Math.min(r,t+(it()-.5)*2*a)),Em=1024**3,xs=t=>{if(!t){let a=["pool","backup","media"].slice(0,se(1,3)).map(o=>{let r=se(2,16)*512*Em,n=se(15,92);return{name:o,pct:n,free:r*(1-n/100)}});return{cpu:se(6,45),memory:se(35,78),storage:Math.round(a.reduce((o,r)=>o+r.pct,0)/a.length),temp:se(38,64),rx:se(20,900)*1024,tx:se(5,300)*1024,read:se(0,60)*1024*1024,write:se(0,20)*1024*1024,volumes:a}}return{...t,cpu:Math.round(aa(t.cpu,9,1,100)),memory:Math.round(aa(t.memory,2,5,99)),temp:Math.round(aa(t.temp,2,30,90)),rx:aa(t.rx,t.rx*.6,0,1e9),tx:aa(t.tx,t.tx*.6,0,1e9),read:aa(t.read,t.read*.7+1024,0,1e9),write:aa(t.write,t.write*.7+1024,0,1e9)}},hc=t=>ra([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],t).map(([a,o])=>({name:a,hint:o,on:it()<.6})),ys=t=>Array.from({length:t},()=>({who:kt(),text:`${oa(Tm)} ${oa(us)}`,ago:`${se(1,59)} min ago`}));var Om=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],Dm=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Pm=(t,a)=>{let[o,r,n]=t,s=300+a%5*120,i=(l,d,p)=>{let m=`M0 ${l}`;for(let u=0;u<=1200;u+=60)m+=` L${u} ${l-Math.round(Math.sin((u+a*97)/p)*d)}`;return`${m} L1200 800 L0 800 Z`},c=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${o}'/><stop offset='0.6' stop-color='${r}'/><stop offset='1' stop-color='${n}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${n}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${n}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(c)}`},Rm=(t,a)=>{let r=Math.round(22050*a),n=new ArrayBuffer(44+r*2),s=new DataView(n),i=(c,l)=>[...l].forEach((d,p)=>s.setUint8(c+p,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+r*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,r*2,!0);for(let c=0;c<r;c+=1){let l=c/22050,d=Math.min(1,l*20)*Math.exp(-l*.8),p=t.reduce((m,u)=>m+Math.sin(2*Math.PI*u*l),0)/t.length;s.setInt16(44+c*2,Math.round(p*d*.4*32767),!0)}return URL.createObjectURL(new Blob([n],{type:"audio/wav"}))},Im=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],ws=null,xc=()=>{let t=ra(Om.map((a,o)=>[a,o]),5).map(([a,o])=>({name:`${a}.svg`,kind:"image",url:Pm(Dm[o],se(1,40))}));return ws||(ws=Im.map(([a,o])=>({name:a,kind:"audio",url:Rm(o,6)}))),[...t,...ws]};var yc=new Set(["input","img","hr","br","meta","link"]),Fm=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Bm=new Set(["pre","textarea"]),h=(t,a,...o)=>({tag:t,attrs:a||{},kids:o.flat(1/0).filter(r=>r!=null&&r!==!1&&r!=="")}),tt=t=>({raw:t}),wc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Ut=t=>wc(t).replace(/"/g,"&quot;"),zm=t=>Object.entries(t).filter(([,a])=>a!=null&&a!==!1).map(([a,o])=>o===!0?` ${a}`:` ${a}="${Ut(o)}"`).join(""),vs=t=>`<${t.tag}${zm(t.attrs)}>`,hr=t=>typeof t=="string"?wc(t):t.raw!=null?t.raw:yc.has(t.tag)?vs(t):`${vs(t)}${t.kids.map(hr).join("")}</${t.tag}>`,jm=t=>typeof t=="string"||t.raw!=null||Fm.has(t.tag),xr=(t,a="",o=120)=>{let r=hr(t);return typeof t=="string"||t.raw!=null||yc.has(t.tag)||!t.kids.length||Bm.has(t.tag)||a.length+r.length<=o&&t.kids.every(jm)?a+r:[a+vs(t),...t.kids.map(n=>xr(n,`${a}    `,o)),`${a}</${t.tag}>`].join(`
`)};var q=(t,a,o)=>({key:t,label:a,type:"text",...o}),We=(t,a,o)=>({key:t,label:a,type:"textarea",...o}),xe=(t,a,o,r)=>({key:t,label:a,type:"select",options:o,...r}),Nt=(t,a,o)=>({key:t,label:a,type:"toggle",...o}),$a=(t="icon",a="Icon",o)=>({key:t,label:a,type:"icon",...o}),Ht=t=>String(t||"").split(`
`).map(a=>a.trim()).filter(Boolean),yr=t=>Ht(t).map(a=>{let[o,r]=a.split("|").map(n=>n.trim());return{value:o,label:r||o}}),Um=["text","bold","mono","number","badge"],Hm=t=>Ht(t).map(a=>{let[o,r,n]=a.split("|").map(s=>s.trim());return{header:o,key:r||o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Um.includes(n)?n:"text"}}),vc={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Wm=t=>{let a=String(t).trim().toLowerCase();return Object.keys(vc).find(o=>vc[o].includes(a))||""},ks=t=>t&&t!=="none"?`oui-badge oui-badge-${t}`:"oui-badge",na=(t,a,o="/api/stats")=>[q("source","Read from",{group:"backend",placeholder:o,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),q("field","Field of the answer",{group:"backend",placeholder:a,hint:t,show:r=>r.source}),xe("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:r=>r.source})],sa=t=>({"data-source":t.source||null,"data-field":t.source&&t.field||null,"data-refresh":t.source&&t.refresh||null}),qm=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],vr=(t="/api/status")=>[xe("state","Status corner",qm,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),q("stateSource","Status from",{group:"backend",placeholder:t,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),q("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),xe("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],po=t=>t.state==="server"?{"data-oui-state":"","data-state-source":t.stateSource||null,"data-state-field":t.stateSource&&t.stateField||null,"data-state-refresh":t.stateSource&&t.stateRefresh||null}:{"data-oui-state":t.state||null},Ms=["gray","blue","green","red","amber","violet"],Gm=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],Vm=t=>Ms.includes(t)?t:"gray",kc={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},Ac=(t,a,o,r)=>h("span",{class:`oui-glyph-tile oui-glyph-${r?"lg":"md"} oui-hue-${Vm(o)}`,"aria-hidden":"true"},t.icon(a)),Ns=(t,{label:a,sub:o,status:r,icon:n,hue:s,dot:i,dotTitle:c,end:l,opens:d,selected:p})=>h("button",{type:"button",class:["oui-col-row",p&&"is-selected",s&&Ms.includes(s)&&`oui-hue-${s}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":p?"page":null},i&&h("span",{class:`oui-dot oui-dot-${i}`,title:c||null}),n&&Ac(t,n,s),h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},a||"Row"),o&&h("span",{class:"oui-col-sub"},o)),r&&h("span",{class:"oui-col-status"},r),l,h("span",{class:"oui-col-chev"},t.icon("chevronRight"))),Nc=t=>t&&h("div",{class:"oui-col-head"},h("h2",{class:"oui-col-title"},t)),Mc=t=>h("label",{class:"oui-col-search"},t.icon("search"),h("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),_c=(t,a,o)=>{let n=2*Math.PI*11,s=Math.max(0,Math.min(100,Number(t)||0)),i=`${o} ${Math.round(s)}%`;return h("span",{class:"oui-mini-ring",title:i,"aria-label":i,role:"img"},tt(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${n.toFixed(2)}" stroke-dashoffset="${(n*(1-s/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},wr=t=>t!==""&&t!=null&&Number.isFinite(Number(t)),Km=(t,a)=>(wr(t)||wr(a))&&h("span",{class:"oui-rings"},wr(t)&&_c(t,Number(t)>85?"#ef4444":"#3b82f6","CPU"),wr(a)&&_c(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),Cc=()=>{let[,...t]=vr();return[xe("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...t]},Sc=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],$c=["button","badge","segmented"],kr=t=>{let a=String(t||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Ym=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,Te={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:$c,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),$a()],render:(t,a)=>h("header",a.attrs({class:"oui-header"}),h("div",{class:"oui-header-title"},t.icon&&h("span",{class:"oui-icon-tile"},a.icon(t.icon)),h("div",null,h("h1",null,t.title),t.subtitle&&h("p",null,t.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:$c,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),Nt("glass","Always glass",{hint:"See-through even when the app is solid."}),...vr()],render:(t,a)=>{let o=a.slot("actions","div",{class:"oui-row"}),r=(t.title||t.subtitle||o)&&h("div",{class:"oui-card-header"},h("div",null,t.title&&h("h3",null,t.title),t.subtitle&&h("p",null,t.subtitle)),o);return h("section",a.attrs({class:t.glass?"oui-card oui-glass":"oui-card",...po(t)}),r,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[xe("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(t,a)=>a.container("body","div",{class:"oui-grid",style:t.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":t.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[xe("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(t,a)=>a.container("body","div",{class:"oui-row",style:t.justify==="between"?"justify-content: space-between":t.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(t,a)=>h("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(t,a)=>h("div",a.attrs({class:"oui-tabs-box"}),h("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((o,r)=>h("button",{type:"button",role:"tab","aria-selected":String(r===0),"aria-controls":`tab-${o.id}`,tabindex:r?"-1":null,"data-tab-for":a.edit?o.id:null},o.props.icon&&a.icon(o.props.icon),h("span",null,o.props.label||"Tab"),o.props.count!==""&&o.props.count!=null&&h("span",{class:"oui-tab-count"},o.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[q("label","Name"),$a(),q("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(t,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":t.label||null,hidden:a.index>0})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[Nt("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),q("sideTitle","Name of the sections",{show:t=>t.side,hint:"On the back button of the list, on a phone."}),q("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),xe("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),xe("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),xe("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:t=>t.side})],render:(t,a)=>{let o=(r,n)=>h("div",{class:"oui-cols-back"},h("button",{type:"button",class:"oui-back-btn","data-cols-back":n},a.icon("chevronLeft"),h("span",null,r||"Back")));return h("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":t.narrowBelow||"768","data-rail-below":t.side?t.railBelow||"0":null,style:t.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(t.height)||520}px`}),t.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":t.sideTitle||null}),h("div",{class:"oui-cols-list"},t.side&&o(t.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),h("div",{class:"oui-cols-main"},o(t.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[q("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(t,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":t.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[q("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),q("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),We("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${Ms.join(", ")}; the status a few words on the right; opens the name of a column view.`}),q("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),Nt("filter","A filter field above")],render:(t,a)=>{let o=Number(t.selected)||0;return h("div",a.attrs({class:"oui-col-block"}),Nc(t.title),t.filter&&Mc(a),t.caption&&h("div",{class:"oui-col-caption"},t.caption),h("div",{class:"oui-col-group",role:"navigation","aria-label":t.title||t.caption||null},Ht(t.items).map((r,n)=>{let[s,i,c,l,d]=r.split("|").map(p=>p.trim());return Ns(a,{label:s,icon:i,hue:c,status:l,opens:d,selected:n+1===o})})),t.filter&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[q("title","Title above",{placeholder:"None"}),q("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),$a("allIcon","Its icon",{show:t=>t.all}),q("allOpens","It opens",{placeholder:"overview",show:t=>t.all,hint:"The name of a column view."}),We("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),q("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),xe("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(t,a)=>{let o=Ht(t.items).map(s=>s.split("|").map(i=>i.trim())),r=t.selected===""||t.selected==null?-1:Number(t.selected)||0,n=t.filter==="on"||t.filter!=="off"&&o.length>=4;return h("div",a.attrs({class:"oui-col-block"}),Nc(t.title),n&&Mc(a),h("div",{role:"navigation","aria-label":t.title||null},t.all&&h("div",{class:"oui-col-group"},Ns(a,{label:t.all,icon:t.allIcon,hue:"blue",status:String(o.length),opens:t.allOpens,selected:r===0})),o.length>0&&h("div",{class:"oui-col-group"},o.map(([s,i,c,l,d,p],m)=>{let u=kc[i]?i:"stop";return Ns(a,{label:s,sub:c,dot:u,dotTitle:kc[u],opens:p,selected:r===m+1,end:u==="run"&&Km(l,d)})}))),n&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[$a(),xe("hue","Hue",Gm,{hint:"Muted: the glyph alone is coloured. Related things share one."}),xe("size","Size",[["md","As in a list"],["lg","Large"]]),q("label","Words beside it",{placeholder:"None"}),q("sub","Line under them",{placeholder:"None",show:t=>t.label})],render:(t,a)=>{let o=Ac(a,t.icon,t.hue,t.size==="lg");return t.label?h("div",a.attrs({class:"oui-col-tile"}),o,h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},t.label),t.sub&&h("span",{class:"oui-col-sub"},t.sub))):h("span",a.attrs({class:"oui-col-tile"}),o)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[We("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),q("title","Title"),q("subtitle","Line under it"),...Cc(),We("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(t,a)=>{let o=Ht(t.tabs),r=Ht(t.actions).map(n=>n.split("|").map(s=>s.trim()));return h("div",a.attrs({class:"oui-col-flow"}),o.length>0&&h("div",{class:"oui-detail-top"},h("div",{class:"oui-detail-tabs"},h("div",{class:"oui-segmented",role:"tablist"},o.map((n,s)=>h("button",{type:"button",role:"tab","aria-selected":String(s===0)},n))))),h("section",{class:"oui-card",...po(t)},(t.title||t.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,t.title&&h("h3",null,t.title),t.subtitle&&h("p",null,t.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),r.length>0&&h("div",{class:"oui-action-row"},r.map(([n,s,i,c])=>h("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(i)&&`oui-btn-${i}`].filter(Boolean).join(" "),"data-toast":c||null},s&&a.icon(s),n))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[q("title","Title"),q("subtitle","Line under it"),...Cc()],render:(t,a)=>h("section",a.attrs({class:"oui-card",...po(t)}),(t.title||t.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,t.title&&h("h3",null,t.title),t.subtitle&&h("p",null,t.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[q("text","Text"),xe("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...na("Which field to show, a.b for one inside another.","title")],render:(t,a)=>h(t.level||"h2",a.attrs(sa(t)),t.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[We("text","Text",{hint:"A new line starts a new line."}),xe("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),xe("size","Size",[["","Normal"],["small","Small"]]),...na("Which field to show, a.b for one inside another.","message")],render:(t,a)=>h("p",a.attrs({class:[t.tone==="muted"&&"oui-muted",t.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...sa(t)}),String(t.text||"").split(`
`).flatMap((o,r)=>r?[h("br"),o]:[o]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[We("text","Text"),xe("tone","Colour",Sc)],render:(t,a)=>h("div",a.attrs({class:t.tone&&t.tone!=="info"?`oui-notice oui-notice-${t.tone}`:"oui-notice",role:t.tone==="error"?"alert":null}),t.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[q("text","Text"),xe("tone","Colour",[["none","Grey"],...Sc]),Nt("dot","A dot before the word")],render:(t,a)=>h("span",a.attrs({class:ks(t.tone)}),t.dot&&h("span",{class:["success","warning","error"].includes(t.tone)?`oui-dot oui-dot-${t.tone}`:"oui-dot"}),t.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[We("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),Nt("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(t,a)=>{let o=Ht(t.items).map(r=>{let[n,s]=r.split("|").map(i=>i.trim());return h("span",{class:ks(["success","warning","error","info"].includes(s)?s:"")},n)});return t.joined?h("span",a.attrs({class:"oui-chips"}),o):h("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),o)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[q("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),q("alt","What it shows",{hint:"Read out to people who cannot see it."}),xe("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(t,a)=>h("img",a.attrs({src:t.src||Ym,alt:t.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${t.height?`; height: ${t.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[We("text","Code")],render:(t,a)=>h("pre",a.attrs({}),h("code",null,t.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[We("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(t,a)=>h("div",a.attrs({}),tt(t.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[q("label","Label"),q("value","Value"),...na("Which field holds the figure, a.b for one inside another.","orders.today"),...vr()],render:(t,a)=>h("div",a.attrs({class:"oui-stat",...sa(t),...po(t)}),h("div",{class:"oui-stat-label"},t.label),h("div",{class:"oui-stat-value"},t.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[q("label","Label"),q("value","Value"),...na("Which field holds the value, a.b for one inside another.","id"),...vr()],render:(t,a)=>h("div",a.attrs({class:"oui-tile",...sa(t),...po(t)}),h("div",{class:"oui-tile-label"},t.label),h("div",{class:"oui-tile-value"},t.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[q("label","Label"),q("value","Percent",{placeholder:"0\u2013100"}),...na("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(t,a)=>{let o=Math.max(0,Math.min(100,Number(t.value)||0));return h("div",a.attrs({"data-progress":!0,...sa(t)}),h("div",{class:"oui-row",style:"justify-content: space-between"},h("span",{class:"oui-small"},t.label),h("span",{class:"oui-small oui-muted","data-percent":!0},`${o}%`)),h("div",{class:"oui-progress"},h("span",{style:`width: ${o}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[q("label","Label"),q("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),q("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),xe("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...na("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(t,a)=>{let o=t.value!==""&&t.value!=null&&Number.isFinite(Number(t.value)),r=o?Math.round(Number(t.value)):null,n=t.tone==="accent"?"oui-ring-accent":r>=90?"oui-ring-error":r>=70?"oui-ring-warn":"";return h("div",a.attrs({class:["oui-ring",n].filter(Boolean).join(" "),style:o?`--p: ${Math.max(0,r)}`:null,"data-ring":t.tone==="accent"?"accent":"auto",...sa(t)}),h("span",{class:"oui-ring-dial"},o?`${r}%`:"\u2014"),t.label&&h("span",{class:"oui-ring-label"},t.label),t.sub&&h("span",{class:"oui-ring-sub"},t.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[We("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),We("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),q("empty","When the list is empty"),...na("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(t,a)=>{let o=Hm(t.columns),r=(n,s)=>n.kind==="badge"?h("td",null,s&&h("span",{class:ks(Wm(s))},s)):n.kind==="bold"?h("td",null,h("b",null,s)):h("td",{class:n.kind==="mono"?"oui-mono":n.kind==="number"?"oui-num":null},s);return h("div",a.attrs({class:"oui-table-wrap"}),h("table",{class:"oui-table",...sa(t),"data-empty":t.empty||null},h("thead",null,h("tr",null,o.map(n=>h("th",{"data-key":n.key,"data-kind":n.kind!=="text"?n.kind:null,class:n.kind==="number"?"oui-num":null},n.header)))),h("tbody",null,Ht(t.rows).map(n=>{let s=n.split("|").map(i=>i.trim());return h("tr",null,o.map((i,c)=>r(i,s[c]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[q("submit","Button"),$a("icon","Button icon"),q("message","Says when sent",{hint:"In a toast at the foot of the screen."}),q("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),xe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:t=>t.url}),q("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(t,a)=>h("form",a.attrs({"data-action":t.url||null,"data-method":t.url?t.method:null,"data-success":t.message||null,"data-source":t.source||null}),a.slot("body","div",{class:"oui-stack"}),h("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},h("button",{type:"submit",class:"oui-btn oui-btn-primary"},t.icon&&a.icon(t.icon),t.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),xe("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),q("placeholder","Grey example inside"),q("value","Starts with"),q("hint","Hint under it"),Nt("required","Must be filled in")],render:(t,a)=>{let o=a.fieldId(t.name);return h("div",a.attrs({}),h("label",{for:o},t.label),h("input",{id:o,name:t.name||null,type:t.type&&t.type!=="text"?t.type:null,placeholder:t.placeholder||null,value:t.value||null,required:!!t.required}),t.hint&&h("p",{class:"oui-hint"},t.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),q("placeholder","Grey example inside"),We("value","Starts with"),xe("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),q("hint","Hint under it")],render:(t,a)=>{let o=a.fieldId(t.name);return h("div",a.attrs({}),h("label",{for:o},t.label),h("textarea",{id:o,name:t.name||null,rows:t.rows||"3",placeholder:t.placeholder||null},t.value),t.hint&&h("p",{class:"oui-hint"},t.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),We("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."}),q("hint","Hint under it")],render:(t,a)=>{let o=a.fieldId(t.name);return h("div",a.attrs({}),h("label",{for:o},t.label),h("select",{id:o,name:t.name||null},yr(t.options).map(r=>h("option",{value:r.value!==r.label?r.value:null,selected:r.value===t.value},r.label))),t.hint&&h("p",{class:"oui-hint"},t.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[q("label","Words beside it"),q("name","Name",{hint:"The server gets true or false."}),Nt("checked","Ticked at first")],render:(t,a)=>h("label",a.attrs({class:"oui-check"}),h("input",{type:"checkbox",name:t.name||null,checked:!!t.checked}),t.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[q("label","Setting"),q("hint","Hint under it"),q("name","Name",{hint:"The server gets true or false."}),Nt("checked","On at first")],render:(t,a)=>h("label",a.attrs({class:"oui-setting"}),h("span",null,t.label,t.hint&&h("span",{class:"oui-hint"},t.hint)),h("input",{type:"checkbox",class:"oui-switch",name:t.name||null,checked:!!t.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the number."}),q("min","Lowest"),q("max","Highest"),q("step","In steps of"),q("value","Starts at"),q("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),q("hint","Hint under it")],render:(t,a)=>{let o=a.fieldId(t.name),r=(d,p)=>d!==""&&Number.isFinite(Number(d))?Number(d):p,n=r(t.min,0),s=r(t.max,100),i=Math.min(Math.max(r(t.value,n),Math.min(n,s)),Math.max(n,s)),c=s>n?Math.round((i-n)/(s-n)*1e3)/1e3:0,l=t.unit?` ${t.unit}`:"";return h("div",a.attrs({}),h("label",{for:o},t.label),h("div",{class:"oui-slider-row"},h("input",{id:o,type:"range",class:"oui-slider",name:t.name||null,min:String(n),max:String(s),step:t.step||null,value:String(i),"data-unit":l||null,style:`--p: ${c}`}),h("output",{class:"oui-slider-value",for:o},`${i}${l}`)),t.hint&&h("p",{class:"oui-hint"},t.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the picked point\u2019s value."}),We("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a point."}),xe("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),q("hint","Hint under it")],render:(t,a)=>{let o=a.fieldId(t.name),r=yr(t.options),n=r.length,s=Math.max(0,r.findIndex(d=>d.value===t.value)),i=(t.names||(n<=5?"all":"value"))==="all",c=d=>n>1?`calc(12px + (100% - 24px) * ${Math.round(d/(n-1)*1e4)/1e4})`:"12px",l=r[s]?r[s].label:"";return h("div",a.attrs({}),h("label",{for:o},t.label),h("select",{id:o,class:"oui-steps",name:t.name||null,"data-names":t.names||null},r.map((d,p)=>h("option",{value:d.value!==d.label?d.value:null,selected:p===s},d.label))),h("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${n>1?Math.round(s/(n-1)*1e4)/1e4:0}`},h("div",{class:"oui-steps-main"},h("div",{class:"oui-steps-track"},h("span",{class:"oui-steps-fill"}),r.map((d,p)=>h("span",{class:p<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${c(p)}`})),h("span",{class:"oui-steps-knob"})),h("div",{class:"oui-steps-names"},i&&r.map((d,p)=>h("span",{class:[p===0?"oui-first":p===n-1?"oui-last":"",p===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${p===0?"0":p===n-1?"100%":c(p)}`},d.label))),h("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,n-1)),step:"1",value:String(s),"aria-label":t.label||null,"aria-valuetext":l||null})),h("span",{class:"oui-steps-value"},i?"":l)),t.hint&&h("p",{class:"oui-hint"},t.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),We("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."})],render:(t,a)=>h("div",a.attrs({role:"radiogroup","aria-label":t.label||null}),t.label&&h("span",{class:"oui-label"},t.label),h("div",{class:"oui-choices"},yr(t.options).map(o=>h("label",{class:"oui-check"},h("input",{type:"radio",name:t.name||null,value:o.value,checked:o.value===t.value}),o.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[We("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first"),q("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(t,a)=>{let o=yr(t.options),r=o.some(n=>n.value===t.value)?t.value:o[0]&&o[0].value;return h("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":t.name||null}),o.map(n=>h("button",{type:"button",role:"tab",value:n.value!==n.label?n.value:null,"aria-selected":String(n.value===r)},n.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[q("label","Words"),$a(),xe("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),Nt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),xe("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),q("message","It says",{show:t=>t.action==="toast"||t.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:t=>t.action==="page"},q("href","Address",{placeholder:"https://\u2026",show:t=>t.action==="link"}),Nt("newTab","In a new tab",{show:t=>t.action==="link"}),q("url","Call",{group:"backend",placeholder:"/api/sync",show:t=>t.action==="api",hint:"Then the page\u2019s data is read again."}),xe("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:t=>t.action==="api"}),q("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:t=>t.action!=="none"&&t.action!=="link"})],render:(t,a)=>{let o=["oui-btn",t.variant&&`oui-btn-${t.variant}`,t.iconOnly&&t.icon&&"oui-btn-icon"].filter(Boolean).join(" "),r=t.iconOnly&&t.icon,n={class:o,title:r?t.label:null,"aria-label":r?t.label:null},s=[t.icon&&a.icon(t.icon),!r&&t.label];if(t.action==="link")return h("a",a.attrs({...n,href:kr(t.href),target:t.newTab?"_blank":null,rel:t.newTab?"noopener":null}),s);let i={toast:{"data-toast":t.message||"Done."},page:{"data-goto":a.pageSlug(t.page)},reload:{"data-reload":!0},api:{"data-action":t.url||null,"data-method":t.url?t.method:null,"data-success":t.message||null}}[t.action]||{};return h("button",a.attrs({type:"button",...n,...i,"data-confirm":t.action!=="none"&&t.confirm||null}),s)}}},_s=["Layout","Columns","Content","Data","Forms","Actions"],Xe=()=>`b${Math.random().toString(36).slice(2,9)}`,O=(t,a)=>{let o=Te[t],r={id:Xe(),type:t,props:{...o.props,...a}};return o.slots&&(r.slots=Object.fromEntries(Object.keys(o.slots).map(n=>[n,[]]))),r},mt=(t,a,o)=>{let r=Te[o];if(r&&r.onlyIn&&r.onlyIn!==t)return!1;if(!t)return!0;if(r&&r.pageOnly)return!1;let n=Te[t].slots[a];return!n.accepts||n.accepts.includes(o)};var la=2,gt=(t,a,o)=>(t.slots[a]=o,t),lt=(t,a)=>gt(O("card",t),"body",a),ia=(t,a)=>gt(O("columns",a),"body",t),Nr=(t,a=[])=>gt(O("header",t),"actions",a),Aa={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:t=>[Nr({title:t,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:t=>[Nr({title:t,subtitle:"How things stand today",icon:"main"},[O("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),O("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),ia([O("stat",{label:"Orders today",value:"128",field:"orders"}),O("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),O("stat",{label:"New customers",value:"23",field:"customers"}),O("stat",{label:"Open questions",value:"4",field:"questions"})]),gt(lt({title:"Latest orders",subtitle:"The last few that came in"},[O("table",{field:""})]),"actions",[O("segmented",{options:`All
Paid
Pending`,value:"All"})]),ia([lt({title:"This month"},[O("progress",{label:"Monthly goal",value:"64"}),O("progress",{label:"Storage used",value:"38"})]),lt({title:"Messages"},[O("notice",{tone:"success",text:"All payments went through last night."}),O("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:t=>[Nr({title:t,subtitle:"How the shop runs",icon:"settings"}),ia([lt({title:"Shop",subtitle:"Sent to the server when saved"},[gt(O("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[O("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),O("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),O("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),O("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),O("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),lt({title:"Payment",subtitle:"What customers can pay with"},[gt(O("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[O("checkbox",{label:"Card",name:"card",checked:!0}),O("checkbox",{label:"PayPal",name:"paypal",checked:!0}),O("checkbox",{label:"Invoice",name:"invoice",checked:!1}),O("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:t=>[Nr({title:t,subtitle:"Everyone who ordered",icon:"user"},[O("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),O("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),lt({title:"",subtitle:""},[O("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let t=O("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(r,n)=>gt(O("colpane",{name:r}),"body",n),o=r=>O("colgroup",r);return t.slots.side=[o({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),o({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],t.slots.list=[a("general",[o({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[o({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[o({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[o({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[o({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],t.slots.main=[a("about",[lt({title:"About",subtitle:"This system"},[ia([O("tile",{label:"Name",value:"office-01"}),O("tile",{label:"Version",value:"1.1.4"}),O("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[lt({title:"Date and time"},[gt(O("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[O("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),O("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[lt({title:"Language"},[O("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[O("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),O("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[lt({title:"Firewall"},[O("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[lt({title:"Disks"},[O("progress",{label:"Used",value:"61"})])]),a("backup",[gt(O("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[O("text",{text:"Copying 1,204 files."})])])],[t]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let t=O("colshell",{side:!1,listTitle:"Machines"}),a=(n,s)=>gt(O("colpane",{name:n}),"body",s),o=(n,s)=>gt(O("detail",n),"body",s),r=(n,s,i)=>ia([O("tile",{label:"CPU",value:n}),O("tile",{label:"Memory",value:s}),O("tile",{label:"Disk",value:i})],{min:"sm"});return t.slots.list=[O("machines",{selected:"0"}),O("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],t.slots.main=[a("overview",[ia([O("stat",{label:"Running",value:"2"}),O("stat",{label:"Paused",value:"1"}),O("stat",{label:"Stopped",value:"1"})],{min:"sm"}),lt({title:"Load",subtitle:"All machines together"},[ia([O("ring",{label:"CPU",value:"55"}),O("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[o({},[r("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[o({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[r("87%","20 of 32 GB","410 GB")])]),a("win11",[o({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[O("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[o({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[O("text",{text:"Stopped.",tone:"muted"})])])],[t]}}},mo=(t,a)=>{let o=Aa[t]||Aa.blank,r=a||o.page.title;return{id:Xe(),title:r,icon:o.page.icon,section:"",blocks:o.blocks(r)}},Lt=t=>({id:Xe(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...t}),Mr=(t="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[Lt({label:"My profile",icon:"user",page:t}),Lt({label:"Change password",icon:"key",page:t}),Lt({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),Cs=t=>({top:"look",colours:!0,mark:"bar",lang:"en",...t,user:t.user||Mr((t.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),Ss=()=>{let t=[mo("dashboard","Dashboard"),mo("list","Customers"),{...mo("settings","Settings"),section:"Admin"}];return{v:la,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:Mr(t[2].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:t}};var _r=Object.keys(Ke),$s={},Jm=t=>{if(!(t in $s)){let a=document.createElement("div");Gt(e("svg",null,Ke[t]),a),$s[t]=a.firstChild?a.firstChild.innerHTML:""}return $s[t]},ct=t=>Ke[t]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Jm(t)}</svg>`:"";var As=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var Tc=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var Ec=`// The app's own script, written by the One UI page builder: it shows one page\r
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
            return;\r
        }\r
        const buttons = $$('button[type="submit"]', form);\r
        buttons.forEach((b) => { b.disabled = true; });\r
        try {\r
            await api(form.dataset.action, form.dataset.method || 'POST', data);\r
            OneUI.toast(form.dataset.success || 'Saved.');\r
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
`;var Lc=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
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
/* Taller than its room it scrolls; nothing in it gets shorter. */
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
`;var Oc=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var Es=t=>{let a=new Set,o={};for(let r of t.pages){let n=String(r.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=n;for(let i=2;a.has(s);i+=1)s=`${n}-${i}`;a.add(s),o[r.id]=s}return o},Dc=()=>["One UI by ",h("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),h("br"),"Designed by ",h("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Ts=(t,a,o=0)=>{let r=Te[t.type];if(!r)return null;let n=l=>t.slots&&t.slots[l]||[],s=l=>a.edit?{"data-slot":`${t.id}:${l}`,"data-empty":r.slots[l].empty,class:r.slots[l].optional?"oui-optional":null}:{},i=(l,d)=>[l,d].filter(Boolean).join(" ")||null,c={attrs:l=>a.edit?{...l,"data-bid":t.id,"data-type":t.type}:l,slot:(l,d,p)=>{let m=n(l);if(!m.length&&r.slots[l].optional&&!a.edit)return null;let u=s(l);return h(d,{...p,...u,class:i(p&&p.class,u.class)},m.map((f,x)=>Ts(f,a,x)))},container:(l,d,p)=>{let m=s(l);return h(d,c.attrs({...p,...m,class:i(p&&p.class,m.class)}),n(l).map((u,f)=>Ts(u,a,f)))},icon:l=>l?tt(ct(l)):null,fieldId:l=>{let d=`f-${String(l||"field").replace(/[^\w-]+/g,"-")}`,p=d;for(let m=2;a.ids.has(p);m+=1)p=`${d}-${m}`;return a.ids.add(p),p},pageSlug:l=>a.slugs[l]||null,id:t.id,index:o,blocks:n,edit:!!a.edit};return r.render({...r.props,...t.props},c)},Fc=(t,a,o)=>h("section",{"data-page":a.slugs[t.id],class:"oui-stack",hidden:o,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},t.blocks.map((r,n)=>Ts(r,a,n))),a0=(t,a,o)=>{let r=c=>h("a",{href:`#${a.slugs[c.id]}`,"aria-current":c.id===o?"page":null,"data-page-id":a.edit?c.id:null},c.icon&&tt(ct(c.icon)),h("span",null,c.title)),n=t.pages.filter(c=>!c.section),s=[...new Set(t.pages.filter(c=>c.section).map(c=>c.section))],i=c0[qc(t)];return h("nav",{class:`oui-nav${i}`,"aria-label":a.t("Pages")},n.map(r),s.map(c=>[h("div",{class:"oui-nav-section"},c),t.pages.filter(l=>l.section===c).map(r)]))},Bc=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Pc={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},zc=t=>a=>Pc[t]&&Pc[t][a]||a,Cr=(t,a,o,r)=>h("button",{type:"button",class:"oui-mode",[t]:a,"aria-pressed":"false"},tt(ct(o)),r),jc=(t,a)=>h("div",{class:"oui-look"},h("span",{class:"oui-label"},a("Mode")),h("div",{class:"oui-modes"},Cr("data-set-dark","false","sun",a("Light")),Cr("data-set-dark","true","moon",a("Dark"))),h("span",{class:"oui-label"},a("Surface")),h("div",{class:"oui-modes"},Cr("data-set-glass","false","stop",a("Solid")),Cr("data-set-glass","true","layers",a("Glass"))),t.colours?[h("span",{class:"oui-label"},a("Colour")),h("div",{class:"oui-row","data-look-colours":!0})]:null),o0=(t,a)=>h("details",{class:"oui-menu","data-look":!0},h("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},tt(ct("sun"))),h("div",{class:"oui-menu-panel"},jc(t,a.t))),r0=t=>Number(t)>99?"99+":String(Number(t)||""),Uc=(t,a)=>h("span",{class:"oui-count",...a,hidden:!(Number(t)>0)},r0(t)),n0=t=>{let a=String(t||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Rc=(t,a,o)=>{let r=t.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",n=t.count||o&&t.countField,s=[t.icon&&tt(ct(t.icon)),h("span",null,t.label||"Entry"),n&&Uc(t.count,{"data-count-field":o&&t.countField||null})];if(t.action==="link")return h("a",{class:r,role:"menuitem",href:kr(t.href)},s);let i={page:{"data-goto":a.slugs[t.page]||null},toast:{"data-toast":t.message||"Done."},api:t.url?{"data-action":t.url,"data-method":t.method||"POST","data-success":t.message||null,"data-then":t.then?kr(t.then):null}:{}}[t.action]||{};return h("button",{type:"button",class:r,role:"menuitem",...i,"data-confirm":t.confirm||null},s)},s0=(t,a)=>{let o=t.user,r=o.items||[],n=r.filter(p=>!p.danger),s=r.filter(p=>p.danger),i=n0(o.name),c=()=>h("hr",{class:"oui-menu-rule"}),l=a.t,d=o.badge||o.source?Uc(o.badge,{"data-badge":!0}):null;return h("details",{class:"oui-menu oui-user","data-user":!0,"data-source":o.source||null,"data-bid":a.edit?"@user":null},h("summary",{"aria-label":l("Account"),title:l("Account")},h("span",{class:"oui-avatar"},h("span",{"data-initials":!0},i),d),h("span",{class:"oui-user-name","data-field":"name"},o.name||"Account"),tt(ct("chevronDown"))),h("div",{class:"oui-menu-panel",role:"menu"},h("div",{class:"oui-user-card"},h("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),h("div",null,h("b",{"data-field":"name"},o.name||"Account"),h("small",null,h("span",{class:"oui-tag","data-field":"tag",hidden:!o.tag},o.tag||""),h("span",{"data-field":"subtitle",hidden:!o.subtitle},o.subtitle||"")))),h("div",{"data-user-main":!0},o.look?h("button",{type:"button",class:"oui-menu-item","data-user-look":!0},tt(ct("sun")),h("span",null,l("Appearance")),tt(ct("chevronRight"))):null,o.look&&n.length?c():null,n.map(p=>Rc(p,a,!!o.source)),s.length&&(o.look||n.length)?c():null,s.map(p=>Rc(p,a,!!o.source))),o.look?h("div",{"data-user-lookview":!0,hidden:!0},h("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},tt(ct("chevronLeft")),h("span",null,l("Appearance"))),jc(t,l)):null))},i0=(t,a)=>h("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},h("div",{class:"oui-brand"},h("span",{class:"oui-logo"},(t.logo||t.name||"A").slice(0,2)),h("div",null,h("h2",null,t.name||"My app"),t.subtitle&&h("p",null,t.subtitle))),t.top==="user"?s0(t,a):t.top==="look"?o0(t,a):null),Hc=t=>t.nav==="never"?!1:t.nav==="always"||t.pages.length>1,Wc=(t,a,o)=>{let r=Hc(t),n=a.edit?t.pages.filter(i=>i.id===o):t.pages,s=o||t.pages[0]&&t.pages[0].id;return[i0(t,a),r&&h("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},a0(t,a,s),h("p",{class:"oui-credits"},Dc())),h("main",{class:"oui-main"},n.map((i,c)=>Fc(i,a,!a.edit&&c>0)),h("p",{class:"oui-credits oui-main-credits"},Dc()))]},l0=["tile","raised","bar","corner"],qc=t=>l0.includes(t.mark)?t.mark:"bar",c0={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},Ls=t=>`${Hc(t)?"oui-app":"oui-app oui-app-single"} oui-mark-${qc(t)}`,Os=(t,a)=>({edit:a,slugs:Es(t),ids:new Set,t:zc(t.lang)}),Gc=(t,a)=>Wc(Cs(t),Os(t,!0),a).filter(Boolean).map(hr).join(""),Vc=(t,a)=>{let o=Os(t,!1),r=t.pages.find(n=>n.id===a)||t.pages[0];return`${xr(Fc(r,o,!1))}
`},Kc=`${Lc.replace(/^@import [^\n]*\n/m,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${Oc.trim()}`,d0=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),Yc=t=>t.some(a=>d0.has(a.type)||Object.values(a.slots||{}).some(Yc)),u0=t=>t.pages.some(a=>Yc(a.blocks||[])),Ic=t=>t.replace(/<\/(script)/gi,"<\\/$1"),p0=t=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${t}</text></svg>`)}`,Sr=(t,{inline:a=!0}={})=>{let o=Cs(t),r=Os(o,!1),n=Wc(o,r,null).filter(Boolean).map(m=>xr(m,"")).join(`

`),s=o.accent||"blue",i=o.colours?"data-default-accent":"data-accent",c=zc(o.lang),l=Ec.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(o.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:c("OK"),cancel:c("Cancel")})};`),d=JSON.stringify(o).replace(/</g,"\\u003c"),p=Ut((o.logo||o.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${Ut(o.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${Ut(o.name||"My app")}</title>`,`    <link rel="icon" href="${Ut(p0(p))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${As}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${Ut(s)}">
${Ic(Tc)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${Ut(s)}"><\/script>`,u0(o)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${Kc}
    </style>`:null,"</head>",`<body class="${Ls(o)}">`,"",n,"",`<script>
${Ic(l)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var Jc=`${As}
${Kc}`;var m0={1:t=>({top:"look",colours:!0,mark:"bar",...t,lang:t.lang||"en",v:2})},ca=t=>t&&typeof t=="object"&&!Array.isArray(t),Mt=(t,a="")=>t==null?a:String(t),Ds=(t,a,o)=>{if(!ca(t))return null;let r=Mt(t.type),n=ca(t.props)?{...t.props}:{};Te[r]||(o.push(`An element of an unknown kind (\u201C${r||"none"}\u201D) is kept as a box of your own HTML.`),n={html:`<!-- \u201C${r||"unknown"}\u201D from the imported project: ${JSON.stringify(n).replace(/--/g,"- -").slice(0,400)} -->`},r="html");let s=Te[r],i=typeof t.id=="string"&&t.id?t.id:Xe();for(;a.has(i);)i=Xe();a.add(i);let c={id:i,type:r,props:{...s.props,...n}};if(s.slots){c.slots={};let l=Object.keys(s.slots),d=ca(t.slots)?t.slots:{};for(let p of l)c.slots[p]=(Array.isArray(d[p])?d[p]:[]).map(m=>Ds(m,a,o)).filter(Boolean);for(let p of Object.keys(d))!l.includes(p)&&Array.isArray(d[p])&&c.slots[l[0]].push(...d[p].map(m=>Ds(m,a,o)).filter(Boolean))}return c},Ps=(t,a,o,r)=>{let n=[];for(let s of t){if(s.slots)for(let i of Object.keys(s.slots))s.slots[i]=Ps(s.slots[i],s.type,i,r);if(mt(a,o,s.type))n.push(s);else if(s.type==="tab")n.push(...Ps(s.slots.body,a,o,r));else if(a==="tabs"){let i=O("tab",{label:Te[s.type].label});i.slots.body=[s],n.push(i)}else r.push(s)}return n},g0=(t,a)=>t.flatMap(o=>{let r=[],n=Ps([o],null,"root",r);return r.length&&a.push(`${r.length===1?"A page header was":`${r.length} page headers were`} inside a card or columns and now ${r.length===1?"is":"are"} on the page, after it.`),[...n,...r]}),f0=(t,a)=>{let o=new Set,r=new Set,n=(Array.isArray(t.pages)?t.pages:[]).filter(ca).map((i,c)=>{let l=typeof i.id=="string"&&i.id?i.id:`p${Xe().slice(1)}`;for(;r.has(l);)l=`p${Xe().slice(1)}`;r.add(l);let d=g0((Array.isArray(i.blocks)?i.blocks:[]).map(p=>Ds(p,o,a)).filter(Boolean),a);return{...i,id:l,title:Mt(i.title,`Page ${c+1}`),icon:Mt(i.icon,"file"),section:Mt(i.section),blocks:d}}),s=ca(t.user)?t.user:Mr((n.find(i=>/setting/i.test(i.title))||{}).id||"");return{...t,name:Mt(t.name,"My app"),subtitle:Mt(t.subtitle),logo:Mt(t.logo).slice(0,2),accent:Mt(t.accent,"blue"),nav:["auto","always","never"].includes(t.nav)?t.nav:"auto",api:Mt(t.api),pages:n,user:{...s,badge:Mt(s.badge),items:(Array.isArray(s.items)?s.items:[]).filter(ca).map(i=>Lt({...i,id:typeof i.id=="string"&&i.id?i.id:Xe()}))}}},$r=t=>{if(!ca(t)||!Array.isArray(t.pages)||!t.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],o=Number.isInteger(t.v)&&t.v>0?t.v:1,r=JSON.parse(JSON.stringify(t));o>la&&a.push(`It was made with a newer page builder (version ${o}; this one is ${la}). What this one does not know is kept as HTML of your own or left out.`);for(let n=o;n<la;n+=1)r=m0[n](r);return r=f0({...r,v:la},a),o<la&&a.unshift(`Brought up to date from page builder version ${o}.`),{project:r,notes:a,from:o}};var b0=20*1024*1024,_t=class extends Error{},ie=t=>t?t.textContent.replace(/\s+/g," ").trim():"",Ye=t=>t?Array.from(t.children):[],pe=(t,a)=>t&&t.classList&&t.classList.contains(a),J=(t,a)=>t&&t.getAttribute(a)||"",Ar=null,Ta=t=>{if(!t)return"";if(!Ar){Ar=new Map;let a=document.createElement("div");for(let o of _r)a.innerHTML=ct(o),a.firstChild&&Ar.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),o)}return Ar.get(t.innerHTML.replace(/\s+/g," ").trim())||""},Ea=t=>t?Array.from(t.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Rs=(t,a)=>["success","warning","error","info"].find(o=>pe(t,`${a}-${o}`))||"",da=t=>({source:J(t,"data-source"),field:J(t,"data-field"),refresh:J(t,"data-refresh")}),Is=t=>{if(!t.hasAttribute("data-oui-state"))return{};if(t.hasAttribute("data-state-source"))return{state:"server",stateSource:J(t,"data-state-source"),stateField:J(t,"data-state-field"),stateRefresh:J(t,"data-state-refresh")};let a=J(t,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},Xc=(t,a)=>t.tagName.toLowerCase()==="a"?{action:"link",href:J(t,"href"),newTab:J(t,"target")==="_blank"}:t.hasAttribute("data-goto")?{action:"page",page:a(J(t,"data-goto"))}:t.hasAttribute("data-reload")?{action:"reload"}:t.hasAttribute("data-action")?{action:"api",url:J(t,"data-action"),method:J(t,"data-method")||"POST",message:J(t,"data-success"),then:J(t,"data-then")}:t.hasAttribute("data-toast")?{action:"toast",message:J(t,"data-toast")}:{action:"none"},Tr=t=>t.map(([a,o])=>a&&a!==o?`${a} | ${o}`:o).join(`
`),h0=(t,a)=>{let o=t.tagName.toLowerCase(),r=i=>i.flatMap(c=>Bs(c,a)),n=(i,c,l)=>(i.slots[c]=l,i);if(o==="header"&&pe(t,"oui-header")){let i=t.querySelector(".oui-header-title");return n(O("header",{title:ie(i&&i.querySelector("h1")),subtitle:ie(i&&i.querySelector("p")),icon:Ta(Ea(t.querySelector(".oui-icon-tile")))}),"actions",r(Ye(t.querySelector(".oui-header-actions"))))}if(pe(t,"oui-card")){let i=t.querySelector(":scope > .oui-card-header"),c=t.querySelector(":scope > .oui-card-body"),l=O("card",{title:ie(i&&i.querySelector("h3")),subtitle:ie(i&&i.querySelector(":scope > div > p")),glass:pe(t,"oui-glass"),...Is(t)});return l.slots.actions=r(Ye(i&&i.querySelector(":scope > .oui-row"))),l.slots.body=r(c?Ye(c):Ye(t).filter(d=>d!==i)),l}if(pe(t,"oui-tabs-box")){let c=Ye(t.querySelector(":scope > .oui-tabs")).map(l=>{let d=t.ownerDocument.getElementById(J(l,"aria-controls"));return n(O("tab",{label:ie(l.querySelector("span:not(.oui-tab-count)"))||ie(l),icon:Ta(Ea(l)),count:ie(l.querySelector(".oui-tab-count"))}),"body",r(Ye(d)))});return n(O("tabs"),"body",c)}if(pe(t,"oui-grid")){let i=J(t,"style");return n(O("columns",{min:/10rem/.test(i)?"sm":/20rem/.test(i)?"lg":"md"}),"body",r(Ye(t)))}if(pe(t,"oui-chips"))return O("chips",{joined:!0,items:Ye(t).map(i=>`${ie(i)} | ${Rs(i,"oui-badge")||"none"}`).join(`
`)});if(pe(t,"oui-row")){let i=J(t,"style");return n(O("row",{justify:/space-between/.test(i)?"between":/flex-end/.test(i)?"end":"start"}),"body",r(Ye(t)))}if(o==="hr")return O("divider");if(/^h[1-6]$/.test(o))return O("heading",{level:o>"h3"?"h3":o,text:ie(t),...da(t)});if(o==="p"&&!pe(t,"oui-hint")){let i=[],c="";return t.childNodes.forEach(l=>{l.nodeName==="BR"?(i.push(c),c=""):c+=l.textContent}),i.push(c),O("text",{text:i.map(l=>l.replace(/\s+/g," ").trim()).join(`
`),tone:pe(t,"oui-muted")?"muted":"",size:pe(t,"oui-small")?"small":"",...da(t)})}if(pe(t,"oui-notice"))return O("notice",{text:ie(t),tone:Rs(t,"oui-notice")||"info"});if(pe(t,"oui-badge"))return O("badge",{text:ie(t),tone:Rs(t,"oui-badge")||"none",dot:!!t.querySelector(".oui-dot")});if(o==="img"){let i=J(t,"src"),c=/height:\s*(\d+)px/.exec(J(t,"style"));return O("image",{src:i.startsWith("data:image/svg+xml")?"":i,alt:J(t,"alt"),height:c?c[1]:""})}if(o==="pre")return O("code",{text:t.textContent});if(pe(t,"oui-stat"))return O("stat",{label:ie(t.querySelector(".oui-stat-label")),value:ie(t.querySelector(".oui-stat-value")),...da(t),...Is(t)});if(pe(t,"oui-tile"))return O("tile",{label:ie(t.querySelector(".oui-tile-label")),value:ie(t.querySelector(".oui-tile-value")),...da(t),...Is(t)});if(pe(t,"oui-ring")){let i=ie(t.querySelector(".oui-ring-dial"));return O("ring",{label:ie(t.querySelector(".oui-ring-label")),sub:ie(t.querySelector(".oui-ring-sub")),value:/^-?\d/.test(i)?String(parseFloat(i)):"",tone:pe(t,"oui-ring-accent")?"accent":"",...da(t)})}if(t.hasAttribute("data-progress")||t.querySelector(":scope > .oui-progress")&&o==="div"){let i=t.querySelector(".oui-progress > span"),c=/width:\s*([\d.]+)%/.exec(J(i,"style")),l=t.querySelector(".oui-small:not([data-percent])");return O("progress",{label:ie(l),value:c?c[1]:"0",...da(t)})}if(pe(t,"oui-progress")){let i=/width:\s*([\d.]+)%/.exec(J(t.querySelector("span"),"style"));return O("progress",{label:"",value:i?i[1]:"0"})}let s=o==="table"?t:pe(t,"oui-table-wrap")&&t.querySelector("table");if(s){let c=Array.from(s.querySelectorAll("thead th")).map(d=>{let p=J(d,"data-kind"),m=J(d,"data-key");return[ie(d),m,p].filter((u,f)=>f===0||u).join(" | ")}),l=Array.from(s.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(ie).join(" | "));return O("table",{columns:c.join(`
`),rows:l.join(`
`),empty:J(s,"data-empty")||"Nothing here yet.",...da(s)})}if(o==="form"){let i=t.querySelector('button[type="submit"]'),c=t.querySelector(":scope > .oui-stack"),l=c?Ye(c):Ye(t).filter(d=>!(i&&d.contains(i)));return n(O("form",{submit:ie(i)||"Save",icon:Ta(Ea(i)),message:J(t,"data-success"),url:J(t,"data-action"),method:J(t,"data-method")||"POST",source:J(t,"data-source")}),"body",r(l))}if(o==="label"&&pe(t,"oui-setting")){let i=t.querySelector("input"),c=t.querySelector(":scope > span"),l=c&&c.querySelector(".oui-hint"),d=c?Array.from(c.childNodes).filter(p=>p!==l).map(p=>p.textContent).join("").trim():ie(t);return O("switch",{label:d,hint:ie(l),name:J(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(o==="label"&&pe(t,"oui-check")){let i=t.querySelector("input");return O("checkbox",{label:ie(t),name:J(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(J(t,"role")==="radiogroup"){let i=Array.from(t.querySelectorAll('input[type="radio"]')),c=i.find(l=>l.hasAttribute("checked"));return O("radios",{label:ie(t.querySelector(".oui-label"))||J(t,"aria-label"),name:J(i[0],"name"),options:Tr(i.map(l=>[J(l,"value"),ie(l.closest("label"))])),value:c?J(c,"value"):""})}if(pe(t,"oui-segmented")){let i=Array.from(t.querySelectorAll(":scope > button")),c=i.find(l=>J(l,"aria-selected")==="true");return O("segmented",{options:Tr(i.map(l=>[J(l,"value"),ie(l)])),value:c?J(c,"value")||ie(c):"",name:J(t,"data-name")})}if((o==="button"||o==="a")&&pe(t,"oui-btn")){let i=["primary","outline","ghost","success","warning","danger"].find(d=>pe(t,`oui-btn-${d}`))||"",c=Ta(Ea(t)),l=pe(t,"oui-btn-icon");return O("button",{label:(l?J(t,"aria-label")||J(t,"title"):ie(t))||"Button",icon:c,variant:i,iconOnly:l&&!!c,confirm:J(t,"data-confirm"),...Xc(t,a.slugToId)})}if(o==="div"&&!t.className){let i=t.querySelector(":scope > label"),c=ie(t.querySelector(":scope > .oui-hint")),l={label:ie(i),hint:c},d=t.querySelector("input.oui-slider");if(d)return O("slider",{...l,name:J(d,"name"),min:J(d,"min")||"0",max:J(d,"max")||"100",step:J(d,"step"),value:J(d,"value"),unit:J(d,"data-unit").trim()});let p=t.querySelector(":scope > select.oui-steps");if(p){let x=Array.from(p.options),y=x.find(g=>g.hasAttribute("selected"))||x[0];return O("steps",{...l,name:J(p,"name"),options:Tr(x.map(g=>[J(g,"value"),ie(g)])),value:y?J(y,"value")||ie(y):"",names:J(p,"data-names")})}let m=t.querySelector(":scope > select");if(m){let x=Array.from(m.options),y=x.find(g=>g.hasAttribute("selected"))||x[0];return O("select",{...l,name:J(m,"name"),options:Tr(x.map(g=>[J(g,"value"),ie(g)])),value:y?J(y,"value")||ie(y):""})}let u=t.querySelector(":scope > textarea");if(u)return O("textarea",{...l,name:J(u,"name"),placeholder:J(u,"placeholder"),value:u.textContent,rows:["2","3","5","8"].includes(J(u,"rows"))?J(u,"rows"):"3"});let f=t.querySelector(":scope > input");if(f&&i)return O("input",{...l,name:J(f,"name"),type:J(f,"type")||"text",placeholder:J(f,"placeholder"),value:J(f,"value"),required:f.hasAttribute("required")})}return null},x0=t=>{let a=t.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||pe(t,"oui-credits")||pe(t,"oui-toasts")||t.hasAttribute("data-page-error")||t.hasAttribute("data-form-error")};function Bs(t,a){if(x0(t))return[];let o=h0(t,a);if(o)return[o];let r=t.tagName.toLowerCase();if(["div","section","main","article"].includes(r)&&!t.id&&Ye(t).length&&Array.from(t.attributes).every(s=>s.name==="class"&&/^(oui-stack|oui-page)?$/.test(s.value.trim())))return Ye(t).flatMap(s=>Bs(s,a));let n=`${r}${t.classList.length?`.${Array.from(t.classList).join(".")}`:""}`;return a.kept.set(n,(a.kept.get(n)||0)+1),[O("html",{html:t.outerHTML})]}var y0=t=>{let a=t.body,o=Array.from(t.querySelectorAll("[data-page]")),r=t.querySelector(".oui-titlebar"),n=Array.from(t.querySelectorAll('.oui-nav a[href^="#"]'));if(!t.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let i=(o.length?o:[t.querySelector(".oui-main")||a]).map((g,M)=>{let v=J(g,"data-page"),A=v&&n.find(E=>J(E,"href")===`#${v}`),C="";if(A){for(let E=A.previousElementSibling;E;E=E.previousElementSibling)if(pe(E,"oui-nav-section")){C=ie(E);break}}return{el:g,slug:v,page:{id:`p${Xe().slice(1)}`,title:ie(A&&A.querySelector("span"))||ie(g.querySelector("h1"))||(v?v.replace(/-/g," "):`Page ${M+1}`),icon:Ta(Ea(A))||"file",section:C,blocks:[]}}}),c={kept:new Map,slugToId:g=>(i.find(M=>M.slug===g)||{page:{}}).page.id||""};for(let g of i){let M=g.el===a?Ye(a).filter(v=>!pe(v,"oui-titlebar")&&!pe(v,"oui-sidebar")):Ye(g.el);g.page.blocks=M.flatMap(v=>Bs(v,c))}let l={v:2,pages:i.map(g=>g.page)},d=[];if(r){l.name=ie(r.querySelector(".oui-brand h2"))||"My app",l.subtitle=ie(r.querySelector(".oui-brand p")),l.logo=ie(r.querySelector(".oui-logo")).slice(0,2);let g=r.querySelector(".oui-user");if(l.top=g?"user":r.querySelector("[data-look]")?"look":"none",g){let M=Array.from(g.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(v=>!v.hasAttribute("data-user-look"));l.user={name:ie(g.querySelector(".oui-user-name"))||"Account",tag:ie(g.querySelector(".oui-tag")),subtitle:ie(g.querySelector('[data-field="subtitle"]')),source:J(g,"data-source"),badge:ie(g.querySelector("[data-badge]")),look:!!g.querySelector("[data-user-look]"),items:M.map(v=>Lt({label:ie(v.querySelector("span"))||ie(v),icon:Ta(Ea(v)),danger:pe(v,"oui-menu-item-danger"),confirm:J(v,"data-confirm"),count:ie(v.querySelector(".oui-count")).replace("+",""),countField:J(v.querySelector(".oui-count"),"data-count-field"),...Xc(v,c.slugToId)}))}}}let p=t.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];l.mark=m||(p&&pe(p,"oui-nav-corner")?"corner":p&&pe(p,"oui-nav-raised")?"raised":p&&pe(p,"oui-nav-tile")?"tile":"bar"),l.nav=pe(a,"oui-app-single")&&i.length>1?"never":"auto";let u=t.querySelector("script[data-accent], script[data-default-accent]");u&&(l.accent=J(u,"data-accent")||J(u,"data-default-accent"),l.colours=u.hasAttribute("data-default-accent"));let f=J(t.documentElement,"lang");["en","de","fr","es","ru"].includes(f)&&(l.lang=f);let x=Array.from(t.querySelectorAll("script:not([src])")).map(g=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(g.textContent)).find(Boolean);if(x)try{l.api=x[1].startsWith('"')?JSON.parse(x[1]):x[1].slice(1,-1)}catch{}if(!l.pages.reduce((g,M)=>g+M.blocks.length,0)&&!r)return null;if(c.kept.size){let g=Array.from(c.kept).map(([M,v])=>v>1?`${M} (${v}\xD7)`:M).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${g}.`)}return{project:l,notes:d,frame:!!r}},w0=t=>{let a;try{a=JSON.parse(t)}catch(r){throw new _t(`This looks like JSON, but it can\u2019t be read: ${r.message}.`)}let o=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!o||!Array.isArray(o.pages))throw new _t('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return o},Zc=t=>{let a=String(t||"").replace(/^﻿/,"");if(!a.trim())throw new _t("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>b0)throw new _t("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new _t("This is not a text file: the page builder imports HTML files and JSON.");let o=a.trim();if(o[0]==="{"||o[0]==="[")return{...Fs(w0(o)),kind:"json",frame:!0};if(!o.includes("<"))throw new _t("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let r=new DOMParser().parseFromString(a,"text/html"),n=r.querySelector("script#one-ui-builder"),s=[];if(n)try{return{...Fs(JSON.parse(n.textContent)),kind:"file",frame:!0}}catch(l){s.push(`The project saved in the file could not be read (${l.message}), so the pages were rebuilt from the markup.`)}let i=y0(r);if(!i)throw new _t("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let c=Fs(i.project);return{project:c.project,notes:[...s,...i.notes,...c.notes.filter(l=>!/^Brought up to date/.test(l))],from:c.from,kind:"markup",frame:i.frame}};function Fs(t){try{return $r(t)}catch(a){throw new _t(`This is not a page builder project. ${a.message}`)}}var Qc=t=>{let a=o=>(o||[]).reduce((r,n)=>r+(n.type==="html"?1:0)+Object.values(n.slots||{}).reduce((s,i)=>s+a(i),0),0);return t.pages.reduce((o,r)=>o+a(r.blocks),0)};var De=(t,a,o=null,r="root")=>{for(let n=0;n<t.length;n+=1){let s=t[n];if(s.id===a)return{block:s,list:t,index:n,parent:o,slot:r};if(s.slots)for(let i of Object.keys(s.slots)){let c=De(s.slots[i],a,s,i);if(c)return c}}return null},zs=t=>t.parent?`${t.parent.id}:${t.slot}`:"@root",ed=(t,a)=>{if(a==="@root")return{list:t.blocks,parent:null,slot:"root"};let[o,r]=a.split(":"),n=De(t.blocks,o);return!n||!n.block.slots||!n.block.slots[r]?null:{list:n.block.slots[r],parent:n.block,slot:r}},td=(t,a)=>t.id===a||Object.values(t.slots||{}).some(o=>o.some(r=>td(r,a))),go=t=>({...t,id:Xe(),props:{...t.props},slots:t.slots&&Object.fromEntries(Object.entries(t.slots).map(([a,o])=>[a,o.map(go)]))}),js=(t,a,o,r)=>{let n=De(t.blocks,a),s=ed(t,o);if(!n||!s||s.parent&&td(n.block,s.parent.id))return!1;let i=r;return n.list===s.list&&n.index<i&&(i-=1),n.list.splice(n.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,n.block),!0},Us=(t,a,o,r)=>{let n=ed(t,o);return n?(n.list.splice(r==null?n.list.length:Math.max(0,Math.min(r,n.list.length)),0,a),!0):!1};var v0=`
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
.oui-optional:empty { display: none; }
[data-bid] .oui-tabs > button[data-tab-for] { pointer-events: auto; cursor: pointer; }
[data-bid] button.oui-col-row, [data-bid] button.oui-back-btn { pointer-events: auto; }
.is-dragging .oui-optional:empty { display: flex; min-height: 2rem; min-width: 6rem; }
.is-drop-target:empty { border-color: rgb(var(--accent-500)); background: rgb(var(--accent-500) / 0.08); }
#drop-line { position: fixed; z-index: 1000; display: none; pointer-events: none; border-radius: 2px; background: rgb(var(--accent-500)); box-shadow: 0 0 0 2px rgb(var(--accent-500) / 0.25); }
#sel-tag {
  position: fixed; z-index: 1000; display: none; pointer-events: none; padding: 2px 6px; border-radius: 4px;
  font: 600 11px/16px ui-sans-serif, system-ui, sans-serif; color: rgb(var(--accent-on)); background: rgb(var(--accent-500));
}
`,k0="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",N0=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${k0}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${Jc}</style><style>${v0}</style></head><body class="oui-app"></body></html>`,M0=1080,_0={desktop:null,tablet:820,phone:390},C0=t=>{let a=t.ownerDocument.defaultView.getComputedStyle(t);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},ad=12,Hs=(t,a,o,r)=>{let n=t.elementFromPoint(a,o);if(!n||r.id&&n.closest(`[data-bid="${r.id}"]`))return null;let s=n.closest("[data-slot]");!s&&n.closest(".oui-main")&&(s=t.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let f=t.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!f)break;let x=f.getBoundingClientRect();if(o-x.top>=ad&&x.bottom-o>=ad)break;i=f,s=f.parentElement&&f.parentElement.closest("[data-slot]")}for(;s;){let f=s.dataset.slot,[x,y]=f==="@root"?[null,null]:f.split(":"),g=x&&t.querySelector(`[data-bid="${x}"]`);if(!g||mt(g.dataset.type,y,r.type))break;i=g,s=g.parentElement&&g.parentElement.closest("[data-slot]")}if(!s||s.dataset.slot==="@root"&&!mt(null,"root",r.type))return null;let c=Array.from(s.children).filter(f=>f.dataset.bid);if(!c.length)return{key:s.dataset.slot,index:0,slot:s};let l=C0(s),d=i;if(!d){let f=1/0;for(let x of c){let y=x.getBoundingClientRect(),g=Math.max(y.left-a,0,a-y.right)+4*Math.max(y.top-o,0,o-y.bottom);g<f&&(f=g,d=x)}}let p=d.getBoundingClientRect(),m=l&&o>=p.top&&o<=p.bottom,u=m?a<p.left+p.width/2:o<p.top+p.height/2;return{key:s.dataset.slot,index:c.indexOf(d)+(u?0:1),slot:s,best:d,before:u,across:m,kids:c}},Er=(t,a)=>{let o=t.getElementById("drop-line");if(t.querySelectorAll(".is-drop-target").forEach(l=>l.classList.remove("is-drop-target")),!a){o.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),o.style.display="none";return}let r=a.best.getBoundingClientRect(),n=a.kids.indexOf(a.best),s=a.kids[a.before?n-1:n+1],i=s&&s.getBoundingClientRect(),c=o.style;if(a.across){let l=a.before?r.left:r.right,d=i&&Math.abs(i.top-r.top)<r.height?(l+(a.before?i.right:i.left))/2:l+(a.before?-4:4);Object.assign(c,{display:"block",left:`${d-1.5}px`,top:`${r.top}px`,width:"3px",height:`${r.height}px`})}else{let l=a.before?r.top:r.bottom,d=i&&(a.before?i.bottom<=r.top:i.top>=r.bottom)?(l+(a.before?i.bottom:i.top))/2:l+(a.before?-4:4);Object.assign(c,{display:"block",left:`${r.left}px`,top:`${d-1.5}px`,width:`${r.width}px`,height:"3px"})}},rd=t=>t.closest(".oui-cols-side")?"side":t.closest(".oui-cols-list")?"list":t.closest(".oui-cols-main")?"main":null,od=(t,a,o)=>{t.querySelectorAll('[data-type="colshell"]').forEach(r=>{let n=r.dataset.bid,s=o[n]||(o[n]={view:null,panes:{}}),i=r.querySelector(":scope > .oui-cols-side"),c=i?"side":"list",l=Array.from(r.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(g=>g.dataset.opens),d=a?a.dataset.bid:null,p=d!==s.picked;s.picked=d,new Set(Array.from(r.querySelectorAll('[data-type="colpane"]')).map(g=>g.parentNode)).forEach(g=>{let M=Array.from(g.children).filter(E=>E.dataset.type==="colpane"),v=g.dataset.slot,A=a&&M.find(E=>E.contains(a));A&&p&&(s.panes[v]=A.dataset.bid);let C=M.find(E=>E.dataset.bid===s.panes[v])||M.find(E=>l.includes(E.dataset.pane))||M[0];M.forEach(E=>{E.hidden=E!==C})});let u=a&&a!==r&&r.contains(a)&&rd(a);u&&p&&(s.view=u);let f=s.view==="side"&&!i?c:s.view||c,x=r.getBoundingClientRect().width,y=x<(Number(r.dataset.narrowBelow)||768);r.dataset.narrow=y?"1":"0",r.dataset.view=y?f:"all",i&&i.classList.toggle("is-rail",!y&&x<(Number(r.dataset.railBelow)||0))})},S0=(t,a,o,r)=>{let n=a.closest('[data-type="colshell"]');if(!n)return!1;let s=o[n.dataset.bid]||(o[n.dataset.bid]={view:null,panes:{}}),i=n.dataset.narrow==="1",c=a.closest("[data-cols-back]");if(c)return s.view=c.dataset.colsBack,s.picked=r,!0;let l=a.closest(".oui-col-row");if(!l)return!1;s.picked=l.closest("[data-bid]").dataset.bid;let d=l.dataset.opens,p=d&&Array.from(n.querySelectorAll('[data-type="colpane"]')).find(u=>u.dataset.pane===d);p&&(s.panes[p.parentNode.dataset.slot]=p.dataset.bid);let m=rd(l);return i&&m!=="main"&&(s.view=m==="side"?"list":"main"),!0},$0=({project:t,pageId:a,selected:o,device:r,drag:n,onSelect:s,onPage:i,onDrop:c,onKey:l,onMenu:d})=>{let p=j(null),m=j(null),[u,f]=k(null),[x,y]=k({w:0,h:0}),g=j({}),M=j({}),v=j({});g.current={onSelect:s,onPage:i,onDrop:c,onKey:l,onMenu:d,selected:o},B(()=>{let N=new ResizeObserver(([K])=>y({w:K.contentRect.width,h:K.contentRect.height}));return N.observe(p.current),()=>N.disconnect()},[]);let A=N=>{let K=N.getElementById("sel-tag"),T=g.current.selected,D=T&&T!=="@app"&&N.querySelector(`[data-bid="${T}"]`);if(!K)return;if(!D){K.style.display="none";return}let te=D.getBoundingClientRect();if(!te.width&&!te.height){K.style.display="none";return}K.textContent=T==="@user"?"User menu":(Te[D.dataset.type]||{}).label||"",Object.assign(K.style,{display:"block",left:`${Math.max(0,te.left-2)}px`,top:`${Math.max(0,te.top-22)}px`})},C=()=>{let N=m.current.contentDocument,K=null,T=()=>{n.current=null,K=null,Er(N,null),N.body.classList.remove("is-dragging"),N.querySelectorAll(".is-dragged").forEach(H=>H.classList.remove("is-dragged"))};N.addEventListener("click",H=>{if(H.preventDefault(),te)return;let R=H.target.closest("[data-page-id]");if(R){g.current.onPage(R.dataset.pageId);return}let z=H.target.closest("[data-tab-for]");if(z){g.current.onSelect(z.dataset.tabFor);return}if(S0(N,H.target,v.current,g.current.selected)){let ge=H.target.closest("[data-cols-back]"),W=ge?g.current.selected:H.target.closest("[data-bid]").dataset.bid;if(od(N,W&&N.querySelector(`[data-bid="${W}"]`),v.current),ge)return}let Z=H.target.closest("[data-bid]");g.current.onSelect(Z?Z.dataset.bid:null)},!0),N.addEventListener("submit",H=>H.preventDefault(),!0),N.addEventListener("contextmenu",H=>{if(H.preventDefault(),D&&D.moving)return;let R=m.current.getBoundingClientRect(),z=R.width/m.current.offsetWidth||1,Z=H.target.closest("[data-bid]");g.current.onMenu({id:Z?Z.dataset.bid:null,x:R.left+H.clientX*z,y:R.top+H.clientY*z})}),N.addEventListener("keydown",H=>g.current.onKey(H)),N.addEventListener("scroll",()=>A(N),!0);let D=null,te=!1;N.addEventListener("dragstart",H=>H.preventDefault()),N.addEventListener("pointerdown",H=>{if(H.button!==0||H.pointerType==="touch")return;let R=H.target.closest("[data-bid]");!R||R.dataset.bid.startsWith("@")||(D={el:R,id:R.dataset.bid,type:R.dataset.type,x:H.clientX,y:H.clientY,moving:!1})}),N.addEventListener("pointermove",H=>{if(!D)return;if(!D.moving){if(Math.hypot(H.clientX-D.x,H.clientY-D.y)<6)return;D.moving=!0,n.current={id:D.id,type:D.type},g.current.onSelect(D.id),D.el.classList.add("is-dragged"),N.body.classList.add("is-dragging","is-moving");try{D.el.setPointerCapture(H.pointerId)}catch{}}let R=N.defaultView,z=N.querySelector(".oui-main"),Z=H.clientY<40?-14:H.clientY>R.innerHeight-40?14:0;Z&&(z&&z.scrollHeight>z.clientHeight?z.scrollTop+=Z:R.scrollBy(0,Z)),K=Hs(N,H.clientX,H.clientY,n.current),Er(N,K)});let ne=H=>{if(!D)return;let R=D;if(D=null,!R.moving)return;let z=H.type==="pointerup"?K:null;T(),N.body.classList.remove("is-moving"),te=!0,setTimeout(()=>{te=!1},0),z&&g.current.onDrop({id:R.id,type:R.type},z.key,z.index)};N.addEventListener("pointerup",ne),N.addEventListener("pointercancel",ne),N.addEventListener("dragover",H=>{n.current&&(K=Hs(N,H.clientX,H.clientY,n.current),Er(N,K),K&&(H.preventDefault(),H.dataTransfer.dropEffect=n.current.id?"move":"copy"))}),N.addEventListener("dragleave",H=>{(!H.relatedTarget||H.relatedTarget.ownerDocument!==N)&&(K=null,Er(N,null))}),N.addEventListener("drop",H=>{H.preventDefault();let R=n.current,z=K||R&&Hs(N,H.clientX,H.clientY,R);T(),R&&z&&g.current.onDrop(R,z.key,z.index)}),N.addEventListener("dragend",T),N.clearDrag=T,f(N)};B(()=>{if(!u)return;let N=()=>{n.current&&u.body.classList.add("is-dragging")},K=()=>u.clearDrag();return document.addEventListener("dragstart",N),document.addEventListener("dragend",K),()=>{document.removeEventListener("dragstart",N),document.removeEventListener("dragend",K)}},[u]);let E=t.accent;B(()=>{if(!u)return;let N=document.documentElement,K=()=>{u.documentElement.classList.toggle("dark",N.classList.contains("dark")),u.documentElement.classList.toggle("glass",N.classList.contains("glass")),u.documentElement.setAttribute("style",N.getAttribute("style")||""),Ua(E,"blue",u.documentElement)};K();let T=new MutationObserver(K);return T.observe(N,{attributes:!0,attributeFilter:["class","style"]}),()=>T.disconnect()},[u,E]),B(()=>{if(!u)return;let N=u.querySelector(".oui-main"),K=N?N.scrollTop:0,T=u.scrollingElement?u.scrollingElement.scrollTop:0;u.body.className=Ls(t);let D=u.createElement("template");D.innerHTML=`${Gc(t,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,D.content.querySelectorAll("meta, base").forEach(ne=>ne.remove()),u.body.replaceChildren(D.content);let te=u.querySelector(".oui-main");te&&(te.scrollTop=K),u.scrollingElement&&(u.scrollingElement.scrollTop=T)},[u,t,a]),B(()=>{if(!u)return;u.querySelectorAll(".is-picked").forEach(K=>K.classList.remove("is-picked"));let N=o&&u.querySelector(`[data-bid="${o}"]`);if(u.querySelectorAll("details[data-bid]").forEach(K=>{K.open=K.dataset.bid===o}),u.querySelectorAll('[data-type="tabs"]').forEach(K=>{let T=Array.from(K.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!T.length)return;let D=N&&T.find(ne=>ne.contains(N));D&&(M.current[K.dataset.bid]=D.dataset.bid);let te=T.find(ne=>ne.dataset.bid===M.current[K.dataset.bid])||T[0];T.forEach(ne=>{ne.hidden=ne!==te}),K.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(ne=>ne.setAttribute("aria-selected",String(ne.dataset.tabFor===te.dataset.bid)))}),od(u,N,v.current),N){N.classList.add("is-picked");let K=N.getBoundingClientRect(),T=u.defaultView;(K.bottom<0||K.top>T.innerHeight)&&N.scrollIntoView({block:"center"})}A(u)},[u,t,a,o,r,x.w]);let G=_0[r]||Math.max(x.w,M0),Y=x.w?Math.min(1,x.w/G):1,ae=r!=="desktop";return e("div",{ref:p,className:`relative h-full w-full overflow-hidden rounded-2xl ${ae?"bg-gray-200/50 dark:bg-gray-900/40":""}`},e("iframe",{ref:m,title:"The page being built",srcDoc:N0,sandbox:"allow-same-origin allow-scripts",onLoad:C,className:`absolute top-0 border-0 bg-transparent ${ae?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${G}px`,height:`${x.h/Y}px`,left:`${Math.max(0,(x.w-G*Y)/2)}px`,transform:`scale(${Y})`,transformOrigin:"top left"}}))},nd=$0;var La=({icon:t,title:a,subtitle:o,actions:r,children:n})=>e("section",{className:"panel rounded-2xl overflow-hidden"},e("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},e("div",{className:"flex items-center gap-2.5 min-w-0"},t&&e(Qe,{icon:t,className:"w-8! h-8!"}),e("div",{className:"min-w-0"},e("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),o&&e("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},o))),r&&e("div",{className:"flex items-center gap-0.5 shrink-0"},r)),e("div",{className:"p-3 space-y-3"},n)),A0=({value:t,onChange:a,optional:o})=>{let[r,n]=k(!1),[s,i]=k(""),c=_r.filter(l=>l.toLowerCase().includes(s.toLowerCase()));return e("div",null,e("button",{type:"button",onClick:()=>n(!r),"aria-expanded":r,className:`${je} flex! items-center gap-2 text-left`},t?e(L,{icon:t}):e("span",{className:"w-4"}),e("span",{className:"flex-1 truncate"},t||"No icon"),e(L,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${r?"rotate-180":""}`})),r&&e("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},e("input",{className:je,placeholder:"Find an icon",value:s,onInput:l=>i(l.currentTarget.value),"aria-label":"Find an icon"}),e("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},o&&e("button",{type:"button",title:"No icon",onClick:()=>{a(""),n(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},e(L,{icon:"ban"})),c.map(l=>e("button",{key:l,type:"button",title:l,"aria-label":l,onClick:()=>{a(l),n(!1)},className:`h-8 rounded-lg flex items-center justify-center ${l===t?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},e(L,{icon:l}))))))},T0=({f:t,value:a,onChange:o,pages:r})=>{let n=`insp-${t.key}`,s=t.hint&&e("p",{className:Et},t.hint);if(t.type==="toggle")return e("div",null,e(At,{size:"sm",checked:!!a,onChange:o},e("span",{className:"text-sm text-gray-700 dark:text-gray-300"},t.label)),s);let i;if(t.type==="textarea")i=e("textarea",{id:n,rows:t.rows||3,spellcheck:!t.mono,className:`${je} ${t.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:c=>o(c.currentTarget.value)});else if(t.type==="select"||t.type==="page"){let c=t.type==="page"?[["","Pick a page"],...r.map(l=>[l.id,l.title])]:t.options;i=e("select",{id:n,className:je,value:a??"",onChange:l=>o(l.currentTarget.value)},c.map(([l,d])=>e("option",{key:l,value:l},d)))}else t.type==="icon"?i=e(A0,{value:a,onChange:o,optional:!0}):t.type==="accent"?i=e("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":t.label},Ft.map(c=>e("button",{key:c.id,type:"button",role:"radio","aria-checked":c.id===a,title:c.label,"aria-label":c.label,onClick:()=>o(c.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${c.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Kt(c)}}))):i=e("input",{id:n,className:je,value:a??"",placeholder:t.placeholder,onInput:c=>o(c.currentTarget.value)});return e("div",null,e("label",{className:Ae,htmlFor:t.type==="icon"||t.type==="accent"?void 0:n},t.label),i,s)},ua=({fields:t,values:a,onChange:o,pages:r})=>t.filter(n=>!n.show||n.show(a)).map(n=>e(T0,{key:n.key,f:n,value:a[n.key],onChange:s=>o(n.key,s),pages:r})),sd=({block:t,pages:a,onProp:o,onParent:r,onUp:n,onDown:s,onCopy:i,onDelete:c})=>{let l=Te[t.type],d=l.fields.filter(m=>m.group!=="backend"),p=l.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(t.props)));return e(w,null,e(La,{icon:l.icon,title:l.label,subtitle:l.hint,actions:e(w,null,r&&e(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Pick what holds it"),e(F,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:n},"Move up (Alt+\u2191)"),e(F,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),e(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),e(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:c,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?e(ua,{fields:d,values:t.props,onChange:o,pages:a}):e("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),p.length>0&&e(La,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},e(ua,{fields:p,values:t.props,onChange:o,pages:a})))},id=({project:t,page:a,onPage:o,onLeft:r,onRight:n,onCopy:s,onDelete:i})=>e(La,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Es(t)[a.id]}`,actions:e(w,null,e(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Earlier in the page list"),e(F,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:n},"Later in the page list"),e(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),e(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:t.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},e(ua,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:o})),Ws=({project:t,onApp:a,onUser:o,onRestart:r})=>e(La,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},e(ua,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:Bc,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:t,onChange:(n,s)=>a(n,n==="logo"?s.slice(0,2):s)}),e("div",{className:"pt-1 flex flex-wrap gap-2"},t.top==="user"&&e(F,{variant:"secondary",size:"xs",icon:"user",onClick:o},"The user menu"),e(F,{variant:"secondary",size:"xs",icon:"rollback",onClick:r},"Start again from the sample"))),E0=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:t=>t.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:t=>t.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:t=>t.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:t=>t.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:t=>t.action==="api"},{key:"message",label:"It says",type:"text",show:t=>t.action==="toast"||t.action==="api"&&!t.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:t=>t.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],L0=({items:t,pages:a,onItems:o,onAdd:r})=>{let[n,s]=k(null);return e("div",{className:"space-y-1.5"},t.map((i,c)=>e("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},e("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},e("button",{type:"button","aria-expanded":n===i.id,onClick:()=>s(n===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?e(L,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):e("span",{className:"w-3.5"}),e("span",{className:"truncate"},i.label||"Entry")),e(F,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:c===0,onClick:()=>o(l=>l.splice(c-1,0,l.splice(c,1)[0]))},"Move up"),e(F,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:c===t.length-1,onClick:()=>o(l=>l.splice(c+1,0,l.splice(c,1)[0]))},"Move down"),e(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>o(l=>l.splice(c,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),n===i.id&&e("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},e(ua,{fields:E0,values:i,pages:a,onChange:(l,d)=>o(p=>{p[c][l]=d},`entry:${i.id}:${l}`)})))),e(F,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(r())},"Entry"))},ld=({project:t,onUser:a,onItems:o,onAdd:r,onApp:n})=>{let s=t.user;return e(w,null,e(La,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:e(F,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:n},"The app\u2019s settings")},e(ua,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),e("div",null,e("span",{className:Ae},"Entries"),e(L0,{items:s.items||[],pages:t.pages,onItems:o,onAdd:r}))),e(La,{icon:"server",title:"Backend",subtitle:"Who is signed in"},e(ua,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var ud="oneui_builder",O0=100,D0=()=>{try{let t=JSON.parse(localStorage.getItem(ud));if(t&&Array.isArray(t.pages)&&t.pages.length)return $r(t).project}catch{}return Ss()},qs=t=>JSON.parse(JSON.stringify(t)),Vs=t=>`${String(t.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Ks=(t,a,o="text/html")=>{let r=URL.createObjectURL(new Blob([a],{type:o})),n=document.createElement("a");n.href=r,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e4)},cd=t=>{let a=O(t);if(t==="form"&&(a.slots.body=[O("input")]),t==="tabs"){let o=O("tab",{label:"Overview",icon:"main"});o.slots.body=[O("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[o,O("tab",{label:"Details",icon:"list"})]}return a},P0=({drag:t,onAdd:a})=>e("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},e("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),_s.map(o=>e("div",{key:o},e("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},o),e("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(Te).filter(([,r])=>r.group===o).map(([r,n])=>e("button",{key:r,type:"button",draggable:!0,title:n.hint||n.label,onDragStart:s=>{t.current={type:r},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",r)},onDragEnd:()=>{t.current=null},onClick:()=>a(r),className:`${et} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},e(L,{icon:n.icon,size:18}),e("span",{className:"max-w-full truncate"},n.label))))))),R0=({open:t,onClose:a,project:o,pageId:r})=>{let[n,s]=k("app"),[i,c]=k("inline"),l=ja(()=>t?n==="app"?Sr(o,{inline:i==="inline"}):n==="project"?`${JSON.stringify(o,null,2)}
`:Vc(o,r):"",[t,n,i,o,r]),d=o.pages.find(p=>p.id===r);return e(Be,{isOpen:t,onClose:a,title:"The code",size:"xl",footer:e(w,null,e(F,{variant:"secondary",icon:"close",onClick:a},"Close"),e(F,{variant:"secondary",icon:"copy",onClick:async()=>we(await lr(l)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),n==="app"&&e(F,{icon:"download",onClick:()=>Ks(Vs(o),l)},"Download"),n==="project"&&e(F,{icon:"download",onClick:()=>Ks(Vs(o).replace(/\.html$/,".json"),l,"application/json")},"Download"))},e("div",{className:"space-y-3"},e("div",{className:"flex flex-wrap items-center gap-3"},e(wt,{value:n,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),n==="app"&&e(wt,{value:i,onChange:c,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},n==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":n==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":e(w,null,"The file loads One UI from beside it: put ",e("code",{className:"text-xs"},"one-ui-plain.css")," and ",e("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",e("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),e("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},l)))},I0=({open:t,onClose:a,onAdd:o})=>{let[r,n]=k("blank"),[s,i]=k("");B(()=>{t&&(n("blank"),i(""))},[t]);let c=()=>o(r,s.trim()||Aa[r].page.title);return e(Be,{isOpen:t,onClose:a,title:"A new page",size:"md",onConfirm:c,confirmLabel:"Add the page",confirmIcon:"plus"},e("div",{className:"space-y-4"},e("div",null,e("label",{className:Ae,htmlFor:"new-page-title"},"Name"),e("input",{id:"new-page-title",className:je,value:s,placeholder:Aa[r].page.title,onInput:l=>i(l.currentTarget.value),onKeyDown:l=>{l.key==="Enter"&&c()}})),e("div",null,e("div",{className:Ae},"Start from"),e("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(Aa).map(([l,d])=>e("button",{key:l,type:"button",onClick:()=>n(l),"aria-pressed":r===l,className:`${et} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${r===l?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},e(L,{icon:d.icon,size:20,className:r===l?"text-blue-600 dark:text-blue-400":"text-gray-500"}),e("span",{className:"min-w-0"},e("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),e("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},F0=({open:t,onClose:a,onImport:o})=>{let[r,n]=k(""),[s,i]=k(""),[c,l]=k(""),[d,p]=k(!1),m=j(null);B(()=>{t||(n(""),i(""),l(""),p(!1))},[t]);let u=async x=>{if(x){if(l(""),x.size>20*1024*1024){l(`${x.name} is too large to be a page (more than 20 MB).`);return}try{n(await x.text()),i(x.name)}catch(y){l(`${x.name} could not be read: ${y.message}`)}}};return e(Be,{isOpen:t,onClose:a,title:"Import",size:"lg",onConfirm:()=>l(o(r,s||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},e("div",{className:"space-y-3"},e("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),e("div",{className:"flex flex-wrap items-center gap-2"},e(F,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),e("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},s||"or drop one on the box below")),e("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:x=>{u(x.currentTarget.files[0]),x.currentTarget.value=""}}),e("div",null,e("label",{className:Ae,htmlFor:"import-text"},"Or paste the text"),e("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${je} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:r,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:x=>{n(x.currentTarget.value),i(""),l("")},onDragOver:x=>{x.dataTransfer.types.includes("Files")&&(x.preventDefault(),p(!0))},onDragLeave:()=>p(!1),onDrop:x=>{x.dataTransfer.files.length&&(x.preventDefault(),p(!1),u(x.dataTransfer.files[0]))}})),c&&e(ea,{tone:"error"},c)))},at=({children:t})=>e("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},t),B0=({open:t,onClose:a})=>e(Be,{isOpen:t,onClose:a,title:"Linking your backend",size:"lg"},e("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},e("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),e("p",null,"In ",e("b",null,"The app")," (click the title bar on the canvas), set ",e("b",null,"Server address"),", e.g. ",e(at,null,"https://api.example.com"),". It is ",e(at,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",e(at,null,"API_HEADERS")," beside it.")),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),e("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",e("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),e("ul",{className:"list-disc pl-5 mt-1 space-y-1"},e("li",null,"a figure with ",e(at,null,"/api/stats")," and field ",e(at,null,"orders.today")," shows ",e(at,null,'{ "orders": { "today": 128 } }')," as 128"),e("li",null,"a table takes a list of objects, ",e(at,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),e("li",null,"a progress bar takes 0 to 1, or a percent"),e("li",null,"a status corner (on a card, figure or fact, ",e("b",null,"Status corner")," set to From the server) takes a word: ",e(at,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),e("p",null,"A form with ",e("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",e("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",e(at,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),e("div",null,e("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),e("p",null,"Click the user menu top right and set ",e("b",null,"Read from"),", e.g. ",e(at,null,"/api/me"),", answering ",e(at,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",e("b",null,"Sign out")," entry calls ",e(at,null,"/api/logout")," with a POST, then goes to the address under ",e("b",null,"Then go to"),", say your sign-in page.")),e("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",e(at,null,"data-")," attribute on its element, and the script explains itself."))),dd=(t,a,o,r="auto")=>{let n=mt(null,"root",a)?{key:"@root",index:null}:null,s=o&&o!=="@app"&&De(t.blocks,o);if(!s)return n;if(r!=="after"){let c=Te[s.block.type],d=(c.slots?Object.keys(c.slots).sort((p,m)=>+!!c.slots[p].optional-+!!c.slots[m].optional):[]).find(p=>mt(s.block.type,p,a));if(d)return{key:`${s.block.id}:${d}`,index:null};if(r==="inside")return null}let i=s;for(;i&&!mt(i.parent&&i.parent.type,i.slot,a);)i=i.parent?De(t.blocks,i.parent.id):null;return i?{key:zs(i),index:i.index+1}:n},Gs=(t,a=()=>!0)=>_s.map(o=>({label:o,items:Object.entries(Te).filter(([r,n])=>n.group===o&&a(r)).map(([r,n])=>({label:n.label,icon:n.icon,onClick:()=>t(r)}))})).filter(o=>o.items.length),z0=({theme:t,onExit:a})=>{let[o,r]=k(D0),[n,s]=k(()=>o.pages[0].id),[i,c]=k(null),[l,d]=k("desktop"),[p,m]=k(null),[u,f]=k(null),[x,y]=k(null),g=j({past:[],future:[],key:null,at:0}),M=j(null),v=j(null),A=j(null),C=o.pages.find(_=>_.id===n)||o.pages[0];B(()=>{let _=setTimeout(()=>{try{localStorage.setItem(ud,JSON.stringify(o))}catch{}},300);return()=>clearTimeout(_)},[o]);let E=(_,P=null)=>{let I=g.current,oe=Date.now();P&&P===I.key&&oe-I.at<1500||(I.past.push(JSON.stringify(o)),I.past.length>O0&&I.past.shift()),I.future=[],I.key=P,I.at=oe;let de=qs(o);_(de,de.pages.find(me=>me.id===C.id)||de.pages[0]),r(de)},G=_=>{let P=JSON.parse(_);r(P),P.pages.some(I=>I.id===n)||s(P.pages[0].id),i&&!i.startsWith("@")&&!P.pages.some(I=>De(I.blocks,i))&&c(null)},Y=()=>{let _=g.current;_.past.length&&(_.future.push(JSON.stringify(o)),_.key=null,G(_.past.pop()))},ae=()=>{let _=g.current;_.future.length&&(_.past.push(JSON.stringify(o)),_.key=null,G(_.future.pop()))},N=i&&i!=="@app"?De(C.blocks,i):null,K=(_,P,I)=>{let oe=!1;if(!dd(C,_.type,P,I)){we(_.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${Te[_.type].label} can\u2019t go there.`,"info");return}E((de,me)=>{let Se=dd(me,_.type,P,I);Se&&(oe=Us(me,_,Se.key,Se.index))}),oe&&c(_.id)},T=(_,P=i,I="auto")=>K(cd(_),P,I),D=(_,P,I)=>{if(_.id)E((oe,de)=>js(de,_.id,P,I)),c(_.id);else{let oe=cd(_.type);E((de,me)=>Us(me,oe,P,I)),c(oe.id)}},te=(_,P)=>E((I,oe)=>{De(oe.blocks,i).block.props[_]=P},`${i}:${_}`),ne=(_,P=i)=>{let I=P&&De(C.blocks,P);if(!I)return;let oe=I.index+_;if(oe>=0&&oe<I.list.length){E((me,Se)=>{let Le=De(Se.blocks,P);Le.list.splice(Le.index,1),Le.list.splice(oe,0,Le.block)});return}if(!I.parent)return;let de=De(C.blocks,I.parent.id);mt(de.parent?de.parent.type:null,de.slot,I.block.type)&&E((me,Se)=>{js(Se,P,zs(de),de.index+(_>0?1:0))})},H=(_=i)=>{let P=_&&De(C.blocks,_);if(!P)return;let I=go(P.block);E((oe,de)=>{let me=De(de.blocks,_);me.list.splice(me.index+1,0,I)}),c(I.id)},R=(_=i)=>{let P=_&&De(C.blocks,_);if(!P)return;let I=P.list[P.index+1]||P.list[P.index-1]||P.parent;E((oe,de)=>{let me=De(de.blocks,_);me.list.splice(me.index,1)}),c(I?I.id:null)},z=(_=i)=>{let P=_&&De(C.blocks,_);P&&(v.current=qs(P.block))},Z=(_=i)=>{z(_),R(_)},ge=(_=i,P="after")=>{v.current&&K(go(v.current),_,P)},W=(_,P)=>E((I,oe)=>{oe[_]=P},`page:${C.id}:${_}`),V=(_,P)=>E(I=>{I[_]=P},`app:${_}`),ve=(_,P)=>E(I=>{I.user[_]=P},`user:${_}`),_e=(_,P=null)=>E(I=>{_(I.user.items)},P),Ce=()=>{let _=Lt({label:"New entry",icon:"file",page:C.id});return _e(P=>{let I=P.findIndex(oe=>oe.danger);P.splice(I<0?P.length:I,0,_)}),c("@user"),_.id},Ee=(_,P)=>{let I=mo(_,P);E(oe=>{oe.pages.splice(oe.pages.findIndex(de=>de.id===C.id)+1,0,I)}),s(I.id),c(null),m(null)},ye=_=>E(P=>{let I=P.pages.findIndex(de=>de.id===C.id),oe=I+_;oe<0||oe>=P.pages.length||P.pages.splice(oe,0,P.pages.splice(I,1)[0])}),ce=()=>{let _={...qs(C),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${C.title} (copy)`};_.blocks=_.blocks.map(go),E(P=>{P.pages.splice(P.pages.findIndex(I=>I.id===C.id)+1,0,_)}),s(_.id),c(null)},qe=()=>{let _=o.pages.findIndex(I=>I.id===C.id),P=o.pages[_+1]||o.pages[_-1];E(I=>{I.pages=I.pages.filter(oe=>oe.id!==C.id)}),s(P.id),c(null),m(null),we(`\u201C${C.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},ot=_=>{E(P=>{Object.keys(P).forEach(I=>delete P[I]),Object.assign(P,_)}),s(_.pages[0].id),c(null)},bo=()=>{ot(Ss()),m(null)},Ot=()=>{let _=window.open("","_blank");if(!_){we("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}_.opener=null;let P=_.document;P.title=`${o.name||"My app"} (preview)`;let I=P.createElement("style");I.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",P.head.appendChild(I);let oe=P.createElement("iframe");oe.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),oe.setAttribute("title",o.name||"My app"),oe.srcdoc=Sr(o),P.body.appendChild(oe)},rt=()=>Ks(Vs(o),Sr(o)),Ct=(_,P)=>{let I;try{I=Zc(_)}catch(Le){return Le.message||String(Le)}I.frame?ot(I.project):(E(Le=>{Le.pages.push(...I.project.pages)}),s(I.project.pages[0].id),c(null)),m(null);let oe=I.project.pages.length,de=`${oe} page${oe===1?"":"s"}`;we(I.frame?`Imported ${P}: ${de}.`:`Imported ${P}: ${de} added.`);let me=[...I.notes],Se=Qc(I.project);return Se&&me.push(`It has HTML of its own in ${Se===1?"one place":`${Se} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),f(me.length?{tone:I.kind==="markup"||Se?"warning":"info",title:`What happened to ${P}`,lines:me}:null),""},ho=({id:_,x:P,y:I})=>{let oe=!!v.current,de=oe&&v.current.type;if(_==="@user"){c("@user"),y({x:P,y:I,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>c("@user")},{label:"New entry",icon:"plus",onClick:Ce},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>c("@app")}]});return}if(_==="@app"){c("@app"),y({x:P,y:I,title:o.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>c("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Ot},{label:"Download",icon:"download",onClick:rt}]});return}let me=_&&De(C.blocks,_);if(!me){c(null),y({x:P,y:I,title:C.title,items:[{label:"Add",icon:"plus",items:Gs(St=>T(St,null))},{label:"Paste",icon:"download",disabled:!oe,onClick:()=>ge(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>c(null)},"separator",{label:"Undo",icon:"rollback",disabled:!g.current.past.length,onClick:Y},{label:"Redo",icon:"refresh",disabled:!g.current.future.length,onClick:ae}]});return}c(_);let Se=Te[me.block.type],Le=!!Se.slots,Da=St=>Le&&Object.keys(Se.slots).some(pa=>mt(me.block.type,pa,St));y({x:P,y:I,title:Se.label,items:[{label:"Add after it",icon:"plus",items:Gs(St=>T(St,_,"after"))},Le&&{label:"Add inside it",icon:"layers",items:Gs(St=>T(St,_,"inside"),Da)},"separator",{label:"Cut",icon:"swap",onClick:()=>Z(_)},{label:"Copy",icon:"copy",onClick:()=>z(_)},{label:"Paste after it",icon:"download",disabled:!oe,onClick:()=>ge(_,"after")},Le&&{label:"Paste inside it",icon:"download",disabled:!oe||!Da(de),onClick:()=>ge(_,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>H(_)},"separator",{label:"Move up",icon:"arrowUp",disabled:me.index===0,onClick:()=>ne(-1,_)},{label:"Move down",icon:"arrowDown",disabled:me.index===me.list.length-1,onClick:()=>ne(1,_)},me.parent&&{label:`Pick the ${Te[me.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>c(me.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>R(_)}]})},Ze=j(null);Ze.current=_=>{let P=_.target;if(p||x||P&&P.closest&&P.closest('input, textarea, select, [contenteditable="true"]'))return;let I=_.ctrlKey||_.metaKey,oe=_.key.toLowerCase();I&&oe==="z"?(_.preventDefault(),_.shiftKey?ae():Y()):I&&oe==="y"?(_.preventDefault(),ae()):I&&oe==="d"&&N?(_.preventDefault(),H()):I&&oe==="c"&&N?(_.preventDefault(),z()):I&&oe==="x"&&N?(_.preventDefault(),Z()):I&&oe==="v"&&v.current?(_.preventDefault(),ge()):(_.key==="Delete"||_.key==="Backspace")&&N?(_.preventDefault(),R()):_.altKey&&_.key==="ArrowUp"&&N?(_.preventDefault(),ne(-1)):_.altKey&&_.key==="ArrowDown"&&N?(_.preventDefault(),ne(1)):_.key==="Escape"&&c(null)},B(()=>{let _=P=>Ze.current(P);return document.addEventListener("keydown",_),()=>document.removeEventListener("keydown",_)},[]);let Ge=g.current;return e("div",{ref:A,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},e("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},e(F,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),e("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},e("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},e(L,{icon:"hammer",size:20})),e("div",{className:"min-w-0"},e("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),e("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),e("div",{className:"flex flex-wrap items-center gap-2"},e(F,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:Y,disabled:!Ge.past.length},"Undo (Ctrl+Z)"),e(F,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:ae,disabled:!Ge.future.length},"Redo (Ctrl+Y)"),e(F,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),e(F,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),e(F,{variant:"outline",icon:"external",onClick:Ot},"Preview"),e(F,{icon:"download",onClick:rt},"Download"),e(F,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),t&&e(ha,{...t}))),e("div",{className:"flex flex-wrap items-center gap-2"},e(wt,{value:C.id,onChange:_=>{s(_),c(null)},items:o.pages.map(_=>({id:_.id,label:_.title||"Untitled"}))}),e(F,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),e("div",{className:"flex-1"}),e(wt,{value:l,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),u&&e(ea,{tone:u.tone,title:u.title,onClose:()=>f(null)},e("ul",{className:"list-disc pl-4 space-y-0.5"},u.lines.map(_=>e("li",{key:_},_)))),e("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},e(P0,{drag:M,onAdd:_=>T(_)}),e("div",{className:"h-[75vh] lg:h-auto min-h-0"},e(nd,{project:o,pageId:C.id,selected:i,device:l,drag:M,onSelect:c,onPage:_=>{s(_),c(null)},onDrop:D,onKey:_=>Ze.current(_),onMenu:ho})),e("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},N?e(sd,{block:N.block,pages:o.pages,onProp:te,onParent:N.parent?()=>c(N.parent.id):null,onUp:()=>ne(-1),onDown:()=>ne(1),onCopy:()=>H(),onDelete:()=>R()}):i==="@user"&&o.top==="user"?e(ld,{project:o,onUser:ve,onItems:_e,onAdd:Ce,onApp:()=>c("@app")}):e(w,null,i!=="@app"&&e("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&e(Ws,{project:o,onApp:V,onUser:()=>c("@user"),onRestart:()=>m("restart")}),e(id,{project:o,page:C,onPage:W,onLeft:()=>ye(-1),onRight:()=>ye(1),onCopy:ce,onDelete:()=>m("delete-page")}),i!=="@app"&&e(Ws,{project:o,onApp:V,onUser:()=>c("@user"),onRestart:()=>m("restart")})))),e(Qt,{menu:x,onClose:()=>y(null)}),e(R0,{open:p==="code",onClose:()=>m(null),project:o,pageId:C.id}),e(I0,{open:p==="page",onClose:()=>m(null),onAdd:Ee}),e(B0,{open:p==="help",onClose:()=>m(null)}),e(F0,{open:p==="import",onClose:()=>m(null),onImport:Ct}),e(Be,{isOpen:p==="delete-page",onClose:()=>m(null),title:`Delete \u201C${C.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:qe,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),e(Be,{isOpen:p==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:bo,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),e(Ja,null))},pd=z0;var fe=new URLSearchParams(location.search);fe.has("dark")&&He("darkMode",fe.get("dark")==="1");fe.has("accent")&&He("accentColor",fe.get("accent"));fe.has("glass")&&He("surfaceGlass",fe.get("glass")==="1");fe.has("wallpaper")&&He("wallpaper",fe.get("wallpaper"));fe.has("layout")&&He("uiLayout",fe.get("layout"));if(fe.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var j0=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],U0=t=>t>.85?"bg-red-500":t>.7?"bg-amber-500":"bg-blue-500",H0=t=>`${Math.round(t*100)}%`,Lr=({label:t,value:a,detail:o,color:r})=>e("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},e("div",{className:"flex items-baseline justify-between"},e("span",{className:"text-xs text-gray-500 dark:text-gray-400"},t),e("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},H0(a))),e(ta,{value:a,tone:r||U0(a)}),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},o)),W0=()=>{let[t]=k(bs),[a]=k(()=>br(5)),[o]=k(()=>hs(5)),[r]=k(()=>ys(5)),[n,s]=k("details"),[i,c]=On("overview"),[l,d]=k(!1),[p,m]=k(fe.get("help")==="1"),u=a.filter(x=>x.status!=="success").length,f=()=>{d(!0),setTimeout(()=>{d(!1),we("Up to date.")},700)};return e("div",{className:"space-y-6"},e(yt,{icon:"main",title:"Overview",subtitle:`${t.name} \xB7 ${t.members} members \xB7 started ${t.created}`,onHelp:()=>m(!0)},e(Dn,{on:i,onChange:c,onRefresh:f,busy:l,every:30}),e(F,{icon:"plus"},"New task")),e(Be,{isOpen:p,onClose:()=>m(!1),title:"About this page",size:"sm"},e("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},e("p",null,"The overview shows how ",t.name," stands: progress, budget, storage and how the team feels about it."),e("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),e("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},e(Lr,{label:"Progress",value:t.progress,detail:`${se(10,60)} of ${se(61,90)} tasks done`,color:"bg-blue-500"}),e(Lr,{label:"Budget used",value:t.budget,detail:`\u20AC${se(2,40)},${se(100,999)} of \u20AC${se(41,60)},000`}),e(Lr,{label:"Storage",value:t.storage,detail:`${se(2,40)} GB of 50 GB`}),e(Lr,{label:"Happiness",value:t.happiness,detail:`From ${se(20,90)} answers`,color:"bg-green-500"})),e("div",{className:"grid gap-6 xl:grid-cols-3"},e(Ln,{className:"xl:col-span-2",value:n,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:t.name,icon:"info"},{id:"team",title:"Team",subtitle:u?`${u} away or offline`:"Everyone online",icon:"user",iconTone:u?"text-amber-500":"text-green-600"}]},n==="details"?e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Me,{label:"Project ID",value:t.id}),e(Me,{label:"Owner",value:t.owner,mono:!1}),e(Me,{label:"Contact",value:fc(t.owner)}),e(Me,{label:"Office",value:t.city,mono:!1}),e(Me,{label:"Started",value:t.created,mono:!1}),e(Me,{label:"Version",value:gs()})):e("div",{className:"space-y-2"},a.map(x=>e("div",{key:x.name,className:`${et} px-3 py-2 flex items-center justify-between gap-3`},e("div",{className:"flex items-center gap-3 min-w-0"},e(L,{icon:"user",className:"text-gray-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},x.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.role))),e(Ie,{status:x.status,label:x.statusLabel}))))),e(be,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},e("ul",{className:"space-y-3"},r.map((x,y)=>e("li",{key:y,className:"flex items-start gap-3"},e("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm text-gray-900 dark:text-white"},x.who," ",x.text),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.ago))))))),e(be,{title:"Tasks",subtitle:`${o.filter(x=>x.done).length} of ${o.length} done`,icon:"check",actions:e(F,{variant:"secondary",size:"xs",icon:"plus"},"Add")},e("table",{className:"data-table w-full text-sm"},e("thead",null,e("tr",null,e("th",null,"Task"),e("th",null,"Owner"),e("th",null,"Due"),e("th",null,"Status"),e("th",{className:"text-right"},"Actions"))),e("tbody",null,o.map(x=>e("tr",{key:x.title},e("td",{className:"font-medium text-gray-900 dark:text-white"},x.title),e("td",{className:"text-gray-600 dark:text-gray-300"},x.owner),e("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},x.due),e("td",null,e(Ie,{status:x.status,label:x.statusLabel})),e("td",{className:"text-right whitespace-nowrap"},e(F,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),e(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ft=({title:t,subtitle:a,icon:o,children:r})=>e(be,{title:t,subtitle:a,icon:o},r),q0=[{id:"ext4",picture:"blocks",text:"Simple and proven",badge:"Recommended",read:1,write:1,snap:"No"},{id:"xfs",picture:"fast",text:"Fast with large files",read:2,write:2,snap:"No"},{id:"btrfs",picture:"layers",text:"Snapshots and compression",read:0,write:-1,snap:"Yes"}],md=[{id:"raid6",title:"Two drives may fail",term:"RAID 6",drives:4,parity:2,use:2,fail:"2 drives",read:1,write:-2,badge:"Recommended",pros:["Any two drives may fail."],cons:["Two drives of space go to the protection."]},{id:"linear",title:"Joined end to end",drives:4,how:"chain",use:4,fail:"none",read:0,write:0},{id:"raid3",title:"Three copies",drives:5,copies:"all",use:0,fail:"",off:"At least 5 drives"}],G0=()=>{let[t,a]=k(!1),[o,r]=k(0),[n,s]=k("ext4"),[i,c]=k("raid6"),[l,d]=k("media"),p=md.find(u=>u.id===i);return e(w,null,e(F,{icon:"plus",onClick:()=>{r(0),a(!0)}},"Create volume"),e(Un,{isOpen:t,onClose:()=>a(!1),title:"Create volume",steps:[{id:"name",label:"Name & file system",problem:l?"":"The volume needs a name."},{id:"safe",label:"Protection"},{id:"check",label:"Review"}],step:o,onStep:r,onFinish:()=>{a(!1),we("Volume created.")},info:o>0&&e(Zn,{label:"Space",parts:[{label:"Usable",value:p.use,text:`${p.use*8} TB`,tone:"use"},{label:"For protection",value:4-p.use,text:`${(4-p.use)*8} TB`,tone:"safe"}]})},o===0&&e("div",{className:"space-y-5"},e("label",{className:"block max-w-sm text-sm font-semibold text-gray-900 dark:text-white"},"Name",e("input",{type:"text",className:"mt-2 w-full px-3 py-1.5 rounded-lg text-sm font-normal border border-gray-300 dark:border-transparent bg-white dark:bg-white/10",value:l,onInput:u=>d(u.currentTarget.value)})),e(er,{label:"File system",note:"Cannot be changed later",value:n,onChange:s,min:210},q0.map(u=>e(tr,{key:u.id,value:u.id,title:u.id,text:u.text,badge:u.badge,picture:e(rr,{name:u.picture}),facts:[{label:"Speed",value:e(ir,{items:[{label:"Read",level:u.read},{label:"Write",level:u.write}]})},{label:"Snapshots",value:u.snap,tone:u.snap==="Yes"?"good":"quiet"}]}))),e(sr,{lead:"Compared with each other"})),o===1&&e("div",{className:"space-y-3"},e(Xn,null),e(er,{label:"Protection",value:i,onChange:c},md.map(u=>e(tr,{key:u.id,row:!0,value:u.id,title:u.title,term:u.term,badge:u.badge,disabled:!!u.off,reason:u.off,pros:u.pros,cons:u.cons,picture:e(Jn,{drives:u.drives,parity:u.parity,copies:u.copies,how:u.how}),facts:u.off?[]:[{label:"Usable",value:`${u.use*8} TB`,width:"4rem"},{label:"Speed",value:e(ir,{items:[{label:"Read",level:u.read},{label:"Write",level:u.write}]}),width:"9rem"},{label:"May fail",value:u.fail,tone:u.fail==="none"?"bad":"good",width:"4.5rem"}]})))),o===2&&e(jn,{onEdit:r,rows:[{label:"Name",value:l,step:0},{label:"File system",value:n,step:0},{label:"Protection",value:p.title,step:1}]})))},Oa=({children:t})=>e("div",{className:`${et} px-3 py-2 flex items-center justify-between gap-3 text-sm`},t),V0=()=>{let[t,a]=k("status"),[o]=k(()=>xs());return e(ro,{side:"left",value:t,onChange:a,label:"Server views",actions:e(F,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${se(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${o.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},t==="status"&&e("div",{className:"flex flex-wrap justify-around gap-4 py-2"},e(st,{label:"CPU",pct:o.cpu}),e(st,{label:"Memory",pct:o.memory}),e(st,{label:"Storage",pct:o.storage})),t==="storage"&&e("div",{className:"space-y-3"},o.volumes.map(r=>e("div",{key:r.name},e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},e("span",null,r.name),e("span",null,r.pct,"%")),e(ta,{value:r.pct/100,tone:r.pct>=90?"bg-red-500":r.pct>=70?"bg-amber-500":"bg-green-500"})))),t==="network"&&e("div",{className:"space-y-2"},e(Oa,null,e("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),e(nt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${se(10,99)}`,mono:!0}]})),e(Oa,null,e("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),e(nt,{items:[{label:"No cable"}]}))),t==="alerts"&&e("div",{className:"space-y-2"},e(Oa,null,e("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),e(Ie,{status:"error",label:"Storage"})),e(Oa,null,e("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),e(Ie,{status:"warning",label:"Network"}))))},K0=()=>{let[t,a]=k(!0),[o,r]=k(!1);return e("div",{className:"flex flex-col items-start gap-3"},e(At,{checked:t,onChange:a},"Email me when a task is done"),e(At,{checked:o,onChange:r},"Show finished tasks"))},Y0=()=>{let[t,a]=k("overview"),[o]=k(bs),[r]=k(()=>hs(4)),[n]=k(()=>br(3)),s=r.filter(i=>!i.done).length;return e(ro,{side:"right",size:"lg",value:t,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:o.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${r.length-s} of ${r.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${n.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},t==="overview"&&e("div",{className:"space-y-3"},e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Me,{label:"Owner",value:o.owner,mono:!1}),e(Me,{label:"Project ID",value:o.id}),e(Me,{label:"Office",value:o.city,mono:!1}),e(Me,{label:"Started",value:o.created,mono:!1})),e("div",null,e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},e("span",null,"Progress"),e("span",null,Math.round(o.progress*100),"%")),e(ta,{value:o.progress}))),t==="tasks"&&e("div",{className:"space-y-2"},r.map(i=>e(Oa,{key:i.title},e("div",{className:"min-w-0"},e("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),e(Ie,{status:i.status,label:i.statusLabel})))),t==="people"&&e("div",{className:"space-y-2"},n.map(i=>e(Oa,{key:i.name},e("div",null,e("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),e(Ie,{status:i.status,label:i.statusLabel})))),t==="settings"&&e(K0,null))},J0={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},X0=()=>{let[t,a]=k("activity"),[o,r]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[n]=k(()=>ys(4)),[s]=k(()=>se(3,30)),i=J0[t],c=i.find(l=>l.id===o[t])||i[0];return e("div",{className:"space-y-4"},e(Vo,{value:t,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),e(ro,{side:"left",value:c.id,onChange:l=>r({...o,[t]:l}),tabs:i,label:"Subtabs"},e("ul",{className:"space-y-3"},n.map((l,d)=>e("li",{key:d,className:"flex items-start gap-3"},e("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm text-gray-900 dark:text-white"},l.who," ",l.text),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},l.ago," \xB7 ",c.label)))))))},Ys=({children:t})=>e("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},t),Z0=()=>{let[t,a]=k("all");return e("div",{className:"space-y-6"},e(yt,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(ft,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},e("div",{className:"space-y-4"},e("div",{className:"flex flex-wrap gap-2"},e(F,{icon:"check"},"Primary"),e(F,{variant:"secondary",icon:"edit"},"Secondary"),e(F,{variant:"outline",icon:"plus"},"Outline"),e(F,{variant:"ghost",icon:"more"},"Ghost"),e(F,{variant:"success",icon:"success"},"Success"),e(F,{variant:"warning",icon:"warning"},"Warning"),e(F,{variant:"danger",icon:"trash"},"Danger")),e("div",{className:"flex flex-wrap items-center gap-2"},e(F,{size:"xs",icon:"plus"},"Extra small"),e(F,{size:"sm",icon:"plus"},"Small"),e(F,{size:"md",icon:"plus"},"Medium"),e(F,{size:"lg",icon:"plus"},"Large")),e("div",{className:"flex flex-wrap items-center gap-2"},e(F,{icon:"download"},"Download"),e(F,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),e(F,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),e(F,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),e(F,{disabled:!0,icon:"ban"},"Disabled")))),e(ft,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},e("div",{className:"flex flex-wrap gap-2"},e(Ie,{status:"success",label:"Done"}),e(Ie,{status:"warning",label:"Waiting"}),e(Ie,{status:"error",label:"Overdue"}),e(Ie,{status:"info",label:`v${gs()}`}),e(Ie,{label:"Archived"}))),e(ft,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},e("div",{className:"space-y-3"},e(nt,{items:[{label:`${se(3,9)} online`,status:"success"},{label:`${se(1,3)} away`,status:"warning"},{label:`${se(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),e("div",{className:"flex flex-wrap items-center gap-2"},e(nt,{joined:!0,items:[{label:`${se(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),e(nt,{joined:!0,items:[{label:`${(it()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${se(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),e(nt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),e(ft,{title:"BoardView",subtitle:"A mainboard and what is in it, with live readings",icon:"cpu"},e("div",{className:"relative min-h-60"},e(In,{cpu:{type:"Core i5-14400",name:"CPU",pills:[{text:"2.3 GHz"},{text:"47 \xB0C"},{text:"6.4 W"}]},cards:[{key:"gpu",type:"RTX 4070",name:"GPU",pills:[{text:"2.6 GHz"},{text:"84 \xB0C",tone:"warn"}]},{key:"nic",type:"Intel X550T",name:"eth1",pills:[{text:"10 Gb/s"}]}],ports:[{key:"lan",type:"Intel I226-V",name:"eth0",pills:[{text:"2.5 Gb/s"}]}],nvme:[{key:"n1",type:"NVMe SSD 1TB",name:"NVMe 1",pills:[{text:"954 GB"},{text:"36 \xB0C"}]},{key:"n2",type:"NVMe SSD 2TB",name:"NVMe 2",pills:[{text:"1.8 TB"},{text:"38 \xB0C"}]}],memory:{type:"DDR5 5600 MT/s",name:"RAM",pills:[{text:"32 GB"}]},drives:[{key:"d1",type:"HDD 18TB",name:"HDD 1",pills:[{text:"18 TB"},{text:"41 \xB0C"}]}]}))),e(ft,{title:"PathLine",subtitle:"The way from here to there, and where it breaks",icon:"globe"},e(Qo,{large:!0,label:"Way to the internet",points:[{id:"net",icon:"globe",label:"Internet",detail:"connected",state:"ok"},{id:"router",icon:"server",label:"Router",detail:"192.168.1.1",state:"ok"},{id:"me",icon:"chip",label:"This device",detail:"192.168.1.20",state:"ok",self:!0,note:"2.5 Gb/s"}]})),e(ft,{title:"DrivePicture",subtitle:"A drive with its state; no mark where nobody has looked",icon:"hardDrive"},e("div",{className:"flex flex-wrap items-end gap-6"},e(jt,{kind:"hdd",state:"ok"}),e(jt,{kind:"ssd",state:"warning"}),e(jt,{kind:"hdd",state:"error"}),e(jt,{kind:"ssd"}),e(jt,{kind:"hdd",free:!0}))),e(ft,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},e("div",{className:"flex flex-wrap items-start gap-6"},e(st,{label:"Storage",pct:se(20,60)}),e(st,{label:"Budget",pct:se(72,88)}),e(st,{label:"Seats",pct:se(91,99)}),e(st,{label:"Not measured",pct:null}),e(st,{label:"Cores given",pct:se(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),e(ft,{title:"StepDialog and ChoiceCard",subtitle:"A create in a few steps, its choices as cards",icon:"check"},e("div",{className:"space-y-4"},e(G0,null),e(sr,{lead:"Levels"}))),e(ft,{title:"Drawing and PathLine",subtitle:"Small drawings that say what a choice does; the way from here to there",icon:"image"},e("div",{className:"space-y-4"},e("div",{className:"flex flex-wrap gap-3"},["bridge","nat","isolated","bond","guarded","windows","upscable","wifisend","bothways","tohome","cameramotion","television","photo","chat"].map(o=>e(rr,{key:o,name:o}))),e(zn,{label:"Drives"},e(Ma,{kind:"hdd",state:"ok",name:"SATA 1",lines:["7.3 TB","34 \xB0C"],says:"Fine"}),e(Ma,{kind:"hdd",state:"error",name:"SATA 2",lines:["7.3 TB",{text:"Read errors",tone:"bad"}],says:"Read errors"}),e(Ma,{kind:"ssd",state:"ok",name:"M.2 1",lines:["932 GB","41 \xB0C"],says:"Fine"}),e(Ma,{kind:"hdd",free:!0,name:"SATA 3",lines:["7.3 TB"],says:"Free"})),e(Qo,{label:"Way to the internet",points:[{id:"me",icon:"server",label:"This device",state:"ok",says:"Cable connected"},{id:"router",icon:"network",label:"Router",state:"ok",says:"Answers"},{id:"net",icon:"globe",label:"Internet",state:"unknown",says:"Not checked"}]}))),e(ft,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},e(wt,{value:t,onChange:a,items:[{id:"all",label:"All",count:se(20,90)},{id:"open",label:"Open",count:se(3,20)},{id:"done",label:"Done",count:se(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),e(ft,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},e("div",{className:"flex items-center gap-3 mb-3"},e(Qe,{icon:"user"}),e(Qe,{icon:"success",tone:"text-green-600"}),e(Qe,{icon:"warning",tone:"text-amber-500"}),e(Qe,{icon:"spinner",tone:"text-blue-600",spin:!0})),e("div",{className:"grid gap-3 sm:grid-cols-3"},e(Me,{label:"Order",value:gr("ORD")}),e(Me,{label:"Customer",value:kt(),mono:!1}),e(Me,{label:"City",value:ms(),mono:!1})))),e("div",{className:"grid gap-6 xl:grid-cols-2"},e("div",{className:"space-y-2"},e(Ys,null,"SideTabs on the left, with a count"),e(V0,null)),e("div",{className:"space-y-2"},e(Ys,null,"Large SideTabs on the right, the names down the tabs"),e(Y0,null))),e("div",{className:"space-y-2"},e(Ys,null,"PageTabs, with SideTabs as their subtabs"),e(X0,null)))},Q0=()=>{let[t,a]=k(()=>hc(4)),[o,r]=k(kt),[n,s]=k(!0),[i]=k(()=>br(4)),[c,l]=k(()=>[0,2]),[d,p]=k("mentions"),[m,u]=gn(),[f,x]=k("08:30"),[y,g]=k(""),[M,v]=k(45),[A,C]=k(2.4),[E,G]=k("normal"),[Y,ae]=k("15");return B(()=>{if(fe.get("open")!=="time")return;let N=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(N)},[]),e("div",{className:"space-y-6"},e(yt,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(be,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},e("div",{className:"space-y-3"},e("div",null,e("label",{className:Ae},"Display name"),e("input",{className:je,value:o,onInput:N=>r(N.currentTarget.value)}),e("p",{className:Et},"This is how others see you.")),e("div",null,e("label",{className:Ae},"Reminder"),e("select",{className:je},e("option",null,"Every day at 09:00"),e("option",null,"Every Monday"),e("option",null,"Never"))),e("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},e("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&e(ea,{tone:"error"},m.text),e("div",{className:"flex justify-end gap-2 pt-1"},e(F,{variant:"secondary",icon:"close",onClick:()=>u("")},"Cancel"),e(F,{icon:"check",onClick:()=>u(o.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),e(be,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},e("div",{className:"grid gap-3 sm:grid-cols-2"},e("div",null,e("label",{className:Ae},"Starts at"),e(ur,{value:f,onChange:x,label:"Starts at"}),e("p",{className:Et},"In steps of 5 minutes.")),e("div",null,e("label",{className:Ae},"Ends at"),e(ur,{value:y,onChange:g,step:15,start:"17:00",label:"Ends at"}),e("p",{className:Et},"In steps of 15 minutes, starting at 17:00.")))),e(be,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},e("div",{className:"space-y-1"},t.map((N,K)=>e("div",{key:N.name,className:"flex items-center justify-between gap-3 py-1.5"},e("div",null,e("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},N.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},N.hint)),e(At,{label:N.name,checked:N.on,onChange:T=>a(t.map((D,te)=>te===K?{...D,on:T}:D))}))),e("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},e(At,{checked:n,onChange:s},"Compact rows"),e(At,{size:"sm",checked:!n,onChange:N=>s(!N)},"Small, for a toolbar")))),e(be,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},e("div",{className:"space-y-4"},e("div",null,e("label",{className:Ae},"Volume"),e(no,{value:M,onInput:v,format:N=>`${N} %`,"aria-label":"Volume"})),e("div",null,e("label",{className:Ae},"Highest clock"),e(no,{value:A,min:.8,max:5.2,step:.1,onInput:C,format:N=>`${N.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),e("p",{className:Et},"With ends: the lowest and highest value under the track.")),e("div",null,e("label",{className:Ae},"Notify me from"),e(Yo,{"aria-label":"Notify me from",value:E,onChange:G,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),e("div",{className:"flex items-start gap-3"},e("div",{className:"w-40 shrink-0"},e("label",{className:Ae},"Lock name"),e("input",{className:je,value:"Desk",readOnly:!0})),e("div",{className:"flex-1 min-w-0"},e("label",{className:Ae},"Lock after (minutes)"),e(Yo,{"aria-label":"Lock after",value:Y,onChange:ae,items:["1","5","10","15","30","60","120"].map(N=>({id:N,label:`${N} min`}))}))),e("p",{className:Et},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),e(be,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},e("div",{className:"grid gap-4 sm:grid-cols-2"},e("div",null,e("div",{className:Ae},"Who can edit"),e("div",{className:"space-y-1.5 mt-1"},i.map((N,K)=>e("label",{key:N.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},e("input",{type:"checkbox",checked:c.includes(K),onChange:T=>l(T.currentTarget.checked?[...c,K]:c.filter(D=>D!==K))}),N.name)),e("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},e("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),e("div",null,e("div",{className:Ae},"Notify me about"),e("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([N,K])=>e("label",{key:N,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},e("input",{type:"radio",name:"notify",checked:d===N,onChange:()=>p(N)}),K)))))),e(be,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},e("div",{className:"space-y-2"},e(cr,{label:"Share link:",value:`https://example.com/share/${fs().slice(0,10)}`}),e(cr,{label:"Sample key:",value:fs()})))))},eg=["Design","Finance","Marketing","Archive"],tg=(t,a,o)=>[{label:"Open",icon:"external",onClick:()=>we(`Opened ${t.name}.`,"info")},{label:"Starred",checked:a.includes(t.name),onClick:()=>o(a.includes(t.name)?a.filter(r=>r!==t.name):[...a,t.name])},{label:"Move to",icon:"swap",items:eg.map(r=>({label:r,onClick:()=>we(`Moved ${t.name} to ${r}.`)}))},{label:"Copy link",icon:"link",onClick:()=>we("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>we(`${t.name} was deleted.`)}],ag=()=>{let[t]=k(xc);return B(()=>{let a=fe.get("media");if(!a)return;let o=t.findIndex(r=>r.kind===a);o>=0&&Fo(t,o)},[]),e(be,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},e("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},t.map((a,o)=>e("button",{key:a.name,type:"button",onClick:()=>Fo(t,o),className:`${et} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?e("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):e("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},e(L,{icon:"music",size:28})),e("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},og=()=>{let[t]=k(()=>uo(7)),[a,o]=k([]),[r,n]=k(fe.get("media")?"media":"files");return B(()=>{if(fe.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),e("div",{className:"space-y-6"},e(yt,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:e(Vo,{value:r,onChange:n,items:[{id:"files",label:"Files",icon:"file",count:t.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),r==="media"?e(ag,null):e(be,{title:"Files",subtitle:`${t.length} files`,icon:"file",actions:e(F,{variant:"outline",size:"xs",icon:"upload"},"Upload")},e("table",{className:"data-table w-full text-sm"},e("thead",null,e("tr",null,e("th",null,"Name"),e("th",null,"Type"),e("th",{className:"text-right"},"Size"),e("th",null,"Owner"),e("th",null,"Modified"),e("th",null,"Status"),e("th",null))),e("tbody",null,t.map(s=>e("tr",{key:s.name},e("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&e("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),e("td",{className:"text-gray-600 dark:text-gray-300"},s.type),e("td",{className:"text-right tabular-nums"},s.size),e("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),e("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),e("td",null,e(Ie,{status:s.status,label:s.statusLabel})),e("td",{className:"text-right"},e(Go,{items:tg(s,a,o),label:`Actions for ${s.name}`,className:"inline-block"}))))))),e("div",{className:"grid gap-6 xl:grid-cols-2"},e(be,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},e(as,{message:"Loading files\u2026",size:10,className:"py-6"})),e(be,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},e(pr,{icon:"file"},"No files in this folder yet."))))},Js=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],rg=({p:t,startOpen:a,onContextMenu:o})=>{let r=j(null);return B(()=>{if(!a)return;let n=setTimeout(()=>{r.current?.querySelector("button[aria-haspopup]")?.click(),fe.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(n)},[]),e(be,{onContextMenu:o},e("div",{className:"flex items-start justify-between gap-3",ref:r},e("div",{className:"flex items-center gap-3 min-w-0"},e(Qe,{icon:"layers"}),e("div",{className:"min-w-0"},e("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},t.name),e("div",{className:"text-xs text-gray-500 dark:text-gray-400"},t.owner," \xB7 ",t.members," members"))),e(Go,{items:Js,label:`Actions for ${t.name}`})),e("div",{className:"mt-4 space-y-1.5"},e("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},e("span",null,t.done," of ",t.total," tasks"),e("span",null,"due ",t.due)),e(ta,{value:t.done/t.total})),e("div",{className:"mt-3"},e(Ie,{status:t.status,label:t.statusLabel})))},ng=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],sg=()=>{let[t]=k(()=>bc(6)),[a,o]=k(()=>fe.get("ctx")==="1"?{x:780,y:392,title:t[4].name,items:Js}:null),r=(s,i)=>{s.preventDefault(),s.stopPropagation(),o({x:s.clientX,y:s.clientY,title:i.name,items:Js})};return e("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),o({x:s.clientX,y:s.clientY,items:ng}))}},e(yt,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),e("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},t.map((s,i)=>e(rg,{key:s.name,p:s,startOpen:i===1&&fe.get("menu")==="1",onContextMenu:c=>r(c,s)}))),e(Qt,{menu:a,onClose:()=>o(null)}))},ig=()=>{let[t,a]=k(fe.get("widget")==="1"),[o,r]=k(null);return ls(async()=>{t&&r(n=>xs(n))},2e3,t,t),e(rs,{title:"Host",open:t,onOpenChange:a,loading:!o,badge:o&&{text:`${o.temp}\xB0C`,title:"CPU package"},rings:o?[{label:"CPU",pct:o.cpu},{label:"Memory",pct:o.memory},{label:"Storage",pct:o.storage}]:[],rates:o?[{label:"Network",items:[{key:"\u2193",value:o.rx,tone:"bg-blue-500"},{key:"\u2191",value:o.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:o.read,tone:"bg-green-500"},{key:"Write",value:o.write,tone:"bg-amber-500"}]}]:[],bars:o?o.volumes.map(n=>({label:n.name,pct:n.pct,detail:`${os(n.free)} free`})):[]})},lg=t=>{let a=Date.now();return async()=>{let o=Date.now()-a;return o<3e3||t!=="shutdown"&&o>9e3}},cg=({initial:t})=>{let[a,o]=k(t),[r,n]=k(()=>fe.get("restart")?fe.get("restart"):null),[s,i]=k(["info","success","warning","error"]),c=`Project ${ps()}`,l=uo(1)[0].name,[d]=k(()=>uo(9).concat(uo(9)).map((m,u)=>`${u+1}. ${m.name}`));B(()=>{if(fe.get("toast")!=="1")return;let m=setTimeout(()=>we(`${l} was uploaded.`),100);return()=>clearTimeout(m)},[]);let p={info:`${kt()} invited you to ${c}.`,success:`${l} was uploaded.`,warning:`${se(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return e("div",{className:"space-y-6"},e(yt,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),e(be,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},e("div",{className:"flex flex-wrap gap-2"},e(F,{variant:"secondary",icon:"expand",onClick:()=>o("info")},"Open a dialog"),e(F,{variant:"danger",icon:"trash",onClick:()=>o("confirm")},"Ask to confirm"),e(F,{variant:"success",icon:"success",onClick:()=>o("success")},"Show success"),e(F,{variant:"secondary",icon:"list",onClick:()=>o("list")},"A dialog with a list"))),e(be,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},e("div",{className:"flex flex-wrap gap-2"},e(F,{icon:"check",onClick:()=>we("Saved.")},"Save"),e(F,{variant:"secondary",icon:"info",onClick:()=>we(`${se(2,9)} files synced.`,"info")},"A neutral note"))),e(be,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},e("div",{className:"flex flex-wrap gap-2"},e(F,{variant:"secondary",icon:"refresh",onClick:()=>o("restart")},"Restart the server"),e(F,{variant:"danger",icon:"power",onClick:()=>o("shutdown")},"Shut down"))),e(be,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},e("div",{className:"space-y-2"},s.map(m=>e(ea,{key:m,tone:m,onClose:()=>i(s.filter(u=>u!==m))},p[m])),!s.length&&e(F,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),e(be,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},e("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},e(Me,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),e(Me,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),e(Me,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),e(Me,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),e(Me,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),e(Me,{label:"no state",value:"A reading that is fine",mono:!1}))),e(Be,{isOpen:a==="info",onClose:()=>o(null),title:c},e("div",{className:"grid gap-3 sm:grid-cols-2"},e(Me,{label:"Owner",value:kt(),mono:!1}),e(Me,{label:"Project ID",value:gr("PRJ",4)}))),e(Be,{isOpen:a==="confirm",onClose:()=>o(null),title:"Delete this file?",size:"sm",onConfirm:()=>o("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${l} will be removed from ${c} for good. Copies other people downloaded are not touched.`}),e(Be,{isOpen:a==="list",onClose:()=>o(null),title:"Pick a file",onConfirm:()=>{o(null),we("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},e("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",c,":"),e("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>e("label",{key:m,className:`${et} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},e("input",{type:"radio",name:"pick"})," ",m)))),e(Be,{isOpen:a==="restart"||a==="shutdown",onClose:()=>o(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{n(a),o(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),r&&e(En,{kind:r,check:lg(r),onBack:()=>{n(null),we("The server is back.")}}),e(Be,{isOpen:a==="success",onClose:()=>o(null),type:"success",title:"Done",message:"The file was deleted."}))},dg=()=>e("div",{className:"space-y-6"},e(yt,{icon:"layers",title:"Icons",subtitle:`${Object.keys(Ke).length} line icons, by name: <Icon icon="refresh" />`}),e(be,null,e("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(Ke).map(t=>e("div",{key:t,className:`${et} flex flex-col items-center gap-1.5 py-3 px-1`},e(L,{icon:t,size:20,className:"text-gray-700 dark:text-gray-200"}),e("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},t)))))),ug=()=>e("div",{className:"space-y-6"},e(yt,{icon:"about",title:"About",subtitle:"Who makes One UI"}),e(be,null,e("div",{className:"flex items-center gap-5"},e("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),e("div",null,e("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),e("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),e(be,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},e(Zt,null))),pg={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:e("div",{className:"grid gap-1"},e("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},e("span",null,"Storage"),e("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),e(ta,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},gd=()=>{},mg=()=>e(be,null,e(pr,{icon:"hammer"},e("span",null,"The page builder fills the whole window."),e(F,{icon:"maximize",onClick:()=>gd()},"Open the page builder"))),fo={overview:W0,components:Z0,forms:Q0,tables:og,menus:sg,dialogs:cg,icons:dg,builder:mg,about:ug},gg=e("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),fg=e("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),bg=t=>{let a=fo[t];return a?e(a,null):null},hg=()=>{let t=ns({menuKey:"menuStyle"}),a=ss(),o=is(),r=j(null);B(()=>{let d=(fe.get("windows")||"").split(",").filter(m=>fo[m]);if(!d.length)return;let p=setTimeout(()=>{d.forEach(m=>r.current?.(m))},50);return()=>clearTimeout(p)},[]),An();let[n,s]=k(fe.get("page")==="builder");gd=()=>s(!0);let[i,c]=k(fo[fe.get("page")]&&fe.get("page")!=="builder"?fe.get("page"):"overview"),l=fo[i];return B(()=>{let d=fe.get("open"),p=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let u=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(u)}if(!p)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${p}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(u=>u.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),n?e(pd,{theme:t,onExit:()=>s(!1)}):e(Tn,{logo:gg,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${ds}`,theme:t,wallpaper:a,layout:o,renderPage:bg,desktop:{logo:fg,openRef:r,initialApp:fe.has("windows")?null:i},account:fe.get("account")==="0"?void 0:pg,nav:j0,active:i,onSelect:d=>{d==="builder"&&o.current!=="desktop"?s(!0):fo[d]&&c(d)}},e(l,{initial:fe.get("modal")}),fe.get("widget")!=="0"&&e(ig,null))};Gt(e(hg,null),document.getElementById("app"));})();
