(()=>{var ya,ne,xs,uc,_t,fs,vs,ws,pn,no,va,ys,bn,mn,gn,ks,ro={},so=[],pc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ka=Array.isArray;function it(e,a){for(var o in a)e[o]=a[o];return e}function hn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,o){var n,r,s,i={};for(s in a)s=="key"?n=a[s]:s=="ref"?r=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?ya.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return wa(e,i,n,r,null)}function wa(e,a,o,n,r){var s={type:e,props:a,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++xs,__i:-1,__u:0};return r==null&&ne.vnode!=null&&ne.vnode(s),s}function w(e){return e.children}function at(e,a){this.props=e,this.context=a}function Ot(e,a){if(a==null)return e.__?Ot(e.__,e.__i+1):null;for(var o;a<e.__k.length;a++)if((o=e.__k[a])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?Ot(e):null}function mc(e){if(e.__P&&e.__d){var a=e.__v,o=a.__e,n=[],r=[],s=it({},a);s.__v=a.__v+1,ne.vnode&&ne.vnode(s),xn(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[o]:null,n,o??Ot(a),!!(32&a.__u),r),s.__v=a.__v,s.__.__k[s.__i]=s,Ms(n,s,r),a.__e=a.__=null,s.__e!=o&&Ns(s)}}function Ns(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),Ns(e)}function fn(e){(!e.__d&&(e.__d=!0)&&_t.push(e)&&!io.__r++||fs!=ne.debounceRendering)&&((fs=ne.debounceRendering)||vs)(io)}function io(){try{for(var e,a=1;_t.length;)_t.length>a&&_t.sort(ws),e=_t.shift(),a=_t.length,mc(e)}finally{_t.length=io.__r=0}}function _s(e,a,o,n,r,s,i,l,c,d,u){var m,p,b,x,v,f,C=n&&n.__k||so,y=a.length;for(c=gc(o,a,C,c,y),m=0;m<y;m++)(b=o.__k[m])!=null&&(p=b.__i!=-1&&C[b.__i]||ro,b.__i=m,f=xn(e,b,p,r,s,i,l,c,d,u),x=b.__e,b.ref&&p.ref!=b.ref&&(p.ref&&vn(p.ref,null,b),u.push(b.ref,b.__c||x,b)),v==null&&x!=null&&(v=x),4&b.__u?(c=Ss(b,c,e),p.__e&&(p.__e=null)):typeof b.type=="function"&&f!==void 0?c=f:x&&(c=x.nextSibling),b.__u&=-7);return o.__e=v,c}function gc(e,a,o,n,r){var s,i,l,c,d,u=o.length,m=u,p=0;for(e.__k=new Array(r),s=0;s<r;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=wa(null,i,null,null,null):ka(i)?i=e.__k[s]=wa(w,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=wa(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+p,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=fc(i,o,c,m))!=-1&&(m--,(l=o[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(r>u?p--:r<u&&p++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?p--:d==c+1?p++:(d>c?p--:p++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<u;s++)(l=o[s])!=null&&!(2&l.__u)&&(l.__e==n&&(n=Ot(l)),As(l,l));return n}function Ss(e,a,o){var n,r;if(typeof e.type=="function"){for(n=e.__k,r=0;n&&r<n.length;r++)n[r]&&(n[r].__=e,a=Ss(n[r],a,o));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=Ot(e)),a=o.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function St(e,a){return a=a||[],e==null||typeof e=="boolean"||(ka(e)?e.some(function(o){St(o,a)}):a.push(e)),a}function fc(e,a,o,n){var r,s,i,l=e.key,c=e.type,d=a[o],u=d!=null&&(2&d.__u)==0;if(d===null&&l==null||u&&l==d.key&&c==d.type)return o;if(n>(u?1:0)){for(r=o-1,s=o+1;r>=0||s<a.length;)if((d=a[i=r>=0?r--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function bs(e,a,o){a[0]=="-"?e.setProperty(a,o??""):e[a]=o==null?"":typeof o!="number"||pc.test(a)?o:o+"px"}function oo(e,a,o,n,r){var s,i;e:if(a=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(a in n)o&&a in o||bs(e.style,a,"");if(o)for(a in o)n&&o[a]==n[a]||bs(e.style,a,o[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(ys,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=o,o?n?o[va]=n[va]:(o[va]=bn,e.addEventListener(a,s?gn:mn,s)):e.removeEventListener(a,s?gn:mn,s);else{if(r=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&o==1?"":o))}}function hs(e){return function(a){if(this.l){var o=this.l[a.type+e];if(a[no]==null)a[no]=bn++;else if(a[no]<o[va])return;return o(ne.event?ne.event(a):a)}}}function xn(e,a,o,n,r,s,i,l,c,d){var u,m,p,b,x,v,f,C,y,O,A,E,q,J,oe,M,_=a.type;if(a.constructor!==void 0)return null;128&o.__u&&(c=!!(32&o.__u),s=[l=a.__e=o.__e]),(u=ne.__b)&&u(a);e:if(typeof _=="function"){m=i.length;try{if(y=a.props,O=_.prototype&&_.prototype.render,A=(u=_.contextType)&&n[u.__c],E=u?A?A.props.value:u.__:n,o.__c?C=(p=a.__c=o.__c).__=p.__E:(O?a.__c=p=new _(y,E):(a.__c=p=new at(y,E),p.constructor=_,p.render=hc),A&&A.sub(p),p.state||(p.state={}),p.__n=n,b=p.__d=!0,p.__h=[],p._sb=[]),O&&p.__s==null&&(p.__s=p.state),O&&_.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=it({},p.__s)),it(p.__s,_.getDerivedStateFromProps(y,p.__s))),x=p.props,v=p.state,p.__v=a,b)O&&_.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),O&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(O&&_.getDerivedStateFromProps==null&&y!==x&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(y,E),a.__v==o.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(y,p.__s,E)===!1){a.__v!=o.__v&&(p.props=y,p.state=p.__s,p.__d=!1),a.__e=o.__e,a.__k=o.__k,a.__k.some(function(Q){Q&&(Q.__=a)}),so.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&i.push(p),l=Ot(o);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(y,p.__s,E),O&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(x,v,f)})}if(p.context=E,p.props=y,p.__P=e,p.__e=!1,q=ne.__r,J=0,O)p.state=p.__s,p.__d=!1,q&&q(a),u=p.render(p.props,p.state,p.context),so.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,q&&q(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++J<25);p.state=p.__s,p.getChildContext!=null&&(n=it(it({},n),p.getChildContext())),O&&!b&&p.getSnapshotBeforeUpdate!=null&&(f=p.getSnapshotBeforeUpdate(x,v)),oe=u!=null&&u.type===w&&u.key==null?$s(u.props.children):u,l=_s(e,ka(oe)?oe:[oe],a,o,n,r,s,i,l,c,d),p.base=a.__e,a.__u&=-161,p.__h.length&&i.push(p),C&&(p.__E=p.__=null)}catch(Q){if(i.length=m,a.__v=null,c||s!=null){if(Q.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for(M=s.length;M--;)hn(s[M])}else a.__e=o.__e;a.__k==null&&(a.__k=o.__k||[]),Q.then||Cs(a),ne.__e(Q,a,o)}}else s==null&&a.__v==o.__v?(a.__k=o.__k,a.__e=o.__e):l=a.__e=bc(o.__e,a,o,n,r,s,i,c,d);return(u=ne.diffed)&&u(a),128&a.__u?void 0:l}function Cs(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Cs))}function Ms(e,a,o){for(var n=0;n<o.length;n++)vn(o[n],o[++n],o[++n]);ne.__c&&ne.__c(a,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){ne.__e(s,r.__v)}})}function $s(e){return typeof e!="object"||e==null||e.__b>0?e:ka(e)?e.map($s):e.constructor!==void 0?null:it({},e)}function bc(e,a,o,n,r,s,i,l,c){var d,u,m,p,b,x,v,f=o.props||ro,C=a.props,y=a.type;if(y=="svg"?r="http://www.w3.org/2000/svg":y=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((b=s[d])&&"setAttribute"in b==!!y&&(y?b.localName==y:b.nodeType==3)){e=b,s[d]=null;break}}if(e==null){if(y==null)return document.createTextNode(C);e=document.createElementNS(r,y,C.is&&C),l&&(ne.__m&&ne.__m(a,s),l=!1),s=null}if(y==null)f===C||l&&e.data==C||(e.data=C);else{if(s=y=="textarea"&&C.defaultValue!=null?null:s&&ya.call(e.childNodes),!l&&s!=null)for(f={},d=0;d<e.attributes.length;d++)f[(b=e.attributes[d]).name]=b.value;for(d in f)b=f[d],d=="dangerouslySetInnerHTML"?m=b:d=="children"||d in C||d=="value"&&"defaultValue"in C||d=="checked"&&"defaultChecked"in C||oo(e,d,null,b,r);for(d in C)b=C[d],d=="children"?p=b:d=="dangerouslySetInnerHTML"?u=b:d=="value"?x=b:d=="checked"?v=b:l&&typeof b!="function"||f[d]===b||oo(e,d,b,f[d],r);if(u)l||m&&(u.__html==m.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),a.__k=[];else if(m&&(e.innerHTML=""),_s(a.type=="template"?e.content:e,ka(p)?p:[p],a,o,n,y=="foreignObject"?"http://www.w3.org/1999/xhtml":r,s,i,s?s[0]:o.__k&&Ot(o,0),l,c),s!=null)for(d=s.length;d--;)hn(s[d]);l&&y!="textarea"||(d="value",y=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[d]||y=="progress"&&!x||y=="option"&&x!=f[d])&&oo(e,d,x,f[d],r),d="checked",v!=null&&v!=e[d]&&oo(e,d,v,f[d],r))}return e}function vn(e,a,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&a==null||(e.__u=e(a))}else e.current=a}catch(r){ne.__e(r,o)}}function As(e,a,o){var n,r;if(ne.unmount&&ne.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||vn(n,null,a)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){ne.__e(s,a)}n.base=n.__P=n.__n=null}if(n=e.__k)for(r=0;r<n.length;r++)n[r]&&As(n[r],a,o||typeof e.type!="function");o||hn(e.__e),e.__c=e.__=e.__e=void 0}function hc(e,a,o){return this.constructor(e,o)}function Pt(e,a,o){var n,r,s,i;a==document&&(a=document.documentElement),ne.__&&ne.__(e,a),r=(n=typeof o=="function")?null:o&&o.__k||a.__k,s=[],i=[],xn(a,e=(!n&&o||a).__k=t(w,null,[e]),r||ro,ro,a.namespaceURI,!n&&o?[o]:r?null:a.firstChild?ya.call(a.childNodes):null,s,!n&&o?o:r?r.__e:a.firstChild,n,i),Ms(s,e,i),e.props.children=null}function wn(e,a,o){var n,r,s,i,l=it({},e.props);for(s in e.type&&e.type.defaultProps&&(i=e.type.defaultProps),a)s=="key"?n=a[s]:s=="ref"?r=a[s]:l[s]=a[s]===void 0&&i!=null?i[s]:a[s];return arguments.length>2&&(l.children=arguments.length>3?ya.call(arguments,2):o),wa(e.type,l,n||e.key,r||e.ref,null)}function ht(e){function a(o){var n,r;return this.getChildContext||(n=new Set,(r={})[a.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&n.forEach(function(i){i.__e=!0,fn(i)})},this.sub=function(s){n.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){n&&n.delete(s),i&&i.call(s)}}),o.children}return a.__c="__cC"+ks++,a.__=e,a.Provider=a.__l=(a.Consumer=function(o,n){return o.children(n)}).contextType=a,a}ya=so.slice,ne={__e:function(e,a,o,n){for(var r,s,i;a=a.__;)if((r=a.__c)&&!r.__)try{if((s=r.constructor)&&s.getDerivedStateFromError!=null&&(r.setState(s.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,n||{}),i=r.__d),i)return r.__E=r}catch(l){e=l}throw e}},xs=0,uc=function(e){return e!=null&&e.constructor===void 0},at.prototype.setState=function(e,a){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=it({},this.state),typeof e=="function"&&(e=e(it({},o),this.props)),e&&it(o,e),e!=null&&this.__v&&(a&&this._sb.push(a),fn(this))},at.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),fn(this))},at.prototype.render=w,_t=[],vs=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ws=function(e,a){return e.__v.__b-a.__v.__b},io.__r=0,pn=Math.random().toString(8),no="__d"+pn,va="__a"+pn,ys=/(PointerCapture)$|Capture$/i,bn=0,mn=hs(!1),gn=hs(!0),ks=0;var Dt,me,yn,Es,Na=0,Fs=[],ve=ne,Ts=ve.__b,Ls=ve.__r,Os=ve.diffed,Ps=ve.__c,Ds=ve.unmount,Is=ve.__;function _a(e,a){ve.__h&&ve.__h(me,e,Na||a),Na=0;var o=me.__H||(me.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function k(e){return Na=1,zs(Bs,e)}function zs(e,a,o){var n=_a(Dt++,2);if(n.t=e,!n.__c&&(n.__=[o?o(a):Bs(void 0,a),function(l){var c=n.__N?n.__N[0]:n.__[0],d=n.t(c,l);c!==d&&(n.__N=[d,n.__[1]],n.__c.setState({}))}],n.__c=me,!me.__f)){var r=function(l,c,d){if(!n.__c.__H)return!0;var u=!1,m=n.__c.props!==l;if(n.__c.__H.__.some(function(b){if(b.__N){u=!0;var x=b.__[0];b.__=b.__N,b.__N=void 0,x!==b.__[0]&&(m=!0)}}),s){var p=s.call(this,l,c,d);return u?p||m:p}return!u||m};me.__f=!0;var s=me.shouldComponentUpdate,i=me.componentWillUpdate;me.componentWillUpdate=function(l,c,d){if(this.__e){var u=s;s=void 0,r(l,c,d),s=u}i&&i.call(this,l,c,d)},me.shouldComponentUpdate=r}return n.__N||n.__}function U(e,a){var o=_a(Dt++,3);!ve.__s&&Nn(o.__H,a)&&(o.__=e,o.u=a,me.__H.__h.push(o))}function ze(e,a){var o=_a(Dt++,4);!ve.__s&&Nn(o.__H,a)&&(o.__=e,o.u=a,me.__h.push(o))}function W(e){return Na=5,Sa(function(){return{current:e}},[])}function Sa(e,a){var o=_a(Dt++,7);return Nn(o.__H,a)&&(o.__=e(),o.__H=a,o.__h=e),o.__}function xt(e,a){return Na=8,Sa(function(){return e},a)}function ta(e){var a=me.context[e.__c],o=_a(Dt++,9);return o.c=e,a?(o.__==null&&(o.__=!0,a.sub(me)),a.props.value):e.__}function xc(){for(var e;e=Fs.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(lo),a.__h.some(kn),a.__h=[]}catch(o){a.__h=[],ve.__e(o,e.__v)}}}ve.__b=function(e){me=null,Ts&&Ts(e)},ve.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),Is&&Is(e,a)},ve.__r=function(e){Ls&&Ls(e),Dt=0;var a=(me=e.__c).__H;a&&(yn===me?(a.__h=[],me.__h=[],a.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(a.__h.some(lo),a.__h.some(kn),a.__h=[],Dt=0)),yn=me},ve.diffed=function(e){Os&&Os(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(Fs.push(a)!==1&&Es===ve.requestAnimationFrame||((Es=ve.requestAnimationFrame)||vc)(xc)),a.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),yn=me=null},ve.__c=function(e,a){a.some(function(o){try{o.__h.some(lo),o.__h=o.__h.filter(function(n){return!n.__||kn(n)})}catch(n){a.some(function(r){r.__h&&(r.__h=[])}),a=[],ve.__e(n,o.__v)}}),Ps&&Ps(e,a)},ve.unmount=function(e){Ds&&Ds(e);var a,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{lo(n)}catch(r){a=r}}),o.__H=void 0,a&&ve.__e(a,o.__v))};var Rs=typeof requestAnimationFrame=="function";function vc(e){var a,o=function(){clearTimeout(n),Rs&&cancelAnimationFrame(a),setTimeout(e)},n=setTimeout(o,35);Rs&&(a=requestAnimationFrame(o))}function lo(e){var a=me,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),me=a}function kn(e){var a=me;e.__c=e.__(),me=a}function Nn(e,a){return!e||e.length!==a.length||a.some(function(o,n){return o!==e[n]})}function Bs(e,a){return typeof a=="function"?a(e):a}var Be={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(w,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(w,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(w,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(w,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:t(w,null,t("path",{d:"M4 20h16"}),t("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:t(w,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(w,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(w,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(w,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(w,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(w,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(w,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(w,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(w,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(w,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(w,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(w,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(w,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(w,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(w,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(w,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(w,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(w,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(w,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(w,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(w,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(w,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(w,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(w,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(w,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(w,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(w,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(w,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(w,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(w,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(w,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(w,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(w,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(w,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(w,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(w,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(w,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(w,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(w,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(w,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(w,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(w,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(w,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(w,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(w,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(w,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(w,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(w,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(w,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(w,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(w,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(w,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(w,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:t(w,null,t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),t("path",{d:"M9 12l2 2 4-4"})),sparkles:t(w,null,t("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),t("path",{d:"M19 3v4M17 5h4"}),t("path",{d:"M19 17v4M17 19h4"})),smartphone:t(w,null,t("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),t("path",{d:"M11 18h2"})),chat:t(w,null,t("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),t("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),filePen:t(w,null,t("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:t(w,null,t("path",{d:"M6 11h4"}),t("path",{d:"M8 9v4"}),t("path",{d:"M15 12h.01"}),t("path",{d:"M18 10h.01"}),t("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:t(w,null,t("circle",{cx:"6",cy:"6",r:"2.5"}),t("circle",{cx:"6",cy:"18",r:"2.5"}),t("circle",{cx:"18",cy:"8",r:"2.5"}),t("path",{d:"M6 8.5v7"}),t("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),t("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"}),t("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folderShare:t(w,null,t("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),t("path",{d:"M12 15v3"}),t("circle",{cx:"12",cy:"20",r:"2"}),t("path",{d:"M3 20h7M14 20h7"})),sync:t(w,null,t("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),t("path",{d:"M4 4v5h5"}),t("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),t("path",{d:"M20 20v-5h-5"})),tv:t(w,null,t("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),t("path",{d:"M17 2l-5 5-5-5"})),battery:t(w,null,t("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),t("path",{d:"M22 11v2"}),t("path",{d:"M6 11v2M10 11v2"})),eye:t(w,null,t("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),t("circle",{cx:"12",cy:"12",r:"3"})),mail:t(w,null,t("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),t("path",{d:"M3 7l9 6 9-6"})),wifi:t(w,null,t("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),t("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),t("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),t("circle",{cx:"12",cy:"19",r:"1"}))},D=({icon:e,size:a=16,className:o})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:o},typeof e=="string"?Be[e]:e),qe=({icon:e,tone:a,spin:o=!1,className:n=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${n}`},t(D,{icon:e,size:18,className:o?"animate-spin":void 0}));var aa="blue",js="26 26 26",Ct=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:js,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:js,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Us={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},co=e=>Ct.find(a=>a.id===e),It=e=>`rgb(${e.shades[e.swatch||600]})`;function Ca(e,a=aa,o=typeof document>"u"?null:document.documentElement){if(!o)return;let n=co(e)||co(a)||co(aa);Object.keys(n.shades).forEach(i=>{o.style.setProperty(`--accent-${i}`,n.shades[i])}),o.style.setProperty("--accent-on",n.on||"255 255 255");let r=`rgb(${(n.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;o.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${r}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),o.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${r}'/>`))}function _n(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function Sn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}var uo=[{id:"one",label:"One UI"},{id:"corner",label:"Corner"},{id:"simple",label:"Simple"}],Ma="one",Hs=(e,a=Ma)=>uo.some(o=>o.id===e)?e:a;function Cn(e){typeof document>"u"||document.documentElement.setAttribute("data-menu",Hs(e))}function Mn(e="menuStyle",a=Ma){try{return Hs(localStorage.getItem(e),a)}catch{return a}}var $a=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],vt=e=>$a.indexOf(e)!==-1?`oui-tone-${e}`:"";function $n(e="accentColor",a=aa){try{let o=localStorage.getItem(e);if(o&&Us[o]&&(o=Us[o]),o&&co(o))return o}catch{}return a}function An(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function En(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function Ie(e,a){try{localStorage.setItem(e,String(a))}catch{}}var wc=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},oa=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Aa=(e,a,o)=>e&&e[o]||$a[(o?a.indexOf(o)+1:0)%$a.length],yc={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},Tn=({item:e})=>{let a=oa(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((o,n)=>t("span",{key:n,title:o.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${yc[o.tone]||"bg-blue-600 text-on-accent"}`},o.n>99?"99+":o.n))):null},kc="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",Nc=({items:e,active:a,onSelect:o,open:n=!0,storageKey:r="sidebarCollapsedSections",footer:s,mark:i="tile",tones:l})=>{let[c,d]=k(()=>wc(r)),u=xt(f=>{d(C=>{let y=new Set(C);y.has(f)?y.delete(f):y.add(f);try{localStorage.setItem(r,JSON.stringify([...y]))}catch{}return y})},[r]),m=e.filter(f=>!f.section),p=[...new Set(e.filter(f=>f.section).map(f=>f.section))],b=f=>`oui-side-row ${f?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${f?i==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${i==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${n?"":"justify-center"}`,x=f=>t("span",{className:`w-2.5 h-2.5 rounded-full ${f.some(C=>C.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),v=f=>{let C=!f.href&&f.id===a,y=oa(f),O=t(w,null,t("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${C?i==="corner"?"text-blue-600 dark:text-blue-400":kc:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(D,{icon:f.icon,size:20}),!n&&y.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},x(y))),n&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${C?"font-semibold":"font-medium"}`},f.label),t(Tn,{item:f}),f.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return f.href?t("a",{key:f.id,href:f.href,target:"_blank",rel:"noopener noreferrer",title:n?void 0:f.label,className:b(!1)},O):t("button",{key:f.id,type:"button",onClick:()=>o(f.id),title:n?void 0:f.label,"aria-current":C?"page":void 0,className:b(C)},O)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${n?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&t("div",{className:`oui-side-group space-y-0.5 pb-2 ${vt(Aa(l,p,""))}`},m.map(v)),p.map(f=>{let C=e.filter(E=>E.section===f),y=C.some(E=>E.id===a),O=n&&c.has(f)&&!y,A=`sidebar-section-${f.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:f,className:"pt-2"},n?t("button",{type:"button",onClick:()=>u(f),"aria-expanded":!O,"aria-controls":A,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(D,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${O?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},f),O&&C.some(E=>oa(E).length)&&x(C.flatMap(oa)),O&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},C.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!O&&t("div",{id:A,className:`oui-side-group space-y-0.5 ${vt(Aa(l,p,f))}`},C.map(v)))})),n&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Ws=Nc;var go=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}},fe=e=>Math.round(e*10)/10,_c=e=>{let a=`M${fe(e[0][0])} ${fe(e[0][1])}`;for(let n=1;n<e.length-1;n+=1){let r=(e[n][0]+e[n+1][0])/2,s=(e[n][1]+e[n+1][1])/2;a+=` Q${fe(e[n][0])} ${fe(e[n][1])} ${fe(r)} ${fe(s)}`}let o=e[e.length-1];return`${a} L${fe(o[0])} ${fe(o[1])}`},On=e=>`${e} L1620 1020 L-20 1020 Z`,Rt=(e,a,o,n=.55,r=7)=>{let s=go(e),i=1<<r,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let b=c/2;for(let x=b;x<i;x+=c)l[x]=(l[x-b]+l[x+b])/2+(s()-.5)*d;d*=n,c=b}let u=Math.min(...l),m=Math.max(...l),p=l.map((b,x)=>[x/i*1640-20,a-(b-u)/(m-u||1)*o]);return On(`M${p.map(b=>`${fe(b[0])} ${fe(b[1])}`).join(" L")}`)},qs=(e,a,o,n,r=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/o*Math.PI*2+n)+r*Math.sin(d/s*Math.PI*2+n*1.7)])}return _c(l)},Sc=(e,a,o,n="#fff")=>{let r=go(e),s="";for(let i=0;i<a;i+=1){let l=r()>.92;s+=`<circle cx="${fe(r()*1600)}" cy="${fe(r()*o)}" r="${l?1.6:fe(.5+r()*.7)}" fill="${n}" opacity="${fe(.3+r()*.6)}"/>`}return s},Oa=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,Ft=(e,a,o=0,n=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${o}" y2="${n}">${a.map(([r,s,i=1])=>`<stop offset="${r}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,Ta=(e,a,o=.5,n=.5,r=.5)=>`<radialGradient id="${e}" cx="${o}" cy="${n}" r="${r}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,po=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,Cc=()=>{let e=go(5),a=(n,r,s,i,l)=>r+s*Math.sin(n/i*Math.PI*2+l)+s*.4*Math.sin(n/(i*.43)*Math.PI*2+l*1.7),o=(n,r,s,i,l,c,d)=>{let u="";for(let m=-20;m<1620;m+=d){let p=a(m,n,r,s,i),b=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);u+=`<rect x="${fe(m)}" y="${fe(p-b)}" width="${fe(d*.9)}" height="${fe(b)}" fill="url(#${l})" opacity="${fe(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return Oa(`<rect width="1600" height="1000" fill="url(#sky)"/>${Sc(7,190,700)}<g opacity="0.45">${o(300,50,1300,2.4,"gv",220,9)}</g>`+o(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${Rt(11,860,150,.5)}" fill="#060c18"/><path d="${Rt(12,940,90,.6)}" fill="#010308"/>`,Ft("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Ft("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Ft("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+Ta("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+po("wide",14)+po("fine",2))},Mc=()=>Oa(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${Rt(21,640,230,.52)}" fill="#a05a8c"/><path d="${Rt(22,720,210,.55)}" fill="#76406f"/><path d="${Rt(23,810,190,.55)}" fill="#4d2a5a"/><path d="${Rt(24,900,160,.6)}" fill="#2a1838"/><path d="${Rt(25,980,110,.6)}" fill="#160c20"/>`,Ft("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+Ta("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),$c=()=>{let e=(a,o,n,r,s,i=1)=>`<path d="${On(qs(a,o,n,r,o*.35,n*.37))}" fill="${s}" opacity="${i}"/>`;return Oa('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),Ft("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Ac=()=>{let e=(a,o,n,r,s)=>`<path d="${On(qs(a,o,n,r,o*.25,n*.5,30))}" fill="${s}"/>`;return Oa('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),Ft("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+Ta("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Ec=()=>{let e=go(31),a=r=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=r?8+e()*16:1+e()*2.6;return`<circle cx="${fe(e()*1600)}" cy="${fe(i)}" r="${fe(d)}" fill="${c}" opacity="${fe((r?.18:.35)+(1-s)*.55)}"/>`},o="",n="";for(let r=0;r<26;r+=1)o+=a(!0);for(let r=0;r<260;r+=1)n+=a(!1);return Oa(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${o}</g><g filter="url(#halo)">${n}</g>${n}`,Ft("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+Ta("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+Ta("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+po("bokeh",9)+po("halo",4))},Tc=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,Ea=e=>({backgroundImage:Tc(e()),backgroundSize:"cover",backgroundPosition:"center"}),Ln=null,Lc=()=>(Ln||(Ln={aurora:Ea(Cc),mountains:Ea(Mc),waves:Ea($c),dunes:Ea(Ac),embers:Ea(Ec)}),Ln),mo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Gs=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Lc()[e.drawn]}:e,fo=()=>mo.map(Gs),Oc=mo.map(e=>e.id),La="wash",bo=(e,a,o="Your picture")=>e==="custom"&&a?{id:"custom",label:o,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Gs(mo.find(n=>n.id===e)||mo[0]),Vs=e=>new Promise((a,o)=>{if(!e||!/^image\//.test(e.type)){o(new Error("That is not a picture."));return}let n=URL.createObjectURL(e),r=new Image;r.onload=()=>{try{let s=Math.min(1,2560/r.naturalWidth,1600/r.naturalHeight),i=Math.max(1,Math.round(r.naturalWidth*s)),l=Math.max(1,Math.round(r.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(r,0,0,i,l);let u=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,p=0;for(let b=0;b<u.length;b+=4*16)m+=.2126*u[b]+.7152*u[b+1]+.0722*u[b+2],p+=1;a({url:c.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(s){o(s)}finally{URL.revokeObjectURL(n)}},r.onerror=()=>{URL.revokeObjectURL(n),o(new Error("The picture could not be read."))},r.src=n}),Ks=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||Oc.indexOf(a)!==-1?a:La}catch{return La}},Ys=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let o=JSON.parse(a);return o&&typeof o.url=="string"&&o.url.startsWith("data:image/")?{url:o.url,dark:!!o.dark}:null}catch{return null}},Pn=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var na=({active:e,onClick:a,icon:o,label:n,disabled:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:r,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(D,{icon:o,size:16}),n),Dn=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),Js=({label:e,active:a,onClick:o,className:n="",style:r,t:s=i=>i})=>t("button",{type:"button",onClick:o,title:e,"aria-label":`${s("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${n} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:r}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),Pc=({active:e,onClick:a,label:o})=>t("button",{type:"button",onClick:a,"aria-pressed":e,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},o),ho=({dark:e,setDark:a,accent:o,setAccent:n,glass:r,setGlass:s,menu:i,setMenu:l,presets:c=Ct,layout:d,wallpaper:u,onDone:m,t:p=b=>b})=>t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(na,{active:!e,onClick:()=>a(!1),icon:"sun",label:p("Light")}),t(na,{active:e,onClick:()=>a(!0),icon:"moon",label:p("Dark")})),s&&t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(na,{active:!r,onClick:()=>s(!1),icon:"stop",label:p("Solid")}),t(na,{active:r,onClick:()=>s(!0),icon:"layers",label:p("Glass")}))),l&&t(w,null,t(Dn,null,p("Menu")),t("div",{className:"grid grid-cols-3 gap-1"},uo.map(b=>t(Pc,{key:b.id,active:i===b.id,onClick:()=>l(b.id),label:p(b.label)})))),d&&t(w,null,t(Dn,null,p("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(na,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:p("Classic")}),t(na,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:p("Desktop")})),!d.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},p("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},c.map(b=>{let x=b.id===o;return t("button",{key:b.id,type:"button",onClick:()=>n(b.id),title:p(b.label),"aria-label":p(b.label),"aria-pressed":x,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${x?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:It(b)}})})),u&&t(w,null,t(Dn,null,p("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},fo().map(b=>t(Js,{key:b.id,label:p(b.label),t:p,active:u.id===b.id,onClick:()=>u.set(b.id),className:b.className,style:b.style})),u.custom&&t(Js,{label:u.customLabel||p("Your picture"),t:p,active:u.id==="custom",onClick:()=>u.set("custom"),style:{backgroundImage:`url("${u.custom.url}")`}}),t("button",{type:"button",onClick:()=>{m&&m(),u.choose()},title:p("Choose a picture from this computer"),"aria-label":p("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(D,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},p("Your own\u2026")))),u.custom&&t("button",{type:"button",onClick:u.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(D,{icon:"trash",size:14}),p("Remove your picture")))),Dc=e=>{let{dark:a}=e,o=e.t||(i=>i),[n,r]=k(!1),s=W(null);return U(()=>{if(!n)return;let i=c=>{s.current&&!s.current.contains(c.target)&&r(!1)},l=c=>{c.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",i),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",l)}},[n]),t("div",{className:"relative",ref:s},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":o("Appearance"),"aria-haspopup":"true","aria-expanded":n,title:o("Appearance")},t(D,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":o("Appearance")},t(ho,{...e,onDone:()=>r(!1)})))},ra=Dc;var zt=(e,a,o)=>{U(()=>{if(!e)return;let n=s=>{o.some(i=>i.current&&i.current.contains(s.target))||a(!1)},r=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",n),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",n),document.removeEventListener("keydown",r)}},[e])},Ic=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Xs="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Rc=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,In=({icon:e,tone:a,onClick:o,children:n})=>t("button",{type:"button",role:"menuitem",onClick:o,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(D,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),n),Fc=({account:e,theme:a,t:o=n=>n})=>{let[n,r]=k(!1),[s,i]=k("main"),l=W(null);zt(n,r,[l]);let c=e.items||[],d=c.filter(v=>v.tone!=="danger"),u=c.filter(v=>v.tone==="danger"),m=e.initials||Ic(e.name),p=a&&(a.presets||Ct).find(v=>v.id===a.accent),b=v=>()=>{r(!1),v.onClick&&v.onClick()},x=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:l},t("button",{type:"button",onClick:()=>{i("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":(e.label||"Account")+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${Xs} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(D,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${Xs} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),s==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":o("Appearance")},t("button",{type:"button",onClick:()=>i("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(D,{icon:"chevronLeft",size:16,className:"text-gray-400"}),o("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(ho,{...a,t:o,onDone:()=>r(!1)}))):t(w,null,a&&t(In,{icon:a.dark?"moon":"sun",onClick:()=>i("look")},t("span",{className:"flex-1"},o("Appearance")),p&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:It(p)}}),t(D,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&x,d.map(v=>t(In,{key:v.label,icon:v.icon,onClick:b(v)},t("span",{className:"flex-1"},v.label),t(Rc,{n:v.count}))),u.length>0&&(a||d.length>0)&&x,u.map(v=>t(In,{key:v.label,icon:v.icon,tone:"danger",onClick:b(v)},v.label)))))},Rn=Fc;var xo=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Fn=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),zc=({compact:e=!1,extra:a=[],className:o=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${o}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(Fn,{...xo[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(Fn,{...xo[1]}))):t("div",{className:`space-y-3 text-sm ${o}`},[...a,...xo].map(n=>t("div",{key:n.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},n.label),n.href?t(Fn,{...n}):t("span",{className:"text-gray-900 dark:text-white text-right"},n.name)))),Bt=zc;var Bc=3e3,jc=3;var Zs=0,lt=[],zn=new Set,Qs=()=>zn.forEach(e=>e(lt)),vo=e=>{let a=lt.length;lt=lt.filter(o=>o.id!==e),lt.length!==a&&Qs()},ge=(e,a="success")=>{if(e==null||e===""||e===!1)return;Zs+=1;let o=Zs;lt=lt.filter(n=>n.message!==e),lt=[...lt,{id:o,message:e,kind:a}].slice(-jc),Qs(),setTimeout(()=>vo(o),Bc)},Bn=e=>(zn.add(e),e(lt),()=>zn.delete(e));var Uc="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",ei={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},Hc={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var Wc=e=>({inset:e==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),qc=({position:e="bottom",top:a=!1,className:o="",children:n})=>{let[r,s]=k([]),i=W(null);U(()=>Bn(s),[]);let l=[].concat(n).filter(Boolean).length,c=r.length+l;return U(()=>{let d=i.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let u=d.matches(":popover-open");c&&!u&&d.showPopover(),!c&&u&&d.hidePopover()}catch{}},[c,a]),t("div",{ref:i,popover:a?"manual":void 0,style:a?{...Wc(e),display:c?void 0:"none"}:void 0,className:`fixed inset-x-0 ${e==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${o}`,role:"status","aria-live":"polite"},n,r.map(d=>{let u=ei[d.kind]||ei.success;return t("button",{key:d.id,type:"button",onClick:()=>vo(d.id),className:`${Uc} max-w-[min(36rem,100%)] ${Hc[e]}`},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${u.tone}`},t(D,{icon:u.icon,size:13})),t("span",{className:"min-w-0"},d.message))}))},jn=()=>{let[e,a]=k("");return[e,n=>{if(n&&typeof n=="object"&&!Array.isArray(n)&&"ok"in n){n.ok?(ge(n.text),a("")):a(n);return}n&&ge(n),a("")}]},Pa=qc;var sa={viewer:null,player:null},Un=new Set,Gc=()=>Un.forEach(e=>e(sa)),ia=e=>{sa={...sa,...e},Gc()},Vc=new Set(["image","video","audio"]),wo=(e,a=0)=>{let o=e||[],n=o[Math.min(Math.max(0,a),o.length-1)],r=o.filter(i=>i&&i.url&&Vc.has(i.kind));if(!r.length)return;let s=r.includes(n)?n:r[0];if(s.kind==="audio"){let i=r.filter(l=>l.kind==="audio");ia({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=r.filter(l=>l.kind!=="audio");ia({viewer:{items:i,index:i.indexOf(s)}})}},la=e=>{let a=sa.viewer;!a||a.items.length<2||ia({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},Da=e=>{let a=sa.player;if(!a)return;let o=a.index+e;o<0||o>=a.queue.length||ia({player:{...a,index:o,started:Date.now()}})},Ia=()=>ia({viewer:null}),Hn=()=>ia({player:null}),Ra=e=>(Un.add(e),e(sa),()=>Un.delete(e));var Kc={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},yo="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",Yc=({text:e,className:a=""})=>{let o={...Kc,...e},[n,r]=k(null);if(U(()=>Ra(c=>r(c.viewer)),[]),U(()=>{if(!n)return;let c=u=>{u.key==="Escape"?(u.stopPropagation(),Ia()):u.key==="ArrowRight"?la(1):u.key==="ArrowLeft"&&la(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",c,!0)}},[!!n]),!n)return null;let s=n.items[n.index],i=n.items.length>1,l=c=>{c.target===c.currentTarget&&Ia()};return t("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":s.name,onClick:l},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},s.name),i&&t("div",{className:"text-xs text-white/60 tabular-nums"},o.of(n.index+1,n.items.length))),t("a",{className:yo,href:s.download||s.url,download:s.name,title:o.download,"aria-label":o.download},t(D,{icon:"download",size:18})),t("button",{type:"button",className:yo,onClick:Ia,title:o.close,"aria-label":o.close},t(D,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:l},s.kind==="video"?t("video",{key:s.url,src:s.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:s.url,src:s.url,alt:s.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),i&&t("button",{type:"button",className:`${yo} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>la(-1),title:o.previous,"aria-label":o.previous},t(D,{icon:"chevronLeft",size:22})),i&&t("button",{type:"button",className:`${yo} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>la(1),title:o.next,"aria-label":o.next},t(D,{icon:"chevronRight",size:22}))))},ti=Yc;var Jc={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},ai=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Wn="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",Xc=({text:e,className:a=""})=>{let o={...Jc,...e},[n,r]=k(null),[s,i]=k(!1),[l,c]=k(0),[d,u]=k(0),m=W(null);U(()=>Ra(v=>r(v.player)),[]);let p=n?n.queue[n.index]:null;if(U(()=>{let v=m.current;!v||!p||(c(0),u(0),v.src=p.url,v.play().catch(()=>i(!1)))},[p&&p.url,n&&n.started]),!n||!p)return null;let b=n.queue.length,x=()=>{let v=m.current;v&&(v.paused?v.play().catch(()=>{}):v.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":o.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:v=>c(v.currentTarget.currentTime),onLoadedMetadata:v=>u(v.currentTarget.duration),onDurationChange:v=>u(v.currentTarget.duration),onEnded:()=>{n.index+1<b?Da(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(D,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},ai(l)," / ",ai(d),b>1&&` \xB7 ${o.of(n.index+1,b)}`)),t("button",{type:"button",className:Wn,onClick:()=>Da(-1),disabled:n.index===0,title:o.previous,"aria-label":o.previous},t(D,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:x,title:s?o.pause:o.play,"aria-label":s?o.pause:o.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(D,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:Wn,onClick:()=>Da(1),disabled:n.index+1>=b,title:o.next,"aria-label":o.next},t(D,{icon:"chevronRight",size:16})),t("button",{type:"button",className:Wn,onClick:()=>{m.current&&m.current.pause(),Hn()},title:o.close,"aria-label":o.close},t(D,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":o.position,onInput:v=>{let f=Number(v.currentTarget.value);m.current&&(m.current.currentTime=f),c(f)}}))},oi=Xc;var wg=ht(null);var Zc=ht(null);var Qc=()=>{let e=[],a=new Set,o=()=>a.forEach(n=>n());return{set:(n,r)=>{let s=e.findIndex(i=>i.key===n);if(s===-1)e=[...e,{key:n,node:r}];else{if(e[s].node===r)return;e=e.map(i=>i.key===n?{key:n,node:r}:i)}o()},drop:n=>{e=e.filter(r=>r.key!==n),o()},get:()=>e,subscribe:n=>(a.add(n),()=>a.delete(n))}},ni=(e,a)=>{let[o,n]=k(()=>a(e));return ze(()=>{let r=()=>n(()=>a(e));return r(),e.subscribe(r)},[e]),o},ed=e=>e.get().length>0,td=e=>e.get(),ad=e=>ni(e,ed),od=({slot:e})=>t(w,null,ni(e,td).map(a=>t(w,{key:a.key},a.node)));var ri=({width:e,page:a,wideAt:o=860,railAt:n=600,pageRef:r,pageClass:s="",children:i})=>{let[l]=k(Qc),c=ad(l),[d,u]=k("list"),m=e>=o?"wide":e>=n?"rail":"drill",p=m==="drill";return t(Zc.Provider,{value:{slot:l,page:a,win:!0,drill:p,show:u}},t("div",{className:"oui-wcols","data-size":m,"data-list":c?"1":"0","data-view":p&&c?d:"all"},t("nav",{className:`oui-wcol scrollbar-thin ${vt(a&&a.tone)}`,"aria-label":a&&a.label},t(od,{slot:l})),t("div",{ref:r,className:`oui-win-page ${s}`},p&&c&&t("div",{className:"oui-wback"},t("button",{type:"button",onClick:()=>u("list"),className:"oui-back-btn"},t(D,{icon:Be.chevronLeft,size:18}),a&&a.label)),i)))};var ko=ht(!1);var Fa=420,za=260,No=6,_o=48,si=120,Gn=(e,a)=>{let o=a.w,n=a.h,r=Math.round(o/2),s=Math.round(n/2);switch(e.snap){case"max":return{x:0,y:0,w:o,h:n};case"left":return{x:0,y:0,w:r,h:n};case"right":return{x:r,y:0,w:o-r,h:n};case"tl":return{x:0,y:0,w:r,h:s};case"tr":return{x:r,y:0,w:o-r,h:s};case"bl":return{x:0,y:s,w:r,h:n-s};case"br":return{x:r,y:s,w:o-r,h:n-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},Ba=(e,a)=>{let o=Math.max(Fa,Math.min(e.w,a.w)),n=Math.max(za,Math.min(e.h,a.h));return{w:o,h:n,x:Math.max(si-o,Math.min(e.x,a.w-si)),y:Math.max(0,Math.min(e.y,a.h-40))}},So="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",qn="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",nd=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],rd=({win:e,app:a,z:o,focused:n,area:r,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:b,onHelp:x,onTitleMenu:v,glyph:f,children:C})=>{let y=W(null),O=W(null),A=W(null),E=W(0),q=Gn(e,r),J=V=>{E.current||(E.current=requestAnimationFrame(()=>{E.current=0;let j=A.current;!j||!V.next||(j.style.left=`${V.next.x}px`,j.style.top=`${V.next.y}px`,j.style.width=`${V.next.w}px`,j.style.height=`${V.next.h}px`)}))},oe=()=>{E.current&&(cancelAnimationFrame(E.current),E.current=0)};U(()=>oe,[]);let M=V=>{let j=O.current;if(!j||V.ctrlKey||j.contains(V.target)||V.target.closest&&V.target.closest(".oui-wcol"))return;let ke=V.deltaMode===1?16:V.deltaMode===2?j.clientHeight:1;j.scrollBy({top:V.deltaY*ke,left:V.deltaX*ke}),V.preventDefault()},_=V=>{let j=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:V.clientX-j.left,y:V.clientY-j.top}},Q=V=>{let j=V.x<=No,ke=V.x>=r.w-No,Oe=V.y<=No,Ce=V.y>=r.h-No,Ne=V.x<=_o,he=V.x>=r.w-_o,Me=V.y<=_o,He=V.y>=r.h-_o;return j&&Me||Oe&&Ne?"tl":ke&&Me||Oe&&he?"tr":j&&He||Ce&&Ne?"bl":ke&&He||Ce&&he?"br":Oe?"max":j?"left":ke?"right":null},R=V=>{if(!(V.button!==0||V.target.closest("button"))){l(),y.current={kind:"move",start:_(V),rect:q,moved:!1,snapped:!!e.snap,snap:null};try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}}},ee=V=>{let j=y.current;if(!j||j.kind!=="move")return;let ke=_(V),Oe=ke.x-j.start.x,Ce=ke.y-j.start.y,Ne=!1;if(!j.moved){if(Math.abs(Oe)+Math.abs(Ce)<4)return;if(j.moved=!0,b(!0),j.snapped){let He=(j.start.x-j.rect.x)/j.rect.w;j.rect={x:Math.round(j.start.x-He*e.w),y:0,w:e.w,h:e.h},j.snapped=!1,Ne=!0}}let he=Ba({...j.rect,x:j.rect.x+Oe,y:j.rect.y+Ce},r),Me=Q(ke);Me!==j.snap&&(j.snap=Me,p(Me)),j.next={x:he.x,y:he.y,w:he.w,h:he.h},Ne?c({...j.next,snap:void 0}):J(j)},Y=()=>{let V=y.current;y.current=null,!(!V||!V.moved)&&(oe(),b(!1),p(null),(V.next||V.snap)&&c({...V.next||{},snap:V.snap||void 0}))},P=V=>j=>{if(j.button===0){j.stopPropagation(),l(),y.current={kind:"size",dir:V,start:_(j),rect:q},b(!0);try{j.currentTarget.setPointerCapture(j.pointerId)}catch{}}},T=V=>{let j=y.current;if(!j||j.kind!=="size")return;let ke=_(V),Oe=ke.x-j.start.x,Ce=ke.y-j.start.y,{x:Ne,y:he,w:Me,h:He}=j.rect;j.dir.includes("e")&&(Me=Math.min(Math.max(Fa,j.rect.w+Oe),r.w-Ne)),j.dir.includes("s")&&(He=Math.min(Math.max(za,j.rect.h+Ce),r.h-he)),j.dir.includes("w")&&(Me=Math.max(Fa,j.rect.w-Oe),Ne=j.rect.x+j.rect.w-Me,Ne<0&&(Me+=Ne,Ne=0)),j.dir.includes("n")&&(He=Math.max(za,j.rect.h-Ce),he=j.rect.y+j.rect.h-He,he<0&&(He+=he,he=0)),j.next={x:Ne,y:he,w:Me,h:He},J(j)},z=()=>{let V=y.current;V&&(y.current=null,oe(),b(!1),V.next&&c({...V.next,snap:void 0}))},re=e.snap==="max";return t("section",{ref:A,"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${q.x}px`,top:`${q.y}px`,width:`${q.w}px`,height:`${q.h}px`,zIndex:o,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:M,className:`absolute flex flex-col overflow-clip oui-win ${re?"":"rounded-2xl"} ${n?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:R,onPointerMove:ee,onPointerUp:Y,onPointerCancel:Y,onDblClick:V=>{V.target.closest("button")||m()},onContextMenu:v},t("div",{className:`flex items-center gap-2 min-w-0 ${n?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},f(a,14)),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},x&&t("button",{type:"button",className:`${So} ${qn} text-[13px] font-semibold`,onClick:x,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${So} ${qn}`,onClick:u,"aria-label":i.minimize,title:i.minimize},t(D,{icon:"minimize",size:14})),t("button",{type:"button",className:`${So} ${qn}`,onClick:m,"aria-label":re?i.restore:i.maximize,title:re?i.restore:i.maximize},t(D,{icon:re?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${So} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(D,{icon:"close",size:15})))),t(ri,{width:q.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:O,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},t(ko.Provider,{value:!0},C)),!re&&nd.map(([V,j])=>t("div",{key:V,className:`absolute ${j}`,onPointerDown:P(V),onPointerMove:T,onPointerUp:z,onPointerCancel:z})))},ii=rd;var ca="application/x-oneui-app",sd=["max","left","right","tl","tr","bl","br"],id=["sm","md","lg"],Co=e=>typeof e=="number"&&Number.isFinite(e)?e:null,li=e=>{if(!e||typeof e.id!="string")return null;let a=Co(e.x),o=Co(e.y),n=Co(e.w),r=Co(e.h);if(a===null||o===null||n===null||r===null)return null;let s={id:e.id,x:a,y:o,w:n,h:r,min:!!e.min};return sd.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},Vn=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,ld=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),ci=(e,a)=>{let o=ld(a);try{let n=localStorage.getItem(e);if(!n)return o;let r=JSON.parse(n);if(!r||typeof r!="object")return o;let s=Array.isArray(r.wins)?r.wins.map(li).filter(Boolean):[],i=s.map(m=>m.id),l=(Vn(r.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};r.geo&&typeof r.geo=="object"&&Object.keys(r.geo).forEach(m=>{let p=li({id:m,...r.geo[m]});p&&(c[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};r.names&&typeof r.names=="object"&&Object.keys(r.names).forEach(m=>{typeof r.names[m]=="string"&&r.names[m].trim()&&(d[m]=r.names[m].slice(0,40))});let u={};return r.iconPos&&typeof r.iconPos=="object"&&Object.keys(r.iconPos).forEach(m=>{let p=r.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:s,stack:l,shortcuts:Vn(r.shortcuts)||o.shortcuts,geo:c,pinned:Vn(r.pinned)||[],names:d,iconSize:id.indexOf(r.iconSize)!==-1?r.iconSize:"md",hideIcons:!!r.hideIcons,pinnedNames:r.pinnedNames!==!1,autoArrange:r.autoArrange!==!1,iconPos:u}}catch{return o}},di=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})=>({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var cd=({start:e,end:a,onContextMenu:o,className:n="",children:r})=>t("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${n}`},t("div",{className:"relative shrink-0 min-w-0"},e),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:o},r),t("div",{className:"flex items-center gap-1.5 shrink-0"},a)),ui=cd;var dd="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",pi={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},mi={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},Mo=ht(!1),ud=e=>St(e).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),pd=e=>typeof e.props?.className=="string"?wn(e,{className:e.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):e,md=({children:e,variant:a="primary",size:o="sm",icon:n,iconOnly:r=!1,keepLabel:s=!1,gap:i=!0,spin:l=!1,iconSize:c,className:d="",...u})=>{let m=ta(Mo),p=W(!1),b=St(e),x=n?[]:b.filter(q=>q&&typeof q=="object"),v=n?[typeof n=="string"?Be[n]:n]:x.map(q=>q.props?.icon).map(q=>typeof q=="string"?Be[q]:q),f=ud(e);typeof m=="function"&&v.length&&v.every(Boolean)&&!v.includes(Be.spinner)&&(p.current=v.every(q=>m(q,f)));let C=!r&&!s&&!!m&&!!f&&(typeof m=="function"?p.current:v.length>0),y=r||C,O={};C?(O["aria-label"]=u["aria-label"]||f,O.title=u.title||f):r&&typeof e=="string"&&(O["aria-label"]=u["aria-label"]||e,O.title=u.title||e);let A=c||(y?o==="xs"?14:16:o==="xs"?12:14),E=C||r&&o==="sm"?"p-1.5 text-sm":`${mi[o]||mi.sm} ${r?o==="xs"?"px-1.5!":"px-2!":""}`;return t("button",{type:"button",className:`${dd} ${i?"gap-1.5":""} ${pi[a]||pi.primary} ${E} ${d}`,...u,...O},n&&t(D,{icon:n,size:A,className:l?"shrink-0 animate-spin":"shrink-0"}),C?x.map(pd):!r&&e)},H=md;var Kn=e=>{let a=e&&e.closest?e.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-e.getBoundingClientRect().bottom+8)):8},gd=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),o=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(o&&o.firstDay)return o.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},fd=(e,a)=>{let o=new Date(e.getFullYear(),e.getMonth(),1);o.setDate(1-(o.getDay()-a+7)%7);let n=[],r=new Date(o);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(r)),r.setDate(r.getDate()+1);n.push(s)}while(r.getMonth()===e.getMonth());return n},gi=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),fi={today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings"},bd=({now:e,text:a,locale:o,firstDay:n,day:r,onDay:s,marks:i,onMonth:l})=>{let c={...fi,...a},[d,u]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),m=fd(d,n===void 0?gd():n),p=m[0].map(f=>f.toLocaleDateString(o,{weekday:"short"})),b=f=>u(new Date(d.getFullYear(),d.getMonth()+f,1)),x=d.getFullYear()===e.getFullYear()&&d.getMonth()===e.getMonth(),v=d.toLocaleDateString(o,{month:"long",year:"numeric"});return U(()=>{if(!l)return;let f=new Date(m[m.length-1][6]);f.setDate(f.getDate()+1),l(m[0][0],f)},[m[0][0].getTime()]),t(w,null,t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},v.charAt(0).toLocaleUpperCase(o)+v.slice(1)),t("div",{className:"flex items-center gap-1"},!x&&t(H,{variant:"secondary",icon:"calendar",onClick:()=>{u(new Date(e.getFullYear(),e.getMonth(),1)),s&&s(new Date(e.getFullYear(),e.getMonth(),e.getDate()))}},c.today),t(H,{variant:"secondary",onClick:()=>b(-1),"aria-label":c.previousMonth,title:c.previousMonth},t(D,{icon:"chevronLeft",size:14})),t(H,{variant:"secondary",onClick:()=>b(1),"aria-label":c.nextMonth,title:c.nextMonth},t(D,{icon:"chevronRight",size:14})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},p.map((f,C)=>t("span",{key:`h${C}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},f)),m.flat().map(f=>{let C=gi(f,e),y=`relative py-1.5 text-sm tabular-nums rounded-lg ${C?"bg-blue-600 text-on-accent font-semibold":f.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,O=f.toLocaleDateString(o,{day:"numeric"});if(!s)return t("span",{key:f.toISOString(),className:y},O);let A=!!r&&gi(f,r);return t("button",{key:f.toISOString(),type:"button",onClick:()=>s(f),"aria-pressed":A,className:`${y} ${A&&!C?"ring-2 ring-blue-500 ring-inset":""} ${C?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},O,i&&i(f)&&t("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${C?"bg-on-accent":"bg-blue-500"}`}))})))},bi=({text:e,onSettings:a,locale:o,time:n,firstDay:r,note:s,calendar:i,children:l,onOpen:c})=>{let d={...fi,...e},[u,m]=k(()=>new Date),[p,b]=k(!1),[x,v]=k(8),f=W(null);zt(p,b,[f]),U(()=>{let A=setInterval(()=>m(new Date),15e3);return()=>clearInterval(A)},[]);let C=n||{hour:"2-digit",minute:"2-digit"},y=u.toLocaleDateString(o,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),O=p&&s?s(u):null;return t("div",{className:"relative",ref:f},t("button",{type:"button",onClick:()=>{m(new Date),v(Kn(f.current)),!p&&c&&c(),b(!p)},"aria-haspopup":"true","aria-expanded":p,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${p?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:y},u.toLocaleTimeString(o,C)),p&&t("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${x}px`}},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},u.toLocaleTimeString(o,C)),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},y),O&&t("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},O),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(bd,{now:u,text:d,locale:o,firstDay:r,...i}),typeof l=="function"?l({close:()=>b(!1)}):l),a&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(H,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{b(!1),a()}},d.clockSettings))))};var hd=(e,a)=>{let o=[],n=e.filter(r=>!r.section);return n.length&&o.push({name:"",label:a,apps:n}),e.forEach(r=>{if(!r.section)return;let s=o.find(i=>i.name===r.section);s||(s={name:r.section,label:r.sectionLabel||r.section,apps:[]},o.push(s)),s.apps.push(r)}),o},Yn=(e,a)=>t(D,{icon:e.icon,size:a}),Jn=e=>e.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",Xn=(e,a)=>e.color?{background:`linear-gradient(135deg, ${e.color}b3, ${e.color})`,...a?{boxShadow:`0 4px 10px -3px ${e.color}66`}:{}}:void 0,xd=({apps:e,text:a,glyph:o,onOpen:n,onContextMenu:r,appMenu:s,onClose:i,footer:l,gap:c=8})=>{let[d,u]=k(""),m=W(null);U(()=>{m.current&&m.current.focus()},[]);let p=d.trim().toLowerCase(),b=p?e.filter(f=>`${f.label} ${f.subtitle||""} ${f.sectionLabel||f.section||""}`.toLowerCase().includes(p)):e,x=p?[{name:"results",label:a.results,apps:b}]:hd(b,a.apps),v=f=>t("button",{key:f.id,type:"button",onClick:()=>n(f.id),onContextMenu:f.href?void 0:r(s(f.id,"launcher")),draggable:!f.href,onDragStart:C=>{C.dataTransfer.effectAllowed="copyMove",C.dataTransfer.setData(ca,f.id),C.dataTransfer.setData("text/plain",f.label),setTimeout(i,0)},title:f.subtitle||f.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:`relative w-11 h-11 rounded-2xl ${Jn(f)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:Xn(f,!0)},o(f,22),f.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},f.label));return t("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${c}px`}},t("div",{className:"relative mb-2"},t(D,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:m,type:"search",value:d,onInput:f=>u(f.currentTarget.value),onKeyDown:f=>{f.key==="Enter"&&b.length&&n(b[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},x.map(f=>t("div",{key:f.name,className:"pt-1"},t("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${f.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:f.apps[0]?.color&&f.name!=="results"?{color:f.apps[0].color}:void 0},f.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},f.apps.map(v)))),!b.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),l&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},l))},vd=({apps:e,wins:a,focusedId:o,title:n,logo:r,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:b,pinnedNames:x,onBarMenu:v,onClosePill:f,onShowDesktop:C,tray:y,footer:O,glyph:A=Yn,brand:E})=>{let[q,J]=k(!1),[oe,M]=k(8),_=W(null);zt(q,J,[_]);let Q=T=>e.find(z=>z.id===T),R=T=>z=>{let re=z.currentTarget.closest("header");T({clientX:z.clientX,clientY:re?re.getBoundingClientRect().bottom+4:z.clientY,preventDefault:()=>z.preventDefault(),stopPropagation:()=>z.stopPropagation()})},ee=(b||[]).filter(Q).concat(a.map(T=>T.id).filter(T=>(b||[]).indexOf(T)===-1)),Y=()=>{M(Kn(_.current)),J(!q)},P=t("div",{ref:_,className:"relative"},E?E({open:q,onClick:Y,title:s.apps}):t("button",{type:"button",onClick:Y,"aria-haspopup":"true","aria-expanded":q,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${q?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof r=="string"?t("img",{src:r,alt:"",className:"h-7 w-7 rounded-lg"}):r,n&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},n),t(D,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),q&&t(xd,{apps:e,text:s,glyph:A,appMenu:m,onContextMenu:p,onOpen:T=>{J(!1),c(T)},onClose:()=>J(!1),footer:O,gap:oe}));return t(ui,{start:P,onContextMenu:v,end:t(w,null,y,i&&t(bi,{text:s,onSettings:l}),C&&t("button",{type:"button",onClick:C,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(D,{icon:"showDesktop",size:18})))},ee.map(T=>{let z=Q(T);if(!z)return null;let re=a.find(j=>j.id===T),V=re&&T===o&&!re.min;return re?t("button",{key:T,type:"button",onClick:()=>d(T),onMouseDown:j=>{j.button===1&&j.preventDefault()},onAuxClick:j=>{j.button===1&&(j.preventDefault(),f(T))},onContextMenu:R(u(T)),title:s.closeHint(z.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${V?"panel shadow-sm text-gray-900 dark:text-white":re.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${V?"text-blue-600 dark:text-blue-400":""}`},A(z,16)),t("span",{className:"max-w-[10rem] truncate"},z.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${V?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:T,type:"button",onClick:()=>c(T),onContextMenu:R(u(T)),title:z.label,"aria-label":z.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${x?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},x?t(w,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},A(z,16)),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},z.label)):A(z,17))}))},hi=vd;var Qn="rounded-xl panel panel-menu shadow-xl p-1",xi="min-w-44 w-max max-w-72",wd="min-w-44 w-max max-w-[22rem]",vi=(e,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${e.disabled?"text-gray-400 dark:text-gray-600":e.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,yd=e=>(e||[]).some(a=>a&&(a.icon||a.checked!==void 0)),wi=({item:e,column:a})=>a?t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(D,{icon:"check",size:16}):e.icon&&t(D,{icon:e.icon,size:16})):null,er=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),tr=(e,a)=>{let o=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let n=er(o);if(!n.length)return;let r=n.indexOf(document.activeElement);(e.key==="ArrowDown"?n[(r+1)%n.length]:n[(r-1+n.length)%n.length]).focus()},kd=({item:e,onPick:a,column:o})=>{let[n,r]=k(!1),[s,i]=k({left:!1,up:!1}),l=W(null),c=W(null),d=W(null),u=b=>{if(clearTimeout(d.current),!n&&l.current){let x=l.current.getBoundingClientRect(),v=e.items.filter(Boolean).length;i({left:x.right+360>window.innerWidth,up:x.top+v*34+16>window.innerHeight})}r(b?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>r(!1),180)};U(()=>()=>clearTimeout(d.current),[]),U(()=>{if(n!=="focus"||!c.current)return;let b=er(c.current)[0];b&&b.focus()},[n]);let p=()=>{r(!1),l.current?.querySelector("button")?.focus()};return t("div",{ref:l,className:"relative",onMouseEnter:()=>u(!1),onMouseLeave:m},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:vi(e,n),onClick:()=>n?r(!1):u(!0),onKeyDown:b=>{b.key==="ArrowRight"&&(b.preventDefault(),b.stopPropagation(),u(!0))}},t(wi,{item:e,column:o}),t("span",{className:"truncate flex-1"},e.label),t(D,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:c,role:"menu","aria-label":e.label,className:`absolute z-10 ${wd} ${Qn} ${s.left?"right-full mr-1":"left-full ml-1"} ${s.up?"bottom-0":"-top-1"}`,onKeyDown:b=>tr(b,p)},t(ar,{items:e.items,onPick:a})))},ar=({items:e,onPick:a,column:o=yd(e)})=>t(w,null,e.filter(Boolean).map((n,r)=>{if(n==="separator")return t("div",{key:`sep${r}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(kd,{key:n.label,item:n,onPick:a,column:o});let s=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:s?"menuitemcheckbox":"menuitem","aria-checked":s?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:vi(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(wi,{item:n,column:o}),t("span",{className:"truncate"},n.label))})),yi=(e,a,o,n)=>{U(()=>{if(!e)return;let r=()=>o(),s=l=>{a.current&&!a.current.contains(l.target)&&o()},i=l=>{l.key==="Escape"&&(l.preventDefault(),o())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),n&&(document.addEventListener("scroll",r,!0),window.addEventListener("resize",r),window.addEventListener("blur",r)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),n&&(document.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r),window.removeEventListener("blur",r))}},[e])},Zn=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{Zn=!0},!0),document.addEventListener("pointerdown",()=>{Zn=!1},!0));var ki=e=>{(Zn&&er(e)[0]||e).focus({preventScroll:!0})},Ni=(e,a)=>{let o=W(null);ze(()=>{if(e)return o.current=document.activeElement,()=>{let n=document.activeElement,r=o.current;(!n||n===document.body||a.current&&a.current.contains(n))&&r&&r.isConnected&&r.focus&&r.focus({preventScroll:!0})}},[e])},Nd=({menu:e,onClose:a,label:o="Actions"})=>{let n=W(null);return Ni(!!e,n),ze(()=>{let r=n.current;if(!e||!r)return;let s=r.offsetWidth,i=r.offsetHeight,l=e.x+s+8>window.innerWidth?Math.max(8,e.x-s):e.x,c=e.y+i+8>window.innerHeight?Math.max(8,e.y-i):e.y;r.style.left=`${l}px`,r.style.top=`${c}px`,ki(r)},[e]),yi(!!e,n,a,!0),e?t("div",{ref:n,role:"menu",tabIndex:-1,"aria-label":e.title||o,className:`fixed z-50 focus:outline-hidden ${xi} ${Qn}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:r=>{r.preventDefault(),r.stopPropagation()},onKeyDown:r=>tr(r)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(ar,{items:e.items,onPick:a})):null};var $o=({items:e,label:a="More actions",icon:o="more",align:n="right",className:r=""})=>{let[s,i]=k(!1),l=W(null),c=W(null);Ni(s,c),yi(s,l,()=>i(!1),!0),ze(()=>{let u=c.current;if(!s||!u||!l.current)return;let m=l.current.getBoundingClientRect(),p=u.offsetWidth,b=u.offsetHeight,x=Math.max(8,Math.min(n==="left"?m.left:m.right-p,document.documentElement.clientWidth-p-8)),v=window.innerHeight-m.bottom,f=b+12>v&&m.top>v?Math.max(8,m.top-4-b):m.bottom+4;u.style.left=`${x}px`,u.style.top=`${f}px`,u.style.visibility="visible",ki(u)},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${r}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(D,{icon:o,size:16})),s&&t("div",{ref:c,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${xi} ${Qn}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:u=>tr(u)},t(ar,{items:d,onPick:()=>i(!1)}))):null},or=(e=!0)=>{U(()=>{if(!e)return;let a=o=>{let n=o.target;n&&n.closest&&n.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||o.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},jt=Nd;var _d={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",chooseWallpaper:"Wallpaper\u2026",yourPicture:"Your picture",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name",actions:"Actions"},_i=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ca)?null:a.getData(ca)||"pending"},Si={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Sd={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},Cd=.75,Md=.25,$d=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Ad=(e,a,o,n,r)=>{let s={};if(a)return e.forEach((u,m)=>{s[u]={c:Math.floor(m/r),r:m%r}}),s;let i=new Set,l=(u,m)=>`${u},${m}`,c=[];e.forEach(u=>{let m=o[u];m&&m.c<n&&m.r<r&&!i.has(l(m.c,m.r))?(s[u]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(u)});let d=0;return c.forEach(u=>{for(;i.has(l(Math.floor(d/r),d%r));)d+=1;s[u]={c:Math.floor(d/r),r:d%r},i.add(l(s[u].c,s[u].r))}),s},Ci=e=>{let a=(e||[]).filter(Boolean);return a.length?["separator",...a]:[]},Mi=1120,$i=740,da=30,Ed=e=>{let[a,o]=k({w:1280,h:720,measured:!1});return U(()=>{let n=e.current;if(!n)return;let r=()=>{n.clientWidth>0&&n.clientHeight>0&&o({w:n.clientWidth,h:n.clientHeight,measured:!0})};if(r(),typeof ResizeObserver>"u")return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r);let s=new ResizeObserver(r);return s.observe(n),()=>s.disconnect()},[]),a},Td=({apps:e=[],renderApp:a,title:o,logo:n,tray:r,wallpaper:s,storageKey:i="oneui_desktop",store:l,defaultIcons:c,initialApp:d,onFocusChange:u,onHelp:m,clock:p=!0,onClockSettings:b,openRef:x,footer:v,text:f,glyph:C=Yn,appItems:y,desktopItems:O,onWallpaper:A,notices:E,onFront:q,onWindowFocus:J,brand:oe,showDesktopButton:M=!0})=>{let _={..._d,...f};_.helpFor||(_.helpFor=g=>`${_.help}: ${g}`),_.newNameFor||(_.newNameFor=g=>`${_.newName}: ${g}`),_.closeHint||(_.closeHint=g=>`${g} - ${_.middleClick}`);let Q=l||{read:()=>ci(i,c||ee.map(g=>g.id)),write:g=>di(i,g)},R=e.filter(g=>g&&g.id),ee=R.filter(g=>!g.href),Y=W(null),P=Ed(Y),[T,z]=k(()=>Q.read()),[re,V]=k(null),[j,ke]=k(!1),[Oe,Ce]=k(null),[Ne,he]=k(null),[Me,He]=k({}),[rn,xa]=k(null),Tt=W(null),Ye=g=>ee.find(S=>S.id===g),rt=T.wins.filter(g=>Ye(g.id)),Ja=T.stack.filter(g=>rt.some(S=>S.id===g)),tt=Ja.filter(g=>{let S=rt.find($=>$.id===g);return S&&!S.min}),Pe=tt.length?tt[tt.length-1]:null;U(()=>{let g=setTimeout(()=>Q.write(T),300);return()=>clearTimeout(g)},[T,i]),U(()=>l&&l.subscribe?l.subscribe(g=>z(S=>({...S,...g}))):void 0,[l]),U(()=>{q&&q(Pe),u&&Pe&&u(Pe)},[Pe]);let bt=g=>S=>{let $=(typeof g=="function"?g():g)||[];$.filter(Boolean).length&&(S.preventDefault(),S.stopPropagation(),xa({x:S.clientX,y:S.clientY,items:$}))},N=(g,S)=>z($=>({...$,wins:$.wins.map(Z=>Z.id===g?{...Z,...S}:Z)})),I=(g,S)=>({...g,stack:g.stack.filter($=>$!==S).concat(S)}),F=xt(g=>{z(S=>{let $=S.wins.find(K=>K.id===g);if(!$||(J&&J(10+2*S.stack.filter(K=>K!==g&&S.wins.some(ue=>ue.id===K)).length),S.stack[S.stack.length-1]===g&&!$.min))return S;let Z=I(S,g);return $.min?{...Z,wins:Z.wins.map(K=>K.id===g?{...K,min:!1}:K)}:Z})},[]),X=xt(g=>{let S=R.find($=>$.id===g&&$.href);if(S){window.open(S.href,"_blank","noopener");return}Tt.current=null,z($=>{if($.wins.some(Fe=>Fe.id===g)){let Fe=I($,g);return{...Fe,wins:Fe.wins.map(un=>un.id===g?{...un,min:!1}:un)}}let Z=$.wins.length%8,K=Y.current?{w:Y.current.clientWidth,h:Y.current.clientHeight}:P,ue=Math.min(Mi,K.w-48),$e=Math.min($i,K.h-32),_e=Ba($.geo[g]||{w:ue,h:$e,x:Math.max(0,Math.min(140+Z*da,K.w-ue-8)),y:Math.max(0,Math.min(12+Z*da,K.h-$e-8))},K);return{...$,wins:$.wins.concat({id:g,..._e,min:!1}),stack:$.stack.filter(Fe=>Fe!==g).concat(g)}})},[P,e]);U(()=>{x&&(x.current=X)},[X]),U(()=>{d&&Ye(d)&&!T.wins.length&&X(d)},[]);let ie=g=>z(S=>{let $=S.wins.find(Z=>Z.id===g);return{...S,wins:S.wins.filter(Z=>Z.id!==g),stack:S.stack.filter(Z=>Z!==g),geo:$?{...S.geo,[g]:{x:$.x,y:$.y,w:$.w,h:$.h}}:S.geo}}),le=g=>N(g,{min:!0}),xe=(g,S)=>z($=>{let Z=I($,g);return{...Z,wins:Z.wins.map(K=>K.id===g?{...K,min:!1,snap:S}:K)}}),De=g=>{let S=T.wins.find($=>$.id===g);xe(g,S&&S.snap==="max"?void 0:"max")},Xa=g=>{let S=rt.find($=>$.id===g);S&&(!S.min&&g===Pe?le(g):F(g))},Je=()=>{if(tt.length)Tt.current=tt.slice(),z(g=>({...g,wins:g.wins.map(S=>({...S,min:!0}))}));else if(Tt.current){let g=Tt.current;Tt.current=null,z(S=>({...S,wins:S.wins.map($=>g.indexOf($.id)!==-1?{...$,min:!1}:$),stack:S.stack.filter($=>g.indexOf($)===-1).concat(g)}))}},Za=()=>z(g=>{let S=g.stack.filter(K=>g.wins.some(ue=>ue.id===K&&!ue.min)),$=Math.min(Mi,P.w-48-S.length*da),Z=Math.min($i,P.h-16-S.length*da);return{...g,wins:g.wins.map(K=>{let ue=S.indexOf(K.id);return ue===-1?K:{...K,snap:void 0,...Ba({x:24+ue*da,y:8+ue*da,w:$,h:Z},P)}})}}),is=()=>z(g=>{let S=g.stack.filter(_e=>g.wins.some(Fe=>Fe.id===_e&&!Fe.min)),$=S.length;if(!$)return g;let Z=Math.max(1,Math.min($,Math.round(Math.sqrt($*(P.w/P.h)/1.4))||1)),K=Math.ceil($/Z),ue=Math.floor(P.w/Z),$e=Math.floor(P.h/K);return{...g,wins:g.wins.map(_e=>{let Fe=S.indexOf(_e.id);return Fe===-1?_e:{..._e,snap:void 0,x:Fe%Z*ue,y:Math.floor(Fe/Z)*$e,w:Math.max(Fa,ue),h:Math.max(za,$e)}})}}),nc=()=>z(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((S,$)=>({...S,[$.id]:{x:$.x,y:$.y,w:$.w,h:$.h}}),g.geo)})),sn=g=>z(S=>({...S,shortcuts:S.shortcuts.indexOf(g)===-1?S.shortcuts.concat(g):S.shortcuts.filter($=>$!==g)})),rc=g=>z(S=>({...S,pinned:S.pinned.indexOf(g)===-1?S.pinned.concat(g):S.pinned.filter($=>$!==g)})),ln=(g,S)=>z($=>{let Z=Ye(g),K={...$.names},ue=(S||"").trim().slice(0,40);return!ue||Z&&ue===Z.label?delete K[g]:K[g]=ue,{...$,names:K}}),ls=g=>T.names[g.id]||g.label,sc=()=>z(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((S,$)=>{let Z=(g.names[S]||Ye(S)&&Ye(S).label||S).toLowerCase(),K=(g.names[$]||Ye($)&&Ye($).label||$).toLowerCase();return Z<K?-1:Z>K?1:0})}));U(()=>{let g=()=>setTimeout(()=>{let S=document.activeElement;if(S&&S.tagName==="IFRAME"){let $=S.closest("[data-win]");$&&F($.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[F]),U(()=>{let g=S=>{if(!S.altKey||!S.shiftKey||S.ctrlKey||S.metaKey)return;let $=S.key.toLowerCase();$==="w"&&Pe&&(S.preventDefault(),ie(Pe)),$==="m"&&Pe&&(S.preventDefault(),le(Pe)),$==="d"&&(S.preventDefault(),Je())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),U(()=>{P.measured&&z(g=>{let S=!1,$=g.wins.map(Z=>{let K=Ba(Z,P);return K.x!==Z.x||K.y!==Z.y||K.w!==Z.w||K.h!==Z.h?(S=!0,{...Z,...K}):Z});return S?{...g,wins:$}:g})},[P.w,P.h,P.measured]);let cs=g=>He(S=>({...S,[g]:(S[g]||0)+1})),ds=()=>({label:_.pinnedNames,checked:T.pinnedNames,onClick:()=>z(g=>({...g,pinnedNames:!g.pinnedNames}))}),Qa=(g,S)=>()=>{if(R.find($e=>$e.id===g&&$e.href))return[{label:_.open,icon:"external",onClick:()=>X(g)},S==="desktop"&&{label:_.removeDesktop,icon:"trash",onClick:()=>sn(g)}];let Z=Ye(g);if(!Z)return[];let K=rt.find($e=>$e.id===g);return[!(K&&!K.min&&g===Pe)&&{label:K?K.min?_.restore:_.bringFront:_.open,icon:K&&K.min?"restoreWindow":"expand",onClick:()=>X(g)},!K&&{label:_.openMax,icon:"maximize",onClick:()=>{X(g),xe(g,"max")}},K&&!K.min&&{label:_.minimize,icon:"minimize",onClick:()=>le(g)},K&&{label:K.snap==="max"?_.restoreSize:_.maximize,icon:K.snap==="max"?"restoreWindow":"maximize",onClick:()=>De(g)},K&&{label:_.leftHalf,icon:"snapLeft",onClick:()=>xe(g,"left")},K&&{label:_.rightHalf,icon:"snapRight",onClick:()=>xe(g,"right")},"separator",T.shortcuts.indexOf(g)===-1?{label:_.addDesktop,icon:"plus",onClick:()=>z($e=>({...$e,shortcuts:$e.shortcuts.concat(g),hideIcons:!1}))}:{label:_.removeDesktop,icon:"trash",onClick:()=>sn(g)},{label:T.pinned.indexOf(g)===-1?_.pin:_.unpin,icon:"pin",onClick:()=>rc(g)},S==="desktop"&&{label:_.rename,icon:"rename",onClick:()=>Ce(g)},S==="desktop"&&T.names[g]&&{label:_.ownName,icon:"refresh",onClick:()=>ln(g,"")},m&&{label:_.helpFor(Z.label),icon:"help",onClick:()=>m(g)},K&&{label:_.reload,icon:"refresh",onClick:()=>cs(g)},...Ci(y&&y(Z,{open:()=>X(g),close:()=>ie(g),reload:()=>cs(g)})),S==="taskbar"&&"separator",S==="taskbar"&&ds(),K&&"separator",K&&{label:_.close,icon:"close",danger:!0,onClick:()=>ie(g)}]},ic=()=>[ds(),"separator",{label:_.showDesktop,icon:"showDesktop",onClick:Je},{label:_.cascade,icon:"layers",onClick:Za,disabled:!tt.length},{label:_.tile,icon:"apps",onClick:is,disabled:!tt.length}],us=T.shortcuts.map(g=>R.find(S=>S.id===g)).filter(Boolean),eo=$d(),to=Si[T.iconSize].w*eo,ao=Si[T.iconSize].h*eo,ea=Cd*eo,Nt=Md*eo,ps=Math.max(1,Math.floor((P.w-2*ea+Nt)/(to+Nt))),cn=Math.max(1,Math.floor((P.h-2*ea+Nt)/(ao+Nt))),Lt=Ad(us.map(g=>g.id),T.autoArrange,T.iconPos,ps,cn),ms=g=>({left:`${ea+g.c*(to+Nt)}px`,top:`${ea+g.r*(ao+Nt)}px`,width:`${to}px`,height:`${ao}px`}),gs=g=>{let S=Y.current.getBoundingClientRect(),$=Math.max(0,Math.floor((g.clientX-S.left-ea)/(to+Nt))),Z=Math.max(0,Math.min(cn-1,Math.floor((g.clientY-S.top-ea)/(ao+Nt))));return{c:T.autoArrange?$:Math.min(ps-1,$),r:Z}},lc=(g,S)=>z($=>{let Z=$.shortcuts.indexOf(g)===-1?$.shortcuts.concat(g):$.shortcuts.slice();if($.autoArrange){let _e=Z.filter(Fe=>Fe!==g);return _e.splice(Math.min(S.c*cn+S.r,_e.length),0,g),{...$,shortcuts:_e,hideIcons:!1}}let K={};Object.keys(Lt).forEach(_e=>{K[_e]={...Lt[_e]}});let ue=K[g],$e=Object.keys(K).find(_e=>_e!==g&&K[_e].c===S.c&&K[_e].r===S.r);return $e&&(ue?K[$e]=ue:delete K[$e]),K[g]={c:S.c,r:S.r},{...$,shortcuts:Z,iconPos:K,hideIcons:!1}}),cc=()=>z(g=>{if(g.autoArrange){let $={};return Object.keys(Lt).forEach(Z=>{$[Z]={...Lt[Z]}}),{...g,autoArrange:!1,iconPos:$}}let S=g.shortcuts.slice().sort(($,Z)=>{let K=Lt[$],ue=Lt[Z];return!K||!ue?(K?-1:0)+(ue?1:0):K.c-ue.c||K.r-ue.r});return{...g,autoArrange:!0,shortcuts:S}}),st=s&&s.set?s:null,dn=st?st.current:s&&(s.style||s.className)?s:bo("wash"),dc=()=>[{label:_.view,icon:"apps",items:[{label:_.large,checked:T.iconSize==="lg",onClick:()=>z(g=>({...g,iconSize:"lg"}))},{label:_.medium,checked:T.iconSize==="md",onClick:()=>z(g=>({...g,iconSize:"md"}))},{label:_.small,checked:T.iconSize==="sm",onClick:()=>z(g=>({...g,iconSize:"sm"}))},"separator",{label:T.hideIcons?_.showIcons:_.hideIcons,icon:T.hideIcons?"expand":"ban",onClick:()=>z(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:_.arrange,icon:"list",items:[{label:_.autoArrange,checked:T.autoArrange,onClick:cc},{label:_.sortName,icon:"list",onClick:sc,disabled:T.shortcuts.length<2},"separator",{label:_.cascade,icon:"layers",onClick:Za,disabled:!tt.length},{label:_.tile,icon:"apps",onClick:is,disabled:!tt.length}]},A&&{label:_.chooseWallpaper,icon:"image",onClick:A},!A&&st&&{label:_.wallpaper,icon:"image",items:[...fo().map(g=>({label:g.label,checked:st.id===g.id,onClick:()=>st.set(g.id)})),st.custom&&{label:st.customLabel||_.yourPicture,checked:st.id==="custom",onClick:()=>st.set("custom")},"separator",{label:_.ownPicture,icon:"upload",onClick:st.choose}]},"separator",{label:_.showDesktop,icon:"showDesktop",onClick:Je},{label:_.closeAll,icon:"close",onClick:nc,disabled:!rt.length},...Ci(O&&O())];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${dn.className||""} ${j?"oui-busy":""}`,style:dn.style},t(hi,{apps:R,wins:rt,focusedId:Pe,title:o,logo:n,text:_,clock:p,onClockSettings:b,onOpen:X,onPill:Xa,onPillMenu:g=>bt(Qa(g,"taskbar")),appMenu:Qa,onContextMenu:bt,pinned:T.pinned,pinnedNames:T.pinnedNames,onBarMenu:bt(ic),onClosePill:ie,onShowDesktop:M?Je:null,glyph:C,brand:oe,tray:r,footer:v}),t("div",{ref:Y,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:bt(dc),onDragOver:g=>{if(!_i(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let S=gs(g);he($=>$&&$.c===S.c&&$.r===S.r?$:S)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||he(null)},onDrop:g=>{let S=_i(g);he(null),S&&(g.preventDefault(),lc(S,gs(g)))}},v&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},v),Ne&&!T.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:ms(Ne)}),!T.hideIcons&&us.map(g=>{let S=Sd[T.iconSize];return t("div",{key:g.id,className:"absolute",style:ms(Lt[g.id])},t("button",{type:"button",draggable:Oe!==g.id,onDragStart:$=>{$.dataTransfer.effectAllowed="move",$.dataTransfer.setData(ca,g.id),$.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>he(null),onClick:()=>{Oe!==g.id&&X(g.id)},onKeyDown:$=>{Oe!==g.id&&($.key==="Delete"&&($.preventDefault(),sn(g.id)),$.key==="F2"&&($.preventDefault(),Ce(g.id)))},onContextMenu:bt(Qa(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${S.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${S.tile} shrink-0 rounded-2xl ${Jn(g)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:Xn(g)},C(g,S.glyph)),Oe===g.id?t("input",{ref:$=>{$&&document.activeElement!==$&&($.focus(),$.select())},defaultValue:ls(g),maxLength:40,"aria-label":_.newNameFor(g.label),onClick:$=>$.stopPropagation(),onKeyDown:$=>{$.stopPropagation(),$.key==="Enter"&&(ln(g.id,$.currentTarget.value),Ce(null)),$.key==="Escape"&&Ce(null)},onBlur:$=>{ln(g.id,$.currentTarget.value),Ce(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${S.text} font-medium leading-tight line-clamp-2 ${dn.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},ls(g))))})),rt.map(g=>{let S=Ye(g.id);return t(ii,{key:g.id,win:g,app:S,text:_,z:10+2*Ja.indexOf(g.id),focused:g.id===Pe,area:P,areaRef:Y,onFocus:()=>F(g.id),onChange:$=>N(g.id,$),onClose:()=>ie(g.id),onMinimize:()=>le(g.id),onToggleMax:()=>De(g.id),onSnapPreview:V,onBusy:ke,onHelp:m?()=>m(g.id):null,onTitleMenu:bt(Qa(g.id,"title")),glyph:C},t(w,{key:Me[g.id]||0},a(g.id,X)))}),re&&(()=>{let g=Gn({snap:re},P);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})(),E&&t("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},E)),t(jt,{menu:rn,onClose:()=>xa(null),label:_.actions}))},Ai=Td;var Ld={pages:"Pages",openMenu:"Open the menu",closeMenu:"Close the menu",sidebarNames:"Sidebar with names",sidebarIcons:"Sidebar with icons only"},Ti="(min-width: 768px)",Od=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Ti).matches,Pd=()=>{let[e,a]=k(Od);return U(()=>{if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia(Ti),n=()=>a(o.matches);return n(),o.addEventListener?o.addEventListener("change",n):o.addListener(n),()=>o.removeEventListener?o.removeEventListener("change",n):o.removeListener(n)},[]),e},Ei=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},o))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},n,s?t(Rn,{account:s,theme:r}):r&&t(ra,{...r})))),Dd=({nav:e,active:a,onSelect:o,onClose:n,panelRef:r,text:s,tones:i})=>{let l=e.filter(u=>!u.section),c=[...new Set(e.filter(u=>u.section).map(u=>u.section))],d=u=>{let m=!u.href&&u.id===a,p=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,b=t(w,null,t(D,{icon:u.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},u.label),t(Tn,{item:u}),u.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return u.href?t("a",{key:u.id,href:u.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:n,className:p},b):t("button",{key:u.id,type:"button",role:"menuitem",onClick:()=>{n(),o(u.id)},"aria-current":m?"page":void 0,className:p},b)};return t("div",{ref:r,role:"menu","aria-label":s.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},t("div",{className:vt(Aa(i,c,""))},l.map(d)),c.map(u=>t("div",{key:u,className:`pt-1.5 ${vt(Aa(i,c,u))}`},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},u),e.filter(m=>m.section===u).map(d))))},Id=({nav:e,open:a,onClick:o,buttonRef:n,text:r})=>{let s=e.flatMap(oa).filter(d=>d.tone!=="quiet"),i=s.filter(d=>d.tone==="danger"),l=(i.length?i:s).reduce((d,u)=>d+(Number(u.n)||0),0),c=s.map(d=>d.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:n,type:"button",onClick:o,"aria-label":a?r.closeMenu:r.openMenu,"aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(D,{icon:a?"close":"menu",size:24}),!a&&l>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${i.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},l>99?"99+":l))},Rd=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,nav:i=[],active:l,onSelect:c,navMark:d="bar",navTones:u,credits:m=!0,overlays:p=!0,mediaText:b,wallpaper:x,layout:v,renderPage:f,desktop:C,text:y,children:O})=>{let A={...Ld,...y},E=Pd(),[q,J]=k(!0),[oe,M]=k(!1),_=W(null),Q=W(null);zt(oe,M,[_,Q]),U(()=>{E&&M(!1)},[E]);let R=r&&{...r,wallpaper:x,layout:v&&f?v:void 0},ee={logo:e,title:a,subtitle:o,actions:n,theme:R,account:s},Y=!!(v&&f&&v.current==="desktop"&&v.available),P=t(w,null,p&&t(w,null,t(Pa,null),t(ti,{text:b}),t(oi,{text:b,className:!Y&&i.length>0?q?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),x&&x.input);if(Y)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(Ai,{apps:i,renderApp:f,title:a,logo:e,wallpaper:x,initialApp:l,onFocusChange:c,footer:m?t(Bt,{compact:!0}):null,tray:t(w,null,n,s?t(Rn,{account:s,theme:R}):R&&t(ra,{...R})),...C}),P);let T=x?x.current:null,z=T?`${T.className||""} ${T.id!=="wash"?"has-wallpaper":""}`:"app-wash",re=T&&T.style;return E?t("div",{className:`flex h-dvh flex-col ${z} text-gray-900 dark:text-gray-100`,style:re},t(Ei,{...ee,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>J(!q),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":q?A.sidebarIcons:A.sidebarNames,title:q?A.sidebarIcons:A.sidebarNames,"aria-expanded":q},t(D,{icon:q?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(Ws,{items:i,active:l,onSelect:c,mark:d,tones:u,open:q,footer:m?t(Bt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},O)),P):t("div",{className:`min-h-dvh ${z} text-gray-900 dark:text-gray-100`,style:re&&{...re,backgroundAttachment:"fixed"}},t(Ei,{...ee}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},O,m&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(Bt,{compact:!0}))),i.length>0&&t(w,null,oe&&t(Dd,{nav:i,active:l,onSelect:c,onClose:()=>M(!1),panelRef:_,text:A,tones:u}),t(Id,{nav:i,open:oe,onClick:()=>M(!oe),buttonRef:Q,text:A})),P)},nr=Rd;var Fd={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},zd=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Bd=({kind:e="restart",name:a="The server",check:o=zd,onBack:n=()=>window.location.reload(),text:r})=>{let s={...Fd,...r},i=y=>typeof s[y]=="function"?s[y](a):s[y],[l,c]=k(!1),[d,u]=k(!1),[m,p]=k(!1);U(()=>{let y=Date.now(),O=!1,A=!1,E=null,q=async()=>{if(O)return;let J=await o();if(O)return;if(!J&&!A&&(A=!0,c(!0)),J&&A&&e!=="shutdown"){u(!0),E=setTimeout(n,2500);return}if(!J&&e==="shutdown")return;let oe=Date.now()-y;(!A&&oe>2*60*1e3||oe>10*60*1e3)&&p(!0),E=setTimeout(q,3e3)};return E=setTimeout(q,2e3),()=>{O=!0,clearTimeout(E)}},[e]);let b=e==="shutdown",x=b&&l,v=d||x?"done":m?"late":"waiting",f=i(b?x?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),C=i(b?x?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":f},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${v==="done"?b?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":v==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},v==="done"?t(D,{icon:b?"power":"check",size:30}):v==="late"?t(D,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},f),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},C),(v==="late"||v==="done"&&!b)&&t("div",{className:"mt-6 flex justify-center"},t(H,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},rr=Bd;var jd=({tab:e,icon:a=e?.icon,title:o=e?.label,subtitle:n=e?.subtitle,warning:r=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=ta(ko),u=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(D,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},o),n&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},n),r&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(D,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,r)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,u,t("div",{className:"mt-4"},l)):u},ct=jd;var Ud=({items:e,value:a,onChange:o})=>t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},e.map(n=>{let r=n.id===a;return t("button",{key:n.id,type:"button",role:"tab","aria-selected":r,onClick:()=>o(n.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${r?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},n.icon&&t(D,{icon:n.icon,size:16,className:"shrink-0"}),t("span",null,n.label),n.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},n.count),r&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),Ao=Ud;var Li={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Hd=({status:e="default",label:a,title:o,children:n,className:r=""})=>t("span",{title:o,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${Li[e]||Li.default} ${r}`},a??n);var Ae=Hd;var Wd="dark:bg-blue-500/20! dark:text-blue-300!",qd="py-0! text-[10px]!",Oi={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Gd=({items:e,className:a="",joined:o=!1,small:n=!1})=>{let r=(e||[]).filter(Boolean);if(!r.length)return null;let s=i=>t(w,null,i.icon&&t(D,{icon:i.icon,size:n?10:11,className:i.flip?"rotate-180":""}),i.label);return o&&r.length>1?t("span",{className:`inline-flex items-stretch max-w-full min-w-0 rounded-full overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${n?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},r.map((i,l)=>t("span",{key:`${l}-${i.label}`,title:i.title||(typeof i.label=="string"?i.label:void 0),className:`inline-flex items-center gap-1 px-2 ${typeof i.label=="string"&&i.label.length>16?"min-w-0":"shrink-0"} ${n?"":"py-0.5"} ${i.mono?"font-mono":""} ${i.tone||Oi[i.status]||Oi.default}`},i.icon&&t(D,{icon:i.icon,size:n?10:11,className:`shrink-0 ${i.flip?"rotate-180":""}`}),t("span",{className:"truncate"},i.label)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${n?"shrink-0":""} ${a}`},r.map((i,l)=>i.tone?t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${n?"text-[10px]":"py-0.5 text-xs"} ${i.mono?"font-mono":""} ${i.tone}`},s(i)):t(Ae,{key:`${l}-${i.label}`,status:i.status,title:i.title,className:`oui-chip px-2! tabular-nums ${i.status==="info"?Wd:""} ${n?qd:""} ${i.mono?"font-mono!":""}`},s(i))))},dt=Gd;var Vd=({title:e,subtitle:a,pills:o,children:n,className:r="",bodyClass:s,actions:i,icon:l,iconTone:c,iconSpin:d=!1,overflow:u="hidden",glass:m=!1,flush:p=!1,fill:b=!1,state:x,...v})=>{!o&&a&&a.type===dt&&(o=a,a=null);let f=`${s!==void 0?s:p?"":"p-4"} ${b?"flex-1 min-h-0":""}`;return t("div",{...v,"data-oui-state":x||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${u==="visible"?"overflow-visible":"overflow-hidden"} ${b?"h-full flex flex-col":""} ${r}`},(e||i||o)&&t("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},l&&t(qe,{icon:l,tone:c,spin:d}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(o||i)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},o&&t("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},o),i&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 max-w-full"},i))),t("div",{className:f},n))},Ge="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",be=({label:e,value:a,mono:o=!0,tone:n,extra:r,truncate:s=!1,className:i="",state:l})=>t("div",{className:`${Ge} px-3 py-2 ${s?"min-w-0":""} ${i}`,"data-oui-state":l||void 0},t("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${s?"truncate":""}`},e),t("div",{className:`text-sm ${o?"font-mono":"font-medium"} ${s?"truncate":"wrap-break-word"} ${n||"text-gray-900 dark:text-white"}`},s?t("span",{className:"font-semibold"},a):a,r&&t("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},r)));var de=Vd;var Kd=({items:e,value:a,onChange:o,className:n="",size:r="sm"})=>t("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${n}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>o(s.id),className:`whitespace-nowrap ${r==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.icon&&t(D,{icon:s.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),ut=Kd;var Ee=16,Mt=12,$t=8,Yd=({W:e,H:a,t:o,h:n,x:r,flat:s})=>{let i=e+r;return[`M${Ee} 0H${e-Ee}A${Ee} ${Ee} 0 0 1 ${e} ${Ee}`,s?`V${o}`:`V${o-$t}A${$t} ${$t} 0 0 0 ${e+$t} ${o}`,`H${i-Mt}A${Mt} ${Mt} 0 0 1 ${i} ${o+Mt}V${o+n-Mt}A${Mt} ${Mt} 0 0 1 ${i-Mt} ${o+n}`,`H${e+$t}A${$t} ${$t} 0 0 0 ${e} ${o+n+$t}`,`V${a-Ee}A${Ee} ${Ee} 0 0 1 ${e-Ee} ${a}H${Ee}A${Ee} ${Ee} 0 0 1 0 ${a-Ee}V${Ee}A${Ee} ${Ee} 0 0 1 ${Ee} 0Z`].join("")},Jd=(e,a,o)=>{let n=e.W+e.x,r=a?"":` transform="translate(${n} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${e.H}" viewBox="0 0 ${n} ${e.H}"><path${r} d="${Yd(e)}" ${o}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},Xd=({tabs:e=[],value:a,onChange:o,side:n="right",size:r="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:b="Views",children:x})=>{let v=W(null),f=W(null),C=n!=="left",y=r==="lg",O=e.find(R=>R.id===a)||e[0],A=d&&(s!==void 0?!!(s||c):!!(O&&O.label)),[E,q]=k(null);ze(()=>{let R=f.current&&f.current.querySelector('[role="tabpanel"]'),ee=A&&R?R.firstElementChild:null;if(!ee){q(null);return}let Y=()=>q(ee.offsetHeight);if(Y(),typeof ResizeObserver>"u")return;let P=new ResizeObserver(Y);return P.observe(ee),()=>P.disconnect()},[A,a]);let[J,oe]=k(null),M=O&&e[0]&&O.id===e[0].id;ze(()=>{let R=f.current&&f.current.querySelector('[role="tabpanel"]');if(!R||!v.current)return;let ee=()=>{let P=v.current.querySelector('[aria-selected="true"]');if(!P||!v.current.offsetParent){oe(null);return}let T=R.getBoundingClientRect(),z=P.getBoundingClientRect();oe({W:Math.round(T.width),H:Math.round(T.height),t:Math.round(z.top-T.top),h:Math.round(z.height),x:(y?44:36)-2,flat:A&&M})};if(ee(),typeof ResizeObserver>"u")return;let Y=new ResizeObserver(ee);return Y.observe(R),Y.observe(v.current),()=>Y.disconnect()},[a,y,A,e.length]);let Q=t("div",{ref:v,role:"tablist","aria-label":b,"aria-orientation":"vertical",onKeyDown:R=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(R.key)===-1)return;R.preventDefault();let ee=e.filter(z=>!z.disabled),Y=ee.findIndex(z=>z.id===a),P=Y;R.key==="ArrowDown"&&(P=(Y+1)%ee.length),R.key==="ArrowUp"&&(P=(Y-1+ee.length)%ee.length),R.key==="Home"&&(P=0),R.key==="End"&&(P=ee.length-1),o(ee[P].id);let T=v.current&&v.current.querySelector(`[data-tab="${ee[P].id}"]`);T&&T.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${y?"w-11":"w-9"} pb-6 ${A?"":"pt-6"} ${C?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:A?{paddingTop:`${E??60}px`}:void 0},e.map(R=>{let ee=R.id===O?.id,Y=R.count!=null&&R.count!==0;return t("button",{key:R.id,type:"button",role:"tab","data-tab":R.id,"aria-selected":ee,"aria-label":R.label,tabIndex:ee?0:-1,disabled:R.disabled,onClick:()=>o(R.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${C?"rounded-r-xl":"rounded-l-xl"} ${y?`${C?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${ee?`panel oui-sidetab-on ${y?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${y?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},ee&&!(A&&R.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${C?"oui-curve-tl":"oui-curve-tr"}`}),ee&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${C?"oui-curve-bl":"oui-curve-br"}`}),t(D,{icon:R.icon||"layers",size:16,className:`shrink-0 ${y?C?"rotate-90":"-rotate-90":""}`}),y&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${C?"":"rotate-180"}`},R.label),Y&&t("span",{className:`absolute -top-1 ${C?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${R.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},R.count>99?"99+":R.count),!ee&&!y&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${C?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},R.label,Y?` \xB7 ${R.count}`:""))}));return t("div",{className:p},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(ut,{size:"xs",value:a,onChange:o,items:e.map(R=>({id:R.id,label:R.label,count:R.count,disabled:R.disabled}))})),t("div",{ref:f,className:`relative isolate flex items-stretch ${J?"oui-has-shape":""}`},Q,t(de,{role:"tabpanel","aria-label":O?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${C?"order-1":"order-2"} ${J?`oui-tabbed ${C?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:J?{"--oui-x":`${J.x}px`,"--oui-shape":Jd(J,C,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?s!==void 0?s:O?.label:void 0,subtitle:d?s!==void 0?i:O?.subtitle:void 0,icon:d?s!==void 0?l:O?.icon:void 0,actions:d?c:void 0},x)))},ja=Xd;var Zd=({tabs:e,value:a,onChange:o,children:n,className:r="",glass:s=!1})=>e.length===1?t(de,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:r,glass:s},n):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${r}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>o(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(qe,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},n)),sr=Zd;var Pi={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},Eo=({checked:e,disabled:a,onChange:o,size:n="md",className:r="",...s})=>{let i=Pi[n]||Pi.md;return t("span",{className:`relative inline-flex shrink-0 ${r}`},t("input",{...s,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!e,disabled:a,onChange:o}),t("span",{"aria-hidden":"true",className:`block ${i.track} rounded-full transition-colors duration-200 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${i.knob} rounded-full bg-white shadow transition-transform duration-200 ${e?i.on:""} ${a?"opacity-80":""}`}))},Qd=({checked:e,onChange:a,disabled:o,label:n,size:r="md",className:s="",children:i})=>{let l=t(Eo,{size:r,checked:e,disabled:o,"aria-label":i?void 0:n,className:i?"":s,onChange:c=>{a&&a(c.currentTarget.checked)}});return i?t("label",{className:`inline-flex items-start gap-3 ${r==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${o?"cursor-default":"cursor-pointer"} ${s}`},l,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):l},wt=Qd;var eu=(e,a,o)=>o>a?Math.min(1,Math.max(0,(Number(e)-a)/(o-a))):0;function Ua({value:e,min:a=0,max:o=100,step:n=1,onInput:r,onChange:s,format:i=String,showValue:l=!0,ends:c=!1,disabled:d,className:u="",...m}){let p=eu(e,a,o),b=i(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":p}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:o,step:n,value:e,disabled:d,"aria-valuetext":b,onInput:x=>r&&r(Number(x.currentTarget.value)),onChange:x=>s&&s(Number(x.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},b)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,i(a)),t("span",null,i(o)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},b))}function To({items:e,value:a,onChange:o,names:n,disabled:r,className:s="",...i}){let l=e.length,c=Math.max(0,e.findIndex(y=>y.id===a)),d=l>1?c/(l-1):0,u=(n||(l<=5?"all":"value"))==="all",[m,p]=k(!1),b=W(null);ze(()=>{let y=b.current;if(!y)return;let O=()=>{let E=[...y.children].map(J=>J.getBoundingClientRect()),q=!1;if(E.some(J=>J.width>0))for(let J=0;J+1<E.length;J++)E[J].right+8>E[J+1].left&&(q=!0);p(q)};O();let A=typeof ResizeObserver<"u"?new ResizeObserver(O):null;return A&&A.observe(y),()=>A&&A.disconnect()},[u,l,e.map(y=>y.label).join(`
`)]);let x=u&&!m,v=y=>l>1?`calc(12px + (100% - 24px) * ${y/(l-1)})`:"12px",f=e[c]?e[c].label:"",C="calc((var(--oui-field-h, 28px) - 24px) / 2)";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${r?"opacity-50":""} ${s}`},t("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:C}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((y,O)=>t("span",{key:y.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${O<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:v(O)}}))),u&&t("div",{"aria-hidden":"true",ref:b,className:`relative ${x?"h-5 mt-1":"h-0 invisible"}`},e.map((y,O)=>t("span",{key:y.id,className:`absolute top-0 whitespace-nowrap text-xs ${O===0?"":O===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${O===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:O===0?"0":O===l-1?"100%":v(O)}},y.label))),t("input",{...i,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:x?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:r,"aria-valuetext":f,onInput:y=>{let O=e[Number(y.currentTarget.value)];O&&O.id!==a&&o&&o(O.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${C} + 2px)`}})),!x&&t("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},f))}var ir=(e,a=!0,o="oneui_autorefresh")=>{let n=`${o}:${e}`,[r,s]=k(()=>{try{let l=localStorage.getItem(n);return l?l==="on":a}catch{return a}});return[r,l=>{s(l);try{localStorage.setItem(n,l?"on":"off")}catch{}}]},tu=({on:e,onChange:a,onRefresh:o,busy:n=!1,every:r,label:s="Auto-refresh",refreshLabel:i="Refresh",everyLabel:l=c=>`Updating every ${c}s`})=>t("div",{className:"flex items-center gap-2"},t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:r?l(r):void 0},t(Eo,{checked:e,onChange:c=>a(c.currentTarget.checked)}),t("span",null,s)),o&&t(H,{variant:"secondary",icon:"refresh",spin:n,onClick:o,disabled:n},i)),lr=tu;var Ii=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",cr=22,Di=2*Math.PI*cr,au=e=>`${e}%`,ou=({pct:e,label:a,value:o,sub:n,title:r,tone:s,size:i=56,format:l=au})=>{let c=e!=null&&!Number.isNaN(Number(e)),d=c?Math.max(0,Math.min(100,Number(e))):0,u=o!==void 0?o:c?l(Math.round(Number(e))):"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:r},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:cr,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&t("circle",{cx:"28",cy:"28",r:cr,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":Di,"stroke-dashoffset":Di*(1-d/100),className:`${s||Ii(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=64?"text-xs":"text-[11px]"}`},u)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),n&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},n))},Xe=ou;var nu=2e3,Ri={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},Ha=[],ru=()=>{let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}};var Lo=0,Oo=null,su=()=>(Lo||(Oo=ru()),Lo+=1,()=>{Lo-=1,!Lo&&Oo&&(Oo(),Oo=null)}),iu='canvas, .xterm, [contenteditable="true"], [data-own-escape]',lu=({isOpen:e,onClose:a,title:o,children:n,message:r,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:u="primary",confirmIcon:m="check",confirmDisabled:p=!1,headerExtra:b,hideClose:x=!1,scrollBody:v=!0,type:f,iconSize:C,cancelLabel:y="Cancel",closeLabel:O="Close",successLabel:A="Success"})=>{let E=f==="success",q=W(!1),[J,oe]=k(!1),M=W(a);M.current=a,U(()=>{if(!e)return;let Y={};Ha.push(Y);let P=su(),T=z=>{if(z.key!=="Escape"||z.defaultPrevented||Ha[Ha.length-1]!==Y||q.current)return;let re=z.composedPath&&z.composedPath()[0]||z.target;re&&re.closest&&re.closest(iu)||[...document.querySelectorAll('[role="menu"]')].some(V=>V.getClientRects().length>0)||(z.preventDefault(),M.current&&M.current())};return window.addEventListener("keydown",T),()=>{window.removeEventListener("keydown",T),Ha.splice(Ha.indexOf(Y),1),P(),q.current=!1,oe(!1)}},[e]),U(()=>{if(!e||!E||!a)return;let Y=setTimeout(a,nu);return()=>clearTimeout(Y)},[e,E,a]);let _=Y=>{if(q.current||p||!c)return;let P;q.current=!0;try{P=c(Y)}catch(T){throw q.current=!1,T}if(P&&typeof P.then=="function"){oe(!0);let T=()=>{q.current=!1,oe(!1)};Promise.resolve(P).finally(T)}else q.current=!1};if(!e)return null;let R=i===!1||!l?null:i||(c?t(w,null,t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:C},y),t(H,{onClick:_,variant:u,icon:m,iconSize:C,disabled:J||p},d)):t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:C},O)),ee=E?t("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:Y=>Y.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(D,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},o||A),(r||n)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},r||n)):t("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${Ri[s]||Ri.md} max-sm:max-w-none w-full`,onClick:Y=>Y.stopPropagation()},t("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},t("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${b?"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},o),b&&t("div",{className:"flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0"},b),!x&&t("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":O},t(D,{icon:"close",size:20}))),t("div",{className:v?"px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible":"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},n||r&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},r)),R&&t("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},R));return t(Mo.Provider,{value:!1},t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none",role:"dialog","aria-modal":"true","aria-label":typeof o=="string"?o:void 0,"data-modal":!0},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),t("div",{className:`flex min-h-full items-center justify-center box-border ${E?"p-3":"p-0 sm:p-3"}`},ee)))},je=lu;var Po=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let o=document.execCommand("copy");return document.body.removeChild(a),o}catch{return!1}},cu=({label:e,value:a,className:o=""})=>{let[n,r]=k(""),s=W(null);U(()=>()=>clearTimeout(s.current),[]);let i=xt(async l=>{l.preventDefault(),l.stopPropagation();let c=await Po(a);r(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>r(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${o}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${n?"opacity-100":"opacity-0"} ${n==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},n==="failed"?"Press Ctrl+C":n==="copied"?"Copied":"")):null},Do=cu;function uu(e,a){for(var o in a)e[o]=a[o];return e}function Fi(e,a){for(var o in e)if(o!=="__source"&&!(o in a))return!0;for(var n in a)if(n!=="__source"&&e[n]!==a[n])return!0;return!1}function zi(e,a){this.props=e,this.context=a}(zi.prototype=new at).isPureReactComponent=!0,zi.prototype.shouldComponentUpdate=function(e,a){return Fi(this.props,e)||Fi(this.state,a)};var Bi=ne.__b;ne.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Bi&&Bi(e)};var Tf=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var pu=ne.__e;ne.__e=function(e,a,o,n){if(e.then){for(var r,s=a;s=s.__;)if((r=s.__c)&&r.__c)return a.__e==null&&(a.__e=o.__e,a.__k=o.__k||[]),r.__c(e,a)}pu(e,a,o,n)};var ji=ne.unmount;function Vi(e,a,o){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(n){typeof n.__c=="function"&&n.__c()}),e.__c.__H=null),(e=uu({},e)).__c!=null&&(e.__c.__P===o&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(n){return Vi(n,a,o)})),e}function Ki(e,a,o){return e&&o&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return Ki(n,a,o)}),e.__c&&e.__c.__P===a&&(e.__e&&o.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=o)),e}function dr(){this.__u=0,this.o=null,this.__b=null}function Yi(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function Io(){this.i=null,this.l=null}ne.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),ji&&ji(e)},(dr.prototype=new at).__c=function(e,a){var o=a.__c,n=this;n.o==null&&(n.o=[]),n.o.push(o);var r=Yi(n.__v),s=!1,i=function(){s||n.__z||(s=!0,o.__R=null,r?r(c):c())};o.__R=i;var l=o.__P;o.__P=null;var c=function(){if(!--n.__u){if(n.state.__a){var d=n.state.__a;n.__v.__k[0]=Ki(d,d.__c.__P,d.__c.__O)}var u;for(n.setState({__a:n.__b=null});u=n.o.pop();)u.__P=l,u.forceUpdate()}};n.__u++||32&a.__u||n.setState({__a:n.__b=n.__v.__k[0]}),e.then(i,i)},dr.prototype.componentWillUnmount=function(){this.o=[]},dr.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var o=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=Vi(this.__b,o,n.__O=n.__P)}this.__b=null}var r=a.__a&&t(w,null,e.fallback);return r&&(r.__u&=-33),[t(w,null,a.__a?null:e.children),r]};var Ui=function(e,a,o){if(++o[1]===o[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(o=e.i;o;){for(;o.length>3;)o.pop()();if(o[1]<o[0])break;e.i=o=o[2]}};function mu(e){return this.getChildContext=function(){return e.context},e.children}function gu(e){var a=this,o=e.h;if(a.componentWillUnmount=function(){Pt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==o&&a.componentWillUnmount(),!a.v){for(var n=a.__v;n!==null&&!n.__m&&n.__!==null;)n=n.__;a.h=o,a.v={nodeType:1,parentNode:o,childNodes:[],__k:{__m:n.__m},contains:function(){return!0},namespaceURI:o.namespaceURI,insertBefore:function(r,s){this.childNodes.push(r),a.h.insertBefore(r,s)},removeChild:function(r){this.childNodes.splice(this.childNodes.indexOf(r)>>>1,1),a.h.removeChild(r)}}}Pt(t(mu,{context:a.context},e.__v),a.v)}function Ji(e,a){var o=t(gu,{__v:e,h:a});return o.containerInfo=a,o}(Io.prototype=new at).__a=function(e){var a=this,o=Yi(a.__v),n=a.l.get(e);return n[0]++,function(r){var s=function(){a.props.revealOrder?(n.push(r),Ui(a,e,n)):r()};o?o(s):s()}},Io.prototype.render=function(e){this.i=null,this.l=new Map;var a=St(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var o=a.length;o--;)this.l.set(a[o],this.i=[1,0,this.i]);return e.children},Io.prototype.componentDidUpdate=Io.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,o){Ui(e,o,a)})};var fu=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,bu=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,hu=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,xu=/[A-Z0-9]/g,vu=typeof document<"u",wu=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};at.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(at.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Hi=ne.event;ne.event=function(e){return Hi&&(e=Hi(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Xi,yu={configurable:!0,get:function(){return this.class}},Wi=ne.vnode;ne.vnode=function(e){typeof e.type=="string"&&function(a){var o=a.props,n=a.type,r={},s=n.indexOf("-")==-1;for(var i in o){var l=o[i];if(!(i==="value"&&"defaultValue"in o&&l==null||vu&&i==="children"&&n==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in o&&o.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||n!=="input"&&n!=="textarea"||wu(o.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":hu.test(i)&&(i=c):c=i="oninput":s&&bu.test(i)?i=i.replace(xu,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&r[i=c]&&(i="oninputCapture"),r[i]=l}}n=="select"&&(r.multiple&&Array.isArray(r.value)&&(r.value=St(o.children).forEach(function(d){d.props.selected=r.value.indexOf(d.props.value)!=-1})),r.defaultValue!=null&&(r.value=St(o.children).forEach(function(d){d.props.selected=r.multiple?r.defaultValue.indexOf(d.props.value)!=-1:r.defaultValue==d.props.value}))),o.class&&!o.className?(r.class=o.class,Object.defineProperty(r,"className",yu)):o.className&&(r.class=r.className=o.className),a.props=r}(e),e.$$typeof=fu,Wi&&Wi(e)};var qi=ne.__r;ne.__r=function(e){qi&&qi(e),Xi=e.__c};var Gi=ne.diffed;ne.diffed=function(e){Gi&&Gi(e);var a=e.props,o=e.__e;o!=null&&e.type==="textarea"&&"value"in a&&a.value!==o.value&&(o.value=a.value==null?"":a.value),Xi=null};var Te="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",we="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",yt="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var ku=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Wa=e=>String(e).padStart(2,"0"),Nu=()=>{let e=new Date;return`${Wa(e.getHours())}:${Wa(e.getMinutes())}`},_u=({anchor:e,open:a,onClose:o,children:n,width:r=288})=>{let s=W(null),[i,l]=k(null);if(ze(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(ku()){l({sheet:!0});return}let p=e.current.getBoundingClientRect(),b=s.current?s.current.offsetHeight:320,x=Math.min(Math.max(8,p.left),window.innerWidth-r-8),v=p.bottom+6,f=v+b>window.innerHeight-8&&p.top-b-6>8?p.top-b-6:v;l({top:f,left:x})};d();let u=requestAnimationFrame(d),m=p=>{s.current&&p.target instanceof Node&&s.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,r]),U(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||o()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,o,e]),!a)return null;let c=i&&i.sheet;return Ji(t(w,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:r}},n)),document.body)},Le=40,Su=5,Zi=5,Qi=({count:e,step:a=1,value:o,fallback:n,onPick:r,label:s})=>{let i=W(null),[l,c]=k(0),d=W(null),u=W(null),m=Math.floor(Zi/2)*e,p=v=>(v%e+e)%e;ze(()=>{let v=(m+(o??n))*Le;i.current.scrollTop=v,c(v),u.current=o??n},[]),U(()=>{let v=i.current;o==null||p(Math.round(v.scrollTop/Le))===o||v.scrollTo({top:(m+o)*Le,behavior:"smooth"})},[o]),U(()=>()=>clearTimeout(d.current),[]);let b=()=>{let v=i.current;c(v.scrollTop);let f=p(Math.round(v.scrollTop/Le));u.current!==f&&(u.current=f,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let C=Math.round(v.scrollTop/Le),y=p(C);C!==m+y&&(v.scrollTop=(m+y)*Le),y!==o&&r(y)},150)},x=[];for(let v=0;v<e*Zi;v++){let f=(v*Le-l)/Le,C=Math.min(Math.abs(f),3);x.push(t("div",{key:v,onClick:()=>i.current.scrollTo({top:v*Le,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${C<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Le}px`,fontSize:C<.5?"22px":"19px",opacity:1-C*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-f*20))}deg)`}},Wa(p(v)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Le}px`,height:`${Le}px`}}),t("div",{ref:i,onScroll:b,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:v=>{(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),i.current.scrollBy({top:v.key==="ArrowDown"?Le:-Le,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Le*Su}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*Le}px`}}),x,t("div",{style:{height:`${2*Le}px`}}))))},ur="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",Cu={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},Mu=({value:e,onChange:a,step:o=5,start:n="07:00",placeholder:r="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let u={...Cu,...d},m=60%o===0&&o>0?o:5,p=W(null),[b,x]=k(!1),[v,f]=k(""),[C,y]=e?e.split(":").map(Number):[null,null],[O,A]=n.split(":").map(Number);U(()=>{b&&f(e||"")},[b,e]);let E=(J,oe,M)=>{a(`${Wa(J)}:${Wa(oe)}`),M&&x(!1)},q=()=>{let J=v.trim().replace(/[.,]/,":"),oe=/^(\d{1,2})(?::?(\d{2}))?$/.exec(J);if(!oe)return;let M=Number(oe[1]),_=Number(oe[2]||0);M<24&&_<60&&E(M,_,!0)};return t(w,null,t("button",{ref:p,type:"button",onClick:()=>x(!b),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":b,className:`${Te} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||r),t(D,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(_u,{anchor:p,open:b,onClose:()=>x(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Te} text-center text-base font-semibold tabular-nums`,value:v,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:J=>f(J.currentTarget.value),onKeyDown:J=>{J.key==="Enter"&&(J.preventDefault(),q())},onBlur:q}),t("button",{type:"button",className:`${ur} whitespace-nowrap`,onClick:()=>{let[J,oe]=Nu().split(":").map(Number);E(J,oe,!0)}},u.now)),t("div",{className:"flex items-center gap-1 px-2"},t(Qi,{count:24,value:C,fallback:O||0,label:u.hour,onPick:J=>E(J,y??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(Qi,{key:m,count:60/m,step:m,value:y==null?null:Math.round(y/m)%(60/m),fallback:Math.round((A||0)/m)%(60/m),label:u.minute,onPick:J=>E(C??(O||0),J*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:ur,onClick:()=>{a(""),x(!1)}},u.clear):t("span",null),t("button",{type:"button",className:ur,onClick:()=>x(!1)},u.done))))},Ro=Mu;var el={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},pr=({message:e,size:a=16,className:o=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${o}`},t("div",{className:`inline-block ${el[a]||el[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),Fo=({icon:e="info",children:a,className:o=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${o}`},t(D,{icon:e,size:22,className:"text-gray-400"}),a),tl={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},$u={info:"info",success:"success",warning:"warning",error:"error"},Ut=({tone:e="info",icon:a,title:o,children:n,className:r="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${tl[e]||tl.info} ${r}`},t(D,{icon:a||$u[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},o&&t("div",{className:"font-semibold"},o),n),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(D,{icon:"close",size:16}))),Ht=({value:e,tone:a="bg-blue-500",className:o=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${o}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var al=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},mr=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},Au=e=>e>=90?"red":e>=70?"amber":"green",Eu={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},Tu=e=>Math.max(0,Math.min(100,Number(e)||0)),ol=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Lu=({label:e,items:a,peak:o})=>{let n=r=>r>0&&o>0?Math.max(2,Math.min(100,r/o*100)):0;return t("div",{className:`${Ge} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(r=>t("div",{key:r.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},r.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},r.text??(r.value==null?"\u2014":al(r.value)))),t("div",{className:"mt-0.5"},t(ol,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${r.tone||"bg-blue-500"}`,style:{width:`${n(r.value)}%`}}))))))},Ou=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},Pu=({title:e="Host",badge:a,rings:o=[],rates:n=[],bars:r=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[b,x]=k(()=>Ou(u)??c),v=l??b,f=A=>{if(x(A),u)try{localStorage.setItem(u,A?"1":"0")}catch{}d&&d(A)},C=W({});U(()=>{v||(C.current={})},[v]);let y=`panel ${m?"panel-glass":""}`;if(!v)return t("button",{type:"button",onClick:()=>f(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${p} h-11 w-11 rounded-2xl shadow-lg ${y} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(D,{icon:"trend",size:18}));n.forEach(A=>{let E=Math.max(0,...A.items.map(q=>Number(q.value)||0));C.current[A.label]=Math.max(C.current[A.label]||0,E)});let O=!s&&!i;return t("div",{className:`${p} w-72 rounded-2xl shadow-xl ${y}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},O&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>f(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(D,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),O&&t(w,null,o.length>0&&t("div",{className:`grid gap-2 py-1 ${o.length>=3?"grid-cols-3":o.length===2?"grid-cols-2":"grid-cols-1"}`},o.slice(0,3).map(A=>t(Xe,{key:A.label,...A}))),n.length>0&&t("div",{className:`mt-2 grid gap-2 ${n.length>1?"grid-cols-2":"grid-cols-1"}`},n.map(A=>t(Lu,{key:A.label,...A,peak:C.current[A.label]}))),r.length>0&&t("div",{className:"mt-3"},r.map(A=>{let E=Tu(A.pct);return t("div",{key:A.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:A.title||A.label},A.label),A.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},A.detail)),t(ol,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${Eu[Au(E)]}`,style:{width:`${E}%`}})))})))))},gr=Pu;function fr({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:o="surfaceGlass",defaultAccent:n=aa,defaultGlass:r=!1,menuKey:s,defaultMenu:i=Ma}={}){let[l,c]=k(()=>An(a)),[d,u]=k(()=>$n(e,n)),[m,p]=k(()=>{try{if(localStorage.getItem(o)===null)return r}catch{return r}return En(o)});U(()=>{_n(l),Ie(a,l)},[l,a]),U(()=>{Ca(d,n),Ie(e,d)},[d,e,n]),U(()=>{Sn(m),Ie(o,m)},[m,o]);let[b,x]=k(()=>s?Mn(s,i):"");return U(()=>{s&&(Cn(b),Ie(s,b))},[b,s]),{dark:l,setDark:c,accent:d,setAccent:u,glass:m,setGlass:p,...s?{menu:b,setMenu:x}:null}}function br({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:o="Your picture"}={}){let[n,r]=k(()=>Ks(e)),[s,i]=k(()=>Ys(a)),l=W(null),c=m=>{r(m),Ie(e,m)},d=async m=>{try{let p=await Vs(m);i(p),c("custom"),Pn(a,p)||ge("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(p){ge(p&&p.message||"The picture could not be used.","info")}},u=n==="custom"&&!s?La:n;return{id:u,current:bo(u,s,o),set:c,custom:s,customLabel:o,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),Pn(a,null),n==="custom"&&c(La)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var Du=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function hr({key:e="uiLayout",minWidth:a=1024}={}){let o=`(min-width: ${a}px)`,n=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(o).matches,[r,s]=k(()=>Du(e)),[i,l]=k(n);return U(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(o),u=()=>l(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[o]),{current:r,set:d=>{let u=d==="desktop"?"desktop":"classic";s(u),Ie(e,u)},available:i}}function xr(e,a,o=!0,n=void 0){let r=W(e);r.current=e;let s=W(null),i=W(0),l=W(!1),c=W(null),d=W(!1);U(()=>{let u=++i.current,m=()=>i.current===u,p=()=>typeof document>"u"||!document.hidden,b=()=>{s.current&&(clearTimeout(s.current),s.current=null)},x=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await r.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,o&&(b(),p()&&(s.current=setTimeout(x,a)))}};c.current=x,b(),x();let v=()=>{if(m()){if(document.hidden){b();return}o&&!l.current&&(b(),x())}};return typeof document<"u"&&document.addEventListener("visibilitychange",v),()=>{m()&&(i.current+=1),b(),typeof document<"u"&&document.removeEventListener("visibilitychange",v)}},[a,o,n])}var Iu=new URLSearchParams(location.search),wr=Number(Iu.get("seed"))||Math.floor(Math.random()*1e6),vr=wr>>>0,Ze=()=>{vr=vr+1831565813>>>0;let e=vr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},te=(e,a)=>Math.floor(Ze()*(a-e+1))+e,qt=e=>e[Math.floor(Ze()*e.length)],Gt=(e,a)=>[...e].sort(()=>Ze()-.5).slice(0,a),yr=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],nl=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],Ru=["Designer","Developer","Product lead","Writer","Researcher","Support"],Fu=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],zu=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],Bu=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],ju=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],kr=()=>qt(yr),pt=()=>qt(nl),Nr=()=>qt(Fu),_r=()=>`${te(1,9)}.${te(0,20)}.${te(0,99)}`,zo=(e=3,a=97)=>te(e,a)/100,Bo=(e,a=5)=>`${e}-${String(te(0,10**a-1)).padStart(a,"0")}`,rl=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,Sr=()=>Array.from({length:32},()=>te(0,15).toString(16)).join(""),jo=()=>`${te(1,28)} ${qt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,Cr=()=>({name:`Project ${kr()}`,owner:pt(),members:te(4,24),city:Nr(),id:Bo("PRJ",4),created:jo(),progress:zo(20,90),budget:zo(30,95),storage:zo(10,80),happiness:zo(60,98)}),Uo=e=>Gt(nl,e).map(a=>{let o=Ze(),n=o<.55?"success":o<.8?"warning":"default";return{name:a,role:qt(Ru),status:n,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[n]}}),Mr=e=>Gt(zu,e).map(a=>{let o=Ze(),n=o<.4?"success":o<.7?"info":o<.88?"warning":"error";return{title:a,owner:pt(),due:jo(),status:n,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[n],done:n==="success"}}),qa=e=>Gt(Bu,e).map(([a,o])=>{let n=Ze(),r=n<.7?"success":n<.9?"info":"warning";return{name:`${a}.${o}`,type:o.toUpperCase(),size:`${(Ze()*40+.2).toFixed(1)} MB`,owner:pt(),modified:jo(),status:r,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[r]}}),sl=e=>Gt(yr,e).map(a=>{let o=te(8,40),n=te(0,o),r=Ze(),s=n===o?"success":r<.6?"info":r<.85?"warning":"error";return{name:`Project ${a}`,owner:pt(),members:te(3,18),total:o,done:n,due:jo(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),Wt=(e,a,o,n)=>Math.max(o,Math.min(n,e+(Ze()-.5)*2*a)),Uu=1024**3,$r=e=>{if(!e){let a=["pool","backup","media"].slice(0,te(1,3)).map(o=>{let n=te(2,16)*512*Uu,r=te(15,92);return{name:o,pct:r,free:n*(1-r/100)}});return{cpu:te(6,45),memory:te(35,78),storage:Math.round(a.reduce((o,n)=>o+n.pct,0)/a.length),temp:te(38,64),rx:te(20,900)*1024,tx:te(5,300)*1024,read:te(0,60)*1024*1024,write:te(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(Wt(e.cpu,9,1,100)),memory:Math.round(Wt(e.memory,2,5,99)),temp:Math.round(Wt(e.temp,2,30,90)),rx:Wt(e.rx,e.rx*.6,0,1e9),tx:Wt(e.tx,e.tx*.6,0,1e9),read:Wt(e.read,e.read*.7+1024,0,1e9),write:Wt(e.write,e.write*.7+1024,0,1e9)}},il=e=>Gt([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,o])=>({name:a,hint:o,on:Ze()<.6})),Ar=e=>Array.from({length:e},()=>({who:pt(),text:`${qt(ju)} ${qt(yr)}`,ago:`${te(1,59)} min ago`}));var Wu=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],qu=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Gu=(e,a)=>{let[o,n,r]=e,s=300+a%5*120,i=(c,d,u)=>{let m=`M0 ${c}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${c-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${o}'/><stop offset='0.6' stop-color='${n}'/><stop offset='1' stop-color='${r}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${r}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${r}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},Vu=(e,a)=>{let n=Math.round(22050*a),r=new ArrayBuffer(44+n*2),s=new DataView(r),i=(l,c)=>[...c].forEach((d,u)=>s.setUint8(l+u,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+n*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*2,!0);for(let l=0;l<n;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),u=e.reduce((m,p)=>m+Math.sin(2*Math.PI*p*c),0)/e.length;s.setInt16(44+l*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([r],{type:"audio/wav"}))},Ku=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],Er=null,ll=()=>{let e=Gt(Wu.map((a,o)=>[a,o]),5).map(([a,o])=>({name:`${a}.svg`,kind:"image",url:Gu(qu[o],te(1,40))}));return Er||(Er=Ku.map(([a,o])=>({name:a,kind:"audio",url:Vu(o,6)}))),[...e,...Er]};var cl=new Set(["input","img","hr","br","meta","link"]),Yu=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Ju=new Set(["pre","textarea"]),h=(e,a,...o)=>({tag:e,attrs:a||{},kids:o.flat(1/0).filter(n=>n!=null&&n!==!1&&n!=="")}),Ve=e=>({raw:e}),dl=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),At=e=>dl(e).replace(/"/g,"&quot;"),Xu=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,o])=>o===!0?` ${a}`:` ${a}="${At(o)}"`).join(""),Tr=e=>`<${e.tag}${Xu(e.attrs)}>`,Ho=e=>typeof e=="string"?dl(e):e.raw!=null?e.raw:cl.has(e.tag)?Tr(e):`${Tr(e)}${e.kids.map(Ho).join("")}</${e.tag}>`,Zu=e=>typeof e=="string"||e.raw!=null||Yu.has(e.tag),Wo=(e,a="",o=120)=>{let n=Ho(e);return typeof e=="string"||e.raw!=null||cl.has(e.tag)||!e.kids.length||Ju.has(e.tag)||a.length+n.length<=o&&e.kids.every(Zu)?a+n:[a+Tr(e),...e.kids.map(r=>Wo(r,`${a}    `,o)),`${a}</${e.tag}>`].join(`
`)};var B=(e,a,o)=>({key:e,label:a,type:"text",...o}),Re=(e,a,o)=>({key:e,label:a,type:"textarea",...o}),pe=(e,a,o,n)=>({key:e,label:a,type:"select",options:o,...n}),mt=(e,a,o)=>({key:e,label:a,type:"toggle",...o}),ua=(e="icon",a="Icon",o)=>({key:e,label:a,type:"icon",...o}),Et=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),qo=e=>Et(e).map(a=>{let[o,n]=a.split("|").map(r=>r.trim());return{value:o,label:n||o}}),Qu=["text","bold","mono","number","badge"],ep=e=>Et(e).map(a=>{let[o,n,r]=a.split("|").map(s=>s.trim());return{header:o,key:n||o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Qu.includes(r)?r:"text"}}),ul={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},tp=e=>{let a=String(e).trim().toLowerCase();return Object.keys(ul).find(o=>ul[o].includes(a))||""},Lr=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",Vt=(e,a,o="/api/stats")=>[B("source","Read from",{group:"backend",placeholder:o,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),B("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:n=>n.source}),pe("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:n=>n.source})],Kt=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),ap=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],Vo=(e="/api/status")=>[pe("state","Status corner",ap,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),B("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),B("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),pe("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],Ga=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},Pr=["gray","blue","green","red","amber","violet"],op=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],np=e=>Pr.includes(e)?e:"gray",pl={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},vl=(e,a,o,n)=>h("span",{class:`oui-glyph-tile oui-glyph-${n?"lg":"md"} oui-hue-${np(o)}`,"aria-hidden":"true"},e.icon(a)),Or=(e,{label:a,sub:o,status:n,icon:r,hue:s,dot:i,dotTitle:l,end:c,opens:d,selected:u})=>h("button",{type:"button",class:["oui-col-row",u&&"is-selected",s&&Pr.includes(s)&&`oui-hue-${s}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":u?"page":null},i&&h("span",{class:`oui-dot oui-dot-${i}`,title:l||null}),r&&vl(e,r,s),h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},a||"Row"),o&&h("span",{class:"oui-col-sub"},o)),n&&h("span",{class:"oui-col-status"},n),c,h("span",{class:"oui-col-chev"},e.icon("chevronRight"))),ml=e=>e&&h("div",{class:"oui-col-head"},h("h2",{class:"oui-col-title"},e)),gl=e=>h("label",{class:"oui-col-search"},e.icon("search"),h("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),fl=(e,a,o)=>{let r=2*Math.PI*11,s=Math.max(0,Math.min(100,Number(e)||0)),i=`${o} ${Math.round(s)}%`;return h("span",{class:"oui-mini-ring",title:i,"aria-label":i,role:"img"},Ve(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${(r*(1-s/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},Go=e=>e!==""&&e!=null&&Number.isFinite(Number(e)),rp=(e,a)=>(Go(e)||Go(a))&&h("span",{class:"oui-rings"},Go(e)&&fl(e,Number(e)>85?"#ef4444":"#3b82f6","CPU"),Go(a)&&fl(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),bl=()=>{let[,...e]=Vo();return[pe("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...e]},hl=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],xl=["button","badge","segmented"],Ko=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},sp=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,ye={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:xl,empty:"Buttons"}},fields:[B("title","Title"),B("subtitle","Line under it"),ua()],render:(e,a)=>h("header",a.attrs({class:"oui-header"}),h("div",{class:"oui-header-title"},e.icon&&h("span",{class:"oui-icon-tile"},a.icon(e.icon)),h("div",null,h("h1",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:xl,empty:"Buttons"}},fields:[B("title","Title"),B("subtitle","Line under it"),mt("glass","Always glass",{hint:"See-through even when the app is solid."}),...Vo()],render:(e,a)=>{let o=a.slot("actions","div",{class:"oui-row"}),n=(e.title||e.subtitle||o)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle)),o);return h("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...Ga(e)}),n,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[pe("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[pe("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>h("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>h("div",a.attrs({class:"oui-tabs-box"}),h("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((o,n)=>h("button",{type:"button",role:"tab","aria-selected":String(n===0),"aria-controls":`tab-${o.id}`,tabindex:n?"-1":null,"data-tab-for":a.edit?o.id:null},o.props.icon&&a.icon(o.props.icon),h("span",null,o.props.label||"Tab"),o.props.count!==""&&o.props.count!=null&&h("span",{class:"oui-tab-count"},o.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[B("label","Name"),ua(),B("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[mt("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),B("sideTitle","Name of the sections",{show:e=>e.side,hint:"On the back button of the list, on a phone."}),B("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),pe("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),pe("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),pe("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:e=>e.side})],render:(e,a)=>{let o=(n,r)=>h("div",{class:"oui-cols-back"},h("button",{type:"button",class:"oui-back-btn","data-cols-back":r},a.icon("chevronLeft"),h("span",null,n||"Back")));return h("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":e.narrowBelow||"768","data-rail-below":e.side?e.railBelow||"0":null,style:e.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(e.height)||520}px`}),e.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":e.sideTitle||null}),h("div",{class:"oui-cols-list"},e.side&&o(e.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),h("div",{class:"oui-cols-main"},o(e.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[B("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(e,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":e.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[B("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),B("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),Re("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${Pr.join(", ")}; the status a few words on the right; opens the name of a column view.`}),B("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),mt("filter","A filter field above")],render:(e,a)=>{let o=Number(e.selected)||0;return h("div",a.attrs({class:"oui-col-block"}),ml(e.title),e.filter&&gl(a),e.caption&&h("div",{class:"oui-col-caption"},e.caption),h("div",{class:"oui-col-group",role:"navigation","aria-label":e.title||e.caption||null},Et(e.items).map((n,r)=>{let[s,i,l,c,d]=n.split("|").map(u=>u.trim());return Or(a,{label:s,icon:i,hue:l,status:c,opens:d,selected:r+1===o})})),e.filter&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[B("title","Title above",{placeholder:"None"}),B("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),ua("allIcon","Its icon",{show:e=>e.all}),B("allOpens","It opens",{placeholder:"overview",show:e=>e.all,hint:"The name of a column view."}),Re("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),B("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),pe("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(e,a)=>{let o=Et(e.items).map(s=>s.split("|").map(i=>i.trim())),n=e.selected===""||e.selected==null?-1:Number(e.selected)||0,r=e.filter==="on"||e.filter!=="off"&&o.length>=4;return h("div",a.attrs({class:"oui-col-block"}),ml(e.title),r&&gl(a),h("div",{role:"navigation","aria-label":e.title||null},e.all&&h("div",{class:"oui-col-group"},Or(a,{label:e.all,icon:e.allIcon,hue:"blue",status:String(o.length),opens:e.allOpens,selected:n===0})),o.length>0&&h("div",{class:"oui-col-group"},o.map(([s,i,l,c,d,u],m)=>{let p=pl[i]?i:"stop";return Or(a,{label:s,sub:l,dot:p,dotTitle:pl[p],opens:u,selected:n===m+1,end:p==="run"&&rp(c,d)})}))),r&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[ua(),pe("hue","Hue",op,{hint:"Muted: the glyph alone is coloured. Related things share one."}),pe("size","Size",[["md","As in a list"],["lg","Large"]]),B("label","Words beside it",{placeholder:"None"}),B("sub","Line under them",{placeholder:"None",show:e=>e.label})],render:(e,a)=>{let o=vl(a,e.icon,e.hue,e.size==="lg");return e.label?h("div",a.attrs({class:"oui-col-tile"}),o,h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},e.label),e.sub&&h("span",{class:"oui-col-sub"},e.sub))):h("span",a.attrs({class:"oui-col-tile"}),o)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[Re("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),B("title","Title"),B("subtitle","Line under it"),...bl(),Re("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(e,a)=>{let o=Et(e.tabs),n=Et(e.actions).map(r=>r.split("|").map(s=>s.trim()));return h("div",a.attrs({class:"oui-col-flow"}),o.length>0&&h("div",{class:"oui-detail-top"},h("div",{class:"oui-detail-tabs"},h("div",{class:"oui-segmented",role:"tablist"},o.map((r,s)=>h("button",{type:"button",role:"tab","aria-selected":String(s===0)},r))))),h("section",{class:"oui-card",...Ga(e)},(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),n.length>0&&h("div",{class:"oui-action-row"},n.map(([r,s,i,l])=>h("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(i)&&`oui-btn-${i}`].filter(Boolean).join(" "),"data-toast":l||null},s&&a.icon(s),r))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[B("title","Title"),B("subtitle","Line under it"),...bl()],render:(e,a)=>h("section",a.attrs({class:"oui-card",...Ga(e)}),(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[B("text","Text"),pe("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...Vt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>h(e.level||"h2",a.attrs(Kt(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Re("text","Text",{hint:"A new line starts a new line."}),pe("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),pe("size","Size",[["","Normal"],["small","Small"]]),...Vt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>h("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Kt(e)}),String(e.text||"").split(`
`).flatMap((o,n)=>n?[h("br"),o]:[o]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Re("text","Text"),pe("tone","Colour",hl)],render:(e,a)=>h("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[B("text","Text"),pe("tone","Colour",[["none","Grey"],...hl]),mt("dot","A dot before the word")],render:(e,a)=>h("span",a.attrs({class:Lr(e.tone)}),e.dot&&h("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[Re("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),mt("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let o=Et(e.items).map(n=>{let[r,s]=n.split("|").map(i=>i.trim());return h("span",{class:Lr(["success","warning","error","info"].includes(s)?s:"")},r)});return e.joined?h("span",a.attrs({class:"oui-chips"}),o):h("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),o)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[B("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),B("alt","What it shows",{hint:"Read out to people who cannot see it."}),pe("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>h("img",a.attrs({src:e.src||sp,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Re("text","Code")],render:(e,a)=>h("pre",a.attrs({}),h("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Re("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>h("div",a.attrs({}),Ve(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[B("label","Label"),B("value","Value"),...Vt("Which field holds the figure, a.b for one inside another.","orders.today"),...Vo()],render:(e,a)=>h("div",a.attrs({class:"oui-stat",...Kt(e),...Ga(e)}),h("div",{class:"oui-stat-label"},e.label),h("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[B("label","Label"),B("value","Value"),...Vt("Which field holds the value, a.b for one inside another.","id"),...Vo()],render:(e,a)=>h("div",a.attrs({class:"oui-tile",...Kt(e),...Ga(e)}),h("div",{class:"oui-tile-label"},e.label),h("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[B("label","Label"),B("value","Percent",{placeholder:"0\u2013100"}),...Vt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let o=Math.max(0,Math.min(100,Number(e.value)||0));return h("div",a.attrs({"data-progress":!0,...Kt(e)}),h("div",{class:"oui-row",style:"justify-content: space-between"},h("span",{class:"oui-small"},e.label),h("span",{class:"oui-small oui-muted","data-percent":!0},`${o}%`)),h("div",{class:"oui-progress"},h("span",{style:`width: ${o}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[B("label","Label"),B("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),B("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),pe("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...Vt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let o=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),n=o?Math.round(Number(e.value)):null,r=e.tone==="accent"?"oui-ring-accent":n>=90?"oui-ring-error":n>=70?"oui-ring-warn":"";return h("div",a.attrs({class:["oui-ring",r].filter(Boolean).join(" "),style:o?`--p: ${Math.max(0,n)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...Kt(e)}),h("span",{class:"oui-ring-dial"},o?`${n}%`:"\u2014"),e.label&&h("span",{class:"oui-ring-label"},e.label),e.sub&&h("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Re("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Re("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),B("empty","When the list is empty"),...Vt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let o=ep(e.columns),n=(r,s)=>r.kind==="badge"?h("td",null,s&&h("span",{class:Lr(tp(s))},s)):r.kind==="bold"?h("td",null,h("b",null,s)):h("td",{class:r.kind==="mono"?"oui-mono":r.kind==="number"?"oui-num":null},s);return h("div",a.attrs({class:"oui-table-wrap"}),h("table",{class:"oui-table",...Kt(e),"data-empty":e.empty||null},h("thead",null,h("tr",null,o.map(r=>h("th",{"data-key":r.key,"data-kind":r.kind!=="text"?r.kind:null,class:r.kind==="number"?"oui-num":null},r.header)))),h("tbody",null,Et(e.rows).map(r=>{let s=r.split("|").map(i=>i.trim());return h("tr",null,o.map((i,l)=>n(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[B("submit","Button"),ua("icon","Button icon"),B("message","Says when sent",{hint:"In a toast at the foot of the screen."}),B("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),pe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),B("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>h("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),h("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},h("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[B("label","Label"),B("name","Name",{hint:"What the server gets it as."}),pe("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),B("placeholder","Grey example inside"),B("value","Starts with"),B("hint","Hint under it"),mt("required","Must be filled in")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("input",{id:o,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&h("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[B("label","Label"),B("name","Name",{hint:"What the server gets it as."}),B("placeholder","Grey example inside"),Re("value","Starts with"),pe("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),B("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("textarea",{id:o,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&h("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[B("label","Label"),B("name","Name",{hint:"What the server gets it as."}),Re("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),B("value","Picked at first",{hint:"The value of a choice."}),B("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,name:e.name||null},qo(e.options).map(n=>h("option",{value:n.value!==n.label?n.value:null,selected:n.value===e.value},n.label))),e.hint&&h("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[B("label","Words beside it"),B("name","Name",{hint:"The server gets true or false."}),mt("checked","Ticked at first")],render:(e,a)=>h("label",a.attrs({class:"oui-check"}),h("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[B("label","Setting"),B("hint","Hint under it"),B("name","Name",{hint:"The server gets true or false."}),mt("checked","On at first")],render:(e,a)=>h("label",a.attrs({class:"oui-setting"}),h("span",null,e.label,e.hint&&h("span",{class:"oui-hint"},e.hint)),h("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[B("label","Label"),B("name","Name",{hint:"The server gets the number."}),B("min","Lowest"),B("max","Highest"),B("step","In steps of"),B("value","Starts at"),B("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),B("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,r=n(e.min,0),s=n(e.max,100),i=Math.min(Math.max(n(e.value,r),Math.min(r,s)),Math.max(r,s)),l=s>r?Math.round((i-r)/(s-r)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("div",{class:"oui-slider-row"},h("input",{id:o,type:"range",class:"oui-slider",name:e.name||null,min:String(r),max:String(s),step:e.step||null,value:String(i),"data-unit":c||null,style:`--p: ${l}`}),h("output",{class:"oui-slider-value",for:o},`${i}${c}`)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[B("label","Label"),B("name","Name",{hint:"The server gets the picked point\u2019s value."}),Re("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),B("value","Picked at first",{hint:"The value of a point."}),pe("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),B("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=qo(e.options),r=n.length,s=Math.max(0,n.findIndex(d=>d.value===e.value)),i=(e.names||(r<=5?"all":"value"))==="all",l=d=>r>1?`calc(12px + (100% - 24px) * ${Math.round(d/(r-1)*1e4)/1e4})`:"12px",c=n[s]?n[s].label:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,class:"oui-steps",name:e.name||null,"data-names":e.names||null},n.map((d,u)=>h("option",{value:d.value!==d.label?d.value:null,selected:u===s},d.label))),h("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${r>1?Math.round(s/(r-1)*1e4)/1e4:0}`},h("div",{class:"oui-steps-main"},h("div",{class:"oui-steps-track"},h("span",{class:"oui-steps-fill"}),n.map((d,u)=>h("span",{class:u<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(u)}`})),h("span",{class:"oui-steps-knob"})),h("div",{class:"oui-steps-names"},i&&n.map((d,u)=>h("span",{class:[u===0?"oui-first":u===r-1?"oui-last":"",u===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===r-1?"100%":l(u)}`},d.label))),h("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,r-1)),step:"1",value:String(s),"aria-label":e.label||null,"aria-valuetext":c||null})),h("span",{class:"oui-steps-value"},i?"":c)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[B("label","Label"),B("name","Name",{hint:"What the server gets it as."}),Re("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),B("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>h("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&h("span",{class:"oui-label"},e.label),h("div",{class:"oui-choices"},qo(e.options).map(o=>h("label",{class:"oui-check"},h("input",{type:"radio",name:e.name||null,value:o.value,checked:o.value===e.value}),o.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Re("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),B("value","Picked at first"),B("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let o=qo(e.options),n=o.some(r=>r.value===e.value)?e.value:o[0]&&o[0].value;return h("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),o.map(r=>h("button",{type:"button",role:"tab",value:r.value!==r.label?r.value:null,"aria-selected":String(r.value===n)},r.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[B("label","Words"),ua(),pe("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),mt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),pe("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),B("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},B("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),mt("newTab","In a new tab",{show:e=>e.action==="link"}),B("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),pe("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),B("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let o=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),n=e.iconOnly&&e.icon,r={class:o,title:n?e.label:null,"aria-label":n?e.label:null},s=[e.icon&&a.icon(e.icon),!n&&e.label];if(e.action==="link")return h("a",a.attrs({...r,href:Ko(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return h("button",a.attrs({type:"button",...r,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},Dr=["Layout","Columns","Content","Data","Forms","Actions"],We=()=>`b${Math.random().toString(36).slice(2,9)}`,L=(e,a)=>{let o=ye[e],n={id:We(),type:e,props:{...o.props,...a}};return o.slots&&(n.slots=Object.fromEntries(Object.keys(o.slots).map(r=>[r,[]]))),n},ot=(e,a,o)=>{let n=ye[o];if(n&&n.onlyIn&&n.onlyIn!==e)return!1;if(!e)return!0;if(n&&n.pageOnly)return!1;let r=ye[e].slots[a];return!r.accepts||r.accepts.includes(o)};var Jt=2,nt=(e,a,o)=>(e.slots[a]=o,e),Qe=(e,a)=>nt(L("card",e),"body",a),Yt=(e,a)=>nt(L("columns",a),"body",e),Yo=(e,a=[])=>nt(L("header",e),"actions",a),pa={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[Yo({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[Yo({title:e,subtitle:"How things stand today",icon:"main"},[L("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),L("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),Yt([L("stat",{label:"Orders today",value:"128",field:"orders"}),L("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),L("stat",{label:"New customers",value:"23",field:"customers"}),L("stat",{label:"Open questions",value:"4",field:"questions"})]),nt(Qe({title:"Latest orders",subtitle:"The last few that came in"},[L("table",{field:""})]),"actions",[L("segmented",{options:`All
Paid
Pending`,value:"All"})]),Yt([Qe({title:"This month"},[L("progress",{label:"Monthly goal",value:"64"}),L("progress",{label:"Storage used",value:"38"})]),Qe({title:"Messages"},[L("notice",{tone:"success",text:"All payments went through last night."}),L("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[Yo({title:e,subtitle:"How the shop runs",icon:"settings"}),Yt([Qe({title:"Shop",subtitle:"Sent to the server when saved"},[nt(L("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[L("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),L("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),L("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),L("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),L("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),Qe({title:"Payment",subtitle:"What customers can pay with"},[nt(L("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[L("checkbox",{label:"Card",name:"card",checked:!0}),L("checkbox",{label:"PayPal",name:"paypal",checked:!0}),L("checkbox",{label:"Invoice",name:"invoice",checked:!1}),L("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[Yo({title:e,subtitle:"Everyone who ordered",icon:"user"},[L("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),L("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),Qe({title:"",subtitle:""},[L("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let e=L("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(n,r)=>nt(L("colpane",{name:n}),"body",r),o=n=>L("colgroup",n);return e.slots.side=[o({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),o({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],e.slots.list=[a("general",[o({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[o({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[o({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[o({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[o({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],e.slots.main=[a("about",[Qe({title:"About",subtitle:"This system"},[Yt([L("tile",{label:"Name",value:"office-01"}),L("tile",{label:"Version",value:"1.1.4"}),L("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[Qe({title:"Date and time"},[nt(L("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[L("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),L("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[Qe({title:"Language"},[L("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[L("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),L("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[Qe({title:"Firewall"},[L("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[Qe({title:"Disks"},[L("progress",{label:"Used",value:"61"})])]),a("backup",[nt(L("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[L("text",{text:"Copying 1,204 files."})])])],[e]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let e=L("colshell",{side:!1,listTitle:"Machines"}),a=(r,s)=>nt(L("colpane",{name:r}),"body",s),o=(r,s)=>nt(L("detail",r),"body",s),n=(r,s,i)=>Yt([L("tile",{label:"CPU",value:r}),L("tile",{label:"Memory",value:s}),L("tile",{label:"Disk",value:i})],{min:"sm"});return e.slots.list=[L("machines",{selected:"0"}),L("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],e.slots.main=[a("overview",[Yt([L("stat",{label:"Running",value:"2"}),L("stat",{label:"Paused",value:"1"}),L("stat",{label:"Stopped",value:"1"})],{min:"sm"}),Qe({title:"Load",subtitle:"All machines together"},[Yt([L("ring",{label:"CPU",value:"55"}),L("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[o({},[n("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[o({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[n("87%","20 of 32 GB","410 GB")])]),a("win11",[o({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[L("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[o({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[L("text",{text:"Stopped.",tone:"muted"})])])],[e]}}},Va=(e,a)=>{let o=pa[e]||pa.blank,n=a||o.page.title;return{id:We(),title:n,icon:o.page.icon,section:"",blocks:o.blocks(n)}},kt=e=>({id:We(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),Jo=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[kt({label:"My profile",icon:"user",page:e}),kt({label:"Change password",icon:"key",page:e}),kt({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),Ir=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||Jo((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),Rr=()=>{let e=[Va("dashboard","Dashboard"),Va("list","Customers"),{...Va("settings","Settings"),section:"Admin"}];return{v:Jt,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:Jo(e[2].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:e}};var Xo=Object.keys(Be),Fr={},ip=e=>{if(!(e in Fr)){let a=document.createElement("div");Pt(t("svg",null,Be[e]),a),Fr[e]=a.firstChild?a.firstChild.innerHTML:""}return Fr[e]},et=e=>Be[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ip(e)}</svg>`:"";var zr=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var wl=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var yl=`// The app's own script, written by the One UI page builder: it shows one page\r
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
`;var kl=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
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
.oui-col-row:hover { background: rgb(0 0 0 / .045); }
.dark .oui-col-row:hover { background: rgb(255 255 255 / .06); }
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
.oui-state-edge { position: relative; }
.oui-state-edge::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  border-top: 3px solid var(--oui-state, #9ca3af); border-left: 3px solid var(--oui-state, #9ca3af);
  -webkit-mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); -webkit-mask-composite: source-in;
  mask: radial-gradient(circle at 0 0, #000 2rem, transparent 6.5rem), linear-gradient(#000 25%, transparent 70%); mask-composite: intersect;
}
.oui-state-run, .oui-state-ok { --oui-state: #22c55e; }
.oui-state-pause, .oui-state-warn { --oui-state: #f59e0b; }
.oui-state-error { --oui-state: #ef4444; }
.oui-state-start, .oui-state-busy { --oui-state: #3b82f6; }
.oui-state-start::after, .oui-state-busy::after { animation: oui-state-breathe 1.8s ease-in-out infinite; }
.oui-state-stop { --oui-state: #9ca3af; }
.dark .oui-state-stop { --oui-state: #52525b; }
@keyframes oui-state-breathe { 50% { opacity: .4; } }
@media (prefers-reduced-motion: reduce) {
  .oui-state-start::after, .oui-state-busy::after { animation: none; }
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
`;var Nl=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var jr=e=>{let a=new Set,o={};for(let n of e.pages){let r=String(n.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=r;for(let i=2;a.has(s);i+=1)s=`${r}-${i}`;a.add(s),o[n.id]=s}return o},_l=()=>["One UI by ",h("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),h("br"),"Designed by ",h("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Br=(e,a,o=0)=>{let n=ye[e.type];if(!n)return null;let r=c=>e.slots&&e.slots[c]||[],s=c=>a.edit?{"data-slot":`${e.id}:${c}`,"data-empty":n.slots[c].empty,class:n.slots[c].optional?"oui-optional":null}:{},i=(c,d)=>[c,d].filter(Boolean).join(" ")||null,l={attrs:c=>a.edit?{...c,"data-bid":e.id,"data-type":e.type}:c,slot:(c,d,u)=>{let m=r(c);if(!m.length&&n.slots[c].optional&&!a.edit)return null;let p=s(c);return h(d,{...u,...p,class:i(u&&u.class,p.class)},m.map((b,x)=>Br(b,a,x)))},container:(c,d,u)=>{let m=s(c);return h(d,l.attrs({...u,...m,class:i(u&&u.class,m.class)}),r(c).map((p,b)=>Br(p,a,b)))},icon:c=>c?Ve(et(c)):null,fieldId:c=>{let d=`f-${String(c||"field").replace(/[^\w-]+/g,"-")}`,u=d;for(let m=2;a.ids.has(u);m+=1)u=`${d}-${m}`;return a.ids.add(u),u},pageSlug:c=>a.slugs[c]||null,id:e.id,index:o,blocks:r,edit:!!a.edit};return n.render({...n.props,...e.props},l)},$l=(e,a,o)=>h("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:o,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((n,r)=>Br(n,a,r))),mp=(e,a,o)=>{let n=l=>h("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===o?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&Ve(et(l.icon)),h("span",null,l.title)),r=e.pages.filter(l=>!l.section),s=[...new Set(e.pages.filter(l=>l.section).map(l=>l.section))],i=wp[Dl(e)];return h("nav",{class:`oui-nav${i}`,"aria-label":a.t("Pages")},r.map(n),s.map(l=>[h("div",{class:"oui-nav-section"},l),e.pages.filter(c=>c.section===l).map(n)]))},Al=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Sl={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},El=e=>a=>Sl[e]&&Sl[e][a]||a,Zo=(e,a,o,n)=>h("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},Ve(et(o)),n),Tl=(e,a)=>h("div",{class:"oui-look"},h("span",{class:"oui-label"},a("Mode")),h("div",{class:"oui-modes"},Zo("data-set-dark","false","sun",a("Light")),Zo("data-set-dark","true","moon",a("Dark"))),h("span",{class:"oui-label"},a("Surface")),h("div",{class:"oui-modes"},Zo("data-set-glass","false","stop",a("Solid")),Zo("data-set-glass","true","layers",a("Glass"))),e.colours?[h("span",{class:"oui-label"},a("Colour")),h("div",{class:"oui-row","data-look-colours":!0})]:null),gp=(e,a)=>h("details",{class:"oui-menu","data-look":!0},h("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},Ve(et("sun"))),h("div",{class:"oui-menu-panel"},Tl(e,a.t))),fp=e=>Number(e)>99?"99+":String(Number(e)||""),Ll=(e,a)=>h("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},fp(e)),bp=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Cl=(e,a,o)=>{let n=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=e.count||o&&e.countField,s=[e.icon&&Ve(et(e.icon)),h("span",null,e.label||"Entry"),r&&Ll(e.count,{"data-count-field":o&&e.countField||null})];if(e.action==="link")return h("a",{class:n,role:"menuitem",href:Ko(e.href)},s);let i={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?Ko(e.then):null}:{}}[e.action]||{};return h("button",{type:"button",class:n,role:"menuitem",...i,"data-confirm":e.confirm||null},s)},hp=(e,a)=>{let o=e.user,n=o.items||[],r=n.filter(u=>!u.danger),s=n.filter(u=>u.danger),i=bp(o.name),l=()=>h("hr",{class:"oui-menu-rule"}),c=a.t,d=o.badge||o.source?Ll(o.badge,{"data-badge":!0}):null;return h("details",{class:"oui-menu oui-user","data-user":!0,"data-source":o.source||null,"data-bid":a.edit?"@user":null},h("summary",{"aria-label":c("Account"),title:c("Account")},h("span",{class:"oui-avatar"},h("span",{"data-initials":!0},i),d),h("span",{class:"oui-user-name","data-field":"name"},o.name||"Account"),Ve(et("chevronDown"))),h("div",{class:"oui-menu-panel",role:"menu"},h("div",{class:"oui-user-card"},h("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),h("div",null,h("b",{"data-field":"name"},o.name||"Account"),h("small",null,h("span",{class:"oui-tag","data-field":"tag",hidden:!o.tag},o.tag||""),h("span",{"data-field":"subtitle",hidden:!o.subtitle},o.subtitle||"")))),h("div",{"data-user-main":!0},o.look?h("button",{type:"button",class:"oui-menu-item","data-user-look":!0},Ve(et("sun")),h("span",null,c("Appearance")),Ve(et("chevronRight"))):null,o.look&&r.length?l():null,r.map(u=>Cl(u,a,!!o.source)),s.length&&(o.look||r.length)?l():null,s.map(u=>Cl(u,a,!!o.source))),o.look?h("div",{"data-user-lookview":!0,hidden:!0},h("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},Ve(et("chevronLeft")),h("span",null,c("Appearance"))),Tl(e,c)):null))},xp=(e,a)=>h("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},h("div",{class:"oui-brand"},h("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),h("div",null,h("h2",null,e.name||"My app"),e.subtitle&&h("p",null,e.subtitle))),e.top==="user"?hp(e,a):e.top==="look"?gp(e,a):null),Ol=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,Pl=(e,a,o)=>{let n=Ol(e),r=a.edit?e.pages.filter(i=>i.id===o):e.pages,s=o||e.pages[0]&&e.pages[0].id;return[xp(e,a),n&&h("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},mp(e,a,s),h("p",{class:"oui-credits"},_l())),h("main",{class:"oui-main"},r.map((i,l)=>$l(i,a,!a.edit&&l>0)),h("p",{class:"oui-credits oui-main-credits"},_l()))]},vp=["tile","raised","bar","corner"],Dl=e=>vp.includes(e.mark)?e.mark:"bar",wp={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},Ur=e=>`${Ol(e)?"oui-app":"oui-app oui-app-single"} oui-mark-${Dl(e)}`,Hr=(e,a)=>({edit:a,slugs:jr(e),ids:new Set,t:El(e.lang)}),Il=(e,a)=>Pl(Ir(e),Hr(e,!0),a).filter(Boolean).map(Ho).join(""),Rl=(e,a)=>{let o=Hr(e,!1),n=e.pages.find(r=>r.id===a)||e.pages[0];return`${Wo($l(n,o,!1))}
`},Fl=`${kl.replace(/^@import [^\n]*\n/m,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${Nl.trim()}`,yp=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),zl=e=>e.some(a=>yp.has(a.type)||Object.values(a.slots||{}).some(zl)),kp=e=>e.pages.some(a=>zl(a.blocks||[])),Ml=e=>e.replace(/<\/(script)/gi,"<\\/$1"),Np=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,Qo=(e,{inline:a=!0}={})=>{let o=Ir(e),n=Hr(o,!1),r=Pl(o,n,null).filter(Boolean).map(m=>Wo(m,"")).join(`

`),s=o.accent||"blue",i=o.colours?"data-default-accent":"data-accent",l=El(o.lang),c=yl.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(o.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(o).replace(/</g,"\\u003c"),u=At((o.logo||o.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${At(o.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${At(o.name||"My app")}</title>`,`    <link rel="icon" href="${At(Np(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${zr}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${At(s)}">
${Ml(wl)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${At(s)}"><\/script>`,kp(o)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${Fl}
    </style>`:null,"</head>",`<body class="${Ur(o)}">`,"",r,"",`<script>
${Ml(c)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var Bl=`${zr}
${Fl}`;var _p={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},Xt=e=>e&&typeof e=="object"&&!Array.isArray(e),gt=(e,a="")=>e==null?a:String(e),Wr=(e,a,o)=>{if(!Xt(e))return null;let n=gt(e.type),r=Xt(e.props)?{...e.props}:{};ye[n]||(o.push(`An element of an unknown kind (\u201C${n||"none"}\u201D) is kept as a box of your own HTML.`),r={html:`<!-- \u201C${n||"unknown"}\u201D from the imported project: ${JSON.stringify(r).replace(/--/g,"- -").slice(0,400)} -->`},n="html");let s=ye[n],i=typeof e.id=="string"&&e.id?e.id:We();for(;a.has(i);)i=We();a.add(i);let l={id:i,type:n,props:{...s.props,...r}};if(s.slots){l.slots={};let c=Object.keys(s.slots),d=Xt(e.slots)?e.slots:{};for(let u of c)l.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>Wr(m,a,o)).filter(Boolean);for(let u of Object.keys(d))!c.includes(u)&&Array.isArray(d[u])&&l.slots[c[0]].push(...d[u].map(m=>Wr(m,a,o)).filter(Boolean))}return l},qr=(e,a,o,n)=>{let r=[];for(let s of e){if(s.slots)for(let i of Object.keys(s.slots))s.slots[i]=qr(s.slots[i],s.type,i,n);if(ot(a,o,s.type))r.push(s);else if(s.type==="tab")r.push(...qr(s.slots.body,a,o,n));else if(a==="tabs"){let i=L("tab",{label:ye[s.type].label});i.slots.body=[s],r.push(i)}else n.push(s)}return r},Sp=(e,a)=>e.flatMap(o=>{let n=[],r=qr([o],null,"root",n);return n.length&&a.push(`${n.length===1?"A page header was":`${n.length} page headers were`} inside a card or columns and now ${n.length===1?"is":"are"} on the page, after it.`),[...r,...n]}),Cp=(e,a)=>{let o=new Set,n=new Set,r=(Array.isArray(e.pages)?e.pages:[]).filter(Xt).map((i,l)=>{let c=typeof i.id=="string"&&i.id?i.id:`p${We().slice(1)}`;for(;n.has(c);)c=`p${We().slice(1)}`;n.add(c);let d=Sp((Array.isArray(i.blocks)?i.blocks:[]).map(u=>Wr(u,o,a)).filter(Boolean),a);return{...i,id:c,title:gt(i.title,`Page ${l+1}`),icon:gt(i.icon,"file"),section:gt(i.section),blocks:d}}),s=Xt(e.user)?e.user:Jo((r.find(i=>/setting/i.test(i.title))||{}).id||"");return{...e,name:gt(e.name,"My app"),subtitle:gt(e.subtitle),logo:gt(e.logo).slice(0,2),accent:gt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:gt(e.api),pages:r,user:{...s,badge:gt(s.badge),items:(Array.isArray(s.items)?s.items:[]).filter(Xt).map(i=>kt({...i,id:typeof i.id=="string"&&i.id?i.id:We()}))}}},en=e=>{if(!Xt(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],o=Number.isInteger(e.v)&&e.v>0?e.v:1,n=JSON.parse(JSON.stringify(e));o>Jt&&a.push(`It was made with a newer page builder (version ${o}; this one is ${Jt}). What this one does not know is kept as HTML of your own or left out.`);for(let r=o;r<Jt;r+=1)n=_p[r](n);return n=Cp({...n,v:Jt},a),o<Jt&&a.unshift(`Brought up to date from page builder version ${o}.`),{project:n,notes:a,from:o}};var Mp=20*1024*1024,ft=class extends Error{},ae=e=>e?e.textContent.replace(/\s+/g," ").trim():"",Ue=e=>e?Array.from(e.children):[],se=(e,a)=>e&&e.classList&&e.classList.contains(a),G=(e,a)=>e&&e.getAttribute(a)||"",tn=null,ma=e=>{if(!e)return"";if(!tn){tn=new Map;let a=document.createElement("div");for(let o of Xo)a.innerHTML=et(o),a.firstChild&&tn.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),o)}return tn.get(e.innerHTML.replace(/\s+/g," ").trim())||""},ga=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Gr=(e,a)=>["success","warning","error","info"].find(o=>se(e,`${a}-${o}`))||"",Zt=e=>({source:G(e,"data-source"),field:G(e,"data-field"),refresh:G(e,"data-refresh")}),Vr=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:G(e,"data-state-source"),stateField:G(e,"data-state-field"),stateRefresh:G(e,"data-state-refresh")};let a=G(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},jl=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:G(e,"href"),newTab:G(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(G(e,"data-goto"))}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:G(e,"data-action"),method:G(e,"data-method")||"POST",message:G(e,"data-success"),then:G(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:G(e,"data-toast")}:{action:"none"},an=e=>e.map(([a,o])=>a&&a!==o?`${a} | ${o}`:o).join(`
`),$p=(e,a)=>{let o=e.tagName.toLowerCase(),n=i=>i.flatMap(l=>Yr(l,a)),r=(i,l,c)=>(i.slots[l]=c,i);if(o==="header"&&se(e,"oui-header")){let i=e.querySelector(".oui-header-title");return r(L("header",{title:ae(i&&i.querySelector("h1")),subtitle:ae(i&&i.querySelector("p")),icon:ma(ga(e.querySelector(".oui-icon-tile")))}),"actions",n(Ue(e.querySelector(".oui-header-actions"))))}if(se(e,"oui-card")){let i=e.querySelector(":scope > .oui-card-header"),l=e.querySelector(":scope > .oui-card-body"),c=L("card",{title:ae(i&&i.querySelector("h3")),subtitle:ae(i&&i.querySelector(":scope > div > p")),glass:se(e,"oui-glass"),...Vr(e)});return c.slots.actions=n(Ue(i&&i.querySelector(":scope > .oui-row"))),c.slots.body=n(l?Ue(l):Ue(e).filter(d=>d!==i)),c}if(se(e,"oui-tabs-box")){let l=Ue(e.querySelector(":scope > .oui-tabs")).map(c=>{let d=e.ownerDocument.getElementById(G(c,"aria-controls"));return r(L("tab",{label:ae(c.querySelector("span:not(.oui-tab-count)"))||ae(c),icon:ma(ga(c)),count:ae(c.querySelector(".oui-tab-count"))}),"body",n(Ue(d)))});return r(L("tabs"),"body",l)}if(se(e,"oui-grid")){let i=G(e,"style");return r(L("columns",{min:/10rem/.test(i)?"sm":/20rem/.test(i)?"lg":"md"}),"body",n(Ue(e)))}if(se(e,"oui-chips"))return L("chips",{joined:!0,items:Ue(e).map(i=>`${ae(i)} | ${Gr(i,"oui-badge")||"none"}`).join(`
`)});if(se(e,"oui-row")){let i=G(e,"style");return r(L("row",{justify:/space-between/.test(i)?"between":/flex-end/.test(i)?"end":"start"}),"body",n(Ue(e)))}if(o==="hr")return L("divider");if(/^h[1-6]$/.test(o))return L("heading",{level:o>"h3"?"h3":o,text:ae(e),...Zt(e)});if(o==="p"&&!se(e,"oui-hint")){let i=[],l="";return e.childNodes.forEach(c=>{c.nodeName==="BR"?(i.push(l),l=""):l+=c.textContent}),i.push(l),L("text",{text:i.map(c=>c.replace(/\s+/g," ").trim()).join(`
`),tone:se(e,"oui-muted")?"muted":"",size:se(e,"oui-small")?"small":"",...Zt(e)})}if(se(e,"oui-notice"))return L("notice",{text:ae(e),tone:Gr(e,"oui-notice")||"info"});if(se(e,"oui-badge"))return L("badge",{text:ae(e),tone:Gr(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(o==="img"){let i=G(e,"src"),l=/height:\s*(\d+)px/.exec(G(e,"style"));return L("image",{src:i.startsWith("data:image/svg+xml")?"":i,alt:G(e,"alt"),height:l?l[1]:""})}if(o==="pre")return L("code",{text:e.textContent});if(se(e,"oui-stat"))return L("stat",{label:ae(e.querySelector(".oui-stat-label")),value:ae(e.querySelector(".oui-stat-value")),...Zt(e),...Vr(e)});if(se(e,"oui-tile"))return L("tile",{label:ae(e.querySelector(".oui-tile-label")),value:ae(e.querySelector(".oui-tile-value")),...Zt(e),...Vr(e)});if(se(e,"oui-ring")){let i=ae(e.querySelector(".oui-ring-dial"));return L("ring",{label:ae(e.querySelector(".oui-ring-label")),sub:ae(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(i)?String(parseFloat(i)):"",tone:se(e,"oui-ring-accent")?"accent":"",...Zt(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&o==="div"){let i=e.querySelector(".oui-progress > span"),l=/width:\s*([\d.]+)%/.exec(G(i,"style")),c=e.querySelector(".oui-small:not([data-percent])");return L("progress",{label:ae(c),value:l?l[1]:"0",...Zt(e)})}if(se(e,"oui-progress")){let i=/width:\s*([\d.]+)%/.exec(G(e.querySelector("span"),"style"));return L("progress",{label:"",value:i?i[1]:"0"})}let s=o==="table"?e:se(e,"oui-table-wrap")&&e.querySelector("table");if(s){let l=Array.from(s.querySelectorAll("thead th")).map(d=>{let u=G(d,"data-kind"),m=G(d,"data-key");return[ae(d),m,u].filter((p,b)=>b===0||p).join(" | ")}),c=Array.from(s.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(ae).join(" | "));return L("table",{columns:l.join(`
`),rows:c.join(`
`),empty:G(s,"data-empty")||"Nothing here yet.",...Zt(s)})}if(o==="form"){let i=e.querySelector('button[type="submit"]'),l=e.querySelector(":scope > .oui-stack"),c=l?Ue(l):Ue(e).filter(d=>!(i&&d.contains(i)));return r(L("form",{submit:ae(i)||"Save",icon:ma(ga(i)),message:G(e,"data-success"),url:G(e,"data-action"),method:G(e,"data-method")||"POST",source:G(e,"data-source")}),"body",n(c))}if(o==="label"&&se(e,"oui-setting")){let i=e.querySelector("input"),l=e.querySelector(":scope > span"),c=l&&l.querySelector(".oui-hint"),d=l?Array.from(l.childNodes).filter(u=>u!==c).map(u=>u.textContent).join("").trim():ae(e);return L("switch",{label:d,hint:ae(c),name:G(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(o==="label"&&se(e,"oui-check")){let i=e.querySelector("input");return L("checkbox",{label:ae(e),name:G(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(G(e,"role")==="radiogroup"){let i=Array.from(e.querySelectorAll('input[type="radio"]')),l=i.find(c=>c.hasAttribute("checked"));return L("radios",{label:ae(e.querySelector(".oui-label"))||G(e,"aria-label"),name:G(i[0],"name"),options:an(i.map(c=>[G(c,"value"),ae(c.closest("label"))])),value:l?G(l,"value"):""})}if(se(e,"oui-segmented")){let i=Array.from(e.querySelectorAll(":scope > button")),l=i.find(c=>G(c,"aria-selected")==="true");return L("segmented",{options:an(i.map(c=>[G(c,"value"),ae(c)])),value:l?G(l,"value")||ae(l):"",name:G(e,"data-name")})}if((o==="button"||o==="a")&&se(e,"oui-btn")){let i=["primary","outline","ghost","success","warning","danger"].find(d=>se(e,`oui-btn-${d}`))||"",l=ma(ga(e)),c=se(e,"oui-btn-icon");return L("button",{label:(c?G(e,"aria-label")||G(e,"title"):ae(e))||"Button",icon:l,variant:i,iconOnly:c&&!!l,confirm:G(e,"data-confirm"),...jl(e,a.slugToId)})}if(o==="div"&&!e.className){let i=e.querySelector(":scope > label"),l=ae(e.querySelector(":scope > .oui-hint")),c={label:ae(i),hint:l},d=e.querySelector("input.oui-slider");if(d)return L("slider",{...c,name:G(d,"name"),min:G(d,"min")||"0",max:G(d,"max")||"100",step:G(d,"step"),value:G(d,"value"),unit:G(d,"data-unit").trim()});let u=e.querySelector(":scope > select.oui-steps");if(u){let x=Array.from(u.options),v=x.find(f=>f.hasAttribute("selected"))||x[0];return L("steps",{...c,name:G(u,"name"),options:an(x.map(f=>[G(f,"value"),ae(f)])),value:v?G(v,"value")||ae(v):"",names:G(u,"data-names")})}let m=e.querySelector(":scope > select");if(m){let x=Array.from(m.options),v=x.find(f=>f.hasAttribute("selected"))||x[0];return L("select",{...c,name:G(m,"name"),options:an(x.map(f=>[G(f,"value"),ae(f)])),value:v?G(v,"value")||ae(v):""})}let p=e.querySelector(":scope > textarea");if(p)return L("textarea",{...c,name:G(p,"name"),placeholder:G(p,"placeholder"),value:p.textContent,rows:["2","3","5","8"].includes(G(p,"rows"))?G(p,"rows"):"3"});let b=e.querySelector(":scope > input");if(b&&i)return L("input",{...c,name:G(b,"name"),type:G(b,"type")||"text",placeholder:G(b,"placeholder"),value:G(b,"value"),required:b.hasAttribute("required")})}return null},Ap=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||se(e,"oui-credits")||se(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function Yr(e,a){if(Ap(e))return[];let o=$p(e,a);if(o)return[o];let n=e.tagName.toLowerCase();if(["div","section","main","article"].includes(n)&&!e.id&&Ue(e).length&&Array.from(e.attributes).every(s=>s.name==="class"&&/^(oui-stack|oui-page)?$/.test(s.value.trim())))return Ue(e).flatMap(s=>Yr(s,a));let r=`${n}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(r,(a.kept.get(r)||0)+1),[L("html",{html:e.outerHTML})]}var Ep=e=>{let a=e.body,o=Array.from(e.querySelectorAll("[data-page]")),n=e.querySelector(".oui-titlebar"),r=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let i=(o.length?o:[e.querySelector(".oui-main")||a]).map((f,C)=>{let y=G(f,"data-page"),O=y&&r.find(E=>G(E,"href")===`#${y}`),A="";if(O){for(let E=O.previousElementSibling;E;E=E.previousElementSibling)if(se(E,"oui-nav-section")){A=ae(E);break}}return{el:f,slug:y,page:{id:`p${We().slice(1)}`,title:ae(O&&O.querySelector("span"))||ae(f.querySelector("h1"))||(y?y.replace(/-/g," "):`Page ${C+1}`),icon:ma(ga(O))||"file",section:A,blocks:[]}}}),l={kept:new Map,slugToId:f=>(i.find(C=>C.slug===f)||{page:{}}).page.id||""};for(let f of i){let C=f.el===a?Ue(a).filter(y=>!se(y,"oui-titlebar")&&!se(y,"oui-sidebar")):Ue(f.el);f.page.blocks=C.flatMap(y=>Yr(y,l))}let c={v:2,pages:i.map(f=>f.page)},d=[];if(n){c.name=ae(n.querySelector(".oui-brand h2"))||"My app",c.subtitle=ae(n.querySelector(".oui-brand p")),c.logo=ae(n.querySelector(".oui-logo")).slice(0,2);let f=n.querySelector(".oui-user");if(c.top=f?"user":n.querySelector("[data-look]")?"look":"none",f){let C=Array.from(f.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(y=>!y.hasAttribute("data-user-look"));c.user={name:ae(f.querySelector(".oui-user-name"))||"Account",tag:ae(f.querySelector(".oui-tag")),subtitle:ae(f.querySelector('[data-field="subtitle"]')),source:G(f,"data-source"),badge:ae(f.querySelector("[data-badge]")),look:!!f.querySelector("[data-user-look]"),items:C.map(y=>kt({label:ae(y.querySelector("span"))||ae(y),icon:ma(ga(y)),danger:se(y,"oui-menu-item-danger"),confirm:G(y,"data-confirm"),count:ae(y.querySelector(".oui-count")).replace("+",""),countField:G(y.querySelector(".oui-count"),"data-count-field"),...jl(y,l.slugToId)}))}}}let u=e.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(u&&se(u,"oui-nav-corner")?"corner":u&&se(u,"oui-nav-raised")?"raised":u&&se(u,"oui-nav-tile")?"tile":"bar"),c.nav=se(a,"oui-app-single")&&i.length>1?"never":"auto";let p=e.querySelector("script[data-accent], script[data-default-accent]");p&&(c.accent=G(p,"data-accent")||G(p,"data-default-accent"),c.colours=p.hasAttribute("data-default-accent"));let b=G(e.documentElement,"lang");["en","de","fr","es","ru"].includes(b)&&(c.lang=b);let x=Array.from(e.querySelectorAll("script:not([src])")).map(f=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(f.textContent)).find(Boolean);if(x)try{c.api=x[1].startsWith('"')?JSON.parse(x[1]):x[1].slice(1,-1)}catch{}if(!c.pages.reduce((f,C)=>f+C.blocks.length,0)&&!n)return null;if(l.kept.size){let f=Array.from(l.kept).map(([C,y])=>y>1?`${C} (${y}\xD7)`:C).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${f}.`)}return{project:c,notes:d,frame:!!n}},Tp=e=>{let a;try{a=JSON.parse(e)}catch(n){throw new ft(`This looks like JSON, but it can\u2019t be read: ${n.message}.`)}let o=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!o||!Array.isArray(o.pages))throw new ft('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return o},Ul=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new ft("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>Mp)throw new ft("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new ft("This is not a text file: the page builder imports HTML files and JSON.");let o=a.trim();if(o[0]==="{"||o[0]==="[")return{...Kr(Tp(o)),kind:"json",frame:!0};if(!o.includes("<"))throw new ft("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let n=new DOMParser().parseFromString(a,"text/html"),r=n.querySelector("script#one-ui-builder"),s=[];if(r)try{return{...Kr(JSON.parse(r.textContent)),kind:"file",frame:!0}}catch(c){s.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let i=Ep(n);if(!i)throw new ft("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=Kr(i.project);return{project:l.project,notes:[...s,...i.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:i.frame}};function Kr(e){try{return en(e)}catch(a){throw new ft(`This is not a page builder project. ${a.message}`)}}var Hl=e=>{let a=o=>(o||[]).reduce((n,r)=>n+(r.type==="html"?1:0)+Object.values(r.slots||{}).reduce((s,i)=>s+a(i),0),0);return e.pages.reduce((o,n)=>o+a(n.blocks),0)};var Se=(e,a,o=null,n="root")=>{for(let r=0;r<e.length;r+=1){let s=e[r];if(s.id===a)return{block:s,list:e,index:r,parent:o,slot:n};if(s.slots)for(let i of Object.keys(s.slots)){let l=Se(s.slots[i],a,s,i);if(l)return l}}return null},Jr=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",Wl=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[o,n]=a.split(":"),r=Se(e.blocks,o);return!r||!r.block.slots||!r.block.slots[n]?null:{list:r.block.slots[n],parent:r.block,slot:n}},ql=(e,a)=>e.id===a||Object.values(e.slots||{}).some(o=>o.some(n=>ql(n,a))),Ka=e=>({...e,id:We(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,o])=>[a,o.map(Ka)]))}),Xr=(e,a,o,n)=>{let r=Se(e.blocks,a),s=Wl(e,o);if(!r||!s||s.parent&&ql(r.block,s.parent.id))return!1;let i=n;return r.list===s.list&&r.index<i&&(i-=1),r.list.splice(r.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,r.block),!0},Zr=(e,a,o,n)=>{let r=Wl(e,o);return r?(r.list.splice(n==null?r.list.length:Math.max(0,Math.min(n,r.list.length)),0,a),!0):!1};var Lp=`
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
`,Op="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",Pp=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${Op}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${Bl}</style><style>${Lp}</style></head><body class="oui-app"></body></html>`,Dp=1080,Ip={desktop:null,tablet:820,phone:390},Rp=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},Gl=12,Qr=(e,a,o,n)=>{let r=e.elementFromPoint(a,o);if(!r||n.id&&r.closest(`[data-bid="${n.id}"]`))return null;let s=r.closest("[data-slot]");!s&&r.closest(".oui-main")&&(s=e.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let b=e.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!b)break;let x=b.getBoundingClientRect();if(o-x.top>=Gl&&x.bottom-o>=Gl)break;i=b,s=b.parentElement&&b.parentElement.closest("[data-slot]")}for(;s;){let b=s.dataset.slot,[x,v]=b==="@root"?[null,null]:b.split(":"),f=x&&e.querySelector(`[data-bid="${x}"]`);if(!f||ot(f.dataset.type,v,n.type))break;i=f,s=f.parentElement&&f.parentElement.closest("[data-slot]")}if(!s||s.dataset.slot==="@root"&&!ot(null,"root",n.type))return null;let l=Array.from(s.children).filter(b=>b.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=Rp(s),d=i;if(!d){let b=1/0;for(let x of l){let v=x.getBoundingClientRect(),f=Math.max(v.left-a,0,a-v.right)+4*Math.max(v.top-o,0,o-v.bottom);f<b&&(b=f,d=x)}}let u=d.getBoundingClientRect(),m=c&&o>=u.top&&o<=u.bottom,p=m?a<u.left+u.width/2:o<u.top+u.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(p?0:1),slot:s,best:d,before:p,across:m,kids:l}},on=(e,a)=>{let o=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){o.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),o.style.display="none";return}let n=a.best.getBoundingClientRect(),r=a.kids.indexOf(a.best),s=a.kids[a.before?r-1:r+1],i=s&&s.getBoundingClientRect(),l=o.style;if(a.across){let c=a.before?n.left:n.right,d=i&&Math.abs(i.top-n.top)<n.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${n.top}px`,width:"3px",height:`${n.height}px`})}else{let c=a.before?n.top:n.bottom,d=i&&(a.before?i.bottom<=n.top:i.top>=n.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${n.left}px`,top:`${d-1.5}px`,width:`${n.width}px`,height:"3px"})}},Kl=e=>e.closest(".oui-cols-side")?"side":e.closest(".oui-cols-list")?"list":e.closest(".oui-cols-main")?"main":null,Vl=(e,a,o)=>{e.querySelectorAll('[data-type="colshell"]').forEach(n=>{let r=n.dataset.bid,s=o[r]||(o[r]={view:null,panes:{}}),i=n.querySelector(":scope > .oui-cols-side"),l=i?"side":"list",c=Array.from(n.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(f=>f.dataset.opens),d=a?a.dataset.bid:null,u=d!==s.picked;s.picked=d,new Set(Array.from(n.querySelectorAll('[data-type="colpane"]')).map(f=>f.parentNode)).forEach(f=>{let C=Array.from(f.children).filter(E=>E.dataset.type==="colpane"),y=f.dataset.slot,O=a&&C.find(E=>E.contains(a));O&&u&&(s.panes[y]=O.dataset.bid);let A=C.find(E=>E.dataset.bid===s.panes[y])||C.find(E=>c.includes(E.dataset.pane))||C[0];C.forEach(E=>{E.hidden=E!==A})});let p=a&&a!==n&&n.contains(a)&&Kl(a);p&&u&&(s.view=p);let b=s.view==="side"&&!i?l:s.view||l,x=n.getBoundingClientRect().width,v=x<(Number(n.dataset.narrowBelow)||768);n.dataset.narrow=v?"1":"0",n.dataset.view=v?b:"all",i&&i.classList.toggle("is-rail",!v&&x<(Number(n.dataset.railBelow)||0))})},Fp=(e,a,o,n)=>{let r=a.closest('[data-type="colshell"]');if(!r)return!1;let s=o[r.dataset.bid]||(o[r.dataset.bid]={view:null,panes:{}}),i=r.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return s.view=l.dataset.colsBack,s.picked=n,!0;let c=a.closest(".oui-col-row");if(!c)return!1;s.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,u=d&&Array.from(r.querySelectorAll('[data-type="colpane"]')).find(p=>p.dataset.pane===d);u&&(s.panes[u.parentNode.dataset.slot]=u.dataset.bid);let m=Kl(c);return i&&m!=="main"&&(s.view=m==="side"?"list":"main"),!0},zp=({project:e,pageId:a,selected:o,device:n,drag:r,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let u=W(null),m=W(null),[p,b]=k(null),[x,v]=k({w:0,h:0}),f=W({}),C=W({}),y=W({});f.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:o},U(()=>{let M=new ResizeObserver(([_])=>v({w:_.contentRect.width,h:_.contentRect.height}));return M.observe(u.current),()=>M.disconnect()},[]);let O=M=>{let _=M.getElementById("sel-tag"),Q=f.current.selected,R=Q&&Q!=="@app"&&M.querySelector(`[data-bid="${Q}"]`);if(!_)return;if(!R){_.style.display="none";return}let ee=R.getBoundingClientRect();if(!ee.width&&!ee.height){_.style.display="none";return}_.textContent=Q==="@user"?"User menu":(ye[R.dataset.type]||{}).label||"",Object.assign(_.style,{display:"block",left:`${Math.max(0,ee.left-2)}px`,top:`${Math.max(0,ee.top-22)}px`})},A=()=>{let M=m.current.contentDocument,_=null,Q=()=>{r.current=null,_=null,on(M,null),M.body.classList.remove("is-dragging"),M.querySelectorAll(".is-dragged").forEach(P=>P.classList.remove("is-dragged"))};M.addEventListener("click",P=>{if(P.preventDefault(),ee)return;let T=P.target.closest("[data-page-id]");if(T){f.current.onPage(T.dataset.pageId);return}let z=P.target.closest("[data-tab-for]");if(z){f.current.onSelect(z.dataset.tabFor);return}if(Fp(M,P.target,y.current,f.current.selected)){let V=P.target.closest("[data-cols-back]"),j=V?f.current.selected:P.target.closest("[data-bid]").dataset.bid;if(Vl(M,j&&M.querySelector(`[data-bid="${j}"]`),y.current),V)return}let re=P.target.closest("[data-bid]");f.current.onSelect(re?re.dataset.bid:null)},!0),M.addEventListener("submit",P=>P.preventDefault(),!0),M.addEventListener("contextmenu",P=>{if(P.preventDefault(),R&&R.moving)return;let T=m.current.getBoundingClientRect(),z=T.width/m.current.offsetWidth||1,re=P.target.closest("[data-bid]");f.current.onMenu({id:re?re.dataset.bid:null,x:T.left+P.clientX*z,y:T.top+P.clientY*z})}),M.addEventListener("keydown",P=>f.current.onKey(P)),M.addEventListener("scroll",()=>O(M),!0);let R=null,ee=!1;M.addEventListener("dragstart",P=>P.preventDefault()),M.addEventListener("pointerdown",P=>{if(P.button!==0||P.pointerType==="touch")return;let T=P.target.closest("[data-bid]");!T||T.dataset.bid.startsWith("@")||(R={el:T,id:T.dataset.bid,type:T.dataset.type,x:P.clientX,y:P.clientY,moving:!1})}),M.addEventListener("pointermove",P=>{if(!R)return;if(!R.moving){if(Math.hypot(P.clientX-R.x,P.clientY-R.y)<6)return;R.moving=!0,r.current={id:R.id,type:R.type},f.current.onSelect(R.id),R.el.classList.add("is-dragged"),M.body.classList.add("is-dragging","is-moving");try{R.el.setPointerCapture(P.pointerId)}catch{}}let T=M.defaultView,z=M.querySelector(".oui-main"),re=P.clientY<40?-14:P.clientY>T.innerHeight-40?14:0;re&&(z&&z.scrollHeight>z.clientHeight?z.scrollTop+=re:T.scrollBy(0,re)),_=Qr(M,P.clientX,P.clientY,r.current),on(M,_)});let Y=P=>{if(!R)return;let T=R;if(R=null,!T.moving)return;let z=P.type==="pointerup"?_:null;Q(),M.body.classList.remove("is-moving"),ee=!0,setTimeout(()=>{ee=!1},0),z&&f.current.onDrop({id:T.id,type:T.type},z.key,z.index)};M.addEventListener("pointerup",Y),M.addEventListener("pointercancel",Y),M.addEventListener("dragover",P=>{r.current&&(_=Qr(M,P.clientX,P.clientY,r.current),on(M,_),_&&(P.preventDefault(),P.dataTransfer.dropEffect=r.current.id?"move":"copy"))}),M.addEventListener("dragleave",P=>{(!P.relatedTarget||P.relatedTarget.ownerDocument!==M)&&(_=null,on(M,null))}),M.addEventListener("drop",P=>{P.preventDefault();let T=r.current,z=_||T&&Qr(M,P.clientX,P.clientY,T);Q(),T&&z&&f.current.onDrop(T,z.key,z.index)}),M.addEventListener("dragend",Q),M.clearDrag=Q,b(M)};U(()=>{if(!p)return;let M=()=>{r.current&&p.body.classList.add("is-dragging")},_=()=>p.clearDrag();return document.addEventListener("dragstart",M),document.addEventListener("dragend",_),()=>{document.removeEventListener("dragstart",M),document.removeEventListener("dragend",_)}},[p]);let E=e.accent;U(()=>{if(!p)return;let M=document.documentElement,_=()=>{p.documentElement.classList.toggle("dark",M.classList.contains("dark")),p.documentElement.classList.toggle("glass",M.classList.contains("glass")),p.documentElement.setAttribute("style",M.getAttribute("style")||""),Ca(E,"blue",p.documentElement)};_();let Q=new MutationObserver(_);return Q.observe(M,{attributes:!0,attributeFilter:["class","style"]}),()=>Q.disconnect()},[p,E]),U(()=>{if(!p)return;let M=p.querySelector(".oui-main"),_=M?M.scrollTop:0,Q=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=Ur(e);let R=p.createElement("template");R.innerHTML=`${Il(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,R.content.querySelectorAll("meta, base").forEach(Y=>Y.remove()),p.body.replaceChildren(R.content);let ee=p.querySelector(".oui-main");ee&&(ee.scrollTop=_),p.scrollingElement&&(p.scrollingElement.scrollTop=Q)},[p,e,a]),U(()=>{if(!p)return;p.querySelectorAll(".is-picked").forEach(_=>_.classList.remove("is-picked"));let M=o&&p.querySelector(`[data-bid="${o}"]`);if(p.querySelectorAll("details[data-bid]").forEach(_=>{_.open=_.dataset.bid===o}),p.querySelectorAll('[data-type="tabs"]').forEach(_=>{let Q=Array.from(_.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!Q.length)return;let R=M&&Q.find(Y=>Y.contains(M));R&&(C.current[_.dataset.bid]=R.dataset.bid);let ee=Q.find(Y=>Y.dataset.bid===C.current[_.dataset.bid])||Q[0];Q.forEach(Y=>{Y.hidden=Y!==ee}),_.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(Y=>Y.setAttribute("aria-selected",String(Y.dataset.tabFor===ee.dataset.bid)))}),Vl(p,M,y.current),M){M.classList.add("is-picked");let _=M.getBoundingClientRect(),Q=p.defaultView;(_.bottom<0||_.top>Q.innerHeight)&&M.scrollIntoView({block:"center"})}O(p)},[p,e,a,o,n,x.w]);let q=Ip[n]||Math.max(x.w,Dp),J=x.w?Math.min(1,x.w/q):1,oe=n!=="desktop";return t("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${oe?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:Pp,sandbox:"allow-same-origin allow-scripts",onLoad:A,className:`absolute top-0 border-0 bg-transparent ${oe?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${q}px`,height:`${x.h/J}px`,left:`${Math.max(0,(x.w-q*J)/2)}px`,transform:`scale(${J})`,transformOrigin:"top left"}}))},Yl=zp;var fa=({icon:e,title:a,subtitle:o,actions:n,children:r})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(qe,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},o))),n&&t("div",{className:"flex items-center gap-0.5 shrink-0"},n)),t("div",{className:"p-3 space-y-3"},r)),Bp=({value:e,onChange:a,optional:o})=>{let[n,r]=k(!1),[s,i]=k(""),l=Xo.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>r(!n),"aria-expanded":n,className:`${Te} flex! items-center gap-2 text-left`},e?t(D,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(D,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${n?"rotate-180":""}`})),n&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Te,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},o&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),r(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(D,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),r(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(D,{icon:c}))))))},jp=({f:e,value:a,onChange:o,pages:n})=>{let r=`insp-${e.key}`,s=e.hint&&t("p",{className:yt},e.hint);if(e.type==="toggle")return t("div",null,t(wt,{size:"sm",checked:!!a,onChange:o},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:r,rows:e.rows||3,spellcheck:!e.mono,className:`${Te} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>o(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...n.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:r,className:Te,value:a??"",onChange:c=>o(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t(Bp,{value:a,onChange:o,optional:!0}):e.type==="accent"?i=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},Ct.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>o(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:It(l)}}))):i=t("input",{id:r,className:Te,value:a??"",placeholder:e.placeholder,onInput:l=>o(l.currentTarget.value)});return t("div",null,t("label",{className:we,htmlFor:e.type==="icon"||e.type==="accent"?void 0:r},e.label),i,s)},Qt=({fields:e,values:a,onChange:o,pages:n})=>e.filter(r=>!r.show||r.show(a)).map(r=>t(jp,{key:r.key,f:r,value:a[r.key],onChange:s=>o(r.key,s),pages:n})),Jl=({block:e,pages:a,onProp:o,onParent:n,onUp:r,onDown:s,onCopy:i,onDelete:l})=>{let c=ye[e.type],d=c.fields.filter(m=>m.group!=="backend"),u=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(w,null,t(fa,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(w,null,n&&t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Pick what holds it"),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:r},"Move up (Alt+\u2191)"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(Qt,{fields:d,values:e.props,onChange:o,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&t(fa,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(Qt,{fields:u,values:e.props,onChange:o,pages:a})))},Xl=({project:e,page:a,onPage:o,onLeft:n,onRight:r,onCopy:s,onDelete:i})=>t(fa,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${jr(e)[a.id]}`,actions:t(w,null,t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Earlier in the page list"),t(H,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:r},"Later in the page list"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(Qt,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:o})),es=({project:e,onApp:a,onUser:o,onRestart:n})=>t(fa,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(Qt,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:Al,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,s)=>a(r,r==="logo"?s.slice(0,2):s)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(H,{variant:"secondary",size:"xs",icon:"user",onClick:o},"The user menu"),t(H,{variant:"secondary",size:"xs",icon:"rollback",onClick:n},"Start again from the sample"))),Up=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],Hp=({items:e,pages:a,onItems:o,onAdd:n})=>{let[r,s]=k(null);return t("div",{className:"space-y-1.5"},e.map((i,l)=>t("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":r===i.id,onClick:()=>s(r===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?t(D,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},i.label||"Entry")),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>o(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>o(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>o(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),r===i.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(Qt,{fields:Up,values:i,pages:a,onChange:(c,d)=>o(u=>{u[l][c]=d},`entry:${i.id}:${c}`)})))),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(n())},"Entry"))},Zl=({project:e,onUser:a,onItems:o,onAdd:n,onApp:r})=>{let s=e.user;return t(w,null,t(fa,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(H,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:r},"The app\u2019s settings")},t(Qt,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),t("div",null,t("span",{className:we},"Entries"),t(Hp,{items:s.items||[],pages:e.pages,onItems:o,onAdd:n}))),t(fa,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(Qt,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var tc="oneui_builder",Wp=100,qp=()=>{try{let e=JSON.parse(localStorage.getItem(tc));if(e&&Array.isArray(e.pages)&&e.pages.length)return en(e).project}catch{}return Rr()},ts=e=>JSON.parse(JSON.stringify(e)),os=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,ns=(e,a,o="text/html")=>{let n=URL.createObjectURL(new Blob([a],{type:o})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},Ql=e=>{let a=L(e);if(e==="form"&&(a.slots.body=[L("input")]),e==="tabs"){let o=L("tab",{label:"Overview",icon:"main"});o.slots.body=[L("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[o,L("tab",{label:"Details",icon:"list"})]}return a},Gp=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),Dr.map(o=>t("div",{key:o},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},o),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(ye).filter(([,n])=>n.group===o).map(([n,r])=>t("button",{key:n,type:"button",draggable:!0,title:r.hint||r.label,onDragStart:s=>{e.current={type:n},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",n)},onDragEnd:()=>{e.current=null},onClick:()=>a(n),className:`${Ge} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(D,{icon:r.icon,size:18}),t("span",{className:"max-w-full truncate"},r.label))))))),Vp=({open:e,onClose:a,project:o,pageId:n})=>{let[r,s]=k("app"),[i,l]=k("inline"),c=Sa(()=>e?r==="app"?Qo(o,{inline:i==="inline"}):r==="project"?`${JSON.stringify(o,null,2)}
`:Rl(o,n):"",[e,r,i,o,n]),d=o.pages.find(u=>u.id===n);return t(je,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(w,null,t(H,{variant:"secondary",icon:"close",onClick:a},"Close"),t(H,{variant:"secondary",icon:"copy",onClick:async()=>ge(await Po(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),r==="app"&&t(H,{icon:"download",onClick:()=>ns(os(o),c)},"Download"),r==="project"&&t(H,{icon:"download",onClick:()=>ns(os(o).replace(/\.html$/,".json"),c,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(ut,{value:r,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),r==="app"&&t(ut,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},r==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":r==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(w,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},Kp=({open:e,onClose:a,onAdd:o})=>{let[n,r]=k("blank"),[s,i]=k("");U(()=>{e&&(r("blank"),i(""))},[e]);let l=()=>o(n,s.trim()||pa[n].page.title);return t(je,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:we,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Te,value:s,placeholder:pa[n].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:we},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(pa).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>r(c),"aria-pressed":n===c,className:`${Ge} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${n===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(D,{icon:d.icon,size:20,className:n===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Yp=({open:e,onClose:a,onImport:o})=>{let[n,r]=k(""),[s,i]=k(""),[l,c]=k(""),[d,u]=k(!1),m=W(null);U(()=>{e||(r(""),i(""),c(""),u(!1))},[e]);let p=async x=>{if(x){if(c(""),x.size>20*1024*1024){c(`${x.name} is too large to be a page (more than 20 MB).`);return}try{r(await x.text()),i(x.name)}catch(v){c(`${x.name} could not be read: ${v.message}`)}}};return t(je,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(o(n,s||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},s||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:x=>{p(x.currentTarget.files[0]),x.currentTarget.value=""}}),t("div",null,t("label",{className:we,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Te} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:n,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:x=>{r(x.currentTarget.value),i(""),c("")},onDragOver:x=>{x.dataTransfer.types.includes("Files")&&(x.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:x=>{x.dataTransfer.files.length&&(x.preventDefault(),u(!1),p(x.dataTransfer.files[0]))}})),l&&t(Ut,{tone:"error"},l)))},Ke=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),Jp=({open:e,onClose:a})=>t(je,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Ke,null,"https://api.example.com"),". It is ",t(Ke,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Ke,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Ke,null,"/api/stats")," and field ",t(Ke,null,"orders.today")," shows ",t(Ke,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Ke,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(Ke,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Ke,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(Ke,null,"/api/me"),", answering ",t(Ke,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(Ke,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Ke,null,"data-")," attribute on its element, and the script explains itself."))),ec=(e,a,o,n="auto")=>{let r=ot(null,"root",a)?{key:"@root",index:null}:null,s=o&&o!=="@app"&&Se(e.blocks,o);if(!s)return r;if(n!=="after"){let l=ye[s.block.type],d=(l.slots?Object.keys(l.slots).sort((u,m)=>+!!l.slots[u].optional-+!!l.slots[m].optional):[]).find(u=>ot(s.block.type,u,a));if(d)return{key:`${s.block.id}:${d}`,index:null};if(n==="inside")return null}let i=s;for(;i&&!ot(i.parent&&i.parent.type,i.slot,a);)i=i.parent?Se(e.blocks,i.parent.id):null;return i?{key:Jr(i),index:i.index+1}:r},as=(e,a=()=>!0)=>Dr.map(o=>({label:o,items:Object.entries(ye).filter(([n,r])=>r.group===o&&a(n)).map(([n,r])=>({label:r.label,icon:r.icon,onClick:()=>e(n)}))})).filter(o=>o.items.length),Xp=({theme:e,onExit:a})=>{let[o,n]=k(qp),[r,s]=k(()=>o.pages[0].id),[i,l]=k(null),[c,d]=k("desktop"),[u,m]=k(null),[p,b]=k(null),[x,v]=k(null),f=W({past:[],future:[],key:null,at:0}),C=W(null),y=W(null),O=W(null),A=o.pages.find(N=>N.id===r)||o.pages[0];U(()=>{let N=setTimeout(()=>{try{localStorage.setItem(tc,JSON.stringify(o))}catch{}},300);return()=>clearTimeout(N)},[o]);let E=(N,I=null)=>{let F=f.current,X=Date.now();I&&I===F.key&&X-F.at<1500||(F.past.push(JSON.stringify(o)),F.past.length>Wp&&F.past.shift()),F.future=[],F.key=I,F.at=X;let ie=ts(o);N(ie,ie.pages.find(le=>le.id===A.id)||ie.pages[0]),n(ie)},q=N=>{let I=JSON.parse(N);n(I),I.pages.some(F=>F.id===r)||s(I.pages[0].id),i&&!i.startsWith("@")&&!I.pages.some(F=>Se(F.blocks,i))&&l(null)},J=()=>{let N=f.current;N.past.length&&(N.future.push(JSON.stringify(o)),N.key=null,q(N.past.pop()))},oe=()=>{let N=f.current;N.future.length&&(N.past.push(JSON.stringify(o)),N.key=null,q(N.future.pop()))},M=i&&i!=="@app"?Se(A.blocks,i):null,_=(N,I,F)=>{let X=!1;if(!ec(A,N.type,I,F)){ge(N.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${ye[N.type].label} can\u2019t go there.`,"info");return}E((ie,le)=>{let xe=ec(le,N.type,I,F);xe&&(X=Zr(le,N,xe.key,xe.index))}),X&&l(N.id)},Q=(N,I=i,F="auto")=>_(Ql(N),I,F),R=(N,I,F)=>{if(N.id)E((X,ie)=>Xr(ie,N.id,I,F)),l(N.id);else{let X=Ql(N.type);E((ie,le)=>Zr(le,X,I,F)),l(X.id)}},ee=(N,I)=>E((F,X)=>{Se(X.blocks,i).block.props[N]=I},`${i}:${N}`),Y=(N,I=i)=>{let F=I&&Se(A.blocks,I);if(!F)return;let X=F.index+N;if(X>=0&&X<F.list.length){E((le,xe)=>{let De=Se(xe.blocks,I);De.list.splice(De.index,1),De.list.splice(X,0,De.block)});return}if(!F.parent)return;let ie=Se(A.blocks,F.parent.id);ot(ie.parent?ie.parent.type:null,ie.slot,F.block.type)&&E((le,xe)=>{Xr(xe,I,Jr(ie),ie.index+(N>0?1:0))})},P=(N=i)=>{let I=N&&Se(A.blocks,N);if(!I)return;let F=Ka(I.block);E((X,ie)=>{let le=Se(ie.blocks,N);le.list.splice(le.index+1,0,F)}),l(F.id)},T=(N=i)=>{let I=N&&Se(A.blocks,N);if(!I)return;let F=I.list[I.index+1]||I.list[I.index-1]||I.parent;E((X,ie)=>{let le=Se(ie.blocks,N);le.list.splice(le.index,1)}),l(F?F.id:null)},z=(N=i)=>{let I=N&&Se(A.blocks,N);I&&(y.current=ts(I.block))},re=(N=i)=>{z(N),T(N)},V=(N=i,I="after")=>{y.current&&_(Ka(y.current),N,I)},j=(N,I)=>E((F,X)=>{X[N]=I},`page:${A.id}:${N}`),ke=(N,I)=>E(F=>{F[N]=I},`app:${N}`),Oe=(N,I)=>E(F=>{F.user[N]=I},`user:${N}`),Ce=(N,I=null)=>E(F=>{N(F.user.items)},I),Ne=()=>{let N=kt({label:"New entry",icon:"file",page:A.id});return Ce(I=>{let F=I.findIndex(X=>X.danger);I.splice(F<0?I.length:F,0,N)}),l("@user"),N.id},he=(N,I)=>{let F=Va(N,I);E(X=>{X.pages.splice(X.pages.findIndex(ie=>ie.id===A.id)+1,0,F)}),s(F.id),l(null),m(null)},Me=N=>E(I=>{let F=I.pages.findIndex(ie=>ie.id===A.id),X=F+N;X<0||X>=I.pages.length||I.pages.splice(X,0,I.pages.splice(F,1)[0])}),He=()=>{let N={...ts(A),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${A.title} (copy)`};N.blocks=N.blocks.map(Ka),E(I=>{I.pages.splice(I.pages.findIndex(F=>F.id===A.id)+1,0,N)}),s(N.id),l(null)},rn=()=>{let N=o.pages.findIndex(F=>F.id===A.id),I=o.pages[N+1]||o.pages[N-1];E(F=>{F.pages=F.pages.filter(X=>X.id!==A.id)}),s(I.id),l(null),m(null),ge(`\u201C${A.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},xa=N=>{E(I=>{Object.keys(I).forEach(F=>delete I[F]),Object.assign(I,N)}),s(N.pages[0].id),l(null)},Tt=()=>{xa(Rr()),m(null)},Ye=()=>{let N=window.open("","_blank");if(!N){ge("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}N.opener=null;let I=N.document;I.title=`${o.name||"My app"} (preview)`;let F=I.createElement("style");F.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",I.head.appendChild(F);let X=I.createElement("iframe");X.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),X.setAttribute("title",o.name||"My app"),X.srcdoc=Qo(o),I.body.appendChild(X)},rt=()=>ns(os(o),Qo(o)),Ja=(N,I)=>{let F;try{F=Ul(N)}catch(De){return De.message||String(De)}F.frame?xa(F.project):(E(De=>{De.pages.push(...F.project.pages)}),s(F.project.pages[0].id),l(null)),m(null);let X=F.project.pages.length,ie=`${X} page${X===1?"":"s"}`;ge(F.frame?`Imported ${I}: ${ie}.`:`Imported ${I}: ${ie} added.`);let le=[...F.notes],xe=Hl(F.project);return xe&&le.push(`It has HTML of its own in ${xe===1?"one place":`${xe} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),b(le.length?{tone:F.kind==="markup"||xe?"warning":"info",title:`What happened to ${I}`,lines:le}:null),""},tt=({id:N,x:I,y:F})=>{let X=!!y.current,ie=X&&y.current.type;if(N==="@user"){l("@user"),v({x:I,y:F,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:Ne},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(N==="@app"){l("@app"),v({x:I,y:F,title:o.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Ye},{label:"Download",icon:"download",onClick:rt}]});return}let le=N&&Se(A.blocks,N);if(!le){l(null),v({x:I,y:F,title:A.title,items:[{label:"Add",icon:"plus",items:as(Je=>Q(Je,null))},{label:"Paste",icon:"download",disabled:!X,onClick:()=>V(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!f.current.past.length,onClick:J},{label:"Redo",icon:"refresh",disabled:!f.current.future.length,onClick:oe}]});return}l(N);let xe=ye[le.block.type],De=!!xe.slots,Xa=Je=>De&&Object.keys(xe.slots).some(Za=>ot(le.block.type,Za,Je));v({x:I,y:F,title:xe.label,items:[{label:"Add after it",icon:"plus",items:as(Je=>Q(Je,N,"after"))},De&&{label:"Add inside it",icon:"layers",items:as(Je=>Q(Je,N,"inside"),Xa)},"separator",{label:"Cut",icon:"swap",onClick:()=>re(N)},{label:"Copy",icon:"copy",onClick:()=>z(N)},{label:"Paste after it",icon:"download",disabled:!X,onClick:()=>V(N,"after")},De&&{label:"Paste inside it",icon:"download",disabled:!X||!Xa(ie),onClick:()=>V(N,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>P(N)},"separator",{label:"Move up",icon:"arrowUp",disabled:le.index===0,onClick:()=>Y(-1,N)},{label:"Move down",icon:"arrowDown",disabled:le.index===le.list.length-1,onClick:()=>Y(1,N)},le.parent&&{label:`Pick the ${ye[le.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(le.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>T(N)}]})},Pe=W(null);Pe.current=N=>{let I=N.target;if(u||x||I&&I.closest&&I.closest('input, textarea, select, [contenteditable="true"]'))return;let F=N.ctrlKey||N.metaKey,X=N.key.toLowerCase();F&&X==="z"?(N.preventDefault(),N.shiftKey?oe():J()):F&&X==="y"?(N.preventDefault(),oe()):F&&X==="d"&&M?(N.preventDefault(),P()):F&&X==="c"&&M?(N.preventDefault(),z()):F&&X==="x"&&M?(N.preventDefault(),re()):F&&X==="v"&&y.current?(N.preventDefault(),V()):(N.key==="Delete"||N.key==="Backspace")&&M?(N.preventDefault(),T()):N.altKey&&N.key==="ArrowUp"&&M?(N.preventDefault(),Y(-1)):N.altKey&&N.key==="ArrowDown"&&M?(N.preventDefault(),Y(1)):N.key==="Escape"&&l(null)},U(()=>{let N=I=>Pe.current(I);return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[]);let bt=f.current;return t("div",{ref:O,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(H,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(D,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:J,disabled:!bt.past.length},"Undo (Ctrl+Z)"),t(H,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:oe,disabled:!bt.future.length},"Redo (Ctrl+Y)"),t(H,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(H,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(H,{variant:"outline",icon:"external",onClick:Ye},"Preview"),t(H,{icon:"download",onClick:rt},"Download"),t(H,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(ra,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(ut,{value:A.id,onChange:N=>{s(N),l(null)},items:o.pages.map(N=>({id:N.id,label:N.title||"Untitled"}))}),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(ut,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&t(Ut,{tone:p.tone,title:p.title,onClose:()=>b(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(N=>t("li",{key:N},N)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(Gp,{drag:C,onAdd:N=>Q(N)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(Yl,{project:o,pageId:A.id,selected:i,device:c,drag:C,onSelect:l,onPage:N=>{s(N),l(null)},onDrop:R,onKey:N=>Pe.current(N),onMenu:tt})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},M?t(Jl,{block:M.block,pages:o.pages,onProp:ee,onParent:M.parent?()=>l(M.parent.id):null,onUp:()=>Y(-1),onDown:()=>Y(1),onCopy:()=>P(),onDelete:()=>T()}):i==="@user"&&o.top==="user"?t(Zl,{project:o,onUser:Oe,onItems:Ce,onAdd:Ne,onApp:()=>l("@app")}):t(w,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(es,{project:o,onApp:ke,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(Xl,{project:o,page:A,onPage:j,onLeft:()=>Me(-1),onRight:()=>Me(1),onCopy:He,onDelete:()=>m("delete-page")}),i!=="@app"&&t(es,{project:o,onApp:ke,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(jt,{menu:x,onClose:()=>v(null)}),t(Vp,{open:u==="code",onClose:()=>m(null),project:o,pageId:A.id}),t(Kp,{open:u==="page",onClose:()=>m(null),onAdd:he}),t(Jp,{open:u==="help",onClose:()=>m(null)}),t(Yp,{open:u==="import",onClose:()=>m(null),onImport:Ja}),t(je,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${A.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:rn,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(je,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:Tt,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(Pa,null))},ac=Xp;var ce=new URLSearchParams(location.search);ce.has("dark")&&Ie("darkMode",ce.get("dark")==="1");ce.has("accent")&&Ie("accentColor",ce.get("accent"));ce.has("glass")&&Ie("surfaceGlass",ce.get("glass")==="1");ce.has("wallpaper")&&Ie("wallpaper",ce.get("wallpaper"));ce.has("layout")&&Ie("uiLayout",ce.get("layout"));if(ce.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var Zp=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],Qp=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",em=e=>`${Math.round(e*100)}%`,nn=({label:e,value:a,detail:o,color:n})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},em(a))),t(Ht,{value:a,tone:n||Qp(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},o)),tm=()=>{let[e]=k(Cr),[a]=k(()=>Uo(5)),[o]=k(()=>Mr(5)),[n]=k(()=>Ar(5)),[r,s]=k("details"),[i,l]=ir("overview"),[c,d]=k(!1),[u,m]=k(ce.get("help")==="1"),p=a.filter(x=>x.status!=="success").length,b=()=>{d(!0),setTimeout(()=>{d(!1),ge("Up to date.")},700)};return t("div",{className:"space-y-6"},t(ct,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(lr,{on:i,onChange:l,onRefresh:b,busy:c,every:30}),t(H,{icon:"plus"},"New task")),t(je,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(nn,{label:"Progress",value:e.progress,detail:`${te(10,60)} of ${te(61,90)} tasks done`,color:"bg-blue-500"}),t(nn,{label:"Budget used",value:e.budget,detail:`\u20AC${te(2,40)},${te(100,999)} of \u20AC${te(41,60)},000`}),t(nn,{label:"Storage",value:e.storage,detail:`${te(2,40)} GB of 50 GB`}),t(nn,{label:"Happiness",value:e.happiness,detail:`From ${te(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(sr,{className:"xl:col-span-2",value:r,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},r==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Project ID",value:e.id}),t(be,{label:"Owner",value:e.owner,mono:!1}),t(be,{label:"Contact",value:rl(e.owner)}),t(be,{label:"Office",value:e.city,mono:!1}),t(be,{label:"Started",value:e.created,mono:!1}),t(be,{label:"Version",value:_r()})):t("div",{className:"space-y-2"},a.map(x=>t("div",{key:x.name,className:`${Ge} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(D,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},x.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.role))),t(Ae,{status:x.status,label:x.statusLabel}))))),t(de,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},n.map((x,v)=>t("li",{key:v,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},x.who," ",x.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.ago))))))),t(de,{title:"Tasks",subtitle:`${o.filter(x=>x.done).length} of ${o.length} done`,icon:"check",actions:t(H,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,o.map(x=>t("tr",{key:x.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},x.title),t("td",{className:"text-gray-600 dark:text-gray-300"},x.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},x.due),t("td",null,t(Ae,{status:x.status,label:x.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(H,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ba=({title:e,subtitle:a,icon:o,children:n})=>t(de,{title:e,subtitle:a,icon:o},n),ha=({children:e})=>t("div",{className:`${Ge} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),am=()=>{let[e,a]=k("status"),[o]=k(()=>$r());return t(ja,{side:"left",value:e,onChange:a,label:"Server views",actions:t(H,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${te(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${o.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(Xe,{label:"CPU",pct:o.cpu}),t(Xe,{label:"Memory",pct:o.memory}),t(Xe,{label:"Storage",pct:o.storage})),e==="storage"&&t("div",{className:"space-y-3"},o.volumes.map(n=>t("div",{key:n.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,n.name),t("span",null,n.pct,"%")),t(Ht,{value:n.pct/100,tone:n.pct>=90?"bg-red-500":n.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(ha,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(dt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${te(10,99)}`,mono:!0}]})),t(ha,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(dt,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(ha,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(Ae,{status:"error",label:"Storage"})),t(ha,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(Ae,{status:"warning",label:"Network"}))))},om=()=>{let[e,a]=k(!0),[o,n]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(wt,{checked:e,onChange:a},"Email me when a task is done"),t(wt,{checked:o,onChange:n},"Show finished tasks"))},nm=()=>{let[e,a]=k("overview"),[o]=k(Cr),[n]=k(()=>Mr(4)),[r]=k(()=>Uo(3)),s=n.filter(i=>!i.done).length;return t(ja,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:o.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${n.length-s} of ${n.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${r.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Owner",value:o.owner,mono:!1}),t(be,{label:"Project ID",value:o.id}),t(be,{label:"Office",value:o.city,mono:!1}),t(be,{label:"Started",value:o.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(o.progress*100),"%")),t(Ht,{value:o.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},n.map(i=>t(ha,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(Ae,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},r.map(i=>t(ha,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(Ae,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(om,null))},rm={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},sm=()=>{let[e,a]=k("activity"),[o,n]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[r]=k(()=>Ar(4)),[s]=k(()=>te(3,30)),i=rm[e],l=i.find(c=>c.id===o[e])||i[0];return t("div",{className:"space-y-4"},t(Ao,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(ja,{side:"left",value:l.id,onChange:c=>n({...o,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},r.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},rs=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),im=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(ct,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(ba,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check"},"Primary"),t(H,{variant:"secondary",icon:"edit"},"Secondary"),t(H,{variant:"outline",icon:"plus"},"Outline"),t(H,{variant:"ghost",icon:"more"},"Ghost"),t(H,{variant:"success",icon:"success"},"Success"),t(H,{variant:"warning",icon:"warning"},"Warning"),t(H,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{size:"xs",icon:"plus"},"Extra small"),t(H,{size:"sm",icon:"plus"},"Small"),t(H,{size:"md",icon:"plus"},"Medium"),t(H,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{icon:"download"},"Download"),t(H,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(H,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(H,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(H,{disabled:!0,icon:"ban"},"Disabled")))),t(ba,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(Ae,{status:"success",label:"Done"}),t(Ae,{status:"warning",label:"Waiting"}),t(Ae,{status:"error",label:"Overdue"}),t(Ae,{status:"info",label:`v${_r()}`}),t(Ae,{label:"Archived"}))),t(ba,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(dt,{items:[{label:`${te(3,9)} online`,status:"success"},{label:`${te(1,3)} away`,status:"warning"},{label:`${te(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(dt,{joined:!0,items:[{label:`${te(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(dt,{joined:!0,items:[{label:`${(Ze()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${te(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(dt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(ba,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(Xe,{label:"Storage",pct:te(20,60)}),t(Xe,{label:"Budget",pct:te(72,88)}),t(Xe,{label:"Seats",pct:te(91,99)}),t(Xe,{label:"Not measured",pct:null}),t(Xe,{label:"Cores given",pct:te(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(ba,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(ut,{value:e,onChange:a,items:[{id:"all",label:"All",count:te(20,90)},{id:"open",label:"Open",count:te(3,20)},{id:"done",label:"Done",count:te(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(ba,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(qe,{icon:"user"}),t(qe,{icon:"success",tone:"text-green-600"}),t(qe,{icon:"warning",tone:"text-amber-500"}),t(qe,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(be,{label:"Order",value:Bo("ORD")}),t(be,{label:"Customer",value:pt(),mono:!1}),t(be,{label:"City",value:Nr(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(rs,null,"SideTabs on the left, with a count"),t(am,null)),t("div",{className:"space-y-2"},t(rs,null,"Large SideTabs on the right, the names down the tabs"),t(nm,null))),t("div",{className:"space-y-2"},t(rs,null,"PageTabs, with SideTabs as their subtabs"),t(sm,null)))},lm=()=>{let[e,a]=k(()=>il(4)),[o,n]=k(pt),[r,s]=k(!0),[i]=k(()=>Uo(4)),[l,c]=k(()=>[0,2]),[d,u]=k("mentions"),[m,p]=jn(),[b,x]=k("08:30"),[v,f]=k(""),[C,y]=k(45),[O,A]=k(2.4),[E,q]=k("normal"),[J,oe]=k("15");return U(()=>{if(ce.get("open")!=="time")return;let M=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(M)},[]),t("div",{className:"space-y-6"},t(ct,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:we},"Display name"),t("input",{className:Te,value:o,onInput:M=>n(M.currentTarget.value)}),t("p",{className:yt},"This is how others see you.")),t("div",null,t("label",{className:we},"Reminder"),t("select",{className:Te},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(Ut,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(H,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),t(H,{icon:"check",onClick:()=>p(o.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(de,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:we},"Starts at"),t(Ro,{value:b,onChange:x,label:"Starts at"}),t("p",{className:yt},"In steps of 5 minutes.")),t("div",null,t("label",{className:we},"Ends at"),t(Ro,{value:v,onChange:f,step:15,start:"17:00",label:"Ends at"}),t("p",{className:yt},"In steps of 15 minutes, starting at 17:00.")))),t(de,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((M,_)=>t("div",{key:M.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},M.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},M.hint)),t(wt,{label:M.name,checked:M.on,onChange:Q=>a(e.map((R,ee)=>ee===_?{...R,on:Q}:R))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(wt,{checked:r,onChange:s},"Compact rows"),t(wt,{size:"sm",checked:!r,onChange:M=>s(!M)},"Small, for a toolbar")))),t(de,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:we},"Volume"),t(Ua,{value:C,onInput:y,format:M=>`${M} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:we},"Highest clock"),t(Ua,{value:O,min:.8,max:5.2,step:.1,onInput:A,format:M=>`${M.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:yt},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:we},"Notify me from"),t(To,{"aria-label":"Notify me from",value:E,onChange:q,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:we},"Lock name"),t("input",{className:Te,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:we},"Lock after (minutes)"),t(To,{"aria-label":"Lock after",value:J,onChange:oe,items:["1","5","10","15","30","60","120"].map(M=>({id:M,label:`${M} min`}))}))),t("p",{className:yt},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(de,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:we},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map((M,_)=>t("label",{key:M.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(_),onChange:Q=>c(Q.currentTarget.checked?[...l,_]:l.filter(R=>R!==_))}),M.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:we},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([M,_])=>t("label",{key:M,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===M,onChange:()=>u(M)}),_)))))),t(de,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(Do,{label:"Share link:",value:`https://example.com/share/${Sr().slice(0,10)}`}),t(Do,{label:"Sample key:",value:Sr()})))))},cm=["Design","Finance","Marketing","Archive"],dm=(e,a,o)=>[{label:"Open",icon:"external",onClick:()=>ge(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>o(a.includes(e.name)?a.filter(n=>n!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:cm.map(n=>({label:n,onClick:()=>ge(`Moved ${e.name} to ${n}.`)}))},{label:"Copy link",icon:"link",onClick:()=>ge("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>ge(`${e.name} was deleted.`)}],um=()=>{let[e]=k(ll);return U(()=>{let a=ce.get("media");if(!a)return;let o=e.findIndex(n=>n.kind===a);o>=0&&wo(e,o)},[]),t(de,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,o)=>t("button",{key:a.name,type:"button",onClick:()=>wo(e,o),className:`${Ge} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(D,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},pm=()=>{let[e]=k(()=>qa(7)),[a,o]=k([]),[n,r]=k(ce.get("media")?"media":"files");return U(()=>{if(ce.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(ct,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(Ao,{value:n,onChange:r,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),n==="media"?t(um,null):t(de,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(H,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(Ae,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t($o,{items:dm(s,a,o),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(pr,{message:"Loading files\u2026",size:10,className:"py-6"})),t(de,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(Fo,{icon:"file"},"No files in this folder yet."))))},ss=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],mm=({p:e,startOpen:a,onContextMenu:o})=>{let n=W(null);return U(()=>{if(!a)return;let r=setTimeout(()=>{n.current?.querySelector("button[aria-haspopup]")?.click(),ce.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(r)},[]),t(de,{onContextMenu:o},t("div",{className:"flex items-start justify-between gap-3",ref:n},t("div",{className:"flex items-center gap-3 min-w-0"},t(qe,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t($o,{items:ss,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(Ht,{value:e.done/e.total})),t("div",{className:"mt-3"},t(Ae,{status:e.status,label:e.statusLabel})))},gm=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],fm=()=>{let[e]=k(()=>sl(6)),[a,o]=k(()=>ce.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:ss}:null),n=(s,i)=>{s.preventDefault(),s.stopPropagation(),o({x:s.clientX,y:s.clientY,title:i.name,items:ss})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),o({x:s.clientX,y:s.clientY,items:gm}))}},t(ct,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(mm,{key:s.name,p:s,startOpen:i===1&&ce.get("menu")==="1",onContextMenu:l=>n(l,s)}))),t(jt,{menu:a,onClose:()=>o(null)}))},bm=()=>{let[e,a]=k(ce.get("widget")==="1"),[o,n]=k(null);return xr(async()=>{e&&n(r=>$r(r))},2e3,e,e),t(gr,{title:"Host",open:e,onOpenChange:a,loading:!o,badge:o&&{text:`${o.temp}\xB0C`,title:"CPU package"},rings:o?[{label:"CPU",pct:o.cpu},{label:"Memory",pct:o.memory},{label:"Storage",pct:o.storage}]:[],rates:o?[{label:"Network",items:[{key:"\u2193",value:o.rx,tone:"bg-blue-500"},{key:"\u2191",value:o.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:o.read,tone:"bg-green-500"},{key:"Write",value:o.write,tone:"bg-amber-500"}]}]:[],bars:o?o.volumes.map(r=>({label:r.name,pct:r.pct,detail:`${mr(r.free)} free`})):[]})},hm=e=>{let a=Date.now();return async()=>{let o=Date.now()-a;return o<3e3||e!=="shutdown"&&o>9e3}},xm=({initial:e})=>{let[a,o]=k(e),[n,r]=k(()=>ce.get("restart")?ce.get("restart"):null),[s,i]=k(["info","success","warning","error"]),l=`Project ${kr()}`,c=qa(1)[0].name,[d]=k(()=>qa(9).concat(qa(9)).map((m,p)=>`${p+1}. ${m.name}`));U(()=>{if(ce.get("toast")!=="1")return;let m=setTimeout(()=>ge(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${pt()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${te(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(ct,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(de,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"expand",onClick:()=>o("info")},"Open a dialog"),t(H,{variant:"danger",icon:"trash",onClick:()=>o("confirm")},"Ask to confirm"),t(H,{variant:"success",icon:"success",onClick:()=>o("success")},"Show success"),t(H,{variant:"secondary",icon:"list",onClick:()=>o("list")},"A dialog with a list"))),t(de,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check",onClick:()=>ge("Saved.")},"Save"),t(H,{variant:"secondary",icon:"info",onClick:()=>ge(`${te(2,9)} files synced.`,"info")},"A neutral note"))),t(de,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"refresh",onClick:()=>o("restart")},"Restart the server"),t(H,{variant:"danger",icon:"power",onClick:()=>o("shutdown")},"Shut down"))),t(de,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(Ut,{key:m,tone:m,onClose:()=>i(s.filter(p=>p!==m))},u[m])),!s.length&&t(H,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(de,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(be,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(be,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(be,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(be,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(be,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(be,{label:"no state",value:"A reading that is fine",mono:!1}))),t(je,{isOpen:a==="info",onClose:()=>o(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Owner",value:pt(),mono:!1}),t(be,{label:"Project ID",value:Bo("PRJ",4)}))),t(je,{isOpen:a==="confirm",onClose:()=>o(null),title:"Delete this file?",size:"sm",onConfirm:()=>o("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(je,{isOpen:a==="list",onClose:()=>o(null),title:"Pick a file",onConfirm:()=>{o(null),ge("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Ge} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(je,{isOpen:a==="restart"||a==="shutdown",onClose:()=>o(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{r(a),o(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),n&&t(rr,{kind:n,check:hm(n),onBack:()=>{r(null),ge("The server is back.")}}),t(je,{isOpen:a==="success",onClose:()=>o(null),type:"success",title:"Done",message:"The file was deleted."}))},vm=()=>t("div",{className:"space-y-6"},t(ct,{icon:"layers",title:"Icons",subtitle:`${Object.keys(Be).length} line icons, by name: <Icon icon="refresh" />`}),t(de,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(Be).map(e=>t("div",{key:e,className:`${Ge} flex flex-col items-center gap-1.5 py-3 px-1`},t(D,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),wm=()=>t("div",{className:"space-y-6"},t(ct,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(de,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(de,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(Bt,null))),ym={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(Ht,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},oc=()=>{},km=()=>t(de,null,t(Fo,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(H,{icon:"maximize",onClick:()=>oc()},"Open the page builder"))),Ya={overview:tm,components:im,forms:lm,tables:pm,menus:fm,dialogs:xm,icons:vm,builder:km,about:wm},Nm=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),_m=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),Sm=e=>{let a=Ya[e];return a?t(a,null):null},Cm=()=>{let e=fr({menuKey:"menuStyle"}),a=br(),o=hr(),n=W(null);U(()=>{let d=(ce.get("windows")||"").split(",").filter(m=>Ya[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>n.current?.(m))},50);return()=>clearTimeout(u)},[]),or();let[r,s]=k(ce.get("page")==="builder");oc=()=>s(!0);let[i,l]=k(Ya[ce.get("page")]&&ce.get("page")!=="builder"?ce.get("page"):"overview"),c=Ya[i];return U(()=>{let d=ce.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),r?t(ac,{theme:e,onExit:()=>s(!1)}):t(nr,{logo:Nm,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${wr}`,theme:e,wallpaper:a,layout:o,renderPage:Sm,desktop:{logo:_m,openRef:n,initialApp:ce.has("windows")?null:i},account:ce.get("account")==="0"?void 0:ym,nav:Zp,active:i,onSelect:d=>{d==="builder"&&o.current!=="desktop"?s(!0):Ya[d]&&l(d)}},t(c,{initial:ce.get("modal")}),ce.get("widget")!=="0"&&t(bm,null))};Pt(t(Cm,null),document.getElementById("app"));})();
