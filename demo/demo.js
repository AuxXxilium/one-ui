(()=>{var Ea,se,Qs,md,At,Js,ei,ti,Ln,xo,Aa,ai,Rn,On,Dn,oi,vo={},wo=[],gd=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,La=Array.isArray;function mt(e,a){for(var o in a)e[o]=a[o];return e}function In(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,o){var n,r,s,i={};for(s in a)s=="key"?n=a[s]:s=="ref"?r=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?Ea.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return Ta(e,i,n,r,null)}function Ta(e,a,o,n,r){var s={type:e,props:a,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Qs,__i:-1,__u:0};return r==null&&se.vnode!=null&&se.vnode(s),s}function w(e){return e.children}function st(e,a){this.props=e,this.context=a}function zt(e,a){if(a==null)return e.__?zt(e.__,e.__i+1):null;for(var o;a<e.__k.length;a++)if((o=e.__k[a])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?zt(e):null}function fd(e){if(e.__P&&e.__d){var a=e.__v,o=a.__e,n=[],r=[],s=mt({},a);s.__v=a.__v+1,se.vnode&&se.vnode(s),Fn(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[o]:null,n,o??zt(a),!!(32&a.__u),r),s.__v=a.__v,s.__.__k[s.__i]=s,li(n,s,r),a.__e=a.__=null,s.__e!=o&&ni(s)}}function ni(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),ni(e)}function Pn(e){(!e.__d&&(e.__d=!0)&&At.push(e)&&!yo.__r++||Js!=se.debounceRendering)&&((Js=se.debounceRendering)||ei)(yo)}function yo(){try{for(var e,a=1;At.length;)At.length>a&&At.sort(ti),e=At.shift(),a=At.length,fd(e)}finally{At.length=yo.__r=0}}function ri(e,a,o,n,r,s,i,l,c,d,p){var m,u,f,x,v,g,S=n&&n.__k||wo,y=a.length;for(c=bd(o,a,S,c,y),m=0;m<y;m++)(f=o.__k[m])!=null&&(u=f.__i!=-1&&S[f.__i]||vo,f.__i=m,g=Fn(e,f,u,r,s,i,l,c,d,p),x=f.__e,f.ref&&u.ref!=f.ref&&(u.ref&&Bn(u.ref,null,f),p.push(f.ref,f.__c||x,f)),v==null&&x!=null&&(v=x),4&f.__u?(c=si(f,c,e),u.__e&&(u.__e=null)):typeof f.type=="function"&&g!==void 0?c=g:x&&(c=x.nextSibling),f.__u&=-7);return o.__e=v,c}function bd(e,a,o,n,r){var s,i,l,c,d,p=o.length,m=p,u=0;for(e.__k=new Array(r),s=0;s<r;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=Ta(null,i,null,null,null):La(i)?i=e.__k[s]=Ta(w,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=Ta(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+u,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=hd(i,o,c,m))!=-1&&(m--,(l=o[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(r>p?u--:r<p&&u++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?u--:d==c+1?u++:(d>c?u--:u++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<p;s++)(l=o[s])!=null&&!(2&l.__u)&&(l.__e==n&&(n=zt(l)),di(l,l));return n}function si(e,a,o){var n,r;if(typeof e.type=="function"){for(n=e.__k,r=0;n&&r<n.length;r++)n[r]&&(n[r].__=e,a=si(n[r],a,o));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=zt(e)),a=o.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function Tt(e,a){return a=a||[],e==null||typeof e=="boolean"||(La(e)?e.some(function(o){Tt(o,a)}):a.push(e)),a}function hd(e,a,o,n){var r,s,i,l=e.key,c=e.type,d=a[o],p=d!=null&&(2&d.__u)==0;if(d===null&&l==null||p&&l==d.key&&c==d.type)return o;if(n>(p?1:0)){for(r=o-1,s=o+1;r>=0||s<a.length;)if((d=a[i=r>=0?r--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function Xs(e,a,o){a[0]=="-"?e.setProperty(a,o??""):e[a]=o==null?"":typeof o!="number"||gd.test(a)?o:o+"px"}function ho(e,a,o,n,r){var s,i;e:if(a=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(a in n)o&&a in o||Xs(e.style,a,"");if(o)for(a in o)n&&o[a]==n[a]||Xs(e.style,a,o[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(ai,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=o,o?n?o[Aa]=n[Aa]:(o[Aa]=Rn,e.addEventListener(a,s?Dn:On,s)):e.removeEventListener(a,s?Dn:On,s);else{if(r=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&o==1?"":o))}}function Zs(e){return function(a){if(this.l){var o=this.l[a.type+e];if(a[xo]==null)a[xo]=Rn++;else if(a[xo]<o[Aa])return;return o(se.event?se.event(a):a)}}}function Fn(e,a,o,n,r,s,i,l,c,d){var p,m,u,f,x,v,g,S,y,$,N,E,W,V,ae,M,G=a.type;if(a.constructor!==void 0)return null;128&o.__u&&(c=!!(32&o.__u),s=[l=a.__e=o.__e]),(p=se.__b)&&p(a);e:if(typeof G=="function"){m=i.length;try{if(y=a.props,$=G.prototype&&G.prototype.render,N=(p=G.contextType)&&n[p.__c],E=p?N?N.props.value:p.__:n,o.__c?S=(u=a.__c=o.__c).__=u.__E:($?a.__c=u=new G(y,E):(a.__c=u=new st(y,E),u.constructor=G,u.render=vd),N&&N.sub(u),u.state||(u.state={}),u.__n=n,f=u.__d=!0,u.__h=[],u._sb=[]),$&&u.__s==null&&(u.__s=u.state),$&&G.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=mt({},u.__s)),mt(u.__s,G.getDerivedStateFromProps(y,u.__s))),x=u.props,v=u.state,u.__v=a,f)$&&G.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),$&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if($&&G.getDerivedStateFromProps==null&&y!==x&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(y,E),a.__v==o.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(y,u.__s,E)===!1){a.__v!=o.__v&&(u.props=y,u.state=u.__s,u.__d=!1),a.__e=o.__e,a.__k=o.__k,a.__k.some(function(T){T&&(T.__=a)}),wo.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),l=zt(o);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(y,u.__s,E),$&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(x,v,g)})}if(u.context=E,u.props=y,u.__P=e,u.__e=!1,W=se.__r,V=0,$)u.state=u.__s,u.__d=!1,W&&W(a),p=u.render(u.props,u.state,u.context),wo.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,W&&W(a),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++V<25);u.state=u.__s,u.getChildContext!=null&&(n=mt(mt({},n),u.getChildContext())),$&&!f&&u.getSnapshotBeforeUpdate!=null&&(g=u.getSnapshotBeforeUpdate(x,v)),ae=p!=null&&p.type===w&&p.key==null?ci(p.props.children):p,l=ri(e,La(ae)?ae:[ae],a,o,n,r,s,i,l,c,d),u.base=a.__e,a.__u&=-161,u.__h.length&&i.push(u),S&&(u.__E=u.__=null)}catch(T){if(i.length=m,a.__v=null,c||s!=null){if(T.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for(M=s.length;M--;)In(s[M])}else a.__e=o.__e;a.__k==null&&(a.__k=o.__k||[]),T.then||ii(a),se.__e(T,a,o)}}else s==null&&a.__v==o.__v?(a.__k=o.__k,a.__e=o.__e):l=a.__e=xd(o.__e,a,o,n,r,s,i,c,d);return(p=se.diffed)&&p(a),128&a.__u?void 0:l}function ii(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ii))}function li(e,a,o){for(var n=0;n<o.length;n++)Bn(o[n],o[++n],o[++n]);se.__c&&se.__c(a,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){se.__e(s,r.__v)}})}function ci(e){return typeof e!="object"||e==null||e.__b>0?e:La(e)?e.map(ci):e.constructor!==void 0?null:mt({},e)}function xd(e,a,o,n,r,s,i,l,c){var d,p,m,u,f,x,v,g=o.props||vo,S=a.props,y=a.type;if(y=="svg"?r="http://www.w3.org/2000/svg":y=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((f=s[d])&&"setAttribute"in f==!!y&&(y?f.localName==y:f.nodeType==3)){e=f,s[d]=null;break}}if(e==null){if(y==null)return document.createTextNode(S);e=document.createElementNS(r,y,S.is&&S),l&&(se.__m&&se.__m(a,s),l=!1),s=null}if(y==null)g===S||l&&e.data==S||(e.data=S);else{if(s=y=="textarea"&&S.defaultValue!=null?null:s&&Ea.call(e.childNodes),!l&&s!=null)for(g={},d=0;d<e.attributes.length;d++)g[(f=e.attributes[d]).name]=f.value;for(d in g)f=g[d],d=="dangerouslySetInnerHTML"?m=f:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||ho(e,d,null,f,r);for(d in S)f=S[d],d=="children"?u=f:d=="dangerouslySetInnerHTML"?p=f:d=="value"?x=f:d=="checked"?v=f:l&&typeof f!="function"||g[d]===f||ho(e,d,f,g[d],r);if(p)l||m&&(p.__html==m.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),a.__k=[];else if(m&&(e.innerHTML=""),ri(a.type=="template"?e.content:e,La(u)?u:[u],a,o,n,y=="foreignObject"?"http://www.w3.org/1999/xhtml":r,s,i,s?s[0]:o.__k&&zt(o,0),l,c),s!=null)for(d=s.length;d--;)In(s[d]);l&&y!="textarea"||(d="value",y=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[d]||y=="progress"&&!x||y=="option"&&x!=g[d])&&ho(e,d,x,g[d],r),d="checked",v!=null&&v!=e[d]&&ho(e,d,v,g[d],r))}return e}function Bn(e,a,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&a==null||(e.__u=e(a))}else e.current=a}catch(r){se.__e(r,o)}}function di(e,a,o){var n,r;if(se.unmount&&se.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||Bn(n,null,a)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){se.__e(s,a)}n.base=n.__P=n.__n=null}if(n=e.__k)for(r=0;r<n.length;r++)n[r]&&di(n[r],a,o||typeof e.type!="function");o||In(e.__e),e.__c=e.__=e.__e=void 0}function vd(e,a,o){return this.constructor(e,o)}function jt(e,a,o){var n,r,s,i;a==document&&(a=document.documentElement),se.__&&se.__(e,a),r=(n=typeof o=="function")?null:o&&o.__k||a.__k,s=[],i=[],Fn(a,e=(!n&&o||a).__k=t(w,null,[e]),r||vo,vo,a.namespaceURI,!n&&o?[o]:r?null:a.firstChild?Ea.call(a.childNodes):null,s,!n&&o?o:r?r.__e:a.firstChild,n,i),li(s,e,i),e.props.children=null}function zn(e,a,o){var n,r,s,i,l=mt({},e.props);for(s in e.type&&e.type.defaultProps&&(i=e.type.defaultProps),a)s=="key"?n=a[s]:s=="ref"?r=a[s]:l[s]=a[s]===void 0&&i!=null?i[s]:a[s];return arguments.length>2&&(l.children=arguments.length>3?Ea.call(arguments,2):o),Ta(e.type,l,n||e.key,r||e.ref,null)}function it(e){function a(o){var n,r;return this.getChildContext||(n=new Set,(r={})[a.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&n.forEach(function(i){i.__e=!0,Pn(i)})},this.sub=function(s){n.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){n&&n.delete(s),i&&i.call(s)}}),o.children}return a.__c="__cC"+oi++,a.__=e,a.Provider=a.__l=(a.Consumer=function(o,n){return o.children(n)}).contextType=a,a}Ea=wo.slice,se={__e:function(e,a,o,n){for(var r,s,i;a=a.__;)if((r=a.__c)&&!r.__)try{if((s=r.constructor)&&s.getDerivedStateFromError!=null&&(r.setState(s.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,n||{}),i=r.__d),i)return r.__E=r}catch(l){e=l}throw e}},Qs=0,md=function(e){return e!=null&&e.constructor===void 0},st.prototype.setState=function(e,a){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=mt({},this.state),typeof e=="function"&&(e=e(mt({},o),this.props)),e&&mt(o,e),e!=null&&this.__v&&(a&&this._sb.push(a),Pn(this))},st.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Pn(this))},st.prototype.render=w,At=[],ei=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ti=function(e,a){return e.__v.__b-a.__v.__b},yo.__r=0,Ln=Math.random().toString(8),xo="__d"+Ln,Aa="__a"+Ln,ai=/(PointerCapture)$|Capture$/i,Rn=0,On=Zs(!1),Dn=Zs(!0),oi=0;var Ut,xe,jn,ui,Oa=0,vi=[],Ne=se,pi=Ne.__b,mi=Ne.__r,gi=Ne.diffed,fi=Ne.__c,bi=Ne.unmount,hi=Ne.__;function Da(e,a){Ne.__h&&Ne.__h(xe,e,Oa||a),Oa=0;var o=xe.__H||(xe.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function k(e){return Oa=1,wi(yi,e)}function wi(e,a,o){var n=Da(Ut++,2);if(n.t=e,!n.__c&&(n.__=[o?o(a):yi(void 0,a),function(l){var c=n.__N?n.__N[0]:n.__[0],d=n.t(c,l);c!==d&&(n.__N=[d,n.__[1]],n.__c.setState({}))}],n.__c=xe,!xe.__f)){var r=function(l,c,d){if(!n.__c.__H)return!0;var p=!1,m=n.__c.props!==l;if(n.__c.__H.__.some(function(f){if(f.__N){p=!0;var x=f.__[0];f.__=f.__N,f.__N=void 0,x!==f.__[0]&&(m=!0)}}),s){var u=s.call(this,l,c,d);return p?u||m:u}return!p||m};xe.__f=!0;var s=xe.shouldComponentUpdate,i=xe.componentWillUpdate;xe.componentWillUpdate=function(l,c,d){if(this.__e){var p=s;s=void 0,r(l,c,d),s=p}i&&i.call(this,l,c,d)},xe.shouldComponentUpdate=r}return n.__N||n.__}function j(e,a){var o=Da(Ut++,3);!Ne.__s&&Hn(o.__H,a)&&(o.__=e,o.u=a,xe.__H.__h.push(o))}function Oe(e,a){var o=Da(Ut++,4);!Ne.__s&&Hn(o.__H,a)&&(o.__=e,o.u=a,xe.__h.push(o))}function U(e){return Oa=5,Pa(function(){return{current:e}},[])}function Pa(e,a){var o=Da(Ut++,7);return Hn(o.__H,a)&&(o.__=e(),o.__H=a,o.__h=e),o.__}function Nt(e,a){return Oa=8,Pa(function(){return e},a)}function Et(e){var a=xe.context[e.__c],o=Da(Ut++,9);return o.c=e,a?(o.__==null&&(o.__=!0,a.sub(xe)),a.props.value):e.__}function wd(){for(var e;e=vi.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(ko),a.__h.some(Un),a.__h=[]}catch(o){a.__h=[],Ne.__e(o,e.__v)}}}Ne.__b=function(e){xe=null,pi&&pi(e)},Ne.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),hi&&hi(e,a)},Ne.__r=function(e){mi&&mi(e),Ut=0;var a=(xe=e.__c).__H;a&&(jn===xe?(a.__h=[],xe.__h=[],a.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(a.__h.some(ko),a.__h.some(Un),a.__h=[],Ut=0)),jn=xe},Ne.diffed=function(e){gi&&gi(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(vi.push(a)!==1&&ui===Ne.requestAnimationFrame||((ui=Ne.requestAnimationFrame)||yd)(wd)),a.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),jn=xe=null},Ne.__c=function(e,a){a.some(function(o){try{o.__h.some(ko),o.__h=o.__h.filter(function(n){return!n.__||Un(n)})}catch(n){a.some(function(r){r.__h&&(r.__h=[])}),a=[],Ne.__e(n,o.__v)}}),fi&&fi(e,a)},Ne.unmount=function(e){bi&&bi(e);var a,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{ko(n)}catch(r){a=r}}),o.__H=void 0,a&&Ne.__e(a,o.__v))};var xi=typeof requestAnimationFrame=="function";function yd(e){var a,o=function(){clearTimeout(n),xi&&cancelAnimationFrame(a),setTimeout(e)},n=setTimeout(o,35);xi&&(a=requestAnimationFrame(o))}function ko(e){var a=xe,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),xe=a}function Un(e){var a=xe;e.__c=e.__(),xe=a}function Hn(e,a){return!e||e.length!==a.length||a.some(function(o,n){return o!==e[n]})}function yi(e,a){return typeof a=="function"?a(e):a}var qe={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(w,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(w,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(w,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(w,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),rename:t(w,null,t("path",{d:"M4 20h16"}),t("path",{d:"M14.5 4.5a1.6 1.6 0 0 1 2.3 2.3L8.6 15H6.3v-2.3l8.2-8.2z"})),refresh:t(w,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(w,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(w,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(w,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(w,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(w,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(w,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(w,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(w,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(w,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(w,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(w,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(w,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(w,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(w,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(w,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(w,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(w,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(w,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(w,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(w,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(w,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(w,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(w,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(w,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(w,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(w,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(w,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(w,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(w,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(w,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(w,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(w,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(w,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(w,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(w,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(w,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(w,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(w,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(w,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(w,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(w,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(w,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(w,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(w,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(w,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(w,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(w,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(w,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(w,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(w,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(w,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(w,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})),shield:t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),shieldCheck:t(w,null,t("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),t("path",{d:"M9 12l2 2 4-4"})),sparkles:t(w,null,t("path",{d:"M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"}),t("path",{d:"M19 3v4M17 5h4"}),t("path",{d:"M19 17v4M17 19h4"})),smartphone:t(w,null,t("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),t("path",{d:"M11 18h2"})),chat:t(w,null,t("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"}),t("path",{d:"M8.5 12h.01M12 12h.01M15.5 12h.01"})),fileText:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),filePen:t(w,null,t("path",{d:"M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M18.4 13.6a1.9 1.9 0 0 1 2.7 2.7L16 21.4l-3.5.9.9-3.5z"})),gamepad:t(w,null,t("path",{d:"M6 11h4"}),t("path",{d:"M8 9v4"}),t("path",{d:"M15 12h.01"}),t("path",{d:"M18 10h.01"}),t("path",{d:"M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.27A2.5 2.5 0 0 0 4.28 18.7c.9.1 1.75-.36 2.2-1.13L8 15h8l1.52 2.57c.45.77 1.3 1.23 2.2 1.13a2.5 2.5 0 0 0 2.48-2.84l-.9-7.27A4 4 0 0 0 17.32 5z"})),git:t(w,null,t("circle",{cx:"6",cy:"6",r:"2.5"}),t("circle",{cx:"6",cy:"18",r:"2.5"}),t("circle",{cx:"18",cy:"8",r:"2.5"}),t("path",{d:"M6 8.5v7"}),t("path",{d:"M18 10.5c0 4-4 4-9.6 6.3"})),radio:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"}),t("path",{d:"M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"})),remoteDesktop:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"}),t("path",{d:"M8 10.5h7M12.5 8l2.5 2.5-2.5 2.5"})),folderShare:t(w,null,t("path",{d:"M3 5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"}),t("path",{d:"M12 15v3"}),t("circle",{cx:"12",cy:"20",r:"2"}),t("path",{d:"M3 20h7M14 20h7"})),sync:t(w,null,t("path",{d:"M20 12a8 8 0 0 0-14.3-4.9L4 9"}),t("path",{d:"M4 4v5h5"}),t("path",{d:"M4 12a8 8 0 0 0 14.3 4.9L20 15"}),t("path",{d:"M20 20v-5h-5"})),tv:t(w,null,t("rect",{x:"2",y:"7",width:"20",height:"13",rx:"2"}),t("path",{d:"M17 2l-5 5-5-5"})),battery:t(w,null,t("rect",{x:"2",y:"7",width:"17",height:"10",rx:"2"}),t("path",{d:"M22 11v2"}),t("path",{d:"M6 11v2M10 11v2"})),eye:t(w,null,t("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}),t("circle",{cx:"12",cy:"12",r:"3"})),mail:t(w,null,t("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),t("path",{d:"M3 7l9 6 9-6"})),router:t(w,null,t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"2"}),t("path",{d:"M7 16.5h.01M11 16.5h.01M16 13V9"}),t("path",{d:"M13.5 6.8a3.5 3.5 0 0 1 5 0"}),t("path",{d:"M11.4 4.4a6.6 6.6 0 0 1 9.2 0"})),wifi:t(w,null,t("path",{d:"M2 8.8a15 15 0 0 1 20 0"}),t("path",{d:"M5 12.3a10 10 0 0 1 14 0"}),t("path",{d:"M8.5 15.8a5 5 0 0 1 7 0"}),t("circle",{cx:"12",cy:"19",r:"1"}))},L=({icon:e,size:a=16,className:o})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:o},typeof e=="string"?qe[e]:e),Je=({icon:e,tone:a,spin:o=!1,className:n=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${a?`bg-white dark:bg-gray-700/70 shadow-xs ${a}`:"oui-icon-tile"} ${n}`},t(L,{icon:e,size:18,className:o?"animate-spin":void 0}));var ca="blue",ki="26 26 26",Lt=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:ki,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:ki,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Ni={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},No=e=>Lt.find(a=>a.id===e),Ht=e=>`rgb(${e.shades[e.swatch||600]})`;function Ra(e,a=ca,o=typeof document>"u"?null:document.documentElement){if(!o)return;let n=No(e)||No(a)||No(ca);Object.keys(n.shades).forEach(i=>{o.style.setProperty(`--accent-${i}`,n.shades[i])}),o.style.setProperty("--accent-on",n.on||"255 255 255"),o.style.setProperty("--accent-safe",n.safe||"22 163 74");let r=`rgb(${(n.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;o.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${r}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),o.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${r}'/>`))}function Wn(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function qn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}var _o=[{id:"one",label:"One UI"},{id:"corner",label:"Corner"},{id:"simple",label:"Simple"}],Ia="one",_i=(e,a=Ia)=>_o.some(o=>o.id===e)?e:a;function Gn(e){typeof document>"u"||document.documentElement.setAttribute("data-menu",_i(e))}function Vn(e="menuStyle",a=Ia){try{return _i(localStorage.getItem(e),a)}catch{return a}}var Fa=["red","blue","violet","green","pink","cyan","orange","yellow","indigo","lime"],lt=e=>Fa.indexOf(e)!==-1?`oui-tone-${e}`:"";function Kn(e="accentColor",a=ca){try{let o=localStorage.getItem(e);if(o&&Ni[o]&&(o=Ni[o]),o&&No(o))return o}catch{}return a}function Yn(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function Jn(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function ze(e,a){try{localStorage.setItem(e,String(a))}catch{}}var kd=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},da=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Ba=(e,a,o)=>e&&e[o]||Fa[(o?a.indexOf(o)+1:0)%Fa.length],Nd={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},Xn=({item:e})=>{let a=da(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((o,n)=>t("span",{key:n,title:o.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Nd[o.tone]||"bg-blue-600 text-on-accent"}`},o.n>99?"99+":o.n))):null},_d="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",Sd=({items:e,active:a,onSelect:o,open:n=!0,storageKey:r="sidebarCollapsedSections",footer:s,mark:i="tile",tones:l})=>{let[c,d]=k(()=>kd(r)),p=Nt(g=>{d(S=>{let y=new Set(S);y.has(g)?y.delete(g):y.add(g);try{localStorage.setItem(r,JSON.stringify([...y]))}catch{}return y})},[r]),m=e.filter(g=>!g.section),u=[...new Set(e.filter(g=>g.section).map(g=>g.section))],f=g=>`oui-side-row ${g?"is-selected ":""}group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${g?i==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${i==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${n?"":"justify-center"}`,x=g=>t("span",{className:`w-2.5 h-2.5 rounded-full ${g.some(S=>S.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),v=g=>{let S=!g.href&&g.id===a,y=da(g),$=t(w,null,t("span",{className:`oui-side-glyph relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${S?i==="corner"?"text-blue-600 dark:text-blue-400":_d:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(L,{icon:g.icon,size:20}),!n&&y.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},x(y))),n&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`oui-side-label text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${S?"font-semibold":"font-medium"}`},g.label),t(Xn,{item:g}),g.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return g.href?t("a",{key:g.id,href:g.href,target:"_blank",rel:"noopener noreferrer",title:n?void 0:g.label,className:f(!1)},$):t("button",{key:g.id,type:"button",onClick:()=>o(g.id),title:n?void 0:g.label,"aria-current":S?"page":void 0,className:f(S)},$)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${n?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},m.length>0&&t("div",{className:`oui-side-group space-y-0.5 pb-2 ${lt(Ba(l,u,""))}`},m.map(v)),u.map(g=>{let S=e.filter(E=>E.section===g),y=S.some(E=>E.id===a),$=n&&c.has(g)&&!y,N=`sidebar-section-${g.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:g,className:"pt-2"},n?t("button",{type:"button",onClick:()=>p(g),"aria-expanded":!$,"aria-controls":N,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(L,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${$?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},g),$&&S.some(E=>da(E).length)&&x(S.flatMap(da)),$&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},S.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!$&&t("div",{id:N,className:`oui-side-group space-y-0.5 ${lt(Ba(l,u,g))}`},S.map(v)))})),n&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Si=Sd;var Co=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}},ve=e=>Math.round(e*10)/10,Md=e=>{let a=`M${ve(e[0][0])} ${ve(e[0][1])}`;for(let n=1;n<e.length-1;n+=1){let r=(e[n][0]+e[n+1][0])/2,s=(e[n][1]+e[n+1][1])/2;a+=` Q${ve(e[n][0])} ${ve(e[n][1])} ${ve(r)} ${ve(s)}`}let o=e[e.length-1];return`${a} L${ve(o[0])} ${ve(o[1])}`},Qn=e=>`${e} L1620 1020 L-20 1020 Z`,Wt=(e,a,o,n=.55,r=7)=>{let s=Co(e),i=1<<r,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let f=c/2;for(let x=f;x<i;x+=c)l[x]=(l[x-f]+l[x+f])/2+(s()-.5)*d;d*=n,c=f}let p=Math.min(...l),m=Math.max(...l),u=l.map((f,x)=>[x/i*1640-20,a-(f-p)/(m-p||1)*o]);return Qn(`M${u.map(f=>`${ve(f[0])} ${ve(f[1])}`).join(" L")}`)},Mi=(e,a,o,n,r=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/o*Math.PI*2+n)+r*Math.sin(d/s*Math.PI*2+n*1.7)])}return Md(l)},Cd=(e,a,o,n="#fff")=>{let r=Co(e),s="";for(let i=0;i<a;i+=1){let l=r()>.92;s+=`<circle cx="${ve(r()*1600)}" cy="${ve(r()*o)}" r="${l?1.6:ve(.5+r()*.7)}" fill="${n}" opacity="${ve(.3+r()*.6)}"/>`}return s},Ha=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,qt=(e,a,o=0,n=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${o}" y2="${n}">${a.map(([r,s,i=1])=>`<stop offset="${r}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,ja=(e,a,o=.5,n=.5,r=.5)=>`<radialGradient id="${e}" cx="${o}" cy="${n}" r="${r}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,So=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,$d=()=>{let e=Co(5),a=(n,r,s,i,l)=>r+s*Math.sin(n/i*Math.PI*2+l)+s*.4*Math.sin(n/(i*.43)*Math.PI*2+l*1.7),o=(n,r,s,i,l,c,d)=>{let p="";for(let m=-20;m<1620;m+=d){let u=a(m,n,r,s,i),f=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);p+=`<rect x="${ve(m)}" y="${ve(u-f)}" width="${ve(d*.9)}" height="${ve(f)}" fill="url(#${l})" opacity="${ve(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${p}</g><g filter="url(#fine)">${p}</g>`};return Ha(`<rect width="1600" height="1000" fill="url(#sky)"/>${Cd(7,190,700)}<g opacity="0.45">${o(300,50,1300,2.4,"gv",220,9)}</g>`+o(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${Wt(11,860,150,.5)}" fill="#060c18"/><path d="${Wt(12,940,90,.6)}" fill="#010308"/>`,qt("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+qt("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+qt("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+ja("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+So("wide",14)+So("fine",2))},Ad=()=>Ha(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${Wt(21,640,230,.52)}" fill="#a05a8c"/><path d="${Wt(22,720,210,.55)}" fill="#76406f"/><path d="${Wt(23,810,190,.55)}" fill="#4d2a5a"/><path d="${Wt(24,900,160,.6)}" fill="#2a1838"/><path d="${Wt(25,980,110,.6)}" fill="#160c20"/>`,qt("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+ja("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Td=()=>{let e=(a,o,n,r,s,i=1)=>`<path d="${Qn(Mi(a,o,n,r,o*.35,n*.37))}" fill="${s}" opacity="${i}"/>`;return Ha('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),qt("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Ed=()=>{let e=(a,o,n,r,s)=>`<path d="${Qn(Mi(a,o,n,r,o*.25,n*.5,30))}" fill="${s}"/>`;return Ha('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),qt("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+ja("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Ld=()=>{let e=Co(31),a=r=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=r?8+e()*16:1+e()*2.6;return`<circle cx="${ve(e()*1600)}" cy="${ve(i)}" r="${ve(d)}" fill="${c}" opacity="${ve((r?.18:.35)+(1-s)*.55)}"/>`},o="",n="";for(let r=0;r<26;r+=1)o+=a(!0);for(let r=0;r<260;r+=1)n+=a(!1);return Ha(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${o}</g><g filter="url(#halo)">${n}</g>${n}`,qt("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+ja("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+ja("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+So("bokeh",9)+So("halo",4))},Od=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,za=e=>({backgroundImage:Od(e()),backgroundSize:"cover",backgroundPosition:"center"}),Zn=null,Dd=()=>(Zn||(Zn={aurora:za($d),mountains:za(Ad),waves:za(Td),dunes:za(Ed),embers:za(Ld)}),Zn),Mo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Ci=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Dd()[e.drawn]}:e,$o=()=>Mo.map(Ci),Pd=Mo.map(e=>e.id),Ua="wash",Ao=(e,a,o="Your picture")=>e==="custom"&&a?{id:"custom",label:o,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Ci(Mo.find(n=>n.id===e)||Mo[0]),$i=e=>new Promise((a,o)=>{if(!e||!/^image\//.test(e.type)){o(new Error("That is not a picture."));return}let n=URL.createObjectURL(e),r=new Image;r.onload=()=>{try{let s=Math.min(1,2560/r.naturalWidth,1600/r.naturalHeight),i=Math.max(1,Math.round(r.naturalWidth*s)),l=Math.max(1,Math.round(r.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(r,0,0,i,l);let p=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,u=0;for(let f=0;f<p.length;f+=4*16)m+=.2126*p[f]+.7152*p[f+1]+.0722*p[f+2],u+=1;a({url:c.toDataURL("image/jpeg",.85),dark:u>0&&m/u<140})}catch(s){o(s)}finally{URL.revokeObjectURL(n)}},r.onerror=()=>{URL.revokeObjectURL(n),o(new Error("The picture could not be read."))},r.src=n}),Ai=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||Pd.indexOf(a)!==-1?a:Ua}catch{return Ua}},Ti=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let o=JSON.parse(a);return o&&typeof o.url=="string"&&o.url.startsWith("data:image/")?{url:o.url,dark:!!o.dark}:null}catch{return null}},er=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var ua=({active:e,onClick:a,icon:o,label:n,disabled:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:r,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(L,{icon:o,size:16}),n),tr=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),Ei=({label:e,active:a,onClick:o,className:n="",style:r,t:s=i=>i})=>t("button",{type:"button",onClick:o,title:e,"aria-label":`${s("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${n} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:r}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),Rd=({active:e,onClick:a,label:o})=>t("button",{type:"button",onClick:a,"aria-pressed":e,className:`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},o),To=({dark:e,setDark:a,accent:o,setAccent:n,glass:r,setGlass:s,menu:i,setMenu:l,presets:c=Lt,layout:d,wallpaper:p,onDone:m,t:u=f=>f})=>t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(ua,{active:!e,onClick:()=>a(!1),icon:"sun",label:u("Light")}),t(ua,{active:e,onClick:()=>a(!0),icon:"moon",label:u("Dark")})),s&&t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(ua,{active:!r,onClick:()=>s(!1),icon:"stop",label:u("Solid")}),t(ua,{active:r,onClick:()=>s(!0),icon:"layers",label:u("Glass")}))),l&&t(w,null,t(tr,null,u("Menu")),t("div",{className:"grid grid-cols-3 gap-1"},_o.map(f=>t(Rd,{key:f.id,active:i===f.id,onClick:()=>l(f.id),label:u(f.label)})))),d&&t(w,null,t(tr,null,u("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(ua,{active:d.current!=="desktop",onClick:()=>d.set("classic"),icon:"layoutSidebar",label:u("Classic")}),t(ua,{active:d.current==="desktop",disabled:!d.available,onClick:()=>d.set("desktop"),icon:"layoutDesktop",label:u("Desktop")})),!d.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},u("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},c.map(f=>{let x=f.id===o;return t("button",{key:f.id,type:"button",onClick:()=>n(f.id),title:u(f.label),"aria-label":u(f.label),"aria-pressed":x,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${x?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Ht(f)}})})),p&&t(w,null,t(tr,null,u("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},$o().map(f=>t(Ei,{key:f.id,label:u(f.label),t:u,active:p.id===f.id,onClick:()=>p.set(f.id),className:f.className,style:f.style})),p.custom&&t(Ei,{label:p.customLabel||u("Your picture"),t:u,active:p.id==="custom",onClick:()=>p.set("custom"),style:{backgroundImage:`url("${p.custom.url}")`}}),t("button",{type:"button",onClick:()=>{m&&m(),p.choose()},title:u("Choose a picture from this computer"),"aria-label":u("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(L,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},u("Your own\u2026")))),p.custom&&t("button",{type:"button",onClick:p.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(L,{icon:"trash",size:14}),u("Remove your picture")))),Id=e=>{let{dark:a}=e,o=e.t||(i=>i),[n,r]=k(!1),s=U(null);return j(()=>{if(!n)return;let i=c=>{s.current&&!s.current.contains(c.target)&&r(!1)},l=c=>{c.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",i),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",l)}},[n]),t("div",{className:"relative",ref:s},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":o("Appearance"),"aria-haspopup":"true","aria-expanded":n,title:o("Appearance")},t(L,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":o("Appearance")},t(To,{...e,onDone:()=>r(!1)})))},pa=Id;var Gt=(e,a,o)=>{j(()=>{if(!e)return;let n=s=>{o.some(i=>i.current&&i.current.contains(s.target))||a(!1)},r=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",n),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",n),document.removeEventListener("keydown",r)}},[e])},Fd=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Li="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Bd=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,ar=({icon:e,tone:a,onClick:o,children:n})=>t("button",{type:"button",role:"menuitem",onClick:o,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(L,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),n),zd=({account:e,theme:a,t:o=n=>n})=>{let[n,r]=k(!1),[s,i]=k("main"),l=U(null);Gt(n,r,[l]);let c=e.items||[],d=c.filter(v=>v.tone!=="danger"),p=c.filter(v=>v.tone==="danger"),m=e.initials||Fd(e.name),u=a&&(a.presets||Lt).find(v=>v.id===a.accent),f=v=>()=>{r(!1),v.onClick&&v.onClick()},x=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:l},t("button",{type:"button",onClick:()=>{i("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":(e.label||"Account")+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${Li} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(L,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${Li} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),s==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":o("Appearance")},t("button",{type:"button",onClick:()=>i("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(L,{icon:"chevronLeft",size:16,className:"text-gray-400"}),o("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(To,{...a,t:o,onDone:()=>r(!1)}))):t(w,null,a&&t(ar,{icon:a.dark?"moon":"sun",onClick:()=>i("look")},t("span",{className:"flex-1"},o("Appearance")),u&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:Ht(u)}}),t(L,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&x,d.map(v=>t(ar,{key:v.label,icon:v.icon,onClick:f(v)},t("span",{className:"flex-1"},v.label),t(Bd,{n:v.count}))),p.length>0&&(a||d.length>0)&&x,p.map(v=>t(ar,{key:v.label,icon:v.icon,tone:"danger",onClick:f(v)},v.label)))))},or=zd;var Eo=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],nr=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),jd=({compact:e=!1,extra:a=[],className:o=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${o}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(nr,{...Eo[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(nr,{...Eo[1]}))):t("div",{className:`space-y-3 text-sm ${o}`},[...a,...Eo].map(n=>t("div",{key:n.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},n.label),n.href?t(nr,{...n}):t("span",{className:"text-gray-900 dark:text-white text-right"},n.name)))),Vt=jd;var Ud=3e3,Hd=3;var Oi=0,gt=[],rr=new Set,Di=()=>rr.forEach(e=>e(gt)),Lo=e=>{let a=gt.length;gt=gt.filter(o=>o.id!==e),gt.length!==a&&Di()},he=(e,a="success")=>{if(e==null||e===""||e===!1)return;Oi+=1;let o=Oi;gt=gt.filter(n=>n.message!==e),gt=[...gt,{id:o,message:e,kind:a}].slice(-Hd),Di(),setTimeout(()=>Lo(o),Ud)},sr=e=>(rr.add(e),e(gt),()=>rr.delete(e));var Wd="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100",Pi={info:{icon:"info",tone:"bg-blue-500/15 text-blue-600 dark:text-blue-400"},error:{icon:"warning",tone:"bg-red-500/15 text-red-600 dark:text-red-400"},success:{icon:"check",tone:"bg-green-500/15 text-green-600 dark:text-green-400"}},qd={bottom:"animate-[oui-rise-in_160ms_ease-out]",top:"animate-[oui-drop-in_160ms_ease-out]"};var Gd=e=>({inset:e==="top"?"0.375rem 0 auto 0":"auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0",width:"auto",height:"auto",margin:0,border:0,background:"transparent",overflow:"visible",padding:"0 1rem"}),Vd=({position:e="bottom",top:a=!1,className:o="",children:n})=>{let[r,s]=k([]),i=U(null);j(()=>sr(s),[]);let l=[].concat(n).filter(Boolean).length,c=r.length+l;return j(()=>{let d=i.current;if(!(!a||!d||typeof d.showPopover!="function"))try{let p=d.matches(":popover-open");c&&!p&&d.showPopover(),!c&&p&&d.hidePopover()}catch{}},[c,a]),t("div",{ref:i,popover:a?"manual":void 0,style:a?{...Gd(e),display:c?void 0:"none"}:void 0,className:`fixed inset-x-0 ${e==="top"?"top-1.5":"bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${o}`,role:"status","aria-live":"polite"},n,r.map(d=>{let p=Pi[d.kind]||Pi.success;return t("button",{key:d.id,type:"button",onClick:()=>Lo(d.id),className:`${Wd} max-w-[min(36rem,100%)] ${qd[e]}`},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${p.tone}`},t(L,{icon:p.icon,size:13})),t("span",{className:"min-w-0"},d.message))}))},ir=()=>{let[e,a]=k("");return[e,n=>{if(n&&typeof n=="object"&&!Array.isArray(n)&&"ok"in n){n.ok?(he(n.text),a("")):a(n);return}n&&he(n),a("")}]},Wa=Vd;var ma={viewer:null,player:null},lr=new Set,Kd=()=>lr.forEach(e=>e(ma)),ga=e=>{ma={...ma,...e},Kd()},Yd=new Set(["image","video","audio"]),Oo=(e,a=0)=>{let o=e||[],n=o[Math.min(Math.max(0,a),o.length-1)],r=o.filter(i=>i&&i.url&&Yd.has(i.kind));if(!r.length)return;let s=r.includes(n)?n:r[0];if(s.kind==="audio"){let i=r.filter(l=>l.kind==="audio");ga({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=r.filter(l=>l.kind!=="audio");ga({viewer:{items:i,index:i.indexOf(s)}})}},fa=e=>{let a=ma.viewer;!a||a.items.length<2||ga({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},qa=e=>{let a=ma.player;if(!a)return;let o=a.index+e;o<0||o>=a.queue.length||ga({player:{...a,index:o,started:Date.now()}})},Ga=()=>ga({viewer:null}),cr=()=>ga({player:null}),Va=e=>(lr.add(e),e(ma),()=>lr.delete(e));var Jd={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},Do="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",Xd=({text:e,className:a=""})=>{let o={...Jd,...e},[n,r]=k(null);if(j(()=>Va(c=>r(c.viewer)),[]),j(()=>{if(!n)return;let c=p=>{p.key==="Escape"?(p.stopPropagation(),Ga()):p.key==="ArrowRight"?fa(1):p.key==="ArrowLeft"&&fa(-1)},d=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=d,window.removeEventListener("keydown",c,!0)}},[!!n]),!n)return null;let s=n.items[n.index],i=n.items.length>1,l=c=>{c.target===c.currentTarget&&Ga()};return t("div",{className:`fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none ${a}`,role:"dialog","aria-modal":"true","aria-label":s.name,onClick:l},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},s.name),i&&t("div",{className:"text-xs text-white/60 tabular-nums"},o.of(n.index+1,n.items.length))),t("a",{className:Do,href:s.download||s.url,download:s.name,title:o.download,"aria-label":o.download},t(L,{icon:"download",size:18})),t("button",{type:"button",className:Do,onClick:Ga,title:o.close,"aria-label":o.close},t(L,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:l},s.kind==="video"?t("video",{key:s.url,src:s.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:s.url,src:s.url,alt:s.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),i&&t("button",{type:"button",className:`${Do} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>fa(-1),title:o.previous,"aria-label":o.previous},t(L,{icon:"chevronLeft",size:22})),i&&t("button",{type:"button",className:`${Do} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>fa(1),title:o.next,"aria-label":o.next},t(L,{icon:"chevronRight",size:22}))))},Ri=Xd;var Zd={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Ii=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,dr="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",Qd=({text:e,className:a=""})=>{let o={...Zd,...e},[n,r]=k(null),[s,i]=k(!1),[l,c]=k(0),[d,p]=k(0),m=U(null);j(()=>Va(v=>r(v.player)),[]);let u=n?n.queue[n.index]:null;if(j(()=>{let v=m.current;!v||!u||(c(0),p(0),v.src=u.url,v.play().catch(()=>i(!1)))},[u&&u.url,n&&n.started]),!n||!u)return null;let f=n.queue.length,x=()=>{let v=m.current;v&&(v.paused?v.play().catch(()=>{}):v.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":o.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:v=>c(v.currentTarget.currentTime),onLoadedMetadata:v=>p(v.currentTarget.duration),onDurationChange:v=>p(v.currentTarget.duration),onEnded:()=>{n.index+1<f?qa(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(L,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:u.name},u.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Ii(l)," / ",Ii(d),f>1&&` \xB7 ${o.of(n.index+1,f)}`)),t("button",{type:"button",className:dr,onClick:()=>qa(-1),disabled:n.index===0,title:o.previous,"aria-label":o.previous},t(L,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:x,title:s?o.pause:o.play,"aria-label":s?o.pause:o.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(L,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:dr,onClick:()=>qa(1),disabled:n.index+1>=f,title:o.next,"aria-label":o.next},t(L,{icon:"chevronRight",size:16})),t("button",{type:"button",className:dr,onClick:()=>{m.current&&m.current.pause(),cr()},title:o.close,"aria-label":o.close},t(L,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":o.position,onInput:v=>{let g=Number(v.currentTarget.value);m.current&&(m.current.currentTime=g),c(g)}}))},Fi=Qd;var Qg=it(null);var eu=it(null);var tu=()=>{let e=[],a=new Set,o=()=>a.forEach(n=>n());return{set:(n,r)=>{let s=e.findIndex(i=>i.key===n);if(s===-1)e=[...e,{key:n,node:r}];else{if(e[s].node===r)return;e=e.map(i=>i.key===n?{key:n,node:r}:i)}o()},drop:n=>{e=e.filter(r=>r.key!==n),o()},get:()=>e,subscribe:n=>(a.add(n),()=>a.delete(n))}},Bi=(e,a)=>{let[o,n]=k(()=>a(e));return Oe(()=>{let r=()=>n(()=>a(e));return r(),e.subscribe(r)},[e]),o},au=e=>e.get().length>0,ou=e=>e.get(),nu=e=>Bi(e,au),ru=({slot:e})=>t(w,null,Bi(e,ou).map(a=>t(w,{key:a.key},a.node)));var zi=({width:e,page:a,wideAt:o=860,railAt:n=600,pageRef:r,pageClass:s="",children:i})=>{let[l]=k(tu),c=nu(l),[d,p]=k("list"),m=e>=o?"wide":e>=n?"rail":"drill",u=m==="drill";return t(eu.Provider,{value:{slot:l,page:a,win:!0,drill:u,show:p}},t("div",{className:"oui-wcols","data-size":m,"data-list":c?"1":"0","data-view":u&&c?d:"all"},t("nav",{className:`oui-wcol scrollbar-thin ${lt(a&&a.tone)}`,"aria-label":a&&a.label},t(ru,{slot:l})),t("div",{ref:r,className:`oui-win-page ${s}`},u&&c&&t("div",{className:"oui-wback"},t("button",{type:"button",onClick:()=>p("list"),className:"oui-back-btn"},t(L,{icon:qe.chevronLeft,size:18}),a&&a.label)),i)))},su=["blue","green","red","amber","violet","gray"],iu=e=>`oui-hue-${su.indexOf(e)!==-1?e:"gray"}`,ji=({icon:e,hue:a,size:o="md",html:n,children:r})=>t("span",{className:`oui-glyph-tile oui-glyph-${o} ${iu(a)}`,"aria-hidden":"true"},n?t("span",{className:"oui-glyph-html",dangerouslySetInnerHTML:{__html:n}}):r||(e?t(L,{icon:e,size:o==="lg"?18:15}):null));var Ui=e=>{let a=e.currentTarget.classList.contains("oui-col-bar"),o=a&&e.key==="ArrowRight"?"ArrowDown":a&&e.key==="ArrowLeft"?"ArrowUp":e.key;if(["ArrowDown","ArrowUp","Home","End"].indexOf(o)===-1)return;let n=[...e.currentTarget.querySelectorAll("[data-oui-row]")].filter(i=>i.offsetParent!==null);if(!n.length)return;let r=n.indexOf(document.activeElement),s=r;o==="ArrowDown"&&(s=r<0?0:Math.min(n.length-1,r+1)),o==="ArrowUp"&&(s=r<0?0:Math.max(0,r-1)),e.key==="Home"&&(s=0),e.key==="End"&&(s=n.length-1),e.preventDefault(),n[s].focus()};var Po=it(!1);var Ya=420,Ja=260,Ro=6,Io=48,Hi=120,ur=(e,a)=>{let o=a.w,n=a.h,r=Math.round(o/2),s=Math.round(n/2);switch(e.snap){case"max":return{x:0,y:0,w:o,h:n};case"left":return{x:0,y:0,w:r,h:n};case"right":return{x:r,y:0,w:o-r,h:n};case"tl":return{x:0,y:0,w:r,h:s};case"tr":return{x:r,y:0,w:o-r,h:s};case"bl":return{x:0,y:s,w:r,h:n-s};case"br":return{x:r,y:s,w:o-r,h:n-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},Xa=(e,a)=>{let o=Math.max(Ya,Math.min(e.w,a.w)),n=Math.max(Ja,Math.min(e.h,a.h));return{w:o,h:n,x:Math.max(Hi-o,Math.min(e.x,a.w-Hi)),y:Math.max(0,Math.min(e.y,a.h-40))}},Ka="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",Fo="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",lu=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],cu=({win:e,app:a,z:o,focused:n,area:r,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:p,onToggleMax:m,onSnapPreview:u,onBusy:f,onHelp:x,titleExtra:v,onTitleMenu:g,glyph:S,children:y})=>{let $=U(null),N=U(null),E=U(null),W=U(0),V=ur(e,r),ae=K=>{W.current||(W.current=requestAnimationFrame(()=>{W.current=0;let P=E.current;!P||!K.next||(P.style.left=`${K.next.x}px`,P.style.top=`${K.next.y}px`,P.style.width=`${K.next.w}px`,P.style.height=`${K.next.h}px`)}))},M=()=>{W.current&&(cancelAnimationFrame(W.current),W.current=0)};j(()=>M,[]);let G=K=>{let P=N.current;if(!P||K.ctrlKey||P.contains(K.target)||K.target.closest&&K.target.closest(".oui-wcol"))return;let Me=K.deltaMode===1?16:K.deltaMode===2?P.clientHeight:1;P.scrollBy({top:K.deltaY*Me,left:K.deltaX*Me}),K.preventDefault()},T=K=>{let P=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:K.clientX-P.left,y:K.clientY-P.top}},I=K=>{let P=K.x<=Ro,Me=K.x>=r.w-Ro,be=K.y<=Ro,Te=K.y>=r.h-Ro,Ee=K.x<=Io,ye=K.x>=r.w-Io,Be=K.y<=Io,Ve=K.y>=r.h-Io;return P&&Be||be&&Ee?"tl":Me&&Be||be&&ye?"tr":P&&Ve||Te&&Ee?"bl":Me&&Ve||Te&&ye?"br":be?"max":P?"left":Me?"right":null},Z=K=>{if(!(K.button!==0||K.target.closest("button"))){l(),$.current={kind:"move",start:T(K),rect:V,moved:!1,snapped:!!e.snap,snap:null};try{K.currentTarget.setPointerCapture(K.pointerId)}catch{}}},Q=K=>{let P=$.current;if(!P||P.kind!=="move")return;let Me=T(K),be=Me.x-P.start.x,Te=Me.y-P.start.y,Ee=!1;if(!P.moved){if(Math.abs(be)+Math.abs(Te)<4)return;if(P.moved=!0,f(!0),P.snapped){let Ve=(P.start.x-P.rect.x)/P.rect.w;P.rect={x:Math.round(P.start.x-Ve*e.w),y:0,w:e.w,h:e.h},P.snapped=!1,Ee=!0}}let ye=Xa({...P.rect,x:P.rect.x+be,y:P.rect.y+Te},r),Be=I(Me);Be!==P.snap&&(P.snap=Be,u(Be)),P.next={x:ye.x,y:ye.y,w:ye.w,h:ye.h},Ee?c({...P.next,snap:void 0}):ae(P)},D=()=>{let K=$.current;$.current=null,!(!K||!K.moved)&&(M(),f(!1),u(null),(K.next||K.snap)&&c({...K.next||{},snap:K.snap||void 0}))},R=K=>P=>{if(P.button===0){P.stopPropagation(),l(),$.current={kind:"size",dir:K,start:T(P),rect:V},f(!0);try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}},F=K=>{let P=$.current;if(!P||P.kind!=="size")return;let Me=T(K),be=Me.x-P.start.x,Te=Me.y-P.start.y,{x:Ee,y:ye,w:Be,h:Ve}=P.rect;P.dir.includes("e")&&(Be=Math.min(Math.max(Ya,P.rect.w+be),r.w-Ee)),P.dir.includes("s")&&(Ve=Math.min(Math.max(Ja,P.rect.h+Te),r.h-ye)),P.dir.includes("w")&&(Be=Math.max(Ya,P.rect.w-be),Ee=P.rect.x+P.rect.w-Be,Ee<0&&(Be+=Ee,Ee=0)),P.dir.includes("n")&&(Ve=Math.max(Ja,P.rect.h-Te),ye=P.rect.y+P.rect.h-Ve,ye<0&&(Ve+=ye,ye=0)),P.next={x:Ee,y:ye,w:Be,h:Ve},ae(P)},X=()=>{let K=$.current;K&&($.current=null,M(),f(!1),K.next&&c({...K.next,snap:void 0}))},me=e.snap==="max";return t("section",{ref:E,"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${V.x}px`,top:`${V.y}px`,width:`${V.w}px`,height:`${V.h}px`,zIndex:o,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:G,className:`absolute flex flex-col overflow-clip oui-win ${me?"":"rounded-2xl"} ${n?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:Z,onPointerMove:Q,onPointerUp:D,onPointerCancel:D,onDblClick:K=>{K.target.closest("button")||m()},onContextMenu:g},t("div",{className:`flex items-center gap-2 min-w-0 ${n?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},S(a,14)),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},v&&v(`${Ka} ${Fo}`),x&&t("button",{type:"button",className:`${Ka} ${Fo} text-[13px] font-semibold`,onClick:x,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${Ka} ${Fo}`,onClick:p,"aria-label":i.minimize,title:i.minimize},t(L,{icon:"minimize",size:14})),t("button",{type:"button",className:`${Ka} ${Fo}`,onClick:m,"aria-label":me?i.restore:i.maximize,title:me?i.restore:i.maximize},t(L,{icon:me?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${Ka} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(L,{icon:"close",size:15})))),t(zi,{width:V.w,page:{id:a.id,label:a.label,tone:a.tone},pageRef:N,pageClass:"scrollbar-thin px-4 sm:px-5 pb-5 pt-1"},t(Po.Provider,{value:!0},y)),!me&&lu.map(([K,P])=>t("div",{key:K,className:`absolute ${P}`,onPointerDown:R(K),onPointerMove:F,onPointerUp:X,onPointerCancel:X})))},Wi=cu;var ba="application/x-oneui-app",du=["max","left","right","tl","tr","bl","br"],uu=["sm","md","lg"],Bo=e=>typeof e=="number"&&Number.isFinite(e)?e:null,qi=e=>{if(!e||typeof e.id!="string")return null;let a=Bo(e.x),o=Bo(e.y),n=Bo(e.w),r=Bo(e.h);if(a===null||o===null||n===null||r===null)return null;let s={id:e.id,x:a,y:o,w:n,h:r,min:!!e.min};return du.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},pr=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,pu=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),Gi=(e,a)=>{let o=pu(a);try{let n=localStorage.getItem(e);if(!n)return o;let r=JSON.parse(n);if(!r||typeof r!="object")return o;let s=Array.isArray(r.wins)?r.wins.map(qi).filter(Boolean):[],i=s.map(m=>m.id),l=(pr(r.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};r.geo&&typeof r.geo=="object"&&Object.keys(r.geo).forEach(m=>{let u=qi({id:m,...r.geo[m]});u&&(c[m]={x:u.x,y:u.y,w:u.w,h:u.h})});let d={};r.names&&typeof r.names=="object"&&Object.keys(r.names).forEach(m=>{typeof r.names[m]=="string"&&r.names[m].trim()&&(d[m]=r.names[m].slice(0,40))});let p={};return r.iconPos&&typeof r.iconPos=="object"&&Object.keys(r.iconPos).forEach(m=>{let u=r.iconPos[m];u&&Number.isInteger(u.c)&&Number.isInteger(u.r)&&u.c>=0&&u.r>=0&&u.c<200&&u.r<200&&(p[m]={c:u.c,r:u.r})}),{wins:s,stack:l,shortcuts:pr(r.shortcuts)||o.shortcuts,geo:c,pinned:pr(r.pinned)||[],names:d,iconSize:uu.indexOf(r.iconSize)!==-1?r.iconSize:"md",hideIcons:!!r.hideIcons,pinnedNames:r.pinnedNames!==!1,autoArrange:r.autoArrange!==!1,iconPos:p}}catch{return o}},Vi=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})=>({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var mu=({start:e,end:a,onContextMenu:o,className:n="",children:r})=>t("header",{className:`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${n}`},t("div",{className:"relative shrink-0 min-w-0"},e),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:o},r),t("div",{className:"flex items-center gap-1.5 shrink-0"},a)),Ki=mu;var gu="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",Yi={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},Ji={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},zo=it(!1),fu=e=>Tt(e).map(a=>typeof a=="string"||typeof a=="number"?String(a):"").join("").replace(/\s+/g," ").trim(),bu=e=>typeof e.props?.className=="string"?zn(e,{className:e.props.className.replace(/(^|\s)m[lrxse]-\S+/g," ").trim()}):e,hu=({children:e,variant:a="primary",size:o="sm",icon:n,iconOnly:r=!1,keepLabel:s=!1,gap:i=!0,spin:l=!1,iconSize:c,className:d="",...p})=>{let m=Et(zo),u=U(!1),f=Tt(e),x=n?[]:f.filter(W=>W&&typeof W=="object"),v=n?[typeof n=="string"?qe[n]:n]:x.map(W=>W.props?.icon).map(W=>typeof W=="string"?qe[W]:W),g=fu(e);typeof m=="function"&&v.length&&v.every(Boolean)&&!v.includes(qe.spinner)&&(u.current=v.every(W=>m(W,g)));let S=!r&&!s&&!!m&&!!g&&(typeof m=="function"?u.current:v.length>0),y=r||S,$={};S?($["aria-label"]=p["aria-label"]||g,$.title=p.title||g):r&&typeof e=="string"&&($["aria-label"]=p["aria-label"]||e,$.title=p.title||e);let N=c||(y?o==="xs"?14:16:o==="xs"?12:14),E=S||r&&o==="sm"?"p-1.5 text-sm":`${Ji[o]||Ji.sm} ${r?o==="xs"?"px-1.5!":"px-2!":""}`;return t("button",{type:"button",className:`${gu} ${i?"gap-1.5":""} ${Yi[a]||Yi.primary} ${E} ${d}`,...p,...$},n&&t(L,{icon:n,size:N,className:l?"shrink-0 animate-spin":"shrink-0"}),S?x.map(bu):!r&&e)},H=hu;var mr=e=>{let a=e&&e.closest?e.closest(".oui-bar"):null;return a?Math.max(8,Math.round(a.getBoundingClientRect().bottom-e.getBoundingClientRect().bottom+8)):8},xu=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),o=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(o&&o.firstDay)return o.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},vu=(e,a)=>{let o=new Date(e.getFullYear(),e.getMonth(),1);o.setDate(1-(o.getDay()-a+7)%7);let n=[],r=new Date(o);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(r)),r.setDate(r.getDate()+1);n.push(s)}while(r.getMonth()===e.getMonth());return n},Xi=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),Zi={today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings"},wu=({now:e,text:a,locale:o,firstDay:n,day:r,onDay:s,marks:i,onMonth:l})=>{let c={...Zi,...a},[d,p]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),m=vu(d,n===void 0?xu():n),u=m[0].map(g=>g.toLocaleDateString(o,{weekday:"short"})),f=g=>p(new Date(d.getFullYear(),d.getMonth()+g,1)),x=d.getFullYear()===e.getFullYear()&&d.getMonth()===e.getMonth(),v=d.toLocaleDateString(o,{month:"long",year:"numeric"});return j(()=>{if(!l)return;let g=new Date(m[m.length-1][6]);g.setDate(g.getDate()+1),l(m[0][0],g)},[m[0][0].getTime()]),t(w,null,t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},v.charAt(0).toLocaleUpperCase(o)+v.slice(1)),t("div",{className:"flex items-center gap-1"},!x&&t(H,{variant:"secondary",icon:"calendar",onClick:()=>{p(new Date(e.getFullYear(),e.getMonth(),1)),s&&s(new Date(e.getFullYear(),e.getMonth(),e.getDate()))}},c.today),t(H,{variant:"secondary",onClick:()=>f(-1),"aria-label":c.previousMonth,title:c.previousMonth},t(L,{icon:"chevronLeft",size:14})),t(H,{variant:"secondary",onClick:()=>f(1),"aria-label":c.nextMonth,title:c.nextMonth},t(L,{icon:"chevronRight",size:14})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},u.map((g,S)=>t("span",{key:`h${S}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},g)),m.flat().map(g=>{let S=Xi(g,e),y=`relative py-1.5 text-sm tabular-nums rounded-lg ${S?"bg-blue-600 text-on-accent font-semibold":g.getMonth()===d.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`,$=g.toLocaleDateString(o,{day:"numeric"});if(!s)return t("span",{key:g.toISOString(),className:y},$);let N=!!r&&Xi(g,r);return t("button",{key:g.toISOString(),type:"button",onClick:()=>s(g),"aria-pressed":N,className:`${y} ${N&&!S?"ring-2 ring-blue-500 ring-inset":""} ${S?"":"hover:bg-black/5 dark:hover:bg-white/10"}`},$,i&&i(g)&&t("span",{className:`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${S?"bg-on-accent":"bg-blue-500"}`}))})))},Qi=({text:e,onSettings:a,locale:o,time:n,firstDay:r,note:s,calendar:i,children:l,onOpen:c})=>{let d={...Zi,...e},[p,m]=k(()=>new Date),[u,f]=k(!1),[x,v]=k(8),g=U(null);Gt(u,f,[g]),j(()=>{let N=setInterval(()=>m(new Date),15e3);return()=>clearInterval(N)},[]);let S=n||{hour:"2-digit",minute:"2-digit"},y=p.toLocaleDateString(o,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),$=u&&s?s(p):null;return t("div",{className:"relative",ref:g},t("button",{type:"button",onClick:()=>{m(new Date),v(mr(g.current)),!u&&c&&c(),f(!u)},"aria-haspopup":"true","aria-expanded":u,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${u?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:y},p.toLocaleTimeString(o,S)),u&&t("div",{className:"absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50",style:{marginTop:`${x}px`}},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},p.toLocaleTimeString(o,S)),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},y),$&&t("p",{className:"mt-1 text-xs text-gray-500 dark:text-gray-400"},$),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(wu,{now:p,text:d,locale:o,firstDay:r,...i}),typeof l=="function"?l({close:()=>f(!1)}):l),a&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t(H,{variant:"secondary",className:"w-full",icon:"clock",onClick:()=>{f(!1),a()}},d.clockSettings))))};var yu=(e,a)=>{let o=[],n=e.filter(r=>!r.section);return n.length&&o.push({name:"",label:a,apps:n}),e.forEach(r=>{if(!r.section)return;let s=o.find(i=>i.name===r.section);s||(s={name:r.section,label:r.sectionLabel||r.section,apps:[]},o.push(s)),s.apps.push(r)}),o},gr=(e,a)=>t(L,{icon:e.icon,size:a}),fr=e=>e.color?"text-white":"bg-linear-to-br from-blue-400 to-blue-600 text-on-accent",br=(e,a)=>e.color?{background:`linear-gradient(135deg, ${e.color}b3, ${e.color})`,...a?{boxShadow:`0 4px 10px -3px ${e.color}66`}:{}}:void 0,ku=({apps:e,text:a,glyph:o,onOpen:n,onContextMenu:r,appMenu:s,onClose:i,footer:l,gap:c=8})=>{let[d,p]=k(""),m=U(null);j(()=>{m.current&&m.current.focus()},[]);let u=d.trim().toLowerCase(),f=u?e.filter(g=>`${g.label} ${g.words||""} ${g.subtitle||""} ${g.sectionLabel||g.section||""}`.toLowerCase().includes(u)):e.filter(g=>!g.unlisted),x=u?[{name:"results",label:a.results,apps:f}]:yu(f,a.apps),v=g=>t("button",{key:g.id,type:"button",onClick:()=>n(g.id),onContextMenu:g.href?void 0:r(s(g.id,"launcher")),draggable:!g.href,onDragStart:S=>{S.dataTransfer.effectAllowed="copyMove",S.dataTransfer.setData(ba,g.id),S.dataTransfer.setData("text/plain",g.label),setTimeout(i,0)},title:g.subtitle||g.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:`relative w-11 h-11 rounded-2xl ${fr(g)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`,style:br(g,!0)},o(g,22),g.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},g.label));return t("div",{className:"absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50",style:{marginTop:`${c}px`}},t("div",{className:"relative mb-2"},t(L,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:m,type:"search",value:d,onInput:g=>p(g.currentTarget.value),onKeyDown:g=>{g.key==="Enter"&&f.length&&n(f[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin"},x.map(g=>t("div",{key:g.name,className:"pt-1"},t("div",{className:`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${g.apps[0]?.color?"opacity-80":"text-gray-400 dark:text-gray-500"}`,style:g.apps[0]?.color&&g.name!=="results"?{color:g.apps[0].color}:void 0},g.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},g.apps.map(v)))),!f.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),l&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},l))},Nu=({apps:e,wins:a,focusedId:o,title:n,logo:r,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:p,appMenu:m,onContextMenu:u,pinned:f,pinnedNames:x,onBarMenu:v,onClosePill:g,onShowDesktop:S,tray:y,footer:$,glyph:N=gr,brand:E})=>{let[W,V]=k(!1),[ae,M]=k(8),G=U(null);Gt(W,V,[G]);let T=R=>e.find(F=>F.id===R),I=R=>F=>{let X=F.currentTarget.closest("header");R({clientX:F.clientX,clientY:X?X.getBoundingClientRect().bottom+4:F.clientY,preventDefault:()=>F.preventDefault(),stopPropagation:()=>F.stopPropagation()})},Z=(f||[]).filter(T).concat(a.map(R=>R.id).filter(R=>(f||[]).indexOf(R)===-1)),Q=()=>{M(mr(G.current)),V(!W)},D=t("div",{ref:G,className:"relative"},E?E({open:W,onClick:Q,title:s.apps}):t("button",{type:"button",onClick:Q,"aria-haspopup":"true","aria-expanded":W,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${W?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof r=="string"?t("img",{src:r,alt:"",className:"h-7 w-7 rounded-lg"}):r,n&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},n),t(L,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),W&&t(ku,{apps:e,text:s,glyph:N,appMenu:m,onContextMenu:u,onOpen:R=>{V(!1),c(R)},onClose:()=>V(!1),footer:$,gap:ae}));return t(Ki,{start:D,onContextMenu:v,end:t(w,null,y,i&&t(Qi,{text:s,onSettings:l}),S&&t("button",{type:"button",onClick:S,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(L,{icon:"showDesktop",size:18})))},Z.map(R=>{let F=T(R);if(!F)return null;let X=a.find(K=>K.id===R),me=X&&R===o&&!X.min;return X?t("button",{key:R,type:"button",onClick:()=>d(R),onMouseDown:K=>{K.button===1&&K.preventDefault()},onAuxClick:K=>{K.button===1&&(K.preventDefault(),g(R))},onContextMenu:I(p(R)),title:s.closeHint(F.label),className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${me?"panel shadow-sm text-gray-900 dark:text-white":X.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${me?"text-blue-600 dark:text-blue-400":""}`},N(F,16)),t("span",{className:"max-w-[10rem] truncate"},F.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${me?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:R,type:"button",onClick:()=>c(R),onContextMenu:I(p(R)),title:F.label,"aria-label":F.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${x?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},x?t(w,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},N(F,16)),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},F.label)):N(F,17))}))},el=Nu;var xr="rounded-xl panel panel-menu shadow-xl p-1",tl="min-w-44 w-max max-w-72",_u="min-w-44 w-max max-w-[22rem]",al=(e,a)=>`w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${e.disabled?"text-gray-400 dark:text-gray-600":e.danger?"text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15":"text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10"} ${a?"bg-black/5 dark:bg-white/10":""}`,Su=e=>(e||[]).some(a=>a&&(a.icon||a.checked!==void 0)),ol=({item:e,column:a})=>a?t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(L,{icon:"check",size:16}):e.icon&&t(L,{icon:e.icon,size:16})):null,vr=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),wr=(e,a)=>{let o=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let n=vr(o);if(!n.length)return;let r=n.indexOf(document.activeElement);(e.key==="ArrowDown"?n[(r+1)%n.length]:n[(r-1+n.length)%n.length]).focus()},Mu=({item:e,onPick:a,column:o})=>{let[n,r]=k(!1),[s,i]=k({left:!1,up:!1}),l=U(null),c=U(null),d=U(null),p=f=>{if(clearTimeout(d.current),!n&&l.current){let x=l.current.getBoundingClientRect(),v=e.items.filter(Boolean).length;i({left:x.right+360>window.innerWidth,up:x.top+v*34+16>window.innerHeight})}r(f?"focus":!0)},m=()=>{clearTimeout(d.current),d.current=setTimeout(()=>r(!1),180)};j(()=>()=>clearTimeout(d.current),[]),j(()=>{if(n!=="focus"||!c.current)return;let f=vr(c.current)[0];f&&f.focus()},[n]);let u=()=>{r(!1),l.current?.querySelector("button")?.focus()};return t("div",{ref:l,className:"relative",onMouseEnter:()=>p(!1),onMouseLeave:m},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:al(e,n),onClick:()=>n?r(!1):p(!0),onKeyDown:f=>{f.key==="ArrowRight"&&(f.preventDefault(),f.stopPropagation(),p(!0))}},t(ol,{item:e,column:o}),t("span",{className:"truncate flex-1"},e.label),t(L,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:c,role:"menu","aria-label":e.label,className:`absolute z-10 ${_u} ${xr} ${s.left?"right-full mr-1":"left-full ml-1"} ${s.up?"bottom-0":"-top-1"}`,onKeyDown:f=>wr(f,u)},t(yr,{items:e.items,onPick:a})))},yr=({items:e,onPick:a,column:o=Su(e)})=>t(w,null,e.filter(Boolean).map((n,r)=>{if(n==="separator")return t("div",{key:`sep${r}`,role:"separator",className:"my-1 mx-1 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(Mu,{key:n.label,item:n,onPick:a,column:o});let s=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:s?"menuitemcheckbox":"menuitem","aria-checked":s?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:al(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(ol,{item:n,column:o}),t("span",{className:"truncate"},n.label))})),nl=(e,a,o,n)=>{j(()=>{if(!e)return;let r=()=>o(),s=l=>{a.current&&!a.current.contains(l.target)&&o()},i=l=>{l.key==="Escape"&&(l.preventDefault(),o())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),n&&(document.addEventListener("scroll",r,!0),window.addEventListener("resize",r),window.addEventListener("blur",r)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),n&&(document.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r),window.removeEventListener("blur",r))}},[e])},hr=!1;typeof document<"u"&&(document.addEventListener("keydown",()=>{hr=!0},!0),document.addEventListener("pointerdown",()=>{hr=!1},!0));var rl=e=>{(hr&&vr(e)[0]||e).focus({preventScroll:!0})},sl=(e,a)=>{let o=U(null);Oe(()=>{if(e)return o.current=document.activeElement,()=>{let n=document.activeElement,r=o.current;(!n||n===document.body||a.current&&a.current.contains(n))&&r&&r.isConnected&&r.focus&&r.focus({preventScroll:!0})}},[e])},Cu=({menu:e,onClose:a,label:o="Actions"})=>{let n=U(null);return sl(!!e,n),Oe(()=>{let r=n.current;if(!e||!r)return;let s=r.offsetWidth,i=r.offsetHeight,l=e.x+s+8>window.innerWidth?Math.max(8,e.x-s):e.x,c=e.y+i+8>window.innerHeight?Math.max(8,e.y-i):e.y;r.style.left=`${l}px`,r.style.top=`${c}px`,rl(r)},[e]),nl(!!e,n,a,!0),e?t("div",{ref:n,role:"menu",tabIndex:-1,"aria-label":e.title||o,className:`fixed z-50 focus:outline-hidden ${tl} ${xr}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:r=>{r.preventDefault(),r.stopPropagation()},onKeyDown:r=>wr(r)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(yr,{items:e.items,onPick:a})):null};var jo=({items:e,label:a="More actions",icon:o="more",align:n="right",className:r=""})=>{let[s,i]=k(!1),l=U(null),c=U(null);sl(s,c),nl(s,l,()=>i(!1),!0),Oe(()=>{let p=c.current;if(!s||!p||!l.current)return;let m=l.current.getBoundingClientRect(),u=p.offsetWidth,f=p.offsetHeight,x=Math.max(8,Math.min(n==="left"?m.left:m.right-u,document.documentElement.clientWidth-u-8)),v=window.innerHeight-m.bottom,g=f+12>v&&m.top>v?Math.max(8,m.top-4-f):m.bottom+4;p.style.left=`${x}px`,p.style.top=`${g}px`,p.style.visibility="visible",rl(p)},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${r}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(L,{icon:o,size:16})),s&&t("div",{ref:c,role:"menu",tabIndex:-1,"aria-label":a,className:`fixed z-50 text-left focus:outline-hidden ${tl} ${xr}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:p=>wr(p)},t(yr,{items:d,onPick:()=>i(!1)}))):null},kr=(e=!0)=>{j(()=>{if(!e)return;let a=o=>{let n=o.target;n&&n.closest&&n.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||o.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},Kt=Cu;var $u={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",chooseWallpaper:"Wallpaper\u2026",yourPicture:"Your picture",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name",actions:"Actions"},il=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ba)?null:a.getData(ba)||"pending"},ll={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Au={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},Tu=.75,Eu=.25,Lu=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Ou=(e,a,o,n,r)=>{let s={};if(a)return e.forEach((p,m)=>{s[p]={c:Math.floor(m/r),r:m%r}}),s;let i=new Set,l=(p,m)=>`${p},${m}`,c=[];e.forEach(p=>{let m=o[p];m&&m.c<n&&m.r<r&&!i.has(l(m.c,m.r))?(s[p]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(p)});let d=0;return c.forEach(p=>{for(;i.has(l(Math.floor(d/r),d%r));)d+=1;s[p]={c:Math.floor(d/r),r:d%r},i.add(l(s[p].c,s[p].r))}),s},cl=e=>{let a=(e||[]).filter(Boolean);return a.length?["separator",...a]:[]},dl=1120,ul=740,ha=30,Du=e=>{let[a,o]=k({w:1280,h:720,measured:!1});return j(()=>{let n=e.current;if(!n)return;let r=()=>{n.clientWidth>0&&n.clientHeight>0&&o({w:n.clientWidth,h:n.clientHeight,measured:!0})};if(r(),typeof ResizeObserver>"u")return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r);let s=new ResizeObserver(r);return s.observe(n),()=>s.disconnect()},[]),a},Pu=({apps:e=[],renderApp:a,title:o,logo:n,tray:r,wallpaper:s,storageKey:i="oneui_desktop",store:l,defaultIcons:c,initialApp:d,onFocusChange:p,onHelp:m,titleExtra:u,clock:f=!0,onClockSettings:x,openRef:v,footer:g,text:S,glyph:y=gr,appItems:$,desktopItems:N,onWallpaper:E,notices:W,onFront:V,onWindowFocus:ae,brand:M,showDesktopButton:G=!0})=>{let T={...$u,...S};T.helpFor||(T.helpFor=b=>`${T.help}: ${b}`),T.newNameFor||(T.newNameFor=b=>`${T.newName}: ${b}`),T.closeHint||(T.closeHint=b=>`${b} - ${T.middleClick}`);let I=l||{read:()=>Gi(i,c||Q.map(b=>b.id)),write:b=>Vi(i,b)},Z=e.filter(b=>b&&b.id),Q=Z.filter(b=>!b.href),D=U(null),R=Du(D),[F,X]=k(()=>I.read()),[me,K]=k(null),[P,Me]=k(!1),[be,Te]=k(null),[Ee,ye]=k(null),[Be,Ve]=k({}),[co,uo]=k(null),Ct=U(null),et=b=>Q.find(C=>C.id===b),yt=F.wins.filter(b=>et(b.id)),po=F.stack.filter(b=>yt.some(C=>C.id===b)),Ye=po.filter(b=>{let C=yt.find(A=>A.id===b);return C&&!C.min}),He=Ye.length?Ye[Ye.length-1]:null;j(()=>{let b=setTimeout(()=>I.write(F),300);return()=>clearTimeout(b)},[F,i]),j(()=>l&&l.subscribe?l.subscribe(b=>X(C=>({...C,...b}))):void 0,[l]),j(()=>{V&&V(He),p&&He&&p(He)},[He]);let _=b=>C=>{let A=(typeof b=="function"?b():b)||[];A.filter(Boolean).length&&(C.preventDefault(),C.stopPropagation(),uo({x:C.clientX,y:C.clientY,items:A}))},B=(b,C)=>X(A=>({...A,wins:A.wins.map(te=>te.id===b?{...te,...C}:te)})),z=(b,C)=>({...b,stack:b.stack.filter(A=>A!==C).concat(C)}),ee=Nt(b=>{X(C=>{let A=C.wins.find(J=>J.id===b);if(!A||(ae&&ae(10+2*C.stack.filter(J=>J!==b&&C.wins.some(ge=>ge.id===J)).length),C.stack[C.stack.length-1]===b&&!A.min))return C;let te=z(C,b);return A.min?{...te,wins:te.wins.map(J=>J.id===b?{...J,min:!1}:J)}:te})},[]),ie=Nt(b=>{let C=Z.find(A=>A.id===b&&A.href);if(C){window.open(C.href,"_blank","noopener");return}Ct.current=null,X(A=>{if(A.wins.some(We=>We.id===b)){let We=z(A,b);return{...We,wins:We.wins.map(En=>En.id===b?{...En,min:!1}:En)}}let te=A.wins.length%8,J=D.current?{w:D.current.clientWidth,h:D.current.clientHeight}:R,ge=Math.min(dl,J.w-48),Le=Math.min(ul,J.h-32),$e=Xa(A.geo[b]||{w:ge,h:Le,x:Math.max(0,Math.min(140+te*ha,J.w-ge-8)),y:Math.max(0,Math.min(12+te*ha,J.h-Le-8))},J);return{...A,wins:A.wins.concat({id:b,...$e,min:!1}),stack:A.stack.filter(We=>We!==b).concat(b)}})},[R,e]);j(()=>{v&&(v.current=ie)},[ie]),j(()=>{d&&et(d)&&!F.wins.length&&ie(d)},[]);let de=b=>X(C=>{let A=C.wins.find(te=>te.id===b);return{...C,wins:C.wins.filter(te=>te.id!==b),stack:C.stack.filter(te=>te!==b),geo:A?{...C.geo,[b]:{x:A.x,y:A.y,w:A.w,h:A.h}}:C.geo}}),ke=b=>B(b,{min:!0}),Ce=(b,C)=>X(A=>{let te=z(A,b);return{...te,wins:te.wins.map(J=>J.id===b?{...J,min:!1,snap:C}:J)}}),$a=b=>{let C=F.wins.find(A=>A.id===b);Ce(b,C&&C.snap==="max"?void 0:"max")},kt=b=>{let C=yt.find(A=>A.id===b);C&&(!C.min&&b===He?ke(b):ee(b))},ia=()=>{if(Ye.length)Ct.current=Ye.slice(),X(b=>({...b,wins:b.wins.map(C=>({...C,min:!0}))}));else if(Ct.current){let b=Ct.current;Ct.current=null,X(C=>({...C,wins:C.wins.map(A=>b.indexOf(A.id)!==-1?{...A,min:!1}:A),stack:C.stack.filter(A=>b.indexOf(A)===-1).concat(b)}))}},js=()=>X(b=>{let C=b.stack.filter(J=>b.wins.some(ge=>ge.id===J&&!ge.min)),A=Math.min(dl,R.w-48-C.length*ha),te=Math.min(ul,R.h-16-C.length*ha);return{...b,wins:b.wins.map(J=>{let ge=C.indexOf(J.id);return ge===-1?J:{...J,snap:void 0,...Xa({x:24+ge*ha,y:8+ge*ha,w:A,h:te},R)}})}}),Us=()=>X(b=>{let C=b.stack.filter($e=>b.wins.some(We=>We.id===$e&&!We.min)),A=C.length;if(!A)return b;let te=Math.max(1,Math.min(A,Math.round(Math.sqrt(A*(R.w/R.h)/1.4))||1)),J=Math.ceil(A/te),ge=Math.floor(R.w/te),Le=Math.floor(R.h/J);return{...b,wins:b.wins.map($e=>{let We=C.indexOf($e.id);return We===-1?$e:{...$e,snap:void 0,x:We%te*ge,y:Math.floor(We/te)*Le,w:Math.max(Ya,ge),h:Math.max(Ja,Le)}})}}),sd=()=>X(b=>({...b,wins:[],stack:[],geo:b.wins.reduce((C,A)=>({...C,[A.id]:{x:A.x,y:A.y,w:A.w,h:A.h}}),b.geo)})),Cn=b=>X(C=>({...C,shortcuts:C.shortcuts.indexOf(b)===-1?C.shortcuts.concat(b):C.shortcuts.filter(A=>A!==b)})),id=b=>X(C=>({...C,pinned:C.pinned.indexOf(b)===-1?C.pinned.concat(b):C.pinned.filter(A=>A!==b)})),$n=(b,C)=>X(A=>{let te=et(b),J={...A.names},ge=(C||"").trim().slice(0,40);return!ge||te&&ge===te.label?delete J[b]:J[b]=ge,{...A,names:J}}),Hs=b=>F.names[b.id]||b.label,ld=()=>X(b=>({...b,iconPos:{},shortcuts:b.shortcuts.slice().sort((C,A)=>{let te=(b.names[C]||et(C)&&et(C).label||C).toLowerCase(),J=(b.names[A]||et(A)&&et(A).label||A).toLowerCase();return te<J?-1:te>J?1:0})}));j(()=>{let b=()=>setTimeout(()=>{let C=document.activeElement;if(C&&C.tagName==="IFRAME"){let A=C.closest("[data-win]");A&&ee(A.getAttribute("data-win"))}},0);return window.addEventListener("blur",b),()=>window.removeEventListener("blur",b)},[ee]),j(()=>{let b=C=>{if(!C.altKey||!C.shiftKey||C.ctrlKey||C.metaKey)return;let A=C.key.toLowerCase();A==="w"&&He&&(C.preventDefault(),de(He)),A==="m"&&He&&(C.preventDefault(),ke(He)),A==="d"&&(C.preventDefault(),ia())};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)}),j(()=>{R.measured&&X(b=>{let C=!1,A=b.wins.map(te=>{let J=Xa(te,R);return J.x!==te.x||J.y!==te.y||J.w!==te.w||J.h!==te.h?(C=!0,{...te,...J}):te});return C?{...b,wins:A}:b})},[R.w,R.h,R.measured]);let Ws=b=>Ve(C=>({...C,[b]:(C[b]||0)+1})),qs=()=>({label:T.pinnedNames,checked:F.pinnedNames,onClick:()=>X(b=>({...b,pinnedNames:!b.pinnedNames}))}),mo=(b,C)=>()=>{if(Z.find(Le=>Le.id===b&&Le.href))return[{label:T.open,icon:"external",onClick:()=>ie(b)},C==="desktop"&&{label:T.removeDesktop,icon:"trash",onClick:()=>Cn(b)}];let te=et(b);if(!te)return[];let J=yt.find(Le=>Le.id===b);return[!(J&&!J.min&&b===He)&&{label:J?J.min?T.restore:T.bringFront:T.open,icon:J&&J.min?"restoreWindow":"expand",onClick:()=>ie(b)},!J&&{label:T.openMax,icon:"maximize",onClick:()=>{ie(b),Ce(b,"max")}},J&&!J.min&&{label:T.minimize,icon:"minimize",onClick:()=>ke(b)},J&&{label:J.snap==="max"?T.restoreSize:T.maximize,icon:J.snap==="max"?"restoreWindow":"maximize",onClick:()=>$a(b)},J&&{label:T.leftHalf,icon:"snapLeft",onClick:()=>Ce(b,"left")},J&&{label:T.rightHalf,icon:"snapRight",onClick:()=>Ce(b,"right")},"separator",F.shortcuts.indexOf(b)===-1?{label:T.addDesktop,icon:"plus",onClick:()=>X(Le=>({...Le,shortcuts:Le.shortcuts.concat(b),hideIcons:!1}))}:{label:T.removeDesktop,icon:"trash",onClick:()=>Cn(b)},{label:F.pinned.indexOf(b)===-1?T.pin:T.unpin,icon:"pin",onClick:()=>id(b)},C==="desktop"&&{label:T.rename,icon:"rename",onClick:()=>Te(b)},C==="desktop"&&F.names[b]&&{label:T.ownName,icon:"refresh",onClick:()=>$n(b,"")},m&&{label:T.helpFor(te.label),icon:"help",onClick:()=>m(b)},J&&{label:T.reload,icon:"refresh",onClick:()=>Ws(b)},...cl($&&$(te,{open:()=>ie(b),close:()=>de(b),reload:()=>Ws(b)})),C==="taskbar"&&"separator",C==="taskbar"&&qs(),J&&"separator",J&&{label:T.close,icon:"close",danger:!0,onClick:()=>de(b)}]},cd=()=>[qs(),"separator",{label:T.showDesktop,icon:"showDesktop",onClick:ia},{label:T.cascade,icon:"layers",onClick:js,disabled:!Ye.length},{label:T.tile,icon:"apps",onClick:Us,disabled:!Ye.length}],Gs=F.shortcuts.map(b=>Z.find(C=>C.id===b)).filter(Boolean),go=Lu(),fo=ll[F.iconSize].w*go,bo=ll[F.iconSize].h*go,la=Tu*go,$t=Eu*go,Vs=Math.max(1,Math.floor((R.w-2*la+$t)/(fo+$t))),An=Math.max(1,Math.floor((R.h-2*la+$t)/(bo+$t))),Bt=Ou(Gs.map(b=>b.id),F.autoArrange,F.iconPos,Vs,An),Ks=b=>({left:`${la+b.c*(fo+$t)}px`,top:`${la+b.r*(bo+$t)}px`,width:`${fo}px`,height:`${bo}px`}),Ys=b=>{let C=D.current.getBoundingClientRect(),A=Math.max(0,Math.floor((b.clientX-C.left-la)/(fo+$t))),te=Math.max(0,Math.min(An-1,Math.floor((b.clientY-C.top-la)/(bo+$t))));return{c:F.autoArrange?A:Math.min(Vs-1,A),r:te}},dd=(b,C)=>X(A=>{let te=A.shortcuts.indexOf(b)===-1?A.shortcuts.concat(b):A.shortcuts.slice();if(A.autoArrange){let $e=te.filter(We=>We!==b);return $e.splice(Math.min(C.c*An+C.r,$e.length),0,b),{...A,shortcuts:$e,hideIcons:!1}}let J={};Object.keys(Bt).forEach($e=>{J[$e]={...Bt[$e]}});let ge=J[b],Le=Object.keys(J).find($e=>$e!==b&&J[$e].c===C.c&&J[$e].r===C.r);return Le&&(ge?J[Le]=ge:delete J[Le]),J[b]={c:C.c,r:C.r},{...A,shortcuts:te,iconPos:J,hideIcons:!1}}),ud=()=>X(b=>{if(b.autoArrange){let A={};return Object.keys(Bt).forEach(te=>{A[te]={...Bt[te]}}),{...b,autoArrange:!1,iconPos:A}}let C=b.shortcuts.slice().sort((A,te)=>{let J=Bt[A],ge=Bt[te];return!J||!ge?(J?-1:0)+(ge?1:0):J.c-ge.c||J.r-ge.r});return{...b,autoArrange:!0,shortcuts:C}}),pt=s&&s.set?s:null,Tn=pt?pt.current:s&&(s.style||s.className)?s:Ao("wash"),pd=()=>[{label:T.view,icon:"apps",items:[{label:T.large,checked:F.iconSize==="lg",onClick:()=>X(b=>({...b,iconSize:"lg"}))},{label:T.medium,checked:F.iconSize==="md",onClick:()=>X(b=>({...b,iconSize:"md"}))},{label:T.small,checked:F.iconSize==="sm",onClick:()=>X(b=>({...b,iconSize:"sm"}))},"separator",{label:F.hideIcons?T.showIcons:T.hideIcons,icon:F.hideIcons?"expand":"ban",onClick:()=>X(b=>({...b,hideIcons:!b.hideIcons}))}]},{label:T.arrange,icon:"list",items:[{label:T.autoArrange,checked:F.autoArrange,onClick:ud},{label:T.sortName,icon:"list",onClick:ld,disabled:F.shortcuts.length<2},"separator",{label:T.cascade,icon:"layers",onClick:js,disabled:!Ye.length},{label:T.tile,icon:"apps",onClick:Us,disabled:!Ye.length}]},E&&{label:T.chooseWallpaper,icon:"image",onClick:E},!E&&pt&&{label:T.wallpaper,icon:"image",items:[...$o().map(b=>({label:b.label,checked:pt.id===b.id,onClick:()=>pt.set(b.id)})),pt.custom&&{label:pt.customLabel||T.yourPicture,checked:pt.id==="custom",onClick:()=>pt.set("custom")},"separator",{label:T.ownPicture,icon:"upload",onClick:pt.choose}]},"separator",{label:T.showDesktop,icon:"showDesktop",onClick:ia},{label:T.closeAll,icon:"close",onClick:sd,disabled:!yt.length},...cl(N&&N())];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${Tn.className||""} ${P?"oui-busy":""}`,style:Tn.style},t(el,{apps:Z,wins:yt,focusedId:He,title:o,logo:n,text:T,clock:f,onClockSettings:x,onOpen:ie,onPill:kt,onPillMenu:b=>_(mo(b,"taskbar")),appMenu:mo,onContextMenu:_,pinned:F.pinned,pinnedNames:F.pinnedNames,onBarMenu:_(cd),onClosePill:de,onShowDesktop:G?ia:null,glyph:y,brand:M,tray:r,footer:g}),t("div",{ref:D,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:_(pd),onDragOver:b=>{if(!il(b))return;b.preventDefault(),b.dataTransfer.dropEffect="move";let C=Ys(b);ye(A=>A&&A.c===C.c&&A.r===C.r?A:C)},onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ye(null)},onDrop:b=>{let C=il(b);ye(null),C&&(b.preventDefault(),dd(C,Ys(b)))}},g&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},g),Ee&&!F.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:Ks(Ee)}),!F.hideIcons&&Gs.map(b=>{let C=Au[F.iconSize];return t("div",{key:b.id,className:"absolute",style:Ks(Bt[b.id])},t("button",{type:"button",draggable:be!==b.id,onDragStart:A=>{A.dataTransfer.effectAllowed="move",A.dataTransfer.setData(ba,b.id),A.dataTransfer.setData("text/plain",b.label)},onDragEnd:()=>ye(null),onClick:()=>{be!==b.id&&ie(b.id)},onKeyDown:A=>{be!==b.id&&(A.key==="Delete"&&(A.preventDefault(),Cn(b.id)),A.key==="F2"&&(A.preventDefault(),Te(b.id)))},onContextMenu:_(mo(b.id,"desktop")),title:b.subtitle||b.label,className:`group w-full h-full flex flex-col items-center justify-center ${C.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${C.tile} shrink-0 rounded-2xl ${fr(b)} shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`,style:br(b)},y(b,C.glyph)),be===b.id?t("input",{ref:A=>{A&&document.activeElement!==A&&(A.focus(),A.select())},defaultValue:Hs(b),maxLength:40,"aria-label":T.newNameFor(b.label),onClick:A=>A.stopPropagation(),onKeyDown:A=>{A.stopPropagation(),A.key==="Enter"&&($n(b.id,A.currentTarget.value),Te(null)),A.key==="Escape"&&Te(null)},onBlur:A=>{$n(b.id,A.currentTarget.value),Te(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${C.text} font-medium leading-tight line-clamp-2 ${Tn.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},Hs(b))))})),yt.map(b=>{let C=et(b.id);return t(Wi,{key:b.id,win:b,app:C,text:T,z:10+2*po.indexOf(b.id),focused:b.id===He,area:R,areaRef:D,onFocus:()=>ee(b.id),onChange:A=>B(b.id,A),onClose:()=>de(b.id),onMinimize:()=>ke(b.id),onToggleMax:()=>$a(b.id),onSnapPreview:K,onBusy:Me,onHelp:m?()=>m(b.id):null,titleExtra:u?A=>u(b.id,A):null,onTitleMenu:_(mo(b.id,"title")),glyph:y},t(w,{key:Be[b.id]||0},a(b.id,ie)))}),me&&(()=>{let b=ur({snap:me},R);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${b.x+6}px`,top:`${b.y+6}px`,width:`${b.w-12}px`,height:`${b.h-12}px`}})})(),W&&t("div",{className:"absolute z-[46] top-3 left-1/2 -translate-x-1/2 w-[min(42rem,calc(100%-2rem))] space-y-2"},W)),t(Kt,{menu:co,onClose:()=>uo(null),label:T.actions}))},pl=Pu;var Ru={pages:"Pages",openMenu:"Open the menu",closeMenu:"Close the menu",sidebarNames:"Sidebar with names",sidebarIcons:"Sidebar with icons only"},gl="(min-width: 768px)",Iu=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(gl).matches,Fu=()=>{let[e,a]=k(Iu);return j(()=>{if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia(gl),n=()=>a(o.matches);return n(),o.addEventListener?o.addEventListener("change",n):o.addListener(n),()=>o.removeEventListener?o.removeEventListener("change",n):o.removeListener(n)},[]),e},ml=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},o))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},n,s?t(or,{account:s,theme:r}):r&&t(pa,{...r})))),Bu=({nav:e,active:a,onSelect:o,onClose:n,panelRef:r,text:s,tones:i})=>{let l=e.filter(p=>!p.section),c=[...new Set(e.filter(p=>p.section).map(p=>p.section))],d=p=>{let m=!p.href&&p.id===a,u=`oui-side-row ${m?"is-selected ":""}w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${m?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,f=t(w,null,t(L,{icon:p.icon,size:20,className:`oui-side-glyph ${m?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}`}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},p.label),t(Xn,{item:p}),p.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return p.href?t("a",{key:p.id,href:p.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:n,className:u},f):t("button",{key:p.id,type:"button",role:"menuitem",onClick:()=>{n(),o(p.id)},"aria-current":m?"page":void 0,className:u},f)};return t("div",{ref:r,role:"menu","aria-label":s.pages,className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},t("div",{className:lt(Ba(i,c,""))},l.map(d)),c.map(p=>t("div",{key:p,className:`pt-1.5 ${lt(Ba(i,c,p))}`},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},p),e.filter(m=>m.section===p).map(d))))},zu=({nav:e,open:a,onClick:o,buttonRef:n,text:r})=>{let s=e.flatMap(da).filter(d=>d.tone!=="quiet"),i=s.filter(d=>d.tone==="danger"),l=(i.length?i:s).reduce((d,p)=>d+(Number(p.n)||0),0),c=s.map(d=>d.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:n,type:"button",onClick:o,"aria-label":a?r.closeMenu:r.openMenu,"aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(L,{icon:a?"close":"menu",size:24}),!a&&l>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${i.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},l>99?"99+":l))},ju=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,nav:i=[],active:l,onSelect:c,navMark:d="bar",navTones:p,credits:m=!0,overlays:u=!0,mediaText:f,wallpaper:x,layout:v,renderPage:g,desktop:S,text:y,children:$})=>{let N={...Ru,...y},E=Fu(),[W,V]=k(!0),[ae,M]=k(!1),G=U(null),T=U(null);Gt(ae,M,[G,T]),j(()=>{E&&M(!1)},[E]);let I=r&&{...r,wallpaper:x,layout:v&&g?v:void 0},Z={logo:e,title:a,subtitle:o,actions:n,theme:I,account:s},Q=!!(v&&g&&v.current==="desktop"&&v.available),D=t(w,null,u&&t(w,null,t(Wa,null),t(Ri,{text:f}),t(Fi,{text:f,className:!Q&&i.length>0?W?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),x&&x.input);if(Q)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(pl,{apps:i,renderApp:g,title:a,logo:e,wallpaper:x,initialApp:l,onFocusChange:c,footer:m?t(Vt,{compact:!0}):null,tray:t(w,null,n,s?t(or,{account:s,theme:I}):I&&t(pa,{...I})),...S}),D);let R=x?x.current:null,F=R?`${R.className||""} ${R.id!=="wash"?"has-wallpaper":""}`:"app-wash",X=R&&R.style;return E?t("div",{className:`flex h-dvh flex-col ${F} text-gray-900 dark:text-gray-100`,style:X},t(ml,{...Z,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>V(!W),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":W?N.sidebarIcons:N.sidebarNames,title:W?N.sidebarIcons:N.sidebarNames,"aria-expanded":W},t(L,{icon:W?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(Si,{items:i,active:l,onSelect:c,mark:d,tones:p,open:W,footer:m?t(Vt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},$)),D):t("div",{className:`min-h-dvh ${F} text-gray-900 dark:text-gray-100`,style:X&&{...X,backgroundAttachment:"fixed"}},t(ml,{...Z}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},$,m&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(Vt,{compact:!0}))),i.length>0&&t(w,null,ae&&t(Bu,{nav:i,active:l,onSelect:c,onClose:()=>M(!1),panelRef:G,text:N,tones:p}),t(zu,{nav:i,open:ae,onClick:()=>M(!ae),buttonRef:T,text:N})),D)},Nr=ju;var Uu={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Hu=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Wu=({kind:e="restart",name:a="The server",check:o=Hu,onBack:n=()=>window.location.reload(),text:r})=>{let s={...Uu,...r},i=y=>typeof s[y]=="function"?s[y](a):s[y],[l,c]=k(!1),[d,p]=k(!1),[m,u]=k(!1);j(()=>{let y=Date.now(),$=!1,N=!1,E=null,W=async()=>{if($)return;let V=await o();if($)return;if(!V&&!N&&(N=!0,c(!0)),V&&N&&e!=="shutdown"){p(!0),E=setTimeout(n,2500);return}if(!V&&e==="shutdown")return;let ae=Date.now()-y;(!N&&ae>2*60*1e3||ae>10*60*1e3)&&u(!0),E=setTimeout(W,3e3)};return E=setTimeout(W,2e3),()=>{$=!0,clearTimeout(E)}},[e]);let f=e==="shutdown",x=f&&l,v=d||x?"done":m?"late":"waiting",g=i(f?x?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),S=i(f?x?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":g},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${v==="done"?f?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":v==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},v==="done"?t(L,{icon:f?"power":"check",size:30}):v==="late"?t(L,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},g),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},S),(v==="late"||v==="done"&&!f)&&t("div",{className:"mt-6 flex justify-center"},t(H,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},_r=Wu;var qu=({tab:e,icon:a=e?.icon,title:o=e?.label,subtitle:n=e?.subtitle,warning:r=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=Et(Po),p=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(L,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},o),n&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},n),r&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(L,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,r)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,p,t("div",{className:"mt-4"},l)):p},ft=qu;var Gu=({items:e,value:a,onChange:o,tone:n,ground:r="panel",label:s})=>t("div",{className:`oui-page-bar ${r==="panel"?"panel rounded-2xl":"is-inset"}`},t("div",{role:"tablist","aria-label":s,onKeyDown:Ui,className:`oui-col-bar oui-col-group ${lt(n)}`},e.map(i=>{let l=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","data-oui-row":!0,"aria-selected":l,title:i.title,disabled:i.disabled,onClick:()=>o(i.id),className:`oui-col-row ${l?"is-selected":""} ${i.hue?`oui-hue-${i.hue}`:""}`},(i.icon||i.glyph)&&t(ji,{icon:i.icon},i.glyph),t("span",{className:"oui-col-text"},t("span",{className:"oui-col-label"},i.label)),i.count!=null&&t("span",{className:"oui-col-status"},i.count))}))),Vu=({bar:e=!1,items:a,value:o,onChange:n,...r})=>e?t(Gu,{items:a,value:o,onChange:n,...r}):t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},a.map(s=>{let i=s.id===o;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,onClick:()=>n(s.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${i?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&t(L,{icon:s.icon,size:16,className:"shrink-0"}),t("span",null,s.label),s.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},s.count),i&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),Uo=Vu;var fl={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Ku=({status:e="default",label:a,title:o,children:n,className:r=""})=>t("span",{title:o,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${fl[e]||fl.default} ${r}`},a??n);var De=Ku;var Yu="dark:bg-blue-500/20! dark:text-blue-300!",Ju="py-0! text-[10px]!",bl={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Xu=({items:e,className:a="",joined:o=!1,small:n=!1,tile:r=!1})=>{let s=(e||[]).filter(Boolean);if(!s.length)return null;let i=l=>t(w,null,l.icon&&t(L,{icon:l.icon,size:n?10:11,className:l.flip?"rotate-180":""}),l.label);return o&&(s.length>1||r)?t("span",{className:`${r?"oui-pill flex-wrap rounded-lg":"rounded-full"} inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${n?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},s.map((l,c)=>t("span",{key:`${c}-${l.label}`,title:l.title||(!r&&typeof l.label=="string"?l.label:void 0),className:`inline-flex items-center gap-1 ${r?"px-1.5 grow":"px-2"} ${r||typeof l.label=="string"&&l.label.length>16?"min-w-0":"shrink-0"} ${n?"":"py-0.5"} ${l.mono?"font-mono":""} ${l.tone||bl[l.status]||bl.default}`},l.icon&&t(L,{icon:l.icon,size:n?10:11,className:`shrink-0 ${l.flip?"rotate-180":""}`}),t("span",{className:r?"min-w-0 whitespace-normal wrap-anywhere":"truncate"},l.label)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${n?"shrink-0":""} ${a}`},s.map((l,c)=>l.tone?t("span",{key:`${c}-${l.label}`,title:l.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${n?"text-[10px]":"py-0.5 text-xs"} ${l.mono?"font-mono":""} ${l.tone}`},i(l)):t(De,{key:`${c}-${l.label}`,status:l.status,title:l.title,className:`oui-chip px-2! tabular-nums ${l.status==="info"?Yu:""} ${n?Ju:""} ${l.mono?"font-mono!":""}`},i(l))))},tt=Xu;var Zu=({title:e,subtitle:a,pills:o,children:n,className:r="",bodyClass:s,actions:i,icon:l,iconTone:c,iconSpin:d=!1,overflow:p="hidden",glass:m=!1,flush:u=!1,fill:f=!1,state:x,...v})=>{!o&&a&&a.type===tt&&(o=a,a=null);let g=`${s!==void 0?s:u?"":"p-4"} ${f?"flex-1 min-h-0":""}`;return t("div",{...v,"data-oui-state":x||void 0,className:`panel ${m?"panel-glass":""} rounded-2xl ${p==="visible"?"overflow-visible":"overflow-hidden"} ${f?"h-full flex flex-col":""} ${r}`},(e||i||o)&&t("div",{className:"oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0 flex-1 basis-40"},l&&t(Je,{icon:l,tone:c,spin:d}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),(o||i)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0"},o&&t("div",{className:"flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0"},o),i&&t("div",{className:`flex flex-wrap items-center justify-end max-w-full ${o?"oui-head-actions gap-1.5":"gap-2"}`},i))),t("div",{className:g},n))},Xe="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",we=({label:e,value:a,mono:o=!0,tone:n,extra:r,truncate:s=!1,className:i="",state:l})=>t("div",{className:`${Xe} px-3 py-2 ${s?"min-w-0":""} ${i}`,"data-oui-state":l||void 0},t("div",{className:`text-xs text-gray-500 dark:text-gray-400 ${s?"truncate":""}`},e),t("div",{className:`text-sm ${o?"font-mono":"font-medium"} ${s?"truncate":"wrap-break-word"} ${n||"text-gray-900 dark:text-white"}`},s?t("span",{className:"font-semibold"},a):a,r&&t("span",{className:"ml-1.5 text-xs text-gray-500 dark:text-gray-400"},r)));var pe=Zu;var Qu=({items:e,value:a,onChange:o,className:n="",size:r="sm"})=>t("div",{role:"tablist",className:`oui-tabbar flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl ${n}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>o(s.id),className:`whitespace-nowrap ${r==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.icon&&t(L,{icon:s.icon,size:14,className:"inline-block -mt-0.5 mr-1.5 opacity-80"}),s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),bt=Qu;var Pe=16,Ot=12,Dt=8,ep=({W:e,H:a,t:o,h:n,x:r,flat:s})=>{let i=e+r;return[`M${Pe} 0H${e-Pe}A${Pe} ${Pe} 0 0 1 ${e} ${Pe}`,s?`V${o}`:`V${o-Dt}A${Dt} ${Dt} 0 0 0 ${e+Dt} ${o}`,`H${i-Ot}A${Ot} ${Ot} 0 0 1 ${i} ${o+Ot}V${o+n-Ot}A${Ot} ${Ot} 0 0 1 ${i-Ot} ${o+n}`,`H${e+Dt}A${Dt} ${Dt} 0 0 0 ${e} ${o+n+Dt}`,`V${a-Pe}A${Pe} ${Pe} 0 0 1 ${e-Pe} ${a}H${Pe}A${Pe} ${Pe} 0 0 1 0 ${a-Pe}V${Pe}A${Pe} ${Pe} 0 0 1 ${Pe} 0Z`].join("")},tp=(e,a,o)=>{let n=e.W+e.x,r=a?"":` transform="translate(${n} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${e.H}" viewBox="0 0 ${n} ${e.H}"><path${r} d="${ep(e)}" ${o}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},ap=({tabs:e=[],value:a,onChange:o,side:n="right",size:r="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:p=!1,bodyClass:m,className:u="",label:f="Views",children:x})=>{let v=U(null),g=U(null),S=n!=="left",y=r==="lg",$=e.find(I=>I.id===a)||e[0],N=d&&(s!==void 0?!!(s||c):!!($&&$.label)),[E,W]=k(null);Oe(()=>{let I=g.current&&g.current.querySelector('[role="tabpanel"]'),Z=N&&I?I.firstElementChild:null;if(!Z){W(null);return}let Q=()=>W(Z.offsetHeight);if(Q(),typeof ResizeObserver>"u")return;let D=new ResizeObserver(Q);return D.observe(Z),()=>D.disconnect()},[N,a]);let[V,ae]=k(null),M=$&&e[0]&&$.id===e[0].id;Oe(()=>{let I=g.current&&g.current.querySelector('[role="tabpanel"]');if(!I||!v.current)return;let Z=()=>{let D=v.current.querySelector('[aria-selected="true"]');if(!D||!v.current.offsetParent){ae(null);return}let R=I.getBoundingClientRect(),F=D.getBoundingClientRect();ae({W:Math.round(R.width),H:Math.round(R.height),t:Math.round(F.top-R.top),h:Math.round(F.height),x:(y?44:36)-2,flat:N&&M})};if(Z(),typeof ResizeObserver>"u")return;let Q=new ResizeObserver(Z);return Q.observe(I),Q.observe(v.current),()=>Q.disconnect()},[a,y,N,e.length]);let T=t("div",{ref:v,role:"tablist","aria-label":f,"aria-orientation":"vertical",onKeyDown:I=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(I.key)===-1)return;I.preventDefault();let Z=e.filter(F=>!F.disabled),Q=Z.findIndex(F=>F.id===a),D=Q;I.key==="ArrowDown"&&(D=(Q+1)%Z.length),I.key==="ArrowUp"&&(D=(Q-1+Z.length)%Z.length),I.key==="Home"&&(D=0),I.key==="End"&&(D=Z.length-1),o(Z[D].id);let R=v.current&&v.current.querySelector(`[data-tab="${Z[D].id}"]`);R&&R.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${y?"w-11":"w-9"} pb-6 ${N?"":"pt-6"} ${S?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:N?{paddingTop:`${E??60}px`}:void 0},e.map(I=>{let Z=I.id===$?.id,Q=I.count!=null&&I.count!==0;return t("button",{key:I.id,type:"button",role:"tab","data-tab":I.id,"aria-selected":Z,"aria-label":I.label,tabIndex:Z?0:-1,disabled:I.disabled,onClick:()=>o(I.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${S?"rounded-r-xl":"rounded-l-xl"} ${y?`${S?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${Z?`panel oui-sidetab-on ${y?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${y?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},Z&&!(N&&I.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-tl":"oui-curve-tr"}`}),Z&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-bl":"oui-curve-br"}`}),t(L,{icon:I.icon||"layers",size:16,className:`shrink-0 ${y?S?"rotate-90":"-rotate-90":""}`}),y&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${S?"":"rotate-180"}`},I.label),Q&&t("span",{className:`absolute -top-1 ${S?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${I.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},I.count>99?"99+":I.count),!Z&&!y&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${S?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},I.label,Q?` \xB7 ${I.count}`:""))}));return t("div",{className:u},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(bt,{size:"xs",value:a,onChange:o,items:e.map(I=>({id:I.id,label:I.label,count:I.count,disabled:I.disabled}))})),t("div",{ref:g,className:`relative isolate flex items-stretch ${V?"oui-has-shape":""}`},T,t(pe,{role:"tabpanel","aria-label":$?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${S?"order-1":"order-2"} ${V?`oui-tabbed ${S?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:V?{"--oui-x":`${V.x}px`,"--oui-shape":tp(V,S,'fill="#000"')}:void 0,glass:p,bodyClass:m,title:d?s!==void 0?s:$?.label:void 0,subtitle:d?s!==void 0?i:$?.subtitle:void 0,icon:d?s!==void 0?l:$?.icon:void 0,actions:d?c:void 0},x)))},Za=ap;var op=({tabs:e,value:a,onChange:o,children:n,className:r="",glass:s=!1})=>e.length===1?t(pe,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:r,glass:s},n):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${r}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>o(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(Je,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},n)),Sr=op;var hl={md:{track:"w-11 h-6",knob:"w-5 h-5",on:"translate-x-5"},sm:{track:"w-9 h-5",knob:"w-4 h-4",on:"translate-x-4"}},Ho=({checked:e,disabled:a,onChange:o,size:n="md",className:r="",...s})=>{let i=hl[n]||hl.md;return t("span",{className:`relative inline-flex shrink-0 ${r}`},t("input",{...s,type:"checkbox",role:"switch",className:`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${a?"cursor-not-allowed":"cursor-pointer"}`,checked:!!e,disabled:a,onChange:o}),t("span",{"aria-hidden":"true",className:`block ${i.track} rounded-full transition-colors duration-200 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${a?"opacity-50":""} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 left-0.5 ${i.knob} rounded-full bg-white shadow transition-transform duration-200 ${e?i.on:""} ${a?"opacity-80":""}`}))},np=({checked:e,onChange:a,disabled:o,label:n,size:r="md",className:s="",children:i})=>{let l=t(Ho,{size:r,checked:e,disabled:o,"aria-label":i?void 0:n,className:i?"":s,onChange:c=>{a&&a(c.currentTarget.checked)}});return i?t("label",{className:`inline-flex items-start gap-3 ${r==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${o?"cursor-default":"cursor-pointer"} ${s}`},l,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):l},_t=np;var rp=(e,a,o)=>o>a?Math.min(1,Math.max(0,(Number(e)-a)/(o-a))):0;function Qa({value:e,min:a=0,max:o=100,step:n=1,onInput:r,onChange:s,format:i=String,showValue:l=!0,ends:c=!1,disabled:d,className:p="",...m}){let u=rp(e,a,o),f=i(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${p}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":u}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:o,step:n,value:e,disabled:d,"aria-valuetext":f,onInput:x=>r&&r(Number(x.currentTarget.value)),onChange:x=>s&&s(Number(x.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},f)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,i(a)),t("span",null,i(o)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},f))}function Wo({items:e,value:a,onChange:o,names:n,disabled:r,className:s="",...i}){let l=e.length,c=Math.max(0,e.findIndex(y=>y.id===a)),d=l>1?c/(l-1):0,p=(n||(l<=5?"all":"value"))==="all",[m,u]=k(!1),f=U(null);Oe(()=>{let y=f.current;if(!y)return;let $=()=>{let E=[...y.children].map(V=>V.getBoundingClientRect()),W=!1;if(E.some(V=>V.width>0))for(let V=0;V+1<E.length;V++)E[V].right+8>E[V+1].left&&(W=!0);u(W)};$();let N=typeof ResizeObserver<"u"?new ResizeObserver($):null;return N&&N.observe(y),()=>N&&N.disconnect()},[p,l,e.map(y=>y.label).join(`
`)]);let x=p&&!m,v=y=>l>1?`calc(12px + (100% - 24px) * ${y/(l-1)})`:"12px",g=e[c]?e[c].label:"",S="calc((var(--oui-field-h, 28px) - 24px) / 2)";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${r?"opacity-50":""} ${s}`},t("div",{className:"relative flex-1 min-w-0",style:{"--p":d,paddingBlock:S}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((y,$)=>t("span",{key:y.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${$<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:v($)}}))),p&&t("div",{"aria-hidden":"true",ref:f,className:`relative ${x?"h-5 mt-1":"h-0 invisible"}`},e.map((y,$)=>t("span",{key:y.id,className:`absolute top-0 whitespace-nowrap text-xs ${$===0?"":$===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${$===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:$===0?"0":$===l-1?"100%":v($)}},y.label))),t("input",{...i,type:"range",className:"oui-slider-input peer absolute top-0 left-0.5",style:{width:"calc(100% - 4px)",height:x?"calc(var(--oui-field-h, 28px) + 24px)":"var(--oui-field-h, 28px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:r,"aria-valuetext":g,onInput:y=>{let $=e[Number(y.currentTarget.value)];$&&$.id!==a&&o&&o($.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))",top:`calc(${S} + 2px)`}})),!x&&t("span",{className:"shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white",style:{lineHeight:"var(--oui-field-h, 28px)"}},g))}var Mr=(e,a=!0,o="oneui_autorefresh")=>{let n=`${o}:${e}`,[r,s]=k(()=>{try{let l=localStorage.getItem(n);return l?l==="on":a}catch{return a}});return[r,l=>{s(l);try{localStorage.setItem(n,l?"on":"off")}catch{}}]},sp=({on:e,onChange:a,onRefresh:o,busy:n=!1,every:r,label:s="Auto-refresh",refreshLabel:i="Refresh",everyLabel:l=c=>`Updating every ${c}s`})=>t("div",{className:"flex items-center gap-2"},t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none",title:r?l(r):void 0},t(Ho,{checked:e,onChange:c=>a(c.currentTarget.checked)}),t("span",null,s)),o&&t(H,{variant:"secondary",icon:"refresh",spin:n,onClick:o,disabled:n},i)),Cr=sp;var ip=440,lp=620,qo=.42,cp=.5,eo=4,$r=8,dp=5,up={cpu:[49.5,36],igpu:[49.5,43],port:[20,98],slot:[38,69.5],nvme:[38,82.5],nvmeR:[61,82.5],ram:[93,38],sata:[77,107]};var pp={"":"bg-gray-500/10 text-gray-700 dark:text-gray-200",warn:"bg-amber-500/15 text-amber-700 dark:text-amber-400",bad:"bg-red-500/15 text-red-700 dark:text-red-400"},Ar=()=>t("svg",{viewBox:"0 0 120 120",className:"w-full h-full",fill:"none","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},t("g",{className:"text-gray-600 dark:text-gray-300",stroke:"currentColor"},t("path",{d:"M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35"}),t("rect",{x:"17",y:"19",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"29",width:"8",height:"20",rx:"0.6"}),t("rect",{x:"17",y:"53",width:"6",height:"6",rx:"0.6"}),t("rect",{x:"16",y:"94",width:"8",height:"8",rx:"0.6"}),t("rect",{x:"32",y:"22",width:"35",height:"35",rx:"3"}),t("rect",{x:"74",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"89",y:"27",width:"8",height:"40",rx:"1"}),t("rect",{x:"71",y:"104",width:"12",height:"6"})),t("g",{className:"text-blue-500",stroke:"currentColor"},t("rect",{x:"42",y:"32",width:"15",height:"15"}),t("path",{d:"M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4"}),t("rect",{x:"32",y:"66",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"79",width:"35",height:"7",rx:"1"}),t("rect",{x:"32",y:"92",width:"35",height:"7",rx:"1"}),t("circle",{cx:"88",cy:"88",r:"6.5"}),t("path",{d:"M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0"}))),vl=({cpu:e,graphics:a=[],cards:o=[],ports:n=[],nvme:r=[],memory:s,drives:i=[],more:l=d=>`and ${d} more`,onMore:c={}})=>{let d=(S,y,$,N)=>(S.length<=y?S:[...S.slice(0,y-1),{key:`${$}-more`,name:l(S.length-y+1),onClick:N}]).map(E=>({...E,at:$})),p=d(o,eo,"slot",c.cards),m=d(n,eo,"port",c.ports),u=(e?1:0)+a.length+p.length+m.length,f=Math.min(r.length,eo),x=u+f>dp&&1+Math.min(i.length,$r)+f<u+f,v=d(r,x?Math.max(eo,$r-i.length):eo,x?"nvmeR":"nvme",c.nvme),g=S=>S.filter(Boolean).map(y=>({...y,pills:(y.pills||[]).filter($=>$&&$.text)}));return{left:g([e&&{...e,key:"cpu",at:"cpu"},...a.map(S=>({...S,at:"igpu"})),...p,...x?[]:v,...m]),right:g([s&&{...s,key:"ram",at:"ram"},...x?v:[],...d(i,$r,"sata",c.drives)])}},wl=({p:e,big:a})=>t("span",{title:e.title,className:`px-1.5 py-px rounded-md ${a?"text-[11px] leading-4":"text-[10px] leading-[14px]"} font-medium tabular-nums whitespace-nowrap ${pp[e.tone||""]}`},e.text),mp=({part:e,side:a,big:o})=>{let n=e.onClick?"button":"div",r=a==="left";return t(n,{type:e.onClick?"button":void 0,onClick:e.onClick,title:[e.name,e.title].filter(Boolean).join(" \xB7 "),"data-at":e.at,className:`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${r?"items-end text-right self-end":"items-start text-left self-start"}`},t("span",{className:`max-w-full ${o?"line-clamp-2 break-words text-[13px] leading-5":"block truncate text-[11px] leading-4"} font-medium text-gray-900 dark:text-white`},e.type||e.name),e.pills.length>0&&t("span",{className:`flex flex-wrap gap-1 ${r?"justify-end":""}`},e.pills.map(s=>t(wl,{key:s.text,p:s,big:o}))))},yl=({className:e="",...a})=>{let{left:o,right:n}=vl(a);return t("ul",{className:`oui-board-list min-w-0 divide-y divide-gray-200/70 dark:divide-white/[0.07] ${e}`},[...o,...n].map(r=>{let s=r.onClick?"button":"div";return t("li",{key:`${r.at}-${r.key}`},t(s,{type:r.onClick?"button":void 0,onClick:r.onClick,title:[r.name,r.title].filter(Boolean).join(" \xB7 "),className:"w-full flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-left"},t("span",{className:"min-w-0 text-[13px] leading-5 font-medium text-gray-900 dark:text-white wrap-anywhere"},r.type||r.name),r.pills.length>0&&t("span",{className:"ml-auto flex flex-wrap justify-end gap-1"},r.pills.map(i=>t(wl,{key:i.text,p:i,big:!0})))))}))},xl=({parts:e,side:a,big:o})=>{let n=[];return e.forEach(r=>{let s=n[n.length-1];s&&s[0].at===r.at?s.push(r):n.push([r])}),t("div",{className:"flex flex-col justify-between gap-3 min-w-0 py-1"},n.map(r=>t("div",{key:r[0].at,className:"flex flex-col gap-1.5 min-w-0"},r.map(s=>t(mp,{key:s.key,part:s,side:a,big:o})))))},gp=(e,a,o,n)=>{let r=e.getBoundingClientRect(),s=a.getBoundingClientRect();if(!r.width||!s.width)return[];let i={};return e.querySelectorAll(".oui-board-item").forEach(l=>{let c=l.getBoundingClientRect(),d=c.left<s.left;(i[l.dataset.at]||(i[l.dataset.at]={left:d,rows:[]})).rows.push({x:(d?c.right+6:c.left-6)-r.left,y:c.top+(n?10:8)-r.top})}),Object.keys(i).map(l=>{let{left:c,rows:d}=i[l],p=c?s.left-r.left-4:s.right-r.left+4,m=d.map(y=>y.y),u=Math.min(...m),f=Math.max(...m),x=s.left-r.left+o[l][0]/120*s.width,v=s.top-r.top+o[l][1]/120*s.height,g=Math.min(f,Math.max(u,v)),S=d.map(y=>`M${y.x.toFixed(1)} ${y.y.toFixed(1)}H${p.toFixed(1)}`).join("")+(f>u?`M${p.toFixed(1)} ${u.toFixed(1)}V${f.toFixed(1)}`:"")+`M${p.toFixed(1)} ${g.toFixed(1)}L${x.toFixed(1)} ${v.toFixed(1)}`;return{at:l,d:S,tx:x,ty:v}})},fp=({onWide:e,drawing:a,at:o,lineClass:n="text-blue-500 dark:text-blue-400",large:r,list:s,children:i,...l})=>{let c=U(null),d=U(null),[p,m]=k(!1),[u,f]=k(!1),[x,v]=k(qo),[g,S]=k([]);j(()=>{e&&e(p)},[p]);let y=()=>{let N=c.current;if(!N)return;let E=N.clientWidth>=ip,W=!!r&&N.clientWidth>=lp;m(E),f(W),W&&v(Math.round(Math.min(cp,Math.max(qo,N.clientHeight/N.clientWidth))*200)/200);let V=E&&d.current?gp(N,d.current,{...up,...o},W):[];S(ae=>JSON.stringify(ae)===JSON.stringify(V)?ae:V)};Oe(y),j(()=>{if(typeof ResizeObserver>"u")return window.addEventListener("resize",y),()=>window.removeEventListener("resize",y);let N=new ResizeObserver(()=>requestAnimationFrame(y));return N.observe(c.current),()=>N.disconnect()},[]);let $=p?vl(l):null;return s&&!p?t("div",{ref:c},t("div",{ref:d,className:"group/pic relative w-full max-w-56 aspect-square mx-auto"},t("div",{className:"absolute inset-0"},a||t(Ar,null)),i),t(yl,{...l,className:"mt-3"})):t("div",{ref:c,style:p&&u?{gridTemplateColumns:`minmax(0,1fr) minmax(15rem,${x*100}%) minmax(0,1fr)`}:void 0,className:p?`relative h-full grid content-center ${u?"":"grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)]"} gap-x-7`:"absolute inset-0"},p&&t(xl,{parts:$.left,side:"left",big:u}),t("div",{ref:d,style:p&&u&&x>qo?{marginBlock:`${(qo/x-1)*50}%`}:void 0,className:`group/pic ${p?"relative w-full aspect-square self-center":"absolute inset-0"}`},t("div",{className:"absolute inset-0"},a||t(Ar,null)),i),p&&t(xl,{parts:$.right,side:"right",big:u}),p&&t("svg",{className:`absolute inset-0 w-full h-full pointer-events-none ${n}`,fill:"none",stroke:"currentColor","stroke-width":"1.25","stroke-linejoin":"round","aria-hidden":"true"},g.map(N=>t("g",{key:N.at},t("path",{d:N.d,opacity:"0.75"}),t("circle",{cx:N.tx,cy:N.ty,r:"3",fill:"currentColor",stroke:"none"})))))},Tr=fp;var Nl=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",Er=22,kl=2*Math.PI*Er,bp=e=>`${e}%`,hp=({pct:e,label:a,value:o,sub:n,title:r,tone:s,size:i=56,format:l=bp})=>{let c=e!=null&&!Number.isNaN(Number(e)),d=c?Math.max(0,Math.min(100,Number(e))):0,p=o!==void 0?o:c?l(Math.round(Number(e))):"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:r},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:Er,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&t("circle",{cx:"28",cy:"28",r:Er,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":kl,"stroke-dashoffset":kl*(1-d/100),className:`${s||Nl(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=88?"text-lg font-bold":i>=64?"text-xs":"text-[11px]"}`},p)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),n&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},n))},at=hp;var _l={ok:"text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40",warning:"text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40",error:"text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40",off:"text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5",unknown:"text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10"},xa={ok:"bg-green-600",warning:"bg-amber-500",error:"bg-red-500",off:"bg-gray-300 dark:bg-white/15",unknown:"bg-gray-300 dark:bg-white/20"},Lr={ok:"check",warning:"warning",error:"close"},xp=({points:e,label:a,size:o,className:n})=>t("ol",{"aria-label":a,className:`flex items-start justify-center w-full min-w-0 ${n}`},e.map((r,s)=>{let i=r.onClick?"button":"span",l=r.state==="error"||r.state==="warning";return t(w,{key:r.id},s>0&&t("li",{"aria-hidden":"true","data-line":r.line||r.state,className:"flex-1 min-w-4 max-w-36 text-center",style:{paddingTop:`${o/2-9}px`}},t("span",{className:"h-[18px] flex items-center"},t("span",{className:`h-0.5 w-full rounded-full ${xa[r.line||r.state]||xa.unknown}`})),r.note&&t("span",{className:"block text-[11px] -mx-5 text-gray-500 dark:text-gray-400 whitespace-nowrap"},r.note)),t("li",{"data-point":r.id,"data-state":r.state,className:"w-[78px] @sm:w-[92px]",style:{minWidth:`${o+12}px`}},t(i,{type:r.onClick?"button":void 0,onClick:r.onClick,title:r.says,className:"group/pt w-full flex flex-col items-center text-center rounded-xl"},t("span",{style:{width:`${o}px`,height:`${o}px`},className:`relative rounded-2xl grid place-items-center transition-colors ${r.self?"bg-blue-500 text-onaccent":`bg-gray-100 dark:bg-white/[0.07] ${r.state==="off"||r.state==="unknown"?"text-gray-400 dark:text-gray-500":"text-gray-700 dark:text-gray-200"}`} ${r.onClick&&!r.self?"group-hover/pt:bg-gray-200 dark:group-hover/pt:bg-white/[0.12]":""}`},t(L,{icon:r.icon,size:Math.round(o*.46)}),l&&t("span",{className:`absolute -top-1.5 -right-1.5 grid place-items-center w-[18px] h-[18px] rounded-full text-white ${xa[r.state]}`},t(L,{icon:Lr[r.state],size:11}))),t("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white max-w-full line-clamp-2 break-words"},r.label),r.detail&&t("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere tabular-nums"},r.detail),r.says&&t("span",{className:"sr-only"},r.says))))})),vp=({points:e,label:a,large:o,size:n=48,className:r=""})=>o?t(xp,{points:e,label:a,size:n,className:r}):t("ol",{"aria-label":a,className:`flex items-start w-full min-w-0 ${r}`},e.map((s,i)=>t(w,{key:s.id},i>0&&t("li",{"aria-hidden":"true",className:"flex-1 min-w-3 mt-[13px] flex items-center"},t("span",{className:`h-0.5 w-full rounded-full ${xa[s.line||s.state]||xa.unknown}`})),t("li",{"data-point":s.id,"data-state":s.state,title:s.says,className:"flex flex-col items-center text-center min-w-0 max-w-[40%] px-1"},t("span",{className:`relative grid place-items-center w-7 h-7 rounded-full ${_l[s.state]||_l.unknown}`},t(L,{icon:s.icon,size:15}),Lr[s.state]&&t("span",{className:`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${xa[s.state]}`},t(L,{icon:Lr[s.state],size:9}))),t("span",{className:"mt-1 text-xs font-medium text-gray-900 dark:text-gray-100 max-w-full truncate"},s.label),s.detail&&t("span",{className:"text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere"},s.detail),s.says&&t("span",{className:"sr-only"},s.says))))),Go=vp;var Sl={ok:"text-blue-500",busy:"text-blue-500",unknown:"text-blue-500",warning:"text-amber-500",error:"text-red-500",off:"text-gray-400 dark:text-gray-500"},wp={ok:["bg-green-600 text-white","check"],warning:["bg-amber-500 text-white","warning"],error:["bg-red-500 text-white","warning"],busy:["bg-blue-600 text-onaccent","refresh"]},Pt=({kind:e="hdd",state:a="unknown",free:o=!1,width:n=54,className:r=""})=>{let s=!o||a==="warning"||a==="error"?wp[a]:null;return t("span",{"data-drive":e,"data-state":a,"aria-hidden":"true",className:`relative inline-block shrink-0 ${r}`},t("svg",{width:n,height:n*80/54,viewBox:"0 0 54 80",fill:"none",stroke:"currentColor","stroke-width":"2",className:`block ${o&&!s?"text-gray-400 dark:text-gray-500":Sl[a]||Sl.unknown}`},t("rect",{x:"1.5",y:"1.5",width:"51",height:"77",rx:"6",fill:"currentColor","fill-opacity":o?0:.13,"stroke-dasharray":o?"5 4":void 0}),e==="hdd"?t("g",null,t("circle",{cx:"27",cy:"29",r:"18"}),t("circle",{cx:"27",cy:"29",r:"4.5",fill:"currentColor"}),t("path",{d:"M41 62L30 34","stroke-width":"3","stroke-linecap":"round"}),t("circle",{cx:"42",cy:"65",r:"4"})):t("g",null,t("rect",{x:"13",y:"13",width:"28",height:"18",rx:"2.5"}),t("rect",{x:"13",y:"38",width:"28",height:"18",rx:"2.5"}),t("path",{d:"M15 68h24","stroke-width":"3","stroke-dasharray":"3 3"}))),s&&t("span",{className:`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full grid place-items-center ${s[0]}`},t(L,{icon:s[1],size:12})))},yp={bad:"text-red-600 dark:text-red-400 font-medium",warn:"text-amber-700 dark:text-amber-400 font-medium"},va=({kind:e,state:a,free:o,name:n,lines:r=[],says:s,title:i,selected:l=!1,onClick:c,onContextMenu:d,className:p=""})=>t(c?"button":"div",{...c?{type:"button",onClick:c,"aria-expanded":l}:{},onContextMenu:d,title:i||s,className:`grow basis-[4.75rem] max-w-[5.75rem] min-w-0 rounded-xl px-1 py-2 flex flex-col items-center text-center ${l?"bg-blue-50 dark:bg-white/10":""} ${c?"cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500":""} ${p}`},t(Pt,{kind:e,state:a,free:o}),t("span",{className:"mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white w-full line-clamp-2 wrap-anywhere"},n),r.filter(Boolean).map((u,f)=>t("span",{key:f,className:`text-[11px] leading-snug w-full truncate ${yp[u.tone]||"text-gray-500 dark:text-gray-400"}`},u.text||u)),s&&t("span",{className:"sr-only"},s)),Or=({children:e,label:a,className:o=""})=>t("div",{role:"group","aria-label":a,className:`flex flex-wrap gap-y-1 ${o}`},e);var kp=2e3,Ml={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl",full:"max-w-[min(96vw,110rem)]"},to=[],Np=()=>{let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}};var Vo=0,Ko=null,_p=()=>(Vo||(Ko=Np()),Vo+=1,()=>{Vo-=1,!Vo&&Ko&&(Ko(),Ko=null)}),Sp='canvas, .xterm, [contenteditable="true"], [data-own-escape]',Mp=({isOpen:e,onClose:a,title:o,children:n,message:r,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:p="primary",confirmIcon:m="check",confirmDisabled:u=!1,headerExtra:f,headerBelow:x=!1,hideClose:v=!1,scrollBody:g=!0,type:S,iconSize:y,cancelLabel:$="Cancel",closeLabel:N="Close",successLabel:E="Success"})=>{let W=S==="success",V=U(!1),[ae,M]=k(!1),G=U(a);G.current=a,j(()=>{if(!e)return;let D={};to.push(D);let R=_p(),F=X=>{if(X.key!=="Escape"||X.defaultPrevented||to[to.length-1]!==D||V.current)return;let me=X.composedPath&&X.composedPath()[0]||X.target;me&&me.closest&&me.closest(Sp)||[...document.querySelectorAll('[role="menu"]')].some(K=>K.getClientRects().length>0)||(X.preventDefault(),G.current&&G.current())};return window.addEventListener("keydown",F),()=>{window.removeEventListener("keydown",F),to.splice(to.indexOf(D),1),R(),V.current=!1,M(!1)}},[e]),j(()=>{if(!e||!W||!a)return;let D=setTimeout(a,kp);return()=>clearTimeout(D)},[e,W,a]);let T=D=>{if(V.current||u||!c)return;let R;V.current=!0;try{R=c(D)}catch(F){throw V.current=!1,F}if(R&&typeof R.then=="function"){M(!0);let F=()=>{V.current=!1,M(!1)};Promise.resolve(R).finally(F)}else V.current=!1};if(!e)return null;let Z=i===!1||!l?null:i||(c?t(w,null,t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:y},$),t(H,{onClick:T,variant:p,icon:m,iconSize:y,disabled:ae||u},d)):t(H,{onClick:a,variant:"secondary",icon:"close",iconSize:y},N)),Q=W?t("div",{className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center",onClick:D=>D.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(L,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},o||E),(r||n)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},r||n)):t("div",{className:`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${Ml[s]||Ml.md} max-sm:max-w-none w-full ${x?"sm:max-h-[calc(100dvh-1.5rem)]":""}`,onClick:D=>D.stopPropagation()},t("div",{className:"flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0"},t("h2",{className:`text-base font-semibold text-gray-900 dark:text-white ${f?x?"min-w-0 max-sm:flex-1 sm:shrink-0 sm:whitespace-nowrap":"shrink-0 whitespace-nowrap":"min-w-0 flex-1"}`},o),f&&t("div",{className:`flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0 ${x?"max-sm:order-last max-sm:w-full":""}`},f),!v&&t("button",{type:"button",onClick:a,className:"shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":N},t(L,{icon:"close",size:20}))),t("div",{className:g?`${x?"min-h-0 ":""}px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible`:"px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto"},n||r&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},r)),Z&&t("div",{className:"flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},Z));return t(zo.Provider,{value:!1},t("div",{className:"fixed inset-0 m-0! z-50 overflow-y-auto scrollbar-thin animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none",role:"dialog","aria-modal":"true","aria-label":typeof o=="string"?o:void 0,"data-modal":!0},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:a}),t("div",{className:`flex min-h-full items-center justify-center box-border ${W?"p-3":"p-0 sm:p-3"}`},Q)))},Re=Mp;var Cl=({steps:e,at:a,reach:o=a,onGo:n,count:r=(l,c)=>`${l} of ${c}`,label:s="Steps",className:i=""})=>t("nav",{"aria-label":s,className:`text-xs ${i}`},t("ol",{className:"flex items-center gap-2"},e.map((l,c)=>{let d=c===a,p=!d&&c<=o&&!!n,m=t(w,null,t("span",{className:`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold ${d?"bg-blue-500 text-onaccent":c<a?"bg-green-600 text-white":"bg-gray-200 dark:bg-white/10"}`},c<a?t(L,{icon:"check",size:12}):c+1),t("span",{className:"whitespace-nowrap"},l.label)),u=`flex items-center gap-1.5 ${d?"text-gray-900 dark:text-white font-semibold":"text-gray-500 dark:text-gray-400"}`;return t("li",{key:l.id,"aria-current":d?"step":void 0,className:`flex items-center gap-2 ${d?"":"max-sm:hidden"}`},p?t("button",{type:"button",onClick:()=>n(c),className:`${u} rounded-lg px-1 -mx-1 py-0.5 cursor-pointer hover:text-gray-900 dark:hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},m):t("span",{className:u},m),c<e.length-1&&t("span",{className:"w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden","aria-hidden":"true"}))}),t("li",{className:"sm:hidden ml-auto text-gray-500 dark:text-gray-400"},r(a+1,e.length)))),Cp={next:"Next",back:"Back",cancel:"Cancel",close:"Close",steps:"Steps"},$p=({isOpen:e,onClose:a,title:o,size:n="xl",steps:r,step:s,onStep:i,onFinish:l,finishLabel:c="Create",finishIcon:d="check",finishVariant:p="primary",info:m,error:u,busy:f=!1,fast:x,iconSize:v=16,words:g={},headerExtra:S,children:y})=>{let $={...Cp,...g},N=Math.max(0,Math.min(s,r.length-1)),E=N===r.length-1,[W,V]=k(!1),[ae,M]=k(!1),[G,T]=k(N),I=U(null),Z=U(-1),Q=f||ae,D=r.findIndex(P=>P.problem),R=Math.min(G,D===-1?r.length-1:D);j(()=>{e||(Z.current=-1,T(0),V(!1))},[e]),j(()=>{if(e&&(V(!1),T(P=>Math.max(P,N)),Z.current!==N&&I.current)){let P=Z.current===-1;Z.current=N,((P&&window.matchMedia&&!window.matchMedia("(pointer: coarse)").matches?I.current.querySelector('input[type="text"], input:not([type])'):null)||I.current).focus({preventScroll:!0});let be=I.current.parentElement;for(;be&&be.scrollHeight<=be.clientHeight;)be=be.parentElement;be&&!P&&(be.scrollTop=0)}},[e,N]);let F=P=>{Q||i(P)},X=()=>{if(Q)return;if(r[N].problem){V(!0);return}if(!E){i(N+1);return}let P=l();return P&&typeof P.then=="function"&&(M(!0),Promise.resolve(P).finally(()=>M(!1))),P},me=P=>{P.key!=="Enter"||P.defaultPrevented||P.isComposing||P.ctrlKey||P.altKey||P.metaKey||P.target.closest('textarea, button, a, select, summary, [contenteditable="true"], [data-own-enter]')||E&&p==="danger"||(P.preventDefault(),X())},K=W&&r[N].problem||u;return t(Re,{isOpen:e,onClose:()=>{Q||a()},title:o,size:n,closeLabel:$.close,headerBelow:!0,headerExtra:t(w,null,t(Cl,{steps:r,at:N,reach:R,onGo:F,count:$.count,label:$.steps,className:"max-sm:grow"}),S),footer:t("div",{className:"w-full min-w-0"},K&&t("p",{role:"alert",className:"mb-2 text-sm text-red-600 dark:text-red-400"},K),t("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5 w-full"},m&&t("div",{className:"max-lg:w-full lg:order-2 lg:flex-1 min-w-0"},m),t(H,{className:"lg:order-1",variant:"secondary",icon:N?"chevronLeft":"close",iconSize:v,disabled:Q,onClick:()=>N?F(N-1):a()},N?$.back:$.cancel),t("div",{className:"ml-auto lg:order-3 flex flex-wrap justify-end gap-2"},x,E?t(H,{key:"finish",variant:p,icon:d,iconSize:v,disabled:Q,onClick:X},c):t(H,{key:"next",variant:"primary",icon:"chevronRight",iconSize:v,disabled:Q,onClick:X},$.next))))},t("div",{ref:I,tabIndex:-1,role:"group","aria-label":r[N].label,onKeyDown:me,className:"outline-hidden @container/step"},y))},Dr=({rows:e,onEdit:a,editLabel:o="Change",className:n=""})=>t("dl",{className:`rounded-xl bg-gray-100/80 dark:bg-white/5 px-3 divide-y divide-gray-200 dark:divide-white/10 ${n}`},e.filter(Boolean).map(r=>t("div",{key:r.label,className:"flex items-center gap-3 py-2 text-sm"},t("dt",{className:"w-32 max-sm:w-24 shrink-0 text-gray-500 dark:text-gray-400"},r.label),t("dd",{className:"min-w-0 flex-1 text-gray-900 dark:text-white wrap-anywhere"},r.value),a&&r.step!==void 0&&t(H,{size:"sm",variant:"secondary",icon:"edit",iconOnly:!0,"aria-label":`${o}: ${r.label}`,title:`${o}: ${r.label}`,onClick:()=>a(r.step)},o)))),Pr=$p;var Al=it(null),$l=0,Tl=e=>{let a=U(null);return a.current||($l+=1,a.current=`${e}${$l}`),a.current},Yo=({label:e,note:a,hideLabel:o,value:n,onChange:r,multiple:s=!1,min:i,name:l,disabled:c,className:d="",children:p})=>{let m=Tl("oui-choice-"),u=(f,x)=>{if(!s){r(f);return}let v=n||[];r(x?[...v.filter(g=>g!==f),f]:v.filter(g=>g!==f))};return t("div",{role:s?"group":"radiogroup","aria-labelledby":e?`${m}-l`:void 0,className:`min-w-0 ${d}`},e&&t("div",{className:o?"sr-only":"flex flex-wrap items-baseline justify-between gap-x-3 mb-2"},t("h3",{id:`${m}-l`,className:"text-sm font-semibold text-gray-900 dark:text-white"},e),a&&t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},a)),t(Al.Provider,{value:{name:l||m,value:n,pick:u,multiple:s,disabled:c}},t("div",{className:`grid ${i?"gap-2.5":"gap-2"}`,style:i?{gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, ${i}px), 1fr))`}:void 0},p)))},Ap="border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20",Tp="border-transparent bg-gray-100/80 dark:bg-white/5",wa={good:"text-green-700 dark:text-green-400",warn:"text-amber-700 dark:text-amber-400",bad:"text-red-600 dark:text-red-400",quiet:"text-gray-500 dark:text-gray-400",plain:"text-gray-900 dark:text-white"},El=({pros:e=[],cons:a=[],goodLabel:o="Good",badLabel:n="Costs",className:r=""})=>t("dl",{className:`text-xs text-gray-600 dark:text-gray-300 space-y-1 ${r}`},[[o,e,wa.good],[n,a,wa.warn]].map(([s,i,l])=>i.filter(Boolean).length>0&&t("div",{key:s,className:"flex gap-2"},t("dt",{className:`shrink-0 font-semibold ${l}`},s),t("dd",{className:"min-w-0 space-y-0.5"},i.filter(Boolean).map((c,d)=>t("div",{key:d},c)))))),Ep=({value:e,title:a,term:o,text:n,picture:r,facts:s=[],badge:i,pros:l,cons:c,goodLabel:d,badLabel:p,disabled:m=!1,reason:u,row:f=!1,tip:x,className:v="",children:g})=>{let S=Et(Al),y=Tl("oui-card-"),$=S.multiple?(S.value||[]).includes(e):S.value===e,N=m||S.disabled,E=i&&t(tt,{small:!0,items:[{label:i,status:"info"}]}),W=s.filter(Boolean),V=$&&((l||[]).length>0||(c||[]).length>0||g),ae=[n&&`${y}-t`,m&&u&&`${y}-r`].filter(Boolean).join(" ")||void 0;return t("label",{"data-choice":e,title:x,className:`@container/card relative block min-w-0 p-3 rounded-xl border transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 ${$?Ap:Tp} ${N?"cursor-not-allowed":`cursor-pointer ${$?"":"hover:bg-gray-200/70 dark:hover:bg-white/10"}`} ${v}`},t("input",{type:S.multiple?"checkbox":"radio",name:S.name,value:e,checked:$,disabled:N,"aria-labelledby":`${y}-n`,"aria-describedby":ae,onChange:M=>S.pick(e,M.currentTarget.checked),className:"sr-only!"}),f?t("div",{className:m?"opacity-50":""},t("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2.5"},t("div",{className:"w-[7.5rem] shrink-0 flex items-center"},r),t("div",{className:"min-w-0 flex-1 basis-28"},t("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},t("span",{id:`${y}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,o&&t("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",o,")")),E),n&&t("div",{id:`${y}-t`,className:"text-xs text-gray-600 dark:text-gray-300"},n)),W.length>0&&t("div",{className:"grid gap-x-3 gap-y-2 w-full justify-between grid-cols-[var(--narrow)] @min-[34rem]/card:w-auto @min-[34rem]/card:gap-x-4 @min-[34rem]/card:grid-cols-[var(--wide)]",style:{"--narrow":`repeat(${W.length}, auto)`,"--wide":W.map(M=>M.width||"auto").join(" ")}},W.map(M=>t("div",{key:M.label,className:"min-w-0",title:M.title},t("div",{className:"text-[11px] text-gray-500 dark:text-gray-400"},M.label),t("div",{className:`text-sm font-medium ${wa[M.tone]||wa.plain}`},M.value)))),m&&u&&!W.length&&t("div",{id:`${y}-r`,className:"text-xs text-gray-900 dark:text-white"},u))):t("div",{className:m?"opacity-50":""},t("div",{className:"flex items-center gap-3 @max-[17rem]/card:block"},r&&t("div",{className:"shrink-0 -ml-1"},r),t("div",{className:"min-w-0 flex-1 @max-[17rem]/card:mt-2"},t("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5"},t("span",{id:`${y}-n`,className:"text-sm font-semibold text-gray-900 dark:text-white"},a,o&&t("span",{className:"font-normal text-xs text-gray-500 dark:text-gray-400"}," (",o,")")),E),n&&t("div",{id:`${y}-t`,className:"text-xs text-gray-600 dark:text-gray-300 mt-0.5"},n))),W.length>0&&t("div",{className:"mt-3 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-1.5"},W.map(M=>t("div",{key:M.label,className:"flex items-start justify-between gap-2 text-xs",title:M.title},t("span",{className:"text-gray-500 dark:text-gray-400"},M.label),t("span",{className:`font-medium text-right ${wa[M.tone]||wa.plain}`},M.value))))),m&&u&&!(f&&!W.length)&&t("div",{id:`${y}-r`,className:"mt-1.5 text-xs text-gray-600 dark:text-gray-300"},u),V&&t("div",{className:"mt-2.5 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-2"},t(El,{pros:l,cons:c,goodLabel:d,badLabel:p}),g))},Jo=Ep;var je="text-blue-500",Rt="text-green-600 dark:text-green-500",ao="text-gray-400 dark:text-gray-500",Lp="text-[rgb(var(--accent-safe,22_163_74))]",Br="bg-[rgb(var(--accent-safe,22_163_74))]",re=({x:e,y:a,w:o,h:n,r=3.5,o:s=.2,c:i=je,dash:l})=>t("rect",{x:e,y:a,width:o,height:n,rx:r,fill:"currentColor","fill-opacity":s,stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":l,className:i}),le=({d:e,c:a=je,w:o=1.8,dash:n,o:r})=>t("path",{d:e,stroke:"currentColor","stroke-width":o,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":n,opacity:r,className:a}),Rr=({x:e,y:a,c:o=je,o:n=.2})=>t("g",null,t(re,{x:e,y:a,w:18,h:12,r:2,c:o,o:n}),t(le,{d:`M${e+9} ${a+12}v3M${e+5} ${a+15.5}h8`,c:o})),Ll=({x:e,y:a,c:o=je})=>t("g",null,t(re,{x:e,y:a,w:20,h:8,r:2,c:o}),t(le,{d:`M${e+4} ${a}v-6M${e+16} ${a}v-6`,c:o}),t(le,{d:`M${e+4} ${a+4}h2M${e+9} ${a+4}h2`,c:o})),Ol=({x:e,y:a,r:o=8,c:n=je})=>t("g",{className:n,stroke:"currentColor","stroke-width":"1.6"},t("circle",{cx:e,cy:a,r:o,fill:"currentColor","fill-opacity":".2"}),t("path",{d:`M${e-o} ${a}h${o*2}`}),t("ellipse",{cx:e,cy:a,rx:o*.45,ry:o})),Ir=({x:e,y:a,w:o=24,c:n=je,o:r=.2})=>t("path",{d:`M${e} ${a+3}a2.5 2.5 0 0 1 2.5-2.5h${o*.28}l3 3h${o*.72-8}a2.5 2.5 0 0 1 2.5 2.5v${o*.5}a2.5 2.5 0 0 1-2.5 2.5h-${o-5}a2.5 2.5 0 0 1-2.5-2.5z`,fill:"currentColor","fill-opacity":r,stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:n}),Dl=({x:e,y:a,s:o=1,c:n=Rt})=>t("g",{className:n,transform:`translate(${e} ${a}) scale(${o})`},t("path",{d:"M13 0l13 4.6v9.6c0 8.6-5.4 15-13 18.8C5.4 29.2 0 22.8 0 14.2V4.6z",fill:"currentColor","fill-opacity":".2",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round"}),t("path",{d:"M7.5 16l4 4 7.5-8",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"})),Op=e=>[0,1].map(a=>[0,1].map(o=>t(re,{key:`${a}${o}`,x:10+a*18,y:9+o*18,w:15,h:15,c:a&&o&&e?e:je}))),Pl={blocks:()=>t("g",{transform:"translate(6 0)"},[0,1,2].map(e=>[0,1].map(a=>t(re,{key:`${e}${a}`,x:8+e*18,y:9+a*18,w:15,h:15})))),fast:()=>t("g",null,t(re,{x:22,y:8,w:54,h:15,o:.3}),t(re,{x:22,y:29,w:40,h:15,o:.3}),t(le,{d:"M6 12h10M10 19h6M6 33h10M10 40h6",o:".6"})),layers:()=>t("g",null,t(re,{x:34,y:5,w:34,h:26,o:.08}),t(re,{x:26,y:12,w:34,h:26,o:.14}),t(re,{x:18,y:19,w:34,h:27,o:.3}),t(le,{d:"M28 32.5a7 7 0 1 0 14 0a7 7 0 1 0-14 0M35 28.5v4l2.8 1.8"})),guarded:()=>t("g",null,Op(Rt),t(Dl,{x:49,y:9})),bridge:()=>t("g",null,t(Ll,{x:32,y:11,c:ao}),t(le,{d:"M42 19v9M14 28h56M14 28v4M42 28v4M70 28v4"}),t(Rr,{x:5,y:32,c:ao,o:.1}),t(Rr,{x:33,y:32}),t(Rr,{x:61,y:32})),nat:()=>t("g",null,t(Ol,{x:12,y:26}),t(le,{d:"M22 26h8"}),t(re,{x:30,y:16,w:16,h:20}),t(le,{d:"M34 21h8M34 26h8"}),t(le,{d:"M46 26h8M54 14v24M54 14h5M54 38h5"}),t(re,{x:59,y:8,w:20,h:12,r:2}),t(re,{x:59,y:32,w:20,h:12,r:2})),isolated:()=>t("g",null,t("rect",{x:"12",y:"6",width:"60",height:"40",rx:"8",stroke:"currentColor","stroke-width":"1.6","stroke-dasharray":"4 3",className:Rt}),t(re,{x:19,y:19,w:16,h:12,r:2}),t(re,{x:49,y:19,w:16,h:12,r:2}),t(le,{d:"M35 25h14"})),vlan:()=>t("g",null,t(le,{d:"M6 14h72",c:ao,w:2.4}),t(le,{d:"M6 26h72",w:2.4}),t(le,{d:"M6 38h72",c:Rt,w:2.4}),t(re,{x:24,y:6,w:12,h:40,r:3,o:.15,c:ao}),t("circle",{cx:"58",cy:"26",r:"5",fill:"currentColor",className:je})),bond:()=>t("g",null,t(re,{x:6,y:16,w:18,h:20}),t(re,{x:60,y:16,w:18,h:20,c:ao}),t(le,{d:"M24 21h36",w:2.4}),t(le,{d:"M24 31h36",c:Rt,w:2.4,dash:"5 4"})),containers:()=>t("g",null,t(re,{x:12,y:28,w:17,h:15,r:2}),t(re,{x:33,y:28,w:17,h:15,r:2}),t(re,{x:54,y:28,w:17,h:15,r:2}),t(re,{x:33,y:9,w:17,h:15,r:2,o:.35}),t(le,{d:"M17 32v7M20.5 32v7M24 32v7M38 32v7M41.5 32v7M45 32v7M59 32v7M62.5 32v7M66 32v7M38 13v7M41.5 13v7M45 13v7",w:1.2})),windows:()=>t("g",null,t(re,{x:14,y:7,w:56,h:38,r:4,o:.08}),t(le,{d:"M14 15h56"}),t(re,{x:21,y:21,w:24,h:17,r:2.5,o:.3}),t(re,{x:50,y:21,w:13,h:17,r:2.5}),t(le,{d:"M60 11h1M65 11h1"})),oldscreen:()=>t("g",null,t(re,{x:20,y:5,w:44,h:32,r:4}),t(re,{x:26,y:10,w:32,h:21,r:2,o:.08}),t(le,{d:"M34 37l-3 8h22l-3-8"})),rack:()=>t("g",null,[6,20,34].map(e=>t("g",{key:e},t(re,{x:16,y:e,w:52,h:11,r:2.5}),t(le,{d:`M22 ${e+5.5}h10`}),t("circle",{cx:"61",cy:e+5.5,r:"1.7",fill:"currentColor",className:Rt})))),prompt:()=>t("g",null,t(re,{x:14,y:7,w:56,h:38,r:4,o:.12}),t(le,{d:"M24 18l8 7-8 7M37 33h14",w:2.2})),blank:()=>t("g",null,t(re,{x:18,y:7,w:48,h:30,r:4,o:.08,dash:"5 4"}),t(le,{d:"M42 37v7M33 45h18"}),t(le,{d:"M37.5 18.5a4.5 4.5 0 1 1 6.5 4q-2 1-2 3M42 29.5v.1",w:2})),folders:()=>t("g",null,t(Ir,{x:12,y:7,w:32,o:.1}),t(Ir,{x:24,y:17,w:38,o:.3})),computer:()=>t("g",null,t(re,{x:12,y:8,w:38,h:25,r:3}),t(le,{d:"M31 33v7M22 41h18"}),t(le,{d:"M55 21h16M66 16l5 5-5 5"})),share:()=>t("g",null,t(Ir,{x:8,y:14,w:30,o:.3}),t(le,{d:"M42 26h8M50 12v28M50 12h6M50 40h6"}),t(re,{x:56,y:6,w:20,h:12,r:2}),t(re,{x:56,y:34,w:20,h:12,r:2})),machines:()=>t("g",null,t(re,{x:10,y:8,w:64,h:36,r:5,o:.07}),t(re,{x:17,y:16,w:21,h:15,r:2,o:.3}),t(re,{x:46,y:16,w:21,h:15,r:2,o:.3}),t(le,{d:"M27.5 31v4M22 36h11M56.5 31v4M51 36h11"})),apps:()=>t("g",null,[0,1,2].map(e=>[0,1].map(a=>t(re,{key:`${e}${a}`,x:14+e*20,y:7+a*20,w:16,h:16,r:5,o:(e+a)%2?.12:.32})))),router:()=>t("g",null,t(Ol,{x:13,y:14}),t(le,{d:"M21 14h12"}),t(Ll,{x:34,y:15}),t(le,{d:"M44 23v8M20 31h48M20 31v4M44 31v4M68 31v4"}),t(re,{x:12,y:35,w:16,h:11,r:2}),t(re,{x:36,y:35,w:16,h:11,r:2}),t(re,{x:60,y:35,w:16,h:11,r:2})),mail:()=>t("g",null,t(re,{x:14,y:10,w:50,h:32,r:4}),t(le,{d:"M15 14l24 16 24-16"}),t("circle",{cx:"66",cy:"12",r:"7",fill:"currentColor",className:"text-green-600 dark:text-green-500"}),t("path",{d:"M62.8 12l2.3 2.3 4-4.4",stroke:"#fff","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),lock:()=>t("g",null,t(re,{x:24,y:22,w:36,h:25,r:5}),t(le,{d:"M31 22v-6a11 11 0 0 1 22 0v6",w:2.2}),t("circle",{cx:"42",cy:"33",r:"3",fill:"currentColor",className:Rt}),t(le,{d:"M42 35v5",c:Rt,w:2.2})),media:()=>t("g",null,t(re,{x:10,y:9,w:46,h:31,r:4}),t("path",{d:"M28 18l13 6.5-13 6.5z",fill:"currentColor",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round",className:je}),t(le,{d:"M66 36V17l10-3v19"}),t("circle",{cx:"63",cy:"36.5",r:"3.2",fill:"currentColor",className:je}),t("circle",{cx:"73",cy:"33.5",r:"3.2",fill:"currentColor",className:je})),back:()=>t("g",null,t(re,{x:8,y:13,w:26,h:26,o:.1}),t(le,{d:"M59 10a16 16 0 1 1-15.5 12",w:2.2}),t(le,{d:"M42 14l1.5 8.5 8-2.5",w:2.2}),t(le,{d:"M59 17v9.5l6 4",w:2}),t(le,{d:"M15 21h12M15 27h8"})),drive:()=>t("g",null,t(re,{x:24,y:4,w:36,h:44,r:5,o:.12}),t("circle",{cx:"42",cy:"21",r:"11",stroke:"currentColor","stroke-width":"1.6",className:je}),t("circle",{cx:"42",cy:"21",r:"2.5",fill:"currentColor",className:je}),t(le,{d:"M42 21l-8 14"}),t("circle",{cx:"54",cy:"42",r:"1.6",fill:"currentColor",className:je})),done:()=>t(Dl,{x:24,y:3,s:1.38})},Dp=Object.keys(Pl),Pp=({name:e,width:a=84,className:o=""})=>{let n=Pl[e];return n?t("svg",{width:a,height:a*52/84,viewBox:"0 0 84 52",fill:"none","aria-hidden":"true","data-drawing":e,className:`shrink-0 ${o}`},n()):null},ya=16,Fr=38,Rl=(e,a,{drives:o,parity:n=0,copies:r})=>r==="all"?e>0:r?e%r!==0:((o-1-a-e)%o+o)%o<n,zr=({drives:e,parity:a=0,copies:o,how:n,max:r=n==="chain"?5:6,label:s,className:i=""})=>{let l=Math.max(1,e||1),c=l>r?r-1:l,d=a&&!o?l-c:0,p=l>c?`+ ${l-c}`:"",m=n==="chain"?11:n==="apart"?9:4,u=c*ya+(c-1)*m+(p?24:0);return t("svg",{width:u,height:Fr,viewBox:`0 0 ${u} ${Fr}`,fill:"none",role:s?"img":void 0,"aria-label":s,"aria-hidden":s?void 0:"true","data-drives":l,"data-how":n||void 0,className:`shrink-0 max-w-full ${i}`},Array.from({length:c},(f,x)=>{let v=x*(ya+m);return t("g",{key:x},t("rect",{x:v+.75,y:"0.75",width:ya-1.5,height:Fr-1.5,rx:"3.5",stroke:"currentColor","stroke-width":"1.3",className:"text-gray-400 dark:text-gray-500"}),[0,1,2,3].map(g=>{let S=Rl(d+x,g,{drives:l,parity:a,copies:o});return t("rect",{key:g,x:v+3.5,y:4+g*8,width:ya-7,height:"6",rx:"1.5",fill:"currentColor","data-block":S?"safe":"data",className:S?Lp:je})}),n==="chain"&&x<c-1&&t("path",{d:`M${v+ya+2} 19h6.5M${v+ya+6} 16l3 3-3 3`,stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round",className:je}))}),p&&t("text",{x:u-22,y:"23","font-size":"11","font-weight":"600",fill:"currentColor",className:"text-gray-500 dark:text-gray-400"},p))},jr=({data:e="Your data",safe:a="Protection",className:o=""})=>t("p",{className:`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300 ${o}`},[[e,"bg-blue-500"],[a,Br]].map(([n,r])=>t("span",{key:n,className:"inline-flex items-center gap-1.5"},t("i",{className:`w-2.5 h-2.5 rounded-[3px] ${r}`}),n))),Xo=Pp;var Zo={use:"bg-blue-500",safe:Br,idle:"bg-gray-300 dark:bg-white/20"},Rp=({parts:e,label:a,note:o,className:n=""})=>{let r=e.filter(Boolean),s=r.reduce((i,l)=>i+Math.max(0,l.value||0),0);return t("div",{className:`min-w-0 ${n}`},t("div",{className:"flex h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-white/10",role:"img","aria-label":`${a?`${a}: `:""}${r.map(i=>`${i.label} ${i.text}`).join(", ")}`},s>0&&r.map(i=>i.value>0?t("div",{key:i.id||i.label,"data-part":i.tone,className:`${Zo[i.tone]||Zo.idle} transition-[width] duration-300 motion-reduce:transition-none`,style:{width:`${i.value/s*100}%`}}):null)),t("div",{className:"flex flex-wrap gap-x-4 mt-1.5 text-xs text-gray-600 dark:text-gray-300","aria-hidden":"true"},r.map(i=>t("span",{key:i.id||i.label,title:i.title,className:"whitespace-nowrap"},t("i",{className:`inline-block w-2 h-2 rounded-full mr-1.5 ${Zo[i.tone]||Zo.idle}`}),i.label," ",t("b",{className:"font-semibold tabular-nums"},i.text))),o&&t("span",{className:"text-gray-500 dark:text-gray-400"},o)))},Ur=Rp;var Ip={2:"++",1:"+",0:"o","-1":"\u2212","-2":"\u2212\u2212"},Fp={2:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",1:"bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",0:"bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300","-1":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300","-2":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"},Il=["very fast","fast","normal","slower","slow"],Fl=(e,a)=>(a||Il)[2-e],Hr=({level:e,words:a,label:o,title:n,className:r=""})=>{let s=Fl(e,a),i=o?`${o}: ${s}`:s;return t("span",{role:"img","aria-label":n?`${i}. ${n}`:i,title:n?`${i}. ${n}`:i,"data-level":e,className:`inline-grid place-items-center w-7 h-[1.125rem] rounded-full text-xs font-bold leading-none tracking-tight select-none ${Fp[e]} ${r}`},Ip[e])},Bp=({items:e,words:a,className:o=""})=>t("span",{className:`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${o}`},e.filter(Boolean).map(n=>t("span",{key:n.label,className:"inline-flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 dark:text-gray-300"},t("span",{"aria-hidden":"true"},n.label),t(Hr,{level:n.level,words:a,label:n.label,title:n.title})))),Qo=({words:e,lead:a,className:o=""})=>t("p",{className:`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 ${o}`},a&&t("span",null,a),[2,1,0,-1,-2].map(n=>t(w,{key:n},t("span",{className:"inline-flex items-center gap-1 whitespace-nowrap"},t(Hr,{level:n,words:e}),t("span",{"aria-hidden":"true"},Fl(n,e)))))),en=Bp;var tn=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let o=document.execCommand("copy");return document.body.removeChild(a),o}catch{return!1}},zp=({label:e,value:a,className:o=""})=>{let[n,r]=k(""),s=U(null);j(()=>()=>clearTimeout(s.current),[]);let i=Nt(async l=>{l.preventDefault(),l.stopPropagation();let c=await tn(a);r(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>r(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${o}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${n?"opacity-100":"opacity-0"} ${n==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},n==="failed"?"Press Ctrl+C":n==="copied"?"Copied":"")):null},an=zp;function Up(e,a){for(var o in a)e[o]=a[o];return e}function Bl(e,a){for(var o in e)if(o!=="__source"&&!(o in a))return!0;for(var n in a)if(n!=="__source"&&e[n]!==a[n])return!0;return!1}function zl(e,a){this.props=e,this.context=a}(zl.prototype=new st).isPureReactComponent=!0,zl.prototype.shouldComponentUpdate=function(e,a){return Bl(this.props,e)||Bl(this.state,a)};var jl=se.__b;se.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),jl&&jl(e)};var Fh=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var Hp=se.__e;se.__e=function(e,a,o,n){if(e.then){for(var r,s=a;s=s.__;)if((r=s.__c)&&r.__c)return a.__e==null&&(a.__e=o.__e,a.__k=o.__k||[]),r.__c(e,a)}Hp(e,a,o,n)};var Ul=se.unmount;function Kl(e,a,o){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(n){typeof n.__c=="function"&&n.__c()}),e.__c.__H=null),(e=Up({},e)).__c!=null&&(e.__c.__P===o&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(n){return Kl(n,a,o)})),e}function Yl(e,a,o){return e&&o&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return Yl(n,a,o)}),e.__c&&e.__c.__P===a&&(e.__e&&o.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=o)),e}function Wr(){this.__u=0,this.o=null,this.__b=null}function Jl(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function on(){this.i=null,this.l=null}se.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),Ul&&Ul(e)},(Wr.prototype=new st).__c=function(e,a){var o=a.__c,n=this;n.o==null&&(n.o=[]),n.o.push(o);var r=Jl(n.__v),s=!1,i=function(){s||n.__z||(s=!0,o.__R=null,r?r(c):c())};o.__R=i;var l=o.__P;o.__P=null;var c=function(){if(!--n.__u){if(n.state.__a){var d=n.state.__a;n.__v.__k[0]=Yl(d,d.__c.__P,d.__c.__O)}var p;for(n.setState({__a:n.__b=null});p=n.o.pop();)p.__P=l,p.forceUpdate()}};n.__u++||32&a.__u||n.setState({__a:n.__b=n.__v.__k[0]}),e.then(i,i)},Wr.prototype.componentWillUnmount=function(){this.o=[]},Wr.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var o=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=Kl(this.__b,o,n.__O=n.__P)}this.__b=null}var r=a.__a&&t(w,null,e.fallback);return r&&(r.__u&=-33),[t(w,null,a.__a?null:e.children),r]};var Hl=function(e,a,o){if(++o[1]===o[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(o=e.i;o;){for(;o.length>3;)o.pop()();if(o[1]<o[0])break;e.i=o=o[2]}};function Wp(e){return this.getChildContext=function(){return e.context},e.children}function qp(e){var a=this,o=e.h;if(a.componentWillUnmount=function(){jt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==o&&a.componentWillUnmount(),!a.v){for(var n=a.__v;n!==null&&!n.__m&&n.__!==null;)n=n.__;a.h=o,a.v={nodeType:1,parentNode:o,childNodes:[],__k:{__m:n.__m},contains:function(){return!0},namespaceURI:o.namespaceURI,insertBefore:function(r,s){this.childNodes.push(r),a.h.insertBefore(r,s)},removeChild:function(r){this.childNodes.splice(this.childNodes.indexOf(r)>>>1,1),a.h.removeChild(r)}}}jt(t(Wp,{context:a.context},e.__v),a.v)}function Xl(e,a){var o=t(qp,{__v:e,h:a});return o.containerInfo=a,o}(on.prototype=new st).__a=function(e){var a=this,o=Jl(a.__v),n=a.l.get(e);return n[0]++,function(r){var s=function(){a.props.revealOrder?(n.push(r),Hl(a,e,n)):r()};o?o(s):s()}},on.prototype.render=function(e){this.i=null,this.l=new Map;var a=Tt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var o=a.length;o--;)this.l.set(a[o],this.i=[1,0,this.i]);return e.children},on.prototype.componentDidUpdate=on.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,o){Hl(e,o,a)})};var Gp=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Vp=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Kp=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Yp=/[A-Z0-9]/g,Jp=typeof document<"u",Xp=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};st.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(st.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Wl=se.event;se.event=function(e){return Wl&&(e=Wl(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Zl,Zp={configurable:!0,get:function(){return this.class}},ql=se.vnode;se.vnode=function(e){typeof e.type=="string"&&function(a){var o=a.props,n=a.type,r={},s=n.indexOf("-")==-1;for(var i in o){var l=o[i];if(!(i==="value"&&"defaultValue"in o&&l==null||Jp&&i==="children"&&n==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in o&&o.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||n!=="input"&&n!=="textarea"||Xp(o.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":Kp.test(i)&&(i=c):c=i="oninput":s&&Vp.test(i)?i=i.replace(Yp,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&r[i=c]&&(i="oninputCapture"),r[i]=l}}n=="select"&&(r.multiple&&Array.isArray(r.value)&&(r.value=Tt(o.children).forEach(function(d){d.props.selected=r.value.indexOf(d.props.value)!=-1})),r.defaultValue!=null&&(r.value=Tt(o.children).forEach(function(d){d.props.selected=r.multiple?r.defaultValue.indexOf(d.props.value)!=-1:r.defaultValue==d.props.value}))),o.class&&!o.className?(r.class=o.class,Object.defineProperty(r,"className",Zp)):o.className&&(r.class=r.className=o.className),a.props=r}(e),e.$$typeof=Gp,ql&&ql(e)};var Gl=se.__r;se.__r=function(e){Gl&&Gl(e),Zl=e.__c};var Vl=se.diffed;se.diffed=function(e){Vl&&Vl(e);var a=e.props,o=e.__e;o!=null&&e.type==="textarea"&&"value"in a&&a.value!==o.value&&(o.value=a.value==null?"":a.value),Zl=null};var Ie="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",_e="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",St="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var Qp=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,oo=e=>String(e).padStart(2,"0"),em=()=>{let e=new Date;return`${oo(e.getHours())}:${oo(e.getMinutes())}`},tm=({anchor:e,open:a,onClose:o,children:n,width:r=288})=>{let s=U(null),[i,l]=k(null);if(Oe(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(Qp()){l({sheet:!0});return}let u=e.current.getBoundingClientRect(),f=s.current?s.current.offsetHeight:320,x=Math.min(Math.max(8,u.left),window.innerWidth-r-8),v=u.bottom+6,g=v+f>window.innerHeight-8&&u.top-f-6>8?u.top-f-6:v;l({top:g,left:x})};d();let p=requestAnimationFrame(d),m=u=>{s.current&&u.target instanceof Node&&s.current.contains(u.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(p),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,r]),j(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||o()},p=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",p,!0)}},[a,o,e]),!a)return null;let c=i&&i.sheet;return Xl(t(w,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:r}},n)),document.body)},Fe=40,am=5,Ql=5,ec=({count:e,step:a=1,value:o,fallback:n,onPick:r,label:s})=>{let i=U(null),[l,c]=k(0),d=U(null),p=U(null),m=Math.floor(Ql/2)*e,u=v=>(v%e+e)%e;Oe(()=>{let v=(m+(o??n))*Fe;i.current.scrollTop=v,c(v),p.current=o??n},[]),j(()=>{let v=i.current;o==null||u(Math.round(v.scrollTop/Fe))===o||v.scrollTo({top:(m+o)*Fe,behavior:"smooth"})},[o]),j(()=>()=>clearTimeout(d.current),[]);let f=()=>{let v=i.current;c(v.scrollTop);let g=u(Math.round(v.scrollTop/Fe));p.current!==g&&(p.current=g,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let S=Math.round(v.scrollTop/Fe),y=u(S);S!==m+y&&(v.scrollTop=(m+y)*Fe),y!==o&&r(y)},150)},x=[];for(let v=0;v<e*Ql;v++){let g=(v*Fe-l)/Fe,S=Math.min(Math.abs(g),3);x.push(t("div",{key:v,onClick:()=>i.current.scrollTo({top:v*Fe,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${S<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Fe}px`,fontSize:S<.5?"22px":"19px",opacity:1-S*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-g*20))}deg)`}},oo(u(v)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Fe}px`,height:`${Fe}px`}}),t("div",{ref:i,onScroll:f,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:v=>{(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),i.current.scrollBy({top:v.key==="ArrowDown"?Fe:-Fe,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Fe*am}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*Fe}px`}}),x,t("div",{style:{height:`${2*Fe}px`}}))))},qr="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",om={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},nm=({value:e,onChange:a,step:o=5,start:n="07:00",placeholder:r="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let p={...om,...d},m=60%o===0&&o>0?o:5,u=U(null),[f,x]=k(!1),[v,g]=k(""),[S,y]=e?e.split(":").map(Number):[null,null],[$,N]=n.split(":").map(Number);j(()=>{f&&g(e||"")},[f,e]);let E=(V,ae,M)=>{a(`${oo(V)}:${oo(ae)}`),M&&x(!1)},W=()=>{let V=v.trim().replace(/[.,]/,":"),ae=/^(\d{1,2})(?::?(\d{2}))?$/.exec(V);if(!ae)return;let M=Number(ae[1]),G=Number(ae[2]||0);M<24&&G<60&&E(M,G,!0)};return t(w,null,t("button",{ref:u,type:"button",onClick:()=>x(!f),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":f,className:`${Ie} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||r),t(L,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(tm,{anchor:u,open:f,onClose:()=>x(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Ie} text-center text-base font-semibold tabular-nums`,value:v,inputMode:"numeric",placeholder:"HH:MM","aria-label":p.type,onInput:V=>g(V.currentTarget.value),onKeyDown:V=>{V.key==="Enter"&&(V.preventDefault(),W())},onBlur:W}),t("button",{type:"button",className:`${qr} whitespace-nowrap`,onClick:()=>{let[V,ae]=em().split(":").map(Number);E(V,ae,!0)}},p.now)),t("div",{className:"flex items-center gap-1 px-2"},t(ec,{count:24,value:S,fallback:$||0,label:p.hour,onPick:V=>E(V,y??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(ec,{key:m,count:60/m,step:m,value:y==null?null:Math.round(y/m)%(60/m),fallback:Math.round((N||0)/m)%(60/m),label:p.minute,onPick:V=>E(S??($||0),V*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:qr,onClick:()=>{a(""),x(!1)}},p.clear):t("span",null),t("button",{type:"button",className:qr,onClick:()=>x(!1)},p.done))))},nn=nm;var tc={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},Gr=({message:e,size:a=16,className:o=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${o}`},t("div",{className:`inline-block ${tc[a]||tc[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),rn=({icon:e="info",picture:a,title:o,action:n,children:r,className:s=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${s}`},a||t(L,{icon:e,size:22,className:"text-gray-400"}),o&&t("p",{className:"text-base font-semibold text-gray-900 dark:text-white"},o),o?t("div",{className:"max-w-md"},r):r,n&&t("div",{className:"mt-1.5"},n)),ac={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},rm={info:"info",success:"success",warning:"warning",error:"error"},Yt=({tone:e="info",icon:a,title:o,children:n,className:r="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${ac[e]||ac.info} ${r}`},t(L,{icon:a||rm[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},o&&t("div",{className:"font-semibold"},o),n),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(L,{icon:"close",size:16}))),Jt=({value:e,tone:a="bg-blue-500",className:o=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${o}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var oc=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},Vr=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},sm=e=>e>=90?"red":e>=70?"amber":"green",im={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},lm=e=>Math.max(0,Math.min(100,Number(e)||0)),nc=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),cm=({label:e,items:a,peak:o})=>{let n=r=>r>0&&o>0?Math.max(2,Math.min(100,r/o*100)):0;return t("div",{className:`${Xe} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(r=>t("div",{key:r.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},r.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},r.text??(r.value==null?"\u2014":oc(r.value)))),t("div",{className:"mt-0.5"},t(nc,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${r.tone||"bg-blue-500"}`,style:{width:`${n(r.value)}%`}}))))))},dm=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},um=({title:e="Host",badge:a,rings:o=[],rates:n=[],bars:r=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:p,glass:m=!1,className:u="fixed bottom-4 right-4 z-40"})=>{let[f,x]=k(()=>dm(p)??c),v=l??f,g=N=>{if(x(N),p)try{localStorage.setItem(p,N?"1":"0")}catch{}d&&d(N)},S=U({});j(()=>{v||(S.current={})},[v]);let y=`panel ${m?"panel-glass":""}`;if(!v)return t("button",{type:"button",onClick:()=>g(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${u} h-11 w-11 rounded-2xl shadow-lg ${y} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(L,{icon:"trend",size:18}));n.forEach(N=>{let E=Math.max(0,...N.items.map(W=>Number(W.value)||0));S.current[N.label]=Math.max(S.current[N.label]||0,E)});let $=!s&&!i;return t("div",{className:`${u} w-72 rounded-2xl shadow-xl ${y}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},$&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>g(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(L,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),$&&t(w,null,o.length>0&&t("div",{className:`grid gap-2 py-1 ${o.length>=3?"grid-cols-3":o.length===2?"grid-cols-2":"grid-cols-1"}`},o.slice(0,3).map(N=>t(at,{key:N.label,...N}))),n.length>0&&t("div",{className:`mt-2 grid gap-2 ${n.length>1?"grid-cols-2":"grid-cols-1"}`},n.map(N=>t(cm,{key:N.label,...N,peak:S.current[N.label]}))),r.length>0&&t("div",{className:"mt-3"},r.map(N=>{let E=lm(N.pct);return t("div",{key:N.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:N.title||N.label},N.label),N.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},N.detail)),t(nc,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${im[sm(E)]}`,style:{width:`${E}%`}})))})))))},Kr=um;function Yr({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:o="surfaceGlass",defaultAccent:n=ca,defaultGlass:r=!1,menuKey:s,defaultMenu:i=Ia}={}){let[l,c]=k(()=>Yn(a)),[d,p]=k(()=>Kn(e,n)),[m,u]=k(()=>{try{if(localStorage.getItem(o)===null)return r}catch{return r}return Jn(o)});j(()=>{Wn(l),ze(a,l)},[l,a]),j(()=>{Ra(d,n),ze(e,d)},[d,e,n]),j(()=>{qn(m),ze(o,m)},[m,o]);let[f,x]=k(()=>s?Vn(s,i):"");return j(()=>{s&&(Gn(f),ze(s,f))},[f,s]),{dark:l,setDark:c,accent:d,setAccent:p,glass:m,setGlass:u,...s?{menu:f,setMenu:x}:null}}function Jr({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:o="Your picture"}={}){let[n,r]=k(()=>Ai(e)),[s,i]=k(()=>Ti(a)),l=U(null),c=m=>{r(m),ze(e,m)},d=async m=>{try{let u=await $i(m);i(u),c("custom"),er(a,u)||he("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(u){he(u&&u.message||"The picture could not be used.","info")}},p=n==="custom"&&!s?Ua:n;return{id:p,current:Ao(p,s,o),set:c,custom:s,customLabel:o,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),er(a,null),n==="custom"&&c(Ua)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let u=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",u&&d(u)}})}}var pm=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function Xr({key:e="uiLayout",minWidth:a=1024}={}){let o=`(min-width: ${a}px)`,n=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(o).matches,[r,s]=k(()=>pm(e)),[i,l]=k(n);return j(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(o),p=()=>l(d.matches);return p(),d.addEventListener?d.addEventListener("change",p):d.addListener(p),()=>d.removeEventListener?d.removeEventListener("change",p):d.removeListener(p)},[o]),{current:r,set:d=>{let p=d==="desktop"?"desktop":"classic";s(p),ze(e,p)},available:i}}function Zr(e,a,o=!0,n=void 0){let r=U(e);r.current=e;let s=U(null),i=U(0),l=U(!1),c=U(null),d=U(!1);j(()=>{let p=++i.current,m=()=>i.current===p,u=()=>typeof document>"u"||!document.hidden,f=()=>{s.current&&(clearTimeout(s.current),s.current=null)},x=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await r.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,o&&(f(),u()&&(s.current=setTimeout(x,a)))}};c.current=x,f(),x();let v=()=>{if(m()){if(document.hidden){f();return}o&&!l.current&&(f(),x())}};return typeof document<"u"&&document.addEventListener("visibilitychange",v),()=>{m()&&(i.current+=1),f(),typeof document<"u"&&document.removeEventListener("visibilitychange",v)}},[a,o,n])}var mm=new URLSearchParams(location.search),es=Number(mm.get("seed"))||Math.floor(Math.random()*1e6),Qr=es>>>0,ot=()=>{Qr=Qr+1831565813>>>0;let e=Qr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},oe=(e,a)=>Math.floor(ot()*(a-e+1))+e,Zt=e=>e[Math.floor(ot()*e.length)],Qt=(e,a)=>[...e].sort(()=>ot()-.5).slice(0,a),ts=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],rc=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],gm=["Designer","Developer","Product lead","Writer","Researcher","Support"],fm=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],bm=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],hm=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],xm=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],as=()=>Zt(ts),ht=()=>Zt(rc),os=()=>Zt(fm),ns=()=>`${oe(1,9)}.${oe(0,20)}.${oe(0,99)}`,sn=(e=3,a=97)=>oe(e,a)/100,ln=(e,a=5)=>`${e}-${String(oe(0,10**a-1)).padStart(a,"0")}`,sc=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,rs=()=>Array.from({length:32},()=>oe(0,15).toString(16)).join(""),cn=()=>`${oe(1,28)} ${Zt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,ss=()=>({name:`Project ${as()}`,owner:ht(),members:oe(4,24),city:os(),id:ln("PRJ",4),created:cn(),progress:sn(20,90),budget:sn(30,95),storage:sn(10,80),happiness:sn(60,98)}),dn=e=>Qt(rc,e).map(a=>{let o=ot(),n=o<.55?"success":o<.8?"warning":"default";return{name:a,role:Zt(gm),status:n,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[n]}}),is=e=>Qt(bm,e).map(a=>{let o=ot(),n=o<.4?"success":o<.7?"info":o<.88?"warning":"error";return{title:a,owner:ht(),due:cn(),status:n,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[n],done:n==="success"}}),no=e=>Qt(hm,e).map(([a,o])=>{let n=ot(),r=n<.7?"success":n<.9?"info":"warning";return{name:`${a}.${o}`,type:o.toUpperCase(),size:`${(ot()*40+.2).toFixed(1)} MB`,owner:ht(),modified:cn(),status:r,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[r]}}),ic=e=>Qt(ts,e).map(a=>{let o=oe(8,40),n=oe(0,o),r=ot(),s=n===o?"success":r<.6?"info":r<.85?"warning":"error";return{name:`Project ${a}`,owner:ht(),members:oe(3,18),total:o,done:n,due:cn(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),Xt=(e,a,o,n)=>Math.max(o,Math.min(n,e+(ot()-.5)*2*a)),vm=1024**3,ls=e=>{if(!e){let a=["pool","backup","media"].slice(0,oe(1,3)).map(o=>{let n=oe(2,16)*512*vm,r=oe(15,92);return{name:o,pct:r,free:n*(1-r/100)}});return{cpu:oe(6,45),memory:oe(35,78),storage:Math.round(a.reduce((o,n)=>o+n.pct,0)/a.length),temp:oe(38,64),rx:oe(20,900)*1024,tx:oe(5,300)*1024,read:oe(0,60)*1024*1024,write:oe(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(Xt(e.cpu,9,1,100)),memory:Math.round(Xt(e.memory,2,5,99)),temp:Math.round(Xt(e.temp,2,30,90)),rx:Xt(e.rx,e.rx*.6,0,1e9),tx:Xt(e.tx,e.tx*.6,0,1e9),read:Xt(e.read,e.read*.7+1024,0,1e9),write:Xt(e.write,e.write*.7+1024,0,1e9)}},lc=e=>Qt([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,o])=>({name:a,hint:o,on:ot()<.6})),cs=e=>Array.from({length:e},()=>({who:ht(),text:`${Zt(xm)} ${Zt(ts)}`,ago:`${oe(1,59)} min ago`}));var ym=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],km=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Nm=(e,a)=>{let[o,n,r]=e,s=300+a%5*120,i=(c,d,p)=>{let m=`M0 ${c}`;for(let u=0;u<=1200;u+=60)m+=` L${u} ${c-Math.round(Math.sin((u+a*97)/p)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${o}'/><stop offset='0.6' stop-color='${n}'/><stop offset='1' stop-color='${r}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${r}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${r}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},_m=(e,a)=>{let n=Math.round(22050*a),r=new ArrayBuffer(44+n*2),s=new DataView(r),i=(l,c)=>[...c].forEach((d,p)=>s.setUint8(l+p,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+n*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*2,!0);for(let l=0;l<n;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),p=e.reduce((m,u)=>m+Math.sin(2*Math.PI*u*c),0)/e.length;s.setInt16(44+l*2,Math.round(p*d*.4*32767),!0)}return URL.createObjectURL(new Blob([r],{type:"audio/wav"}))},Sm=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],ds=null,cc=()=>{let e=Qt(ym.map((a,o)=>[a,o]),5).map(([a,o])=>({name:`${a}.svg`,kind:"image",url:Nm(km[o],oe(1,40))}));return ds||(ds=Sm.map(([a,o])=>({name:a,kind:"audio",url:_m(o,6)}))),[...e,...ds]};var dc=new Set(["input","img","hr","br","meta","link"]),Mm=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Cm=new Set(["pre","textarea"]),h=(e,a,...o)=>({tag:e,attrs:a||{},kids:o.flat(1/0).filter(n=>n!=null&&n!==!1&&n!=="")}),Ze=e=>({raw:e}),uc=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),It=e=>uc(e).replace(/"/g,"&quot;"),$m=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,o])=>o===!0?` ${a}`:` ${a}="${It(o)}"`).join(""),us=e=>`<${e.tag}${$m(e.attrs)}>`,un=e=>typeof e=="string"?uc(e):e.raw!=null?e.raw:dc.has(e.tag)?us(e):`${us(e)}${e.kids.map(un).join("")}</${e.tag}>`,Am=e=>typeof e=="string"||e.raw!=null||Mm.has(e.tag),pn=(e,a="",o=120)=>{let n=un(e);return typeof e=="string"||e.raw!=null||dc.has(e.tag)||!e.kids.length||Cm.has(e.tag)||a.length+n.length<=o&&e.kids.every(Am)?a+n:[a+us(e),...e.kids.map(r=>pn(r,`${a}    `,o)),`${a}</${e.tag}>`].join(`
`)};var q=(e,a,o)=>({key:e,label:a,type:"text",...o}),Ue=(e,a,o)=>({key:e,label:a,type:"textarea",...o}),fe=(e,a,o,n)=>({key:e,label:a,type:"select",options:o,...n}),xt=(e,a,o)=>({key:e,label:a,type:"toggle",...o}),ka=(e="icon",a="Icon",o)=>({key:e,label:a,type:"icon",...o}),Ft=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),mn=e=>Ft(e).map(a=>{let[o,n]=a.split("|").map(r=>r.trim());return{value:o,label:n||o}}),Tm=["text","bold","mono","number","badge"],Em=e=>Ft(e).map(a=>{let[o,n,r]=a.split("|").map(s=>s.trim());return{header:o,key:n||o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Tm.includes(r)?r:"text"}}),pc={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Lm=e=>{let a=String(e).trim().toLowerCase();return Object.keys(pc).find(o=>pc[o].includes(a))||""},ps=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",ea=(e,a,o="/api/stats")=>[q("source","Read from",{group:"backend",placeholder:o,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),q("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:n=>n.source}),fe("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:n=>n.source})],ta=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),Om=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],fn=(e="/api/status")=>[fe("state","Status corner",Om,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),q("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),q("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),fe("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],ro=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},gs=["gray","blue","green","red","amber","violet"],Dm=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],Pm=e=>gs.includes(e)?e:"gray",mc={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},wc=(e,a,o,n)=>h("span",{class:`oui-glyph-tile oui-glyph-${n?"lg":"md"} oui-hue-${Pm(o)}`,"aria-hidden":"true"},e.icon(a)),ms=(e,{label:a,sub:o,status:n,icon:r,hue:s,dot:i,dotTitle:l,end:c,opens:d,selected:p})=>h("button",{type:"button",class:["oui-col-row",p&&"is-selected",s&&gs.includes(s)&&`oui-hue-${s}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":p?"page":null},i&&h("span",{class:`oui-dot oui-dot-${i}`,title:l||null}),r&&wc(e,r,s),h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},a||"Row"),o&&h("span",{class:"oui-col-sub"},o)),n&&h("span",{class:"oui-col-status"},n),c,h("span",{class:"oui-col-chev"},e.icon("chevronRight"))),gc=e=>e&&h("div",{class:"oui-col-head"},h("h2",{class:"oui-col-title"},e)),fc=e=>h("label",{class:"oui-col-search"},e.icon("search"),h("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),bc=(e,a,o)=>{let r=2*Math.PI*11,s=Math.max(0,Math.min(100,Number(e)||0)),i=`${o} ${Math.round(s)}%`;return h("span",{class:"oui-mini-ring",title:i,"aria-label":i,role:"img"},Ze(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${(r*(1-s/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},gn=e=>e!==""&&e!=null&&Number.isFinite(Number(e)),Rm=(e,a)=>(gn(e)||gn(a))&&h("span",{class:"oui-rings"},gn(e)&&bc(e,Number(e)>85?"#ef4444":"#3b82f6","CPU"),gn(a)&&bc(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),hc=()=>{let[,...e]=fn();return[fe("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...e]},xc=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],vc=["button","badge","segmented"],bn=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Im=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,Se={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:vc,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),ka()],render:(e,a)=>h("header",a.attrs({class:"oui-header"}),h("div",{class:"oui-header-title"},e.icon&&h("span",{class:"oui-icon-tile"},a.icon(e.icon)),h("div",null,h("h1",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:vc,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),xt("glass","Always glass",{hint:"See-through even when the app is solid."}),...fn()],render:(e,a)=>{let o=a.slot("actions","div",{class:"oui-row"}),n=(e.title||e.subtitle||o)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle)),o);return h("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...ro(e)}),n,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[fe("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[fe("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>h("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>h("div",a.attrs({class:"oui-tabs-box"}),h("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((o,n)=>h("button",{type:"button",role:"tab","aria-selected":String(n===0),"aria-controls":`tab-${o.id}`,tabindex:n?"-1":null,"data-tab-for":a.edit?o.id:null},o.props.icon&&a.icon(o.props.icon),h("span",null,o.props.label||"Tab"),o.props.count!==""&&o.props.count!=null&&h("span",{class:"oui-tab-count"},o.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[q("label","Name"),ka(),q("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[xt("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),q("sideTitle","Name of the sections",{show:e=>e.side,hint:"On the back button of the list, on a phone."}),q("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),fe("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),fe("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),fe("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:e=>e.side})],render:(e,a)=>{let o=(n,r)=>h("div",{class:"oui-cols-back"},h("button",{type:"button",class:"oui-back-btn","data-cols-back":r},a.icon("chevronLeft"),h("span",null,n||"Back")));return h("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":e.narrowBelow||"768","data-rail-below":e.side?e.railBelow||"0":null,style:e.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(e.height)||520}px`}),e.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":e.sideTitle||null}),h("div",{class:"oui-cols-list"},e.side&&o(e.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),h("div",{class:"oui-cols-main"},o(e.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[q("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(e,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":e.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[q("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),q("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),Ue("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${gs.join(", ")}; the status a few words on the right; opens the name of a column view.`}),q("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),xt("filter","A filter field above")],render:(e,a)=>{let o=Number(e.selected)||0;return h("div",a.attrs({class:"oui-col-block"}),gc(e.title),e.filter&&fc(a),e.caption&&h("div",{class:"oui-col-caption"},e.caption),h("div",{class:"oui-col-group",role:"navigation","aria-label":e.title||e.caption||null},Ft(e.items).map((n,r)=>{let[s,i,l,c,d]=n.split("|").map(p=>p.trim());return ms(a,{label:s,icon:i,hue:l,status:c,opens:d,selected:r+1===o})})),e.filter&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[q("title","Title above",{placeholder:"None"}),q("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),ka("allIcon","Its icon",{show:e=>e.all}),q("allOpens","It opens",{placeholder:"overview",show:e=>e.all,hint:"The name of a column view."}),Ue("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),q("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),fe("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(e,a)=>{let o=Ft(e.items).map(s=>s.split("|").map(i=>i.trim())),n=e.selected===""||e.selected==null?-1:Number(e.selected)||0,r=e.filter==="on"||e.filter!=="off"&&o.length>=4;return h("div",a.attrs({class:"oui-col-block"}),gc(e.title),r&&fc(a),h("div",{role:"navigation","aria-label":e.title||null},e.all&&h("div",{class:"oui-col-group"},ms(a,{label:e.all,icon:e.allIcon,hue:"blue",status:String(o.length),opens:e.allOpens,selected:n===0})),o.length>0&&h("div",{class:"oui-col-group"},o.map(([s,i,l,c,d,p],m)=>{let u=mc[i]?i:"stop";return ms(a,{label:s,sub:l,dot:u,dotTitle:mc[u],opens:p,selected:n===m+1,end:u==="run"&&Rm(c,d)})}))),r&&h("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[ka(),fe("hue","Hue",Dm,{hint:"Muted: the glyph alone is coloured. Related things share one."}),fe("size","Size",[["md","As in a list"],["lg","Large"]]),q("label","Words beside it",{placeholder:"None"}),q("sub","Line under them",{placeholder:"None",show:e=>e.label})],render:(e,a)=>{let o=wc(a,e.icon,e.hue,e.size==="lg");return e.label?h("div",a.attrs({class:"oui-col-tile"}),o,h("span",{class:"oui-col-text"},h("span",{class:"oui-col-label"},e.label),e.sub&&h("span",{class:"oui-col-sub"},e.sub))):h("span",a.attrs({class:"oui-col-tile"}),o)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[Ue("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),q("title","Title"),q("subtitle","Line under it"),...hc(),Ue("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(e,a)=>{let o=Ft(e.tabs),n=Ft(e.actions).map(r=>r.split("|").map(s=>s.trim()));return h("div",a.attrs({class:"oui-col-flow"}),o.length>0&&h("div",{class:"oui-detail-top"},h("div",{class:"oui-detail-tabs"},h("div",{class:"oui-segmented",role:"tablist"},o.map((r,s)=>h("button",{type:"button",role:"tab","aria-selected":String(s===0)},r))))),h("section",{class:"oui-card",...ro(e)},(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),n.length>0&&h("div",{class:"oui-action-row"},n.map(([r,s,i,l])=>h("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(i)&&`oui-btn-${i}`].filter(Boolean).join(" "),"data-toast":l||null},s&&a.icon(s),r))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[q("title","Title"),q("subtitle","Line under it"),...hc()],render:(e,a)=>h("section",a.attrs({class:"oui-card",...ro(e)}),(e.title||e.subtitle)&&h("div",{class:"oui-card-header"},h("div",null,e.title&&h("h3",null,e.title),e.subtitle&&h("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[q("text","Text"),fe("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...ea("Which field to show, a.b for one inside another.","title")],render:(e,a)=>h(e.level||"h2",a.attrs(ta(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Ue("text","Text",{hint:"A new line starts a new line."}),fe("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),fe("size","Size",[["","Normal"],["small","Small"]]),...ea("Which field to show, a.b for one inside another.","message")],render:(e,a)=>h("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...ta(e)}),String(e.text||"").split(`
`).flatMap((o,n)=>n?[h("br"),o]:[o]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Ue("text","Text"),fe("tone","Colour",xc)],render:(e,a)=>h("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[q("text","Text"),fe("tone","Colour",[["none","Grey"],...xc]),xt("dot","A dot before the word")],render:(e,a)=>h("span",a.attrs({class:ps(e.tone)}),e.dot&&h("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[Ue("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),xt("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let o=Ft(e.items).map(n=>{let[r,s]=n.split("|").map(i=>i.trim());return h("span",{class:ps(["success","warning","error","info"].includes(s)?s:"")},r)});return e.joined?h("span",a.attrs({class:"oui-chips"}),o):h("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),o)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[q("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),q("alt","What it shows",{hint:"Read out to people who cannot see it."}),fe("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>h("img",a.attrs({src:e.src||Im,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Ue("text","Code")],render:(e,a)=>h("pre",a.attrs({}),h("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Ue("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>h("div",a.attrs({}),Ze(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[q("label","Label"),q("value","Value"),...ea("Which field holds the figure, a.b for one inside another.","orders.today"),...fn()],render:(e,a)=>h("div",a.attrs({class:"oui-stat",...ta(e),...ro(e)}),h("div",{class:"oui-stat-label"},e.label),h("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[q("label","Label"),q("value","Value"),...ea("Which field holds the value, a.b for one inside another.","id"),...fn()],render:(e,a)=>h("div",a.attrs({class:"oui-tile",...ta(e),...ro(e)}),h("div",{class:"oui-tile-label"},e.label),h("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[q("label","Label"),q("value","Percent",{placeholder:"0\u2013100"}),...ea("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let o=Math.max(0,Math.min(100,Number(e.value)||0));return h("div",a.attrs({"data-progress":!0,...ta(e)}),h("div",{class:"oui-row",style:"justify-content: space-between"},h("span",{class:"oui-small"},e.label),h("span",{class:"oui-small oui-muted","data-percent":!0},`${o}%`)),h("div",{class:"oui-progress"},h("span",{style:`width: ${o}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[q("label","Label"),q("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),q("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),fe("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...ea("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let o=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),n=o?Math.round(Number(e.value)):null,r=e.tone==="accent"?"oui-ring-accent":n>=90?"oui-ring-error":n>=70?"oui-ring-warn":"";return h("div",a.attrs({class:["oui-ring",r].filter(Boolean).join(" "),style:o?`--p: ${Math.max(0,n)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...ta(e)}),h("span",{class:"oui-ring-dial"},o?`${n}%`:"\u2014"),e.label&&h("span",{class:"oui-ring-label"},e.label),e.sub&&h("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Ue("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Ue("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),q("empty","When the list is empty"),...ea("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let o=Em(e.columns),n=(r,s)=>r.kind==="badge"?h("td",null,s&&h("span",{class:ps(Lm(s))},s)):r.kind==="bold"?h("td",null,h("b",null,s)):h("td",{class:r.kind==="mono"?"oui-mono":r.kind==="number"?"oui-num":null},s);return h("div",a.attrs({class:"oui-table-wrap"}),h("table",{class:"oui-table",...ta(e),"data-empty":e.empty||null},h("thead",null,h("tr",null,o.map(r=>h("th",{"data-key":r.key,"data-kind":r.kind!=="text"?r.kind:null,class:r.kind==="number"?"oui-num":null},r.header)))),h("tbody",null,Ft(e.rows).map(r=>{let s=r.split("|").map(i=>i.trim());return h("tr",null,o.map((i,l)=>n(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[q("submit","Button"),ka("icon","Button icon"),q("message","Says when sent",{hint:"In a toast at the foot of the screen."}),q("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),fe("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),q("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>h("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),h("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},h("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),fe("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),q("placeholder","Grey example inside"),q("value","Starts with"),q("hint","Hint under it"),xt("required","Must be filled in")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("input",{id:o,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&h("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),q("placeholder","Grey example inside"),Ue("value","Starts with"),fe("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),q("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("textarea",{id:o,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&h("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),Ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."}),q("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,name:e.name||null},mn(e.options).map(n=>h("option",{value:n.value!==n.label?n.value:null,selected:n.value===e.value},n.label))),e.hint&&h("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[q("label","Words beside it"),q("name","Name",{hint:"The server gets true or false."}),xt("checked","Ticked at first")],render:(e,a)=>h("label",a.attrs({class:"oui-check"}),h("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[q("label","Setting"),q("hint","Hint under it"),q("name","Name",{hint:"The server gets true or false."}),xt("checked","On at first")],render:(e,a)=>h("label",a.attrs({class:"oui-setting"}),h("span",null,e.label,e.hint&&h("span",{class:"oui-hint"},e.hint)),h("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the number."}),q("min","Lowest"),q("max","Highest"),q("step","In steps of"),q("value","Starts at"),q("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),q("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=(d,p)=>d!==""&&Number.isFinite(Number(d))?Number(d):p,r=n(e.min,0),s=n(e.max,100),i=Math.min(Math.max(n(e.value,r),Math.min(r,s)),Math.max(r,s)),l=s>r?Math.round((i-r)/(s-r)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("div",{class:"oui-slider-row"},h("input",{id:o,type:"range",class:"oui-slider",name:e.name||null,min:String(r),max:String(s),step:e.step||null,value:String(i),"data-unit":c||null,style:`--p: ${l}`}),h("output",{class:"oui-slider-value",for:o},`${i}${c}`)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the picked point\u2019s value."}),Ue("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a point."}),fe("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),q("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=mn(e.options),r=n.length,s=Math.max(0,n.findIndex(d=>d.value===e.value)),i=(e.names||(r<=5?"all":"value"))==="all",l=d=>r>1?`calc(12px + (100% - 24px) * ${Math.round(d/(r-1)*1e4)/1e4})`:"12px",c=n[s]?n[s].label:"";return h("div",a.attrs({}),h("label",{for:o},e.label),h("select",{id:o,class:"oui-steps",name:e.name||null,"data-names":e.names||null},n.map((d,p)=>h("option",{value:d.value!==d.label?d.value:null,selected:p===s},d.label))),h("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${r>1?Math.round(s/(r-1)*1e4)/1e4:0}`},h("div",{class:"oui-steps-main"},h("div",{class:"oui-steps-track"},h("span",{class:"oui-steps-fill"}),n.map((d,p)=>h("span",{class:p<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(p)}`})),h("span",{class:"oui-steps-knob"})),h("div",{class:"oui-steps-names"},i&&n.map((d,p)=>h("span",{class:[p===0?"oui-first":p===r-1?"oui-last":"",p===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${p===0?"0":p===r-1?"100%":l(p)}`},d.label))),h("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,r-1)),step:"1",value:String(s),"aria-label":e.label||null,"aria-valuetext":c||null})),h("span",{class:"oui-steps-value"},i?"":c)),e.hint&&h("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),Ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>h("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&h("span",{class:"oui-label"},e.label),h("div",{class:"oui-choices"},mn(e.options).map(o=>h("label",{class:"oui-check"},h("input",{type:"radio",name:e.name||null,value:o.value,checked:o.value===e.value}),o.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Ue("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first"),q("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let o=mn(e.options),n=o.some(r=>r.value===e.value)?e.value:o[0]&&o[0].value;return h("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),o.map(r=>h("button",{type:"button",role:"tab",value:r.value!==r.label?r.value:null,"aria-selected":String(r.value===n)},r.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[q("label","Words"),ka(),fe("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),xt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),fe("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),q("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},q("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),xt("newTab","In a new tab",{show:e=>e.action==="link"}),q("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),fe("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),q("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let o=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),n=e.iconOnly&&e.icon,r={class:o,title:n?e.label:null,"aria-label":n?e.label:null},s=[e.icon&&a.icon(e.icon),!n&&e.label];if(e.action==="link")return h("a",a.attrs({...r,href:bn(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return h("button",a.attrs({type:"button",...r,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},fs=["Layout","Columns","Content","Data","Forms","Actions"],Ke=()=>`b${Math.random().toString(36).slice(2,9)}`,O=(e,a)=>{let o=Se[e],n={id:Ke(),type:e,props:{...o.props,...a}};return o.slots&&(n.slots=Object.fromEntries(Object.keys(o.slots).map(r=>[r,[]]))),n},ct=(e,a,o)=>{let n=Se[o];if(n&&n.onlyIn&&n.onlyIn!==e)return!1;if(!e)return!0;if(n&&n.pageOnly)return!1;let r=Se[e].slots[a];return!r.accepts||r.accepts.includes(o)};var oa=2,dt=(e,a,o)=>(e.slots[a]=o,e),nt=(e,a)=>dt(O("card",e),"body",a),aa=(e,a)=>dt(O("columns",a),"body",e),hn=(e,a=[])=>dt(O("header",e),"actions",a),Na={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[hn({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[hn({title:e,subtitle:"How things stand today",icon:"main"},[O("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),O("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),aa([O("stat",{label:"Orders today",value:"128",field:"orders"}),O("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),O("stat",{label:"New customers",value:"23",field:"customers"}),O("stat",{label:"Open questions",value:"4",field:"questions"})]),dt(nt({title:"Latest orders",subtitle:"The last few that came in"},[O("table",{field:""})]),"actions",[O("segmented",{options:`All
Paid
Pending`,value:"All"})]),aa([nt({title:"This month"},[O("progress",{label:"Monthly goal",value:"64"}),O("progress",{label:"Storage used",value:"38"})]),nt({title:"Messages"},[O("notice",{tone:"success",text:"All payments went through last night."}),O("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[hn({title:e,subtitle:"How the shop runs",icon:"settings"}),aa([nt({title:"Shop",subtitle:"Sent to the server when saved"},[dt(O("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[O("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),O("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),O("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),O("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),O("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),nt({title:"Payment",subtitle:"What customers can pay with"},[dt(O("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[O("checkbox",{label:"Card",name:"card",checked:!0}),O("checkbox",{label:"PayPal",name:"paypal",checked:!0}),O("checkbox",{label:"Invoice",name:"invoice",checked:!1}),O("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[hn({title:e,subtitle:"Everyone who ordered",icon:"user"},[O("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),O("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),nt({title:"",subtitle:""},[O("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let e=O("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(n,r)=>dt(O("colpane",{name:n}),"body",r),o=n=>O("colgroup",n);return e.slots.side=[o({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),o({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],e.slots.list=[a("general",[o({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[o({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[o({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[o({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[o({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],e.slots.main=[a("about",[nt({title:"About",subtitle:"This system"},[aa([O("tile",{label:"Name",value:"office-01"}),O("tile",{label:"Version",value:"1.1.4"}),O("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[nt({title:"Date and time"},[dt(O("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[O("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),O("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[nt({title:"Language"},[O("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[O("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),O("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[nt({title:"Firewall"},[O("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[nt({title:"Disks"},[O("progress",{label:"Used",value:"61"})])]),a("backup",[dt(O("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[O("text",{text:"Copying 1,204 files."})])])],[e]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let e=O("colshell",{side:!1,listTitle:"Machines"}),a=(r,s)=>dt(O("colpane",{name:r}),"body",s),o=(r,s)=>dt(O("detail",r),"body",s),n=(r,s,i)=>aa([O("tile",{label:"CPU",value:r}),O("tile",{label:"Memory",value:s}),O("tile",{label:"Disk",value:i})],{min:"sm"});return e.slots.list=[O("machines",{selected:"0"}),O("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],e.slots.main=[a("overview",[aa([O("stat",{label:"Running",value:"2"}),O("stat",{label:"Paused",value:"1"}),O("stat",{label:"Stopped",value:"1"})],{min:"sm"}),nt({title:"Load",subtitle:"All machines together"},[aa([O("ring",{label:"CPU",value:"55"}),O("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[o({},[n("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[o({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[n("87%","20 of 32 GB","410 GB")])]),a("win11",[o({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[O("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[o({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[O("text",{text:"Stopped.",tone:"muted"})])])],[e]}}},so=(e,a)=>{let o=Na[e]||Na.blank,n=a||o.page.title;return{id:Ke(),title:n,icon:o.page.icon,section:"",blocks:o.blocks(n)}},Mt=e=>({id:Ke(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),xn=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[Mt({label:"My profile",icon:"user",page:e}),Mt({label:"Change password",icon:"key",page:e}),Mt({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),bs=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||xn((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),hs=()=>{let e=[so("dashboard","Dashboard"),so("list","Customers"),{...so("settings","Settings"),section:"Admin"}];return{v:oa,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:xn(e[2].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:e}};var vn=Object.keys(qe),xs={},Fm=e=>{if(!(e in xs)){let a=document.createElement("div");jt(t("svg",null,qe[e]),a),xs[e]=a.firstChild?a.firstChild.innerHTML:""}return xs[e]},rt=e=>qe[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Fm(e)}</svg>`:"";var vs=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var yc=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var kc=`// The app's own script, written by the One UI page builder: it shows one page\r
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
`;var Nc=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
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
`;var _c=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var ys=e=>{let a=new Set,o={};for(let n of e.pages){let r=String(n.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=r;for(let i=2;a.has(s);i+=1)s=`${r}-${i}`;a.add(s),o[n.id]=s}return o},Sc=()=>["One UI by ",h("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),h("br"),"Designed by ",h("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],ws=(e,a,o=0)=>{let n=Se[e.type];if(!n)return null;let r=c=>e.slots&&e.slots[c]||[],s=c=>a.edit?{"data-slot":`${e.id}:${c}`,"data-empty":n.slots[c].empty,class:n.slots[c].optional?"oui-optional":null}:{},i=(c,d)=>[c,d].filter(Boolean).join(" ")||null,l={attrs:c=>a.edit?{...c,"data-bid":e.id,"data-type":e.type}:c,slot:(c,d,p)=>{let m=r(c);if(!m.length&&n.slots[c].optional&&!a.edit)return null;let u=s(c);return h(d,{...p,...u,class:i(p&&p.class,u.class)},m.map((f,x)=>ws(f,a,x)))},container:(c,d,p)=>{let m=s(c);return h(d,l.attrs({...p,...m,class:i(p&&p.class,m.class)}),r(c).map((u,f)=>ws(u,a,f)))},icon:c=>c?Ze(rt(c)):null,fieldId:c=>{let d=`f-${String(c||"field").replace(/[^\w-]+/g,"-")}`,p=d;for(let m=2;a.ids.has(p);m+=1)p=`${d}-${m}`;return a.ids.add(p),p},pageSlug:c=>a.slugs[c]||null,id:e.id,index:o,blocks:r,edit:!!a.edit};return n.render({...n.props,...e.props},l)},Ac=(e,a,o)=>h("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:o,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((n,r)=>ws(n,a,r))),Wm=(e,a,o)=>{let n=l=>h("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===o?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&Ze(rt(l.icon)),h("span",null,l.title)),r=e.pages.filter(l=>!l.section),s=[...new Set(e.pages.filter(l=>l.section).map(l=>l.section))],i=Xm[Rc(e)];return h("nav",{class:`oui-nav${i}`,"aria-label":a.t("Pages")},r.map(n),s.map(l=>[h("div",{class:"oui-nav-section"},l),e.pages.filter(c=>c.section===l).map(n)]))},Tc=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Mc={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},Ec=e=>a=>Mc[e]&&Mc[e][a]||a,wn=(e,a,o,n)=>h("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},Ze(rt(o)),n),Lc=(e,a)=>h("div",{class:"oui-look"},h("span",{class:"oui-label"},a("Mode")),h("div",{class:"oui-modes"},wn("data-set-dark","false","sun",a("Light")),wn("data-set-dark","true","moon",a("Dark"))),h("span",{class:"oui-label"},a("Surface")),h("div",{class:"oui-modes"},wn("data-set-glass","false","stop",a("Solid")),wn("data-set-glass","true","layers",a("Glass"))),e.colours?[h("span",{class:"oui-label"},a("Colour")),h("div",{class:"oui-row","data-look-colours":!0})]:null),qm=(e,a)=>h("details",{class:"oui-menu","data-look":!0},h("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},Ze(rt("sun"))),h("div",{class:"oui-menu-panel"},Lc(e,a.t))),Gm=e=>Number(e)>99?"99+":String(Number(e)||""),Oc=(e,a)=>h("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},Gm(e)),Vm=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Cc=(e,a,o)=>{let n=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=e.count||o&&e.countField,s=[e.icon&&Ze(rt(e.icon)),h("span",null,e.label||"Entry"),r&&Oc(e.count,{"data-count-field":o&&e.countField||null})];if(e.action==="link")return h("a",{class:n,role:"menuitem",href:bn(e.href)},s);let i={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?bn(e.then):null}:{}}[e.action]||{};return h("button",{type:"button",class:n,role:"menuitem",...i,"data-confirm":e.confirm||null},s)},Km=(e,a)=>{let o=e.user,n=o.items||[],r=n.filter(p=>!p.danger),s=n.filter(p=>p.danger),i=Vm(o.name),l=()=>h("hr",{class:"oui-menu-rule"}),c=a.t,d=o.badge||o.source?Oc(o.badge,{"data-badge":!0}):null;return h("details",{class:"oui-menu oui-user","data-user":!0,"data-source":o.source||null,"data-bid":a.edit?"@user":null},h("summary",{"aria-label":c("Account"),title:c("Account")},h("span",{class:"oui-avatar"},h("span",{"data-initials":!0},i),d),h("span",{class:"oui-user-name","data-field":"name"},o.name||"Account"),Ze(rt("chevronDown"))),h("div",{class:"oui-menu-panel",role:"menu"},h("div",{class:"oui-user-card"},h("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),h("div",null,h("b",{"data-field":"name"},o.name||"Account"),h("small",null,h("span",{class:"oui-tag","data-field":"tag",hidden:!o.tag},o.tag||""),h("span",{"data-field":"subtitle",hidden:!o.subtitle},o.subtitle||"")))),h("div",{"data-user-main":!0},o.look?h("button",{type:"button",class:"oui-menu-item","data-user-look":!0},Ze(rt("sun")),h("span",null,c("Appearance")),Ze(rt("chevronRight"))):null,o.look&&r.length?l():null,r.map(p=>Cc(p,a,!!o.source)),s.length&&(o.look||r.length)?l():null,s.map(p=>Cc(p,a,!!o.source))),o.look?h("div",{"data-user-lookview":!0,hidden:!0},h("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},Ze(rt("chevronLeft")),h("span",null,c("Appearance"))),Lc(e,c)):null))},Ym=(e,a)=>h("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},h("div",{class:"oui-brand"},h("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),h("div",null,h("h2",null,e.name||"My app"),e.subtitle&&h("p",null,e.subtitle))),e.top==="user"?Km(e,a):e.top==="look"?qm(e,a):null),Dc=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,Pc=(e,a,o)=>{let n=Dc(e),r=a.edit?e.pages.filter(i=>i.id===o):e.pages,s=o||e.pages[0]&&e.pages[0].id;return[Ym(e,a),n&&h("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},Wm(e,a,s),h("p",{class:"oui-credits"},Sc())),h("main",{class:"oui-main"},r.map((i,l)=>Ac(i,a,!a.edit&&l>0)),h("p",{class:"oui-credits oui-main-credits"},Sc()))]},Jm=["tile","raised","bar","corner"],Rc=e=>Jm.includes(e.mark)?e.mark:"bar",Xm={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},ks=e=>`${Dc(e)?"oui-app":"oui-app oui-app-single"} oui-mark-${Rc(e)}`,Ns=(e,a)=>({edit:a,slugs:ys(e),ids:new Set,t:Ec(e.lang)}),Ic=(e,a)=>Pc(bs(e),Ns(e,!0),a).filter(Boolean).map(un).join(""),Fc=(e,a)=>{let o=Ns(e,!1),n=e.pages.find(r=>r.id===a)||e.pages[0];return`${pn(Ac(n,o,!1))}
`},Bc=`${Nc.replace(/^@import [^\n]*\n/m,"").replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${_c.trim()}`,Zm=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),zc=e=>e.some(a=>Zm.has(a.type)||Object.values(a.slots||{}).some(zc)),Qm=e=>e.pages.some(a=>zc(a.blocks||[])),$c=e=>e.replace(/<\/(script)/gi,"<\\/$1"),e0=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,yn=(e,{inline:a=!0}={})=>{let o=bs(e),n=Ns(o,!1),r=Pc(o,n,null).filter(Boolean).map(m=>pn(m,"")).join(`

`),s=o.accent||"blue",i=o.colours?"data-default-accent":"data-accent",l=Ec(o.lang),c=kc.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(o.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(o).replace(/</g,"\\u003c"),p=It((o.logo||o.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${It(o.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${It(o.name||"My app")}</title>`,`    <link rel="icon" href="${It(e0(p))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${vs}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${It(s)}">
${$c(yc)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${It(s)}"><\/script>`,Qm(o)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${Bc}
    </style>`:null,"</head>",`<body class="${ks(o)}">`,"",r,"",`<script>
${$c(c)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var jc=`${vs}
${Bc}`;var t0={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},na=e=>e&&typeof e=="object"&&!Array.isArray(e),vt=(e,a="")=>e==null?a:String(e),_s=(e,a,o)=>{if(!na(e))return null;let n=vt(e.type),r=na(e.props)?{...e.props}:{};Se[n]||(o.push(`An element of an unknown kind (\u201C${n||"none"}\u201D) is kept as a box of your own HTML.`),r={html:`<!-- \u201C${n||"unknown"}\u201D from the imported project: ${JSON.stringify(r).replace(/--/g,"- -").slice(0,400)} -->`},n="html");let s=Se[n],i=typeof e.id=="string"&&e.id?e.id:Ke();for(;a.has(i);)i=Ke();a.add(i);let l={id:i,type:n,props:{...s.props,...r}};if(s.slots){l.slots={};let c=Object.keys(s.slots),d=na(e.slots)?e.slots:{};for(let p of c)l.slots[p]=(Array.isArray(d[p])?d[p]:[]).map(m=>_s(m,a,o)).filter(Boolean);for(let p of Object.keys(d))!c.includes(p)&&Array.isArray(d[p])&&l.slots[c[0]].push(...d[p].map(m=>_s(m,a,o)).filter(Boolean))}return l},Ss=(e,a,o,n)=>{let r=[];for(let s of e){if(s.slots)for(let i of Object.keys(s.slots))s.slots[i]=Ss(s.slots[i],s.type,i,n);if(ct(a,o,s.type))r.push(s);else if(s.type==="tab")r.push(...Ss(s.slots.body,a,o,n));else if(a==="tabs"){let i=O("tab",{label:Se[s.type].label});i.slots.body=[s],r.push(i)}else n.push(s)}return r},a0=(e,a)=>e.flatMap(o=>{let n=[],r=Ss([o],null,"root",n);return n.length&&a.push(`${n.length===1?"A page header was":`${n.length} page headers were`} inside a card or columns and now ${n.length===1?"is":"are"} on the page, after it.`),[...r,...n]}),o0=(e,a)=>{let o=new Set,n=new Set,r=(Array.isArray(e.pages)?e.pages:[]).filter(na).map((i,l)=>{let c=typeof i.id=="string"&&i.id?i.id:`p${Ke().slice(1)}`;for(;n.has(c);)c=`p${Ke().slice(1)}`;n.add(c);let d=a0((Array.isArray(i.blocks)?i.blocks:[]).map(p=>_s(p,o,a)).filter(Boolean),a);return{...i,id:c,title:vt(i.title,`Page ${l+1}`),icon:vt(i.icon,"file"),section:vt(i.section),blocks:d}}),s=na(e.user)?e.user:xn((r.find(i=>/setting/i.test(i.title))||{}).id||"");return{...e,name:vt(e.name,"My app"),subtitle:vt(e.subtitle),logo:vt(e.logo).slice(0,2),accent:vt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:vt(e.api),pages:r,user:{...s,badge:vt(s.badge),items:(Array.isArray(s.items)?s.items:[]).filter(na).map(i=>Mt({...i,id:typeof i.id=="string"&&i.id?i.id:Ke()}))}}},kn=e=>{if(!na(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],o=Number.isInteger(e.v)&&e.v>0?e.v:1,n=JSON.parse(JSON.stringify(e));o>oa&&a.push(`It was made with a newer page builder (version ${o}; this one is ${oa}). What this one does not know is kept as HTML of your own or left out.`);for(let r=o;r<oa;r+=1)n=t0[r](n);return n=o0({...n,v:oa},a),o<oa&&a.unshift(`Brought up to date from page builder version ${o}.`),{project:n,notes:a,from:o}};var n0=20*1024*1024,wt=class extends Error{},ne=e=>e?e.textContent.replace(/\s+/g," ").trim():"",Ge=e=>e?Array.from(e.children):[],ce=(e,a)=>e&&e.classList&&e.classList.contains(a),Y=(e,a)=>e&&e.getAttribute(a)||"",Nn=null,_a=e=>{if(!e)return"";if(!Nn){Nn=new Map;let a=document.createElement("div");for(let o of vn)a.innerHTML=rt(o),a.firstChild&&Nn.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),o)}return Nn.get(e.innerHTML.replace(/\s+/g," ").trim())||""},Sa=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Ms=(e,a)=>["success","warning","error","info"].find(o=>ce(e,`${a}-${o}`))||"",ra=e=>({source:Y(e,"data-source"),field:Y(e,"data-field"),refresh:Y(e,"data-refresh")}),Cs=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:Y(e,"data-state-source"),stateField:Y(e,"data-state-field"),stateRefresh:Y(e,"data-state-refresh")};let a=Y(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},Uc=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:Y(e,"href"),newTab:Y(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(Y(e,"data-goto"))}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:Y(e,"data-action"),method:Y(e,"data-method")||"POST",message:Y(e,"data-success"),then:Y(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:Y(e,"data-toast")}:{action:"none"},_n=e=>e.map(([a,o])=>a&&a!==o?`${a} | ${o}`:o).join(`
`),r0=(e,a)=>{let o=e.tagName.toLowerCase(),n=i=>i.flatMap(l=>As(l,a)),r=(i,l,c)=>(i.slots[l]=c,i);if(o==="header"&&ce(e,"oui-header")){let i=e.querySelector(".oui-header-title");return r(O("header",{title:ne(i&&i.querySelector("h1")),subtitle:ne(i&&i.querySelector("p")),icon:_a(Sa(e.querySelector(".oui-icon-tile")))}),"actions",n(Ge(e.querySelector(".oui-header-actions"))))}if(ce(e,"oui-card")){let i=e.querySelector(":scope > .oui-card-header"),l=e.querySelector(":scope > .oui-card-body"),c=O("card",{title:ne(i&&i.querySelector("h3")),subtitle:ne(i&&i.querySelector(":scope > div > p")),glass:ce(e,"oui-glass"),...Cs(e)});return c.slots.actions=n(Ge(i&&i.querySelector(":scope > .oui-row"))),c.slots.body=n(l?Ge(l):Ge(e).filter(d=>d!==i)),c}if(ce(e,"oui-tabs-box")){let l=Ge(e.querySelector(":scope > .oui-tabs")).map(c=>{let d=e.ownerDocument.getElementById(Y(c,"aria-controls"));return r(O("tab",{label:ne(c.querySelector("span:not(.oui-tab-count)"))||ne(c),icon:_a(Sa(c)),count:ne(c.querySelector(".oui-tab-count"))}),"body",n(Ge(d)))});return r(O("tabs"),"body",l)}if(ce(e,"oui-grid")){let i=Y(e,"style");return r(O("columns",{min:/10rem/.test(i)?"sm":/20rem/.test(i)?"lg":"md"}),"body",n(Ge(e)))}if(ce(e,"oui-chips"))return O("chips",{joined:!0,items:Ge(e).map(i=>`${ne(i)} | ${Ms(i,"oui-badge")||"none"}`).join(`
`)});if(ce(e,"oui-row")){let i=Y(e,"style");return r(O("row",{justify:/space-between/.test(i)?"between":/flex-end/.test(i)?"end":"start"}),"body",n(Ge(e)))}if(o==="hr")return O("divider");if(/^h[1-6]$/.test(o))return O("heading",{level:o>"h3"?"h3":o,text:ne(e),...ra(e)});if(o==="p"&&!ce(e,"oui-hint")){let i=[],l="";return e.childNodes.forEach(c=>{c.nodeName==="BR"?(i.push(l),l=""):l+=c.textContent}),i.push(l),O("text",{text:i.map(c=>c.replace(/\s+/g," ").trim()).join(`
`),tone:ce(e,"oui-muted")?"muted":"",size:ce(e,"oui-small")?"small":"",...ra(e)})}if(ce(e,"oui-notice"))return O("notice",{text:ne(e),tone:Ms(e,"oui-notice")||"info"});if(ce(e,"oui-badge"))return O("badge",{text:ne(e),tone:Ms(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(o==="img"){let i=Y(e,"src"),l=/height:\s*(\d+)px/.exec(Y(e,"style"));return O("image",{src:i.startsWith("data:image/svg+xml")?"":i,alt:Y(e,"alt"),height:l?l[1]:""})}if(o==="pre")return O("code",{text:e.textContent});if(ce(e,"oui-stat"))return O("stat",{label:ne(e.querySelector(".oui-stat-label")),value:ne(e.querySelector(".oui-stat-value")),...ra(e),...Cs(e)});if(ce(e,"oui-tile"))return O("tile",{label:ne(e.querySelector(".oui-tile-label")),value:ne(e.querySelector(".oui-tile-value")),...ra(e),...Cs(e)});if(ce(e,"oui-ring")){let i=ne(e.querySelector(".oui-ring-dial"));return O("ring",{label:ne(e.querySelector(".oui-ring-label")),sub:ne(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(i)?String(parseFloat(i)):"",tone:ce(e,"oui-ring-accent")?"accent":"",...ra(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&o==="div"){let i=e.querySelector(".oui-progress > span"),l=/width:\s*([\d.]+)%/.exec(Y(i,"style")),c=e.querySelector(".oui-small:not([data-percent])");return O("progress",{label:ne(c),value:l?l[1]:"0",...ra(e)})}if(ce(e,"oui-progress")){let i=/width:\s*([\d.]+)%/.exec(Y(e.querySelector("span"),"style"));return O("progress",{label:"",value:i?i[1]:"0"})}let s=o==="table"?e:ce(e,"oui-table-wrap")&&e.querySelector("table");if(s){let l=Array.from(s.querySelectorAll("thead th")).map(d=>{let p=Y(d,"data-kind"),m=Y(d,"data-key");return[ne(d),m,p].filter((u,f)=>f===0||u).join(" | ")}),c=Array.from(s.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(ne).join(" | "));return O("table",{columns:l.join(`
`),rows:c.join(`
`),empty:Y(s,"data-empty")||"Nothing here yet.",...ra(s)})}if(o==="form"){let i=e.querySelector('button[type="submit"]'),l=e.querySelector(":scope > .oui-stack"),c=l?Ge(l):Ge(e).filter(d=>!(i&&d.contains(i)));return r(O("form",{submit:ne(i)||"Save",icon:_a(Sa(i)),message:Y(e,"data-success"),url:Y(e,"data-action"),method:Y(e,"data-method")||"POST",source:Y(e,"data-source")}),"body",n(c))}if(o==="label"&&ce(e,"oui-setting")){let i=e.querySelector("input"),l=e.querySelector(":scope > span"),c=l&&l.querySelector(".oui-hint"),d=l?Array.from(l.childNodes).filter(p=>p!==c).map(p=>p.textContent).join("").trim():ne(e);return O("switch",{label:d,hint:ne(c),name:Y(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(o==="label"&&ce(e,"oui-check")){let i=e.querySelector("input");return O("checkbox",{label:ne(e),name:Y(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(Y(e,"role")==="radiogroup"){let i=Array.from(e.querySelectorAll('input[type="radio"]')),l=i.find(c=>c.hasAttribute("checked"));return O("radios",{label:ne(e.querySelector(".oui-label"))||Y(e,"aria-label"),name:Y(i[0],"name"),options:_n(i.map(c=>[Y(c,"value"),ne(c.closest("label"))])),value:l?Y(l,"value"):""})}if(ce(e,"oui-segmented")){let i=Array.from(e.querySelectorAll(":scope > button")),l=i.find(c=>Y(c,"aria-selected")==="true");return O("segmented",{options:_n(i.map(c=>[Y(c,"value"),ne(c)])),value:l?Y(l,"value")||ne(l):"",name:Y(e,"data-name")})}if((o==="button"||o==="a")&&ce(e,"oui-btn")){let i=["primary","outline","ghost","success","warning","danger"].find(d=>ce(e,`oui-btn-${d}`))||"",l=_a(Sa(e)),c=ce(e,"oui-btn-icon");return O("button",{label:(c?Y(e,"aria-label")||Y(e,"title"):ne(e))||"Button",icon:l,variant:i,iconOnly:c&&!!l,confirm:Y(e,"data-confirm"),...Uc(e,a.slugToId)})}if(o==="div"&&!e.className){let i=e.querySelector(":scope > label"),l=ne(e.querySelector(":scope > .oui-hint")),c={label:ne(i),hint:l},d=e.querySelector("input.oui-slider");if(d)return O("slider",{...c,name:Y(d,"name"),min:Y(d,"min")||"0",max:Y(d,"max")||"100",step:Y(d,"step"),value:Y(d,"value"),unit:Y(d,"data-unit").trim()});let p=e.querySelector(":scope > select.oui-steps");if(p){let x=Array.from(p.options),v=x.find(g=>g.hasAttribute("selected"))||x[0];return O("steps",{...c,name:Y(p,"name"),options:_n(x.map(g=>[Y(g,"value"),ne(g)])),value:v?Y(v,"value")||ne(v):"",names:Y(p,"data-names")})}let m=e.querySelector(":scope > select");if(m){let x=Array.from(m.options),v=x.find(g=>g.hasAttribute("selected"))||x[0];return O("select",{...c,name:Y(m,"name"),options:_n(x.map(g=>[Y(g,"value"),ne(g)])),value:v?Y(v,"value")||ne(v):""})}let u=e.querySelector(":scope > textarea");if(u)return O("textarea",{...c,name:Y(u,"name"),placeholder:Y(u,"placeholder"),value:u.textContent,rows:["2","3","5","8"].includes(Y(u,"rows"))?Y(u,"rows"):"3"});let f=e.querySelector(":scope > input");if(f&&i)return O("input",{...c,name:Y(f,"name"),type:Y(f,"type")||"text",placeholder:Y(f,"placeholder"),value:Y(f,"value"),required:f.hasAttribute("required")})}return null},s0=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||ce(e,"oui-credits")||ce(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function As(e,a){if(s0(e))return[];let o=r0(e,a);if(o)return[o];let n=e.tagName.toLowerCase();if(["div","section","main","article"].includes(n)&&!e.id&&Ge(e).length&&Array.from(e.attributes).every(s=>s.name==="class"&&/^(oui-stack|oui-page)?$/.test(s.value.trim())))return Ge(e).flatMap(s=>As(s,a));let r=`${n}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(r,(a.kept.get(r)||0)+1),[O("html",{html:e.outerHTML})]}var i0=e=>{let a=e.body,o=Array.from(e.querySelectorAll("[data-page]")),n=e.querySelector(".oui-titlebar"),r=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let i=(o.length?o:[e.querySelector(".oui-main")||a]).map((g,S)=>{let y=Y(g,"data-page"),$=y&&r.find(E=>Y(E,"href")===`#${y}`),N="";if($){for(let E=$.previousElementSibling;E;E=E.previousElementSibling)if(ce(E,"oui-nav-section")){N=ne(E);break}}return{el:g,slug:y,page:{id:`p${Ke().slice(1)}`,title:ne($&&$.querySelector("span"))||ne(g.querySelector("h1"))||(y?y.replace(/-/g," "):`Page ${S+1}`),icon:_a(Sa($))||"file",section:N,blocks:[]}}}),l={kept:new Map,slugToId:g=>(i.find(S=>S.slug===g)||{page:{}}).page.id||""};for(let g of i){let S=g.el===a?Ge(a).filter(y=>!ce(y,"oui-titlebar")&&!ce(y,"oui-sidebar")):Ge(g.el);g.page.blocks=S.flatMap(y=>As(y,l))}let c={v:2,pages:i.map(g=>g.page)},d=[];if(n){c.name=ne(n.querySelector(".oui-brand h2"))||"My app",c.subtitle=ne(n.querySelector(".oui-brand p")),c.logo=ne(n.querySelector(".oui-logo")).slice(0,2);let g=n.querySelector(".oui-user");if(c.top=g?"user":n.querySelector("[data-look]")?"look":"none",g){let S=Array.from(g.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(y=>!y.hasAttribute("data-user-look"));c.user={name:ne(g.querySelector(".oui-user-name"))||"Account",tag:ne(g.querySelector(".oui-tag")),subtitle:ne(g.querySelector('[data-field="subtitle"]')),source:Y(g,"data-source"),badge:ne(g.querySelector("[data-badge]")),look:!!g.querySelector("[data-user-look]"),items:S.map(y=>Mt({label:ne(y.querySelector("span"))||ne(y),icon:_a(Sa(y)),danger:ce(y,"oui-menu-item-danger"),confirm:Y(y,"data-confirm"),count:ne(y.querySelector(".oui-count")).replace("+",""),countField:Y(y.querySelector(".oui-count"),"data-count-field"),...Uc(y,l.slugToId)}))}}}let p=e.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(p&&ce(p,"oui-nav-corner")?"corner":p&&ce(p,"oui-nav-raised")?"raised":p&&ce(p,"oui-nav-tile")?"tile":"bar"),c.nav=ce(a,"oui-app-single")&&i.length>1?"never":"auto";let u=e.querySelector("script[data-accent], script[data-default-accent]");u&&(c.accent=Y(u,"data-accent")||Y(u,"data-default-accent"),c.colours=u.hasAttribute("data-default-accent"));let f=Y(e.documentElement,"lang");["en","de","fr","es","ru"].includes(f)&&(c.lang=f);let x=Array.from(e.querySelectorAll("script:not([src])")).map(g=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(g.textContent)).find(Boolean);if(x)try{c.api=x[1].startsWith('"')?JSON.parse(x[1]):x[1].slice(1,-1)}catch{}if(!c.pages.reduce((g,S)=>g+S.blocks.length,0)&&!n)return null;if(l.kept.size){let g=Array.from(l.kept).map(([S,y])=>y>1?`${S} (${y}\xD7)`:S).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${g}.`)}return{project:c,notes:d,frame:!!n}},l0=e=>{let a;try{a=JSON.parse(e)}catch(n){throw new wt(`This looks like JSON, but it can\u2019t be read: ${n.message}.`)}let o=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!o||!Array.isArray(o.pages))throw new wt('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return o},Hc=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new wt("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>n0)throw new wt("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new wt("This is not a text file: the page builder imports HTML files and JSON.");let o=a.trim();if(o[0]==="{"||o[0]==="[")return{...$s(l0(o)),kind:"json",frame:!0};if(!o.includes("<"))throw new wt("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let n=new DOMParser().parseFromString(a,"text/html"),r=n.querySelector("script#one-ui-builder"),s=[];if(r)try{return{...$s(JSON.parse(r.textContent)),kind:"file",frame:!0}}catch(c){s.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let i=i0(n);if(!i)throw new wt("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=$s(i.project);return{project:l.project,notes:[...s,...i.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:i.frame}};function $s(e){try{return kn(e)}catch(a){throw new wt(`This is not a page builder project. ${a.message}`)}}var Wc=e=>{let a=o=>(o||[]).reduce((n,r)=>n+(r.type==="html"?1:0)+Object.values(r.slots||{}).reduce((s,i)=>s+a(i),0),0);return e.pages.reduce((o,n)=>o+a(n.blocks),0)};var Ae=(e,a,o=null,n="root")=>{for(let r=0;r<e.length;r+=1){let s=e[r];if(s.id===a)return{block:s,list:e,index:r,parent:o,slot:n};if(s.slots)for(let i of Object.keys(s.slots)){let l=Ae(s.slots[i],a,s,i);if(l)return l}}return null},Ts=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",qc=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[o,n]=a.split(":"),r=Ae(e.blocks,o);return!r||!r.block.slots||!r.block.slots[n]?null:{list:r.block.slots[n],parent:r.block,slot:n}},Gc=(e,a)=>e.id===a||Object.values(e.slots||{}).some(o=>o.some(n=>Gc(n,a))),io=e=>({...e,id:Ke(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,o])=>[a,o.map(io)]))}),Es=(e,a,o,n)=>{let r=Ae(e.blocks,a),s=qc(e,o);if(!r||!s||s.parent&&Gc(r.block,s.parent.id))return!1;let i=n;return r.list===s.list&&r.index<i&&(i-=1),r.list.splice(r.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,r.block),!0},Ls=(e,a,o,n)=>{let r=qc(e,o);return r?(r.list.splice(n==null?r.list.length:Math.max(0,Math.min(n,r.list.length)),0,a),!0):!1};var c0=`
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
`,d0="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",u0=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${d0}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${jc}</style><style>${c0}</style></head><body class="oui-app"></body></html>`,p0=1080,m0={desktop:null,tablet:820,phone:390},g0=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},Vc=12,Os=(e,a,o,n)=>{let r=e.elementFromPoint(a,o);if(!r||n.id&&r.closest(`[data-bid="${n.id}"]`))return null;let s=r.closest("[data-slot]");!s&&r.closest(".oui-main")&&(s=e.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let f=e.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!f)break;let x=f.getBoundingClientRect();if(o-x.top>=Vc&&x.bottom-o>=Vc)break;i=f,s=f.parentElement&&f.parentElement.closest("[data-slot]")}for(;s;){let f=s.dataset.slot,[x,v]=f==="@root"?[null,null]:f.split(":"),g=x&&e.querySelector(`[data-bid="${x}"]`);if(!g||ct(g.dataset.type,v,n.type))break;i=g,s=g.parentElement&&g.parentElement.closest("[data-slot]")}if(!s||s.dataset.slot==="@root"&&!ct(null,"root",n.type))return null;let l=Array.from(s.children).filter(f=>f.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=g0(s),d=i;if(!d){let f=1/0;for(let x of l){let v=x.getBoundingClientRect(),g=Math.max(v.left-a,0,a-v.right)+4*Math.max(v.top-o,0,o-v.bottom);g<f&&(f=g,d=x)}}let p=d.getBoundingClientRect(),m=c&&o>=p.top&&o<=p.bottom,u=m?a<p.left+p.width/2:o<p.top+p.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(u?0:1),slot:s,best:d,before:u,across:m,kids:l}},Sn=(e,a)=>{let o=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){o.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),o.style.display="none";return}let n=a.best.getBoundingClientRect(),r=a.kids.indexOf(a.best),s=a.kids[a.before?r-1:r+1],i=s&&s.getBoundingClientRect(),l=o.style;if(a.across){let c=a.before?n.left:n.right,d=i&&Math.abs(i.top-n.top)<n.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${n.top}px`,width:"3px",height:`${n.height}px`})}else{let c=a.before?n.top:n.bottom,d=i&&(a.before?i.bottom<=n.top:i.top>=n.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${n.left}px`,top:`${d-1.5}px`,width:`${n.width}px`,height:"3px"})}},Yc=e=>e.closest(".oui-cols-side")?"side":e.closest(".oui-cols-list")?"list":e.closest(".oui-cols-main")?"main":null,Kc=(e,a,o)=>{e.querySelectorAll('[data-type="colshell"]').forEach(n=>{let r=n.dataset.bid,s=o[r]||(o[r]={view:null,panes:{}}),i=n.querySelector(":scope > .oui-cols-side"),l=i?"side":"list",c=Array.from(n.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(g=>g.dataset.opens),d=a?a.dataset.bid:null,p=d!==s.picked;s.picked=d,new Set(Array.from(n.querySelectorAll('[data-type="colpane"]')).map(g=>g.parentNode)).forEach(g=>{let S=Array.from(g.children).filter(E=>E.dataset.type==="colpane"),y=g.dataset.slot,$=a&&S.find(E=>E.contains(a));$&&p&&(s.panes[y]=$.dataset.bid);let N=S.find(E=>E.dataset.bid===s.panes[y])||S.find(E=>c.includes(E.dataset.pane))||S[0];S.forEach(E=>{E.hidden=E!==N})});let u=a&&a!==n&&n.contains(a)&&Yc(a);u&&p&&(s.view=u);let f=s.view==="side"&&!i?l:s.view||l,x=n.getBoundingClientRect().width,v=x<(Number(n.dataset.narrowBelow)||768);n.dataset.narrow=v?"1":"0",n.dataset.view=v?f:"all",i&&i.classList.toggle("is-rail",!v&&x<(Number(n.dataset.railBelow)||0))})},f0=(e,a,o,n)=>{let r=a.closest('[data-type="colshell"]');if(!r)return!1;let s=o[r.dataset.bid]||(o[r.dataset.bid]={view:null,panes:{}}),i=r.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return s.view=l.dataset.colsBack,s.picked=n,!0;let c=a.closest(".oui-col-row");if(!c)return!1;s.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,p=d&&Array.from(r.querySelectorAll('[data-type="colpane"]')).find(u=>u.dataset.pane===d);p&&(s.panes[p.parentNode.dataset.slot]=p.dataset.bid);let m=Yc(c);return i&&m!=="main"&&(s.view=m==="side"?"list":"main"),!0},b0=({project:e,pageId:a,selected:o,device:n,drag:r,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let p=U(null),m=U(null),[u,f]=k(null),[x,v]=k({w:0,h:0}),g=U({}),S=U({}),y=U({});g.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:o},j(()=>{let M=new ResizeObserver(([G])=>v({w:G.contentRect.width,h:G.contentRect.height}));return M.observe(p.current),()=>M.disconnect()},[]);let $=M=>{let G=M.getElementById("sel-tag"),T=g.current.selected,I=T&&T!=="@app"&&M.querySelector(`[data-bid="${T}"]`);if(!G)return;if(!I){G.style.display="none";return}let Z=I.getBoundingClientRect();if(!Z.width&&!Z.height){G.style.display="none";return}G.textContent=T==="@user"?"User menu":(Se[I.dataset.type]||{}).label||"",Object.assign(G.style,{display:"block",left:`${Math.max(0,Z.left-2)}px`,top:`${Math.max(0,Z.top-22)}px`})},N=()=>{let M=m.current.contentDocument,G=null,T=()=>{r.current=null,G=null,Sn(M,null),M.body.classList.remove("is-dragging"),M.querySelectorAll(".is-dragged").forEach(D=>D.classList.remove("is-dragged"))};M.addEventListener("click",D=>{if(D.preventDefault(),Z)return;let R=D.target.closest("[data-page-id]");if(R){g.current.onPage(R.dataset.pageId);return}let F=D.target.closest("[data-tab-for]");if(F){g.current.onSelect(F.dataset.tabFor);return}if(f0(M,D.target,y.current,g.current.selected)){let me=D.target.closest("[data-cols-back]"),K=me?g.current.selected:D.target.closest("[data-bid]").dataset.bid;if(Kc(M,K&&M.querySelector(`[data-bid="${K}"]`),y.current),me)return}let X=D.target.closest("[data-bid]");g.current.onSelect(X?X.dataset.bid:null)},!0),M.addEventListener("submit",D=>D.preventDefault(),!0),M.addEventListener("contextmenu",D=>{if(D.preventDefault(),I&&I.moving)return;let R=m.current.getBoundingClientRect(),F=R.width/m.current.offsetWidth||1,X=D.target.closest("[data-bid]");g.current.onMenu({id:X?X.dataset.bid:null,x:R.left+D.clientX*F,y:R.top+D.clientY*F})}),M.addEventListener("keydown",D=>g.current.onKey(D)),M.addEventListener("scroll",()=>$(M),!0);let I=null,Z=!1;M.addEventListener("dragstart",D=>D.preventDefault()),M.addEventListener("pointerdown",D=>{if(D.button!==0||D.pointerType==="touch")return;let R=D.target.closest("[data-bid]");!R||R.dataset.bid.startsWith("@")||(I={el:R,id:R.dataset.bid,type:R.dataset.type,x:D.clientX,y:D.clientY,moving:!1})}),M.addEventListener("pointermove",D=>{if(!I)return;if(!I.moving){if(Math.hypot(D.clientX-I.x,D.clientY-I.y)<6)return;I.moving=!0,r.current={id:I.id,type:I.type},g.current.onSelect(I.id),I.el.classList.add("is-dragged"),M.body.classList.add("is-dragging","is-moving");try{I.el.setPointerCapture(D.pointerId)}catch{}}let R=M.defaultView,F=M.querySelector(".oui-main"),X=D.clientY<40?-14:D.clientY>R.innerHeight-40?14:0;X&&(F&&F.scrollHeight>F.clientHeight?F.scrollTop+=X:R.scrollBy(0,X)),G=Os(M,D.clientX,D.clientY,r.current),Sn(M,G)});let Q=D=>{if(!I)return;let R=I;if(I=null,!R.moving)return;let F=D.type==="pointerup"?G:null;T(),M.body.classList.remove("is-moving"),Z=!0,setTimeout(()=>{Z=!1},0),F&&g.current.onDrop({id:R.id,type:R.type},F.key,F.index)};M.addEventListener("pointerup",Q),M.addEventListener("pointercancel",Q),M.addEventListener("dragover",D=>{r.current&&(G=Os(M,D.clientX,D.clientY,r.current),Sn(M,G),G&&(D.preventDefault(),D.dataTransfer.dropEffect=r.current.id?"move":"copy"))}),M.addEventListener("dragleave",D=>{(!D.relatedTarget||D.relatedTarget.ownerDocument!==M)&&(G=null,Sn(M,null))}),M.addEventListener("drop",D=>{D.preventDefault();let R=r.current,F=G||R&&Os(M,D.clientX,D.clientY,R);T(),R&&F&&g.current.onDrop(R,F.key,F.index)}),M.addEventListener("dragend",T),M.clearDrag=T,f(M)};j(()=>{if(!u)return;let M=()=>{r.current&&u.body.classList.add("is-dragging")},G=()=>u.clearDrag();return document.addEventListener("dragstart",M),document.addEventListener("dragend",G),()=>{document.removeEventListener("dragstart",M),document.removeEventListener("dragend",G)}},[u]);let E=e.accent;j(()=>{if(!u)return;let M=document.documentElement,G=()=>{u.documentElement.classList.toggle("dark",M.classList.contains("dark")),u.documentElement.classList.toggle("glass",M.classList.contains("glass")),u.documentElement.setAttribute("style",M.getAttribute("style")||""),Ra(E,"blue",u.documentElement)};G();let T=new MutationObserver(G);return T.observe(M,{attributes:!0,attributeFilter:["class","style"]}),()=>T.disconnect()},[u,E]),j(()=>{if(!u)return;let M=u.querySelector(".oui-main"),G=M?M.scrollTop:0,T=u.scrollingElement?u.scrollingElement.scrollTop:0;u.body.className=ks(e);let I=u.createElement("template");I.innerHTML=`${Ic(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,I.content.querySelectorAll("meta, base").forEach(Q=>Q.remove()),u.body.replaceChildren(I.content);let Z=u.querySelector(".oui-main");Z&&(Z.scrollTop=G),u.scrollingElement&&(u.scrollingElement.scrollTop=T)},[u,e,a]),j(()=>{if(!u)return;u.querySelectorAll(".is-picked").forEach(G=>G.classList.remove("is-picked"));let M=o&&u.querySelector(`[data-bid="${o}"]`);if(u.querySelectorAll("details[data-bid]").forEach(G=>{G.open=G.dataset.bid===o}),u.querySelectorAll('[data-type="tabs"]').forEach(G=>{let T=Array.from(G.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!T.length)return;let I=M&&T.find(Q=>Q.contains(M));I&&(S.current[G.dataset.bid]=I.dataset.bid);let Z=T.find(Q=>Q.dataset.bid===S.current[G.dataset.bid])||T[0];T.forEach(Q=>{Q.hidden=Q!==Z}),G.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(Q=>Q.setAttribute("aria-selected",String(Q.dataset.tabFor===Z.dataset.bid)))}),Kc(u,M,y.current),M){M.classList.add("is-picked");let G=M.getBoundingClientRect(),T=u.defaultView;(G.bottom<0||G.top>T.innerHeight)&&M.scrollIntoView({block:"center"})}$(u)},[u,e,a,o,n,x.w]);let W=m0[n]||Math.max(x.w,p0),V=x.w?Math.min(1,x.w/W):1,ae=n!=="desktop";return t("div",{ref:p,className:`relative h-full w-full overflow-hidden rounded-2xl ${ae?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:u0,sandbox:"allow-same-origin allow-scripts",onLoad:N,className:`absolute top-0 border-0 bg-transparent ${ae?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${W}px`,height:`${x.h/V}px`,left:`${Math.max(0,(x.w-W*V)/2)}px`,transform:`scale(${V})`,transformOrigin:"top left"}}))},Jc=b0;var Ma=({icon:e,title:a,subtitle:o,actions:n,children:r})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Je,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},o))),n&&t("div",{className:"flex items-center gap-0.5 shrink-0"},n)),t("div",{className:"p-3 space-y-3"},r)),h0=({value:e,onChange:a,optional:o})=>{let[n,r]=k(!1),[s,i]=k(""),l=vn.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>r(!n),"aria-expanded":n,className:`${Ie} flex! items-center gap-2 text-left`},e?t(L,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(L,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${n?"rotate-180":""}`})),n&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Ie,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},o&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),r(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(L,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),r(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(L,{icon:c}))))))},x0=({f:e,value:a,onChange:o,pages:n})=>{let r=`insp-${e.key}`,s=e.hint&&t("p",{className:St},e.hint);if(e.type==="toggle")return t("div",null,t(_t,{size:"sm",checked:!!a,onChange:o},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:r,rows:e.rows||3,spellcheck:!e.mono,className:`${Ie} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>o(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...n.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:r,className:Ie,value:a??"",onChange:c=>o(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t(h0,{value:a,onChange:o,optional:!0}):e.type==="accent"?i=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},Lt.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>o(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Ht(l)}}))):i=t("input",{id:r,className:Ie,value:a??"",placeholder:e.placeholder,onInput:l=>o(l.currentTarget.value)});return t("div",null,t("label",{className:_e,htmlFor:e.type==="icon"||e.type==="accent"?void 0:r},e.label),i,s)},sa=({fields:e,values:a,onChange:o,pages:n})=>e.filter(r=>!r.show||r.show(a)).map(r=>t(x0,{key:r.key,f:r,value:a[r.key],onChange:s=>o(r.key,s),pages:n})),Xc=({block:e,pages:a,onProp:o,onParent:n,onUp:r,onDown:s,onCopy:i,onDelete:l})=>{let c=Se[e.type],d=c.fields.filter(m=>m.group!=="backend"),p=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(w,null,t(Ma,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(w,null,n&&t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Pick what holds it"),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:r},"Move up (Alt+\u2191)"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(sa,{fields:d,values:e.props,onChange:o,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),p.length>0&&t(Ma,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(sa,{fields:p,values:e.props,onChange:o,pages:a})))},Zc=({project:e,page:a,onPage:o,onLeft:n,onRight:r,onCopy:s,onDelete:i})=>t(Ma,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${ys(e)[a.id]}`,actions:t(w,null,t(H,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Earlier in the page list"),t(H,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:r},"Later in the page list"),t(H,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(sa,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:o})),Ds=({project:e,onApp:a,onUser:o,onRestart:n})=>t(Ma,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(sa,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:Tc,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,s)=>a(r,r==="logo"?s.slice(0,2):s)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(H,{variant:"secondary",size:"xs",icon:"user",onClick:o},"The user menu"),t(H,{variant:"secondary",size:"xs",icon:"rollback",onClick:n},"Start again from the sample"))),v0=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],w0=({items:e,pages:a,onItems:o,onAdd:n})=>{let[r,s]=k(null);return t("div",{className:"space-y-1.5"},e.map((i,l)=>t("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":r===i.id,onClick:()=>s(r===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?t(L,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},i.label||"Entry")),t(H,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>o(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(H,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>o(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>o(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),r===i.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(sa,{fields:v0,values:i,pages:a,onChange:(c,d)=>o(p=>{p[l][c]=d},`entry:${i.id}:${c}`)})))),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(n())},"Entry"))},Qc=({project:e,onUser:a,onItems:o,onAdd:n,onApp:r})=>{let s=e.user;return t(w,null,t(Ma,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(H,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:r},"The app\u2019s settings")},t(sa,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),t("div",null,t("span",{className:_e},"Entries"),t(w0,{items:s.items||[],pages:e.pages,onItems:o,onAdd:n}))),t(Ma,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(sa,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var ad="oneui_builder",y0=100,k0=()=>{try{let e=JSON.parse(localStorage.getItem(ad));if(e&&Array.isArray(e.pages)&&e.pages.length)return kn(e).project}catch{}return hs()},Ps=e=>JSON.parse(JSON.stringify(e)),Is=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Fs=(e,a,o="text/html")=>{let n=URL.createObjectURL(new Blob([a],{type:o})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},ed=e=>{let a=O(e);if(e==="form"&&(a.slots.body=[O("input")]),e==="tabs"){let o=O("tab",{label:"Overview",icon:"main"});o.slots.body=[O("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[o,O("tab",{label:"Details",icon:"list"})]}return a},N0=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),fs.map(o=>t("div",{key:o},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},o),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(Se).filter(([,n])=>n.group===o).map(([n,r])=>t("button",{key:n,type:"button",draggable:!0,title:r.hint||r.label,onDragStart:s=>{e.current={type:n},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",n)},onDragEnd:()=>{e.current=null},onClick:()=>a(n),className:`${Xe} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(L,{icon:r.icon,size:18}),t("span",{className:"max-w-full truncate"},r.label))))))),_0=({open:e,onClose:a,project:o,pageId:n})=>{let[r,s]=k("app"),[i,l]=k("inline"),c=Pa(()=>e?r==="app"?yn(o,{inline:i==="inline"}):r==="project"?`${JSON.stringify(o,null,2)}
`:Fc(o,n):"",[e,r,i,o,n]),d=o.pages.find(p=>p.id===n);return t(Re,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(w,null,t(H,{variant:"secondary",icon:"close",onClick:a},"Close"),t(H,{variant:"secondary",icon:"copy",onClick:async()=>he(await tn(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),r==="app"&&t(H,{icon:"download",onClick:()=>Fs(Is(o),c)},"Download"),r==="project"&&t(H,{icon:"download",onClick:()=>Fs(Is(o).replace(/\.html$/,".json"),c,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(bt,{value:r,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),r==="app"&&t(bt,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},r==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":r==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(w,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},S0=({open:e,onClose:a,onAdd:o})=>{let[n,r]=k("blank"),[s,i]=k("");j(()=>{e&&(r("blank"),i(""))},[e]);let l=()=>o(n,s.trim()||Na[n].page.title);return t(Re,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:_e,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Ie,value:s,placeholder:Na[n].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:_e},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(Na).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>r(c),"aria-pressed":n===c,className:`${Xe} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${n===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(L,{icon:d.icon,size:20,className:n===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},M0=({open:e,onClose:a,onImport:o})=>{let[n,r]=k(""),[s,i]=k(""),[l,c]=k(""),[d,p]=k(!1),m=U(null);j(()=>{e||(r(""),i(""),c(""),p(!1))},[e]);let u=async x=>{if(x){if(c(""),x.size>20*1024*1024){c(`${x.name} is too large to be a page (more than 20 MB).`);return}try{r(await x.text()),i(x.name)}catch(v){c(`${x.name} could not be read: ${v.message}`)}}};return t(Re,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(o(n,s||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},s||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:x=>{u(x.currentTarget.files[0]),x.currentTarget.value=""}}),t("div",null,t("label",{className:_e,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Ie} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:n,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:x=>{r(x.currentTarget.value),i(""),c("")},onDragOver:x=>{x.dataTransfer.types.includes("Files")&&(x.preventDefault(),p(!0))},onDragLeave:()=>p(!1),onDrop:x=>{x.dataTransfer.files.length&&(x.preventDefault(),p(!1),u(x.dataTransfer.files[0]))}})),l&&t(Yt,{tone:"error"},l)))},Qe=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),C0=({open:e,onClose:a})=>t(Re,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Qe,null,"https://api.example.com"),". It is ",t(Qe,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Qe,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Qe,null,"/api/stats")," and field ",t(Qe,null,"orders.today")," shows ",t(Qe,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Qe,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(Qe,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Qe,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(Qe,null,"/api/me"),", answering ",t(Qe,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(Qe,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Qe,null,"data-")," attribute on its element, and the script explains itself."))),td=(e,a,o,n="auto")=>{let r=ct(null,"root",a)?{key:"@root",index:null}:null,s=o&&o!=="@app"&&Ae(e.blocks,o);if(!s)return r;if(n!=="after"){let l=Se[s.block.type],d=(l.slots?Object.keys(l.slots).sort((p,m)=>+!!l.slots[p].optional-+!!l.slots[m].optional):[]).find(p=>ct(s.block.type,p,a));if(d)return{key:`${s.block.id}:${d}`,index:null};if(n==="inside")return null}let i=s;for(;i&&!ct(i.parent&&i.parent.type,i.slot,a);)i=i.parent?Ae(e.blocks,i.parent.id):null;return i?{key:Ts(i),index:i.index+1}:r},Rs=(e,a=()=>!0)=>fs.map(o=>({label:o,items:Object.entries(Se).filter(([n,r])=>r.group===o&&a(n)).map(([n,r])=>({label:r.label,icon:r.icon,onClick:()=>e(n)}))})).filter(o=>o.items.length),$0=({theme:e,onExit:a})=>{let[o,n]=k(k0),[r,s]=k(()=>o.pages[0].id),[i,l]=k(null),[c,d]=k("desktop"),[p,m]=k(null),[u,f]=k(null),[x,v]=k(null),g=U({past:[],future:[],key:null,at:0}),S=U(null),y=U(null),$=U(null),N=o.pages.find(_=>_.id===r)||o.pages[0];j(()=>{let _=setTimeout(()=>{try{localStorage.setItem(ad,JSON.stringify(o))}catch{}},300);return()=>clearTimeout(_)},[o]);let E=(_,B=null)=>{let z=g.current,ee=Date.now();B&&B===z.key&&ee-z.at<1500||(z.past.push(JSON.stringify(o)),z.past.length>y0&&z.past.shift()),z.future=[],z.key=B,z.at=ee;let ie=Ps(o);_(ie,ie.pages.find(de=>de.id===N.id)||ie.pages[0]),n(ie)},W=_=>{let B=JSON.parse(_);n(B),B.pages.some(z=>z.id===r)||s(B.pages[0].id),i&&!i.startsWith("@")&&!B.pages.some(z=>Ae(z.blocks,i))&&l(null)},V=()=>{let _=g.current;_.past.length&&(_.future.push(JSON.stringify(o)),_.key=null,W(_.past.pop()))},ae=()=>{let _=g.current;_.future.length&&(_.past.push(JSON.stringify(o)),_.key=null,W(_.future.pop()))},M=i&&i!=="@app"?Ae(N.blocks,i):null,G=(_,B,z)=>{let ee=!1;if(!td(N,_.type,B,z)){he(_.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${Se[_.type].label} can\u2019t go there.`,"info");return}E((ie,de)=>{let ke=td(de,_.type,B,z);ke&&(ee=Ls(de,_,ke.key,ke.index))}),ee&&l(_.id)},T=(_,B=i,z="auto")=>G(ed(_),B,z),I=(_,B,z)=>{if(_.id)E((ee,ie)=>Es(ie,_.id,B,z)),l(_.id);else{let ee=ed(_.type);E((ie,de)=>Ls(de,ee,B,z)),l(ee.id)}},Z=(_,B)=>E((z,ee)=>{Ae(ee.blocks,i).block.props[_]=B},`${i}:${_}`),Q=(_,B=i)=>{let z=B&&Ae(N.blocks,B);if(!z)return;let ee=z.index+_;if(ee>=0&&ee<z.list.length){E((de,ke)=>{let Ce=Ae(ke.blocks,B);Ce.list.splice(Ce.index,1),Ce.list.splice(ee,0,Ce.block)});return}if(!z.parent)return;let ie=Ae(N.blocks,z.parent.id);ct(ie.parent?ie.parent.type:null,ie.slot,z.block.type)&&E((de,ke)=>{Es(ke,B,Ts(ie),ie.index+(_>0?1:0))})},D=(_=i)=>{let B=_&&Ae(N.blocks,_);if(!B)return;let z=io(B.block);E((ee,ie)=>{let de=Ae(ie.blocks,_);de.list.splice(de.index+1,0,z)}),l(z.id)},R=(_=i)=>{let B=_&&Ae(N.blocks,_);if(!B)return;let z=B.list[B.index+1]||B.list[B.index-1]||B.parent;E((ee,ie)=>{let de=Ae(ie.blocks,_);de.list.splice(de.index,1)}),l(z?z.id:null)},F=(_=i)=>{let B=_&&Ae(N.blocks,_);B&&(y.current=Ps(B.block))},X=(_=i)=>{F(_),R(_)},me=(_=i,B="after")=>{y.current&&G(io(y.current),_,B)},K=(_,B)=>E((z,ee)=>{ee[_]=B},`page:${N.id}:${_}`),P=(_,B)=>E(z=>{z[_]=B},`app:${_}`),Me=(_,B)=>E(z=>{z.user[_]=B},`user:${_}`),be=(_,B=null)=>E(z=>{_(z.user.items)},B),Te=()=>{let _=Mt({label:"New entry",icon:"file",page:N.id});return be(B=>{let z=B.findIndex(ee=>ee.danger);B.splice(z<0?B.length:z,0,_)}),l("@user"),_.id},Ee=(_,B)=>{let z=so(_,B);E(ee=>{ee.pages.splice(ee.pages.findIndex(ie=>ie.id===N.id)+1,0,z)}),s(z.id),l(null),m(null)},ye=_=>E(B=>{let z=B.pages.findIndex(ie=>ie.id===N.id),ee=z+_;ee<0||ee>=B.pages.length||B.pages.splice(ee,0,B.pages.splice(z,1)[0])}),Be=()=>{let _={...Ps(N),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${N.title} (copy)`};_.blocks=_.blocks.map(io),E(B=>{B.pages.splice(B.pages.findIndex(z=>z.id===N.id)+1,0,_)}),s(_.id),l(null)},Ve=()=>{let _=o.pages.findIndex(z=>z.id===N.id),B=o.pages[_+1]||o.pages[_-1];E(z=>{z.pages=z.pages.filter(ee=>ee.id!==N.id)}),s(B.id),l(null),m(null),he(`\u201C${N.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},co=_=>{E(B=>{Object.keys(B).forEach(z=>delete B[z]),Object.assign(B,_)}),s(_.pages[0].id),l(null)},uo=()=>{co(hs()),m(null)},Ct=()=>{let _=window.open("","_blank");if(!_){he("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}_.opener=null;let B=_.document;B.title=`${o.name||"My app"} (preview)`;let z=B.createElement("style");z.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",B.head.appendChild(z);let ee=B.createElement("iframe");ee.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),ee.setAttribute("title",o.name||"My app"),ee.srcdoc=yn(o),B.body.appendChild(ee)},et=()=>Fs(Is(o),yn(o)),yt=(_,B)=>{let z;try{z=Hc(_)}catch(Ce){return Ce.message||String(Ce)}z.frame?co(z.project):(E(Ce=>{Ce.pages.push(...z.project.pages)}),s(z.project.pages[0].id),l(null)),m(null);let ee=z.project.pages.length,ie=`${ee} page${ee===1?"":"s"}`;he(z.frame?`Imported ${B}: ${ie}.`:`Imported ${B}: ${ie} added.`);let de=[...z.notes],ke=Wc(z.project);return ke&&de.push(`It has HTML of its own in ${ke===1?"one place":`${ke} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),f(de.length?{tone:z.kind==="markup"||ke?"warning":"info",title:`What happened to ${B}`,lines:de}:null),""},po=({id:_,x:B,y:z})=>{let ee=!!y.current,ie=ee&&y.current.type;if(_==="@user"){l("@user"),v({x:B,y:z,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:Te},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(_==="@app"){l("@app"),v({x:B,y:z,title:o.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Ct},{label:"Download",icon:"download",onClick:et}]});return}let de=_&&Ae(N.blocks,_);if(!de){l(null),v({x:B,y:z,title:N.title,items:[{label:"Add",icon:"plus",items:Rs(kt=>T(kt,null))},{label:"Paste",icon:"download",disabled:!ee,onClick:()=>me(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!g.current.past.length,onClick:V},{label:"Redo",icon:"refresh",disabled:!g.current.future.length,onClick:ae}]});return}l(_);let ke=Se[de.block.type],Ce=!!ke.slots,$a=kt=>Ce&&Object.keys(ke.slots).some(ia=>ct(de.block.type,ia,kt));v({x:B,y:z,title:ke.label,items:[{label:"Add after it",icon:"plus",items:Rs(kt=>T(kt,_,"after"))},Ce&&{label:"Add inside it",icon:"layers",items:Rs(kt=>T(kt,_,"inside"),$a)},"separator",{label:"Cut",icon:"swap",onClick:()=>X(_)},{label:"Copy",icon:"copy",onClick:()=>F(_)},{label:"Paste after it",icon:"download",disabled:!ee,onClick:()=>me(_,"after")},Ce&&{label:"Paste inside it",icon:"download",disabled:!ee||!$a(ie),onClick:()=>me(_,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>D(_)},"separator",{label:"Move up",icon:"arrowUp",disabled:de.index===0,onClick:()=>Q(-1,_)},{label:"Move down",icon:"arrowDown",disabled:de.index===de.list.length-1,onClick:()=>Q(1,_)},de.parent&&{label:`Pick the ${Se[de.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(de.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>R(_)}]})},Ye=U(null);Ye.current=_=>{let B=_.target;if(p||x||B&&B.closest&&B.closest('input, textarea, select, [contenteditable="true"]'))return;let z=_.ctrlKey||_.metaKey,ee=_.key.toLowerCase();z&&ee==="z"?(_.preventDefault(),_.shiftKey?ae():V()):z&&ee==="y"?(_.preventDefault(),ae()):z&&ee==="d"&&M?(_.preventDefault(),D()):z&&ee==="c"&&M?(_.preventDefault(),F()):z&&ee==="x"&&M?(_.preventDefault(),X()):z&&ee==="v"&&y.current?(_.preventDefault(),me()):(_.key==="Delete"||_.key==="Backspace")&&M?(_.preventDefault(),R()):_.altKey&&_.key==="ArrowUp"&&M?(_.preventDefault(),Q(-1)):_.altKey&&_.key==="ArrowDown"&&M?(_.preventDefault(),Q(1)):_.key==="Escape"&&l(null)},j(()=>{let _=B=>Ye.current(B);return document.addEventListener("keydown",_),()=>document.removeEventListener("keydown",_)},[]);let He=g.current;return t("div",{ref:$,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(H,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(L,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:V,disabled:!He.past.length},"Undo (Ctrl+Z)"),t(H,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:ae,disabled:!He.future.length},"Redo (Ctrl+Y)"),t(H,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(H,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(H,{variant:"outline",icon:"external",onClick:Ct},"Preview"),t(H,{icon:"download",onClick:et},"Download"),t(H,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(pa,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(bt,{value:N.id,onChange:_=>{s(_),l(null)},items:o.pages.map(_=>({id:_.id,label:_.title||"Untitled"}))}),t(H,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(bt,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),u&&t(Yt,{tone:u.tone,title:u.title,onClose:()=>f(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},u.lines.map(_=>t("li",{key:_},_)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(N0,{drag:S,onAdd:_=>T(_)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(Jc,{project:o,pageId:N.id,selected:i,device:c,drag:S,onSelect:l,onPage:_=>{s(_),l(null)},onDrop:I,onKey:_=>Ye.current(_),onMenu:po})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},M?t(Xc,{block:M.block,pages:o.pages,onProp:Z,onParent:M.parent?()=>l(M.parent.id):null,onUp:()=>Q(-1),onDown:()=>Q(1),onCopy:()=>D(),onDelete:()=>R()}):i==="@user"&&o.top==="user"?t(Qc,{project:o,onUser:Me,onItems:be,onAdd:Te,onApp:()=>l("@app")}):t(w,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(Ds,{project:o,onApp:P,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(Zc,{project:o,page:N,onPage:K,onLeft:()=>ye(-1),onRight:()=>ye(1),onCopy:Be,onDelete:()=>m("delete-page")}),i!=="@app"&&t(Ds,{project:o,onApp:P,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(Kt,{menu:x,onClose:()=>v(null)}),t(_0,{open:p==="code",onClose:()=>m(null),project:o,pageId:N.id}),t(S0,{open:p==="page",onClose:()=>m(null),onAdd:Ee}),t(C0,{open:p==="help",onClose:()=>m(null)}),t(M0,{open:p==="import",onClose:()=>m(null),onImport:yt}),t(Re,{isOpen:p==="delete-page",onClose:()=>m(null),title:`Delete \u201C${N.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:Ve,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Re,{isOpen:p==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:uo,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(Wa,null))},od=$0;var ue=new URLSearchParams(location.search);ue.has("dark")&&ze("darkMode",ue.get("dark")==="1");ue.has("accent")&&ze("accentColor",ue.get("accent"));ue.has("glass")&&ze("surfaceGlass",ue.get("glass")==="1");ue.has("wallpaper")&&ze("wallpaper",ue.get("wallpaper"));ue.has("layout")&&ze("uiLayout",ue.get("layout"));if(ue.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var A0=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],T0=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",E0=e=>`${Math.round(e*100)}%`,Mn=({label:e,value:a,detail:o,color:n})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},E0(a))),t(Jt,{value:a,tone:n||T0(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},o)),L0=()=>{let[e]=k(ss),[a]=k(()=>dn(5)),[o]=k(()=>is(5)),[n]=k(()=>cs(5)),[r,s]=k("details"),[i,l]=Mr("overview"),[c,d]=k(!1),[p,m]=k(ue.get("help")==="1"),u=a.filter(x=>x.status!=="success").length,f=()=>{d(!0),setTimeout(()=>{d(!1),he("Up to date.")},700)};return t("div",{className:"space-y-6"},t(ft,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(Cr,{on:i,onChange:l,onRefresh:f,busy:c,every:30}),t(H,{icon:"plus"},"New task")),t(Re,{isOpen:p,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(Mn,{label:"Progress",value:e.progress,detail:`${oe(10,60)} of ${oe(61,90)} tasks done`,color:"bg-blue-500"}),t(Mn,{label:"Budget used",value:e.budget,detail:`\u20AC${oe(2,40)},${oe(100,999)} of \u20AC${oe(41,60)},000`}),t(Mn,{label:"Storage",value:e.storage,detail:`${oe(2,40)} GB of 50 GB`}),t(Mn,{label:"Happiness",value:e.happiness,detail:`From ${oe(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(Sr,{className:"xl:col-span-2",value:r,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:u?`${u} away or offline`:"Everyone online",icon:"user",iconTone:u?"text-amber-500":"text-green-600"}]},r==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(we,{label:"Project ID",value:e.id}),t(we,{label:"Owner",value:e.owner,mono:!1}),t(we,{label:"Contact",value:sc(e.owner)}),t(we,{label:"Office",value:e.city,mono:!1}),t(we,{label:"Started",value:e.created,mono:!1}),t(we,{label:"Version",value:ns()})):t("div",{className:"space-y-2"},a.map(x=>t("div",{key:x.name,className:`${Xe} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(L,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},x.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.role))),t(De,{status:x.status,label:x.statusLabel}))))),t(pe,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},n.map((x,v)=>t("li",{key:v,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},x.who," ",x.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},x.ago))))))),t(pe,{title:"Tasks",subtitle:`${o.filter(x=>x.done).length} of ${o.length} done`,icon:"check",actions:t(H,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,o.map(x=>t("tr",{key:x.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},x.title),t("td",{className:"text-gray-600 dark:text-gray-300"},x.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},x.due),t("td",null,t(De,{status:x.status,label:x.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(H,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(H,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ut=({title:e,subtitle:a,icon:o,children:n})=>t(pe,{title:e,subtitle:a,icon:o},n),O0=[{id:"ext4",picture:"blocks",text:"Simple and proven",badge:"Recommended",read:1,write:1,snap:"No"},{id:"xfs",picture:"fast",text:"Fast with large files",read:2,write:2,snap:"No"},{id:"btrfs",picture:"layers",text:"Snapshots and compression",read:0,write:-1,snap:"Yes"}],nd=[{id:"raid6",title:"Two drives may fail",term:"RAID 6",drives:4,parity:2,use:2,fail:"2 drives",read:1,write:-2,badge:"Recommended",pros:["Any two drives may fail."],cons:["Two drives of space go to the protection."]},{id:"linear",title:"Joined end to end",drives:4,how:"chain",use:4,fail:"none",read:0,write:0},{id:"raid3",title:"Three copies",drives:5,copies:"all",use:0,fail:"",off:"At least 5 drives"}],D0=()=>{let[e,a]=k(!1),[o,n]=k(0),[r,s]=k("ext4"),[i,l]=k("raid6"),[c,d]=k("media"),p=nd.find(u=>u.id===i);return t(w,null,t(H,{icon:"plus",onClick:()=>{n(0),a(!0)}},"Create volume"),t(Pr,{isOpen:e,onClose:()=>a(!1),title:"Create volume",steps:[{id:"name",label:"Name & file system",problem:c?"":"The volume needs a name."},{id:"safe",label:"Protection"},{id:"check",label:"Review"}],step:o,onStep:n,onFinish:()=>{a(!1),he("Volume created.")},info:o>0&&t(Ur,{label:"Space",parts:[{label:"Usable",value:p.use,text:`${p.use*8} TB`,tone:"use"},{label:"For protection",value:4-p.use,text:`${(4-p.use)*8} TB`,tone:"safe"}]})},o===0&&t("div",{className:"space-y-5"},t("label",{className:"block max-w-sm text-sm font-semibold text-gray-900 dark:text-white"},"Name",t("input",{type:"text",className:"mt-2 w-full px-3 py-1.5 rounded-lg text-sm font-normal border border-gray-300 dark:border-transparent bg-white dark:bg-white/10",value:c,onInput:u=>d(u.currentTarget.value)})),t(Yo,{label:"File system",note:"Cannot be changed later",value:r,onChange:s,min:210},O0.map(u=>t(Jo,{key:u.id,value:u.id,title:u.id,text:u.text,badge:u.badge,picture:t(Xo,{name:u.picture}),facts:[{label:"Speed",value:t(en,{items:[{label:"Read",level:u.read},{label:"Write",level:u.write}]})},{label:"Snapshots",value:u.snap,tone:u.snap==="Yes"?"good":"quiet"}]}))),t(Qo,{lead:"Compared with each other"})),o===1&&t("div",{className:"space-y-3"},t(jr,null),t(Yo,{label:"Protection",value:i,onChange:l},nd.map(u=>t(Jo,{key:u.id,row:!0,value:u.id,title:u.title,term:u.term,badge:u.badge,disabled:!!u.off,reason:u.off,pros:u.pros,cons:u.cons,picture:t(zr,{drives:u.drives,parity:u.parity,copies:u.copies,how:u.how}),facts:u.off?[]:[{label:"Usable",value:`${u.use*8} TB`,width:"4rem"},{label:"Speed",value:t(en,{items:[{label:"Read",level:u.read},{label:"Write",level:u.write}]}),width:"9rem"},{label:"May fail",value:u.fail,tone:u.fail==="none"?"bad":"good",width:"4.5rem"}]})))),o===2&&t(Dr,{onEdit:n,rows:[{label:"Name",value:c,step:0},{label:"File system",value:r,step:0},{label:"Protection",value:p.title,step:1}]})))},Ca=({children:e})=>t("div",{className:`${Xe} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),P0=()=>{let[e,a]=k("status"),[o]=k(()=>ls());return t(Za,{side:"left",value:e,onChange:a,label:"Server views",actions:t(H,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${oe(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${o.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(at,{label:"CPU",pct:o.cpu}),t(at,{label:"Memory",pct:o.memory}),t(at,{label:"Storage",pct:o.storage})),e==="storage"&&t("div",{className:"space-y-3"},o.volumes.map(n=>t("div",{key:n.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,n.name),t("span",null,n.pct,"%")),t(Jt,{value:n.pct/100,tone:n.pct>=90?"bg-red-500":n.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(Ca,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(tt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${oe(10,99)}`,mono:!0}]})),t(Ca,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(tt,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(Ca,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(De,{status:"error",label:"Storage"})),t(Ca,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(De,{status:"warning",label:"Network"}))))},R0=()=>{let[e,a]=k(!0),[o,n]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(_t,{checked:e,onChange:a},"Email me when a task is done"),t(_t,{checked:o,onChange:n},"Show finished tasks"))},I0=()=>{let[e,a]=k("overview"),[o]=k(ss),[n]=k(()=>is(4)),[r]=k(()=>dn(3)),s=n.filter(i=>!i.done).length;return t(Za,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:o.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${n.length-s} of ${n.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${r.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(we,{label:"Owner",value:o.owner,mono:!1}),t(we,{label:"Project ID",value:o.id}),t(we,{label:"Office",value:o.city,mono:!1}),t(we,{label:"Started",value:o.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(o.progress*100),"%")),t(Jt,{value:o.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},n.map(i=>t(Ca,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(De,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},r.map(i=>t(Ca,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(De,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(R0,null))},F0={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},B0=()=>{let[e,a]=k("activity"),[o,n]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[r]=k(()=>cs(4)),[s]=k(()=>oe(3,30)),i=F0[e],l=i.find(c=>c.id===o[e])||i[0];return t("div",{className:"space-y-4"},t(Uo,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(Za,{side:"left",value:l.id,onChange:c=>n({...o,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},r.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},Bs=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),z0=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(ft,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(ut,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check"},"Primary"),t(H,{variant:"secondary",icon:"edit"},"Secondary"),t(H,{variant:"outline",icon:"plus"},"Outline"),t(H,{variant:"ghost",icon:"more"},"Ghost"),t(H,{variant:"success",icon:"success"},"Success"),t(H,{variant:"warning",icon:"warning"},"Warning"),t(H,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{size:"xs",icon:"plus"},"Extra small"),t(H,{size:"sm",icon:"plus"},"Small"),t(H,{size:"md",icon:"plus"},"Medium"),t(H,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(H,{icon:"download"},"Download"),t(H,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(H,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(H,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(H,{disabled:!0,icon:"ban"},"Disabled")))),t(ut,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(De,{status:"success",label:"Done"}),t(De,{status:"warning",label:"Waiting"}),t(De,{status:"error",label:"Overdue"}),t(De,{status:"info",label:`v${ns()}`}),t(De,{label:"Archived"}))),t(ut,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(tt,{items:[{label:`${oe(3,9)} online`,status:"success"},{label:`${oe(1,3)} away`,status:"warning"},{label:`${oe(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(tt,{joined:!0,items:[{label:`${oe(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(tt,{joined:!0,items:[{label:`${(ot()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${oe(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(tt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(ut,{title:"BoardView",subtitle:"A mainboard and what is in it, with live readings",icon:"cpu"},t("div",{className:"relative min-h-60"},t(Tr,{cpu:{type:"Core i5-14400",name:"CPU",pills:[{text:"2.3 GHz"},{text:"47 \xB0C"},{text:"6.4 W"}]},cards:[{key:"gpu",type:"RTX 4070",name:"GPU",pills:[{text:"2.6 GHz"},{text:"84 \xB0C",tone:"warn"}]},{key:"nic",type:"Intel X550T",name:"eth1",pills:[{text:"10 Gb/s"}]}],ports:[{key:"lan",type:"Intel I226-V",name:"eth0",pills:[{text:"2.5 Gb/s"}]}],nvme:[{key:"n1",type:"NVMe SSD 1TB",name:"NVMe 1",pills:[{text:"954 GB"},{text:"36 \xB0C"}]},{key:"n2",type:"NVMe SSD 2TB",name:"NVMe 2",pills:[{text:"1.8 TB"},{text:"38 \xB0C"}]}],memory:{type:"DDR5 5600 MT/s",name:"RAM",pills:[{text:"32 GB"}]},drives:[{key:"d1",type:"HDD 18TB",name:"HDD 1",pills:[{text:"18 TB"},{text:"41 \xB0C"}]}]}))),t(ut,{title:"PathLine",subtitle:"The way from here to there, and where it breaks",icon:"globe"},t(Go,{large:!0,label:"Way to the internet",points:[{id:"net",icon:"globe",label:"Internet",detail:"connected",state:"ok"},{id:"router",icon:"server",label:"Router",detail:"192.168.1.1",state:"ok"},{id:"me",icon:"chip",label:"This device",detail:"192.168.1.20",state:"ok",self:!0,note:"2.5 Gb/s"}]})),t(ut,{title:"DrivePicture",subtitle:"A drive with its state; no mark where nobody has looked",icon:"hardDrive"},t("div",{className:"flex flex-wrap items-end gap-6"},t(Pt,{kind:"hdd",state:"ok"}),t(Pt,{kind:"ssd",state:"warning"}),t(Pt,{kind:"hdd",state:"error"}),t(Pt,{kind:"ssd"}),t(Pt,{kind:"hdd",free:!0}))),t(ut,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(at,{label:"Storage",pct:oe(20,60)}),t(at,{label:"Budget",pct:oe(72,88)}),t(at,{label:"Seats",pct:oe(91,99)}),t(at,{label:"Not measured",pct:null}),t(at,{label:"Cores given",pct:oe(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(ut,{title:"StepDialog and ChoiceCard",subtitle:"A create in a few steps, its choices as cards",icon:"check"},t("div",{className:"space-y-4"},t(D0,null),t(Qo,{lead:"Levels"}))),t(ut,{title:"Drawing and PathLine",subtitle:"Small drawings that say what a choice does; the way from here to there",icon:"image"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-3"},["bridge","nat","isolated","bond","guarded","windows"].map(o=>t(Xo,{key:o,name:o}))),t(Or,{label:"Drives"},t(va,{kind:"hdd",state:"ok",name:"SATA 1",lines:["7.3 TB","34 \xB0C"],says:"Fine"}),t(va,{kind:"hdd",state:"error",name:"SATA 2",lines:["7.3 TB",{text:"Read errors",tone:"bad"}],says:"Read errors"}),t(va,{kind:"ssd",state:"ok",name:"M.2 1",lines:["932 GB","41 \xB0C"],says:"Fine"}),t(va,{kind:"hdd",free:!0,name:"SATA 3",lines:["7.3 TB"],says:"Free"})),t(Go,{label:"Way to the internet",points:[{id:"me",icon:"server",label:"This device",state:"ok",says:"Cable connected"},{id:"router",icon:"network",label:"Router",state:"ok",says:"Answers"},{id:"net",icon:"globe",label:"Internet",state:"unknown",says:"Not checked"}]}))),t(ut,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(bt,{value:e,onChange:a,items:[{id:"all",label:"All",count:oe(20,90)},{id:"open",label:"Open",count:oe(3,20)},{id:"done",label:"Done",count:oe(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(ut,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Je,{icon:"user"}),t(Je,{icon:"success",tone:"text-green-600"}),t(Je,{icon:"warning",tone:"text-amber-500"}),t(Je,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(we,{label:"Order",value:ln("ORD")}),t(we,{label:"Customer",value:ht(),mono:!1}),t(we,{label:"City",value:os(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(Bs,null,"SideTabs on the left, with a count"),t(P0,null)),t("div",{className:"space-y-2"},t(Bs,null,"Large SideTabs on the right, the names down the tabs"),t(I0,null))),t("div",{className:"space-y-2"},t(Bs,null,"PageTabs, with SideTabs as their subtabs"),t(B0,null)))},j0=()=>{let[e,a]=k(()=>lc(4)),[o,n]=k(ht),[r,s]=k(!0),[i]=k(()=>dn(4)),[l,c]=k(()=>[0,2]),[d,p]=k("mentions"),[m,u]=ir(),[f,x]=k("08:30"),[v,g]=k(""),[S,y]=k(45),[$,N]=k(2.4),[E,W]=k("normal"),[V,ae]=k("15");return j(()=>{if(ue.get("open")!=="time")return;let M=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(M)},[]),t("div",{className:"space-y-6"},t(ft,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(pe,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:_e},"Display name"),t("input",{className:Ie,value:o,onInput:M=>n(M.currentTarget.value)}),t("p",{className:St},"This is how others see you.")),t("div",null,t("label",{className:_e},"Reminder"),t("select",{className:Ie},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(Yt,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(H,{variant:"secondary",icon:"close",onClick:()=>u("")},"Cancel"),t(H,{icon:"check",onClick:()=>u(o.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(pe,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:_e},"Starts at"),t(nn,{value:f,onChange:x,label:"Starts at"}),t("p",{className:St},"In steps of 5 minutes.")),t("div",null,t("label",{className:_e},"Ends at"),t(nn,{value:v,onChange:g,step:15,start:"17:00",label:"Ends at"}),t("p",{className:St},"In steps of 15 minutes, starting at 17:00.")))),t(pe,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((M,G)=>t("div",{key:M.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},M.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},M.hint)),t(_t,{label:M.name,checked:M.on,onChange:T=>a(e.map((I,Z)=>Z===G?{...I,on:T}:I))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(_t,{checked:r,onChange:s},"Compact rows"),t(_t,{size:"sm",checked:!r,onChange:M=>s(!M)},"Small, for a toolbar")))),t(pe,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:_e},"Volume"),t(Qa,{value:S,onInput:y,format:M=>`${M} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:_e},"Highest clock"),t(Qa,{value:$,min:.8,max:5.2,step:.1,onInput:N,format:M=>`${M.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:St},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:_e},"Notify me from"),t(Wo,{"aria-label":"Notify me from",value:E,onChange:W,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:_e},"Lock name"),t("input",{className:Ie,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:_e},"Lock after (minutes)"),t(Wo,{"aria-label":"Lock after",value:V,onChange:ae,items:["1","5","10","15","30","60","120"].map(M=>({id:M,label:`${M} min`}))}))),t("p",{className:St},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(pe,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:_e},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map((M,G)=>t("label",{key:M.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(G),onChange:T=>c(T.currentTarget.checked?[...l,G]:l.filter(I=>I!==G))}),M.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:_e},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([M,G])=>t("label",{key:M,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===M,onChange:()=>p(M)}),G)))))),t(pe,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(an,{label:"Share link:",value:`https://example.com/share/${rs().slice(0,10)}`}),t(an,{label:"Sample key:",value:rs()})))))},U0=["Design","Finance","Marketing","Archive"],H0=(e,a,o)=>[{label:"Open",icon:"external",onClick:()=>he(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>o(a.includes(e.name)?a.filter(n=>n!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:U0.map(n=>({label:n,onClick:()=>he(`Moved ${e.name} to ${n}.`)}))},{label:"Copy link",icon:"link",onClick:()=>he("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>he(`${e.name} was deleted.`)}],W0=()=>{let[e]=k(cc);return j(()=>{let a=ue.get("media");if(!a)return;let o=e.findIndex(n=>n.kind===a);o>=0&&Oo(e,o)},[]),t(pe,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,o)=>t("button",{key:a.name,type:"button",onClick:()=>Oo(e,o),className:`${Xe} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(L,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},q0=()=>{let[e]=k(()=>no(7)),[a,o]=k([]),[n,r]=k(ue.get("media")?"media":"files");return j(()=>{if(ue.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(ft,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(Uo,{value:n,onChange:r,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),n==="media"?t(W0,null):t(pe,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(H,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(De,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t(jo,{items:H0(s,a,o),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(pe,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(Gr,{message:"Loading files\u2026",size:10,className:"py-6"})),t(pe,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(rn,{icon:"file"},"No files in this folder yet."))))},zs=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],G0=({p:e,startOpen:a,onContextMenu:o})=>{let n=U(null);return j(()=>{if(!a)return;let r=setTimeout(()=>{n.current?.querySelector("button[aria-haspopup]")?.click(),ue.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(r)},[]),t(pe,{onContextMenu:o},t("div",{className:"flex items-start justify-between gap-3",ref:n},t("div",{className:"flex items-center gap-3 min-w-0"},t(Je,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(jo,{items:zs,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(Jt,{value:e.done/e.total})),t("div",{className:"mt-3"},t(De,{status:e.status,label:e.statusLabel})))},V0=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],K0=()=>{let[e]=k(()=>ic(6)),[a,o]=k(()=>ue.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:zs}:null),n=(s,i)=>{s.preventDefault(),s.stopPropagation(),o({x:s.clientX,y:s.clientY,title:i.name,items:zs})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),o({x:s.clientX,y:s.clientY,items:V0}))}},t(ft,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(G0,{key:s.name,p:s,startOpen:i===1&&ue.get("menu")==="1",onContextMenu:l=>n(l,s)}))),t(Kt,{menu:a,onClose:()=>o(null)}))},Y0=()=>{let[e,a]=k(ue.get("widget")==="1"),[o,n]=k(null);return Zr(async()=>{e&&n(r=>ls(r))},2e3,e,e),t(Kr,{title:"Host",open:e,onOpenChange:a,loading:!o,badge:o&&{text:`${o.temp}\xB0C`,title:"CPU package"},rings:o?[{label:"CPU",pct:o.cpu},{label:"Memory",pct:o.memory},{label:"Storage",pct:o.storage}]:[],rates:o?[{label:"Network",items:[{key:"\u2193",value:o.rx,tone:"bg-blue-500"},{key:"\u2191",value:o.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:o.read,tone:"bg-green-500"},{key:"Write",value:o.write,tone:"bg-amber-500"}]}]:[],bars:o?o.volumes.map(r=>({label:r.name,pct:r.pct,detail:`${Vr(r.free)} free`})):[]})},J0=e=>{let a=Date.now();return async()=>{let o=Date.now()-a;return o<3e3||e!=="shutdown"&&o>9e3}},X0=({initial:e})=>{let[a,o]=k(e),[n,r]=k(()=>ue.get("restart")?ue.get("restart"):null),[s,i]=k(["info","success","warning","error"]),l=`Project ${as()}`,c=no(1)[0].name,[d]=k(()=>no(9).concat(no(9)).map((m,u)=>`${u+1}. ${m.name}`));j(()=>{if(ue.get("toast")!=="1")return;let m=setTimeout(()=>he(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let p={info:`${ht()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${oe(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(ft,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(pe,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"expand",onClick:()=>o("info")},"Open a dialog"),t(H,{variant:"danger",icon:"trash",onClick:()=>o("confirm")},"Ask to confirm"),t(H,{variant:"success",icon:"success",onClick:()=>o("success")},"Show success"),t(H,{variant:"secondary",icon:"list",onClick:()=>o("list")},"A dialog with a list"))),t(pe,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(H,{icon:"check",onClick:()=>he("Saved.")},"Save"),t(H,{variant:"secondary",icon:"info",onClick:()=>he(`${oe(2,9)} files synced.`,"info")},"A neutral note"))),t(pe,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(H,{variant:"secondary",icon:"refresh",onClick:()=>o("restart")},"Restart the server"),t(H,{variant:"danger",icon:"power",onClick:()=>o("shutdown")},"Shut down"))),t(pe,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(Yt,{key:m,tone:m,onClose:()=>i(s.filter(u=>u!==m))},p[m])),!s.length&&t(H,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(pe,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(we,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(we,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(we,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(we,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(we,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(we,{label:"no state",value:"A reading that is fine",mono:!1}))),t(Re,{isOpen:a==="info",onClose:()=>o(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(we,{label:"Owner",value:ht(),mono:!1}),t(we,{label:"Project ID",value:ln("PRJ",4)}))),t(Re,{isOpen:a==="confirm",onClose:()=>o(null),title:"Delete this file?",size:"sm",onConfirm:()=>o("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(Re,{isOpen:a==="list",onClose:()=>o(null),title:"Pick a file",onConfirm:()=>{o(null),he("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Xe} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Re,{isOpen:a==="restart"||a==="shutdown",onClose:()=>o(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{r(a),o(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),n&&t(_r,{kind:n,check:J0(n),onBack:()=>{r(null),he("The server is back.")}}),t(Re,{isOpen:a==="success",onClose:()=>o(null),type:"success",title:"Done",message:"The file was deleted."}))},Z0=()=>t("div",{className:"space-y-6"},t(ft,{icon:"layers",title:"Icons",subtitle:`${Object.keys(qe).length} line icons, by name: <Icon icon="refresh" />`}),t(pe,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(qe).map(e=>t("div",{key:e,className:`${Xe} flex flex-col items-center gap-1.5 py-3 px-1`},t(L,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),Q0=()=>t("div",{className:"space-y-6"},t(ft,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(pe,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(pe,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(Vt,null))),eg={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(Jt,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},rd=()=>{},tg=()=>t(pe,null,t(rn,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(H,{icon:"maximize",onClick:()=>rd()},"Open the page builder"))),lo={overview:L0,components:z0,forms:j0,tables:q0,menus:K0,dialogs:X0,icons:Z0,builder:tg,about:Q0},ag=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),og=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),ng=e=>{let a=lo[e];return a?t(a,null):null},rg=()=>{let e=Yr({menuKey:"menuStyle"}),a=Jr(),o=Xr(),n=U(null);j(()=>{let d=(ue.get("windows")||"").split(",").filter(m=>lo[m]);if(!d.length)return;let p=setTimeout(()=>{d.forEach(m=>n.current?.(m))},50);return()=>clearTimeout(p)},[]),kr();let[r,s]=k(ue.get("page")==="builder");rd=()=>s(!0);let[i,l]=k(lo[ue.get("page")]&&ue.get("page")!=="builder"?ue.get("page"):"overview"),c=lo[i];return j(()=>{let d=ue.get("open"),p=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let u=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(u)}if(!p)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${p}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(u=>u.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),r?t(od,{theme:e,onExit:()=>s(!1)}):t(Nr,{logo:ag,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${es}`,theme:e,wallpaper:a,layout:o,renderPage:ng,desktop:{logo:og,openRef:n,initialApp:ue.has("windows")?null:i},account:ue.get("account")==="0"?void 0:eg,nav:A0,active:i,onSelect:d=>{d==="builder"&&o.current!=="desktop"?s(!0):lo[d]&&l(d)}},t(c,{initial:ue.get("modal")}),ue.get("widget")!=="0"&&t(Y0,null))};jt(t(rg,null),document.getElementById("app"));})();
