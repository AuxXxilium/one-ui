(()=>{var ka,re,ks,vc,St,vs,Ns,_s,gn,io,ya,Ss,xn,fn,bn,Cs,lo={},co=[],yc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Na=Array.isArray;function it(e,a){for(var o in a)e[o]=a[o];return e}function vn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,o){var n,r,s,i={};for(s in a)s=="key"?n=a[s]:s=="ref"?r=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?ka.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return wa(e,i,n,r,null)}function wa(e,a,o,n,r){var s={type:e,props:a,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++ks,__i:-1,__u:0};return r==null&&re.vnode!=null&&re.vnode(s),s}function y(e){return e.children}function at(e,a){this.props=e,this.context=a}function Ot(e,a){if(a==null)return e.__?Ot(e.__,e.__i+1):null;for(var o;a<e.__k.length;a++)if((o=e.__k[a])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?Ot(e):null}function wc(e){if(e.__P&&e.__d){var a=e.__v,o=a.__e,n=[],r=[],s=it({},a);s.__v=a.__v+1,re.vnode&&re.vnode(s),yn(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[o]:null,n,o??Ot(a),!!(32&a.__u),r),s.__v=a.__v,s.__.__k[s.__i]=s,Es(n,s,r),a.__e=a.__=null,s.__e!=o&&Ms(s)}}function Ms(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),Ms(e)}function hn(e){(!e.__d&&(e.__d=!0)&&St.push(e)&&!uo.__r++||vs!=re.debounceRendering)&&((vs=re.debounceRendering)||Ns)(uo)}function uo(){try{for(var e,a=1;St.length;)St.length>a&&St.sort(_s),e=St.shift(),a=St.length,wc(e)}finally{St.length=uo.__r=0}}function $s(e,a,o,n,r,s,i,l,c,d,u){var m,p,b,x,v,f,_=n&&n.__k||co,k=a.length;for(c=kc(o,a,_,c,k),m=0;m<k;m++)(b=o.__k[m])!=null&&(p=b.__i!=-1&&_[b.__i]||lo,b.__i=m,f=yn(e,b,p,r,s,i,l,c,d,u),x=b.__e,b.ref&&p.ref!=b.ref&&(p.ref&&wn(p.ref,null,b),u.push(b.ref,b.__c||x,b)),v==null&&x!=null&&(v=x),4&b.__u?(c=As(b,c,e),p.__e&&(p.__e=null)):typeof b.type=="function"&&f!==void 0?c=f:x&&(c=x.nextSibling),b.__u&=-7);return o.__e=v,c}function kc(e,a,o,n,r){var s,i,l,c,d,u=o.length,m=u,p=0;for(e.__k=new Array(r),s=0;s<r;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=wa(null,i,null,null,null):Na(i)?i=e.__k[s]=wa(y,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=wa(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+p,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=Nc(i,o,c,m))!=-1&&(m--,(l=o[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(r>u?p--:r<u&&p++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?p--:d==c+1?p++:(d>c?p--:p++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<u;s++)(l=o[s])!=null&&!(2&l.__u)&&(l.__e==n&&(n=Ot(l)),Os(l,l));return n}function As(e,a,o){var n,r;if(typeof e.type=="function"){for(n=e.__k,r=0;n&&r<n.length;r++)n[r]&&(n[r].__=e,a=As(n[r],a,o));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=Ot(e)),a=o.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function Ct(e,a){return a=a||[],e==null||typeof e=="boolean"||(Na(e)?e.some(function(o){Ct(o,a)}):a.push(e)),a}function Nc(e,a,o,n){var r,s,i,l=e.key,c=e.type,d=a[o],u=d!=null&&(2&d.__u)==0;if(d===null&&l==null||u&&l==d.key&&c==d.type)return o;if(n>(u?1:0)){for(r=o-1,s=o+1;r>=0||s<a.length;)if((d=a[i=r>=0?r--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function ys(e,a,o){a[0]=="-"?e.setProperty(a,o??""):e[a]=o==null?"":typeof o!="number"||yc.test(a)?o:o+"px"}function so(e,a,o,n,r){var s,i;e:if(a=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(a in n)o&&a in o||ys(e.style,a,"");if(o)for(a in o)n&&o[a]==n[a]||ys(e.style,a,o[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(Ss,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=o,o?n?o[ya]=n[ya]:(o[ya]=xn,e.addEventListener(a,s?bn:fn,s)):e.removeEventListener(a,s?bn:fn,s);else{if(r=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&o==1?"":o))}}function ws(e){return function(a){if(this.l){var o=this.l[a.type+e];if(a[io]==null)a[io]=xn++;else if(a[io]<o[ya])return;return o(re.event?re.event(a):a)}}}function yn(e,a,o,n,r,s,i,l,c,d){var u,m,p,b,x,v,f,_,k,A,$,E,V,J,ne,C,W=a.type;if(a.constructor!==void 0)return null;128&o.__u&&(c=!!(32&o.__u),s=[l=a.__e=o.__e]),(u=re.__b)&&u(a);e:if(typeof W=="function"){m=i.length;try{if(k=a.props,A=W.prototype&&W.prototype.render,$=(u=W.contextType)&&n[u.__c],E=u?$?$.props.value:u.__:n,o.__c?_=(p=a.__c=o.__c).__=p.__E:(A?a.__c=p=new W(k,E):(a.__c=p=new at(k,E),p.constructor=W,p.render=Sc),$&&$.sub(p),p.state||(p.state={}),p.__n=n,b=p.__d=!0,p.__h=[],p._sb=[]),A&&p.__s==null&&(p.__s=p.state),A&&W.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=it({},p.__s)),it(p.__s,W.getDerivedStateFromProps(k,p.__s))),x=p.props,v=p.state,p.__v=a,b)A&&W.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),A&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(A&&W.getDerivedStateFromProps==null&&k!==x&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(k,E),a.__v==o.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(k,p.__s,E)===!1){a.__v!=o.__v&&(p.props=k,p.state=p.__s,p.__d=!1),a.__e=o.__e,a.__k=o.__k,a.__k.some(function(T){T&&(T.__=a)}),co.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&i.push(p),l=Ot(o);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(k,p.__s,E),A&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(x,v,f)})}if(p.context=E,p.props=k,p.__P=e,p.__e=!1,V=re.__r,J=0,A)p.state=p.__s,p.__d=!1,V&&V(a),u=p.render(p.props,p.state,p.context),co.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,V&&V(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++J<25);p.state=p.__s,p.getChildContext!=null&&(n=it(it({},n),p.getChildContext())),A&&!b&&p.getSnapshotBeforeUpdate!=null&&(f=p.getSnapshotBeforeUpdate(x,v)),ne=u!=null&&u.type===y&&u.key==null?Ls(u.props.children):u,l=$s(e,Na(ne)?ne:[ne],a,o,n,r,s,i,l,c,d),p.base=a.__e,a.__u&=-161,p.__h.length&&i.push(p),_&&(p.__E=p.__=null)}catch(T){if(i.length=m,a.__v=null,c||s!=null){if(T.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for(C=s.length;C--;)vn(s[C])}else a.__e=o.__e;a.__k==null&&(a.__k=o.__k||[]),T.then||Ts(a),re.__e(T,a,o)}}else s==null&&a.__v==o.__v?(a.__k=o.__k,a.__e=o.__e):l=a.__e=_c(o.__e,a,o,n,r,s,i,c,d);return(u=re.diffed)&&u(a),128&a.__u?void 0:l}function Ts(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ts))}function Es(e,a,o){for(var n=0;n<o.length;n++)wn(o[n],o[++n],o[++n]);re.__c&&re.__c(a,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){re.__e(s,r.__v)}})}function Ls(e){return typeof e!="object"||e==null||e.__b>0?e:Na(e)?e.map(Ls):e.constructor!==void 0?null:it({},e)}function _c(e,a,o,n,r,s,i,l,c){var d,u,m,p,b,x,v,f=o.props||lo,_=a.props,k=a.type;if(k=="svg"?r="http://www.w3.org/2000/svg":k=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((b=s[d])&&"setAttribute"in b==!!k&&(k?b.localName==k:b.nodeType==3)){e=b,s[d]=null;break}}if(e==null){if(k==null)return document.createTextNode(_);e=document.createElementNS(r,k,_.is&&_),l&&(re.__m&&re.__m(a,s),l=!1),s=null}if(k==null)f===_||l&&e.data==_||(e.data=_);else{if(s=k=="textarea"&&_.defaultValue!=null?null:s&&ka.call(e.childNodes),!l&&s!=null)for(f={},d=0;d<e.attributes.length;d++)f[(b=e.attributes[d]).name]=b.value;for(d in f)b=f[d],d=="dangerouslySetInnerHTML"?m=b:d=="children"||d in _||d=="value"&&"defaultValue"in _||d=="checked"&&"defaultChecked"in _||so(e,d,null,b,r);for(d in _)b=_[d],d=="children"?p=b:d=="dangerouslySetInnerHTML"?u=b:d=="value"?x=b:d=="checked"?v=b:l&&typeof b!="function"||f[d]===b||so(e,d,b,f[d],r);if(u)l||m&&(u.__html==m.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),a.__k=[];else if(m&&(e.innerHTML=""),$s(a.type=="template"?e.content:e,Na(p)?p:[p],a,o,n,k=="foreignObject"?"http://www.w3.org/1999/xhtml":r,s,i,s?s[0]:o.__k&&Ot(o,0),l,c),s!=null)for(d=s.length;d--;)vn(s[d]);l&&k!="textarea"||(d="value",k=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[d]||k=="progress"&&!x||k=="option"&&x!=f[d])&&so(e,d,x,f[d],r),d="checked",v!=null&&v!=e[d]&&so(e,d,v,f[d],r))}return e}function wn(e,a,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&a==null||(e.__u=e(a))}else e.current=a}catch(r){re.__e(r,o)}}function Os(e,a,o){var n,r;if(re.unmount&&re.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||wn(n,null,a)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){re.__e(s,a)}n.base=n.__P=n.__n=null}if(n=e.__k)for(r=0;r<n.length;r++)n[r]&&Os(n[r],a,o||typeof e.type!="function");o||vn(e.__e),e.__c=e.__=e.__e=void 0}function Sc(e,a,o){return this.constructor(e,o)}function Pt(e,a,o){var n,r,s,i;a==document&&(a=document.documentElement),re.__&&re.__(e,a),r=(n=typeof o=="function")?null:o&&o.__k||a.__k,s=[],i=[],yn(a,e=(!n&&o||a).__k=t(y,null,[e]),r||lo,lo,a.namespaceURI,!n&&o?[o]:r?null:a.firstChild?ka.call(a.childNodes):null,s,!n&&o?o:r?r.__e:a.firstChild,n,i),Es(s,e,i),e.props.children=null}function kn(e,a,o){var n,r,s,i,l=it({},e.props);for(s in e.type&&e.type.defaultProps&&(i=e.type.defaultProps),a)s=="key"?n=a[s]:s=="ref"?r=a[s]:l[s]=a[s]===void 0&&i!=null?i[s]:a[s];return arguments.length>2&&(l.children=arguments.length>3?ka.call(arguments,2):o),wa(e.type,l,n||e.key,r||e.ref,null)}function xt(e){function a(o){var n,r;return this.getChildContext||(n=new Set,(r={})[a.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&n.forEach(function(i){i.__e=!0,hn(i)})},this.sub=function(s){n.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){n&&n.delete(s),i&&i.call(s)}}),o.children}return a.__c="__cC"+Cs++,a.__=e,a.Provider=a.__l=(a.Consumer=function(o,n){return o.children(n)}).contextType=a,a}ka=co.slice,re={__e:function(e,a,o,n){for(var r,s,i;a=a.__;)if((r=a.__c)&&!r.__)try{if((s=r.constructor)&&s.getDerivedStateFromError!=null&&(r.setState(s.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,n||{}),i=r.__d),i)return r.__E=r}catch(l){e=l}throw e}},ks=0,vc=function(e){return e!=null&&e.constructor===void 0},at.prototype.setState=function(e,a){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=it({},this.state),typeof e=="function"&&(e=e(it({},o),this.props)),e&&it(o,e),e!=null&&this.__v&&(a&&this._sb.push(a),hn(this))},at.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),hn(this))},at.prototype.render=y,St=[],Ns=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,_s=function(e,a){return e.__v.__b-a.__v.__b},uo.__r=0,gn=Math.random().toString(8),io="__d"+gn,ya="__a"+gn,Ss=/(PointerCapture)$|Capture$/i,xn=0,fn=ws(!1),bn=ws(!0),Cs=0;var Dt,me,Nn,Ps,_a=0,Us=[],ye=re,Ds=ye.__b,Rs=ye.__r,Is=ye.diffed,Fs=ye.__c,zs=ye.unmount,Bs=ye.__;function Sa(e,a){ye.__h&&ye.__h(me,e,_a||a),_a=0;var o=me.__H||(me.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function w(e){return _a=1,Hs(Ws,e)}function Hs(e,a,o){var n=Sa(Dt++,2);if(n.t=e,!n.__c&&(n.__=[o?o(a):Ws(void 0,a),function(l){var c=n.__N?n.__N[0]:n.__[0],d=n.t(c,l);c!==d&&(n.__N=[d,n.__[1]],n.__c.setState({}))}],n.__c=me,!me.__f)){var r=function(l,c,d){if(!n.__c.__H)return!0;var u=!1,m=n.__c.props!==l;if(n.__c.__H.__.some(function(b){if(b.__N){u=!0;var x=b.__[0];b.__=b.__N,b.__N=void 0,x!==b.__[0]&&(m=!0)}}),s){var p=s.call(this,l,c,d);return u?p||m:p}return!u||m};me.__f=!0;var s=me.shouldComponentUpdate,i=me.componentWillUpdate;me.componentWillUpdate=function(l,c,d){if(this.__e){var u=s;s=void 0,r(l,c,d),s=u}i&&i.call(this,l,c,d)},me.shouldComponentUpdate=r}return n.__N||n.__}function B(e,a){var o=Sa(Dt++,3);!ye.__s&&Sn(o.__H,a)&&(o.__=e,o.u=a,me.__H.__h.push(o))}function Ee(e,a){var o=Sa(Dt++,4);!ye.__s&&Sn(o.__H,a)&&(o.__=e,o.u=a,me.__h.push(o))}function U(e){return _a=5,Ca(function(){return{current:e}},[])}function Ca(e,a){var o=Sa(Dt++,7);return Sn(o.__H,a)&&(o.__=e(),o.__H=a,o.__h=e),o.__}function vt(e,a){return _a=8,Ca(function(){return e},a)}function oa(e){var a=me.context[e.__c],o=Sa(Dt++,9);return o.c=e,a?(o.__==null&&(o.__=!0,a.sub(me)),a.props.value):e.__}function Cc(){for(var e;e=Us.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(po),a.__h.some(_n),a.__h=[]}catch(o){a.__h=[],ye.__e(o,e.__v)}}}ye.__b=function(e){me=null,Ds&&Ds(e)},ye.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),Bs&&Bs(e,a)},ye.__r=function(e){Rs&&Rs(e),Dt=0;var a=(me=e.__c).__H;a&&(Nn===me?(a.__h=[],me.__h=[],a.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(a.__h.some(po),a.__h.some(_n),a.__h=[],Dt=0)),Nn=me},ye.diffed=function(e){Is&&Is(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(Us.push(a)!==1&&Ps===ye.requestAnimationFrame||((Ps=ye.requestAnimationFrame)||Mc)(Cc)),a.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),Nn=me=null},ye.__c=function(e,a){a.some(function(o){try{o.__h.some(po),o.__h=o.__h.filter(function(n){return!n.__||_n(n)})}catch(n){a.some(function(r){r.__h&&(r.__h=[])}),a=[],ye.__e(n,o.__v)}}),Fs&&Fs(e,a)},ye.unmount=function(e){zs&&zs(e);var a,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{po(n)}catch(r){a=r}}),o.__H=void 0,a&&ye.__e(a,o.__v))};var js=typeof requestAnimationFrame=="function";function Mc(e){var a,o=function(){clearTimeout(n),js&&cancelAnimationFrame(a),setTimeout(e)},n=setTimeout(o,35);js&&(a=requestAnimationFrame(o))}function po(e){var a=me,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),me=a}function _n(e){var a=me;e.__c=e.__(),me=a}function Sn(e,a){return!e||e.length!==a.length||a.some(function(o,n){return o!==e[n]})}function Ws(e,a){return typeof a=="function"?a(e):a}var je={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(y,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(y,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(y,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(y,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:t(y,null,t("path",{d:"M4 20h16"}),t("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:t(y,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(y,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(y,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(y,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(y,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(y,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(y,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(y,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(y,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(y,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(y,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(y,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(y,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(y,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(y,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(y,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(y,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(y,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(y,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(y,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(y,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(y,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(y,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(y,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(y,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(y,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(y,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(y,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(y,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(y,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(y,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(y,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(y,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(y,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(y,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(y,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(y,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(y,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(y,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(y,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(y,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(y,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(y,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(y,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(y,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(y,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(y,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(y,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(y,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(y,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(y,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(y,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(y,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(y,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(y,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(y,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(y,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(y,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(y,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(y,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(y,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(y,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(y,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(y,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(y,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(y,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(y,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(y,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(y,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(y,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:t(y,null,t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),t("path",{d:"M9 12l2 2 4-4"})),sparkles:t(y,null,t("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),t("path",{d:"M19 3v4M17 5h4"}),t("path",{d:"M19 17v4M17 19h4"})),smartphone:t(y,null,t("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),t("path",{d:"M11 18h2"})),chat:t(y,null,t("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),t("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:t(y,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),filePen:t(y,null,t("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:t(y,null,t("path",{d:"M6 11h4"}),t("path",{d:"M8 9v4"}),t("path",{d:"M15 12h.01"}),t("path",{d:"M18 10h.01"}),t("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:t(y,null,t("circle",{cx:"6",cy:"6",r:"2.5"}),t("circle",{cx:"6",cy:"18",r:"2.5"}),t("circle",{cx:"18",cy:"8",r:"2.5"}),t("path",{d:"M6 8.5v7"}),t("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:t(y,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),t("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:t(y,null,t("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"}),t("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folderShare:t(y,null,t("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),t("path",{d:"M12 15v3"}),t("circle",{cx:"12",cy:"20",r:"2"}),t("path",{d:"M3 20h7M14 20h7"})),sync:t(y,null,t("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),t("path",{d:"M4 4v5h5"}),t("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),t("path",{d:"M20 20v-5h-5"})),tv:t(y,null,t("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),t("path",{d:"M17 2l-5 5-5-5"})),battery:t(y,null,t("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),t("path",{d:"M22 11v2"}),t("path",{d:"M6 11v2M10 11v2"})),eye:t(y,null,t("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),t("circle",{cx:"12",cy:"12",r:"3"})),mail:t(y,null,t("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),t("path",{d:"M3 7l9 6 9-6"})),wifi:t(y,null,t("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),t("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),t("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),t("circle",{cx:"12",cy:"19",r:"1"}))},O=({icon:e,size:a=16,className:o})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:o},typeof e=="string"?je[e]:e),Ve=({icon:e,tone:a,spin:o=!1,className:n=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${n}`},t(O,{icon:e,size:18,className:o?"animate-spin":void 0}));var na="blue",qs="26 26 26",Mt=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:qs,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:qs,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Gs={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},mo=e=>Mt.find(a=>a.id===e),Rt=e=>`rgb(${e.shades[e.swatch||600]})`;function Ma(e,a=na,o=typeof document>"u"?null:document.documentElement){if(!o)return;let n=mo(e)||mo(a)||mo(na);Object.keys(n.shades).forEach(i=>{o.style.setProperty(`--accent-${i}`,n.shades[i])}),o.style.setProperty("--accent-on",n.on||"255 255 255");let r=`rgb(${(n.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;o.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${r}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),o.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${r}'/>`))}function Cn(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function Mn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}var go=[{id:"one",label:"One UI"},{id:"corner",label:"Corner"},{id:"simple",label:"Simple"}],$a="one",Vs=(e,a=$a)=>go.some(o=>o.id===e)?e:a;function $n(e){typeof document>"u"||document.documentElement.setAttribute("data-menu",Vs(e))}function An(e="menuStyle",a=$a){try{return Vs(localStorage.getItem(e),a)}catch{return a}}var Aa=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],ot=e=>Aa.indexOf(e)!==-1?`oui-tone-${e}`:"";function Tn(e="accentColor",a=na){try{let o=localStorage.getItem(e);if(o&&Gs[o]&&(o=Gs[o]),o&&mo(o))return o}catch{}return a}function En(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function Ln(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function Ie(e,a){try{localStorage.setItem(e,String(a))}catch{}}var $c=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},ra=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Ta=(e,a,o)=>e&&e[o]||Aa[(o?a.indexOf(o)+1:0)%Aa.length],Ac={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},On=({item:e})=>{let a=ra(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((o,n)=>t("span",{key:n,title:o.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Ac[o.tone]||"bg-blue-600 text-on-accent"}`},o.n>99?"99+":o.n))):null},Tc="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",Ec=({items:e,active:a,onSelect:o,open:n=!0,storageKey:r="sidebarCollapsedSections",footer:s,mark:i="tile",tones:l})=>{let[c,d]=w(()=>$c(r)),u=vt(f=>{d(_=>{let k=new Set(_);k.has(f)?k.delete(f):k.add(f);try{localStorage.setItem(r,JSON.stringify([...k]))}catch{}return k})},[r]),m=e.filter(f=>!f.section),p=[...new Set(e.filter(f=>f.section).map(f=>f.section))],b=f=>`oui-side-row ${f?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${f?i==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${i==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${n?"":"justify-center"}`,x=f=>t("span",{className:`w-2.5 h-2.5 rounded-full ${f.some(_=>_.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),v=f=>{let _=!f.href&&f.id===a,k=ra(f),A=t(y,null,t("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${_?i==="corner"?"text-blue-600 dark:text-blue-400":Tc:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(O,{icon:f.icon,size:20}),!n&&k.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},x(k))),n&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${_?"font-semibold":"font-medium"}`},f.label),t(On,{item:f}),f.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return f.href?t("a",{key:f.id,href:f.href,target:"_blank",rel:"noopener noreferrer",title:n?void 0:f.label,className:b(!1)},A):t("button",{key:f.id,type:"button",onClick:()=>o(f.id),title:n?void 0:f.label,"aria-current":_?"page":void 0,className:b(_)},A)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${n?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&t("div",{className:`oui-side-group space-y-0.5 pb-2 ${ot(Ta(l,p,""))}`},m.map(v)),p.map(f=>{let _=e.filter(E=>E.section===f),k=_.some(E=>E.id===a),A=n&&c.has(f)&&!k,$=`sidebar-section-${f.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:f,className:"pt-2"},n?t("button",{type:"button",onClick:()=>u(f),"aria-expanded":!A,"aria-controls":$,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(O,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${A?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},f),A&&_.some(E=>ra(E).length)&&x(_.flatMap(ra)),A&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},_.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!A&&t("div",{id:$,className:`oui-side-group space-y-0.5 ${ot(Ta(l,p,f))}`},_.map(v)))})),n&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Ks=Ec;var ho=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}},be=e=>Math.round(e*10)/10,Lc=e=>{let a=`M${be(e[0][0])} ${be(e[0][1])}`;for(let n=1;n<e.length-1;n+=1){let r=(e[n][0]+e[n+1][0])/2,s=(e[n][1]+e[n+1][1])/2;a+=` Q${be(e[n][0])} ${be(e[n][1])} ${be(r)} ${be(s)}`}let o=e[e.length-1];return`${a} L${be(o[0])} ${be(o[1])}`},Dn=e=>`${e} L1620 1020 L-20 1020 Z`,It=(e,a,o,n=.55,r=7)=>{let s=ho(e),i=1<<r,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let b=c/2;for(let x=b;x<i;x+=c)l[x]=(l[x-b]+l[x+b])/2+(s()-.5)*d;d*=n,c=b}let u=Math.min(...l),m=Math.max(...l),p=l.map((b,x)=>[x/i*1640-20,a-(b-u)/(m-u||1)*o]);return Dn(`M${p.map(b=>`${be(b[0])} ${be(b[1])}`).join(" L")}`)},Ys=(e,a,o,n,r=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/o*Math.PI*2+n)+r*Math.sin(d/s*Math.PI*2+n*1.7)])}return Lc(l)},Oc=(e,a,o,n="#fff")=>{let r=ho(e),s="";for(let i=0;i<a;i+=1){let l=r()>.92;s+=`<circle cx="${be(r()*1600)}" cy="${be(r()*o)}" r="${l?1.6:be(.5+r()*.7)}" fill="${n}" opacity="${be(.3+r()*.6)}"/>`}return s},Pa=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,Ft=(e,a,o=0,n=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${o}" y2="${n}">${a.map(([r,s,i=1])=>`<stop offset="${r}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,La=(e,a,o=.5,n=.5,r=.5)=>`<radialGradient id="${e}" cx="${o}" cy="${n}" r="${r}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,fo=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,Pc=()=>{let e=ho(5),a=(n,r,s,i,l)=>r+s*Math.sin(n/i*Math.PI*2+l)+s*.4*Math.sin(n/(i*.43)*Math.PI*2+l*1.7),o=(n,r,s,i,l,c,d)=>{let u="";for(let m=-20;m<1620;m+=d){let p=a(m,n,r,s,i),b=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);u+=`<rect x="${be(m)}" y="${be(p-b)}" width="${be(d*.9)}" height="${be(b)}" fill="url(#${l})" opacity="${be(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return Pa(`<rect width="1600" height="1000" fill="url(#sky)"/>${Oc(7,190,700)}<g opacity="0.45">${o(300,50,1300,2.4,"gv",220,9)}</g>`+o(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${It(11,860,150,.5)}" fill="#060c18"/><path d="${It(12,940,90,.6)}" fill="#010308"/>`,Ft("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Ft("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Ft("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+La("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+fo("wide",14)+fo("fine",2))},Dc=()=>Pa(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${It(21,640,230,.52)}" fill="#a05a8c"/><path d="${It(22,720,210,.55)}" fill="#76406f"/><path d="${It(23,810,190,.55)}" fill="#4d2a5a"/><path d="${It(24,900,160,.6)}" fill="#2a1838"/><path d="${It(25,980,110,.6)}" fill="#160c20"/>`,Ft("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+La("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Rc=()=>{let e=(a,o,n,r,s,i=1)=>`<path d="${Dn(Ys(a,o,n,r,o*.35,n*.37))}" fill="${s}" opacity="${i}"/>`;return Pa('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),Ft("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Ic=()=>{let e=(a,o,n,r,s)=>`<path d="${Dn(Ys(a,o,n,r,o*.25,n*.5,30))}" fill="${s}"/>`;return Pa('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),Ft("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+La("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Fc=()=>{let e=ho(31),a=r=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=r?8+e()*16:1+e()*2.6;return`<circle cx="${be(e()*1600)}" cy="${be(i)}" r="${be(d)}" fill="${c}" opacity="${be((r?.18:.35)+(1-s)*.55)}"/>`},o="",n="";for(let r=0;r<26;r+=1)o+=a(!0);for(let r=0;r<260;r+=1)n+=a(!1);return Pa(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${o}</g><g filter="url(#halo)">${n}</g>${n}`,Ft("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+La("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+La("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+fo("bokeh",9)+fo("halo",4))},zc=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,Ea=e=>({backgroundImage:zc(e()),backgroundSize:"cover",backgroundPosition:"center"}),Pn=null,Bc=()=>(Pn||(Pn={aurora:Ea(Pc),mountains:Ea(Dc),waves:Ea(Rc),dunes:Ea(Ic),embers:Ea(Fc)}),Pn),bo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Js=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Bc()[e.drawn]}:e,xo=()=>bo.map(Js),jc=bo.map(e=>e.id),Oa="wash",vo=(e,a,o="Your picture")=>e==="custom"&&a?{id:"custom",label:o,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Js(bo.find(n=>n.id===e)||bo[0]),Xs=e=>new Promise((a,o)=>{if(!e||!/^image\//.test(e.type)){o(new Error("That is not a picture."));return}let n=URL.createObjectURL(e),r=new Image;r.onload=()=>{try{let s=Math.min(1,2560/r.naturalWidth,1600/r.naturalHeight),i=Math.max(1,Math.round(r.naturalWidth*s)),l=Math.max(1,Math.round(r.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(r,0,0,i,l);let u=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,p=0;for(let b=0;b<u.length;b+=4*16)m+=.2126*u[b]+.7152*u[b+1]+.0722*u[b+2],p+=1;a({url:c.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(s){o(s)}finally{URL.revokeObjectURL(n)}},r.onerror=()=>{URL.revokeObjectURL(n),o(new Error("The picture could not be read."))},r.src=n}),Zs=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||jc.indexOf(a)!==-1?a:Oa}catch{return Oa}},Qs=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let o=JSON.parse(a);return o&&typeof o.url=="string"&&o.url.startsWith("data:image/")?{url:o.url,dark:!!o.dark}:null}catch{return null}},Rn=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var sa=({active:e,onClick:a,icon:o,label:n,disabled:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:r,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(O,{icon:o,size:16}),n),In=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),ei=({label:e,active:a,onClick:o,className:n="",style:r,t:s=i=>i})=>t("button",{type:"button",onClick:o,title:e,"aria-label":`${s("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${n} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:r}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),Uc=({active:e,onClick:a,label:o})=>t("button",{type:"button",onClick:a,"aria-pressed":e,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},o),yo=({dark:e,setDark:a,accent:o,setAccent:n,glass:r,setGlass:s,menu:i,setMenu:l,presets:c=Mt,layout:d,wallpaper:u,onDone:m,t:p=b=>b})=>t(y,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(sa,{active:!e,onClick:()=>a(!1),icon:"sun",label:p("Light")}),t(sa,{active:e,onClick:()=>a(!0),icon:"moon",label:p("Dark")})),s&&t(y,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(sa,{active:!r,onClick:()=>s(!1),icon:"stop",label:p("Solid")}),t(sa,{active:r,onClick:()=>s(!0),icon:"layers",label:p("Glass")}))),l&&t(y,null,t(In,null,p("Menu")),t("div",{className:"grid grid-cols-3 gap-1"},go.map(b=>t(Uc,{key:b.id,active:i===b.id,onClick:()=>l(b.id),label:p(b.label)})))),d&&t(y,null,t(In,null,p("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(sa,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:p("Classic")}),t(sa,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:p("Desktop")})),!d.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},p("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},p("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},c.map(b=>{let x=b.id===o;return t("button",{key:b.id,type:"button",onClick:()=>n(b.id),title:p(b.label),"aria-label":p(b.label),"aria-pressed":x,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${x?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Rt(b)}})})),u&&t(y,null,t(In,null,p("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},xo().map(b=>t(ei,{key:b.id,label:p(b.label),t:p,active:u.id===b.id,onClick:()=>u.set(b.id),className:b.className,style:b.style})),u.custom&&t(ei,{label:u.customLabel||p("Your picture"),t:p,active:u.id==="custom",onClick:()=>u.set("custom"),style:{backgroundImage:`url("${u.custom.url}")`}}),t("button",{type:"button",onClick:()=>{m&&m(),u.choose()},title:p("Choose a picture from this computer"),"aria-label":p("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(O,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},p("Your own\u2026")))),u.custom&&t("button",{type:"button",onClick:u.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(O,{icon:"trash",size:14}),p("Remove your picture")))),Hc=e=>{let{dark:a}=e,o=e.t||(i=>i),[n,r]=w(!1),s=U(null);return B(()=>{if(!n)return;let i=c=>{s.current&&!s.current.contains(c.target)&&r(!1)},l=c=>{c.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",i),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",l)}},[n]),t("div",{className:"relative",ref:s},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":o("Appearance"),"aria-haspopup":"true","aria-expanded":n,title:o("Appearance")},t(O,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":o("Appearance")},t(yo,{...e,onDone:()=>r(!1)})))},ia=Hc;var zt=(e,a,o)=>{B(()=>{if(!e)return;let n=s=>{o.some(i=>i.current&&i.current.contains(s.target))||a(!1)},r=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",n),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",n),document.removeEventListener("keydown",r)}},[e])},Wc=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},ti="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",qc=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,Fn=({icon:e,tone:a,onClick:o,children:n})=>t("button",{type:"button",role:"menuitem",onClick:o,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(O,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),n),Gc=({account:e,theme:a,t:o=n=>n})=>{let[n,r]=w(!1),[s,i]=w("main"),l=U(null);zt(n,r,[l]);let c=e.items||[],d=c.filter(v=>v.tone!=="danger"),u=c.filter(v=>v.tone==="danger"),m=e.initials||Wc(e.name),p=a&&(a.presets||Mt).find(v=>v.id===a.accent),b=v=>()=>{r(!1),v.onClick&&v.onClick()},x=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:l},t("button",{type:"button",onClick:()=>{i("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":(e.label||"Account")+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${ti} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(O,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${ti} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),s==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":o("Appearance")},t("button",{type:"button",onClick:()=>i("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(O,{icon:"chevronLeft",size:16,className:"text-gray-400"}),o("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(yo,{...a,t:o,onDone:()=>r(!1)}))):t(y,null,a&&t(Fn,{icon:a.dark?"moon":"sun",onClick:()=>i("look")},t("span",{className:"flex-1"},o("Appearance")),p&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:Rt(p)}}),t(O,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&x,d.map(v=>t(Fn,{key:v.label,icon:v.icon,onClick:b(v)},t("span",{className:"flex-1"},v.label),t(qc,{n:v.count}))),u.length>0&&(a||d.length>0)&&x,u.map(v=>t(Fn,{key:v.label,icon:v.icon,tone:"danger",onClick:b(v)},v.label)))))},zn=Gc;var wo=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Bn=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),Vc=({compact:e=!1,extra:a=[],className:o=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${o}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(Bn,{...wo[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(Bn,{...wo[1]}))):t("div",{className:`space-y-3 text-sm ${o}`},[...a,...wo].map(n=>t("div",{key:n.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},n.label),n.href?t(Bn,{...n}):t("span",{className:"text-gray-900 dark:text-white text-right"},n.name)))),Bt=Vc;var Kc=3e3,Yc=3;var ai=0,lt=[],jn=new Set,oi=()=>jn.forEach(e=>e(lt)),ko=e=>{let a=lt.length;lt=lt.filter(o=>o.id!==e),lt.length!==a&&oi()},ge=(e,a="success")=>{if(e==null||e===""||e===!1)return;ai+=1;let o=ai;lt=lt.filter(n=>n.message!==e),lt=[...lt,{id:o,message:e,kind:a}].slice(-Yc),oi(),setTimeout(()=>ko(o),Kc)},Un=e=>(jn.add(e),e(lt),()=>jn.delete(e));var Jc="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",ni={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},Xc={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var Zc=e=>({inset:e==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),Qc=({position:e="bottom",top:a=!1,className:o="",children:n})=>{let[r,s]=w([]),i=U(null);B(()=>Un(s),[]);let l=[].concat(n).filter(Boolean).length,c=r.length+l;return B(()=>{let d=i.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let u=d.matches(":popover-open");c&&!u&&d.showPopover(),!c&&u&&d.hidePopover()}catch{}},[c,a]),t("div",{ref:i,popover:a?"manual":void 0,style:a?{...Zc(e),display:c?void 0:"none"}:void 0,className:`fixed inset-x-0 ${e==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${o}`,role:"status","aria-live":"polite"},n,r.map(d=>{let u=ni[d.kind]||ni.success;return t("button",{key:d.id,type:"button",onClick:()=>ko(d.id),className:`${Jc} max-w-[min(36rem,100%)] ${Xc[e]}`},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${u.tone}`},t(O,{icon:u.icon,size:13})),t("span",{className:"min-w-0"},d.message))}))},Hn=()=>{let[e,a]=w("");return[e,n=>{if(n&&typeof n=="object"&&!Array.isArray(n)&&"ok"in n){n.ok?(ge(n.text),a("")):a(n);return}n&&ge(n),a("")}]},Da=Qc;var la={viewer:null,player:null},Wn=new Set,ed=()=>Wn.forEach(e=>e(la)),ca=e=>{la={...la,...e},ed()},td=new Set(["image","video","audio"]),No=(e,a=0)=>{let o=e||[],n=o[Math.min(Math.max(0,a),o.length-1)],r=o.filter(i=>i&&i.url&&td.has(i.kind));if(!r.length)return;let s=r.includes(n)?n:r[0];if(s.kind==="audio"){let i=r.filter(l=>l.kind==="audio");ca({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=r.filter(l=>l.kind!=="audio");ca({viewer:{items:i,index:i.indexOf(s)}})}},da=e=>{let a=la.viewer;!a||a.items.length<2||ca({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},Ra=e=>{let a=la.player;if(!a)return;let o=a.index+e;o<0||o>=a.queue.length||ca({player:{...a,index:o,started:Date.now()}})},Ia=()=>ca({viewer:null}),qn=()=>ca({player:null}),Fa=e=>(Wn.add(e),e(la),()=>Wn.delete(e));var ad={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},_o="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",od=({text:e,className:a=""})=>{let o={...ad,...e},[n,r]=w(null);if(B(()=>Fa(c=>r(c.viewer)),[]),B(()=>{if(!n)return;let c=u=>{u.key==="Escape"?(u.stopPropagation(),Ia()):u.key==="ArrowRight"?da(1):u.key==="ArrowLeft"&&da(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",c,!0)}},[!!n]),!n)return null;let s=n.items[n.index],i=n.items.length>1,l=c=>{c.target===c.currentTarget&&Ia()};return t("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":s.name,onClick:l},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},s.name),i&&t("div",{className:"text-xs text-white/60 tabular-nums"},o.of(n.index+1,n.items.length))),t("a",{className:_o,href:s.download||s.url,download:s.name,title:o.download,"aria-label":o.download},t(O,{icon:"download",size:18})),t("button",{type:"button",className:_o,onClick:Ia,title:o.close,"aria-label":o.close},t(O,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:l},s.kind==="video"?t("video",{key:s.url,src:s.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:s.url,src:s.url,alt:s.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),i&&t("button",{type:"button",className:`${_o} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>da(-1),title:o.previous,"aria-label":o.previous},t(O,{icon:"chevronLeft",size:22})),i&&t("button",{type:"button",className:`${_o} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>da(1),title:o.next,"aria-label":o.next},t(O,{icon:"chevronRight",size:22}))))},ri=od;var nd={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},si=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Gn="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",rd=({text:e,className:a=""})=>{let o={...nd,...e},[n,r]=w(null),[s,i]=w(!1),[l,c]=w(0),[d,u]=w(0),m=U(null);B(()=>Fa(v=>r(v.player)),[]);let p=n?n.queue[n.index]:null;if(B(()=>{let v=m.current;!v||!p||(c(0),u(0),v.src=p.url,v.play().catch(()=>i(!1)))},[p&&p.url,n&&n.started]),!n||!p)return null;let b=n.queue.length,x=()=>{let v=m.current;v&&(v.paused?v.play().catch(()=>{}):v.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":o.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:v=>c(v.currentTarget.currentTime),onLoadedMetadata:v=>u(v.currentTarget.duration),onDurationChange:v=>u(v.currentTarget.duration),onEnded:()=>{n.index+1<b?Ra(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(O,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},si(l)," / ",si(d),b>1&&` \xB7 ${o.of(n.index+1,b)}`)),t("button",{type:"button",className:Gn,onClick:()=>Ra(-1),disabled:n.index===0,title:o.previous,"aria-label":o.previous},t(O,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:x,title:s?o.pause:o.play,"aria-label":s?o.pause:o.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(O,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:Gn,onClick:()=>Ra(1),disabled:n.index+1>=b,title:o.next,"aria-label":o.next},t(O,{icon:"chevronRight",size:16})),t("button",{type:"button",className:Gn,onClick:()=>{m.current&&m.current.pause(),qn()},title:o.close,"aria-label":o.close},t(O,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":o.position,onInput:v=>{let f=Number(v.currentTarget.value);m.current&&(m.current.currentTime=f),c(f)}}))},ii=rd;var B0=xt(null);var sd=xt(null);var id=()=>{let e=[],a=new Set,o=()=>a.forEach(n=>n());return{set:(n,r)=>{let s=e.findIndex(i=>i.key===n);if(s===-1)e=[...e,{key:n,node:r}];else{if(e[s].node===r)return;e=e.map(i=>i.key===n?{key:n,node:r}:i)}o()},drop:n=>{e=e.filter(r=>r.key!==n),o()},get:()=>e,subscribe:n=>(a.add(n),()=>a.delete(n))}},li=(e,a)=>{let[o,n]=w(()=>a(e));return Ee(()=>{let r=()=>n(()=>a(e));return r(),e.subscribe(r)},[e]),o},ld=e=>e.get().length>0,cd=e=>e.get(),dd=e=>li(e,ld),ud=({slot:e})=>t(y,null,li(e,cd).map(a=>t(y,{key:a.key},a.node)));var ci=({width:e,page:a,wideAt:o=860,railAt:n=600,pageRef:r,pageClass:s="",children:i})=>{let[l]=w(id),c=dd(l),[d,u]=w("list"),m=e>=o?"wide":e>=n?"rail":"drill",p=m==="drill";return t(sd.Provider,{value:{slot:l,page:a,win:!0,drill:p,show:u}},t("div",{className:"oui-wcols","data-size":m,"data-list":c?"1":"0","data-view":p&&c?d:"all"},t("nav",{className:`oui-wcol scrollbar-thin ${ot(a&&a.tone)}`,"aria-label":a&&a.label},t(ud,{slot:l})),t("div",{ref:r,className:`oui-win-page ${s}`},p&&c&&t("div",{className:"oui-wback"},t("button",{type:"button",onClick:()=>u("list"),className:"oui-back-btn"},t(O,{icon:je.chevronLeft,size:18}),a&&a.label)),i)))},pd=["blue","green","red","amber","violet","gray"],md=e=>`oui-hue-${pd.indexOf(e)!==-1?e:"gray"}`,di=({icon:e,hue:a,size:o="md",html:n,children:r})=>t("span",{className:`oui-glyph-tile oui-glyph-${o} ${md(a)}`,"aria-hidden":"true"},n?t("span",{className:"oui-glyph-html",dangerouslySetInnerHTML:{__html:n}}):r||(e?t(O,{icon:e,size:o==="lg"?18:15}):null));var ui=e=>{let a=e.currentTarget.classList.contains("oui-col-bar"),o=a&&e.key==="ArrowRight"?"ArrowDown":a&&e.key==="ArrowLeft"?"ArrowUp":e.key;if(["ArrowDown","ArrowUp","Home","End"].indexOf(o)===-1)return;let n=[...e.currentTarget.querySelectorAll("[data-oui-row]")].filter(i=>i.offsetParent!==null);if(!n.length)return;let r=n.indexOf(document.activeElement),s=r;o==="ArrowDown"&&(s=r<0?0:Math.min(n.length-1,r+1)),o==="ArrowUp"&&(s=r<0?0:Math.max(0,r-1)),e.key==="Home"&&(s=0),e.key==="End"&&(s=n.length-1),e.preventDefault(),n[s].focus()};var So=xt(!1);var Ba=420,ja=260,Co=6,Mo=48,pi=120,Vn=(e,a)=>{let o=a.w,n=a.h,r=Math.round(o/2),s=Math.round(n/2);switch(e.snap){case"max":return{x:0,y:0,w:o,h:n};case"left":return{x:0,y:0,w:r,h:n};case"right":return{x:r,y:0,w:o-r,h:n};case"tl":return{x:0,y:0,w:r,h:s};case"tr":return{x:r,y:0,w:o-r,h:s};case"bl":return{x:0,y:s,w:r,h:n-s};case"br":return{x:r,y:s,w:o-r,h:n-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},Ua=(e,a)=>{let o=Math.max(Ba,Math.min(e.w,a.w)),n=Math.max(ja,Math.min(e.h,a.h));return{w:o,h:n,x:Math.max(pi-o,Math.min(e.x,a.w-pi)),y:Math.max(0,Math.min(e.y,a.h-40))}},za="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",$o="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",gd=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],fd=({win:e,app:a,z:o,focused:n,area:r,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:b,onHelp:x,titleExtra:v,onTitleMenu:f,glyph:_,children:k})=>{let A=U(null),$=U(null),E=U(null),V=U(0),J=Vn(e,r),ne=Y=>{V.current||(V.current=requestAnimationFrame(()=>{V.current=0;let q=E.current;!q||!Y.next||(q.style.left=`${Y.next.x}px`,q.style.top=`${Y.next.y}px`,q.style.width=`${Y.next.w}px`,q.style.height=`${Y.next.h}px`)}))},C=()=>{V.current&&(cancelAnimationFrame(V.current),V.current=0)};B(()=>C,[]);let W=Y=>{let q=$.current;if(!q||Y.ctrlKey||q.contains(Y.target)||Y.target.closest&&Y.target.closest(".oui-wcol"))return;let Ne=Y.deltaMode===1?16:Y.deltaMode===2?q.clientHeight:1;q.scrollBy({top:Y.deltaY*Ne,left:Y.deltaX*Ne}),Y.preventDefault()},T=Y=>{let q=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:Y.clientX-q.left,y:Y.clientY-q.top}},z=Y=>{let q=Y.x<=Co,Ne=Y.x>=r.w-Co,Me=Y.y<=Co,$e=Y.y>=r.h-Co,Ae=Y.x<=Mo,xe=Y.x>=r.w-Mo,Re=Y.y<=Mo,We=Y.y>=r.h-Mo;return q&&Re||Me&&Ae?"tl":Ne&&Re||Me&&xe?"tr":q&&We||$e&&Ae?"bl":Ne&&We||$e&&xe?"br":Me?"max":q?"left":Ne?"right":null},Q=Y=>{if(!(Y.button!==0||Y.target.closest("button"))){l(),A.current={kind:"move",start:T(Y),rect:J,moved:!1,snapped:!!e.snap,snap:null};try{Y.currentTarget.setPointerCapture(Y.pointerId)}catch{}}},X=Y=>{let q=A.current;if(!q||q.kind!=="move")return;let Ne=T(Y),Me=Ne.x-q.start.x,$e=Ne.y-q.start.y,Ae=!1;if(!q.moved){if(Math.abs(Me)+Math.abs($e)<4)return;if(q.moved=!0,b(!0),q.snapped){let We=(q.start.x-q.rect.x)/q.rect.w;q.rect={x:Math.round(q.start.x-We*e.w),y:0,w:e.w,h:e.h},q.snapped=!1,Ae=!0}}let xe=Ua({...q.rect,x:q.rect.x+Me,y:q.rect.y+$e},r),Re=z(Ne);Re!==q.snap&&(q.snap=Re,p(Re)),q.next={x:xe.x,y:xe.y,w:xe.w,h:xe.h},Ae?c({...q.next,snap:void 0}):ne(q)},R=()=>{let Y=A.current;A.current=null,!(!Y||!Y.moved)&&(C(),b(!1),p(null),(Y.next||Y.snap)&&c({...Y.next||{},snap:Y.snap||void 0}))},P=Y=>q=>{if(q.button===0){q.stopPropagation(),l(),A.current={kind:"size",dir:Y,start:T(q),rect:J},b(!0);try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}}},I=Y=>{let q=A.current;if(!q||q.kind!=="size")return;let Ne=T(Y),Me=Ne.x-q.start.x,$e=Ne.y-q.start.y,{x:Ae,y:xe,w:Re,h:We}=q.rect;q.dir.includes("e")&&(Re=Math.min(Math.max(Ba,q.rect.w+Me),r.w-Ae)),q.dir.includes("s")&&(We=Math.min(Math.max(ja,q.rect.h+$e),r.h-xe)),q.dir.includes("w")&&(Re=Math.max(Ba,q.rect.w-Me),Ae=q.rect.x+q.rect.w-Re,Ae<0&&(Re+=Ae,Ae=0)),q.dir.includes("n")&&(We=Math.max(ja,q.rect.h-$e),xe=q.rect.y+q.rect.h-We,xe<0&&(We+=xe,xe=0)),q.next={x:Ae,y:xe,w:Re,h:We},ne(q)},Z=()=>{let Y=A.current;Y&&(A.current=null,C(),b(!1),Y.next&&c({...Y.next,snap:void 0}))},fe=e.snap==="max";return t("section",{ref:E,"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${J.x}px`,top:`${J.y}px`,width:`${J.w}px`,height:`${J.h}px`,zIndex:o,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:W,className:`absolute flex flex-col overflow-clip oui-win ${fe?"":"rounded-2xl"} ${n?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:Q,onPointerMove:X,onPointerUp:R,onPointerCancel:R,onDblClick:Y=>{Y.target.closest("button")||m()},onContextMenu:f},t("div",{className:`flex items-center gap-2 min-w-0 ${n?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},_(a,14)),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},v&&v(`${za} ${$o}`),x&&t("button",{type:"button",className:`${za} ${$o} text-[13px] font-semibold`,onClick:x,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${za} ${$o}`,onClick:u,"aria-label":i.minimize,title:i.minimize},t(O,{icon:"minimize",size:14})),t("button",{type:"button",className:`${za} ${$o}`,onClick:m,"aria-label":fe?i.restore:i.maximize,title:fe?i.restore:i.maximize},t(O,{icon:fe?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${za} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(O,{icon:"close",size:15})))),t(ci,{width:J.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:$,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},t(So.Provider,{value:!0},k)),!fe&&gd.map(([Y,q])=>t("div",{key:Y,className:`absolute ${q}`,onPointerDown:P(Y),onPointerMove:I,onPointerUp:Z,onPointerCancel:Z})))},mi=fd;var ua="application/x-oneui-app",bd=["max","left","right","tl","tr","bl","br"],hd=["sm","md","lg"],Ao=e=>typeof e=="number"&&Number.isFinite(e)?e:null,gi=e=>{if(!e||typeof e.id!="string")return null;let a=Ao(e.x),o=Ao(e.y),n=Ao(e.w),r=Ao(e.h);if(a===null||o===null||n===null||r===null)return null;let s={id:e.id,x:a,y:o,w:n,h:r,min:!!e.min};return bd.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},Kn=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,xd=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),fi=(e,a)=>{let o=xd(a);try{let n=localStorage.getItem(e);if(!n)return o;let r=JSON.parse(n);if(!r||typeof r!="object")return o;let s=Array.isArray(r.wins)?r.wins.map(gi).filter(Boolean):[],i=s.map(m=>m.id),l=(Kn(r.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};r.geo&&typeof r.geo=="object"&&Object.keys(r.geo).forEach(m=>{let p=gi({id:m,...r.geo[m]});p&&(c[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};r.names&&typeof r.names=="object"&&Object.keys(r.names).forEach(m=>{typeof r.names[m]=="string"&&r.names[m].trim()&&(d[m]=r.names[m].slice(0,40))});let u={};return r.iconPos&&typeof r.iconPos=="object"&&Object.keys(r.iconPos).forEach(m=>{let p=r.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:s,stack:l,shortcuts:Kn(r.shortcuts)||o.shortcuts,geo:c,pinned:Kn(r.pinned)||[],names:d,iconSize:hd.indexOf(r.iconSize)!==-1?r.iconSize:"md",hideIcons:!!r.hideIcons,pinnedNames:r.pinnedNames!==!1,autoArrange:r.autoArrange!==!1,iconPos:u}}catch{return o}},bi=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})=>({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var vd=({start:e,end:a,onContextMenu:o,className:n="",children:r})=>t("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${n}`},t("div",{className:"relative shrink-0 min-w-0"},e),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:o},r),t("div",{className:"flex items-center gap-1.5 shrink-0"},a)),hi=vd;var yd="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",xi={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},vi={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},To=xt(!1),wd=e=>Ct(e).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),kd=e=>typeof e.props?.className=="string"?kn(e,{className:e.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):e,Nd=({children:e,variant:a="primary",size:o="sm",icon:n,iconOnly:r=!1,keepLabel:s=!1,gap:i=!0,spin:l=!1,iconSize:c,className:d="",...u})=>{let m=oa(To),p=U(!1),b=Ct(e),x=n?[]:b.filter(V=>V&&typeof V=="object"),v=n?[typeof n=="string"?je[n]:n]:x.map(V=>V.props?.icon).map(V=>typeof V=="string"?je[V]:V),f=wd(e);typeof m=="function"&&v.length&&v.every(Boolean)&&!v.includes(je.spinner)&&(p.current=v.every(V=>m(V,f)));let _=!r&&!s&&!!m&&!!f&&(typeof m=="function"?p.current:v.length>0),k=r||_,A={};_?(A["aria-label"]=u["aria-label"]||f,A.title=u.title||f):r&&typeof e=="string"&&(A["aria-label"]=u["aria-label"]||e,A.title=u.title||e);let $=c||(k?o==="xs"?14:16:o==="xs"?12:14),E=_||r&&o==="sm"?"p-1.5 text-sm":`${vi[o]||vi.sm} ${r?o==="xs"?"px-1.5!":"px-2!":""}`;return t("button",{type:"button",className:`${yd} ${i?"gap-1.5":""} ${xi[a]||xi.primary} ${E} ${d}`,...u,...A},n&&t(O,{icon:n,size:$,className:l?"shrink-0 animate-spin":"shrink-0"}),_?x.map(kd):!r&&e)},H=Nd;var Yn=e=>{let a=e&&e.closest?e.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-e.getBoundingClientRect().bottom+8)):8},_d=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),o=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(o&&o.firstDay)return o.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},Sd=(e,a)=>{let o=new Date(e.getFullYear(),e.getMonth(),1);o.setDate(1-(o.getDay()-a+7)%7);let n=[],r=new Date(o);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(r)),r.setDate(r.getDate()+1);n.push(s)}while(r.getMonth()===e.getMonth());return n},yi=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),wi={today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings"},Cd=({now:e,text:a,locale:o,firstDay:n,day:r,onDay:s,marks:i,onMonth:l})=>{let c={...wi,...a},[d,u]=w(()=>new Date(e.getFullYear(),e.getMonth(),1)),m=Sd(d,n===void 0?_d():n),p=m[0].map(f=>f.toLocaleDateString(o,{weekday:"short"})),b=f=>u(new Date(d.getFullYear(),d.getMonth()+f,1)),x=d.getFullYear()===e.getFullYear()&&d.getMonth()===e.getMonth(),v=d.toLocaleDateString(o,{month:"long",year:"numeric"});return B(()=>{if(!l)return;let f=new Date(m[m.length-1][6]);f.setDate(f.getDate()+1),l(m[0][0],f)},[m[0][0].getTime()]),t(y,null,t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},v.charAt(0).toLocaleUpperCase(o)+v.slice(1)),t("div",{className:"flex items-center gap-1"},!x&&t(H,{variant:"secondary",icon:"calendar",onClick:()=>{u(new Date(e.getFullYear(),e.getMonth(),1)),s&&s(new Date(e.getFullYear(),e.getMonth(),e.getDate()))}},c.today),t(H,{variant:"secondary",onClick:()=>b(-1),"aria-label":c.previousMonth,title:c.previousMonth},t(O,{icon:"chevronLeft",size:14})),t(H,{variant:"secondary",onClick:()=>b(1),"aria-label":c.nextMonth,title:c.nextMonth},t(O,{icon:"chevronRight",size:14})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},p.map((f,_)=>t("span",{key:`h${_}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},f)),m.flat().map(f=>{let _=yi(f,e),k=`relative py-1.5 text-sm tabular-nums rounded-lg ${_?"bg-blue-600 text-on-accent font-semibold":f.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,A=f.toLocaleDateString(o,{day:"numeric"});if(!s)return t("span",{key:f.toISOString(),className:k},A);let $=!!r&&yi(f,r);return t("button",{key:f.toISOString(),type:"button",onClick:()=>s(f),"aria-pressed":$,className:`${k} ${$&&!_?"ring-2 ring-blue-500 ring-inset":""} ${_?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},A,i&&i(f)&&t("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${_?"bg-on-accent":"bg-blue-500"}`}))})))},ki=({text:e,onSettings:a,locale:o,time:n,firstDay:r,note:s,calendar:i,children:l,onOpen:c})=>{let d={...wi,...e},[u,m]=w(()=>new Date),[p,b]=w(!1),[x,v]=w(8),f=U(null);zt(p,b,[f]),B(()=>{let $=setInterval(()=>m(new Date),15e3);return()=>clearInterval($)},[]);let _=n||{hour:"2-digit",minute:"2-digit"},k=u.toLocaleDateString(o,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),A=p&&s?s(u):null;return t("div",{className:"relative",ref:f},t("button",{type:"button",onClick:()=>{m(new Date),v(Yn(f.current)),!p&&c&&c(),b(!p)},"aria-haspopup":"true","aria-expanded":p,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${p?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:k},u.toLocaleTimeString(o,_)),p&&t("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${x}px`}},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},u.toLocaleTimeString(o,_)),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},k),A&&t("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},A),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(Cd,{now:u,text:d,locale:o,firstDay:r,...i}),typeof l=="function"?l({close:()=>b(!1)}):l),a&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(H,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{b(!1),a()}},d.clockSettings))))};var Md=(e,a)=>{let o=[],n=e.filter(r=>!r.section);return n.length&&o.push({name:"",label:a,apps:n}),e.forEach(r=>{if(!r.section)return;let s=o.find(i=>i.name===r.section);s||(s={name:r.section,label:r.sectionLabel||r.section,apps:[]},o.push(s)),s.apps.push(r)}),o},Jn=(e,a)=>t(O,{icon:e.icon,size:a}),Xn=e=>e.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",Zn=(e,a)=>e.color?{background:`linear-gradient(135deg, ${e.color}b3, ${e.color})`,...a?{boxShadow:`0 4px 10px -3px ${e.color}66`}:{}}:void 0,$d=({apps:e,text:a,glyph:o,onOpen:n,onContextMenu:r,appMenu:s,onClose:i,footer:l,gap:c=8})=>{let[d,u]=w(""),m=U(null);B(()=>{m.current&&m.current.focus()},[]);let p=d.trim().toLowerCase(),b=p?e.filter(f=>`${f.label} ${f.subtitle||""} ${f.sectionLabel||f.section||""}`.toLowerCase().includes(p)):e,x=p?[{name:"results",label:a.results,apps:b}]:Md(b,a.apps),v=f=>t("button",{key:f.id,type:"button",onClick:()=>n(f.id),onContextMenu:f.href?void 0:r(s(f.id,"launcher")),draggable:!f.href,onDragStart:_=>{_.dataTransfer.effectAllowed="copyMove",_.dataTransfer.setData(ua,f.id),_.dataTransfer.setData("text/plain",f.label),setTimeout(i,0)},title:f.subtitle||f.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:`relative w-11 h-11 rounded-2xl ${Xn(f)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:Zn(f,!0)},o(f,22),f.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},f.label));return t("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${c}px`}},t("div",{className:"relative mb-2"},t(O,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:m,type:"search",value:d,onInput:f=>u(f.currentTarget.value),onKeyDown:f=>{f.key==="Enter"&&b.length&&n(b[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},x.map(f=>t("div",{key:f.name,className:"pt-1"},t("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${f.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:f.apps[0]?.color&&f.name!=="results"?{color:f.apps[0].color}:void 0},f.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},f.apps.map(v)))),!b.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),l&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},l))},Ad=({apps:e,wins:a,focusedId:o,title:n,logo:r,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:b,pinnedNames:x,onBarMenu:v,onClosePill:f,onShowDesktop:_,tray:k,footer:A,glyph:$=Jn,brand:E})=>{let[V,J]=w(!1),[ne,C]=w(8),W=U(null);zt(V,J,[W]);let T=P=>e.find(I=>I.id===P),z=P=>I=>{let Z=I.currentTarget.closest("header");P({clientX:I.clientX,clientY:Z?Z.getBoundingClientRect().bottom+4:I.clientY,preventDefault:()=>I.preventDefault(),stopPropagation:()=>I.stopPropagation()})},Q=(b||[]).filter(T).concat(a.map(P=>P.id).filter(P=>(b||[]).indexOf(P)===-1)),X=()=>{C(Yn(W.current)),J(!V)},R=t("div",{ref:W,className:"relative"},E?E({open:V,onClick:X,title:s.apps}):t("button",{type:"button",onClick:X,"aria-haspopup":"true","aria-expanded":V,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${V?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof r=="string"?t("img",{src:r,alt:"",className:"h-7 w-7 rounded-lg"}):r,n&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},n),t(O,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),V&&t($d,{apps:e,text:s,glyph:$,appMenu:m,onContextMenu:p,onOpen:P=>{J(!1),c(P)},onClose:()=>J(!1),footer:A,gap:ne}));return t(hi,{start:R,onContextMenu:v,end:t(y,null,k,i&&t(ki,{text:s,onSettings:l}),_&&t("button",{type:"button",onClick:_,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(O,{icon:"showDesktop",size:18})))},Q.map(P=>{let I=T(P);if(!I)return null;let Z=a.find(Y=>Y.id===P),fe=Z&&P===o&&!Z.min;return Z?t("button",{key:P,type:"button",onClick:()=>d(P),onMouseDown:Y=>{Y.button===1&&Y.preventDefault()},onAuxClick:Y=>{Y.button===1&&(Y.preventDefault(),f(P))},onContextMenu:z(u(P)),title:s.closeHint(I.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${fe?"panel shadow-sm text-gray-900 dark:text-white":Z.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${fe?"text-blue-600 dark:text-blue-400":""}`},$(I,16)),t("span",{className:"max-w-[10rem] truncate"},I.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${fe?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:P,type:"button",onClick:()=>c(P),onContextMenu:z(u(P)),title:I.label,"aria-label":I.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${x?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},x?t(y,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},$(I,16)),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},I.label)):$(I,17))}))},Ni=Ad;var er="rounded-xl panel panel-menu shadow-xl p-1",_i="min-w-44 w-max max-w-72",Td="min-w-44 w-max max-w-[22rem]",Si=(e,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${e.disabled?"text-gray-400 dark:text-gray-600":e.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,Ed=e=>(e||[]).some(a=>a&&(a.icon||a.checked!==void 0)),Ci=({item:e,column:a})=>a?t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(O,{icon:"check",size:16}):e.icon&&t(O,{icon:e.icon,size:16})):null,tr=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),ar=(e,a)=>{let o=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let n=tr(o);if(!n.length)return;let r=n.indexOf(document.activeElement);(e.key==="ArrowDown"?n[(r+1)%n.length]:n[(r-1+n.length)%n.length]).focus()},Ld=({item:e,onPick:a,column:o})=>{let[n,r]=w(!1),[s,i]=w({left:!1,up:!1}),l=U(null),c=U(null),d=U(null),u=b=>{if(clearTimeout(d.current),!n&&l.current){let x=l.current.getBoundingClientRect(),v=e.items.filter(Boolean).length;i({left:x.right+360>window.innerWidth,up:x.top+v*34+16>window.innerHeight})}r(b?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>r(!1),180)};B(()=>()=>clearTimeout(d.current),[]),B(()=>{if(n!=="focus"||!c.current)return;let b=tr(c.current)[0];b&&b.focus()},[n]);let p=()=>{r(!1),l.current?.querySelector("button")?.focus()};return t("div",{ref:l,className:"relative",onMouseEnter:()=>u(!1),onMouseLeave:m},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:Si(e,n),onClick:()=>n?r(!1):u(!0),onKeyDown:b=>{b.key==="ArrowRight"&&(b.preventDefault(),b.stopPropagation(),u(!0))}},t(Ci,{item:e,column:o}),t("span",{className:"truncate flex-1"},e.label),t(O,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:c,role:"menu","aria-label":e.label,className:`absolute z-10 ${Td} ${er} ${s.left?"right-full mr-1":"left-full ml-1"} ${s.up?"bottom-0":"-top-1"}`,onKeyDown:b=>ar(b,p)},t(or,{items:e.items,onPick:a})))},or=({items:e,onPick:a,column:o=Ed(e)})=>t(y,null,e.filter(Boolean).map((n,r)=>{if(n==="separator")return t("div",{key:`sep${r}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(Ld,{key:n.label,item:n,onPick:a,column:o});let s=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:s?"menuitemcheckbox":"menuitem","aria-checked":s?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:Si(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(Ci,{item:n,column:o}),t("span",{className:"truncate"},n.label))})),Mi=(e,a,o,n)=>{B(()=>{if(!e)return;let r=()=>o(),s=l=>{a.current&&!a.current.contains(l.target)&&o()},i=l=>{l.key==="Escape"&&(l.preventDefault(),o())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),n&&(document.addEventListener("scroll",r,!0),window.addEventListener("resize",r),window.addEventListener("blur",r)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),n&&(document.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r),window.removeEventListener("blur",r))}},[e])},Qn=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{Qn=!0},!0),document.addEventListener("pointerdown",()=>{Qn=!1},!0));var $i=e=>{(Qn&&tr(e)[0]||e).focus({preventScroll:!0})},Ai=(e,a)=>{let o=U(null);Ee(()=>{if(e)return o.current=document.activeElement,()=>{let n=document.activeElement,r=o.current;(!n||n===document.body||a.current&&a.current.contains(n))&&r&&r.isConnected&&r.focus&&r.focus({preventScroll:!0})}},[e])},Od=({menu:e,onClose:a,label:o="Actions"})=>{let n=U(null);return Ai(!!e,n),Ee(()=>{let r=n.current;if(!e||!r)return;let s=r.offsetWidth,i=r.offsetHeight,l=e.x+s+8>window.innerWidth?Math.max(8,e.x-s):e.x,c=e.y+i+8>window.innerHeight?Math.max(8,e.y-i):e.y;r.style.left=`${l}px`,r.style.top=`${c}px`,$i(r)},[e]),Mi(!!e,n,a,!0),e?t("div",{ref:n,role:"menu",tabIndex:-1,"aria-label":e.title||o,className:`fixed z-50 focus:outline-hidden ${_i} ${er}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:r=>{r.preventDefault(),r.stopPropagation()},onKeyDown:r=>ar(r)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(or,{items:e.items,onPick:a})):null};var Eo=({items:e,label:a="More actions",icon:o="more",align:n="right",className:r=""})=>{let[s,i]=w(!1),l=U(null),c=U(null);Ai(s,c),Mi(s,l,()=>i(!1),!0),Ee(()=>{let u=c.current;if(!s||!u||!l.current)return;let m=l.current.getBoundingClientRect(),p=u.offsetWidth,b=u.offsetHeight,x=Math.max(8,Math.min(n==="left"?m.left:m.right-p,document.documentElement.clientWidth-p-8)),v=window.innerHeight-m.bottom,f=b+12>v&&m.top>v?Math.max(8,m.top-4-b):m.bottom+4;u.style.left=`${x}px`,u.style.top=`${f}px`,u.style.visibility="visible",$i(u)},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${r}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(O,{icon:o,size:16})),s&&t("div",{ref:c,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${_i} ${er}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:u=>ar(u)},t(or,{items:d,onPick:()=>i(!1)}))):null},nr=(e=!0)=>{B(()=>{if(!e)return;let a=o=>{let n=o.target;n&&n.closest&&n.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||o.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},jt=Od;var Pd={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",chooseWallpaper:"Wallpaper\u2026",yourPicture:"Your picture",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name",actions:"Actions"},Ti=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ua)?null:a.getData(ua)||"pending"},Ei={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Dd={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},Rd=.75,Id=.25,Fd=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},zd=(e,a,o,n,r)=>{let s={};if(a)return e.forEach((u,m)=>{s[u]={c:Math.floor(m/r),r:m%r}}),s;let i=new Set,l=(u,m)=>`${u},${m}`,c=[];e.forEach(u=>{let m=o[u];m&&m.c<n&&m.r<r&&!i.has(l(m.c,m.r))?(s[u]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(u)});let d=0;return c.forEach(u=>{for(;i.has(l(Math.floor(d/r),d%r));)d+=1;s[u]={c:Math.floor(d/r),r:d%r},i.add(l(s[u].c,s[u].r))}),s},Li=e=>{let a=(e||[]).filter(Boolean);return a.length?["separator",...a]:[]},Oi=1120,Pi=740,pa=30,Bd=e=>{let[a,o]=w({w:1280,h:720,measured:!1});return B(()=>{let n=e.current;if(!n)return;let r=()=>{n.clientWidth>0&&n.clientHeight>0&&o({w:n.clientWidth,h:n.clientHeight,measured:!0})};if(r(),typeof ResizeObserver>"u")return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r);let s=new ResizeObserver(r);return s.observe(n),()=>s.disconnect()},[]),a},jd=({apps:e=[],renderApp:a,title:o,logo:n,tray:r,wallpaper:s,storageKey:i="oneui_desktop",store:l,defaultIcons:c,initialApp:d,onFocusChange:u,onHelp:m,titleExtra:p,clock:b=!0,onClockSettings:x,openRef:v,footer:f,text:_,glyph:k=Jn,appItems:A,desktopItems:$,onWallpaper:E,notices:V,onFront:J,onWindowFocus:ne,brand:C,showDesktopButton:W=!0})=>{let T={...Pd,..._};T.helpFor||(T.helpFor=g=>`${T.help}: ${g}`),T.newNameFor||(T.newNameFor=g=>`${T.newName}: ${g}`),T.closeHint||(T.closeHint=g=>`${g} - ${T.middleClick}`);let z=l||{read:()=>fi(i,c||X.map(g=>g.id)),write:g=>bi(i,g)},Q=e.filter(g=>g&&g.id),X=Q.filter(g=>!g.href),R=U(null),P=Bd(R),[I,Z]=w(()=>z.read()),[fe,Y]=w(null),[q,Ne]=w(!1),[Me,$e]=w(null),[Ae,xe]=w(null),[Re,We]=w({}),[Qa,eo]=w(null),Nt=U(null),Xe=g=>X.find(S=>S.id===g),bt=I.wins.filter(g=>Xe(g.id)),to=I.stack.filter(g=>bt.some(S=>S.id===g)),Ge=to.filter(g=>{let S=bt.find(M=>M.id===g);return S&&!S.min}),ze=Ge.length?Ge[Ge.length-1]:null;B(()=>{let g=setTimeout(()=>z.write(I),300);return()=>clearTimeout(g)},[I,i]),B(()=>l&&l.subscribe?l.subscribe(g=>Z(S=>({...S,...g}))):void 0,[l]),B(()=>{J&&J(ze),u&&ze&&u(ze)},[ze]);let N=g=>S=>{let M=(typeof g=="function"?g():g)||[];M.filter(Boolean).length&&(S.preventDefault(),S.stopPropagation(),eo({x:S.clientX,y:S.clientY,items:M}))},D=(g,S)=>Z(M=>({...M,wins:M.wins.map(te=>te.id===g?{...te,...S}:te)})),F=(g,S)=>({...g,stack:g.stack.filter(M=>M!==S).concat(S)}),ee=vt(g=>{Z(S=>{let M=S.wins.find(K=>K.id===g);if(!M||(ne&&ne(10+2*S.stack.filter(K=>K!==g&&S.wins.some(ue=>ue.id===K)).length),S.stack[S.stack.length-1]===g&&!M.min))return S;let te=F(S,g);return M.min?{...te,wins:te.wins.map(K=>K.id===g?{...K,min:!1}:K)}:te})},[]),se=vt(g=>{let S=Q.find(M=>M.id===g&&M.href);if(S){window.open(S.href,"_blank","noopener");return}Nt.current=null,Z(M=>{if(M.wins.some(Be=>Be.id===g)){let Be=F(M,g);return{...Be,wins:Be.wins.map(mn=>mn.id===g?{...mn,min:!1}:mn)}}let te=M.wins.length%8,K=R.current?{w:R.current.clientWidth,h:R.current.clientHeight}:P,ue=Math.min(Oi,K.w-48),Te=Math.min(Pi,K.h-32),Se=Ua(M.geo[g]||{w:ue,h:Te,x:Math.max(0,Math.min(140+te*pa,K.w-ue-8)),y:Math.max(0,Math.min(12+te*pa,K.h-Te-8))},K);return{...M,wins:M.wins.concat({id:g,...Se,min:!1}),stack:M.stack.filter(Be=>Be!==g).concat(g)}})},[P,e]);B(()=>{v&&(v.current=se)},[se]),B(()=>{d&&Xe(d)&&!I.wins.length&&se(d)},[]);let le=g=>Z(S=>{let M=S.wins.find(te=>te.id===g);return{...S,wins:S.wins.filter(te=>te.id!==g),stack:S.stack.filter(te=>te!==g),geo:M?{...S.geo,[g]:{x:M.x,y:M.y,w:M.w,h:M.h}}:S.geo}}),ve=g=>D(g,{min:!0}),_e=(g,S)=>Z(M=>{let te=F(M,g);return{...te,wins:te.wins.map(K=>K.id===g?{...K,min:!1,snap:S}:K)}}),va=g=>{let S=I.wins.find(M=>M.id===g);_e(g,S&&S.snap==="max"?void 0:"max")},ht=g=>{let S=bt.find(M=>M.id===g);S&&(!S.min&&g===ze?ve(g):ee(g))},ta=()=>{if(Ge.length)Nt.current=Ge.slice(),Z(g=>({...g,wins:g.wins.map(S=>({...S,min:!0}))}));else if(Nt.current){let g=Nt.current;Nt.current=null,Z(S=>({...S,wins:S.wins.map(M=>g.indexOf(M.id)!==-1?{...M,min:!1}:M),stack:S.stack.filter(M=>g.indexOf(M)===-1).concat(g)}))}},ds=()=>Z(g=>{let S=g.stack.filter(K=>g.wins.some(ue=>ue.id===K&&!ue.min)),M=Math.min(Oi,P.w-48-S.length*pa),te=Math.min(Pi,P.h-16-S.length*pa);return{...g,wins:g.wins.map(K=>{let ue=S.indexOf(K.id);return ue===-1?K:{...K,snap:void 0,...Ua({x:24+ue*pa,y:8+ue*pa,w:M,h:te},P)}})}}),us=()=>Z(g=>{let S=g.stack.filter(Se=>g.wins.some(Be=>Be.id===Se&&!Be.min)),M=S.length;if(!M)return g;let te=Math.max(1,Math.min(M,Math.round(Math.sqrt(M*(P.w/P.h)/1.4))||1)),K=Math.ceil(M/te),ue=Math.floor(P.w/te),Te=Math.floor(P.h/K);return{...g,wins:g.wins.map(Se=>{let Be=S.indexOf(Se.id);return Be===-1?Se:{...Se,snap:void 0,x:Be%te*ue,y:Math.floor(Be/te)*Te,w:Math.max(Ba,ue),h:Math.max(ja,Te)}})}}),pc=()=>Z(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((S,M)=>({...S,[M.id]:{x:M.x,y:M.y,w:M.w,h:M.h}}),g.geo)})),cn=g=>Z(S=>({...S,shortcuts:S.shortcuts.indexOf(g)===-1?S.shortcuts.concat(g):S.shortcuts.filter(M=>M!==g)})),mc=g=>Z(S=>({...S,pinned:S.pinned.indexOf(g)===-1?S.pinned.concat(g):S.pinned.filter(M=>M!==g)})),dn=(g,S)=>Z(M=>{let te=Xe(g),K={...M.names},ue=(S||"").trim().slice(0,40);return!ue||te&&ue===te.label?delete K[g]:K[g]=ue,{...M,names:K}}),ps=g=>I.names[g.id]||g.label,gc=()=>Z(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((S,M)=>{let te=(g.names[S]||Xe(S)&&Xe(S).label||S).toLowerCase(),K=(g.names[M]||Xe(M)&&Xe(M).label||M).toLowerCase();return te<K?-1:te>K?1:0})}));B(()=>{let g=()=>setTimeout(()=>{let S=document.activeElement;if(S&&S.tagName==="IFRAME"){let M=S.closest("[data-win]");M&&ee(M.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[ee]),B(()=>{let g=S=>{if(!S.altKey||!S.shiftKey||S.ctrlKey||S.metaKey)return;let M=S.key.toLowerCase();M==="w"&&ze&&(S.preventDefault(),le(ze)),M==="m"&&ze&&(S.preventDefault(),ve(ze)),M==="d"&&(S.preventDefault(),ta())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),B(()=>{P.measured&&Z(g=>{let S=!1,M=g.wins.map(te=>{let K=Ua(te,P);return K.x!==te.x||K.y!==te.y||K.w!==te.w||K.h!==te.h?(S=!0,{...te,...K}):te});return S?{...g,wins:M}:g})},[P.w,P.h,P.measured]);let ms=g=>We(S=>({...S,[g]:(S[g]||0)+1})),gs=()=>({label:T.pinnedNames,checked:I.pinnedNames,onClick:()=>Z(g=>({...g,pinnedNames:!g.pinnedNames}))}),ao=(g,S)=>()=>{if(Q.find(Te=>Te.id===g&&Te.href))return[{label:T.open,icon:"external",onClick:()=>se(g)},S==="desktop"&&{label:T.removeDesktop,icon:"trash",onClick:()=>cn(g)}];let te=Xe(g);if(!te)return[];let K=bt.find(Te=>Te.id===g);return[!(K&&!K.min&&g===ze)&&{label:K?K.min?T.restore:T.bringFront:T.open,icon:K&&K.min?"restoreWindow":"expand",onClick:()=>se(g)},!K&&{label:T.openMax,icon:"maximize",onClick:()=>{se(g),_e(g,"max")}},K&&!K.min&&{label:T.minimize,icon:"minimize",onClick:()=>ve(g)},K&&{label:K.snap==="max"?T.restoreSize:T.maximize,icon:K.snap==="max"?"restoreWindow":"maximize",onClick:()=>va(g)},K&&{label:T.leftHalf,icon:"snapLeft",onClick:()=>_e(g,"left")},K&&{label:T.rightHalf,icon:"snapRight",onClick:()=>_e(g,"right")},"separator",I.shortcuts.indexOf(g)===-1?{label:T.addDesktop,icon:"plus",onClick:()=>Z(Te=>({...Te,shortcuts:Te.shortcuts.concat(g),hideIcons:!1}))}:{label:T.removeDesktop,icon:"trash",onClick:()=>cn(g)},{label:I.pinned.indexOf(g)===-1?T.pin:T.unpin,icon:"pin",onClick:()=>mc(g)},S==="desktop"&&{label:T.rename,icon:"rename",onClick:()=>$e(g)},S==="desktop"&&I.names[g]&&{label:T.ownName,icon:"refresh",onClick:()=>dn(g,"")},m&&{label:T.helpFor(te.label),icon:"help",onClick:()=>m(g)},K&&{label:T.reload,icon:"refresh",onClick:()=>ms(g)},...Li(A&&A(te,{open:()=>se(g),close:()=>le(g),reload:()=>ms(g)})),S==="taskbar"&&"separator",S==="taskbar"&&gs(),K&&"separator",K&&{label:T.close,icon:"close",danger:!0,onClick:()=>le(g)}]},fc=()=>[gs(),"separator",{label:T.showDesktop,icon:"showDesktop",onClick:ta},{label:T.cascade,icon:"layers",onClick:ds,disabled:!Ge.length},{label:T.tile,icon:"apps",onClick:us,disabled:!Ge.length}],fs=I.shortcuts.map(g=>Q.find(S=>S.id===g)).filter(Boolean),oo=Fd(),no=Ei[I.iconSize].w*oo,ro=Ei[I.iconSize].h*oo,aa=Rd*oo,_t=Id*oo,bs=Math.max(1,Math.floor((P.w-2*aa+_t)/(no+_t))),un=Math.max(1,Math.floor((P.h-2*aa+_t)/(ro+_t))),Lt=zd(fs.map(g=>g.id),I.autoArrange,I.iconPos,bs,un),hs=g=>({left:`${aa+g.c*(no+_t)}px`,top:`${aa+g.r*(ro+_t)}px`,width:`${no}px`,height:`${ro}px`}),xs=g=>{let S=R.current.getBoundingClientRect(),M=Math.max(0,Math.floor((g.clientX-S.left-aa)/(no+_t))),te=Math.max(0,Math.min(un-1,Math.floor((g.clientY-S.top-aa)/(ro+_t))));return{c:I.autoArrange?M:Math.min(bs-1,M),r:te}},bc=(g,S)=>Z(M=>{let te=M.shortcuts.indexOf(g)===-1?M.shortcuts.concat(g):M.shortcuts.slice();if(M.autoArrange){let Se=te.filter(Be=>Be!==g);return Se.splice(Math.min(S.c*un+S.r,Se.length),0,g),{...M,shortcuts:Se,hideIcons:!1}}let K={};Object.keys(Lt).forEach(Se=>{K[Se]={...Lt[Se]}});let ue=K[g],Te=Object.keys(K).find(Se=>Se!==g&&K[Se].c===S.c&&K[Se].r===S.r);return Te&&(ue?K[Te]=ue:delete K[Te]),K[g]={c:S.c,r:S.r},{...M,shortcuts:te,iconPos:K,hideIcons:!1}}),hc=()=>Z(g=>{if(g.autoArrange){let M={};return Object.keys(Lt).forEach(te=>{M[te]={...Lt[te]}}),{...g,autoArrange:!1,iconPos:M}}let S=g.shortcuts.slice().sort((M,te)=>{let K=Lt[M],ue=Lt[te];return!K||!ue?(K?-1:0)+(ue?1:0):K.c-ue.c||K.r-ue.r});return{...g,autoArrange:!0,shortcuts:S}}),st=s&&s.set?s:null,pn=st?st.current:s&&(s.style||s.className)?s:vo("wash"),xc=()=>[{label:T.view,icon:"apps",items:[{label:T.large,checked:I.iconSize==="lg",onClick:()=>Z(g=>({...g,iconSize:"lg"}))},{label:T.medium,checked:I.iconSize==="md",onClick:()=>Z(g=>({...g,iconSize:"md"}))},{label:T.small,checked:I.iconSize==="sm",onClick:()=>Z(g=>({...g,iconSize:"sm"}))},"separator",{label:I.hideIcons?T.showIcons:T.hideIcons,icon:I.hideIcons?"expand":"ban",onClick:()=>Z(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:T.arrange,icon:"list",items:[{label:T.autoArrange,checked:I.autoArrange,onClick:hc},{label:T.sortName,icon:"list",onClick:gc,disabled:I.shortcuts.length<2},"separator",{label:T.cascade,icon:"layers",onClick:ds,disabled:!Ge.length},{label:T.tile,icon:"apps",onClick:us,disabled:!Ge.length}]},E&&{label:T.chooseWallpaper,icon:"image",onClick:E},!E&&st&&{label:T.wallpaper,icon:"image",items:[...xo().map(g=>({label:g.label,checked:st.id===g.id,onClick:()=>st.set(g.id)})),st.custom&&{label:st.customLabel||T.yourPicture,checked:st.id==="custom",onClick:()=>st.set("custom")},"separator",{label:T.ownPicture,icon:"upload",onClick:st.choose}]},"separator",{label:T.showDesktop,icon:"showDesktop",onClick:ta},{label:T.closeAll,icon:"close",onClick:pc,disabled:!bt.length},...Li($&&$())];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${pn.className||""} ${q?"oui-busy":""}`,style:pn.style},t(Ni,{apps:Q,wins:bt,focusedId:ze,title:o,logo:n,text:T,clock:b,onClockSettings:x,onOpen:se,onPill:ht,onPillMenu:g=>N(ao(g,"taskbar")),appMenu:ao,onContextMenu:N,pinned:I.pinned,pinnedNames:I.pinnedNames,onBarMenu:N(fc),onClosePill:le,onShowDesktop:W?ta:null,glyph:k,brand:C,tray:r,footer:f}),t("div",{ref:R,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:N(xc),onDragOver:g=>{if(!Ti(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let S=xs(g);xe(M=>M&&M.c===S.c&&M.r===S.r?M:S)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||xe(null)},onDrop:g=>{let S=Ti(g);xe(null),S&&(g.preventDefault(),bc(S,xs(g)))}},f&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},f),Ae&&!I.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:hs(Ae)}),!I.hideIcons&&fs.map(g=>{let S=Dd[I.iconSize];return t("div",{key:g.id,className:"absolute",style:hs(Lt[g.id])},t("button",{type:"button",draggable:Me!==g.id,onDragStart:M=>{M.dataTransfer.effectAllowed="move",M.dataTransfer.setData(ua,g.id),M.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>xe(null),onClick:()=>{Me!==g.id&&se(g.id)},onKeyDown:M=>{Me!==g.id&&(M.key==="Delete"&&(M.preventDefault(),cn(g.id)),M.key==="F2"&&(M.preventDefault(),$e(g.id)))},onContextMenu:N(ao(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${S.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${S.tile} shrink-0 rounded-2xl ${Xn(g)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:Zn(g)},k(g,S.glyph)),Me===g.id?t("input",{ref:M=>{M&&document.activeElement!==M&&(M.focus(),M.select())},defaultValue:ps(g),maxLength:40,"aria-label":T.newNameFor(g.label),onClick:M=>M.stopPropagation(),onKeyDown:M=>{M.stopPropagation(),M.key==="Enter"&&(dn(g.id,M.currentTarget.value),$e(null)),M.key==="Escape"&&$e(null)},onBlur:M=>{dn(g.id,M.currentTarget.value),$e(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${S.text} font-medium leading-tight line-clamp-2 ${pn.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},ps(g))))})),bt.map(g=>{let S=Xe(g.id);return t(mi,{key:g.id,win:g,app:S,text:T,z:10+2*to.indexOf(g.id),focused:g.id===ze,area:P,areaRef:R,onFocus:()=>ee(g.id),onChange:M=>D(g.id,M),onClose:()=>le(g.id),onMinimize:()=>ve(g.id),onToggleMax:()=>va(g.id),onSnapPreview:Y,onBusy:Ne,onHelp:m?()=>m(g.id):null,titleExtra:p?M=>p(g.id,M):null,onTitleMenu:N(ao(g.id,"title")),glyph:k},t(y,{key:Re[g.id]||0},a(g.id,se)))}),fe&&(()=>{let g=Vn({snap:fe},P);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})(),V&&t("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},V)),t(jt,{menu:Qa,onClose:()=>eo(null),label:T.actions}))},Di=jd;var Ud={pages:"Pages",openMenu:"Open the menu",closeMenu:"Close the menu",sidebarNames:"Sidebar with names",sidebarIcons:"Sidebar with icons only"},Ii="(min-width: 768px)",Hd=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Ii).matches,Wd=()=>{let[e,a]=w(Hd);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia(Ii),n=()=>a(o.matches);return n(),o.addEventListener?o.addEventListener("change",n):o.addListener(n),()=>o.removeEventListener?o.removeEventListener("change",n):o.removeListener(n)},[]),e},Ri=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},o))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},n,s?t(zn,{account:s,theme:r}):r&&t(ia,{...r})))),qd=({nav:e,active:a,onSelect:o,onClose:n,panelRef:r,text:s,tones:i})=>{let l=e.filter(u=>!u.section),c=[...new Set(e.filter(u=>u.section).map(u=>u.section))],d=u=>{let m=!u.href&&u.id===a,p=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,b=t(y,null,t(O,{icon:u.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},u.label),t(On,{item:u}),u.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return u.href?t("a",{key:u.id,href:u.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:n,className:p},b):t("button",{key:u.id,type:"button",role:"menuitem",onClick:()=>{n(),o(u.id)},"aria-current":m?"page":void 0,className:p},b)};return t("div",{ref:r,role:"menu","aria-label":s.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},t("div",{className:ot(Ta(i,c,""))},l.map(d)),c.map(u=>t("div",{key:u,className:`pt-1.5 ${ot(Ta(i,c,u))}`},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},u),e.filter(m=>m.section===u).map(d))))},Gd=({nav:e,open:a,onClick:o,buttonRef:n,text:r})=>{let s=e.flatMap(ra).filter(d=>d.tone!=="quiet"),i=s.filter(d=>d.tone==="danger"),l=(i.length?i:s).reduce((d,u)=>d+(Number(u.n)||0),0),c=s.map(d=>d.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:n,type:"button",onClick:o,"aria-label":a?r.closeMenu:r.openMenu,"aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(O,{icon:a?"close":"menu",size:24}),!a&&l>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${i.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},l>99?"99+":l))},Vd=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,nav:i=[],active:l,onSelect:c,navMark:d="bar",navTones:u,credits:m=!0,overlays:p=!0,mediaText:b,wallpaper:x,layout:v,renderPage:f,desktop:_,text:k,children:A})=>{let $={...Ud,...k},E=Wd(),[V,J]=w(!0),[ne,C]=w(!1),W=U(null),T=U(null);zt(ne,C,[W,T]),B(()=>{E&&C(!1)},[E]);let z=r&&{...r,wallpaper:x,layout:v&&f?v:void 0},Q={logo:e,title:a,subtitle:o,actions:n,theme:z,account:s},X=!!(v&&f&&v.current==="desktop"&&v.available),R=t(y,null,p&&t(y,null,t(Da,null),t(ri,{text:b}),t(ii,{text:b,className:!X&&i.length>0?V?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),x&&x.input);if(X)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(Di,{apps:i,renderApp:f,title:a,logo:e,wallpaper:x,initialApp:l,onFocusChange:c,footer:m?t(Bt,{compact:!0}):null,tray:t(y,null,n,s?t(zn,{account:s,theme:z}):z&&t(ia,{...z})),..._}),R);let P=x?x.current:null,I=P?`${P.className||""} ${P.id!=="wash"?"has-wallpaper":""}`:"app-wash",Z=P&&P.style;return E?t("div",{className:`flex h-dvh flex-col ${I} text-gray-900 dark:text-gray-100`,style:Z},t(Ri,{...Q,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>J(!V),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":V?$.sidebarIcons:$.sidebarNames,title:V?$.sidebarIcons:$.sidebarNames,"aria-expanded":V},t(O,{icon:V?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(Ks,{items:i,active:l,onSelect:c,mark:d,tones:u,open:V,footer:m?t(Bt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},A)),R):t("div",{className:`min-h-dvh ${I} text-gray-900 dark:text-gray-100`,style:Z&&{...Z,backgroundAttachment:"fixed"}},t(Ri,{...Q}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},A,m&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(Bt,{compact:!0}))),i.length>0&&t(y,null,ne&&t(qd,{nav:i,active:l,onSelect:c,onClose:()=>C(!1),panelRef:W,text:$,tones:u}),t(Gd,{nav:i,open:ne,onClick:()=>C(!ne),buttonRef:T,text:$})),R)},rr=Vd;var Kd={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Yd=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Jd=({kind:e="restart",name:a="The server",check:o=Yd,onBack:n=()=>window.location.reload(),text:r})=>{let s={...Kd,...r},i=k=>typeof s[k]=="function"?s[k](a):s[k],[l,c]=w(!1),[d,u]=w(!1),[m,p]=w(!1);B(()=>{let k=Date.now(),A=!1,$=!1,E=null,V=async()=>{if(A)return;let J=await o();if(A)return;if(!J&&!$&&($=!0,c(!0)),J&&$&&e!=="shutdown"){u(!0),E=setTimeout(n,2500);return}if(!J&&e==="shutdown")return;let ne=Date.now()-k;(!$&&ne>2*60*1e3||ne>10*60*1e3)&&p(!0),E=setTimeout(V,3e3)};return E=setTimeout(V,2e3),()=>{A=!0,clearTimeout(E)}},[e]);let b=e==="shutdown",x=b&&l,v=d||x?"done":m?"late":"waiting",f=i(b?x?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),_=i(b?x?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":f},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${v==="done"?b?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":v==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},v==="done"?t(O,{icon:b?"power":"check",size:30}):v==="late"?t(O,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},f),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},_),(v==="late"||v==="done"&&!b)&&t("div",{className:"mt-6 flex justify-center"},t(H,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},sr=Jd;var Xd=({tab:e,icon:a=e?.icon,title:o=e?.label,subtitle:n=e?.subtitle,warning:r=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=oa(So),u=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(O,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},o),n&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},n),r&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(O,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,r)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,u,t("div",{className:"mt-4"},l)):u},ct=Xd;var Zd=({items:e,value:a,onChange:o,tone:n,ground:r="panel",label:s})=>t("div",{className:`oui-page-bar ${r==="panel"?"panel rounded-2xl":"is-inset"}`},t("div",{role:"tablist","aria-label":s,onKeyDown:ui,className:`oui-col-bar oui-col-group ${ot(n)}`},e.map(i=>{let l=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","data-oui-row":!0,"aria-selected":l,title:i.title,disabled:i.disabled,onClick:()=>o(i.id),className:`oui-col-row ${l?"is-selected":""} ${i.hue?`oui-hue-${i.hue}`:""}`},(i.icon||i.glyph)&&t(di,{icon:i.icon},i.glyph),t("span",{className:"oui-col-text"},t("span",{className:"oui-col-label"},i.label)),i.count!=null&&t("span",{className:"oui-col-status"},i.count))}))),Qd=({bar:e=!1,items:a,value:o,onChange:n,...r})=>e?t(Zd,{items:a,value:o,onChange:n,...r}):t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},a.map(s=>{let i=s.id===o;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,onClick:()=>n(s.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${i?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&t(O,{icon:s.icon,size:16,className:"shrink-0"}),t("span",null,s.label),s.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},s.count),i&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),Lo=Qd;var Fi={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},eu=({status:e="default",label:a,title:o,children:n,className:r=""})=>t("span",{title:o,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${Fi[e]||Fi.default} ${r}`},a??n);var Le=eu;var tu="dark:bg-blue-500/20! dark:text-blue-300!",au="py-0! text-[10px]!",zi={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},ou="bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300",nu=({items:e,className:a="",joined:o=!1,small:n=!1,wrap:r=!1,title:s,onClick:i})=>{let l=(e||[]).filter(Boolean);if(!l.length)return null;let c=d=>t(y,null,d.icon&&t(O,{icon:d.icon,size:n?10:11,className:d.flip?"rotate-180":""}),d.label);return o&&(l.length>1||r||i)?t(i?"button":"span",{type:i?"button":void 0,onClick:i,title:s,className:`inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums divide-x ${r?"rounded-xl text-left":"rounded-full whitespace-nowrap"} ${i?"transition hover:brightness-95 dark:hover:brightness-125":""} divide-black/10 dark:divide-white/10 ${n?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},l.map((u,m)=>t("span",{key:`${m}-${u.label}`,title:u.title||(!s&&typeof u.label=="string"?u.label:void 0),className:`inline-flex items-center gap-1 px-2 ${typeof u.label=="string"&&u.label.length>16?"min-w-0":"shrink-0"} ${n?"":"py-0.5"} ${u.mono?"font-mono":""} ${u.tone||zi[u.status]||(r?ou:zi.default)}`},u.icon&&t(O,{icon:u.icon,size:n?10:11,className:`shrink-0 ${u.flip?"rotate-180":""}`}),t("span",{className:r?"min-w-0 wrap-anywhere":"truncate"},u.label)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${n?"shrink-0":""} ${a}`},l.map((d,u)=>d.tone?t("span",{key:`${u}-${d.label}`,title:d.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${n?"text-[10px]":"py-0.5 text-xs"} ${d.mono?"font-mono":""} ${d.tone}`},c(d)):t(Le,{key:`${u}-${d.label}`,status:d.status,title:d.title,className:`oui-chip px-2! tabular-nums ${d.status==="info"?tu:""} ${n?au:""} ${d.mono?"font-mono!":""}`},c(d))))},dt=nu;var ru=({title:e,subtitle:a,pills:o,children:n,className:r="",bodyClass:s,actions:i,icon:l,iconTone:c,iconSpin:d=!1,overflow:u="hidden",glass:m=!1,flush:p=!1,fill:b=!1,state:x,...v})=>{!o&&a&&a.type===dt&&(o=a,a=null);let f=`${s!==void 0?s:p?"":"p-4"} ${b?"flex-1 min-h-0":""}`;return t("div",{...v,"data-oui-state":x||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${u==="visible"?"overflow-visible":"overflow-hidden"} ${b?"h-full flex flex-col":""} ${r}`},(e||i||o)&&t("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},l&&t(Ve,{icon:l,tone:c,spin:d}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(o||i)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},o&&t("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},o),i&&t("div",{className:`flex flex-wrap items-center justify-end max-w-full ${o?"oui-head-actions gap-1.5":"gap-2"}`},i))),t("div",{className:f},n))},Ke="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",he=({label:e,value:a,mono:o=!0,tone:n,extra:r,truncate:s=!1,className:i="",state:l})=>t("div",{className:`${Ke} px-3 py-2 ${s?"min-w-0":""} ${i}`,"data-oui-state":l||void 0},t("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${s?"truncate":""}`},e),t("div",{className:`text-sm ${o?"font-mono":"font-medium"} ${s?"truncate":"wrap-break-word"} ${n||"text-gray-900 dark:text-white"}`},s?t("span",{className:"font-semibold"},a):a,r&&t("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},r)));var de=ru;var su=({items:e,value:a,onChange:o,className:n="",size:r="sm"})=>t("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${n}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>o(s.id),className:`whitespace-nowrap ${r==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.icon&&t(O,{icon:s.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),ut=su;var Oe=16,$t=12,At=8,iu=({W:e,H:a,t:o,h:n,x:r,flat:s})=>{let i=e+r;return[`M${Oe} 0H${e-Oe}A${Oe} ${Oe} 0 0 1 ${e} ${Oe}`,s?`V${o}`:`V${o-At}A${At} ${At} 0 0 0 ${e+At} ${o}`,`H${i-$t}A${$t} ${$t} 0 0 1 ${i} ${o+$t}V${o+n-$t}A${$t} ${$t} 0 0 1 ${i-$t} ${o+n}`,`H${e+At}A${At} ${At} 0 0 0 ${e} ${o+n+At}`,`V${a-Oe}A${Oe} ${Oe} 0 0 1 ${e-Oe} ${a}H${Oe}A${Oe} ${Oe} 0 0 1 0 ${a-Oe}V${Oe}A${Oe} ${Oe} 0 0 1 ${Oe} 0Z`].join("")},lu=(e,a,o)=>{let n=e.W+e.x,r=a?"":` transform="translate(${n} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${e.H}" viewBox="0 0 ${n} ${e.H}"><path${r} d="${iu(e)}" ${o}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},cu=({tabs:e=[],value:a,onChange:o,side:n="right",size:r="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:b="Views",children:x})=>{let v=U(null),f=U(null),_=n!=="left",k=r==="lg",A=e.find(z=>z.id===a)||e[0],$=d&&(s!==void 0?!!(s||c):!!(A&&A.label)),[E,V]=w(null);Ee(()=>{let z=f.current&&f.current.querySelector('[role="tabpanel"]'),Q=$&&z?z.firstElementChild:null;if(!Q){V(null);return}let X=()=>V(Q.offsetHeight);if(X(),typeof ResizeObserver>"u")return;let R=new ResizeObserver(X);return R.observe(Q),()=>R.disconnect()},[$,a]);let[J,ne]=w(null),C=A&&e[0]&&A.id===e[0].id;Ee(()=>{let z=f.current&&f.current.querySelector('[role="tabpanel"]');if(!z||!v.current)return;let Q=()=>{let R=v.current.querySelector('[aria-selected="true"]');if(!R||!v.current.offsetParent){ne(null);return}let P=z.getBoundingClientRect(),I=R.getBoundingClientRect();ne({W:Math.round(P.width),H:Math.round(P.height),t:Math.round(I.top-P.top),h:Math.round(I.height),x:(k?44:36)-2,flat:$&&C})};if(Q(),typeof ResizeObserver>"u")return;let X=new ResizeObserver(Q);return X.observe(z),X.observe(v.current),()=>X.disconnect()},[a,k,$,e.length]);let T=t("div",{ref:v,role:"tablist","aria-label":b,"aria-orientation":"vertical",onKeyDown:z=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(z.key)===-1)return;z.preventDefault();let Q=e.filter(I=>!I.disabled),X=Q.findIndex(I=>I.id===a),R=X;z.key==="ArrowDown"&&(R=(X+1)%Q.length),z.key==="ArrowUp"&&(R=(X-1+Q.length)%Q.length),z.key==="Home"&&(R=0),z.key==="End"&&(R=Q.length-1),o(Q[R].id);let P=v.current&&v.current.querySelector(`[data-tab="${Q[R].id}"]`);P&&P.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${k?"w-11":"w-9"} pb-6 ${$?"":"pt-6"} ${_?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:$?{paddingTop:`${E??60}px`}:void 0},e.map(z=>{let Q=z.id===A?.id,X=z.count!=null&&z.count!==0;return t("button",{key:z.id,type:"button",role:"tab","data-tab":z.id,"aria-selected":Q,"aria-label":z.label,tabIndex:Q?0:-1,disabled:z.disabled,onClick:()=>o(z.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${_?"rounded-r-xl":"rounded-l-xl"} ${k?`${_?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${Q?`panel oui-sidetab-on ${k?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${k?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},Q&&!($&&z.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${_?"oui-curve-tl":"oui-curve-tr"}`}),Q&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${_?"oui-curve-bl":"oui-curve-br"}`}),t(O,{icon:z.icon||"layers",size:16,className:`shrink-0 ${k?_?"rotate-90":"-rotate-90":""}`}),k&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${_?"":"rotate-180"}`},z.label),X&&t("span",{className:`absolute -top-1 ${_?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${z.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},z.count>99?"99+":z.count),!Q&&!k&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${_?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},z.label,X?` \xB7 ${z.count}`:""))}));return t("div",{className:p},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(ut,{size:"xs",value:a,onChange:o,items:e.map(z=>({id:z.id,label:z.label,count:z.count,disabled:z.disabled}))})),t("div",{ref:f,className:`relative isolate flex items-stretch ${J?"oui-has-shape":""}`},T,t(de,{role:"tabpanel","aria-label":A?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${_?"order-1":"order-2"} ${J?`oui-tabbed ${_?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:J?{"--oui-x":`${J.x}px`,"--oui-shape":lu(J,_,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?s!==void 0?s:A?.label:void 0,subtitle:d?s!==void 0?i:A?.subtitle:void 0,icon:d?s!==void 0?l:A?.icon:void 0,actions:d?c:void 0},x)))},Ha=cu;var du=({tabs:e,value:a,onChange:o,children:n,className:r="",glass:s=!1})=>e.length===1?t(de,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:r,glass:s},n):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${r}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>o(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(Ve,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},n)),ir=du;var Bi={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},Oo=({checked:e,disabled:a,onChange:o,size:n="md",className:r="",...s})=>{let i=Bi[n]||Bi.md;return t("span",{className:`relative inline-flex shrink-0 ${r}`},t("input",{...s,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!e,disabled:a,onChange:o}),t("span",{"aria-hidden":"true",className:`block ${i.track} rounded-full transition-colors duration-200 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${i.knob} rounded-full bg-white shadow transition-transform duration-200 ${e?i.on:""} ${a?"opacity-80":""}`}))},uu=({checked:e,onChange:a,disabled:o,label:n,size:r="md",className:s="",children:i})=>{let l=t(Oo,{size:r,checked:e,disabled:o,"aria-label":i?void 0:n,className:i?"":s,onChange:c=>{a&&a(c.currentTarget.checked)}});return i?t("label",{className:`inline-flex items-start gap-3 ${r==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${o?"cursor-default":"cursor-pointer"} ${s}`},l,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):l},yt=uu;var pu=(e,a,o)=>o>a?Math.min(1,Math.max(0,(Number(e)-a)/(o-a))):0;function Wa({value:e,min:a=0,max:o=100,step:n=1,onInput:r,onChange:s,format:i=String,showValue:l=!0,ends:c=!1,disabled:d,className:u="",...m}){let p=pu(e,a,o),b=i(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":p}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:o,step:n,value:e,disabled:d,"aria-valuetext":b,onInput:x=>r&&r(Number(x.currentTarget.value)),onChange:x=>s&&s(Number(x.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},b)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,i(a)),t("span",null,i(o)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},b))}function Po({items:e,value:a,onChange:o,names:n,disabled:r,className:s="",...i}){let l=e.length,c=Math.max(0,e.findIndex(k=>k.id===a)),d=l>1?c/(l-1):0,u=(n||(l<=5?"all":"value"))==="all",[m,p]=w(!1),b=U(null);Ee(()=>{let k=b.current;if(!k)return;let A=()=>{let E=[...k.children].map(J=>J.getBoundingClientRect()),V=!1;if(E.some(J=>J.width>0))for(let J=0;J+1<E.length;J++)E[J].right+8>E[J+1].left&&(V=!0);p(V)};A();let $=typeof ResizeObserver<"u"?new ResizeObserver(A):null;return $&&$.observe(k),()=>$&&$.disconnect()},[u,l,e.map(k=>k.label).join(`
`)]);let x=u&&!m,v=k=>l>1?`calc(12px + (100% - 24px) * ${k/(l-1)})`:"12px",f=e[c]?e[c].label:"",_="calc((var(--oui-field-h, 28px) - 24px) / 2)";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${r?"opacity-50":""} ${s}`},t("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:_}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((k,A)=>t("span",{key:k.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${A<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:v(A)}}))),u&&t("div",{"aria-hidden":"true",ref:b,className:`relative ${x?"h-5 mt-1":"h-0 invisible"}`},e.map((k,A)=>t("span",{key:k.id,className:`absolute top-0 whitespace-nowrap text-xs ${A===0?"":A===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${A===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:A===0?"0":A===l-1?"100%":v(A)}},k.label))),t("input",{...i,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:x?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:r,"aria-valuetext":f,onInput:k=>{let A=e[Number(k.currentTarget.value)];A&&A.id!==a&&o&&o(A.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${_} + 2px)`}})),!x&&t("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},f))}var lr=(e,a=!0,o="oneui_autorefresh")=>{let n=`${o}:${e}`,[r,s]=w(()=>{try{let l=localStorage.getItem(n);return l?l==="on":a}catch{return a}});return[r,l=>{s(l);try{localStorage.setItem(n,l?"on":"off")}catch{}}]},mu=({on:e,onChange:a,onRefresh:o,busy:n=!1,every:r,label:s="Auto-refresh",refreshLabel:i="Refresh",everyLabel:l=c=>`Updating every ${c}s`})=>t("div",{className:"flex items-center gap-2"},t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:r?l(r):void 0},t(Oo,{checked:e,onChange:c=>a(c.currentTarget.checked)}),t("span",null,s)),o&&t(H,{variant:"secondary",icon:"refresh",spin:n,onClick:o,disabled:n},i)),cr=mu;var gu=440,qa=4,dr=8,fu=5,bu={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],nvmeR:[61,82.5],ram:[93,38],sata:[77,107]};var hu={"":"bg-gray-500/10 text-gray-700 dark:text-gray-200",warn:"bg-amber-500/15 text-amber-700 dark:text-amber-400",bad:"bg-red-500/15 text-red-700 dark:text-red-400"},Ui=()=>t("svg",{viewBox:"0 0 120 120",className:"w-full h-full",fill:"none","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},t("g",{className:"text-gray-600 dark:text-gray-300",stroke:"currentColor"},t("path",{d:"M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35"}),t("rect",{x:"17",y:"19",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"29",width:"8",height:"20",rx:"0.6"}),t("rect",{x:"17",y:"53",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"94",width:"8",height:"8",rx:"0.6"}),t("rect",{x:"32",y:"22",width:"35",height:"35",rx:"3"}),t("rect",{x:"74",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"89",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"71",y:"104",width:"12",height:"6"})),t("g",{className:"text-blue-500",stroke:"currentColor"},t("rect",{x:"42",y:"32",width:"15",height:"15"}),t("path",{d:"M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4"}),t("rect",{x:"32",y:"66",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"79",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"92",width:"35",height:"7",rx:"1"}),t("circle",{cx:"88",cy:"88",r:"6.5"}),t("path",{d:"M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0"}))),xu=({cpu:e,graphics:a=[],cards:o=[],ports:n=[],nvme:r=[],memory:s,drives:i=[],more:l=d=>`and ${d} more`,onMore:c={}})=>{let d=(_,k,A,$)=>(_.length<=k?_:[..._.slice(0,k-1),{key:`${A}-more`,name:l(_.length-k+1),onClick:$}]).map(E=>({...E,at:A})),u=d(o,qa,"slot",c.cards),m=d(n,qa,"port",c.ports),p=(e?1:0)+a.length+u.length+m.length,b=Math.min(r.length,qa),x=p+b>fu&&1+Math.min(i.length,dr)+b<p+b,v=d(r,x?Math.max(qa,dr-i.length):qa,x?"nvmeR":"nvme",c.nvme),f=_=>_.filter(Boolean).map(k=>({...k,pills:(k.pills||[]).filter(A=>A&&A.text)}));return{left:f([e&&{...e,key:"cpu",at:"cpu"},...a.map(_=>({..._,at:"igpu"})),...u,...x?[]:v,...m]),right:f([s&&{...s,key:"ram",at:"ram"},...x?v:[],...d(i,dr,"sata",c.drives)])}},vu=({part:e,side:a})=>{let o=e.onClick?"button":"div",n=a==="left";return t(o,{type:e.onClick?"button":void 0,onClick:e.onClick,title:[e.name,e.title].filter(Boolean).join(" \xB7 "),"data-at":e.at,className:`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${n?"items-end text-right self-end":"items-start text-left self-start"}`},t("span",{className:"block max-w-full truncate text-[11px] leading-4 font-medium text-gray-900 dark:text-white"},e.type||e.name),e.pills.length>0&&t("span",{className:`flex flex-wrap gap-1 ${n?"justify-end":""}`},e.pills.map(r=>t("span",{key:r.text,title:r.title,className:`px-1.5 py-px rounded-md text-[10px] leading-[14px] font-medium tabular-nums whitespace-nowrap ${hu[r.tone||""]}`},r.text))))},ji=({parts:e,side:a})=>{let o=[];return e.forEach(n=>{let r=o[o.length-1];r&&r[0].at===n.at?r.push(n):o.push([n])}),t("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},o.map(n=>t("div",{key:n[0].at,className:"flex flex-col gap-1.5 min-w-0"},n.map(r=>t(vu,{key:r.key,part:r,side:a})))))},yu=(e,a,o)=>{let n=e.getBoundingClientRect(),r=a.getBoundingClientRect();if(!n.width||!r.width)return[];let s={};return e.querySelectorAll(".oui-board-item").forEach(i=>{let l=i.getBoundingClientRect(),c=l.left<r.left;(s[i.dataset.at]||(s[i.dataset.at]={left:c,rows:[]})).rows.push({x:(c?l.right+6:l.left-6)-n.left,y:l.top+8-n.top})}),Object.keys(s).map(i=>{let{left:l,rows:c}=s[i],d=l?r.left-n.left-4:r.right-n.left+4,u=c.map(_=>_.y),m=Math.min(...u),p=Math.max(...u),b=r.left-n.left+o[i][0]/120*r.width,x=r.top-n.top+o[i][1]/120*r.height,v=Math.min(p,Math.max(m,x)),f=c.map(_=>`M${_.x.toFixed(1)} ${_.y.toFixed(1)}H${d.toFixed(1)}`).join("")+(p>m?`M${d.toFixed(1)} ${m.toFixed(1)}V${p.toFixed(1)}`:"")+`M${d.toFixed(1)} ${v.toFixed(1)}L${b.toFixed(1)} ${x.toFixed(1)}`;return{at:i,d:f,tx:b,ty:x}})},wu=({onWide:e,drawing:a,at:o,lineClass:n="text-blue-500 dark:text-blue-400",children:r,...s})=>{let i=U(null),l=U(null),[c,d]=w(!1),[u,m]=w([]);B(()=>{e&&e(c)},[c]);let p=()=>{let x=i.current;if(!x)return;let v=x.clientWidth>=gu;d(v);let f=v&&l.current?yu(x,l.current,{...bu,...o}):[];m(_=>JSON.stringify(_)===JSON.stringify(f)?_:f)};Ee(p),B(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p);let x=new ResizeObserver(()=>requestAnimationFrame(p));return x.observe(i.current),()=>x.disconnect()},[]);let b=c?xu(s):null;return t("div",{ref:i,className:c?"relative h-full grid grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)] gap-x-7":"absolute inset-0"},c&&t(ji,{parts:b.left,side:"left"}),t("div",{ref:l,className:`group/pic ${c?"relative w-full aspect-square self-center":"absolute inset-0"}`},t("div",{className:"absolute inset-0"},a||t(Ui,null)),r),c&&t(ji,{parts:b.right,side:"right"}),c&&t("svg",{className:`absolute inset-0 w-full h-full pointer-events-none ${n}`,fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"},u.map(x=>t("g",{key:x.at},t("path",{d:x.d,opacity:"0.75"}),t("circle",{cx:x.tx,cy:x.ty,r:"3",fill:"currentColor",stroke:"none"})))))},ur=wu;var Wi=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",pr=22,Hi=2*Math.PI*pr,ku=e=>`${e}%`,Nu=({pct:e,label:a,value:o,sub:n,title:r,tone:s,size:i=56,format:l=ku})=>{let c=e!=null&&!Number.isNaN(Number(e)),d=c?Math.max(0,Math.min(100,Number(e))):0,u=o!==void 0?o:c?l(Math.round(Number(e))):"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:r},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:pr,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&t("circle",{cx:"28",cy:"28",r:pr,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":Hi,"stroke-dashoffset":Hi*(1-d/100),className:`${s||Wi(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=64?"text-xs":"text-[11px]"}`},u)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),n&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},n))},Ze=Nu;var _u=2e3,qi={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},Ga=[],Su=()=>{let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}};var Do=0,Ro=null,Cu=()=>(Do||(Ro=Su()),Do+=1,()=>{Do-=1,!Do&&Ro&&(Ro(),Ro=null)}),Mu='canvas, .xterm, [contenteditable="true"], [data-own-escape]',$u=({isOpen:e,onClose:a,title:o,children:n,message:r,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:u="primary",confirmIcon:m="check",confirmDisabled:p=!1,headerExtra:b,hideClose:x=!1,scrollBody:v=!0,type:f,iconSize:_,cancelLabel:k="Cancel",closeLabel:A="Close",successLabel:$="Success"})=>{let E=f==="success",V=U(!1),[J,ne]=w(!1),C=U(a);C.current=a,B(()=>{if(!e)return;let X={};Ga.push(X);let R=Cu(),P=I=>{if(I.key!=="Escape"||I.defaultPrevented||Ga[Ga.length-1]!==X||V.current)return;let Z=I.composedPath&&I.composedPath()[0]||I.target;Z&&Z.closest&&Z.closest(Mu)||[...document.querySelectorAll('[role="menu"]')].some(fe=>fe.getClientRects().length>0)||(I.preventDefault(),C.current&&C.current())};return window.addEventListener("keydown",P),()=>{window.removeEventListener("keydown",P),Ga.splice(Ga.indexOf(X),1),R(),V.current=!1,ne(!1)}},[e]),B(()=>{if(!e||!E||!a)return;let X=setTimeout(a,_u);return()=>clearTimeout(X)},[e,E,a]);let W=X=>{if(V.current||p||!c)return;let R;V.current=!0;try{R=c(X)}catch(P){throw V.current=!1,P}if(R&&typeof R.then=="function"){ne(!0);let P=()=>{V.current=!1,ne(!1)};Promise.resolve(R).finally(P)}else V.current=!1};if(!e)return null;let z=i===!1||!l?null:i||(c?t(y,null,t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:_},k),t(H,{onClick:W,variant:u,icon:m,iconSize:_,disabled:J||p},d)):t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:_},A)),Q=E?t("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:X=>X.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(O,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},o||$),(r||n)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},r||n)):t("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${qi[s]||qi.md} max-sm:max-w-none w-full`,onClick:X=>X.stopPropagation()},t("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},t("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${b?"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},o),b&&t("div",{className:"flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0"},b),!x&&t("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":A},t(O,{icon:"close",size:20}))),t("div",{className:v?"px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible":"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},n||r&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},r)),z&&t("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},z));return t(To.Provider,{value:!1},t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none",role:"dialog","aria-modal":"true","aria-label":typeof o=="string"?o:void 0,"data-modal":!0},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),t("div",{className:`flex min-h-full items-center justify-center box-border ${E?"p-3":"p-0 sm:p-3"}`},Q)))},Ue=$u;var Io=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let o=document.execCommand("copy");return document.body.removeChild(a),o}catch{return!1}},Au=({label:e,value:a,className:o=""})=>{let[n,r]=w(""),s=U(null);B(()=>()=>clearTimeout(s.current),[]);let i=vt(async l=>{l.preventDefault(),l.stopPropagation();let c=await Io(a);r(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>r(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${o}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${n?"opacity-100":"opacity-0"} ${n==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},n==="failed"?"Press Ctrl+C":n==="copied"?"Copied":"")):null},Fo=Au;function Eu(e,a){for(var o in a)e[o]=a[o];return e}function Gi(e,a){for(var o in e)if(o!=="__source"&&!(o in a))return!0;for(var n in a)if(n!=="__source"&&e[n]!==a[n])return!0;return!1}function Vi(e,a){this.props=e,this.context=a}(Vi.prototype=new at).isPureReactComponent=!0,Vi.prototype.shouldComponentUpdate=function(e,a){return Gi(this.props,e)||Gi(this.state,a)};var Ki=re.__b;re.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Ki&&Ki(e)};var ab=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var Lu=re.__e;re.__e=function(e,a,o,n){if(e.then){for(var r,s=a;s=s.__;)if((r=s.__c)&&r.__c)return a.__e==null&&(a.__e=o.__e,a.__k=o.__k||[]),r.__c(e,a)}Lu(e,a,o,n)};var Yi=re.unmount;function tl(e,a,o){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(n){typeof n.__c=="function"&&n.__c()}),e.__c.__H=null),(e=Eu({},e)).__c!=null&&(e.__c.__P===o&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(n){return tl(n,a,o)})),e}function al(e,a,o){return e&&o&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return al(n,a,o)}),e.__c&&e.__c.__P===a&&(e.__e&&o.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=o)),e}function mr(){this.__u=0,this.o=null,this.__b=null}function ol(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function zo(){this.i=null,this.l=null}re.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),Yi&&Yi(e)},(mr.prototype=new at).__c=function(e,a){var o=a.__c,n=this;n.o==null&&(n.o=[]),n.o.push(o);var r=ol(n.__v),s=!1,i=function(){s||n.__z||(s=!0,o.__R=null,r?r(c):c())};o.__R=i;var l=o.__P;o.__P=null;var c=function(){if(!--n.__u){if(n.state.__a){var d=n.state.__a;n.__v.__k[0]=al(d,d.__c.__P,d.__c.__O)}var u;for(n.setState({__a:n.__b=null});u=n.o.pop();)u.__P=l,u.forceUpdate()}};n.__u++||32&a.__u||n.setState({__a:n.__b=n.__v.__k[0]}),e.then(i,i)},mr.prototype.componentWillUnmount=function(){this.o=[]},mr.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var o=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=tl(this.__b,o,n.__O=n.__P)}this.__b=null}var r=a.__a&&t(y,null,e.fallback);return r&&(r.__u&=-33),[t(y,null,a.__a?null:e.children),r]};var Ji=function(e,a,o){if(++o[1]===o[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(o=e.i;o;){for(;o.length>3;)o.pop()();if(o[1]<o[0])break;e.i=o=o[2]}};function Ou(e){return this.getChildContext=function(){return e.context},e.children}function Pu(e){var a=this,o=e.h;if(a.componentWillUnmount=function(){Pt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==o&&a.componentWillUnmount(),!a.v){for(var n=a.__v;n!==null&&!n.__m&&n.__!==null;)n=n.__;a.h=o,a.v={nodeType:1,parentNode:o,childNodes:[],__k:{__m:n.__m},contains:function(){return!0},namespaceURI:o.namespaceURI,insertBefore:function(r,s){this.childNodes.push(r),a.h.insertBefore(r,s)},removeChild:function(r){this.childNodes.splice(this.childNodes.indexOf(r)>>>1,1),a.h.removeChild(r)}}}Pt(t(Ou,{context:a.context},e.__v),a.v)}function nl(e,a){var o=t(Pu,{__v:e,h:a});return o.containerInfo=a,o}(zo.prototype=new at).__a=function(e){var a=this,o=ol(a.__v),n=a.l.get(e);return n[0]++,function(r){var s=function(){a.props.revealOrder?(n.push(r),Ji(a,e,n)):r()};o?o(s):s()}},zo.prototype.render=function(e){this.i=null,this.l=new Map;var a=Ct(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var o=a.length;o--;)this.l.set(a[o],this.i=[1,0,this.i]);return e.children},zo.prototype.componentDidUpdate=zo.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,o){Ji(e,o,a)})};var Du=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Ru=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Iu=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Fu=/[A-Z0-9]/g,zu=typeof document<"u",Bu=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};at.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(at.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Xi=re.event;re.event=function(e){return Xi&&(e=Xi(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var rl,ju={configurable:!0,get:function(){return this.class}},Zi=re.vnode;re.vnode=function(e){typeof e.type=="string"&&function(a){var o=a.props,n=a.type,r={},s=n.indexOf("-")==-1;for(var i in o){var l=o[i];if(!(i==="value"&&"defaultValue"in o&&l==null||zu&&i==="children"&&n==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in o&&o.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||n!=="input"&&n!=="textarea"||Bu(o.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":Iu.test(i)&&(i=c):c=i="oninput":s&&Ru.test(i)?i=i.replace(Fu,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&r[i=c]&&(i="oninputCapture"),r[i]=l}}n=="select"&&(r.multiple&&Array.isArray(r.value)&&(r.value=Ct(o.children).forEach(function(d){d.props.selected=r.value.indexOf(d.props.value)!=-1})),r.defaultValue!=null&&(r.value=Ct(o.children).forEach(function(d){d.props.selected=r.multiple?r.defaultValue.indexOf(d.props.value)!=-1:r.defaultValue==d.props.value}))),o.class&&!o.className?(r.class=o.class,Object.defineProperty(r,"className",ju)):o.className&&(r.class=r.className=o.className),a.props=r}(e),e.$$typeof=Du,Zi&&Zi(e)};var Qi=re.__r;re.__r=function(e){Qi&&Qi(e),rl=e.__c};var el=re.diffed;re.diffed=function(e){el&&el(e);var a=e.props,o=e.__e;o!=null&&e.type==="textarea"&&"value"in a&&a.value!==o.value&&(o.value=a.value==null?"":a.value),rl=null};var Pe="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",we="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",wt="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var Uu=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Va=e=>String(e).padStart(2,"0"),Hu=()=>{let e=new Date;return`${Va(e.getHours())}:${Va(e.getMinutes())}`},Wu=({anchor:e,open:a,onClose:o,children:n,width:r=288})=>{let s=U(null),[i,l]=w(null);if(Ee(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(Uu()){l({sheet:!0});return}let p=e.current.getBoundingClientRect(),b=s.current?s.current.offsetHeight:320,x=Math.min(Math.max(8,p.left),window.innerWidth-r-8),v=p.bottom+6,f=v+b>window.innerHeight-8&&p.top-b-6>8?p.top-b-6:v;l({top:f,left:x})};d();let u=requestAnimationFrame(d),m=p=>{s.current&&p.target instanceof Node&&s.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,r]),B(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||o()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,o,e]),!a)return null;let c=i&&i.sheet;return nl(t(y,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:r}},n)),document.body)},De=40,qu=5,sl=5,il=({count:e,step:a=1,value:o,fallback:n,onPick:r,label:s})=>{let i=U(null),[l,c]=w(0),d=U(null),u=U(null),m=Math.floor(sl/2)*e,p=v=>(v%e+e)%e;Ee(()=>{let v=(m+(o??n))*De;i.current.scrollTop=v,c(v),u.current=o??n},[]),B(()=>{let v=i.current;o==null||p(Math.round(v.scrollTop/De))===o||v.scrollTo({top:(m+o)*De,behavior:"smooth"})},[o]),B(()=>()=>clearTimeout(d.current),[]);let b=()=>{let v=i.current;c(v.scrollTop);let f=p(Math.round(v.scrollTop/De));u.current!==f&&(u.current=f,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let _=Math.round(v.scrollTop/De),k=p(_);_!==m+k&&(v.scrollTop=(m+k)*De),k!==o&&r(k)},150)},x=[];for(let v=0;v<e*sl;v++){let f=(v*De-l)/De,_=Math.min(Math.abs(f),3);x.push(t("div",{key:v,onClick:()=>i.current.scrollTo({top:v*De,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${_<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${De}px`,fontSize:_<.5?"22px":"19px",opacity:1-_*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-f*20))}deg)`}},Va(p(v)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*De}px`,height:`${De}px`}}),t("div",{ref:i,onScroll:b,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:v=>{(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),i.current.scrollBy({top:v.key==="ArrowDown"?De:-De,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${De*qu}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*De}px`}}),x,t("div",{style:{height:`${2*De}px`}}))))},gr="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",Gu={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},Vu=({value:e,onChange:a,step:o=5,start:n="07:00",placeholder:r="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let u={...Gu,...d},m=60%o===0&&o>0?o:5,p=U(null),[b,x]=w(!1),[v,f]=w(""),[_,k]=e?e.split(":").map(Number):[null,null],[A,$]=n.split(":").map(Number);B(()=>{b&&f(e||"")},[b,e]);let E=(J,ne,C)=>{a(`${Va(J)}:${Va(ne)}`),C&&x(!1)},V=()=>{let J=v.trim().replace(/[.,]/,":"),ne=/^(\d{1,2})(?::?(\d{2}))?$/.exec(J);if(!ne)return;let C=Number(ne[1]),W=Number(ne[2]||0);C<24&&W<60&&E(C,W,!0)};return t(y,null,t("button",{ref:p,type:"button",onClick:()=>x(!b),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":b,className:`${Pe} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||r),t(O,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(Wu,{anchor:p,open:b,onClose:()=>x(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Pe} text-center text-base font-semibold tabular-nums`,value:v,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:J=>f(J.currentTarget.value),onKeyDown:J=>{J.key==="Enter"&&(J.preventDefault(),V())},onBlur:V}),t("button",{type:"button",className:`${gr} whitespace-nowrap`,onClick:()=>{let[J,ne]=Hu().split(":").map(Number);E(J,ne,!0)}},u.now)),t("div",{className:"flex items-center gap-1 px-2"},t(il,{count:24,value:_,fallback:A||0,label:u.hour,onPick:J=>E(J,k??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(il,{key:m,count:60/m,step:m,value:k==null?null:Math.round(k/m)%(60/m),fallback:Math.round(($||0)/m)%(60/m),label:u.minute,onPick:J=>E(_??(A||0),J*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:gr,onClick:()=>{a(""),x(!1)}},u.clear):t("span",null),t("button",{type:"button",className:gr,onClick:()=>x(!1)},u.done))))},Bo=Vu;var ll={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},fr=({message:e,size:a=16,className:o=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${o}`},t("div",{className:`inline-block ${ll[a]||ll[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),jo=({icon:e="info",children:a,className:o=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${o}`},t(O,{icon:e,size:22,className:"text-gray-400"}),a),cl={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},Ku={info:"info",success:"success",warning:"warning",error:"error"},Ut=({tone:e="info",icon:a,title:o,children:n,className:r="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${cl[e]||cl.info} ${r}`},t(O,{icon:a||Ku[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},o&&t("div",{className:"font-semibold"},o),n),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(O,{icon:"close",size:16}))),Ht=({value:e,tone:a="bg-blue-500",className:o=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${o}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var dl=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},br=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},Yu=e=>e>=90?"red":e>=70?"amber":"green",Ju={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},Xu=e=>Math.max(0,Math.min(100,Number(e)||0)),ul=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Zu=({label:e,items:a,peak:o})=>{let n=r=>r>0&&o>0?Math.max(2,Math.min(100,r/o*100)):0;return t("div",{className:`${Ke} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(r=>t("div",{key:r.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},r.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},r.text??(r.value==null?"\u2014":dl(r.value)))),t("div",{className:"mt-0.5"},t(ul,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${r.tone||"bg-blue-500"}`,style:{width:`${n(r.value)}%`}}))))))},Qu=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},ep=({title:e="Host",badge:a,rings:o=[],rates:n=[],bars:r=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[b,x]=w(()=>Qu(u)??c),v=l??b,f=$=>{if(x($),u)try{localStorage.setItem(u,$?"1":"0")}catch{}d&&d($)},_=U({});B(()=>{v||(_.current={})},[v]);let k=`panel ${m?"panel-glass":""}`;if(!v)return t("button",{type:"button",onClick:()=>f(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${p} h-11 w-11 rounded-2xl shadow-lg ${k} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(O,{icon:"trend",size:18}));n.forEach($=>{let E=Math.max(0,...$.items.map(V=>Number(V.value)||0));_.current[$.label]=Math.max(_.current[$.label]||0,E)});let A=!s&&!i;return t("div",{className:`${p} w-72 rounded-2xl shadow-xl ${k}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},A&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>f(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(O,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),A&&t(y,null,o.length>0&&t("div",{className:`grid gap-2 py-1 ${o.length>=3?"grid-cols-3":o.length===2?"grid-cols-2":"grid-cols-1"}`},o.slice(0,3).map($=>t(Ze,{key:$.label,...$}))),n.length>0&&t("div",{className:`mt-2 grid gap-2 ${n.length>1?"grid-cols-2":"grid-cols-1"}`},n.map($=>t(Zu,{key:$.label,...$,peak:_.current[$.label]}))),r.length>0&&t("div",{className:"mt-3"},r.map($=>{let E=Xu($.pct);return t("div",{key:$.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:$.title||$.label},$.label),$.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},$.detail)),t(ul,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${Ju[Yu(E)]}`,style:{width:`${E}%`}})))})))))},hr=ep;function xr({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:o="surfaceGlass",defaultAccent:n=na,defaultGlass:r=!1,menuKey:s,defaultMenu:i=$a}={}){let[l,c]=w(()=>En(a)),[d,u]=w(()=>Tn(e,n)),[m,p]=w(()=>{try{if(localStorage.getItem(o)===null)return r}catch{return r}return Ln(o)});B(()=>{Cn(l),Ie(a,l)},[l,a]),B(()=>{Ma(d,n),Ie(e,d)},[d,e,n]),B(()=>{Mn(m),Ie(o,m)},[m,o]);let[b,x]=w(()=>s?An(s,i):"");return B(()=>{s&&($n(b),Ie(s,b))},[b,s]),{dark:l,setDark:c,accent:d,setAccent:u,glass:m,setGlass:p,...s?{menu:b,setMenu:x}:null}}function vr({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:o="Your picture"}={}){let[n,r]=w(()=>Zs(e)),[s,i]=w(()=>Qs(a)),l=U(null),c=m=>{r(m),Ie(e,m)},d=async m=>{try{let p=await Xs(m);i(p),c("custom"),Rn(a,p)||ge("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(p){ge(p&&p.message||"The picture could not be used.","info")}},u=n==="custom"&&!s?Oa:n;return{id:u,current:vo(u,s,o),set:c,custom:s,customLabel:o,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),Rn(a,null),n==="custom"&&c(Oa)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var tp=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function yr({key:e="uiLayout",minWidth:a=1024}={}){let o=`(min-width: ${a}px)`,n=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(o).matches,[r,s]=w(()=>tp(e)),[i,l]=w(n);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(o),u=()=>l(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[o]),{current:r,set:d=>{let u=d==="desktop"?"desktop":"classic";s(u),Ie(e,u)},available:i}}function wr(e,a,o=!0,n=void 0){let r=U(e);r.current=e;let s=U(null),i=U(0),l=U(!1),c=U(null),d=U(!1);B(()=>{let u=++i.current,m=()=>i.current===u,p=()=>typeof document>"u"||!document.hidden,b=()=>{s.current&&(clearTimeout(s.current),s.current=null)},x=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await r.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,o&&(b(),p()&&(s.current=setTimeout(x,a)))}};c.current=x,b(),x();let v=()=>{if(m()){if(document.hidden){b();return}o&&!l.current&&(b(),x())}};return typeof document<"u"&&document.addEventListener("visibilitychange",v),()=>{m()&&(i.current+=1),b(),typeof document<"u"&&document.removeEventListener("visibilitychange",v)}},[a,o,n])}var ap=new URLSearchParams(location.search),Nr=Number(ap.get("seed"))||Math.floor(Math.random()*1e6),kr=Nr>>>0,Qe=()=>{kr=kr+1831565813>>>0;let e=kr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},ae=(e,a)=>Math.floor(Qe()*(a-e+1))+e,qt=e=>e[Math.floor(Qe()*e.length)],Gt=(e,a)=>[...e].sort(()=>Qe()-.5).slice(0,a),_r=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],pl=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],op=["Designer","Developer","Product lead","Writer","Researcher","Support"],np=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],rp=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],sp=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],ip=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],Sr=()=>qt(_r),pt=()=>qt(pl),Cr=()=>qt(np),Mr=()=>`${ae(1,9)}.${ae(0,20)}.${ae(0,99)}`,Uo=(e=3,a=97)=>ae(e,a)/100,Ho=(e,a=5)=>`${e}-${String(ae(0,10**a-1)).padStart(a,"0")}`,ml=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,$r=()=>Array.from({length:32},()=>ae(0,15).toString(16)).join(""),Wo=()=>`${ae(1,28)} ${qt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,Ar=()=>({name:`Project ${Sr()}`,owner:pt(),members:ae(4,24),city:Cr(),id:Ho("PRJ",4),created:Wo(),progress:Uo(20,90),budget:Uo(30,95),storage:Uo(10,80),happiness:Uo(60,98)}),qo=e=>Gt(pl,e).map(a=>{let o=Qe(),n=o<.55?"success":o<.8?"warning":"default";return{name:a,role:qt(op),status:n,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[n]}}),Tr=e=>Gt(rp,e).map(a=>{let o=Qe(),n=o<.4?"success":o<.7?"info":o<.88?"warning":"error";return{title:a,owner:pt(),due:Wo(),status:n,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[n],done:n==="success"}}),Ka=e=>Gt(sp,e).map(([a,o])=>{let n=Qe(),r=n<.7?"success":n<.9?"info":"warning";return{name:`${a}.${o}`,type:o.toUpperCase(),size:`${(Qe()*40+.2).toFixed(1)} MB`,owner:pt(),modified:Wo(),status:r,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[r]}}),gl=e=>Gt(_r,e).map(a=>{let o=ae(8,40),n=ae(0,o),r=Qe(),s=n===o?"success":r<.6?"info":r<.85?"warning":"error";return{name:`Project ${a}`,owner:pt(),members:ae(3,18),total:o,done:n,due:Wo(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),Wt=(e,a,o,n)=>Math.max(o,Math.min(n,e+(Qe()-.5)*2*a)),lp=1024**3,Er=e=>{if(!e){let a=["pool","backup","media"].slice(0,ae(1,3)).map(o=>{let n=ae(2,16)*512*lp,r=ae(15,92);return{name:o,pct:r,free:n*(1-r/100)}});return{cpu:ae(6,45),memory:ae(35,78),storage:Math.round(a.reduce((o,n)=>o+n.pct,0)/a.length),temp:ae(38,64),rx:ae(20,900)*1024,tx:ae(5,300)*1024,read:ae(0,60)*1024*1024,write:ae(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(Wt(e.cpu,9,1,100)),memory:Math.round(Wt(e.memory,2,5,99)),temp:Math.round(Wt(e.temp,2,30,90)),rx:Wt(e.rx,e.rx*.6,0,1e9),tx:Wt(e.tx,e.tx*.6,0,1e9),read:Wt(e.read,e.read*.7+1024,0,1e9),write:Wt(e.write,e.write*.7+1024,0,1e9)}},fl=e=>Gt([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,o])=>({name:a,hint:o,on:Qe()<.6})),Lr=e=>Array.from({length:e},()=>({who:pt(),text:`${qt(ip)} ${qt(_r)}`,ago:`${ae(1,59)} min ago`}));var dp=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],up=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],pp=(e,a)=>{let[o,n,r]=e,s=300+a%5*120,i=(c,d,u)=>{let m=`M0 ${c}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${c-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${o}'/><stop offset='0.6' stop-color='${n}'/><stop offset='1' stop-color='${r}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${r}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${r}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},mp=(e,a)=>{let n=Math.round(22050*a),r=new ArrayBuffer(44+n*2),s=new DataView(r),i=(l,c)=>[...c].forEach((d,u)=>s.setUint8(l+u,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+n*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*2,!0);for(let l=0;l<n;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),u=e.reduce((m,p)=>m+Math.sin(2*Math.PI*p*c),0)/e.length;s.setInt16(44+l*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([r],{type:"audio/wav"}))},gp=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],Or=null,bl=()=>{let e=Gt(dp.map((a,o)=>[a,o]),5).map(([a,o])=>({name:`${a}.svg`,kind:"image",url:pp(up[o],ae(1,40))}));return Or||(Or=gp.map(([a,o])=>({name:a,kind:"audio",url:mp(o,6)}))),[...e,...Or]};var hl=new Set(["input","img","hr","br","meta","link"]),fp=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),bp=new Set(["pre","textarea"]),h=(e,a,...o)=>({tag:e,attrs:a||{},kids:o.flat(1/0).filter(n=>n!=null&&n!==!1&&n!=="")}),Ye=e=>({raw:e}),xl=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Tt=e=>xl(e).replace(/"/g,"&quot;"),hp=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,o])=>o===!0?` ${a}`:` ${a}="${Tt(o)}"`).join(""),Pr=e=>`<${e.tag}${hp(e.attrs)}>`,Go=e=>typeof e=="string"?xl(e):e.raw!=null?e.raw:hl.has(e.tag)?Pr(e):`${Pr(e)}${e.kids.map(Go).join("")}</${e.tag}>`,xp=e=>typeof e=="string"||e.raw!=null||fp.has(e.tag),Vo=(e,a="",o=120)=>{let n=Go(e);return typeof e=="string"||e.raw!=null||hl.has(e.tag)||!e.kids.length||bp.has(e.tag)||a.length+n.length<=o&&e.kids.every(xp)?a+n:[a+Pr(e),...e.kids.map(r=>Vo(r,`${a}    `,o)),`${a}</${e.tag}>`].join(`
`)};var j=(e,a,o)=>({key:e,label:a,type:"text",...o}),Fe=(e,a,o)=>({key:e,label:a,type:"textarea",...o}),pe=(e,a,o,n)=>({key:e,label:a,type:"select",options:o,...n}),mt=(e,a,o)=>({key:e,label:a,type:"toggle",...o}),ma=(e="icon",a="Icon",o)=>({key:e,label:a,type:"icon",...o}),Et=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),Ko=e=>Et(e).map(a=>{let[o,n]=a.split("|").map(r=>r.trim());return{value:o,label:n||o}}),vp=["text","bold","mono","number","badge"],yp=e=>Et(e).map(a=>{let[o,n,r]=a.split("|").map(s=>s.trim());return{header:o,key:n||o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:vp.includes(r)?r:"text"}}),vl={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},wp=e=>{let a=String(e).trim().toLowerCase();return Object.keys(vl).find(o=>vl[o].includes(a))||""},Dr=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",Vt=(e,a,o="/api/stats")=>[j("source","Read from",{group:"backend",placeholder:o,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),j("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:n=>n.source}),pe("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:n=>n.source})],Kt=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),kp=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],Jo=(e="/api/status")=>[pe("state","Status corner",kp,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),j("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),j("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),pe("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],Ya=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},Ir=["gray","blue","green","red","amber","violet"],Np=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],_p=e=>Ir.includes(e)?e:"gray",yl={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},Ml=(e,a,o,n)=>h("span",{class:`oui-glyph-tile oui-glyph-${n?"lg":"md"} oui-hue-${_p(o)}`,"aria-hidden":"true"},e.icon(a)),Rr=(e,{label:a,sub:o,status:n,icon:r,hue:s,dot:i,dotTitle:l,end:c,opens:d,selected:u})=>h("button",{type:"button",class:["oui-col-row",u&&"is-selected",s&&Ir.includes(s)&&`oui-hue-${s}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":u?"page":null},i&&h("span",{class:`oui-dot oui-dot-${i}`,title:l||null}),r&&Ml(e,r,s),h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},a||"Row"),o&&h("span",{class:"oui-col-sub"},o)),n&&h("span",{class:"oui-col-status"},n),c,h("span",{class:"oui-col-chev"},e.icon("chevronRight"))),wl=e=>e&&h("div",{class:"oui-col-head"},h("h2",{class:"oui-col-title"},e)),kl=e=>h("label",{class:"oui-col-search"},e.icon("search"),h("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),Nl=(e,a,o)=>{let r=2*Math.PI*11,s=Math.max(0,Math.min(100,Number(e)||0)),i=`${o} ${Math.round(s)}%`;return h("span",{class:"oui-mini-ring",title:i,"aria-label":i,role:"img"},Ye(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${(r*(1-s/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},Yo=e=>e!==""&&e!=null&&Number.isFinite(Number(e)),Sp=(e,a)=>(Yo(e)||Yo(a))&&h("span",{class:"oui-rings"},Yo(e)&&Nl(e,Number(e)>85?"#ef4444":"#3b82f6","CPU"),Yo(a)&&Nl(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),_l=()=>{let[,...e]=Jo();return[pe("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...e]},Sl=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],Cl=["button","badge","segmented"],Xo=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Cp=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,ke={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Cl,empty:"Buttons"}},fields:[j("title","Title"),j("subtitle","Line under it"),ma()],render:(e,a)=>h("header",a.attrs({class:"oui-header"}),h("div",{class:"oui-header-title"},e.icon&&h("span",{class:"oui-icon-tile"},a.icon(e.icon)),h("div",null,h("h1",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Cl,empty:"Buttons"}},fields:[j("title","Title"),j("subtitle","Line under it"),mt("glass","Always glass",{hint:"See-through even when the app is solid."}),...Jo()],render:(e,a)=>{let o=a.slot("actions","div",{class:"oui-row"}),n=(e.title||e.subtitle||o)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle)),o);return h("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...Ya(e)}),n,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[pe("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[pe("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>h("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>h("div",a.attrs({class:"oui-tabs-box"}),h("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((o,n)=>h("button",{type:"button",role:"tab","aria-selected":String(n===0),"aria-controls":`tab-${o.id}`,tabindex:n?"-1":null,"data-tab-for":a.edit?o.id:null},o.props.icon&&a.icon(o.props.icon),h("span",null,o.props.label||"Tab"),o.props.count!==""&&o.props.count!=null&&h("span",{class:"oui-tab-count"},o.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[j("label","Name"),ma(),j("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[mt("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),j("sideTitle","Name of the sections",{show:e=>e.side,hint:"On the back button of the list, on a phone."}),j("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),pe("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),pe("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),pe("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:e=>e.side})],render:(e,a)=>{let o=(n,r)=>h("div",{class:"oui-cols-back"},h("button",{type:"button",class:"oui-back-btn","data-cols-back":r},a.icon("chevronLeft"),h("span",null,n||"Back")));return h("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":e.narrowBelow||"768","data-rail-below":e.side?e.railBelow||"0":null,style:e.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(e.height)||520}px`}),e.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":e.sideTitle||null}),h("div",{class:"oui-cols-list"},e.side&&o(e.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),h("div",{class:"oui-cols-main"},o(e.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[j("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(e,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":e.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[j("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),j("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),Fe("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${Ir.join(", ")}; the status a few words on the right; opens the name of a column view.`}),j("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),mt("filter","A filter field above")],render:(e,a)=>{let o=Number(e.selected)||0;return h("div",a.attrs({class:"oui-col-block"}),wl(e.title),e.filter&&kl(a),e.caption&&h("div",{class:"oui-col-caption"},e.caption),h("div",{class:"oui-col-group",role:"navigation","aria-label":e.title||e.caption||null},Et(e.items).map((n,r)=>{let[s,i,l,c,d]=n.split("|").map(u=>u.trim());return Rr(a,{label:s,icon:i,hue:l,status:c,opens:d,selected:r+1===o})})),e.filter&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[j("title","Title above",{placeholder:"None"}),j("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),ma("allIcon","Its icon",{show:e=>e.all}),j("allOpens","It opens",{placeholder:"overview",show:e=>e.all,hint:"The name of a column view."}),Fe("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),j("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),pe("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(e,a)=>{let o=Et(e.items).map(s=>s.split("|").map(i=>i.trim())),n=e.selected===""||e.selected==null?-1:Number(e.selected)||0,r=e.filter==="on"||e.filter!=="off"&&o.length>=4;return h("div",a.attrs({class:"oui-col-block"}),wl(e.title),r&&kl(a),h("div",{role:"navigation","aria-label":e.title||null},e.all&&h("div",{class:"oui-col-group"},Rr(a,{label:e.all,icon:e.allIcon,hue:"blue",status:String(o.length),opens:e.allOpens,selected:n===0})),o.length>0&&h("div",{class:"oui-col-group"},o.map(([s,i,l,c,d,u],m)=>{let p=yl[i]?i:"stop";return Rr(a,{label:s,sub:l,dot:p,dotTitle:yl[p],opens:u,selected:n===m+1,end:p==="run"&&Sp(c,d)})}))),r&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[ma(),pe("hue","Hue",Np,{hint:"Muted: the glyph alone is coloured. Related things share one."}),pe("size","Size",[["md","As in a list"],["lg","Large"]]),j("label","Words beside it",{placeholder:"None"}),j("sub","Line under them",{placeholder:"None",show:e=>e.label})],render:(e,a)=>{let o=Ml(a,e.icon,e.hue,e.size==="lg");return e.label?h("div",a.attrs({class:"oui-col-tile"}),o,h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},e.label),e.sub&&h("span",{class:"oui-col-sub"},e.sub))):h("span",a.attrs({class:"oui-col-tile"}),o)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[Fe("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),j("title","Title"),j("subtitle","Line under it"),..._l(),Fe("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(e,a)=>{let o=Et(e.tabs),n=Et(e.actions).map(r=>r.split("|").map(s=>s.trim()));return h("div",a.attrs({class:"oui-col-flow"}),o.length>0&&h("div",{class:"oui-detail-top"},h("div",{class:"oui-detail-tabs"},h("div",{class:"oui-segmented",role:"tablist"},o.map((r,s)=>h("button",{type:"button",role:"tab","aria-selected":String(s===0)},r))))),h("section",{class:"oui-card",...Ya(e)},(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),n.length>0&&h("div",{class:"oui-action-row"},n.map(([r,s,i,l])=>h("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(i)&&`oui-btn-${i}`].filter(Boolean).join(" "),"data-toast":l||null},s&&a.icon(s),r))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[j("title","Title"),j("subtitle","Line under it"),..._l()],render:(e,a)=>h("section",a.attrs({class:"oui-card",...Ya(e)}),(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[j("text","Text"),pe("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...Vt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>h(e.level||"h2",a.attrs(Kt(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Fe("text","Text",{hint:"A new line starts a new line."}),pe("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),pe("size","Size",[["","Normal"],["small","Small"]]),...Vt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>h("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Kt(e)}),String(e.text||"").split(`
`).flatMap((o,n)=>n?[h("br"),o]:[o]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Fe("text","Text"),pe("tone","Colour",Sl)],render:(e,a)=>h("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[j("text","Text"),pe("tone","Colour",[["none","Grey"],...Sl]),mt("dot","A dot before the word")],render:(e,a)=>h("span",a.attrs({class:Dr(e.tone)}),e.dot&&h("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[Fe("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),mt("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let o=Et(e.items).map(n=>{let[r,s]=n.split("|").map(i=>i.trim());return h("span",{class:Dr(["success","warning","error","info"].includes(s)?s:"")},r)});return e.joined?h("span",a.attrs({class:"oui-chips"}),o):h("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),o)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[j("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),j("alt","What it shows",{hint:"Read out to people who cannot see it."}),pe("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>h("img",a.attrs({src:e.src||Cp,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Fe("text","Code")],render:(e,a)=>h("pre",a.attrs({}),h("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Fe("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>h("div",a.attrs({}),Ye(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[j("label","Label"),j("value","Value"),...Vt("Which field holds the figure, a.b for one inside another.","orders.today"),...Jo()],render:(e,a)=>h("div",a.attrs({class:"oui-stat",...Kt(e),...Ya(e)}),h("div",{class:"oui-stat-label"},e.label),h("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[j("label","Label"),j("value","Value"),...Vt("Which field holds the value, a.b for one inside another.","id"),...Jo()],render:(e,a)=>h("div",a.attrs({class:"oui-tile",...Kt(e),...Ya(e)}),h("div",{class:"oui-tile-label"},e.label),h("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[j("label","Label"),j("value","Percent",{placeholder:"0\u2013100"}),...Vt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let o=Math.max(0,Math.min(100,Number(e.value)||0));return h("div",a.attrs({"data-progress":!0,...Kt(e)}),h("div",{class:"oui-row",style:"justify-content: space-between"},h("span",{class:"oui-small"},e.label),h("span",{class:"oui-small oui-muted","data-percent":!0},`${o}%`)),h("div",{class:"oui-progress"},h("span",{style:`width: ${o}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[j("label","Label"),j("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),j("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),pe("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...Vt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let o=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),n=o?Math.round(Number(e.value)):null,r=e.tone==="accent"?"oui-ring-accent":n>=90?"oui-ring-error":n>=70?"oui-ring-warn":"";return h("div",a.attrs({class:["oui-ring",r].filter(Boolean).join(" "),style:o?`--p: ${Math.max(0,n)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...Kt(e)}),h("span",{class:"oui-ring-dial"},o?`${n}%`:"\u2014"),e.label&&h("span",{class:"oui-ring-label"},e.label),e.sub&&h("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Fe("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Fe("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),j("empty","When the list is empty"),...Vt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let o=yp(e.columns),n=(r,s)=>r.kind==="badge"?h("td",null,s&&h("span",{class:Dr(wp(s))},s)):r.kind==="bold"?h("td",null,h("b",null,s)):h("td",{class:r.kind==="mono"?"oui-mono":r.kind==="number"?"oui-num":null},s);return h("div",a.attrs({class:"oui-table-wrap"}),h("table",{class:"oui-table",...Kt(e),"data-empty":e.empty||null},h("thead",null,h("tr",null,o.map(r=>h("th",{"data-key":r.key,"data-kind":r.kind!=="text"?r.kind:null,class:r.kind==="number"?"oui-num":null},r.header)))),h("tbody",null,Et(e.rows).map(r=>{let s=r.split("|").map(i=>i.trim());return h("tr",null,o.map((i,l)=>n(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[j("submit","Button"),ma("icon","Button icon"),j("message","Says when sent",{hint:"In a toast at the foot of the screen."}),j("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),pe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),j("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>h("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),h("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},h("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[j("label","Label"),j("name","Name",{hint:"What the server gets it as."}),pe("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),j("placeholder","Grey example inside"),j("value","Starts with"),j("hint","Hint under it"),mt("required","Must be filled in")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("input",{id:o,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&h("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[j("label","Label"),j("name","Name",{hint:"What the server gets it as."}),j("placeholder","Grey example inside"),Fe("value","Starts with"),pe("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),j("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("textarea",{id:o,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&h("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[j("label","Label"),j("name","Name",{hint:"What the server gets it as."}),Fe("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),j("value","Picked at first",{hint:"The value of a choice."}),j("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,name:e.name||null},Ko(e.options).map(n=>h("option",{value:n.value!==n.label?n.value:null,selected:n.value===e.value},n.label))),e.hint&&h("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[j("label","Words beside it"),j("name","Name",{hint:"The server gets true or false."}),mt("checked","Ticked at first")],render:(e,a)=>h("label",a.attrs({class:"oui-check"}),h("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[j("label","Setting"),j("hint","Hint under it"),j("name","Name",{hint:"The server gets true or false."}),mt("checked","On at first")],render:(e,a)=>h("label",a.attrs({class:"oui-setting"}),h("span",null,e.label,e.hint&&h("span",{class:"oui-hint"},e.hint)),h("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[j("label","Label"),j("name","Name",{hint:"The server gets the number."}),j("min","Lowest"),j("max","Highest"),j("step","In steps of"),j("value","Starts at"),j("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),j("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,r=n(e.min,0),s=n(e.max,100),i=Math.min(Math.max(n(e.value,r),Math.min(r,s)),Math.max(r,s)),l=s>r?Math.round((i-r)/(s-r)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("div",{class:"oui-slider-row"},h("input",{id:o,type:"range",class:"oui-slider",name:e.name||null,min:String(r),max:String(s),step:e.step||null,value:String(i),"data-unit":c||null,style:`--p: ${l}`}),h("output",{class:"oui-slider-value",for:o},`${i}${c}`)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[j("label","Label"),j("name","Name",{hint:"The server gets the picked point\u2019s value."}),Fe("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),j("value","Picked at first",{hint:"The value of a point."}),pe("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),j("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=Ko(e.options),r=n.length,s=Math.max(0,n.findIndex(d=>d.value===e.value)),i=(e.names||(r<=5?"all":"value"))==="all",l=d=>r>1?`calc(12px + (100% - 24px) * ${Math.round(d/(r-1)*1e4)/1e4})`:"12px",c=n[s]?n[s].label:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,class:"oui-steps",name:e.name||null,"data-names":e.names||null},n.map((d,u)=>h("option",{value:d.value!==d.label?d.value:null,selected:u===s},d.label))),h("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${r>1?Math.round(s/(r-1)*1e4)/1e4:0}`},h("div",{class:"oui-steps-main"},h("div",{class:"oui-steps-track"},h("span",{class:"oui-steps-fill"}),n.map((d,u)=>h("span",{class:u<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(u)}`})),h("span",{class:"oui-steps-knob"})),h("div",{class:"oui-steps-names"},i&&n.map((d,u)=>h("span",{class:[u===0?"oui-first":u===r-1?"oui-last":"",u===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===r-1?"100%":l(u)}`},d.label))),h("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,r-1)),step:"1",value:String(s),"aria-label":e.label||null,"aria-valuetext":c||null})),h("span",{class:"oui-steps-value"},i?"":c)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[j("label","Label"),j("name","Name",{hint:"What the server gets it as."}),Fe("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),j("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>h("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&h("span",{class:"oui-label"},e.label),h("div",{class:"oui-choices"},Ko(e.options).map(o=>h("label",{class:"oui-check"},h("input",{type:"radio",name:e.name||null,value:o.value,checked:o.value===e.value}),o.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Fe("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),j("value","Picked at first"),j("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let o=Ko(e.options),n=o.some(r=>r.value===e.value)?e.value:o[0]&&o[0].value;return h("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),o.map(r=>h("button",{type:"button",role:"tab",value:r.value!==r.label?r.value:null,"aria-selected":String(r.value===n)},r.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[j("label","Words"),ma(),pe("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),mt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),pe("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),j("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},j("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),mt("newTab","In a new tab",{show:e=>e.action==="link"}),j("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),pe("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),j("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let o=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),n=e.iconOnly&&e.icon,r={class:o,title:n?e.label:null,"aria-label":n?e.label:null},s=[e.icon&&a.icon(e.icon),!n&&e.label];if(e.action==="link")return h("a",a.attrs({...r,href:Xo(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return h("button",a.attrs({type:"button",...r,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},Fr=["Layout","Columns","Content","Data","Forms","Actions"],qe=()=>`b${Math.random().toString(36).slice(2,9)}`,L=(e,a)=>{let o=ke[e],n={id:qe(),type:e,props:{...o.props,...a}};return o.slots&&(n.slots=Object.fromEntries(Object.keys(o.slots).map(r=>[r,[]]))),n},nt=(e,a,o)=>{let n=ke[o];if(n&&n.onlyIn&&n.onlyIn!==e)return!1;if(!e)return!0;if(n&&n.pageOnly)return!1;let r=ke[e].slots[a];return!r.accepts||r.accepts.includes(o)};var Jt=2,rt=(e,a,o)=>(e.slots[a]=o,e),et=(e,a)=>rt(L("card",e),"body",a),Yt=(e,a)=>rt(L("columns",a),"body",e),Zo=(e,a=[])=>rt(L("header",e),"actions",a),ga={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[Zo({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[Zo({title:e,subtitle:"How things stand today",icon:"main"},[L("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),L("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),Yt([L("stat",{label:"Orders today",value:"128",field:"orders"}),L("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),L("stat",{label:"New customers",value:"23",field:"customers"}),L("stat",{label:"Open questions",value:"4",field:"questions"})]),rt(et({title:"Latest orders",subtitle:"The last few that came in"},[L("table",{field:""})]),"actions",[L("segmented",{options:`All
Paid
Pending`,value:"All"})]),Yt([et({title:"This month"},[L("progress",{label:"Monthly goal",value:"64"}),L("progress",{label:"Storage used",value:"38"})]),et({title:"Messages"},[L("notice",{tone:"success",text:"All payments went through last night."}),L("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[Zo({title:e,subtitle:"How the shop runs",icon:"settings"}),Yt([et({title:"Shop",subtitle:"Sent to the server when saved"},[rt(L("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[L("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),L("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),L("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),L("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),L("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),et({title:"Payment",subtitle:"What customers can pay with"},[rt(L("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[L("checkbox",{label:"Card",name:"card",checked:!0}),L("checkbox",{label:"PayPal",name:"paypal",checked:!0}),L("checkbox",{label:"Invoice",name:"invoice",checked:!1}),L("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[Zo({title:e,subtitle:"Everyone who ordered",icon:"user"},[L("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),L("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),et({title:"",subtitle:""},[L("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let e=L("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(n,r)=>rt(L("colpane",{name:n}),"body",r),o=n=>L("colgroup",n);return e.slots.side=[o({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),o({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],e.slots.list=[a("general",[o({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[o({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[o({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[o({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[o({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],e.slots.main=[a("about",[et({title:"About",subtitle:"This system"},[Yt([L("tile",{label:"Name",value:"office-01"}),L("tile",{label:"Version",value:"1.1.4"}),L("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[et({title:"Date and time"},[rt(L("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[L("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),L("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[et({title:"Language"},[L("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[L("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),L("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[et({title:"Firewall"},[L("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[et({title:"Disks"},[L("progress",{label:"Used",value:"61"})])]),a("backup",[rt(L("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[L("text",{text:"Copying 1,204 files."})])])],[e]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let e=L("colshell",{side:!1,listTitle:"Machines"}),a=(r,s)=>rt(L("colpane",{name:r}),"body",s),o=(r,s)=>rt(L("detail",r),"body",s),n=(r,s,i)=>Yt([L("tile",{label:"CPU",value:r}),L("tile",{label:"Memory",value:s}),L("tile",{label:"Disk",value:i})],{min:"sm"});return e.slots.list=[L("machines",{selected:"0"}),L("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],e.slots.main=[a("overview",[Yt([L("stat",{label:"Running",value:"2"}),L("stat",{label:"Paused",value:"1"}),L("stat",{label:"Stopped",value:"1"})],{min:"sm"}),et({title:"Load",subtitle:"All machines together"},[Yt([L("ring",{label:"CPU",value:"55"}),L("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[o({},[n("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[o({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[n("87%","20 of 32 GB","410 GB")])]),a("win11",[o({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[L("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[o({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[L("text",{text:"Stopped.",tone:"muted"})])])],[e]}}},Ja=(e,a)=>{let o=ga[e]||ga.blank,n=a||o.page.title;return{id:qe(),title:n,icon:o.page.icon,section:"",blocks:o.blocks(n)}},kt=e=>({id:qe(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),Qo=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[kt({label:"My profile",icon:"user",page:e}),kt({label:"Change password",icon:"key",page:e}),kt({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),zr=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||Qo((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),Br=()=>{let e=[Ja("dashboard","Dashboard"),Ja("list","Customers"),{...Ja("settings","Settings"),section:"Admin"}];return{v:Jt,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:Qo(e[2].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:e}};var en=Object.keys(je),jr={},Mp=e=>{if(!(e in jr)){let a=document.createElement("div");Pt(t("svg",null,je[e]),a),jr[e]=a.firstChild?a.firstChild.innerHTML:""}return jr[e]},tt=e=>je[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Mp(e)}</svg>`:"";var Ur=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var $l=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var Al=`// The app's own script, written by the One UI page builder: it shows one page\r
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
`;var Tl=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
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
`;var El=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var Wr=e=>{let a=new Set,o={};for(let n of e.pages){let r=String(n.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=r;for(let i=2;a.has(s);i+=1)s=`${r}-${i}`;a.add(s),o[n.id]=s}return o},Ll=()=>["One UI by ",h("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),h("br"),"Designed by ",h("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Hr=(e,a,o=0)=>{let n=ke[e.type];if(!n)return null;let r=c=>e.slots&&e.slots[c]||[],s=c=>a.edit?{"data-slot":`${e.id}:${c}`,"data-empty":n.slots[c].empty,class:n.slots[c].optional?"oui-optional":null}:{},i=(c,d)=>[c,d].filter(Boolean).join(" ")||null,l={attrs:c=>a.edit?{...c,"data-bid":e.id,"data-type":e.type}:c,slot:(c,d,u)=>{let m=r(c);if(!m.length&&n.slots[c].optional&&!a.edit)return null;let p=s(c);return h(d,{...u,...p,class:i(u&&u.class,p.class)},m.map((b,x)=>Hr(b,a,x)))},container:(c,d,u)=>{let m=s(c);return h(d,l.attrs({...u,...m,class:i(u&&u.class,m.class)}),r(c).map((p,b)=>Hr(p,a,b)))},icon:c=>c?Ye(tt(c)):null,fieldId:c=>{let d=`f-${String(c||"field").replace(/[^\w-]+/g,"-")}`,u=d;for(let m=2;a.ids.has(u);m+=1)u=`${d}-${m}`;return a.ids.add(u),u},pageSlug:c=>a.slugs[c]||null,id:e.id,index:o,blocks:r,edit:!!a.edit};return n.render({...n.props,...e.props},l)},Rl=(e,a,o)=>h("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:o,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((n,r)=>Hr(n,a,r))),Op=(e,a,o)=>{let n=l=>h("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===o?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&Ye(tt(l.icon)),h("span",null,l.title)),r=e.pages.filter(l=>!l.section),s=[...new Set(e.pages.filter(l=>l.section).map(l=>l.section))],i=Bp[Hl(e)];return h("nav",{class:`oui-nav${i}`,"aria-label":a.t("Pages")},r.map(n),s.map(l=>[h("div",{class:"oui-nav-section"},l),e.pages.filter(c=>c.section===l).map(n)]))},Il=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Ol={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},Fl=e=>a=>Ol[e]&&Ol[e][a]||a,tn=(e,a,o,n)=>h("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},Ye(tt(o)),n),zl=(e,a)=>h("div",{class:"oui-look"},h("span",{class:"oui-label"},a("Mode")),h("div",{class:"oui-modes"},tn("data-set-dark","false","sun",a("Light")),tn("data-set-dark","true","moon",a("Dark"))),h("span",{class:"oui-label"},a("Surface")),h("div",{class:"oui-modes"},tn("data-set-glass","false","stop",a("Solid")),tn("data-set-glass","true","layers",a("Glass"))),e.colours?[h("span",{class:"oui-label"},a("Colour")),h("div",{class:"oui-row","data-look-colours":!0})]:null),Pp=(e,a)=>h("details",{class:"oui-menu","data-look":!0},h("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},Ye(tt("sun"))),h("div",{class:"oui-menu-panel"},zl(e,a.t))),Dp=e=>Number(e)>99?"99+":String(Number(e)||""),Bl=(e,a)=>h("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},Dp(e)),Rp=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Pl=(e,a,o)=>{let n=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=e.count||o&&e.countField,s=[e.icon&&Ye(tt(e.icon)),h("span",null,e.label||"Entry"),r&&Bl(e.count,{"data-count-field":o&&e.countField||null})];if(e.action==="link")return h("a",{class:n,role:"menuitem",href:Xo(e.href)},s);let i={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?Xo(e.then):null}:{}}[e.action]||{};return h("button",{type:"button",class:n,role:"menuitem",...i,"data-confirm":e.confirm||null},s)},Ip=(e,a)=>{let o=e.user,n=o.items||[],r=n.filter(u=>!u.danger),s=n.filter(u=>u.danger),i=Rp(o.name),l=()=>h("hr",{class:"oui-menu-rule"}),c=a.t,d=o.badge||o.source?Bl(o.badge,{"data-badge":!0}):null;return h("details",{class:"oui-menu oui-user","data-user":!0,"data-source":o.source||null,"data-bid":a.edit?"@user":null},h("summary",{"aria-label":c("Account"),title:c("Account")},h("span",{class:"oui-avatar"},h("span",{"data-initials":!0},i),d),h("span",{class:"oui-user-name","data-field":"name"},o.name||"Account"),Ye(tt("chevronDown"))),h("div",{class:"oui-menu-panel",role:"menu"},h("div",{class:"oui-user-card"},h("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),h("div",null,h("b",{"data-field":"name"},o.name||"Account"),h("small",null,h("span",{class:"oui-tag","data-field":"tag",hidden:!o.tag},o.tag||""),h("span",{"data-field":"subtitle",hidden:!o.subtitle},o.subtitle||"")))),h("div",{"data-user-main":!0},o.look?h("button",{type:"button",class:"oui-menu-item","data-user-look":!0},Ye(tt("sun")),h("span",null,c("Appearance")),Ye(tt("chevronRight"))):null,o.look&&r.length?l():null,r.map(u=>Pl(u,a,!!o.source)),s.length&&(o.look||r.length)?l():null,s.map(u=>Pl(u,a,!!o.source))),o.look?h("div",{"data-user-lookview":!0,hidden:!0},h("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},Ye(tt("chevronLeft")),h("span",null,c("Appearance"))),zl(e,c)):null))},Fp=(e,a)=>h("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},h("div",{class:"oui-brand"},h("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),h("div",null,h("h2",null,e.name||"My app"),e.subtitle&&h("p",null,e.subtitle))),e.top==="user"?Ip(e,a):e.top==="look"?Pp(e,a):null),jl=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,Ul=(e,a,o)=>{let n=jl(e),r=a.edit?e.pages.filter(i=>i.id===o):e.pages,s=o||e.pages[0]&&e.pages[0].id;return[Fp(e,a),n&&h("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},Op(e,a,s),h("p",{class:"oui-credits"},Ll())),h("main",{class:"oui-main"},r.map((i,l)=>Rl(i,a,!a.edit&&l>0)),h("p",{class:"oui-credits oui-main-credits"},Ll()))]},zp=["tile","raised","bar","corner"],Hl=e=>zp.includes(e.mark)?e.mark:"bar",Bp={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},qr=e=>`${jl(e)?"oui-app":"oui-app oui-app-single"} oui-mark-${Hl(e)}`,Gr=(e,a)=>({edit:a,slugs:Wr(e),ids:new Set,t:Fl(e.lang)}),Wl=(e,a)=>Ul(zr(e),Gr(e,!0),a).filter(Boolean).map(Go).join(""),ql=(e,a)=>{let o=Gr(e,!1),n=e.pages.find(r=>r.id===a)||e.pages[0];return`${Vo(Rl(n,o,!1))}
`},Gl=`${Tl.replace(/^@import [^\n]*\n/m,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${El.trim()}`,jp=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),Vl=e=>e.some(a=>jp.has(a.type)||Object.values(a.slots||{}).some(Vl)),Up=e=>e.pages.some(a=>Vl(a.blocks||[])),Dl=e=>e.replace(/<\/(script)/gi,"<\\/$1"),Hp=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,an=(e,{inline:a=!0}={})=>{let o=zr(e),n=Gr(o,!1),r=Ul(o,n,null).filter(Boolean).map(m=>Vo(m,"")).join(`

`),s=o.accent||"blue",i=o.colours?"data-default-accent":"data-accent",l=Fl(o.lang),c=Al.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(o.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(o).replace(/</g,"\\u003c"),u=Tt((o.logo||o.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${Tt(o.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${Tt(o.name||"My app")}</title>`,`    <link rel="icon" href="${Tt(Hp(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${Ur}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${Tt(s)}">
${Dl($l)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${Tt(s)}"><\/script>`,Up(o)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${Gl}
    </style>`:null,"</head>",`<body class="${qr(o)}">`,"",r,"",`<script>
${Dl(c)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var Kl=`${Ur}
${Gl}`;var Wp={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},Xt=e=>e&&typeof e=="object"&&!Array.isArray(e),gt=(e,a="")=>e==null?a:String(e),Vr=(e,a,o)=>{if(!Xt(e))return null;let n=gt(e.type),r=Xt(e.props)?{...e.props}:{};ke[n]||(o.push(`An element of an unknown kind (\u201C${n||"none"}\u201D) is kept as a box of your own HTML.`),r={html:`<!-- \u201C${n||"unknown"}\u201D from the imported project: ${JSON.stringify(r).replace(/--/g,"- -").slice(0,400)} -->`},n="html");let s=ke[n],i=typeof e.id=="string"&&e.id?e.id:qe();for(;a.has(i);)i=qe();a.add(i);let l={id:i,type:n,props:{...s.props,...r}};if(s.slots){l.slots={};let c=Object.keys(s.slots),d=Xt(e.slots)?e.slots:{};for(let u of c)l.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>Vr(m,a,o)).filter(Boolean);for(let u of Object.keys(d))!c.includes(u)&&Array.isArray(d[u])&&l.slots[c[0]].push(...d[u].map(m=>Vr(m,a,o)).filter(Boolean))}return l},Kr=(e,a,o,n)=>{let r=[];for(let s of e){if(s.slots)for(let i of Object.keys(s.slots))s.slots[i]=Kr(s.slots[i],s.type,i,n);if(nt(a,o,s.type))r.push(s);else if(s.type==="tab")r.push(...Kr(s.slots.body,a,o,n));else if(a==="tabs"){let i=L("tab",{label:ke[s.type].label});i.slots.body=[s],r.push(i)}else n.push(s)}return r},qp=(e,a)=>e.flatMap(o=>{let n=[],r=Kr([o],null,"root",n);return n.length&&a.push(`${n.length===1?"A page header was":`${n.length} page headers were`} inside a card or columns and now ${n.length===1?"is":"are"} on the page, after it.`),[...r,...n]}),Gp=(e,a)=>{let o=new Set,n=new Set,r=(Array.isArray(e.pages)?e.pages:[]).filter(Xt).map((i,l)=>{let c=typeof i.id=="string"&&i.id?i.id:`p${qe().slice(1)}`;for(;n.has(c);)c=`p${qe().slice(1)}`;n.add(c);let d=qp((Array.isArray(i.blocks)?i.blocks:[]).map(u=>Vr(u,o,a)).filter(Boolean),a);return{...i,id:c,title:gt(i.title,`Page ${l+1}`),icon:gt(i.icon,"file"),section:gt(i.section),blocks:d}}),s=Xt(e.user)?e.user:Qo((r.find(i=>/setting/i.test(i.title))||{}).id||"");return{...e,name:gt(e.name,"My app"),subtitle:gt(e.subtitle),logo:gt(e.logo).slice(0,2),accent:gt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:gt(e.api),pages:r,user:{...s,badge:gt(s.badge),items:(Array.isArray(s.items)?s.items:[]).filter(Xt).map(i=>kt({...i,id:typeof i.id=="string"&&i.id?i.id:qe()}))}}},on=e=>{if(!Xt(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],o=Number.isInteger(e.v)&&e.v>0?e.v:1,n=JSON.parse(JSON.stringify(e));o>Jt&&a.push(`It was made with a newer page builder (version ${o}; this one is ${Jt}). What this one does not know is kept as HTML of your own or left out.`);for(let r=o;r<Jt;r+=1)n=Wp[r](n);return n=Gp({...n,v:Jt},a),o<Jt&&a.unshift(`Brought up to date from page builder version ${o}.`),{project:n,notes:a,from:o}};var Vp=20*1024*1024,ft=class extends Error{},oe=e=>e?e.textContent.replace(/\s+/g," ").trim():"",He=e=>e?Array.from(e.children):[],ie=(e,a)=>e&&e.classList&&e.classList.contains(a),G=(e,a)=>e&&e.getAttribute(a)||"",nn=null,fa=e=>{if(!e)return"";if(!nn){nn=new Map;let a=document.createElement("div");for(let o of en)a.innerHTML=tt(o),a.firstChild&&nn.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),o)}return nn.get(e.innerHTML.replace(/\s+/g," ").trim())||""},ba=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Yr=(e,a)=>["success","warning","error","info"].find(o=>ie(e,`${a}-${o}`))||"",Zt=e=>({source:G(e,"data-source"),field:G(e,"data-field"),refresh:G(e,"data-refresh")}),Jr=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:G(e,"data-state-source"),stateField:G(e,"data-state-field"),stateRefresh:G(e,"data-state-refresh")};let a=G(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},Yl=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:G(e,"href"),newTab:G(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(G(e,"data-goto"))}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:G(e,"data-action"),method:G(e,"data-method")||"POST",message:G(e,"data-success"),then:G(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:G(e,"data-toast")}:{action:"none"},rn=e=>e.map(([a,o])=>a&&a!==o?`${a} | ${o}`:o).join(`
`),Kp=(e,a)=>{let o=e.tagName.toLowerCase(),n=i=>i.flatMap(l=>Zr(l,a)),r=(i,l,c)=>(i.slots[l]=c,i);if(o==="header"&&ie(e,"oui-header")){let i=e.querySelector(".oui-header-title");return r(L("header",{title:oe(i&&i.querySelector("h1")),subtitle:oe(i&&i.querySelector("p")),icon:fa(ba(e.querySelector(".oui-icon-tile")))}),"actions",n(He(e.querySelector(".oui-header-actions"))))}if(ie(e,"oui-card")){let i=e.querySelector(":scope > .oui-card-header"),l=e.querySelector(":scope > .oui-card-body"),c=L("card",{title:oe(i&&i.querySelector("h3")),subtitle:oe(i&&i.querySelector(":scope > div > p")),glass:ie(e,"oui-glass"),...Jr(e)});return c.slots.actions=n(He(i&&i.querySelector(":scope > .oui-row"))),c.slots.body=n(l?He(l):He(e).filter(d=>d!==i)),c}if(ie(e,"oui-tabs-box")){let l=He(e.querySelector(":scope > .oui-tabs")).map(c=>{let d=e.ownerDocument.getElementById(G(c,"aria-controls"));return r(L("tab",{label:oe(c.querySelector("span:not(.oui-tab-count)"))||oe(c),icon:fa(ba(c)),count:oe(c.querySelector(".oui-tab-count"))}),"body",n(He(d)))});return r(L("tabs"),"body",l)}if(ie(e,"oui-grid")){let i=G(e,"style");return r(L("columns",{min:/10rem/.test(i)?"sm":/20rem/.test(i)?"lg":"md"}),"body",n(He(e)))}if(ie(e,"oui-chips"))return L("chips",{joined:!0,items:He(e).map(i=>`${oe(i)} | ${Yr(i,"oui-badge")||"none"}`).join(`
`)});if(ie(e,"oui-row")){let i=G(e,"style");return r(L("row",{justify:/space-between/.test(i)?"between":/flex-end/.test(i)?"end":"start"}),"body",n(He(e)))}if(o==="hr")return L("divider");if(/^h[1-6]$/.test(o))return L("heading",{level:o>"h3"?"h3":o,text:oe(e),...Zt(e)});if(o==="p"&&!ie(e,"oui-hint")){let i=[],l="";return e.childNodes.forEach(c=>{c.nodeName==="BR"?(i.push(l),l=""):l+=c.textContent}),i.push(l),L("text",{text:i.map(c=>c.replace(/\s+/g," ").trim()).join(`
`),tone:ie(e,"oui-muted")?"muted":"",size:ie(e,"oui-small")?"small":"",...Zt(e)})}if(ie(e,"oui-notice"))return L("notice",{text:oe(e),tone:Yr(e,"oui-notice")||"info"});if(ie(e,"oui-badge"))return L("badge",{text:oe(e),tone:Yr(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(o==="img"){let i=G(e,"src"),l=/height:\s*(\d+)px/.exec(G(e,"style"));return L("image",{src:i.startsWith("data:image/svg+xml")?"":i,alt:G(e,"alt"),height:l?l[1]:""})}if(o==="pre")return L("code",{text:e.textContent});if(ie(e,"oui-stat"))return L("stat",{label:oe(e.querySelector(".oui-stat-label")),value:oe(e.querySelector(".oui-stat-value")),...Zt(e),...Jr(e)});if(ie(e,"oui-tile"))return L("tile",{label:oe(e.querySelector(".oui-tile-label")),value:oe(e.querySelector(".oui-tile-value")),...Zt(e),...Jr(e)});if(ie(e,"oui-ring")){let i=oe(e.querySelector(".oui-ring-dial"));return L("ring",{label:oe(e.querySelector(".oui-ring-label")),sub:oe(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(i)?String(parseFloat(i)):"",tone:ie(e,"oui-ring-accent")?"accent":"",...Zt(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&o==="div"){let i=e.querySelector(".oui-progress > span"),l=/width:\s*([\d.]+)%/.exec(G(i,"style")),c=e.querySelector(".oui-small:not([data-percent])");return L("progress",{label:oe(c),value:l?l[1]:"0",...Zt(e)})}if(ie(e,"oui-progress")){let i=/width:\s*([\d.]+)%/.exec(G(e.querySelector("span"),"style"));return L("progress",{label:"",value:i?i[1]:"0"})}let s=o==="table"?e:ie(e,"oui-table-wrap")&&e.querySelector("table");if(s){let l=Array.from(s.querySelectorAll("thead th")).map(d=>{let u=G(d,"data-kind"),m=G(d,"data-key");return[oe(d),m,u].filter((p,b)=>b===0||p).join(" | ")}),c=Array.from(s.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(oe).join(" | "));return L("table",{columns:l.join(`
`),rows:c.join(`
`),empty:G(s,"data-empty")||"Nothing here yet.",...Zt(s)})}if(o==="form"){let i=e.querySelector('button[type="submit"]'),l=e.querySelector(":scope > .oui-stack"),c=l?He(l):He(e).filter(d=>!(i&&d.contains(i)));return r(L("form",{submit:oe(i)||"Save",icon:fa(ba(i)),message:G(e,"data-success"),url:G(e,"data-action"),method:G(e,"data-method")||"POST",source:G(e,"data-source")}),"body",n(c))}if(o==="label"&&ie(e,"oui-setting")){let i=e.querySelector("input"),l=e.querySelector(":scope > span"),c=l&&l.querySelector(".oui-hint"),d=l?Array.from(l.childNodes).filter(u=>u!==c).map(u=>u.textContent).join("").trim():oe(e);return L("switch",{label:d,hint:oe(c),name:G(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(o==="label"&&ie(e,"oui-check")){let i=e.querySelector("input");return L("checkbox",{label:oe(e),name:G(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(G(e,"role")==="radiogroup"){let i=Array.from(e.querySelectorAll('input[type="radio"]')),l=i.find(c=>c.hasAttribute("checked"));return L("radios",{label:oe(e.querySelector(".oui-label"))||G(e,"aria-label"),name:G(i[0],"name"),options:rn(i.map(c=>[G(c,"value"),oe(c.closest("label"))])),value:l?G(l,"value"):""})}if(ie(e,"oui-segmented")){let i=Array.from(e.querySelectorAll(":scope > button")),l=i.find(c=>G(c,"aria-selected")==="true");return L("segmented",{options:rn(i.map(c=>[G(c,"value"),oe(c)])),value:l?G(l,"value")||oe(l):"",name:G(e,"data-name")})}if((o==="button"||o==="a")&&ie(e,"oui-btn")){let i=["primary","outline","ghost","success","warning","danger"].find(d=>ie(e,`oui-btn-${d}`))||"",l=fa(ba(e)),c=ie(e,"oui-btn-icon");return L("button",{label:(c?G(e,"aria-label")||G(e,"title"):oe(e))||"Button",icon:l,variant:i,iconOnly:c&&!!l,confirm:G(e,"data-confirm"),...Yl(e,a.slugToId)})}if(o==="div"&&!e.className){let i=e.querySelector(":scope > label"),l=oe(e.querySelector(":scope > .oui-hint")),c={label:oe(i),hint:l},d=e.querySelector("input.oui-slider");if(d)return L("slider",{...c,name:G(d,"name"),min:G(d,"min")||"0",max:G(d,"max")||"100",step:G(d,"step"),value:G(d,"value"),unit:G(d,"data-unit").trim()});let u=e.querySelector(":scope > select.oui-steps");if(u){let x=Array.from(u.options),v=x.find(f=>f.hasAttribute("selected"))||x[0];return L("steps",{...c,name:G(u,"name"),options:rn(x.map(f=>[G(f,"value"),oe(f)])),value:v?G(v,"value")||oe(v):"",names:G(u,"data-names")})}let m=e.querySelector(":scope > select");if(m){let x=Array.from(m.options),v=x.find(f=>f.hasAttribute("selected"))||x[0];return L("select",{...c,name:G(m,"name"),options:rn(x.map(f=>[G(f,"value"),oe(f)])),value:v?G(v,"value")||oe(v):""})}let p=e.querySelector(":scope > textarea");if(p)return L("textarea",{...c,name:G(p,"name"),placeholder:G(p,"placeholder"),value:p.textContent,rows:["2","3","5","8"].includes(G(p,"rows"))?G(p,"rows"):"3"});let b=e.querySelector(":scope > input");if(b&&i)return L("input",{...c,name:G(b,"name"),type:G(b,"type")||"text",placeholder:G(b,"placeholder"),value:G(b,"value"),required:b.hasAttribute("required")})}return null},Yp=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||ie(e,"oui-credits")||ie(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function Zr(e,a){if(Yp(e))return[];let o=Kp(e,a);if(o)return[o];let n=e.tagName.toLowerCase();if(["div","section","main","article"].includes(n)&&!e.id&&He(e).length&&Array.from(e.attributes).every(s=>s.name==="class"&&/^(oui-stack|oui-page)?$/.test(s.value.trim())))return He(e).flatMap(s=>Zr(s,a));let r=`${n}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(r,(a.kept.get(r)||0)+1),[L("html",{html:e.outerHTML})]}var Jp=e=>{let a=e.body,o=Array.from(e.querySelectorAll("[data-page]")),n=e.querySelector(".oui-titlebar"),r=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let i=(o.length?o:[e.querySelector(".oui-main")||a]).map((f,_)=>{let k=G(f,"data-page"),A=k&&r.find(E=>G(E,"href")===`#${k}`),$="";if(A){for(let E=A.previousElementSibling;E;E=E.previousElementSibling)if(ie(E,"oui-nav-section")){$=oe(E);break}}return{el:f,slug:k,page:{id:`p${qe().slice(1)}`,title:oe(A&&A.querySelector("span"))||oe(f.querySelector("h1"))||(k?k.replace(/-/g," "):`Page ${_+1}`),icon:fa(ba(A))||"file",section:$,blocks:[]}}}),l={kept:new Map,slugToId:f=>(i.find(_=>_.slug===f)||{page:{}}).page.id||""};for(let f of i){let _=f.el===a?He(a).filter(k=>!ie(k,"oui-titlebar")&&!ie(k,"oui-sidebar")):He(f.el);f.page.blocks=_.flatMap(k=>Zr(k,l))}let c={v:2,pages:i.map(f=>f.page)},d=[];if(n){c.name=oe(n.querySelector(".oui-brand h2"))||"My app",c.subtitle=oe(n.querySelector(".oui-brand p")),c.logo=oe(n.querySelector(".oui-logo")).slice(0,2);let f=n.querySelector(".oui-user");if(c.top=f?"user":n.querySelector("[data-look]")?"look":"none",f){let _=Array.from(f.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(k=>!k.hasAttribute("data-user-look"));c.user={name:oe(f.querySelector(".oui-user-name"))||"Account",tag:oe(f.querySelector(".oui-tag")),subtitle:oe(f.querySelector('[data-field="subtitle"]')),source:G(f,"data-source"),badge:oe(f.querySelector("[data-badge]")),look:!!f.querySelector("[data-user-look]"),items:_.map(k=>kt({label:oe(k.querySelector("span"))||oe(k),icon:fa(ba(k)),danger:ie(k,"oui-menu-item-danger"),confirm:G(k,"data-confirm"),count:oe(k.querySelector(".oui-count")).replace("+",""),countField:G(k.querySelector(".oui-count"),"data-count-field"),...Yl(k,l.slugToId)}))}}}let u=e.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(u&&ie(u,"oui-nav-corner")?"corner":u&&ie(u,"oui-nav-raised")?"raised":u&&ie(u,"oui-nav-tile")?"tile":"bar"),c.nav=ie(a,"oui-app-single")&&i.length>1?"never":"auto";let p=e.querySelector("script[data-accent], script[data-default-accent]");p&&(c.accent=G(p,"data-accent")||G(p,"data-default-accent"),c.colours=p.hasAttribute("data-default-accent"));let b=G(e.documentElement,"lang");["en","de","fr","es","ru"].includes(b)&&(c.lang=b);let x=Array.from(e.querySelectorAll("script:not([src])")).map(f=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(f.textContent)).find(Boolean);if(x)try{c.api=x[1].startsWith('"')?JSON.parse(x[1]):x[1].slice(1,-1)}catch{}if(!c.pages.reduce((f,_)=>f+_.blocks.length,0)&&!n)return null;if(l.kept.size){let f=Array.from(l.kept).map(([_,k])=>k>1?`${_} (${k}\xD7)`:_).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${f}.`)}return{project:c,notes:d,frame:!!n}},Xp=e=>{let a;try{a=JSON.parse(e)}catch(n){throw new ft(`This looks like JSON, but it can\u2019t be read: ${n.message}.`)}let o=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!o||!Array.isArray(o.pages))throw new ft('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return o},Jl=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new ft("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>Vp)throw new ft("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new ft("This is not a text file: the page builder imports HTML files and JSON.");let o=a.trim();if(o[0]==="{"||o[0]==="[")return{...Xr(Xp(o)),kind:"json",frame:!0};if(!o.includes("<"))throw new ft("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let n=new DOMParser().parseFromString(a,"text/html"),r=n.querySelector("script#one-ui-builder"),s=[];if(r)try{return{...Xr(JSON.parse(r.textContent)),kind:"file",frame:!0}}catch(c){s.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let i=Jp(n);if(!i)throw new ft("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=Xr(i.project);return{project:l.project,notes:[...s,...i.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:i.frame}};function Xr(e){try{return on(e)}catch(a){throw new ft(`This is not a page builder project. ${a.message}`)}}var Xl=e=>{let a=o=>(o||[]).reduce((n,r)=>n+(r.type==="html"?1:0)+Object.values(r.slots||{}).reduce((s,i)=>s+a(i),0),0);return e.pages.reduce((o,n)=>o+a(n.blocks),0)};var Ce=(e,a,o=null,n="root")=>{for(let r=0;r<e.length;r+=1){let s=e[r];if(s.id===a)return{block:s,list:e,index:r,parent:o,slot:n};if(s.slots)for(let i of Object.keys(s.slots)){let l=Ce(s.slots[i],a,s,i);if(l)return l}}return null},Qr=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",Zl=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[o,n]=a.split(":"),r=Ce(e.blocks,o);return!r||!r.block.slots||!r.block.slots[n]?null:{list:r.block.slots[n],parent:r.block,slot:n}},Ql=(e,a)=>e.id===a||Object.values(e.slots||{}).some(o=>o.some(n=>Ql(n,a))),Xa=e=>({...e,id:qe(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,o])=>[a,o.map(Xa)]))}),es=(e,a,o,n)=>{let r=Ce(e.blocks,a),s=Zl(e,o);if(!r||!s||s.parent&&Ql(r.block,s.parent.id))return!1;let i=n;return r.list===s.list&&r.index<i&&(i-=1),r.list.splice(r.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,r.block),!0},ts=(e,a,o,n)=>{let r=Zl(e,o);return r?(r.list.splice(n==null?r.list.length:Math.max(0,Math.min(n,r.list.length)),0,a),!0):!1};var Zp=`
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
`,Qp="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",em=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${Qp}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${Kl}</style><style>${Zp}</style></head><body class="oui-app"></body></html>`,tm=1080,am={desktop:null,tablet:820,phone:390},om=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},ec=12,as=(e,a,o,n)=>{let r=e.elementFromPoint(a,o);if(!r||n.id&&r.closest(`[data-bid="${n.id}"]`))return null;let s=r.closest("[data-slot]");!s&&r.closest(".oui-main")&&(s=e.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let b=e.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!b)break;let x=b.getBoundingClientRect();if(o-x.top>=ec&&x.bottom-o>=ec)break;i=b,s=b.parentElement&&b.parentElement.closest("[data-slot]")}for(;s;){let b=s.dataset.slot,[x,v]=b==="@root"?[null,null]:b.split(":"),f=x&&e.querySelector(`[data-bid="${x}"]`);if(!f||nt(f.dataset.type,v,n.type))break;i=f,s=f.parentElement&&f.parentElement.closest("[data-slot]")}if(!s||s.dataset.slot==="@root"&&!nt(null,"root",n.type))return null;let l=Array.from(s.children).filter(b=>b.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=om(s),d=i;if(!d){let b=1/0;for(let x of l){let v=x.getBoundingClientRect(),f=Math.max(v.left-a,0,a-v.right)+4*Math.max(v.top-o,0,o-v.bottom);f<b&&(b=f,d=x)}}let u=d.getBoundingClientRect(),m=c&&o>=u.top&&o<=u.bottom,p=m?a<u.left+u.width/2:o<u.top+u.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(p?0:1),slot:s,best:d,before:p,across:m,kids:l}},sn=(e,a)=>{let o=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){o.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),o.style.display="none";return}let n=a.best.getBoundingClientRect(),r=a.kids.indexOf(a.best),s=a.kids[a.before?r-1:r+1],i=s&&s.getBoundingClientRect(),l=o.style;if(a.across){let c=a.before?n.left:n.right,d=i&&Math.abs(i.top-n.top)<n.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${n.top}px`,width:"3px",height:`${n.height}px`})}else{let c=a.before?n.top:n.bottom,d=i&&(a.before?i.bottom<=n.top:i.top>=n.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${n.left}px`,top:`${d-1.5}px`,width:`${n.width}px`,height:"3px"})}},ac=e=>e.closest(".oui-cols-side")?"side":e.closest(".oui-cols-list")?"list":e.closest(".oui-cols-main")?"main":null,tc=(e,a,o)=>{e.querySelectorAll('[data-type="colshell"]').forEach(n=>{let r=n.dataset.bid,s=o[r]||(o[r]={view:null,panes:{}}),i=n.querySelector(":scope > .oui-cols-side"),l=i?"side":"list",c=Array.from(n.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(f=>f.dataset.opens),d=a?a.dataset.bid:null,u=d!==s.picked;s.picked=d,new Set(Array.from(n.querySelectorAll('[data-type="colpane"]')).map(f=>f.parentNode)).forEach(f=>{let _=Array.from(f.children).filter(E=>E.dataset.type==="colpane"),k=f.dataset.slot,A=a&&_.find(E=>E.contains(a));A&&u&&(s.panes[k]=A.dataset.bid);let $=_.find(E=>E.dataset.bid===s.panes[k])||_.find(E=>c.includes(E.dataset.pane))||_[0];_.forEach(E=>{E.hidden=E!==$})});let p=a&&a!==n&&n.contains(a)&&ac(a);p&&u&&(s.view=p);let b=s.view==="side"&&!i?l:s.view||l,x=n.getBoundingClientRect().width,v=x<(Number(n.dataset.narrowBelow)||768);n.dataset.narrow=v?"1":"0",n.dataset.view=v?b:"all",i&&i.classList.toggle("is-rail",!v&&x<(Number(n.dataset.railBelow)||0))})},nm=(e,a,o,n)=>{let r=a.closest('[data-type="colshell"]');if(!r)return!1;let s=o[r.dataset.bid]||(o[r.dataset.bid]={view:null,panes:{}}),i=r.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return s.view=l.dataset.colsBack,s.picked=n,!0;let c=a.closest(".oui-col-row");if(!c)return!1;s.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,u=d&&Array.from(r.querySelectorAll('[data-type="colpane"]')).find(p=>p.dataset.pane===d);u&&(s.panes[u.parentNode.dataset.slot]=u.dataset.bid);let m=ac(c);return i&&m!=="main"&&(s.view=m==="side"?"list":"main"),!0},rm=({project:e,pageId:a,selected:o,device:n,drag:r,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let u=U(null),m=U(null),[p,b]=w(null),[x,v]=w({w:0,h:0}),f=U({}),_=U({}),k=U({});f.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:o},B(()=>{let C=new ResizeObserver(([W])=>v({w:W.contentRect.width,h:W.contentRect.height}));return C.observe(u.current),()=>C.disconnect()},[]);let A=C=>{let W=C.getElementById("sel-tag"),T=f.current.selected,z=T&&T!=="@app"&&C.querySelector(`[data-bid="${T}"]`);if(!W)return;if(!z){W.style.display="none";return}let Q=z.getBoundingClientRect();if(!Q.width&&!Q.height){W.style.display="none";return}W.textContent=T==="@user"?"User menu":(ke[z.dataset.type]||{}).label||"",Object.assign(W.style,{display:"block",left:`${Math.max(0,Q.left-2)}px`,top:`${Math.max(0,Q.top-22)}px`})},$=()=>{let C=m.current.contentDocument,W=null,T=()=>{r.current=null,W=null,sn(C,null),C.body.classList.remove("is-dragging"),C.querySelectorAll(".is-dragged").forEach(R=>R.classList.remove("is-dragged"))};C.addEventListener("click",R=>{if(R.preventDefault(),Q)return;let P=R.target.closest("[data-page-id]");if(P){f.current.onPage(P.dataset.pageId);return}let I=R.target.closest("[data-tab-for]");if(I){f.current.onSelect(I.dataset.tabFor);return}if(nm(C,R.target,k.current,f.current.selected)){let fe=R.target.closest("[data-cols-back]"),Y=fe?f.current.selected:R.target.closest("[data-bid]").dataset.bid;if(tc(C,Y&&C.querySelector(`[data-bid="${Y}"]`),k.current),fe)return}let Z=R.target.closest("[data-bid]");f.current.onSelect(Z?Z.dataset.bid:null)},!0),C.addEventListener("submit",R=>R.preventDefault(),!0),C.addEventListener("contextmenu",R=>{if(R.preventDefault(),z&&z.moving)return;let P=m.current.getBoundingClientRect(),I=P.width/m.current.offsetWidth||1,Z=R.target.closest("[data-bid]");f.current.onMenu({id:Z?Z.dataset.bid:null,x:P.left+R.clientX*I,y:P.top+R.clientY*I})}),C.addEventListener("keydown",R=>f.current.onKey(R)),C.addEventListener("scroll",()=>A(C),!0);let z=null,Q=!1;C.addEventListener("dragstart",R=>R.preventDefault()),C.addEventListener("pointerdown",R=>{if(R.button!==0||R.pointerType==="touch")return;let P=R.target.closest("[data-bid]");!P||P.dataset.bid.startsWith("@")||(z={el:P,id:P.dataset.bid,type:P.dataset.type,x:R.clientX,y:R.clientY,moving:!1})}),C.addEventListener("pointermove",R=>{if(!z)return;if(!z.moving){if(Math.hypot(R.clientX-z.x,R.clientY-z.y)<6)return;z.moving=!0,r.current={id:z.id,type:z.type},f.current.onSelect(z.id),z.el.classList.add("is-dragged"),C.body.classList.add("is-dragging","is-moving");try{z.el.setPointerCapture(R.pointerId)}catch{}}let P=C.defaultView,I=C.querySelector(".oui-main"),Z=R.clientY<40?-14:R.clientY>P.innerHeight-40?14:0;Z&&(I&&I.scrollHeight>I.clientHeight?I.scrollTop+=Z:P.scrollBy(0,Z)),W=as(C,R.clientX,R.clientY,r.current),sn(C,W)});let X=R=>{if(!z)return;let P=z;if(z=null,!P.moving)return;let I=R.type==="pointerup"?W:null;T(),C.body.classList.remove("is-moving"),Q=!0,setTimeout(()=>{Q=!1},0),I&&f.current.onDrop({id:P.id,type:P.type},I.key,I.index)};C.addEventListener("pointerup",X),C.addEventListener("pointercancel",X),C.addEventListener("dragover",R=>{r.current&&(W=as(C,R.clientX,R.clientY,r.current),sn(C,W),W&&(R.preventDefault(),R.dataTransfer.dropEffect=r.current.id?"move":"copy"))}),C.addEventListener("dragleave",R=>{(!R.relatedTarget||R.relatedTarget.ownerDocument!==C)&&(W=null,sn(C,null))}),C.addEventListener("drop",R=>{R.preventDefault();let P=r.current,I=W||P&&as(C,R.clientX,R.clientY,P);T(),P&&I&&f.current.onDrop(P,I.key,I.index)}),C.addEventListener("dragend",T),C.clearDrag=T,b(C)};B(()=>{if(!p)return;let C=()=>{r.current&&p.body.classList.add("is-dragging")},W=()=>p.clearDrag();return document.addEventListener("dragstart",C),document.addEventListener("dragend",W),()=>{document.removeEventListener("dragstart",C),document.removeEventListener("dragend",W)}},[p]);let E=e.accent;B(()=>{if(!p)return;let C=document.documentElement,W=()=>{p.documentElement.classList.toggle("dark",C.classList.contains("dark")),p.documentElement.classList.toggle("glass",C.classList.contains("glass")),p.documentElement.setAttribute("style",C.getAttribute("style")||""),Ma(E,"blue",p.documentElement)};W();let T=new MutationObserver(W);return T.observe(C,{attributes:!0,attributeFilter:["class","style"]}),()=>T.disconnect()},[p,E]),B(()=>{if(!p)return;let C=p.querySelector(".oui-main"),W=C?C.scrollTop:0,T=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=qr(e);let z=p.createElement("template");z.innerHTML=`${Wl(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,z.content.querySelectorAll("meta, base").forEach(X=>X.remove()),p.body.replaceChildren(z.content);let Q=p.querySelector(".oui-main");Q&&(Q.scrollTop=W),p.scrollingElement&&(p.scrollingElement.scrollTop=T)},[p,e,a]),B(()=>{if(!p)return;p.querySelectorAll(".is-picked").forEach(W=>W.classList.remove("is-picked"));let C=o&&p.querySelector(`[data-bid="${o}"]`);if(p.querySelectorAll("details[data-bid]").forEach(W=>{W.open=W.dataset.bid===o}),p.querySelectorAll('[data-type="tabs"]').forEach(W=>{let T=Array.from(W.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!T.length)return;let z=C&&T.find(X=>X.contains(C));z&&(_.current[W.dataset.bid]=z.dataset.bid);let Q=T.find(X=>X.dataset.bid===_.current[W.dataset.bid])||T[0];T.forEach(X=>{X.hidden=X!==Q}),W.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(X=>X.setAttribute("aria-selected",String(X.dataset.tabFor===Q.dataset.bid)))}),tc(p,C,k.current),C){C.classList.add("is-picked");let W=C.getBoundingClientRect(),T=p.defaultView;(W.bottom<0||W.top>T.innerHeight)&&C.scrollIntoView({block:"center"})}A(p)},[p,e,a,o,n,x.w]);let V=am[n]||Math.max(x.w,tm),J=x.w?Math.min(1,x.w/V):1,ne=n!=="desktop";return t("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${ne?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:em,sandbox:"allow-same-origin allow-scripts",onLoad:$,className:`absolute top-0 border-0 bg-transparent ${ne?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${V}px`,height:`${x.h/J}px`,left:`${Math.max(0,(x.w-V*J)/2)}px`,transform:`scale(${J})`,transformOrigin:"top left"}}))},oc=rm;var ha=({icon:e,title:a,subtitle:o,actions:n,children:r})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Ve,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},o))),n&&t("div",{className:"flex items-center gap-0.5 shrink-0"},n)),t("div",{className:"p-3 space-y-3"},r)),sm=({value:e,onChange:a,optional:o})=>{let[n,r]=w(!1),[s,i]=w(""),l=en.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>r(!n),"aria-expanded":n,className:`${Pe} flex! items-center gap-2 text-left`},e?t(O,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(O,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${n?"rotate-180":""}`})),n&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Pe,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},o&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),r(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(O,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),r(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(O,{icon:c}))))))},im=({f:e,value:a,onChange:o,pages:n})=>{let r=`insp-${e.key}`,s=e.hint&&t("p",{className:wt},e.hint);if(e.type==="toggle")return t("div",null,t(yt,{size:"sm",checked:!!a,onChange:o},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:r,rows:e.rows||3,spellcheck:!e.mono,className:`${Pe} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>o(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...n.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:r,className:Pe,value:a??"",onChange:c=>o(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t(sm,{value:a,onChange:o,optional:!0}):e.type==="accent"?i=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},Mt.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>o(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Rt(l)}}))):i=t("input",{id:r,className:Pe,value:a??"",placeholder:e.placeholder,onInput:l=>o(l.currentTarget.value)});return t("div",null,t("label",{className:we,htmlFor:e.type==="icon"||e.type==="accent"?void 0:r},e.label),i,s)},Qt=({fields:e,values:a,onChange:o,pages:n})=>e.filter(r=>!r.show||r.show(a)).map(r=>t(im,{key:r.key,f:r,value:a[r.key],onChange:s=>o(r.key,s),pages:n})),nc=({block:e,pages:a,onProp:o,onParent:n,onUp:r,onDown:s,onCopy:i,onDelete:l})=>{let c=ke[e.type],d=c.fields.filter(m=>m.group!=="backend"),u=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(y,null,t(ha,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(y,null,n&&t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Pick what holds it"),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:r},"Move up (Alt+\u2191)"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(Qt,{fields:d,values:e.props,onChange:o,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&t(ha,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(Qt,{fields:u,values:e.props,onChange:o,pages:a})))},rc=({project:e,page:a,onPage:o,onLeft:n,onRight:r,onCopy:s,onDelete:i})=>t(ha,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Wr(e)[a.id]}`,actions:t(y,null,t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Earlier in the page list"),t(H,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:r},"Later in the page list"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(Qt,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:o})),os=({project:e,onApp:a,onUser:o,onRestart:n})=>t(ha,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(Qt,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:Il,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,s)=>a(r,r==="logo"?s.slice(0,2):s)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(H,{variant:"secondary",size:"xs",icon:"user",onClick:o},"The user menu"),t(H,{variant:"secondary",size:"xs",icon:"rollback",onClick:n},"Start again from the sample"))),lm=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],cm=({items:e,pages:a,onItems:o,onAdd:n})=>{let[r,s]=w(null);return t("div",{className:"space-y-1.5"},e.map((i,l)=>t("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":r===i.id,onClick:()=>s(r===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?t(O,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},i.label||"Entry")),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>o(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>o(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>o(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),r===i.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(Qt,{fields:lm,values:i,pages:a,onChange:(c,d)=>o(u=>{u[l][c]=d},`entry:${i.id}:${c}`)})))),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(n())},"Entry"))},sc=({project:e,onUser:a,onItems:o,onAdd:n,onApp:r})=>{let s=e.user;return t(y,null,t(ha,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(H,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:r},"The app\u2019s settings")},t(Qt,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),t("div",null,t("span",{className:we},"Entries"),t(cm,{items:s.items||[],pages:e.pages,onItems:o,onAdd:n}))),t(ha,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(Qt,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var cc="oneui_builder",dm=100,um=()=>{try{let e=JSON.parse(localStorage.getItem(cc));if(e&&Array.isArray(e.pages)&&e.pages.length)return on(e).project}catch{}return Br()},ns=e=>JSON.parse(JSON.stringify(e)),ss=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,is=(e,a,o="text/html")=>{let n=URL.createObjectURL(new Blob([a],{type:o})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},ic=e=>{let a=L(e);if(e==="form"&&(a.slots.body=[L("input")]),e==="tabs"){let o=L("tab",{label:"Overview",icon:"main"});o.slots.body=[L("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[o,L("tab",{label:"Details",icon:"list"})]}return a},pm=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),Fr.map(o=>t("div",{key:o},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},o),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(ke).filter(([,n])=>n.group===o).map(([n,r])=>t("button",{key:n,type:"button",draggable:!0,title:r.hint||r.label,onDragStart:s=>{e.current={type:n},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",n)},onDragEnd:()=>{e.current=null},onClick:()=>a(n),className:`${Ke} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(O,{icon:r.icon,size:18}),t("span",{className:"max-w-full truncate"},r.label))))))),mm=({open:e,onClose:a,project:o,pageId:n})=>{let[r,s]=w("app"),[i,l]=w("inline"),c=Ca(()=>e?r==="app"?an(o,{inline:i==="inline"}):r==="project"?`${JSON.stringify(o,null,2)}
`:ql(o,n):"",[e,r,i,o,n]),d=o.pages.find(u=>u.id===n);return t(Ue,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(y,null,t(H,{variant:"secondary",icon:"close",onClick:a},"Close"),t(H,{variant:"secondary",icon:"copy",onClick:async()=>ge(await Io(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),r==="app"&&t(H,{icon:"download",onClick:()=>is(ss(o),c)},"Download"),r==="project"&&t(H,{icon:"download",onClick:()=>is(ss(o).replace(/\.html$/,".json"),c,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(ut,{value:r,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),r==="app"&&t(ut,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},r==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":r==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(y,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},gm=({open:e,onClose:a,onAdd:o})=>{let[n,r]=w("blank"),[s,i]=w("");B(()=>{e&&(r("blank"),i(""))},[e]);let l=()=>o(n,s.trim()||ga[n].page.title);return t(Ue,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:we,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Pe,value:s,placeholder:ga[n].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:we},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(ga).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>r(c),"aria-pressed":n===c,className:`${Ke} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${n===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(O,{icon:d.icon,size:20,className:n===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},fm=({open:e,onClose:a,onImport:o})=>{let[n,r]=w(""),[s,i]=w(""),[l,c]=w(""),[d,u]=w(!1),m=U(null);B(()=>{e||(r(""),i(""),c(""),u(!1))},[e]);let p=async x=>{if(x){if(c(""),x.size>20*1024*1024){c(`${x.name} is too large to be a page (more than 20 MB).`);return}try{r(await x.text()),i(x.name)}catch(v){c(`${x.name} could not be read: ${v.message}`)}}};return t(Ue,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(o(n,s||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},s||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:x=>{p(x.currentTarget.files[0]),x.currentTarget.value=""}}),t("div",null,t("label",{className:we,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Pe} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:n,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:x=>{r(x.currentTarget.value),i(""),c("")},onDragOver:x=>{x.dataTransfer.types.includes("Files")&&(x.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:x=>{x.dataTransfer.files.length&&(x.preventDefault(),u(!1),p(x.dataTransfer.files[0]))}})),l&&t(Ut,{tone:"error"},l)))},Je=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),bm=({open:e,onClose:a})=>t(Ue,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Je,null,"https://api.example.com"),". It is ",t(Je,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Je,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Je,null,"/api/stats")," and field ",t(Je,null,"orders.today")," shows ",t(Je,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Je,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(Je,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Je,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(Je,null,"/api/me"),", answering ",t(Je,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(Je,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Je,null,"data-")," attribute on its element, and the script explains itself."))),lc=(e,a,o,n="auto")=>{let r=nt(null,"root",a)?{key:"@root",index:null}:null,s=o&&o!=="@app"&&Ce(e.blocks,o);if(!s)return r;if(n!=="after"){let l=ke[s.block.type],d=(l.slots?Object.keys(l.slots).sort((u,m)=>+!!l.slots[u].optional-+!!l.slots[m].optional):[]).find(u=>nt(s.block.type,u,a));if(d)return{key:`${s.block.id}:${d}`,index:null};if(n==="inside")return null}let i=s;for(;i&&!nt(i.parent&&i.parent.type,i.slot,a);)i=i.parent?Ce(e.blocks,i.parent.id):null;return i?{key:Qr(i),index:i.index+1}:r},rs=(e,a=()=>!0)=>Fr.map(o=>({label:o,items:Object.entries(ke).filter(([n,r])=>r.group===o&&a(n)).map(([n,r])=>({label:r.label,icon:r.icon,onClick:()=>e(n)}))})).filter(o=>o.items.length),hm=({theme:e,onExit:a})=>{let[o,n]=w(um),[r,s]=w(()=>o.pages[0].id),[i,l]=w(null),[c,d]=w("desktop"),[u,m]=w(null),[p,b]=w(null),[x,v]=w(null),f=U({past:[],future:[],key:null,at:0}),_=U(null),k=U(null),A=U(null),$=o.pages.find(N=>N.id===r)||o.pages[0];B(()=>{let N=setTimeout(()=>{try{localStorage.setItem(cc,JSON.stringify(o))}catch{}},300);return()=>clearTimeout(N)},[o]);let E=(N,D=null)=>{let F=f.current,ee=Date.now();D&&D===F.key&&ee-F.at<1500||(F.past.push(JSON.stringify(o)),F.past.length>dm&&F.past.shift()),F.future=[],F.key=D,F.at=ee;let se=ns(o);N(se,se.pages.find(le=>le.id===$.id)||se.pages[0]),n(se)},V=N=>{let D=JSON.parse(N);n(D),D.pages.some(F=>F.id===r)||s(D.pages[0].id),i&&!i.startsWith("@")&&!D.pages.some(F=>Ce(F.blocks,i))&&l(null)},J=()=>{let N=f.current;N.past.length&&(N.future.push(JSON.stringify(o)),N.key=null,V(N.past.pop()))},ne=()=>{let N=f.current;N.future.length&&(N.past.push(JSON.stringify(o)),N.key=null,V(N.future.pop()))},C=i&&i!=="@app"?Ce($.blocks,i):null,W=(N,D,F)=>{let ee=!1;if(!lc($,N.type,D,F)){ge(N.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${ke[N.type].label} can\u2019t go there.`,"info");return}E((se,le)=>{let ve=lc(le,N.type,D,F);ve&&(ee=ts(le,N,ve.key,ve.index))}),ee&&l(N.id)},T=(N,D=i,F="auto")=>W(ic(N),D,F),z=(N,D,F)=>{if(N.id)E((ee,se)=>es(se,N.id,D,F)),l(N.id);else{let ee=ic(N.type);E((se,le)=>ts(le,ee,D,F)),l(ee.id)}},Q=(N,D)=>E((F,ee)=>{Ce(ee.blocks,i).block.props[N]=D},`${i}:${N}`),X=(N,D=i)=>{let F=D&&Ce($.blocks,D);if(!F)return;let ee=F.index+N;if(ee>=0&&ee<F.list.length){E((le,ve)=>{let _e=Ce(ve.blocks,D);_e.list.splice(_e.index,1),_e.list.splice(ee,0,_e.block)});return}if(!F.parent)return;let se=Ce($.blocks,F.parent.id);nt(se.parent?se.parent.type:null,se.slot,F.block.type)&&E((le,ve)=>{es(ve,D,Qr(se),se.index+(N>0?1:0))})},R=(N=i)=>{let D=N&&Ce($.blocks,N);if(!D)return;let F=Xa(D.block);E((ee,se)=>{let le=Ce(se.blocks,N);le.list.splice(le.index+1,0,F)}),l(F.id)},P=(N=i)=>{let D=N&&Ce($.blocks,N);if(!D)return;let F=D.list[D.index+1]||D.list[D.index-1]||D.parent;E((ee,se)=>{let le=Ce(se.blocks,N);le.list.splice(le.index,1)}),l(F?F.id:null)},I=(N=i)=>{let D=N&&Ce($.blocks,N);D&&(k.current=ns(D.block))},Z=(N=i)=>{I(N),P(N)},fe=(N=i,D="after")=>{k.current&&W(Xa(k.current),N,D)},Y=(N,D)=>E((F,ee)=>{ee[N]=D},`page:${$.id}:${N}`),q=(N,D)=>E(F=>{F[N]=D},`app:${N}`),Ne=(N,D)=>E(F=>{F.user[N]=D},`user:${N}`),Me=(N,D=null)=>E(F=>{N(F.user.items)},D),$e=()=>{let N=kt({label:"New entry",icon:"file",page:$.id});return Me(D=>{let F=D.findIndex(ee=>ee.danger);D.splice(F<0?D.length:F,0,N)}),l("@user"),N.id},Ae=(N,D)=>{let F=Ja(N,D);E(ee=>{ee.pages.splice(ee.pages.findIndex(se=>se.id===$.id)+1,0,F)}),s(F.id),l(null),m(null)},xe=N=>E(D=>{let F=D.pages.findIndex(se=>se.id===$.id),ee=F+N;ee<0||ee>=D.pages.length||D.pages.splice(ee,0,D.pages.splice(F,1)[0])}),Re=()=>{let N={...ns($),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${$.title} (copy)`};N.blocks=N.blocks.map(Xa),E(D=>{D.pages.splice(D.pages.findIndex(F=>F.id===$.id)+1,0,N)}),s(N.id),l(null)},We=()=>{let N=o.pages.findIndex(F=>F.id===$.id),D=o.pages[N+1]||o.pages[N-1];E(F=>{F.pages=F.pages.filter(ee=>ee.id!==$.id)}),s(D.id),l(null),m(null),ge(`\u201C${$.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},Qa=N=>{E(D=>{Object.keys(D).forEach(F=>delete D[F]),Object.assign(D,N)}),s(N.pages[0].id),l(null)},eo=()=>{Qa(Br()),m(null)},Nt=()=>{let N=window.open("","_blank");if(!N){ge("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}N.opener=null;let D=N.document;D.title=`${o.name||"My app"} (preview)`;let F=D.createElement("style");F.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",D.head.appendChild(F);let ee=D.createElement("iframe");ee.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),ee.setAttribute("title",o.name||"My app"),ee.srcdoc=an(o),D.body.appendChild(ee)},Xe=()=>is(ss(o),an(o)),bt=(N,D)=>{let F;try{F=Jl(N)}catch(_e){return _e.message||String(_e)}F.frame?Qa(F.project):(E(_e=>{_e.pages.push(...F.project.pages)}),s(F.project.pages[0].id),l(null)),m(null);let ee=F.project.pages.length,se=`${ee} page${ee===1?"":"s"}`;ge(F.frame?`Imported ${D}: ${se}.`:`Imported ${D}: ${se} added.`);let le=[...F.notes],ve=Xl(F.project);return ve&&le.push(`It has HTML of its own in ${ve===1?"one place":`${ve} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),b(le.length?{tone:F.kind==="markup"||ve?"warning":"info",title:`What happened to ${D}`,lines:le}:null),""},to=({id:N,x:D,y:F})=>{let ee=!!k.current,se=ee&&k.current.type;if(N==="@user"){l("@user"),v({x:D,y:F,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:$e},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(N==="@app"){l("@app"),v({x:D,y:F,title:o.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Nt},{label:"Download",icon:"download",onClick:Xe}]});return}let le=N&&Ce($.blocks,N);if(!le){l(null),v({x:D,y:F,title:$.title,items:[{label:"Add",icon:"plus",items:rs(ht=>T(ht,null))},{label:"Paste",icon:"download",disabled:!ee,onClick:()=>fe(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!f.current.past.length,onClick:J},{label:"Redo",icon:"refresh",disabled:!f.current.future.length,onClick:ne}]});return}l(N);let ve=ke[le.block.type],_e=!!ve.slots,va=ht=>_e&&Object.keys(ve.slots).some(ta=>nt(le.block.type,ta,ht));v({x:D,y:F,title:ve.label,items:[{label:"Add after it",icon:"plus",items:rs(ht=>T(ht,N,"after"))},_e&&{label:"Add inside it",icon:"layers",items:rs(ht=>T(ht,N,"inside"),va)},"separator",{label:"Cut",icon:"swap",onClick:()=>Z(N)},{label:"Copy",icon:"copy",onClick:()=>I(N)},{label:"Paste after it",icon:"download",disabled:!ee,onClick:()=>fe(N,"after")},_e&&{label:"Paste inside it",icon:"download",disabled:!ee||!va(se),onClick:()=>fe(N,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>R(N)},"separator",{label:"Move up",icon:"arrowUp",disabled:le.index===0,onClick:()=>X(-1,N)},{label:"Move down",icon:"arrowDown",disabled:le.index===le.list.length-1,onClick:()=>X(1,N)},le.parent&&{label:`Pick the ${ke[le.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(le.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>P(N)}]})},Ge=U(null);Ge.current=N=>{let D=N.target;if(u||x||D&&D.closest&&D.closest('input, textarea, select, [contenteditable="true"]'))return;let F=N.ctrlKey||N.metaKey,ee=N.key.toLowerCase();F&&ee==="z"?(N.preventDefault(),N.shiftKey?ne():J()):F&&ee==="y"?(N.preventDefault(),ne()):F&&ee==="d"&&C?(N.preventDefault(),R()):F&&ee==="c"&&C?(N.preventDefault(),I()):F&&ee==="x"&&C?(N.preventDefault(),Z()):F&&ee==="v"&&k.current?(N.preventDefault(),fe()):(N.key==="Delete"||N.key==="Backspace")&&C?(N.preventDefault(),P()):N.altKey&&N.key==="ArrowUp"&&C?(N.preventDefault(),X(-1)):N.altKey&&N.key==="ArrowDown"&&C?(N.preventDefault(),X(1)):N.key==="Escape"&&l(null)},B(()=>{let N=D=>Ge.current(D);return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[]);let ze=f.current;return t("div",{ref:A,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(H,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(O,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:J,disabled:!ze.past.length},"Undo (Ctrl+Z)"),t(H,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:ne,disabled:!ze.future.length},"Redo (Ctrl+Y)"),t(H,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(H,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(H,{variant:"outline",icon:"external",onClick:Nt},"Preview"),t(H,{icon:"download",onClick:Xe},"Download"),t(H,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(ia,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(ut,{value:$.id,onChange:N=>{s(N),l(null)},items:o.pages.map(N=>({id:N.id,label:N.title||"Untitled"}))}),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(ut,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&t(Ut,{tone:p.tone,title:p.title,onClose:()=>b(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(N=>t("li",{key:N},N)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(pm,{drag:_,onAdd:N=>T(N)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(oc,{project:o,pageId:$.id,selected:i,device:c,drag:_,onSelect:l,onPage:N=>{s(N),l(null)},onDrop:z,onKey:N=>Ge.current(N),onMenu:to})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},C?t(nc,{block:C.block,pages:o.pages,onProp:Q,onParent:C.parent?()=>l(C.parent.id):null,onUp:()=>X(-1),onDown:()=>X(1),onCopy:()=>R(),onDelete:()=>P()}):i==="@user"&&o.top==="user"?t(sc,{project:o,onUser:Ne,onItems:Me,onAdd:$e,onApp:()=>l("@app")}):t(y,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(os,{project:o,onApp:q,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(rc,{project:o,page:$,onPage:Y,onLeft:()=>xe(-1),onRight:()=>xe(1),onCopy:Re,onDelete:()=>m("delete-page")}),i!=="@app"&&t(os,{project:o,onApp:q,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(jt,{menu:x,onClose:()=>v(null)}),t(mm,{open:u==="code",onClose:()=>m(null),project:o,pageId:$.id}),t(gm,{open:u==="page",onClose:()=>m(null),onAdd:Ae}),t(bm,{open:u==="help",onClose:()=>m(null)}),t(fm,{open:u==="import",onClose:()=>m(null),onImport:bt}),t(Ue,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${$.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:We,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Ue,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:eo,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(Da,null))},dc=hm;var ce=new URLSearchParams(location.search);ce.has("dark")&&Ie("darkMode",ce.get("dark")==="1");ce.has("accent")&&Ie("accentColor",ce.get("accent"));ce.has("glass")&&Ie("surfaceGlass",ce.get("glass")==="1");ce.has("wallpaper")&&Ie("wallpaper",ce.get("wallpaper"));ce.has("layout")&&Ie("uiLayout",ce.get("layout"));if(ce.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var xm=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],vm=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",ym=e=>`${Math.round(e*100)}%`,ln=({label:e,value:a,detail:o,color:n})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},ym(a))),t(Ht,{value:a,tone:n||vm(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},o)),wm=()=>{let[e]=w(Ar),[a]=w(()=>qo(5)),[o]=w(()=>Tr(5)),[n]=w(()=>Lr(5)),[r,s]=w("details"),[i,l]=lr("overview"),[c,d]=w(!1),[u,m]=w(ce.get("help")==="1"),p=a.filter(x=>x.status!=="success").length,b=()=>{d(!0),setTimeout(()=>{d(!1),ge("Up to date.")},700)};return t("div",{className:"space-y-6"},t(ct,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(cr,{on:i,onChange:l,onRefresh:b,busy:c,every:30}),t(H,{icon:"plus"},"New task")),t(Ue,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(ln,{label:"Progress",value:e.progress,detail:`${ae(10,60)} of ${ae(61,90)} tasks done`,color:"bg-blue-500"}),t(ln,{label:"Budget used",value:e.budget,detail:`\u20AC${ae(2,40)},${ae(100,999)} of \u20AC${ae(41,60)},000`}),t(ln,{label:"Storage",value:e.storage,detail:`${ae(2,40)} GB of 50 GB`}),t(ln,{label:"Happiness",value:e.happiness,detail:`From ${ae(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(ir,{className:"xl:col-span-2",value:r,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},r==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(he,{label:"Project ID",value:e.id}),t(he,{label:"Owner",value:e.owner,mono:!1}),t(he,{label:"Contact",value:ml(e.owner)}),t(he,{label:"Office",value:e.city,mono:!1}),t(he,{label:"Started",value:e.created,mono:!1}),t(he,{label:"Version",value:Mr()})):t("div",{className:"space-y-2"},a.map(x=>t("div",{key:x.name,className:`${Ke} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(O,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},x.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.role))),t(Le,{status:x.status,label:x.statusLabel}))))),t(de,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},n.map((x,v)=>t("li",{key:v,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},x.who," ",x.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.ago))))))),t(de,{title:"Tasks",subtitle:`${o.filter(x=>x.done).length} of ${o.length} done`,icon:"check",actions:t(H,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,o.map(x=>t("tr",{key:x.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},x.title),t("td",{className:"text-gray-600 dark:text-gray-300"},x.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},x.due),t("td",null,t(Le,{status:x.status,label:x.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(H,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ea=({title:e,subtitle:a,icon:o,children:n})=>t(de,{title:e,subtitle:a,icon:o},n),xa=({children:e})=>t("div",{className:`${Ke} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),km=()=>{let[e,a]=w("status"),[o]=w(()=>Er());return t(Ha,{side:"left",value:e,onChange:a,label:"Server views",actions:t(H,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${ae(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${o.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(Ze,{label:"CPU",pct:o.cpu}),t(Ze,{label:"Memory",pct:o.memory}),t(Ze,{label:"Storage",pct:o.storage})),e==="storage"&&t("div",{className:"space-y-3"},o.volumes.map(n=>t("div",{key:n.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,n.name),t("span",null,n.pct,"%")),t(Ht,{value:n.pct/100,tone:n.pct>=90?"bg-red-500":n.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(xa,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(dt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${ae(10,99)}`,mono:!0}]})),t(xa,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(dt,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(xa,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(Le,{status:"error",label:"Storage"})),t(xa,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(Le,{status:"warning",label:"Network"}))))},Nm=()=>{let[e,a]=w(!0),[o,n]=w(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(yt,{checked:e,onChange:a},"Email me when a task is done"),t(yt,{checked:o,onChange:n},"Show finished tasks"))},_m=()=>{let[e,a]=w("overview"),[o]=w(Ar),[n]=w(()=>Tr(4)),[r]=w(()=>qo(3)),s=n.filter(i=>!i.done).length;return t(Ha,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:o.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${n.length-s} of ${n.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${r.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(he,{label:"Owner",value:o.owner,mono:!1}),t(he,{label:"Project ID",value:o.id}),t(he,{label:"Office",value:o.city,mono:!1}),t(he,{label:"Started",value:o.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(o.progress*100),"%")),t(Ht,{value:o.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},n.map(i=>t(xa,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(Le,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},r.map(i=>t(xa,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(Le,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(Nm,null))},Sm={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},Cm=()=>{let[e,a]=w("activity"),[o,n]=w({summary:"today",activity:"all",files:"recent",settings:"general"}),[r]=w(()=>Lr(4)),[s]=w(()=>ae(3,30)),i=Sm[e],l=i.find(c=>c.id===o[e])||i[0];return t("div",{className:"space-y-4"},t(Lo,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(Ha,{side:"left",value:l.id,onChange:c=>n({...o,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},r.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},ls=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),Mm=()=>{let[e,a]=w("all");return t("div",{className:"space-y-6"},t(ct,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(ea,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check"},"Primary"),t(H,{variant:"secondary",icon:"edit"},"Secondary"),t(H,{variant:"outline",icon:"plus"},"Outline"),t(H,{variant:"ghost",icon:"more"},"Ghost"),t(H,{variant:"success",icon:"success"},"Success"),t(H,{variant:"warning",icon:"warning"},"Warning"),t(H,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{size:"xs",icon:"plus"},"Extra small"),t(H,{size:"sm",icon:"plus"},"Small"),t(H,{size:"md",icon:"plus"},"Medium"),t(H,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{icon:"download"},"Download"),t(H,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(H,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(H,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(H,{disabled:!0,icon:"ban"},"Disabled")))),t(ea,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(Le,{status:"success",label:"Done"}),t(Le,{status:"warning",label:"Waiting"}),t(Le,{status:"error",label:"Overdue"}),t(Le,{status:"info",label:`v${Mr()}`}),t(Le,{label:"Archived"}))),t(ea,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(dt,{items:[{label:`${ae(3,9)} online`,status:"success"},{label:`${ae(1,3)} away`,status:"warning"},{label:`${ae(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(dt,{joined:!0,items:[{label:`${ae(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(dt,{joined:!0,items:[{label:`${(Qe()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${ae(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(dt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(ea,{title:"BoardView",subtitle:"A mainboard and what is in it, with live readings",icon:"cpu"},t("div",{className:"relative min-h-60"},t(ur,{cpu:{type:"Core i5-14400",name:"CPU",pills:[{text:"2.3 GHz"},{text:"47 \xB0C"},{text:"6.4 W"}]},cards:[{key:"gpu",type:"RTX 4070",name:"GPU",pills:[{text:"2.6 GHz"},{text:"84 \xB0C",tone:"warn"}]},{key:"nic",type:"Intel X550T",name:"eth1",pills:[{text:"10 Gb/s"}]}],ports:[{key:"lan",type:"Intel I226-V",name:"eth0",pills:[{text:"2.5 Gb/s"}]}],nvme:[{key:"n1",type:"NVMe SSD 1TB",name:"NVMe 1",pills:[{text:"954 GB"},{text:"36 \xB0C"}]},{key:"n2",type:"NVMe SSD 2TB",name:"NVMe 2",pills:[{text:"1.8 TB"},{text:"38 \xB0C"}]}],memory:{type:"DDR5 5600 MT/s",name:"RAM",pills:[{text:"32 GB"}]},drives:[{key:"d1",type:"HDD 18TB",name:"HDD 1",pills:[{text:"18 TB"},{text:"41 \xB0C"}]}]}))),t(ea,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(Ze,{label:"Storage",pct:ae(20,60)}),t(Ze,{label:"Budget",pct:ae(72,88)}),t(Ze,{label:"Seats",pct:ae(91,99)}),t(Ze,{label:"Not measured",pct:null}),t(Ze,{label:"Cores given",pct:ae(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(ea,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(ut,{value:e,onChange:a,items:[{id:"all",label:"All",count:ae(20,90)},{id:"open",label:"Open",count:ae(3,20)},{id:"done",label:"Done",count:ae(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(ea,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Ve,{icon:"user"}),t(Ve,{icon:"success",tone:"text-green-600"}),t(Ve,{icon:"warning",tone:"text-amber-500"}),t(Ve,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(he,{label:"Order",value:Ho("ORD")}),t(he,{label:"Customer",value:pt(),mono:!1}),t(he,{label:"City",value:Cr(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(ls,null,"SideTabs on the left, with a count"),t(km,null)),t("div",{className:"space-y-2"},t(ls,null,"Large SideTabs on the right, the names down the tabs"),t(_m,null))),t("div",{className:"space-y-2"},t(ls,null,"PageTabs, with SideTabs as their subtabs"),t(Cm,null)))},$m=()=>{let[e,a]=w(()=>fl(4)),[o,n]=w(pt),[r,s]=w(!0),[i]=w(()=>qo(4)),[l,c]=w(()=>[0,2]),[d,u]=w("mentions"),[m,p]=Hn(),[b,x]=w("08:30"),[v,f]=w(""),[_,k]=w(45),[A,$]=w(2.4),[E,V]=w("normal"),[J,ne]=w("15");return B(()=>{if(ce.get("open")!=="time")return;let C=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(C)},[]),t("div",{className:"space-y-6"},t(ct,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:we},"Display name"),t("input",{className:Pe,value:o,onInput:C=>n(C.currentTarget.value)}),t("p",{className:wt},"This is how others see you.")),t("div",null,t("label",{className:we},"Reminder"),t("select",{className:Pe},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(Ut,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(H,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),t(H,{icon:"check",onClick:()=>p(o.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(de,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:we},"Starts at"),t(Bo,{value:b,onChange:x,label:"Starts at"}),t("p",{className:wt},"In steps of 5 minutes.")),t("div",null,t("label",{className:we},"Ends at"),t(Bo,{value:v,onChange:f,step:15,start:"17:00",label:"Ends at"}),t("p",{className:wt},"In steps of 15 minutes, starting at 17:00.")))),t(de,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((C,W)=>t("div",{key:C.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},C.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},C.hint)),t(yt,{label:C.name,checked:C.on,onChange:T=>a(e.map((z,Q)=>Q===W?{...z,on:T}:z))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(yt,{checked:r,onChange:s},"Compact rows"),t(yt,{size:"sm",checked:!r,onChange:C=>s(!C)},"Small, for a toolbar")))),t(de,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:we},"Volume"),t(Wa,{value:_,onInput:k,format:C=>`${C} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:we},"Highest clock"),t(Wa,{value:A,min:.8,max:5.2,step:.1,onInput:$,format:C=>`${C.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:wt},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:we},"Notify me from"),t(Po,{"aria-label":"Notify me from",value:E,onChange:V,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:we},"Lock name"),t("input",{className:Pe,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:we},"Lock after (minutes)"),t(Po,{"aria-label":"Lock after",value:J,onChange:ne,items:["1","5","10","15","30","60","120"].map(C=>({id:C,label:`${C} min`}))}))),t("p",{className:wt},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(de,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:we},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map((C,W)=>t("label",{key:C.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(W),onChange:T=>c(T.currentTarget.checked?[...l,W]:l.filter(z=>z!==W))}),C.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:we},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([C,W])=>t("label",{key:C,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===C,onChange:()=>u(C)}),W)))))),t(de,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(Fo,{label:"Share link:",value:`https://example.com/share/${$r().slice(0,10)}`}),t(Fo,{label:"Sample key:",value:$r()})))))},Am=["Design","Finance","Marketing","Archive"],Tm=(e,a,o)=>[{label:"Open",icon:"external",onClick:()=>ge(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>o(a.includes(e.name)?a.filter(n=>n!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:Am.map(n=>({label:n,onClick:()=>ge(`Moved ${e.name} to ${n}.`)}))},{label:"Copy link",icon:"link",onClick:()=>ge("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>ge(`${e.name} was deleted.`)}],Em=()=>{let[e]=w(bl);return B(()=>{let a=ce.get("media");if(!a)return;let o=e.findIndex(n=>n.kind===a);o>=0&&No(e,o)},[]),t(de,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,o)=>t("button",{key:a.name,type:"button",onClick:()=>No(e,o),className:`${Ke} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(O,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},Lm=()=>{let[e]=w(()=>Ka(7)),[a,o]=w([]),[n,r]=w(ce.get("media")?"media":"files");return B(()=>{if(ce.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(ct,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(Lo,{value:n,onChange:r,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),n==="media"?t(Em,null):t(de,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(H,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(Le,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t(Eo,{items:Tm(s,a,o),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(fr,{message:"Loading files\u2026",size:10,className:"py-6"})),t(de,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(jo,{icon:"file"},"No files in this folder yet."))))},cs=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],Om=({p:e,startOpen:a,onContextMenu:o})=>{let n=U(null);return B(()=>{if(!a)return;let r=setTimeout(()=>{n.current?.querySelector("button[aria-haspopup]")?.click(),ce.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(r)},[]),t(de,{onContextMenu:o},t("div",{className:"flex items-start justify-between gap-3",ref:n},t("div",{className:"flex items-center gap-3 min-w-0"},t(Ve,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(Eo,{items:cs,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(Ht,{value:e.done/e.total})),t("div",{className:"mt-3"},t(Le,{status:e.status,label:e.statusLabel})))},Pm=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],Dm=()=>{let[e]=w(()=>gl(6)),[a,o]=w(()=>ce.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:cs}:null),n=(s,i)=>{s.preventDefault(),s.stopPropagation(),o({x:s.clientX,y:s.clientY,title:i.name,items:cs})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),o({x:s.clientX,y:s.clientY,items:Pm}))}},t(ct,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(Om,{key:s.name,p:s,startOpen:i===1&&ce.get("menu")==="1",onContextMenu:l=>n(l,s)}))),t(jt,{menu:a,onClose:()=>o(null)}))},Rm=()=>{let[e,a]=w(ce.get("widget")==="1"),[o,n]=w(null);return wr(async()=>{e&&n(r=>Er(r))},2e3,e,e),t(hr,{title:"Host",open:e,onOpenChange:a,loading:!o,badge:o&&{text:`${o.temp}\xB0C`,title:"CPU package"},rings:o?[{label:"CPU",pct:o.cpu},{label:"Memory",pct:o.memory},{label:"Storage",pct:o.storage}]:[],rates:o?[{label:"Network",items:[{key:"\u2193",value:o.rx,tone:"bg-blue-500"},{key:"\u2191",value:o.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:o.read,tone:"bg-green-500"},{key:"Write",value:o.write,tone:"bg-amber-500"}]}]:[],bars:o?o.volumes.map(r=>({label:r.name,pct:r.pct,detail:`${br(r.free)} free`})):[]})},Im=e=>{let a=Date.now();return async()=>{let o=Date.now()-a;return o<3e3||e!=="shutdown"&&o>9e3}},Fm=({initial:e})=>{let[a,o]=w(e),[n,r]=w(()=>ce.get("restart")?ce.get("restart"):null),[s,i]=w(["info","success","warning","error"]),l=`Project ${Sr()}`,c=Ka(1)[0].name,[d]=w(()=>Ka(9).concat(Ka(9)).map((m,p)=>`${p+1}. ${m.name}`));B(()=>{if(ce.get("toast")!=="1")return;let m=setTimeout(()=>ge(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${pt()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${ae(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(ct,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(de,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"expand",onClick:()=>o("info")},"Open a dialog"),t(H,{variant:"danger",icon:"trash",onClick:()=>o("confirm")},"Ask to confirm"),t(H,{variant:"success",icon:"success",onClick:()=>o("success")},"Show success"),t(H,{variant:"secondary",icon:"list",onClick:()=>o("list")},"A dialog with a list"))),t(de,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check",onClick:()=>ge("Saved.")},"Save"),t(H,{variant:"secondary",icon:"info",onClick:()=>ge(`${ae(2,9)} files synced.`,"info")},"A neutral note"))),t(de,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"refresh",onClick:()=>o("restart")},"Restart the server"),t(H,{variant:"danger",icon:"power",onClick:()=>o("shutdown")},"Shut down"))),t(de,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(Ut,{key:m,tone:m,onClose:()=>i(s.filter(p=>p!==m))},u[m])),!s.length&&t(H,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(de,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(he,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(he,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(he,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(he,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(he,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(he,{label:"no state",value:"A reading that is fine",mono:!1}))),t(Ue,{isOpen:a==="info",onClose:()=>o(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(he,{label:"Owner",value:pt(),mono:!1}),t(he,{label:"Project ID",value:Ho("PRJ",4)}))),t(Ue,{isOpen:a==="confirm",onClose:()=>o(null),title:"Delete this file?",size:"sm",onConfirm:()=>o("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(Ue,{isOpen:a==="list",onClose:()=>o(null),title:"Pick a file",onConfirm:()=>{o(null),ge("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Ke} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Ue,{isOpen:a==="restart"||a==="shutdown",onClose:()=>o(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{r(a),o(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),n&&t(sr,{kind:n,check:Im(n),onBack:()=>{r(null),ge("The server is back.")}}),t(Ue,{isOpen:a==="success",onClose:()=>o(null),type:"success",title:"Done",message:"The file was deleted."}))},zm=()=>t("div",{className:"space-y-6"},t(ct,{icon:"layers",title:"Icons",subtitle:`${Object.keys(je).length} line icons, by name: <Icon icon="refresh" />`}),t(de,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(je).map(e=>t("div",{key:e,className:`${Ke} flex flex-col items-center gap-1.5 py-3 px-1`},t(O,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),Bm=()=>t("div",{className:"space-y-6"},t(ct,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(de,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(de,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(Bt,null))),jm={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(Ht,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},uc=()=>{},Um=()=>t(de,null,t(jo,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(H,{icon:"maximize",onClick:()=>uc()},"Open the page builder"))),Za={overview:wm,components:Mm,forms:$m,tables:Lm,menus:Dm,dialogs:Fm,icons:zm,builder:Um,about:Bm},Hm=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),Wm=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),qm=e=>{let a=Za[e];return a?t(a,null):null},Gm=()=>{let e=xr({menuKey:"menuStyle"}),a=vr(),o=yr(),n=U(null);B(()=>{let d=(ce.get("windows")||"").split(",").filter(m=>Za[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>n.current?.(m))},50);return()=>clearTimeout(u)},[]),nr();let[r,s]=w(ce.get("page")==="builder");uc=()=>s(!0);let[i,l]=w(Za[ce.get("page")]&&ce.get("page")!=="builder"?ce.get("page"):"overview"),c=Za[i];return B(()=>{let d=ce.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),r?t(dc,{theme:e,onExit:()=>s(!1)}):t(rr,{logo:Hm,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${Nr}`,theme:e,wallpaper:a,layout:o,renderPage:qm,desktop:{logo:Wm,openRef:n,initialApp:ce.has("windows")?null:i},account:ce.get("account")==="0"?void 0:jm,nav:xm,active:i,onSelect:d=>{d==="builder"&&o.current!=="desktop"?s(!0):Za[d]&&l(d)}},t(c,{initial:ce.get("modal")}),ce.get("widget")!=="0"&&t(Rm,null))};Pt(t(Gm,null),document.getElementById("app"));})();
