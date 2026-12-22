(()=>{var ao,te,ts,Al,ft,Zr,as,os,an,Xa,ha,ns,sn,on,nn,rs,Qa={},eo=[],Tl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,va=Array.isArray;function lt(e,a){for(var o in a)e[o]=a[o];return e}function ln(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,o){var n,r,s,i={};for(s in a)s=="key"?n=a[s]:s=="ref"?r=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?ao.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return Za(e,i,n,r,null)}function Za(e,a,o,n,r){var s={type:e,props:a,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++ts,__i:-1,__u:0};return r==null&&te.vnode!=null&&te.vnode(s),s}function w(e){return e.children}function Ke(e,a){this.props=e,this.context=a}function Mt(e,a){if(a==null)return e.__?Mt(e.__,e.__i+1):null;for(var o;a<e.__k.length;a++)if((o=e.__k[a])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?Mt(e):null}function El(e){if(e.__P&&e.__d){var a=e.__v,o=a.__e,n=[],r=[],s=lt({},a);s.__v=a.__v+1,te.vnode&&te.vnode(s),cn(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[o]:null,n,o??Mt(a),!!(32&a.__u),r),s.__v=a.__v,s.__.__k[s.__i]=s,ds(n,s,r),a.__e=a.__=null,s.__e!=o&&ss(s)}}function ss(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),ss(e)}function rn(e){(!e.__d&&(e.__d=!0)&&ft.push(e)&&!to.__r++||Zr!=te.debounceRendering)&&((Zr=te.debounceRendering)||as)(to)}function to(){try{for(var e,a=1;ft.length;)ft.length>a&&ft.sort(os),e=ft.shift(),a=ft.length,El(e)}finally{ft.length=to.__r=0}}function is(e,a,o,n,r,s,i,l,c,d,u){var m,p,x,v,b,h,S=n&&n.__k||eo,_=a.length;for(c=Ol(o,a,S,c,_),m=0;m<_;m++)(x=o.__k[m])!=null&&(p=x.__i!=-1&&S[x.__i]||Qa,x.__i=m,h=cn(e,x,p,r,s,i,l,c,d,u),v=x.__e,x.ref&&p.ref!=x.ref&&(p.ref&&dn(p.ref,null,x),u.push(x.ref,x.__c||v,x)),b==null&&v!=null&&(b=v),4&x.__u?(c=ls(x,c,e),p.__e&&(p.__e=null)):typeof x.type=="function"&&h!==void 0?c=h:v&&(c=v.nextSibling),x.__u&=-7);return o.__e=b,c}function Ol(e,a,o,n,r){var s,i,l,c,d,u=o.length,m=u,p=0;for(e.__k=new Array(r),s=0;s<r;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=Za(null,i,null,null,null):va(i)?i=e.__k[s]=Za(w,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=Za(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+p,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=Ll(i,o,c,m))!=-1&&(m--,(l=o[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(r>u?p--:r<u&&p++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?p--:d==c+1?p++:(d>c?p--:p++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<u;s++)(l=o[s])!=null&&!(2&l.__u)&&(l.__e==n&&(n=Mt(l)),ps(l,l));return n}function ls(e,a,o){var n,r;if(typeof e.type=="function"){for(n=e.__k,r=0;n&&r<n.length;r++)n[r]&&(n[r].__=e,a=ls(n[r],a,o));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=Mt(e)),a=o.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function xa(e,a){return a=a||[],e==null||typeof e=="boolean"||(va(e)?e.some(function(o){xa(o,a)}):a.push(e)),a}function Ll(e,a,o,n){var r,s,i,l=e.key,c=e.type,d=a[o],u=d!=null&&(2&d.__u)==0;if(d===null&&l==null||u&&l==d.key&&c==d.type)return o;if(n>(u?1:0)){for(r=o-1,s=o+1;r>=0||s<a.length;)if((d=a[i=r>=0?r--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function Qr(e,a,o){a[0]=="-"?e.setProperty(a,o??""):e[a]=o==null?"":typeof o!="number"||Tl.test(a)?o:o+"px"}function Ja(e,a,o,n,r){var s,i;e:if(a=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(a in n)o&&a in o||Qr(e.style,a,"");if(o)for(a in o)n&&o[a]==n[a]||Qr(e.style,a,o[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(ns,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=o,o?n?o[ha]=n[ha]:(o[ha]=sn,e.addEventListener(a,s?nn:on,s)):e.removeEventListener(a,s?nn:on,s);else{if(r=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&o==1?"":o))}}function es(e){return function(a){if(this.l){var o=this.l[a.type+e];if(a[Xa]==null)a[Xa]=sn++;else if(a[Xa]<o[ha])return;return o(te.event?te.event(a):a)}}}function cn(e,a,o,n,r,s,i,l,c,d){var u,m,p,x,v,b,h,S,_,B,T,A,H,Q,ae,$,O=a.type;if(a.constructor!==void 0)return null;128&o.__u&&(c=!!(32&o.__u),s=[l=a.__e=o.__e]),(u=te.__b)&&u(a);e:if(typeof O=="function"){m=i.length;try{if(_=a.props,B=O.prototype&&O.prototype.render,T=(u=O.contextType)&&n[u.__c],A=u?T?T.props.value:u.__:n,o.__c?S=(p=a.__c=o.__c).__=p.__E:(B?a.__c=p=new O(_,A):(a.__c=p=new Ke(_,A),p.constructor=O,p.render=Dl),T&&T.sub(p),p.state||(p.state={}),p.__n=n,x=p.__d=!0,p.__h=[],p._sb=[]),B&&p.__s==null&&(p.__s=p.state),B&&O.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=lt({},p.__s)),lt(p.__s,O.getDerivedStateFromProps(_,p.__s))),v=p.props,b=p.state,p.__v=a,x)B&&O.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),B&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(B&&O.getDerivedStateFromProps==null&&_!==v&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(_,A),a.__v==o.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(_,p.__s,A)===!1){a.__v!=o.__v&&(p.props=_,p.state=p.__s,p.__d=!1),a.__e=o.__e,a.__k=o.__k,a.__k.some(function(W){W&&(W.__=a)}),eo.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&i.push(p),l=Mt(o);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(_,p.__s,A),B&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(v,b,h)})}if(p.context=A,p.props=_,p.__P=e,p.__e=!1,H=te.__r,Q=0,B)p.state=p.__s,p.__d=!1,H&&H(a),u=p.render(p.props,p.state,p.context),eo.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,H&&H(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++Q<25);p.state=p.__s,p.getChildContext!=null&&(n=lt(lt({},n),p.getChildContext())),B&&!x&&p.getSnapshotBeforeUpdate!=null&&(h=p.getSnapshotBeforeUpdate(v,b)),ae=u!=null&&u.type===w&&u.key==null?us(u.props.children):u,l=is(e,va(ae)?ae:[ae],a,o,n,r,s,i,l,c,d),p.base=a.__e,a.__u&=-161,p.__h.length&&i.push(p),S&&(p.__E=p.__=null)}catch(W){if(i.length=m,a.__v=null,c||s!=null){if(W.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for($=s.length;$--;)ln(s[$])}else a.__e=o.__e;a.__k==null&&(a.__k=o.__k||[]),W.then||cs(a),te.__e(W,a,o)}}else s==null&&a.__v==o.__v?(a.__k=o.__k,a.__e=o.__e):l=a.__e=Pl(o.__e,a,o,n,r,s,i,c,d);return(u=te.diffed)&&u(a),128&a.__u?void 0:l}function cs(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(cs))}function ds(e,a,o){for(var n=0;n<o.length;n++)dn(o[n],o[++n],o[++n]);te.__c&&te.__c(a,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){te.__e(s,r.__v)}})}function us(e){return typeof e!="object"||e==null||e.__b>0?e:va(e)?e.map(us):e.constructor!==void 0?null:lt({},e)}function Pl(e,a,o,n,r,s,i,l,c){var d,u,m,p,x,v,b,h=o.props||Qa,S=a.props,_=a.type;if(_=="svg"?r="http://www.w3.org/2000/svg":_=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((x=s[d])&&"setAttribute"in x==!!_&&(_?x.localName==_:x.nodeType==3)){e=x,s[d]=null;break}}if(e==null){if(_==null)return document.createTextNode(S);e=document.createElementNS(r,_,S.is&&S),l&&(te.__m&&te.__m(a,s),l=!1),s=null}if(_==null)h===S||l&&e.data==S||(e.data=S);else{if(s=_=="textarea"&&S.defaultValue!=null?null:s&&ao.call(e.childNodes),!l&&s!=null)for(h={},d=0;d<e.attributes.length;d++)h[(x=e.attributes[d]).name]=x.value;for(d in h)x=h[d],d=="dangerouslySetInnerHTML"?m=x:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||Ja(e,d,null,x,r);for(d in S)x=S[d],d=="children"?p=x:d=="dangerouslySetInnerHTML"?u=x:d=="value"?v=x:d=="checked"?b=x:l&&typeof x!="function"||h[d]===x||Ja(e,d,x,h[d],r);if(u)l||m&&(u.__html==m.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),a.__k=[];else if(m&&(e.innerHTML=""),is(a.type=="template"?e.content:e,va(p)?p:[p],a,o,n,_=="foreignObject"?"http://www.w3.org/1999/xhtml":r,s,i,s?s[0]:o.__k&&Mt(o,0),l,c),s!=null)for(d=s.length;d--;)ln(s[d]);l&&_!="textarea"||(d="value",_=="progress"&&v==null?e.removeAttribute("value"):v!=null&&(v!==e[d]||_=="progress"&&!v||_=="option"&&v!=h[d])&&Ja(e,d,v,h[d],r),d="checked",b!=null&&b!=e[d]&&Ja(e,d,b,h[d],r))}return e}function dn(e,a,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&a==null||(e.__u=e(a))}else e.current=a}catch(r){te.__e(r,o)}}function ps(e,a,o){var n,r;if(te.unmount&&te.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||dn(n,null,a)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){te.__e(s,a)}n.base=n.__P=n.__n=null}if(n=e.__k)for(r=0;r<n.length;r++)n[r]&&ps(n[r],a,o||typeof e.type!="function");o||ln(e.__e),e.__c=e.__=e.__e=void 0}function Dl(e,a,o){return this.constructor(e,o)}function $t(e,a,o){var n,r,s,i;a==document&&(a=document.documentElement),te.__&&te.__(e,a),r=(n=typeof o=="function")?null:o&&o.__k||a.__k,s=[],i=[],cn(a,e=(!n&&o||a).__k=t(w,null,[e]),r||Qa,Qa,a.namespaceURI,!n&&o?[o]:r?null:a.firstChild?ao.call(a.childNodes):null,s,!n&&o?o:r?r.__e:a.firstChild,n,i),ds(s,e,i),e.props.children=null}function oo(e){function a(o){var n,r;return this.getChildContext||(n=new Set,(r={})[a.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&n.forEach(function(i){i.__e=!0,rn(i)})},this.sub=function(s){n.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){n&&n.delete(s),i&&i.call(s)}}),o.children}return a.__c="__cC"+rs++,a.__=e,a.Provider=a.__l=(a.Consumer=function(o,n){return o.children(n)}).contextType=a,a}ao=eo.slice,te={__e:function(e,a,o,n){for(var r,s,i;a=a.__;)if((r=a.__c)&&!r.__)try{if((s=r.constructor)&&s.getDerivedStateFromError!=null&&(r.setState(s.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,n||{}),i=r.__d),i)return r.__E=r}catch(l){e=l}throw e}},ts=0,Al=function(e){return e!=null&&e.constructor===void 0},Ke.prototype.setState=function(e,a){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=lt({},this.state),typeof e=="function"&&(e=e(lt({},o),this.props)),e&&lt(o,e),e!=null&&this.__v&&(a&&this._sb.push(a),rn(this))},Ke.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),rn(this))},Ke.prototype.render=w,ft=[],as=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,os=function(e,a){return e.__v.__b-a.__v.__b},to.__r=0,an=Math.random().toString(8),Xa="__d"+an,ha="__a"+an,ns=/(PointerCapture)$|Capture$/i,sn=0,on=es(!1),nn=es(!0),rs=0;var At,me,un,ms,ya=0,ws=[],ve=te,gs=ve.__b,fs=ve.__r,bs=ve.diffed,hs=ve.__c,vs=ve.unmount,xs=ve.__;function wa(e,a){ve.__h&&ve.__h(me,e,ya||a),ya=0;var o=me.__H||(me.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function k(e){return ya=1,ks(_s,e)}function ks(e,a,o){var n=wa(At++,2);if(n.t=e,!n.__c&&(n.__=[o?o(a):_s(void 0,a),function(l){var c=n.__N?n.__N[0]:n.__[0],d=n.t(c,l);c!==d&&(n.__N=[d,n.__[1]],n.__c.setState({}))}],n.__c=me,!me.__f)){var r=function(l,c,d){if(!n.__c.__H)return!0;var u=!1,m=n.__c.props!==l;if(n.__c.__H.__.some(function(x){if(x.__N){u=!0;var v=x.__[0];x.__=x.__N,x.__N=void 0,v!==x.__[0]&&(m=!0)}}),s){var p=s.call(this,l,c,d);return u?p||m:p}return!u||m};me.__f=!0;var s=me.shouldComponentUpdate,i=me.componentWillUpdate;me.componentWillUpdate=function(l,c,d){if(this.__e){var u=s;s=void 0,r(l,c,d),s=u}i&&i.call(this,l,c,d)},me.shouldComponentUpdate=r}return n.__N||n.__}function j(e,a){var o=wa(At++,3);!ve.__s&&gn(o.__H,a)&&(o.__=e,o.u=a,me.__H.__h.push(o))}function Ue(e,a){var o=wa(At++,4);!ve.__s&&gn(o.__H,a)&&(o.__=e,o.u=a,me.__h.push(o))}function V(e){return ya=5,ka(function(){return{current:e}},[])}function ka(e,a){var o=wa(At++,7);return gn(o.__H,a)&&(o.__=e(),o.__H=a,o.__h=e),o.__}function bt(e,a){return ya=8,ka(function(){return e},a)}function mn(e){var a=me.context[e.__c],o=wa(At++,9);return o.c=e,a?(o.__==null&&(o.__=!0,a.sub(me)),a.props.value):e.__}function Il(){for(var e;e=ws.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(no),a.__h.some(pn),a.__h=[]}catch(o){a.__h=[],ve.__e(o,e.__v)}}}ve.__b=function(e){me=null,gs&&gs(e)},ve.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),xs&&xs(e,a)},ve.__r=function(e){fs&&fs(e),At=0;var a=(me=e.__c).__H;a&&(un===me?(a.__h=[],me.__h=[],a.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(a.__h.some(no),a.__h.some(pn),a.__h=[],At=0)),un=me},ve.diffed=function(e){bs&&bs(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(ws.push(a)!==1&&ms===ve.requestAnimationFrame||((ms=ve.requestAnimationFrame)||Rl)(Il)),a.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),un=me=null},ve.__c=function(e,a){a.some(function(o){try{o.__h.some(no),o.__h=o.__h.filter(function(n){return!n.__||pn(n)})}catch(n){a.some(function(r){r.__h&&(r.__h=[])}),a=[],ve.__e(n,o.__v)}}),hs&&hs(e,a)},ve.unmount=function(e){vs&&vs(e);var a,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{no(n)}catch(r){a=r}}),o.__H=void 0,a&&ve.__e(a,o.__v))};var ys=typeof requestAnimationFrame=="function";function Rl(e){var a,o=function(){clearTimeout(n),ys&&cancelAnimationFrame(a),setTimeout(e)},n=setTimeout(o,35);ys&&(a=requestAnimationFrame(o))}function no(e){var a=me,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),me=a}function pn(e){var a=me;e.__c=e.__(),me=a}function gn(e,a){return!e||e.length!==a.length||a.some(function(o,n){return o!==e[n]})}function _s(e,a){return typeof a=="function"?a(e):a}var ct={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(w,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(w,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(w,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(w,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),refresh:t(w,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(w,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(w,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(w,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(w,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(w,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(w,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(w,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(w,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(w,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(w,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(w,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(w,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(w,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(w,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(w,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(w,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(w,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(w,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(w,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(w,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(w,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(w,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(w,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(w,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(w,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(w,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(w,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(w,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(w,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(w,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(w,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(w,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(w,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(w,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(w,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(w,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(w,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(w,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(w,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(w,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(w,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(w,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(w,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(w,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(w,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(w,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(w,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(w,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(w,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(w,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(w,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(w,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"}))},D=({icon:e,size:a=16,className:o})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:o},typeof e=="string"?ct[e]:e),Re=({icon:e,tone:a="text-gray-800 dark:text-gray-300",spin:o=!1,className:n=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl bg-white dark:bg-gray-700/70 shadow-xs flex items-center justify-center ${a} ${n}`},t(D,{icon:e,size:18,className:o?"animate-spin":void 0}));var zl=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},Tt=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Bl={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},ro=({item:e})=>{let a=Tt(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((o,n)=>t("span",{key:n,title:o.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Bl[o.tone]||"bg-blue-600 text-on-accent"}`},o.n>99?"99+":o.n))):null},Fl="rounded-lg bg-[rgb(var(--accent-500))] dark:bg-[rgb(var(--accent-400))] text-[rgb(var(--accent-on))]",jl=({items:e,active:a,onSelect:o,open:n=!0,storageKey:r="sidebarCollapsedSections",footer:s,mark:i="tile"})=>{let[l,c]=k(()=>zl(r)),d=bt(b=>{c(h=>{let S=new Set(h);S.has(b)?S.delete(b):S.add(b);try{localStorage.setItem(r,JSON.stringify([...S]))}catch{}return S})},[r]),u=e.filter(b=>!b.section),m=[...new Set(e.filter(b=>b.section).map(b=>b.section))],p=b=>`group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${b?i==="raised"?"relative bg-black/[0.06] dark:bg-white/10":`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]${i==="corner"?" nav-corner":""}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${n?"":"justify-center"}`,x=b=>t("span",{className:`w-2.5 h-2.5 rounded-full ${b.some(h=>h.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),v=b=>{let h=!b.href&&b.id===a,S=Tt(b),_=t(w,null,t("span",{className:`relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${h?i==="corner"?"text-blue-600 dark:text-blue-400":Fl:"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(D,{icon:b.icon,size:20}),!n&&S.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},x(S))),n&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`text-[15px] leading-tight truncate text-gray-700 dark:text-gray-200 ${h?"font-semibold":"font-medium"}`},b.label),t(ro,{item:b}),b.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return b.href?t("a",{key:b.id,href:b.href,target:"_blank",rel:"noopener noreferrer",title:n?void 0:b.label,className:p(!1)},_):t("button",{key:b.id,type:"button",onClick:()=>o(b.id),title:n?void 0:b.label,"aria-current":h?"page":void 0,className:p(h)},_)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${n?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},u.length>0&&t("div",{className:"space-y-0.5 pb-2"},u.map(v)),m.map(b=>{let h=e.filter(T=>T.section===b),S=h.some(T=>T.id===a),_=n&&l.has(b)&&!S,B=`sidebar-section-${b.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:b,className:"pt-2"},n?t("button",{type:"button",onClick:()=>d(b),"aria-expanded":!_,"aria-controls":B,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(D,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${_?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},b),_&&h.some(T=>Tt(T).length)&&x(h.flatMap(Tt)),_&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},h.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!_&&t("div",{id:B,className:"space-y-0.5"},h.map(v)))})),n&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},fn=jl;var Xt="blue",Ns="26 26 26",ht=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:Ns,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:Ns,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Ss={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},so=e=>ht.find(a=>a.id===e),Et=e=>`rgb(${e.shades[e.swatch||600]})`;function _a(e,a=Xt,o=typeof document>"u"?null:document.documentElement){if(!o)return;let n=so(e)||so(a)||so(Xt);Object.keys(n.shades).forEach(i=>{o.style.setProperty(`--accent-${i}`,n.shades[i])}),o.style.setProperty("--accent-on",n.on||"255 255 255");let r=`rgb(${(n.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;o.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${r}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),o.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${r}'/>`))}function bn(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function hn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}function vn(e="accentColor",a=Xt){try{let o=localStorage.getItem(e);if(o&&Ss[o]&&(o=Ss[o]),o&&so(o))return o}catch{}return a}function xn(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function yn(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function Ee(e,a){try{localStorage.setItem(e,String(a))}catch{}}var co=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}},fe=e=>Math.round(e*10)/10,Ul=e=>{let a=`M${fe(e[0][0])} ${fe(e[0][1])}`;for(let n=1;n<e.length-1;n+=1){let r=(e[n][0]+e[n+1][0])/2,s=(e[n][1]+e[n+1][1])/2;a+=` Q${fe(e[n][0])} ${fe(e[n][1])} ${fe(r)} ${fe(s)}`}let o=e[e.length-1];return`${a} L${fe(o[0])} ${fe(o[1])}`},kn=e=>`${e} L1620 1020 L-20 1020 Z`,Ot=(e,a,o,n=.55,r=7)=>{let s=co(e),i=1<<r,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let x=c/2;for(let v=x;v<i;v+=c)l[v]=(l[v-x]+l[v+x])/2+(s()-.5)*d;d*=n,c=x}let u=Math.min(...l),m=Math.max(...l),p=l.map((x,v)=>[v/i*1640-20,a-(x-u)/(m-u||1)*o]);return kn(`M${p.map(x=>`${fe(x[0])} ${fe(x[1])}`).join(" L")}`)},Cs=(e,a,o,n,r=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/o*Math.PI*2+n)+r*Math.sin(d/s*Math.PI*2+n*1.7)])}return Ul(l)},Hl=(e,a,o,n="#fff")=>{let r=co(e),s="";for(let i=0;i<a;i+=1){let l=r()>.92;s+=`<circle cx="${fe(r()*1600)}" cy="${fe(r()*o)}" r="${l?1.6:fe(.5+r()*.7)}" fill="${n}" opacity="${fe(.3+r()*.6)}"/>`}return s},Ca=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,Lt=(e,a,o=0,n=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${o}" y2="${n}">${a.map(([r,s,i=1])=>`<stop offset="${r}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,Sa=(e,a,o=.5,n=.5,r=.5)=>`<radialGradient id="${e}" cx="${o}" cy="${n}" r="${r}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,io=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,Wl=()=>{let e=co(5),a=(n,r,s,i,l)=>r+s*Math.sin(n/i*Math.PI*2+l)+s*.4*Math.sin(n/(i*.43)*Math.PI*2+l*1.7),o=(n,r,s,i,l,c,d)=>{let u="";for(let m=-20;m<1620;m+=d){let p=a(m,n,r,s,i),x=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);u+=`<rect x="${fe(m)}" y="${fe(p-x)}" width="${fe(d*.9)}" height="${fe(x)}" fill="url(#${l})" opacity="${fe(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return Ca(`<rect width="1600" height="1000" fill="url(#sky)"/>${Hl(7,190,700)}<g opacity="0.45">${o(300,50,1300,2.4,"gv",220,9)}</g>`+o(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${Ot(11,860,150,.5)}" fill="#060c18"/><path d="${Ot(12,940,90,.6)}" fill="#010308"/>`,Lt("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Lt("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Lt("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+Sa("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+io("wide",14)+io("fine",2))},ql=()=>Ca(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${Ot(21,640,230,.52)}" fill="#a05a8c"/><path d="${Ot(22,720,210,.55)}" fill="#76406f"/><path d="${Ot(23,810,190,.55)}" fill="#4d2a5a"/><path d="${Ot(24,900,160,.6)}" fill="#2a1838"/><path d="${Ot(25,980,110,.6)}" fill="#160c20"/>`,Lt("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+Sa("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Vl=()=>{let e=(a,o,n,r,s,i=1)=>`<path d="${kn(Cs(a,o,n,r,o*.35,n*.37))}" fill="${s}" opacity="${i}"/>`;return Ca('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),Lt("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Gl=()=>{let e=(a,o,n,r,s)=>`<path d="${kn(Cs(a,o,n,r,o*.25,n*.5,30))}" fill="${s}"/>`;return Ca('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),Lt("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+Sa("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Kl=()=>{let e=co(31),a=r=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=r?8+e()*16:1+e()*2.6;return`<circle cx="${fe(e()*1600)}" cy="${fe(i)}" r="${fe(d)}" fill="${c}" opacity="${fe((r?.18:.35)+(1-s)*.55)}"/>`},o="",n="";for(let r=0;r<26;r+=1)o+=a(!0);for(let r=0;r<260;r+=1)n+=a(!1);return Ca(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${o}</g><g filter="url(#halo)">${n}</g>${n}`,Lt("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+Sa("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+Sa("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+io("bokeh",9)+io("halo",4))},Yl=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,Na=e=>({backgroundImage:Yl(e()),backgroundSize:"cover",backgroundPosition:"center"}),wn=null,Jl=()=>(wn||(wn={aurora:Na(Wl),mountains:Na(ql),waves:Na(Vl),dunes:Na(Gl),embers:Na(Kl)}),wn),lo=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Ms=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Jl()[e.drawn]}:e,Ma=()=>lo.map(Ms),$s=lo.map(e=>e.id),Zt="wash",$a=(e,a,o="Your picture")=>e==="custom"&&a?{id:"custom",label:o,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Ms(lo.find(n=>n.id===e)||lo[0]),_n=e=>new Promise((a,o)=>{if(!e||!/^image\//.test(e.type)){o(new Error("That is not a picture."));return}let n=URL.createObjectURL(e),r=new Image;r.onload=()=>{try{let s=Math.min(1,2560/r.naturalWidth,1600/r.naturalHeight),i=Math.max(1,Math.round(r.naturalWidth*s)),l=Math.max(1,Math.round(r.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(r,0,0,i,l);let u=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,p=0;for(let x=0;x<u.length;x+=4*16)m+=.2126*u[x]+.7152*u[x+1]+.0722*u[x+2],p+=1;a({url:c.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(s){o(s)}finally{URL.revokeObjectURL(n)}},r.onerror=()=>{URL.revokeObjectURL(n),o(new Error("The picture could not be read."))},r.src=n}),Nn=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||$s.indexOf(a)!==-1?a:Zt}catch{return Zt}},Sn=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let o=JSON.parse(a);return o&&typeof o.url=="string"&&o.url.startsWith("data:image/")?{url:o.url,dark:!!o.dark}:null}catch{return null}},uo=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var Qt=({active:e,onClick:a,icon:o,label:n,disabled:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:r,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(D,{icon:o,size:16}),n),As=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),Ts=({label:e,active:a,onClick:o,className:n="",style:r,t:s=i=>i})=>t("button",{type:"button",onClick:o,title:e,"aria-label":`${s("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${n} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:r}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),po=({dark:e,setDark:a,accent:o,setAccent:n,glass:r,setGlass:s,presets:i=ht,layout:l,wallpaper:c,onDone:d,t:u=m=>m})=>t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(Qt,{active:!e,onClick:()=>a(!1),icon:"sun",label:u("Light")}),t(Qt,{active:e,onClick:()=>a(!0),icon:"moon",label:u("Dark")})),s&&t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(Qt,{active:!r,onClick:()=>s(!1),icon:"stop",label:u("Solid")}),t(Qt,{active:r,onClick:()=>s(!0),icon:"layers",label:u("Glass")}))),l&&t(w,null,t(As,null,u("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(Qt,{active:l.current!=="desktop",onClick:()=>l.set("classic"),icon:"layoutSidebar",label:u("Classic")}),t(Qt,{active:l.current==="desktop",disabled:!l.available,onClick:()=>l.set("desktop"),icon:"layoutDesktop",label:u("Desktop")})),!l.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},u("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},i.map(m=>{let p=m.id===o;return t("button",{key:m.id,type:"button",onClick:()=>n(m.id),title:u(m.label),"aria-label":u(m.label),"aria-pressed":p,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${p?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Et(m)}})})),c&&t(w,null,t(As,null,u("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},Ma().map(m=>t(Ts,{key:m.id,label:u(m.label),t:u,active:c.id===m.id,onClick:()=>c.set(m.id),className:m.className,style:m.style})),c.custom&&t(Ts,{label:c.customLabel||u("Your picture"),t:u,active:c.id==="custom",onClick:()=>c.set("custom"),style:{backgroundImage:`url("${c.custom.url}")`}}),t("button",{type:"button",onClick:()=>{d&&d(),c.choose()},title:u("Choose a picture from this computer"),"aria-label":u("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(D,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},u("Your own\u2026")))),c.custom&&t("button",{type:"button",onClick:c.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(D,{icon:"trash",size:14}),u("Remove your picture")))),Xl=e=>{let{dark:a}=e,o=e.t||(i=>i),[n,r]=k(!1),s=V(null);return j(()=>{if(!n)return;let i=c=>{s.current&&!s.current.contains(c.target)&&r(!1)},l=c=>{c.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",i),document.addEventListener("keydown",l),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",l)}},[n]),t("div",{className:"relative",ref:s},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":o("Appearance"),"aria-haspopup":"true","aria-expanded":n,title:o("Appearance")},t(D,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":o("Appearance")},t(po,{...e,onDone:()=>r(!1)})))},ea=Xl;var ta=(e,a,o)=>{j(()=>{if(!e)return;let n=s=>{o.some(i=>i.current&&i.current.contains(s.target))||a(!1)},r=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",n),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",n),document.removeEventListener("keydown",r)}},[e])},Zl=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Es="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Ql=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,Cn=({icon:e,tone:a,onClick:o,children:n})=>t("button",{type:"button",role:"menuitem",onClick:o,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(D,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),n),ec=({account:e,theme:a,t:o=n=>n})=>{let[n,r]=k(!1),[s,i]=k("main"),l=V(null);ta(n,r,[l]);let c=e.items||[],d=c.filter(b=>b.tone!=="danger"),u=c.filter(b=>b.tone==="danger"),m=e.initials||Zl(e.name),p=a&&(a.presets||ht).find(b=>b.id===a.accent),x=b=>()=>{r(!1),b.onClick&&b.onClick()},v=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:l},t("button",{type:"button",onClick:()=>{i("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":(e.label||"Account")+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${Es} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(D,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${Es} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),s==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":o("Appearance")},t("button",{type:"button",onClick:()=>i("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(D,{icon:"chevronLeft",size:16,className:"text-gray-400"}),o("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(po,{...a,t:o,onDone:()=>r(!1)}))):t(w,null,a&&t(Cn,{icon:a.dark?"moon":"sun",onClick:()=>i("look")},t("span",{className:"flex-1"},o("Appearance")),p&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:Et(p)}}),t(D,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&v,d.map(b=>t(Cn,{key:b.label,icon:b.icon,onClick:x(b)},t("span",{className:"flex-1"},b.label),t(Ql,{n:b.count}))),u.length>0&&(a||d.length>0)&&v,u.map(b=>t(Cn,{key:b.label,icon:b.icon,tone:"danger",onClick:x(b)},b.label)))))},mo=ec;var go=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Mn=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),tc=({compact:e=!1,extra:a=[],className:o=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${o}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(Mn,{...go[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(Mn,{...go[1]}))):t("div",{className:`space-y-3 text-sm ${o}`},[...a,...go].map(n=>t("div",{key:n.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},n.label),n.href?t(Mn,{...n}):t("span",{className:"text-gray-900 dark:text-white text-right"},n.name)))),Pt=tc;var Os=0,Qe=[],$n=new Set,Ls=()=>$n.forEach(e=>e(Qe)),fo=e=>{let a=Qe.length;Qe=Qe.filter(o=>o.id!==e),Qe.length!==a&&Ls()},ge=(e,a="success")=>{if(e==null||e===""||e===!1)return;Os+=1;let o=Os;Qe=Qe.filter(n=>n.message!==e),Qe=[...Qe,{id:o,message:e,kind:a}].slice(-3),Ls(),setTimeout(()=>fo(o),3e3)},An=e=>($n.add(e),e(Qe),()=>$n.delete(e));var ac=()=>{let[e,a]=k([]);return j(()=>An(a),[]),t("div",{className:"fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none",role:"status","aria-live":"polite"},e.map(o=>t("button",{key:o.id,type:"button",onClick:()=>fo(o.id),className:"pointer-events-auto max-w-[min(36rem,100%)] flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100 animate-[oui-rise-in_160ms_ease-out]"},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${o.kind==="info"?"bg-blue-500/15 text-blue-600 dark:text-blue-400":"bg-green-500/15 text-green-600 dark:text-green-400"}`},t(D,{icon:o.kind==="info"?"info":"check",size:13})),t("span",{className:"min-w-0"},o.message))))},Tn=()=>{let[e,a]=k("");return[e,n=>{if(n&&typeof n=="object"&&!Array.isArray(n)&&"ok"in n){n.ok?(ge(n.text),a("")):a(n);return}n&&ge(n),a("")}]},Aa=ac;var aa={viewer:null,player:null},En=new Set,oc=()=>En.forEach(e=>e(aa)),oa=e=>{aa={...aa,...e},oc()},nc=new Set(["image","video","audio"]),bo=(e,a=0)=>{let o=e||[],n=o[Math.min(Math.max(0,a),o.length-1)],r=o.filter(i=>i&&i.url&&nc.has(i.kind));if(!r.length)return;let s=r.includes(n)?n:r[0];if(s.kind==="audio"){let i=r.filter(l=>l.kind==="audio");oa({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=r.filter(l=>l.kind!=="audio");oa({viewer:{items:i,index:i.indexOf(s)}})}},na=e=>{let a=aa.viewer;!a||a.items.length<2||oa({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},Ta=e=>{let a=aa.player;if(!a)return;let o=a.index+e;o<0||o>=a.queue.length||oa({player:{...a,index:o,started:Date.now()}})},Ea=()=>oa({viewer:null}),On=()=>oa({player:null}),Oa=e=>(En.add(e),e(aa),()=>En.delete(e));var rc={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},ho="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",sc=({text:e})=>{let a={...rc,...e},[o,n]=k(null);if(j(()=>Oa(l=>n(l.viewer)),[]),j(()=>{if(!o)return;let l=d=>{d.key==="Escape"?(d.stopPropagation(),Ea()):d.key==="ArrowRight"?na(1):d.key==="ArrowLeft"&&na(-1)},c=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",l,!0),()=>{document.body.style.overflow=c,window.removeEventListener("keydown",l,!0)}},[!!o]),!o)return null;let r=o.items[o.index],s=o.items.length>1,i=l=>{l.target===l.currentTarget&&Ea()};return t("div",{className:"fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none",role:"dialog","aria-modal":"true","aria-label":r.name,onClick:i},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},r.name),s&&t("div",{className:"text-xs text-white/60 tabular-nums"},a.of(o.index+1,o.items.length))),t("a",{className:ho,href:r.download||r.url,download:r.name,title:a.download,"aria-label":a.download},t(D,{icon:"download",size:18})),t("button",{type:"button",className:ho,onClick:Ea,title:a.close,"aria-label":a.close},t(D,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:i},r.kind==="video"?t("video",{key:r.url,src:r.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:r.url,src:r.url,alt:r.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),s&&t("button",{type:"button",className:`${ho} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>na(-1),title:a.previous,"aria-label":a.previous},t(D,{icon:"chevronLeft",size:22})),s&&t("button",{type:"button",className:`${ho} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>na(1),title:a.next,"aria-label":a.next},t(D,{icon:"chevronRight",size:22}))))},Ln=sc;var ic={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Ps=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Pn="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",lc=({text:e,className:a=""})=>{let o={...ic,...e},[n,r]=k(null),[s,i]=k(!1),[l,c]=k(0),[d,u]=k(0),m=V(null);j(()=>Oa(b=>r(b.player)),[]);let p=n?n.queue[n.index]:null;if(j(()=>{let b=m.current;!b||!p||(c(0),u(0),b.src=p.url,b.play().catch(()=>i(!1)))},[p&&p.url,n&&n.started]),!n||!p)return null;let x=n.queue.length,v=()=>{let b=m.current;b&&(b.paused?b.play().catch(()=>{}):b.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":o.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:b=>c(b.currentTarget.currentTime),onLoadedMetadata:b=>u(b.currentTarget.duration),onDurationChange:b=>u(b.currentTarget.duration),onEnded:()=>{n.index+1<x?Ta(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(D,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Ps(l)," / ",Ps(d),x>1&&` \xB7 ${o.of(n.index+1,x)}`)),t("button",{type:"button",className:Pn,onClick:()=>Ta(-1),disabled:n.index===0,title:o.previous,"aria-label":o.previous},t(D,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:v,title:s?o.pause:o.play,"aria-label":s?o.pause:o.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(D,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:Pn,onClick:()=>Ta(1),disabled:n.index+1>=x,title:o.next,"aria-label":o.next},t(D,{icon:"chevronRight",size:16})),t("button",{type:"button",className:Pn,onClick:()=>{m.current&&m.current.pause(),On()},title:o.close,"aria-label":o.close},t(D,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":o.position,onInput:b=>{let h=Number(b.currentTarget.value);m.current&&(m.current.currentTime=h),c(h)}}))},Dn=lc;var La=oo(!1);var Pa=420,Da=260,vo=6,xo=48,Ds=120,Rn=(e,a)=>{let o=a.w,n=a.h,r=Math.round(o/2),s=Math.round(n/2);switch(e.snap){case"max":return{x:0,y:0,w:o,h:n};case"left":return{x:0,y:0,w:r,h:n};case"right":return{x:r,y:0,w:o-r,h:n};case"tl":return{x:0,y:0,w:r,h:s};case"tr":return{x:r,y:0,w:o-r,h:s};case"bl":return{x:0,y:s,w:r,h:n-s};case"br":return{x:r,y:s,w:o-r,h:n-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},Ia=(e,a)=>{let o=Math.max(Pa,Math.min(e.w,a.w)),n=Math.max(Da,Math.min(e.h,a.h));return{w:o,h:n,x:Math.max(Ds-o,Math.min(e.x,a.w-Ds)),y:Math.max(0,Math.min(e.y,a.h-40))}},yo="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",In="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",cc=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],dc=({win:e,app:a,z:o,focused:n,area:r,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:x,onHelp:v,onTitleMenu:b,children:h})=>{let S=V(null),_=V(null),B=Rn(e,r),T=P=>{let N=_.current;if(!N||P.ctrlKey||N.contains(P.target))return;let K=P.deltaMode===1?16:P.deltaMode===2?N.clientHeight:1;N.scrollBy({top:P.deltaY*K,left:P.deltaX*K}),P.preventDefault()},A=P=>{let N=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:P.clientX-N.left,y:P.clientY-N.top}},H=P=>{let N=P.x<=vo,K=P.x>=r.w-vo,ee=P.y<=vo,pe=P.y>=r.h-vo,le=P.x<=xo,ce=P.x>=r.w-xo,he=P.y<=xo,Ie=P.y>=r.h-xo;return N&&he||ee&&le?"tl":K&&he||ee&&ce?"tr":N&&Ie||pe&&le?"bl":K&&Ie||pe&&ce?"br":ee?"max":N?"left":K?"right":null},Q=P=>{if(!(P.button!==0||P.target.closest("button"))){l(),S.current={kind:"move",start:A(P),rect:B,moved:!1,snapped:!!e.snap,snap:null};try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}},ae=P=>{let N=S.current;if(!N||N.kind!=="move")return;let K=A(P),ee=K.x-N.start.x,pe=K.y-N.start.y;if(!N.moved){if(Math.abs(ee)+Math.abs(pe)<4)return;if(N.moved=!0,x(!0),N.snapped){let he=(N.start.x-N.rect.x)/N.rect.w;N.rect={x:Math.round(N.start.x-he*e.w),y:0,w:e.w,h:e.h},N.snapped=!1}}let le=Ia({...N.rect,x:N.rect.x+ee,y:N.rect.y+pe},r),ce=H(K);ce!==N.snap&&(N.snap=ce,p(ce)),c({x:le.x,y:le.y,w:le.w,h:le.h,snap:void 0})},$=()=>{let P=S.current;S.current=null,!(!P||!P.moved)&&(x(!1),p(null),P.snap&&c({snap:P.snap}))},O=P=>N=>{if(N.button===0){N.stopPropagation(),l(),S.current={kind:"size",dir:P,start:A(N),rect:B},x(!0);try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}}},W=P=>{let N=S.current;if(!N||N.kind!=="size")return;let K=A(P),ee=K.x-N.start.x,pe=K.y-N.start.y,{x:le,y:ce,w:he,h:Ie}=N.rect;N.dir.includes("e")&&(he=Math.min(Math.max(Pa,N.rect.w+ee),r.w-le)),N.dir.includes("s")&&(Ie=Math.min(Math.max(Da,N.rect.h+pe),r.h-ce)),N.dir.includes("w")&&(he=Math.max(Pa,N.rect.w-ee),le=N.rect.x+N.rect.w-he,le<0&&(he+=le,le=0)),N.dir.includes("n")&&(Ie=Math.max(Da,N.rect.h-pe),ce=N.rect.y+N.rect.h-Ie,ce<0&&(Ie+=ce,ce=0)),c({x:le,y:ce,w:he,h:Ie,snap:void 0})},L=()=>{S.current&&(S.current=null,x(!1))},G=e.snap==="max";return t("section",{"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${B.x}px`,top:`${B.y}px`,width:`${B.w}px`,height:`${B.h}px`,zIndex:o,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:T,className:`absolute flex flex-col overflow-clip oui-win ${G?"":"rounded-2xl"} ${n?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:Q,onPointerMove:ae,onPointerUp:$,onPointerCancel:$,onDblClick:P=>{P.target.closest("button")||m()},onContextMenu:b},t("div",{className:`flex items-center gap-2 min-w-0 ${n?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},t(D,{icon:a.icon,size:14})),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},v&&t("button",{type:"button",className:`${yo} ${In} text-[13px] font-semibold`,onClick:v,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${yo} ${In}`,onClick:u,"aria-label":i.minimize,title:i.minimize},t(D,{icon:"minimize",size:14})),t("button",{type:"button",className:`${yo} ${In}`,onClick:m,"aria-label":G?i.restore:i.maximize,title:G?i.restore:i.maximize},t(D,{icon:G?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${yo} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(D,{icon:"close",size:15})))),t("div",{ref:_,className:"oui-win-page flex-1 min-h-0 overflow-auto overscroll-contain px-4 sm:px-5 pb-5 pt-1"},t(La.Provider,{value:!0},h)),!G&&cc.map(([P,N])=>t("div",{key:P,className:`absolute ${N}`,onPointerDown:O(P),onPointerMove:W,onPointerUp:L,onPointerCancel:L})))},Is=dc;var ra="application/x-oneui-app",uc=["max","left","right","tl","tr","bl","br"],pc=["sm","md","lg"],wo=e=>typeof e=="number"&&Number.isFinite(e)?e:null,Rs=e=>{if(!e||typeof e.id!="string")return null;let a=wo(e.x),o=wo(e.y),n=wo(e.w),r=wo(e.h);if(a===null||o===null||n===null||r===null)return null;let s={id:e.id,x:a,y:o,w:n,h:r,min:!!e.min};return uc.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},zn=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,mc=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),zs=(e,a)=>{let o=mc(a);try{let n=localStorage.getItem(e);if(!n)return o;let r=JSON.parse(n);if(!r||typeof r!="object")return o;let s=Array.isArray(r.wins)?r.wins.map(Rs).filter(Boolean):[],i=s.map(m=>m.id),l=(zn(r.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};r.geo&&typeof r.geo=="object"&&Object.keys(r.geo).forEach(m=>{let p=Rs({id:m,...r.geo[m]});p&&(c[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};r.names&&typeof r.names=="object"&&Object.keys(r.names).forEach(m=>{typeof r.names[m]=="string"&&r.names[m].trim()&&(d[m]=r.names[m].slice(0,40))});let u={};return r.iconPos&&typeof r.iconPos=="object"&&Object.keys(r.iconPos).forEach(m=>{let p=r.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:s,stack:l,shortcuts:zn(r.shortcuts)||o.shortcuts,geo:c,pinned:zn(r.pinned)||[],names:d,iconSize:pc.indexOf(r.iconSize)!==-1?r.iconSize:"md",hideIcons:!!r.hideIcons,pinnedNames:r.pinnedNames!==!1,autoArrange:r.autoArrange!==!1,iconPos:u}}catch{return o}},Bs=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})=>({id:o,x:n,y:r,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var gc=(e,a)=>{let o=[],n=e.filter(r=>!r.section);return n.length&&o.push({name:"",label:a,apps:n}),e.forEach(r=>{if(!r.section)return;let s=o.find(i=>i.name===r.section);s||(s={name:r.section,label:r.section,apps:[]},o.push(s)),s.apps.push(r)}),o},ko=({app:e,size:a,className:o=""})=>t(D,{icon:e.icon,size:a,className:o}),fc=({apps:e,text:a,onOpen:o,onContextMenu:n,appMenu:r,onClose:s,footer:i})=>{let[l,c]=k(""),d=V(null);j(()=>{d.current&&d.current.focus()},[]);let u=l.trim().toLowerCase(),m=u?e.filter(v=>`${v.label} ${v.subtitle||""} ${v.section||""}`.toLowerCase().includes(u)):e,p=u?[{name:"results",label:a.results,apps:m}]:gc(m,a.apps),x=v=>t("button",{key:v.id,type:"button",onClick:()=>o(v.id),onContextMenu:v.href?void 0:n(r(v.id,"launcher")),draggable:!v.href,onDragStart:b=>{b.dataTransfer.effectAllowed="copyMove",b.dataTransfer.setData(ra,v.id),b.dataTransfer.setData("text/plain",v.label),setTimeout(s,0)},title:v.subtitle||v.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative w-11 h-11 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105"},t(ko,{app:v,size:22}),v.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},v.label));return t("div",{className:"absolute left-2 top-full mt-2 w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50"},t("div",{className:"relative mb-2"},t(D,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:d,type:"search",value:l,onInput:v=>c(v.currentTarget.value),onKeyDown:v=>{v.key==="Enter"&&m.length&&o(m[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto"},p.map(v=>t("div",{key:v.name,className:"pt-1"},t("div",{className:"px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},v.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},v.apps.map(x)))),!m.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),i&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},i))},bc=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),o=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(o&&o.firstDay)return o.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},hc=(e,a)=>{let o=new Date(e.getFullYear(),e.getMonth(),1);o.setDate(1-(o.getDay()-a+7)%7);let n=[],r=new Date(o);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(r)),r.setDate(r.getDate()+1);n.push(s)}while(r.getMonth()===e.getMonth());return n},vc=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),Bn="p-1 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors",xc=({now:e,text:a,onSettings:o})=>{let[n,r]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),s=hc(n,bc()),i=s[0].map(u=>u.toLocaleDateString(void 0,{weekday:"short"})),l=u=>r(new Date(n.getFullYear(),n.getMonth()+u,1)),c=n.getFullYear()===e.getFullYear()&&n.getMonth()===e.getMonth(),d=n.toLocaleDateString(void 0,{month:"long",year:"numeric"});return t("div",{className:"absolute right-2 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50"},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},e.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},d.charAt(0).toLocaleUpperCase()+d.slice(1)),t("div",{className:"flex items-center gap-1"},!c&&t("button",{type:"button",className:`${Bn} px-2 text-xs font-medium`,onClick:()=>r(new Date(e.getFullYear(),e.getMonth(),1))},a.today),t("button",{type:"button",className:Bn,onClick:()=>l(-1),"aria-label":a.previousMonth,title:a.previousMonth},t(D,{icon:"chevronLeft",size:16})),t("button",{type:"button",className:Bn,onClick:()=>l(1),"aria-label":a.nextMonth,title:a.nextMonth},t(D,{icon:"chevronRight",size:16})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},i.map((u,m)=>t("span",{key:`h${m}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},u)),s.flat().map(u=>t("span",{key:u.toISOString(),className:`py-1.5 text-sm tabular-nums rounded-lg ${vc(u,e)?"bg-blue-600 text-on-accent font-semibold":u.getMonth()===n.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`},u.getDate())))),o&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("button",{type:"button",onClick:o,className:"w-full flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-medium bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors"},t(D,{icon:"clock",size:14}),a.clockSettings)))},yc=({text:e,onSettings:a})=>{let[o,n]=k(()=>new Date),[r,s]=k(!1),i=V(null);return ta(r,s,[i]),j(()=>{let l=setInterval(()=>n(new Date),15e3);return()=>clearInterval(l)},[]),t("div",{ref:i},t("button",{type:"button",onClick:()=>{n(new Date),s(!r)},"aria-haspopup":"true","aria-expanded":r,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${r?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:o.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})},o.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),r&&t(xc,{now:o,text:e,onSettings:a&&(()=>{s(!1),a()})}))},wc=({apps:e,wins:a,focusedId:o,title:n,logo:r,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:x,pinnedNames:v,onBarMenu:b,onClosePill:h,onShowDesktop:S,tray:_,footer:B})=>{let[T,A]=k(!1),H=V(null);ta(T,A,[H]);let Q=O=>e.find(W=>W.id===O),ae=O=>W=>{let L=W.currentTarget.closest("header");O({clientX:W.clientX,clientY:L?L.getBoundingClientRect().bottom+4:W.clientY,preventDefault:()=>W.preventDefault(),stopPropagation:()=>W.stopPropagation()})},$=(x||[]).filter(Q).concat(a.map(O=>O.id).filter(O=>(x||[]).indexOf(O)===-1));return t("header",{className:"oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5"},t("div",{ref:H,className:"shrink-0"},t("button",{type:"button",onClick:()=>A(!T),"aria-haspopup":"true","aria-expanded":T,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${T?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof r=="string"?t("img",{src:r,alt:"",className:"h-7 w-7 rounded-lg"}):r,n&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},n),t(D,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),T&&t(fc,{apps:e,text:s,appMenu:m,onContextMenu:p,onOpen:O=>{A(!1),c(O)},onClose:()=>A(!1),footer:B})),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:b},$.map(O=>{let W=Q(O);if(!W)return null;let L=a.find(P=>P.id===O),G=L&&O===o&&!L.min;return L?t("button",{key:O,type:"button",onClick:()=>d(O),onMouseDown:P=>{P.button===1&&P.preventDefault()},onAuxClick:P=>{P.button===1&&(P.preventDefault(),h(O))},onContextMenu:ae(u(O)),title:`${W.label} - ${s.middleClick}`,className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${G?"panel shadow-sm text-gray-900 dark:text-white":L.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${G?"text-blue-600 dark:text-blue-400":""}`},t(ko,{app:W,size:16})),t("span",{className:"max-w-[10rem] truncate"},W.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${G?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:O,type:"button",onClick:()=>c(O),onContextMenu:ae(u(O)),title:W.label,"aria-label":W.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${v?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},v?t(w,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},t(ko,{app:W,size:16})),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},W.label)):t(ko,{app:W,size:17}))})),t("div",{className:"flex items-center gap-1.5 shrink-0"},_,i&&t(yc,{text:s,onSettings:l}),t("button",{type:"button",onClick:S,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(D,{icon:"showDesktop",size:18}))))},Fs=wc;var Fn="rounded-xl panel panel-menu shadow-xl p-1",jn="min-w-44 w-max max-w-72",js=(e,a)=>`flex w-full items-center gap-2.5 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden enabled:hover:bg-black/5 enabled:focus:bg-black/5 dark:enabled:hover:bg-white/10 dark:enabled:focus:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed ${e.danger?"text-red-600 dark:text-red-400":"text-gray-700 dark:text-gray-200"} ${a?"bg-black/5 dark:bg-white/10":""}`,Us=({item:e})=>t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(D,{icon:"check",size:16}):e.icon&&t(D,{icon:e.icon,size:16})),_o=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),Un=(e,a)=>{let o=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let n=_o(o);if(!n.length)return;let r=n.indexOf(document.activeElement);(e.key==="ArrowDown"?n[(r+1)%n.length]:n[(r-1+n.length)%n.length]).focus()},kc=({item:e,onPick:a})=>{let[o,n]=k(!1),[r,s]=k({left:!1,up:!1}),i=V(null),l=V(null),c=V(null),d=p=>{if(clearTimeout(c.current),!o&&i.current){let x=i.current.getBoundingClientRect(),v=e.items.filter(Boolean).length;s({left:x.right+288>window.innerWidth,up:x.top+v*34+16>window.innerHeight})}n(p?"focus":!0)},u=()=>{clearTimeout(c.current),c.current=setTimeout(()=>n(!1),180)};j(()=>()=>clearTimeout(c.current),[]),j(()=>{if(o!=="focus"||!l.current)return;let p=_o(l.current)[0];p&&p.focus()},[o]);let m=()=>{n(!1),i.current?.querySelector("button")?.focus()};return t("div",{ref:i,className:"relative",onMouseEnter:()=>d(!1),onMouseLeave:u},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!o,disabled:e.disabled,title:e.title,className:js(e,o),onClick:()=>o?n(!1):d(!0),onKeyDown:p=>{p.key==="ArrowRight"&&(p.preventDefault(),p.stopPropagation(),d(!0))}},t(Us,{item:e}),t("span",{className:"truncate flex-1"},e.label),t(D,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),o&&!e.disabled&&t("div",{ref:l,role:"menu","aria-label":e.label,className:`absolute z-10 ${jn} ${Fn} ${r.left?"right-full mr-1":"left-full ml-1"} ${r.up?"bottom-0":"-top-1"}`,onKeyDown:p=>Un(p,m)},t(Hn,{items:e.items,onPick:a})))},Hn=({items:e,onPick:a})=>t(w,null,e.filter(Boolean).map((o,n)=>{if(o==="separator")return t("div",{key:`sep${n}`,role:"separator",className:"my-1 mx-1.5 h-px bg-black/10 dark:bg-white/10"});if(o.items)return t(kc,{key:o.label,item:o,onPick:a});let r=o.checked!==void 0;return t("button",{key:o.label,type:"button",role:r?"menuitemcheckbox":"menuitem","aria-checked":r?!!o.checked:void 0,disabled:o.disabled,title:o.title,className:js(o),onClick:()=>{a(),o.onClick&&o.onClick()}},t(Us,{item:o}),t("span",{className:"truncate"},o.label))})),Hs=(e,a,o,n)=>{j(()=>{if(!e)return;let r=()=>o(),s=l=>{a.current&&!a.current.contains(l.target)&&o()},i=l=>{l.key==="Escape"&&(l.preventDefault(),o())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),n&&(document.addEventListener("scroll",r,!0),window.addEventListener("resize",r),window.addEventListener("blur",r)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),n&&(document.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r),window.removeEventListener("blur",r))}},[e])},_c=({menu:e,onClose:a})=>{let o=V(null);return Ue(()=>{let n=o.current;if(!e||!n)return;let r=n.offsetWidth,s=n.offsetHeight,i=Math.max(8,Math.min(e.x,window.innerWidth-r-8)),l=e.y+s+8>window.innerHeight?Math.max(8,e.y-s):e.y;n.style.left=`${i}px`,n.style.top=`${l}px`;let c=_o(n)[0];c&&c.focus({preventScroll:!0})},[e]),Hs(!!e,o,a,!0),e?t("div",{ref:o,role:"menu","aria-label":e.title||"Actions",className:`fixed z-50 ${jn} ${Fn}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},onKeyDown:n=>Un(n)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(Hn,{items:e.items,onPick:a})):null},No=({items:e,label:a="More actions",icon:o="more",align:n="right",className:r=""})=>{let[s,i]=k(!1),l=V(null),c=V(null);Hs(s,l,()=>i(!1),!0),Ue(()=>{let u=c.current;if(!s||!u||!l.current)return;let m=l.current.getBoundingClientRect(),p=u.offsetWidth,x=u.offsetHeight,v=Math.max(8,Math.min(n==="left"?m.left:m.right-p,window.innerWidth-p-8)),b=m.bottom+4+x+8>window.innerHeight?Math.max(8,m.top-4-x):m.bottom+4;u.style.left=`${v}px`,u.style.top=`${b}px`,u.style.visibility="visible";let h=_o(u)[0];h&&h.focus({preventScroll:!0})},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${r}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(D,{icon:o,size:16})),s&&t("div",{ref:c,role:"menu","aria-label":a,className:`fixed z-50 text-left ${jn} ${Fn}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:u=>Un(u)},t(Hn,{items:d,onPick:()=>i(!1)}))):null},Wn=(e=!0)=>{j(()=>{if(!e)return;let a=o=>{let n=o.target;n&&n.closest&&n.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||o.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},Dt=_c;var Nc={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name"},Ws=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ra)?null:a.getData(ra)||"pending"},qs={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Sc={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},Cc=.75,Mc=.25,$c=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Ac=(e,a,o,n,r)=>{let s={};if(a)return e.forEach((u,m)=>{s[u]={c:Math.floor(m/r),r:m%r}}),s;let i=new Set,l=(u,m)=>`${u},${m}`,c=[];e.forEach(u=>{let m=o[u];m&&m.c<n&&m.r<r&&!i.has(l(m.c,m.r))?(s[u]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(u)});let d=0;return c.forEach(u=>{for(;i.has(l(Math.floor(d/r),d%r));)d+=1;s[u]={c:Math.floor(d/r),r:d%r},i.add(l(s[u].c,s[u].r))}),s},Vs=1120,Gs=740,sa=30,Tc=e=>{let[a,o]=k({w:1280,h:720});return j(()=>{let n=e.current;if(!n)return;let r=()=>o({w:n.clientWidth,h:n.clientHeight});if(r(),typeof ResizeObserver>"u")return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r);let s=new ResizeObserver(r);return s.observe(n),()=>s.disconnect()},[]),a},Ec=({apps:e=[],renderApp:a,title:o,logo:n,tray:r,wallpaper:s,storageKey:i="oneui_desktop",defaultIcons:l,initialApp:c,onFocusChange:d,onHelp:u,clock:m=!0,onClockSettings:p,openRef:x,footer:v,text:b})=>{let h={...Nc,...b},S=e.filter(g=>g&&g.id),_=S.filter(g=>!g.href),B=V(null),T=Tc(B),[A,H]=k(()=>zs(i,l||_.map(g=>g.id))),[Q,ae]=k(null),[$,O]=k(!1),[W,L]=k(null),[G,P]=k(null),[N,K]=k({}),[ee,pe]=k(null),le=V(null),ce=g=>_.find(M=>M.id===g),he=A.wins.filter(g=>ce(g.id)),Ie=A.stack.filter(g=>he.some(M=>M.id===g)),je=Ie.filter(g=>{let M=he.find(C=>C.id===g);return M&&!M.min}),Pe=je.length?je[je.length-1]:null;j(()=>{let g=setTimeout(()=>Bs(i,A),300);return()=>clearTimeout(g)},[A,i]),j(()=>{d&&Pe&&d(Pe)},[Pe]);let pt=g=>M=>{let C=(typeof g=="function"?g():g)||[];C.filter(Boolean).length&&(M.preventDefault(),M.stopPropagation(),pe({x:M.clientX,y:M.clientY,items:C}))},ga=(g,M)=>H(C=>({...C,wins:C.wins.map(q=>q.id===g?{...q,...M}:q)})),fa=(g,M)=>({...g,stack:g.stack.filter(C=>C!==M).concat(M)}),Kt=bt(g=>{H(M=>{let C=M.wins.find(J=>J.id===g);if(!C||M.stack[M.stack.length-1]===g&&!C.min)return M;let q=fa(M,g);return C.min?{...q,wins:q.wins.map(J=>J.id===g?{...J,min:!1}:J)}:q})},[]),Ge=bt(g=>{let M=S.find(C=>C.id===g&&C.href);if(M){window.open(M.href,"_blank","noopener");return}le.current=null,H(C=>{if(C.wins.some(Te=>Te.id===g)){let Te=fa(C,g);return{...Te,wins:Te.wins.map(tn=>tn.id===g?{...tn,min:!1}:tn)}}let q=C.wins.length%8,J=B.current?{w:B.current.clientWidth,h:B.current.clientHeight}:T,re=Math.min(Vs,J.w-48),it=Math.min(Gs,J.h-32),ke=Ia(C.geo[g]||{w:re,h:it,x:Math.max(0,Math.min(140+q*sa,J.w-re-8)),y:Math.max(0,Math.min(12+q*sa,J.h-it-8))},J);return{...C,wins:C.wins.concat({id:g,...ke,min:!1}),stack:C.stack.filter(Te=>Te!==g).concat(g)}})},[T,e]);j(()=>{x&&(x.current=Ge)},[Ge]),j(()=>{c&&ce(c)&&!A.wins.length&&Ge(c)},[]);let Yt=g=>H(M=>{let C=M.wins.find(q=>q.id===g);return{...M,wins:M.wins.filter(q=>q.id!==g),stack:M.stack.filter(q=>q!==g),geo:C?{...M.geo,[g]:{x:C.x,y:C.y,w:C.w,h:C.h}}:M.geo}}),_t=g=>ga(g,{min:!0}),Nt=(g,M)=>H(C=>{let q=fa(C,g);return{...q,wins:q.wins.map(J=>J.id===g?{...J,min:!1,snap:M}:J)}}),qa=g=>{let M=A.wins.find(C=>C.id===g);Nt(g,M&&M.snap==="max"?void 0:"max")},Zo=g=>{let M=he.find(C=>C.id===g);M&&(!M.min&&g===Pe?_t(g):Kt(g))},mt=()=>{if(je.length)le.current=je.slice(),H(g=>({...g,wins:g.wins.map(M=>({...M,min:!0}))}));else if(le.current){let g=le.current;le.current=null,H(M=>({...M,wins:M.wins.map(C=>g.indexOf(C.id)!==-1?{...C,min:!1}:C),stack:M.stack.filter(C=>g.indexOf(C)===-1).concat(g)}))}},ba=()=>H(g=>{let M=g.stack.filter(J=>g.wins.some(re=>re.id===J&&!re.min)),C=Math.min(Vs,T.w-48-M.length*sa),q=Math.min(Gs,T.h-16-M.length*sa);return{...g,wins:g.wins.map(J=>{let re=M.indexOf(J.id);return re===-1?J:{...J,snap:void 0,...Ia({x:24+re*sa,y:8+re*sa,w:C,h:q},T)}})}}),y=()=>H(g=>{let M=g.stack.filter(ke=>g.wins.some(Te=>Te.id===ke&&!Te.min)),C=M.length;if(!C)return g;let q=Math.max(1,Math.min(C,Math.round(Math.sqrt(C*(T.w/T.h)/1.4))||1)),J=Math.ceil(C/q),re=Math.floor(T.w/q),it=Math.floor(T.h/J);return{...g,wins:g.wins.map(ke=>{let Te=M.indexOf(ke.id);return Te===-1?ke:{...ke,snap:void 0,x:Te%q*re,y:Math.floor(Te/q)*it,w:Math.max(Pa,re),h:Math.max(Da,it)}})}}),I=()=>H(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((M,C)=>({...M,[C.id]:{x:C.x,y:C.y,w:C.w,h:C.h}}),g.geo)})),R=g=>H(M=>({...M,shortcuts:M.shortcuts.indexOf(g)===-1?M.shortcuts.concat(g):M.shortcuts.filter(C=>C!==g)})),Y=g=>H(M=>({...M,pinned:M.pinned.indexOf(g)===-1?M.pinned.concat(g):M.pinned.filter(C=>C!==g)})),se=(g,M)=>H(C=>{let q=ce(g),J={...C.names},re=(M||"").trim().slice(0,40);return!re||q&&re===q.label?delete J[g]:J[g]=re,{...C,names:J}}),ie=g=>A.names[g.id]||g.label,we=()=>H(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((M,C)=>{let q=(g.names[M]||ce(M)&&ce(M).label||M).toLowerCase(),J=(g.names[C]||ce(C)&&ce(C).label||C).toLowerCase();return q<J?-1:q>J?1:0})}));j(()=>{let g=()=>setTimeout(()=>{let M=document.activeElement;if(M&&M.tagName==="IFRAME"){let C=M.closest("[data-win]");C&&Kt(C.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[Kt]),j(()=>{let g=M=>{if(!M.altKey||!M.shiftKey||M.ctrlKey||M.metaKey)return;let C=M.key.toLowerCase();C==="w"&&Pe&&(M.preventDefault(),Yt(Pe)),C==="m"&&Pe&&(M.preventDefault(),_t(Pe)),C==="d"&&(M.preventDefault(),mt())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),j(()=>{H(g=>{let M=!1,C=g.wins.map(q=>{let J=Ia(q,T);return J.x!==q.x||J.y!==q.y||J.w!==q.w||J.h!==q.h?(M=!0,{...q,...J}):q});return M?{...g,wins:C}:g})},[T.w,T.h]);let $e=()=>({label:h.pinnedNames,checked:A.pinnedNames,onClick:()=>H(g=>({...g,pinnedNames:!g.pinnedNames}))}),St=(g,M)=>()=>{let C=ce(g);if(!C)return[];let q=he.find(re=>re.id===g);return[!(q&&!q.min&&g===Pe)&&{label:q?q.min?h.restore:h.bringFront:h.open,icon:q&&q.min?"restoreWindow":"expand",onClick:()=>Ge(g)},!q&&{label:h.openMax,icon:"maximize",onClick:()=>{Ge(g),Nt(g,"max")}},q&&!q.min&&{label:h.minimize,icon:"minimize",onClick:()=>_t(g)},q&&{label:q.snap==="max"?h.restoreSize:h.maximize,icon:q.snap==="max"?"restoreWindow":"maximize",onClick:()=>qa(g)},q&&{label:h.leftHalf,icon:"snapLeft",onClick:()=>Nt(g,"left")},q&&{label:h.rightHalf,icon:"snapRight",onClick:()=>Nt(g,"right")},"separator",A.shortcuts.indexOf(g)===-1?{label:h.addDesktop,icon:"plus",onClick:()=>H(re=>({...re,shortcuts:re.shortcuts.concat(g),hideIcons:!1}))}:{label:h.removeDesktop,icon:"trash",onClick:()=>R(g)},{label:A.pinned.indexOf(g)===-1?h.pin:h.unpin,icon:"pin",onClick:()=>Y(g)},M==="desktop"&&{label:h.rename,icon:"edit",onClick:()=>L(g)},M==="desktop"&&A.names[g]&&{label:h.ownName,icon:"refresh",onClick:()=>se(g,"")},u&&{label:`${h.help}: ${C.label}`,icon:"help",onClick:()=>u(g)},q&&{label:h.reload,icon:"refresh",onClick:()=>K(re=>({...re,[g]:(re[g]||0)+1}))},M==="taskbar"&&"separator",M==="taskbar"&&$e(),q&&"separator",q&&{label:h.close,icon:"close",danger:!0,onClick:()=>Yt(g)}]},st=()=>[$e(),"separator",{label:h.showDesktop,icon:"showDesktop",onClick:mt},{label:h.cascade,icon:"layers",onClick:ba,disabled:!je.length},{label:h.tile,icon:"apps",onClick:y,disabled:!je.length}],Va=A.shortcuts.map(ce).filter(Boolean),Ga=$c(),Ka=qs[A.iconSize].w*Ga,Ya=qs[A.iconSize].h*Ga,Jt=Cc*Ga,gt=Mc*Ga,Yr=Math.max(1,Math.floor((T.w-2*Jt+gt)/(Ka+gt))),Qo=Math.max(1,Math.floor((T.h-2*Jt+gt)/(Ya+gt))),Ct=Ac(Va.map(g=>g.id),A.autoArrange,A.iconPos,Yr,Qo),Jr=g=>({left:`${Jt+g.c*(Ka+gt)}px`,top:`${Jt+g.r*(Ya+gt)}px`,width:`${Ka}px`,height:`${Ya}px`}),Xr=g=>{let M=B.current.getBoundingClientRect(),C=Math.max(0,Math.floor((g.clientX-M.left-Jt)/(Ka+gt))),q=Math.max(0,Math.min(Qo-1,Math.floor((g.clientY-M.top-Jt)/(Ya+gt))));return{c:A.autoArrange?C:Math.min(Yr-1,C),r:q}},Cl=(g,M)=>H(C=>{let q=C.shortcuts.indexOf(g)===-1?C.shortcuts.concat(g):C.shortcuts.slice();if(C.autoArrange){let ke=q.filter(Te=>Te!==g);return ke.splice(Math.min(M.c*Qo+M.r,ke.length),0,g),{...C,shortcuts:ke,hideIcons:!1}}let J={};Object.keys(Ct).forEach(ke=>{J[ke]={...Ct[ke]}});let re=J[g],it=Object.keys(J).find(ke=>ke!==g&&J[ke].c===M.c&&J[ke].r===M.r);return it&&(re?J[it]=re:delete J[it]),J[g]={c:M.c,r:M.r},{...C,shortcuts:q,iconPos:J,hideIcons:!1}}),Ml=()=>H(g=>{if(g.autoArrange){let C={};return Object.keys(Ct).forEach(q=>{C[q]={...Ct[q]}}),{...g,autoArrange:!1,iconPos:C}}let M=g.shortcuts.slice().sort((C,q)=>{let J=Ct[C],re=Ct[q];return!J||!re?(J?-1:0)+(re?1:0):J.c-re.c||J.r-re.r});return{...g,autoArrange:!0,shortcuts:M}}),Ze=s&&s.set?s:null,en=Ze?Ze.current:s&&(s.style||s.className)?s:$a("wash"),$l=()=>[{label:h.view,icon:"apps",items:[{label:h.large,checked:A.iconSize==="lg",onClick:()=>H(g=>({...g,iconSize:"lg"}))},{label:h.medium,checked:A.iconSize==="md",onClick:()=>H(g=>({...g,iconSize:"md"}))},{label:h.small,checked:A.iconSize==="sm",onClick:()=>H(g=>({...g,iconSize:"sm"}))},"separator",{label:A.hideIcons?h.showIcons:h.hideIcons,icon:A.hideIcons?"expand":"ban",onClick:()=>H(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:h.arrange,icon:"list",items:[{label:h.autoArrange,checked:A.autoArrange,onClick:Ml},{label:h.sortName,icon:"list",onClick:we,disabled:A.shortcuts.length<2},"separator",{label:h.cascade,icon:"layers",onClick:ba,disabled:!je.length},{label:h.tile,icon:"apps",onClick:y,disabled:!je.length}]},Ze&&{label:h.wallpaper,icon:"image",items:[...Ma().map(g=>({label:g.label,checked:Ze.id===g.id,onClick:()=>Ze.set(g.id)})),Ze.custom&&{label:Ze.customLabel||"Your picture",checked:Ze.id==="custom",onClick:()=>Ze.set("custom")},"separator",{label:h.ownPicture,icon:"upload",onClick:Ze.choose}]},"separator",{label:h.showDesktop,icon:"showDesktop",onClick:mt},{label:h.closeAll,icon:"close",onClick:I,disabled:!he.length}];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${en.className||""} ${$?"oui-busy":""}`,style:en.style},t(Fs,{apps:S,wins:he,focusedId:Pe,title:o,logo:n,text:h,clock:m,onClockSettings:p,onOpen:Ge,onPill:Zo,onPillMenu:g=>pt(St(g,"taskbar")),appMenu:St,onContextMenu:pt,pinned:A.pinned,pinnedNames:A.pinnedNames,onBarMenu:pt(st),onClosePill:Yt,onShowDesktop:mt,tray:r,footer:v}),t("div",{ref:B,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:pt($l),onDragOver:g=>{if(!Ws(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let M=Xr(g);P(C=>C&&C.c===M.c&&C.r===M.r?C:M)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||P(null)},onDrop:g=>{let M=Ws(g);P(null),M&&(g.preventDefault(),Cl(M,Xr(g)))}},v&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},v),G&&!A.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:Jr(G)}),!A.hideIcons&&Va.map(g=>{let M=Sc[A.iconSize];return t("div",{key:g.id,className:"absolute",style:Jr(Ct[g.id])},t("button",{type:"button",draggable:W!==g.id,onDragStart:C=>{C.dataTransfer.effectAllowed="move",C.dataTransfer.setData(ra,g.id),C.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>P(null),onClick:()=>{W!==g.id&&Ge(g.id)},onKeyDown:C=>{W!==g.id&&(C.key==="Delete"&&(C.preventDefault(),R(g.id)),C.key==="F2"&&(C.preventDefault(),L(g.id)))},onContextMenu:pt(St(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${M.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${M.tile} shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`},t(D,{icon:g.icon,size:M.glyph})),W===g.id?t("input",{ref:C=>{C&&document.activeElement!==C&&(C.focus(),C.select())},defaultValue:ie(g),maxLength:40,"aria-label":`${h.newName}: ${g.label}`,onClick:C=>C.stopPropagation(),onKeyDown:C=>{C.stopPropagation(),C.key==="Enter"&&(se(g.id,C.currentTarget.value),L(null)),C.key==="Escape"&&L(null)},onBlur:C=>{se(g.id,C.currentTarget.value),L(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${M.text} font-medium leading-tight line-clamp-2 ${en.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},ie(g))))})),he.map(g=>{let M=ce(g.id);return t(Is,{key:g.id,win:g,app:M,text:h,z:10+2*Ie.indexOf(g.id),focused:g.id===Pe,area:T,areaRef:B,onFocus:()=>Kt(g.id),onChange:C=>ga(g.id,C),onClose:()=>Yt(g.id),onMinimize:()=>_t(g.id),onToggleMax:()=>qa(g.id),onSnapPreview:ae,onBusy:O,onHelp:u?()=>u(g.id):null,onTitleMenu:pt(St(g.id,"title"))},t(w,{key:N[g.id]||0},a(g.id,Ge)))}),Q&&(()=>{let g=Rn({snap:Q},T);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})()),t(Dt,{menu:ee,onClose:()=>pe(null)}))},qn=Ec;var Ys="(min-width: 768px)",Oc=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Ys).matches,Lc=()=>{let[e,a]=k(Oc);return j(()=>{if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia(Ys),n=()=>a(o.matches);return n(),o.addEventListener?o.addEventListener("change",n):o.addListener(n),()=>o.removeEventListener?o.removeEventListener("change",n):o.removeListener(n)},[]),e},Ks=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},o))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},n,s?t(mo,{account:s,theme:r}):r&&t(ea,{...r})))),Pc=({nav:e,active:a,onSelect:o,onClose:n,panelRef:r})=>{let s=e.filter(c=>!c.section),i=[...new Set(e.filter(c=>c.section).map(c=>c.section))],l=c=>{let d=!c.href&&c.id===a,u=`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${d?"bg-blue-100 dark:bg-blue-900/50 font-semibold":"hover:bg-black/5 dark:hover:bg-white/10"} text-gray-700 dark:text-gray-200`,m=t(w,null,t(D,{icon:c.icon,size:20,className:d?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400"}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},c.label),t(ro,{item:c}),c.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return c.href?t("a",{key:c.id,href:c.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:n,className:u},m):t("button",{key:c.id,type:"button",role:"menuitem",onClick:()=>{n(),o(c.id)},"aria-current":d?"page":void 0,className:u},m)};return t("div",{ref:r,role:"menu","aria-label":"Pages",className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},s.map(l),i.map(c=>t("div",{key:c,className:"pt-1.5"},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},c),e.filter(d=>d.section===c).map(l))))},Dc=({nav:e,open:a,onClick:o,buttonRef:n})=>{let r=e.flatMap(Tt).filter(c=>c.tone!=="quiet"),s=r.filter(c=>c.tone==="danger"),i=(s.length?s:r).reduce((c,d)=>c+(Number(d.n)||0),0),l=r.map(c=>c.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:n,type:"button",onClick:o,"aria-label":a?"Close the menu":"Open the menu","aria-expanded":a,title:l||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(D,{icon:a?"close":"menu",size:24}),!a&&i>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${s.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},i>99?"99+":i))},Ic=({logo:e,title:a,subtitle:o,actions:n,theme:r,account:s,nav:i=[],active:l,onSelect:c,navMark:d="bar",credits:u=!0,overlays:m=!0,mediaText:p,wallpaper:x,layout:v,renderPage:b,desktop:h,children:S})=>{let _=Lc(),[B,T]=k(!0),[A,H]=k(!1),Q=V(null),ae=V(null);ta(A,H,[Q,ae]),j(()=>{_&&H(!1)},[_]);let $=r&&{...r,wallpaper:x,layout:v&&b?v:void 0},O={logo:e,title:a,subtitle:o,actions:n,theme:$,account:s},W=!!(v&&b&&v.current==="desktop"&&v.available),L=t(w,null,m&&t(w,null,t(Aa,null),t(Ln,{text:p}),t(Dn,{text:p,className:!W&&i.length>0?B?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),x&&x.input);if(W)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(qn,{apps:i,renderApp:b,title:a,logo:e,wallpaper:x,initialApp:l,onFocusChange:c,footer:u?t(Pt,{compact:!0}):null,tray:t(w,null,n,s?t(mo,{account:s,theme:$}):$&&t(ea,{...$})),...h}),L);let G=x?x.current:null,P=G?`${G.className||""} ${G.id!=="wash"?"has-wallpaper":""}`:"app-wash",N=G&&G.style;return _?t("div",{className:`flex h-dvh flex-col ${P} text-gray-900 dark:text-gray-100`,style:N},t(Ks,{...O,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>T(!B),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":B?"Sidebar with icons only":"Sidebar with names",title:B?"Sidebar with icons only":"Sidebar with names","aria-expanded":B},t(D,{icon:B?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(fn,{items:i,active:l,onSelect:c,mark:d,open:B,footer:u?t(Pt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},S)),L):t("div",{className:`min-h-dvh ${P} text-gray-900 dark:text-gray-100`,style:N&&{...N,backgroundAttachment:"fixed"}},t(Ks,{...O}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},S,u&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(Pt,{compact:!0}))),i.length>0&&t(w,null,A&&t(Pc,{nav:i,active:l,onSelect:c,onClose:()=>H(!1),panelRef:Q}),t(Dc,{nav:i,open:A,onClick:()=>H(!A),buttonRef:ae})),L)},Vn=Ic;var Rc="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",Js={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},Xs={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},zc=({children:e,variant:a="primary",size:o="sm",icon:n,iconOnly:r=!1,spin:s=!1,className:i="",...l})=>{let c=r&&typeof e=="string"?e:void 0,d=r?o==="xs"?14:16:o==="xs"?12:14;return t("button",{type:"button",title:c,"aria-label":c,className:`${Rc} ${Js[a]||Js.primary} ${Xs[o]||Xs.sm} ${r?o==="xs"?"px-1.5!":"px-2!":""} ${i}`,...l},n&&t(D,{icon:n,size:d,className:s?"shrink-0 animate-spin":"shrink-0"}),!r&&e)},F=zc;var Bc={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Fc=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},jc=({kind:e="restart",name:a="The server",check:o=Fc,onBack:n=()=>window.location.reload(),text:r})=>{let s={...Bc,...r},i=_=>typeof s[_]=="function"?s[_](a):s[_],[l,c]=k(!1),[d,u]=k(!1),[m,p]=k(!1);j(()=>{let _=Date.now(),B=!1,T=!1,A=null,H=async()=>{if(B)return;let Q=await o();if(B)return;if(!Q&&!T&&(T=!0,c(!0)),Q&&T&&e!=="shutdown"){u(!0),A=setTimeout(n,2500);return}if(!Q&&e==="shutdown")return;let ae=Date.now()-_;(!T&&ae>2*60*1e3||ae>10*60*1e3)&&p(!0),A=setTimeout(H,3e3)};return A=setTimeout(H,2e3),()=>{B=!0,clearTimeout(A)}},[e]);let x=e==="shutdown",v=x&&l,b=d||v?"done":m?"late":"waiting",h=i(x?v?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),S=i(x?v?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":h},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${b==="done"?x?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":b==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},b==="done"?t(D,{icon:x?"power":"check",size:30}):b==="late"?t(D,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},h),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},S),(b==="late"||b==="done"&&!x)&&t("div",{className:"mt-6 flex justify-center"},t(F,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},Gn=jc;var Uc=({tab:e,icon:a=e?.icon,title:o=e?.label,subtitle:n=e?.subtitle,warning:r=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=mn(La),u=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(D,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},o),n&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},n),r&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(D,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,r)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,u,t("div",{className:"mt-4"},l)):u},et=Uc;var Hc=({items:e,value:a,onChange:o})=>t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},e.map(n=>{let r=n.id===a;return t("button",{key:n.id,type:"button",role:"tab","aria-selected":r,onClick:()=>o(n.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${r?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},n.icon&&t(D,{icon:n.icon,size:16,className:"shrink-0"}),t("span",null,n.label),n.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},n.count),r&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),So=Hc;var Wc=({title:e,subtitle:a,children:o,className:n="",bodyClass:r="p-4",actions:s,icon:i,iconTone:l,iconSpin:c=!1,overflow:d="hidden",glass:u=!1,state:m,...p})=>t("div",{...p,"data-oui-state":m||void 0,className:`panel ${u?"panel-glass":""} rounded-2xl ${d==="visible"?"overflow-visible":"overflow-hidden"} ${n}`},(e||s)&&t("div",{className:"px-4 py-3 rounded-t-2xl bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0"},i&&t(Re,{icon:i,tone:l,spin:c}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),s&&t("div",{className:"flex items-center gap-2 shrink-0"},s)),t("div",{className:r},o)),ze="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",be=({label:e,value:a,mono:o=!0,className:n="",state:r})=>t("div",{className:`${ze} px-3 py-2 ${n}`,"data-oui-state":r||void 0},t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("div",{className:`text-sm text-gray-900 dark:text-white ${o?"font-mono":"font-medium"} wrap-break-word`},a)),de=Wc;var qc=({items:e,value:a,onChange:o,className:n="",size:r="sm"})=>t("div",{role:"tablist",className:`flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl bg-gray-200/60 dark:bg-gray-800/80 ${n}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>o(s.id),className:`whitespace-nowrap ${r==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),tt=qc;var Ne=16,vt=12,xt=8,Vc=({W:e,H:a,t:o,h:n,x:r,flat:s})=>{let i=e+r;return[`M${Ne} 0H${e-Ne}A${Ne} ${Ne} 0 0 1 ${e} ${Ne}`,s?`V${o}`:`V${o-xt}A${xt} ${xt} 0 0 0 ${e+xt} ${o}`,`H${i-vt}A${vt} ${vt} 0 0 1 ${i} ${o+vt}V${o+n-vt}A${vt} ${vt} 0 0 1 ${i-vt} ${o+n}`,`H${e+xt}A${xt} ${xt} 0 0 0 ${e} ${o+n+xt}`,`V${a-Ne}A${Ne} ${Ne} 0 0 1 ${e-Ne} ${a}H${Ne}A${Ne} ${Ne} 0 0 1 0 ${a-Ne}V${Ne}A${Ne} ${Ne} 0 0 1 ${Ne} 0Z`].join("")},Gc=(e,a,o)=>{let n=e.W+e.x,r=a?"":` transform="translate(${n} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${e.H}" viewBox="0 0 ${n} ${e.H}"><path${r} d="${Vc(e)}" ${o}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},Kc=({tabs:e=[],value:a,onChange:o,side:n="right",size:r="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:x="Views",children:v})=>{let b=V(null),h=V(null),S=n!=="left",_=r==="lg",B=e.find(L=>L.id===a)||e[0],T=d&&(s!==void 0?!!(s||c):!!(B&&B.label)),[A,H]=k(null);Ue(()=>{let L=h.current&&h.current.querySelector('[role="tabpanel"]'),G=T&&L?L.firstElementChild:null;if(!G){H(null);return}let P=()=>H(G.offsetHeight);if(P(),typeof ResizeObserver>"u")return;let N=new ResizeObserver(P);return N.observe(G),()=>N.disconnect()},[T,a]);let[Q,ae]=k(null),$=B&&e[0]&&B.id===e[0].id;Ue(()=>{let L=h.current&&h.current.querySelector('[role="tabpanel"]');if(!L||!b.current)return;let G=()=>{let N=b.current.querySelector('[aria-selected="true"]');if(!N||!b.current.offsetParent){ae(null);return}let K=L.getBoundingClientRect(),ee=N.getBoundingClientRect();ae({W:Math.round(K.width),H:Math.round(K.height),t:Math.round(ee.top-K.top),h:Math.round(ee.height),x:(_?44:36)-2,flat:T&&$})};if(G(),typeof ResizeObserver>"u")return;let P=new ResizeObserver(G);return P.observe(L),P.observe(b.current),()=>P.disconnect()},[a,_,T,e.length]);let W=t("div",{ref:b,role:"tablist","aria-label":x,"aria-orientation":"vertical",onKeyDown:L=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(L.key)===-1)return;L.preventDefault();let G=e.filter(ee=>!ee.disabled),P=G.findIndex(ee=>ee.id===a),N=P;L.key==="ArrowDown"&&(N=(P+1)%G.length),L.key==="ArrowUp"&&(N=(P-1+G.length)%G.length),L.key==="Home"&&(N=0),L.key==="End"&&(N=G.length-1),o(G[N].id);let K=b.current&&b.current.querySelector(`[data-tab="${G[N].id}"]`);K&&K.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${_?"w-11":"w-9"} pb-6 ${T?"":"pt-6"} ${S?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:T?{paddingTop:`${A??60}px`}:void 0},e.map(L=>{let G=L.id===B?.id,P=L.count!=null&&L.count!==0;return t("button",{key:L.id,type:"button",role:"tab","data-tab":L.id,"aria-selected":G,"aria-label":L.label,tabIndex:G?0:-1,disabled:L.disabled,onClick:()=>o(L.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${S?"rounded-r-xl":"rounded-l-xl"} ${_?`${S?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${G?`panel oui-sidetab-on ${_?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${_?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},G&&!(T&&L.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-tl":"oui-curve-tr"}`}),G&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-bl":"oui-curve-br"}`}),t(D,{icon:L.icon||"layers",size:16,className:`shrink-0 ${_?S?"rotate-90":"-rotate-90":""}`}),_&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${S?"":"rotate-180"}`},L.label),P&&t("span",{className:`absolute -top-1 ${S?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${L.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},L.count>99?"99+":L.count),!G&&!_&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${S?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},L.label,P?` \xB7 ${L.count}`:""))}));return t("div",{className:p},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(tt,{size:"xs",value:a,onChange:o,items:e.map(L=>({id:L.id,label:L.label,count:L.count,disabled:L.disabled}))})),t("div",{ref:h,className:`relative isolate flex items-stretch ${Q?"oui-has-shape":""}`},W,t(de,{role:"tabpanel","aria-label":B?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${S?"order-1":"order-2"} ${Q?`oui-tabbed ${S?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:Q?{"--oui-x":`${Q.x}px`,"--oui-shape":Gc(Q,S,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?s!==void 0?s:B?.label:void 0,subtitle:d?s!==void 0?i:B?.subtitle:void 0,icon:d?s!==void 0?l:B?.icon:void 0,actions:d?c:void 0},v)))},Ra=Kc;var Yc=({tabs:e,value:a,onChange:o,children:n,className:r="",glass:s=!1})=>e.length===1?t(de,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:r,glass:s},n):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${r}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>o(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(Re,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},n)),Kn=Yc;var Zs={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Jc=({status:e="default",label:a,title:o,children:n,className:r=""})=>t("span",{title:o,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${Zs[e]||Zs.default} ${r}`},a??n);var Se=Jc;var Qs={md:{track:"h-6 w-11",knob:"h-5 w-5",on:"translate-x-5"},sm:{track:"h-5 w-9",knob:"h-4 w-4",on:"translate-x-4"}},Xc=({checked:e,onChange:a,disabled:o,label:n,size:r="md",className:s="",children:i})=>{let l=Qs[r]||Qs.md,c=t("button",{type:"button",role:"switch","aria-checked":e,"aria-label":i?void 0:n,disabled:o,onClick:()=>!o&&a(!e),className:`relative inline-flex ${l.track} shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${o?"opacity-50 cursor-not-allowed":""} ${i?"":s}`},t("span",{className:`pointer-events-none inline-block ${l.knob} rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${e?l.on:"translate-x-0"}`}));return i?t("label",{className:`inline-flex items-start gap-3 ${r==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${o?"cursor-default":"cursor-pointer"} ${s}`},c,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):c},Ye=Xc;var Zc=(e,a,o)=>o>a?Math.min(1,Math.max(0,(Number(e)-a)/(o-a))):0;function za({value:e,min:a=0,max:o=100,step:n=1,onInput:r,onChange:s,format:i=String,showValue:l=!0,ends:c=!1,disabled:d,className:u="",...m}){let p=Zc(e,a,o),x=i(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":p}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:o,step:n,value:e,disabled:d,"aria-valuetext":x,onInput:v=>r&&r(Number(v.currentTarget.value)),onChange:v=>s&&s(Number(v.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},x)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,i(a)),t("span",null,i(o)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},x))}function Co({items:e,value:a,onChange:o,names:n,disabled:r,className:s="",...i}){let l=e.length,c=Math.max(0,e.findIndex(S=>S.id===a)),d=l>1?c/(l-1):0,u=(n||(l<=5?"all":"value"))==="all",[m,p]=k(!1),x=V(null);Ue(()=>{let S=x.current;if(!S)return;let _=()=>{let T=[...S.children].map(H=>H.getBoundingClientRect()),A=!1;if(T.some(H=>H.width>0))for(let H=0;H+1<T.length;H++)T[H].right+8>T[H+1].left&&(A=!0);p(A)};_();let B=typeof ResizeObserver<"u"?new ResizeObserver(_):null;return B&&B.observe(S),()=>B&&B.disconnect()},[u,l,e.map(S=>S.label).join(`
`)]);let v=u&&!m,b=S=>l>1?`calc(12px + (100% - 24px) * ${S/(l-1)})`:"12px",h=e[c]?e[c].label:"";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${r?"opacity-50":""} ${s}`},t("div",{className:"relative flex-1 min-w-0 py-0.5",style:{"--p":d}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((S,_)=>t("span",{key:S.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${_<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:b(_)}}))),u&&t("div",{"aria-hidden":"true",ref:x,className:`relative ${v?"h-5 mt-1":"h-0 invisible"}`},e.map((S,_)=>t("span",{key:S.id,className:`absolute top-0 whitespace-nowrap text-xs ${_===0?"":_===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${_===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:_===0?"0":_===l-1?"100%":b(_)}},S.label))),t("input",{...i,type:"range",className:`oui-slider-input peer absolute top-0 left-0.5 ${v?"h-[52px]":"h-7"}`,style:{width:"calc(100% - 4px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:r,"aria-valuetext":h,onInput:S=>{let _=e[Number(S.currentTarget.value)];_&&_.id!==a&&o&&o(_.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))"}})),!v&&t("span",{className:"shrink-0 min-w-[3.5rem] leading-7 text-sm font-medium text-gray-900 dark:text-white"},h))}var ei=e=>`oneui_autorefresh:${e}`,Yn=(e,a=!0)=>{let[o,n]=k(()=>{try{let s=localStorage.getItem(ei(e));return s?s==="on":a}catch{return a}});return[o,s=>{n(s);try{localStorage.setItem(ei(e),s?"on":"off")}catch{}}]},Qc=({on:e,onChange:a,onRefresh:o,busy:n=!1,every:r,label:s="Auto-refresh",refreshLabel:i="Refresh"})=>t("div",{className:"flex items-center gap-3"},t("span",{title:r?`Updating every ${r}s`:void 0},t(Ye,{checked:e,onChange:a},s)),o&&t(F,{variant:"secondary",icon:"refresh",spin:n,onClick:o,disabled:n},i)),Jn=Qc;var ed="dark:bg-blue-500/20! dark:text-blue-300!",td="py-0! text-[10px]!",ti={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},ad=({items:e,className:a="",joined:o=!1,small:n=!1})=>{let r=(e||[]).filter(Boolean);if(!r.length)return null;let s=i=>t(w,null,i.icon&&t(D,{icon:i.icon,size:n?10:11,className:i.flip?"rotate-180":""}),i.label);return o&&r.length>1?t("span",{className:`inline-flex items-stretch rounded-full overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${n?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},r.map((i,l)=>t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 ${n?"":"py-0.5"} ${i.mono?"font-mono":""} ${i.tone||ti[i.status]||ti.default}`},s(i)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${n?"shrink-0":""} ${a}`},r.map((i,l)=>i.tone?t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${n?"text-[10px]":"py-0.5 text-xs"} ${i.mono?"font-mono":""} ${i.tone}`},s(i)):t(Se,{key:`${l}-${i.label}`,status:i.status,title:i.title,className:`px-2! font-medium! tabular-nums ${i.status==="info"?ed:""} ${n?td:""} ${i.mono?"font-mono!":""}`},s(i))))},yt=ad;var oi=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",Xn=22,ai=2*Math.PI*Xn,od=({pct:e,label:a,value:o,sub:n,title:r,tone:s,size:i=56})=>{let l=e!=null&&!Number.isNaN(Number(e)),c=l?Math.max(0,Math.min(100,Number(e))):0,d=o!==void 0?o:l?`${Math.round(Number(e))}%`:"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:r},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:Xn,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),l&&t("circle",{cx:"28",cy:"28",r:Xn,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":ai,"stroke-dashoffset":ai*(1-c/100),className:`${s||oi(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=64?"text-xs":"text-[11px]"}`},d)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),n&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},n))},He=od;var nd=2e3,ni={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl"},ri=({onClose:e,children:a})=>t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin"},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:e}),t("div",{className:"flex min-h-full items-center justify-center p-2 sm:p-4 box-border"},a)),rd=({isOpen:e,onClose:a,title:o,children:n,message:r,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:u="primary",confirmIcon:m="check",type:p})=>{let x=p==="success";if(j(()=>{if(!e)return;let h=document.body.style.overflow;document.body.style.overflow="hidden";let S=_=>{_.key==="Escape"&&a&&a()};return document.addEventListener("keydown",S),()=>{document.body.style.overflow=h,document.removeEventListener("keydown",S)}},[e,a]),j(()=>{if(!e||!x||!a)return;let h=setTimeout(a,nd);return()=>clearTimeout(h)},[e,x,a]),!e)return null;if(x)return t(ri,{onClose:a},t("div",{role:"dialog","aria-modal":"true",className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 text-center",onClick:h=>h.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(D,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},o||"Success"),(r||n)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},r||n)));let b=i===!1||!l?null:i||(c?t(w,null,t(F,{onClick:a,variant:"secondary",icon:"close"},"Cancel"),t(F,{onClick:c,variant:u,icon:m},d)):t(F,{onClick:a,variant:"secondary",icon:"close"},"Close"));return t(ri,{onClose:a},t("div",{role:"dialog","aria-modal":"true","aria-label":typeof o=="string"?o:void 0,className:`relative panel panel-dialog rounded-2xl shadow-2xl ${ni[s]||ni.md} w-full`,onClick:h=>h.stopPropagation()},t("div",{className:"flex items-center justify-between gap-4 px-5 py-3"},t("h2",{className:"text-base font-semibold text-gray-900 dark:text-white"},o),t("button",{type:"button",onClick:a,className:"p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":"Close"},t(D,{icon:"close",size:20}))),t("div",{className:"px-5 py-4 max-h-[75vh] overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible"},n||r&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},r)),b&&t("div",{className:"flex justify-end gap-2 px-5 py-3 rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},b)))},Oe=rd;var Mo=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let o=document.execCommand("copy");return document.body.removeChild(a),o}catch{return!1}},sd=({label:e,value:a,className:o=""})=>{let[n,r]=k(""),s=V(null);j(()=>()=>clearTimeout(s.current),[]);let i=bt(async l=>{l.preventDefault(),l.stopPropagation();let c=await Mo(a);r(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>r(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${o}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${n?"opacity-100":"opacity-0"} ${n==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},n==="failed"?"Press Ctrl+C":n==="copied"?"Copied":"")):null},$o=sd;function ld(e,a){for(var o in a)e[o]=a[o];return e}function si(e,a){for(var o in e)if(o!=="__source"&&!(o in a))return!0;for(var n in a)if(n!=="__source"&&e[n]!==a[n])return!0;return!1}function ii(e,a){this.props=e,this.context=a}(ii.prototype=new Ke).isPureReactComponent=!0,ii.prototype.shouldComponentUpdate=function(e,a){return si(this.props,e)||si(this.state,a)};var li=te.__b;te.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),li&&li(e)};var i0=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var cd=te.__e;te.__e=function(e,a,o,n){if(e.then){for(var r,s=a;s=s.__;)if((r=s.__c)&&r.__c)return a.__e==null&&(a.__e=o.__e,a.__k=o.__k||[]),r.__c(e,a)}cd(e,a,o,n)};var ci=te.unmount;function fi(e,a,o){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(n){typeof n.__c=="function"&&n.__c()}),e.__c.__H=null),(e=ld({},e)).__c!=null&&(e.__c.__P===o&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(n){return fi(n,a,o)})),e}function bi(e,a,o){return e&&o&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return bi(n,a,o)}),e.__c&&e.__c.__P===a&&(e.__e&&o.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=o)),e}function Zn(){this.__u=0,this.o=null,this.__b=null}function hi(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function Ao(){this.i=null,this.l=null}te.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),ci&&ci(e)},(Zn.prototype=new Ke).__c=function(e,a){var o=a.__c,n=this;n.o==null&&(n.o=[]),n.o.push(o);var r=hi(n.__v),s=!1,i=function(){s||n.__z||(s=!0,o.__R=null,r?r(c):c())};o.__R=i;var l=o.__P;o.__P=null;var c=function(){if(!--n.__u){if(n.state.__a){var d=n.state.__a;n.__v.__k[0]=bi(d,d.__c.__P,d.__c.__O)}var u;for(n.setState({__a:n.__b=null});u=n.o.pop();)u.__P=l,u.forceUpdate()}};n.__u++||32&a.__u||n.setState({__a:n.__b=n.__v.__k[0]}),e.then(i,i)},Zn.prototype.componentWillUnmount=function(){this.o=[]},Zn.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var o=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=fi(this.__b,o,n.__O=n.__P)}this.__b=null}var r=a.__a&&t(w,null,e.fallback);return r&&(r.__u&=-33),[t(w,null,a.__a?null:e.children),r]};var di=function(e,a,o){if(++o[1]===o[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(o=e.i;o;){for(;o.length>3;)o.pop()();if(o[1]<o[0])break;e.i=o=o[2]}};function dd(e){return this.getChildContext=function(){return e.context},e.children}function ud(e){var a=this,o=e.h;if(a.componentWillUnmount=function(){$t(null,a.v),a.v=null,a.h=null},a.h&&a.h!==o&&a.componentWillUnmount(),!a.v){for(var n=a.__v;n!==null&&!n.__m&&n.__!==null;)n=n.__;a.h=o,a.v={nodeType:1,parentNode:o,childNodes:[],__k:{__m:n.__m},contains:function(){return!0},namespaceURI:o.namespaceURI,insertBefore:function(r,s){this.childNodes.push(r),a.h.insertBefore(r,s)},removeChild:function(r){this.childNodes.splice(this.childNodes.indexOf(r)>>>1,1),a.h.removeChild(r)}}}$t(t(dd,{context:a.context},e.__v),a.v)}function vi(e,a){var o=t(ud,{__v:e,h:a});return o.containerInfo=a,o}(Ao.prototype=new Ke).__a=function(e){var a=this,o=hi(a.__v),n=a.l.get(e);return n[0]++,function(r){var s=function(){a.props.revealOrder?(n.push(r),di(a,e,n)):r()};o?o(s):s()}},Ao.prototype.render=function(e){this.i=null,this.l=new Map;var a=xa(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var o=a.length;o--;)this.l.set(a[o],this.i=[1,0,this.i]);return e.children},Ao.prototype.componentDidUpdate=Ao.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,o){di(e,o,a)})};var pd=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,md=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,gd=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,fd=/[A-Z0-9]/g,bd=typeof document<"u",hd=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ke.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ke.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var ui=te.event;te.event=function(e){return ui&&(e=ui(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var xi,vd={configurable:!0,get:function(){return this.class}},pi=te.vnode;te.vnode=function(e){typeof e.type=="string"&&function(a){var o=a.props,n=a.type,r={},s=n.indexOf("-")==-1;for(var i in o){var l=o[i];if(!(i==="value"&&"defaultValue"in o&&l==null||bd&&i==="children"&&n==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in o&&o.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||n!=="input"&&n!=="textarea"||hd(o.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":gd.test(i)&&(i=c):c=i="oninput":s&&md.test(i)?i=i.replace(fd,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&r[i=c]&&(i="oninputCapture"),r[i]=l}}n=="select"&&(r.multiple&&Array.isArray(r.value)&&(r.value=xa(o.children).forEach(function(d){d.props.selected=r.value.indexOf(d.props.value)!=-1})),r.defaultValue!=null&&(r.value=xa(o.children).forEach(function(d){d.props.selected=r.multiple?r.defaultValue.indexOf(d.props.value)!=-1:r.defaultValue==d.props.value}))),o.class&&!o.className?(r.class=o.class,Object.defineProperty(r,"className",vd)):o.className&&(r.class=r.className=o.className),a.props=r}(e),e.$$typeof=pd,pi&&pi(e)};var mi=te.__r;te.__r=function(e){mi&&mi(e),xi=e.__c};var gi=te.diffed;te.diffed=function(e){gi&&gi(e);var a=e.props,o=e.__e;o!=null&&e.type==="textarea"&&"value"in a&&a.value!==o.value&&(o.value=a.value==null?"":a.value),xi=null};var Ce="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",xe="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",dt="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var xd=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Ba=e=>String(e).padStart(2,"0"),yd=()=>{let e=new Date;return`${Ba(e.getHours())}:${Ba(e.getMinutes())}`},wd=({anchor:e,open:a,onClose:o,children:n,width:r=288})=>{let s=V(null),[i,l]=k(null);if(Ue(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(xd()){l({sheet:!0});return}let p=e.current.getBoundingClientRect(),x=s.current?s.current.offsetHeight:320,v=Math.min(Math.max(8,p.left),window.innerWidth-r-8),b=p.bottom+6,h=b+x>window.innerHeight-8&&p.top-x-6>8?p.top-x-6:b;l({top:h,left:v})};d();let u=requestAnimationFrame(d),m=p=>{s.current&&p.target instanceof Node&&s.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,r]),j(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||o()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,o,e]),!a)return null;let c=i&&i.sheet;return vi(t(w,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:r}},n)),document.body)},Me=40,kd=5,yi=5,wi=({count:e,step:a=1,value:o,fallback:n,onPick:r,label:s})=>{let i=V(null),[l,c]=k(0),d=V(null),u=V(null),m=Math.floor(yi/2)*e,p=b=>(b%e+e)%e;Ue(()=>{let b=(m+(o??n))*Me;i.current.scrollTop=b,c(b),u.current=o??n},[]),j(()=>{let b=i.current;o==null||p(Math.round(b.scrollTop/Me))===o||b.scrollTo({top:(m+o)*Me,behavior:"smooth"})},[o]),j(()=>()=>clearTimeout(d.current),[]);let x=()=>{let b=i.current;c(b.scrollTop);let h=p(Math.round(b.scrollTop/Me));u.current!==h&&(u.current=h,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let S=Math.round(b.scrollTop/Me),_=p(S);S!==m+_&&(b.scrollTop=(m+_)*Me),_!==o&&r(_)},150)},v=[];for(let b=0;b<e*yi;b++){let h=(b*Me-l)/Me,S=Math.min(Math.abs(h),3);v.push(t("div",{key:b,onClick:()=>i.current.scrollTo({top:b*Me,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${S<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Me}px`,fontSize:S<.5?"22px":"19px",opacity:1-S*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-h*20))}deg)`}},Ba(p(b)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Me}px`,height:`${Me}px`}}),t("div",{ref:i,onScroll:x,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:b=>{(b.key==="ArrowDown"||b.key==="ArrowUp")&&(b.preventDefault(),i.current.scrollBy({top:b.key==="ArrowDown"?Me:-Me,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Me*kd}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*Me}px`}}),v,t("div",{style:{height:`${2*Me}px`}}))))},Qn="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",_d={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},Nd=({value:e,onChange:a,step:o=5,start:n="07:00",placeholder:r="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let u={..._d,...d},m=60%o===0&&o>0?o:5,p=V(null),[x,v]=k(!1),[b,h]=k(""),[S,_]=e?e.split(":").map(Number):[null,null],[B,T]=n.split(":").map(Number);j(()=>{x&&h(e||"")},[x,e]);let A=(Q,ae,$)=>{a(`${Ba(Q)}:${Ba(ae)}`),$&&v(!1)},H=()=>{let Q=b.trim().replace(/[.,]/,":"),ae=/^(\d{1,2})(?::?(\d{2}))?$/.exec(Q);if(!ae)return;let $=Number(ae[1]),O=Number(ae[2]||0);$<24&&O<60&&A($,O,!0)};return t(w,null,t("button",{ref:p,type:"button",onClick:()=>v(!x),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":x,className:`${Ce} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||r),t(D,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(wd,{anchor:p,open:x,onClose:()=>v(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Ce} text-center text-base font-semibold tabular-nums`,value:b,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:Q=>h(Q.currentTarget.value),onKeyDown:Q=>{Q.key==="Enter"&&(Q.preventDefault(),H())},onBlur:H}),t("button",{type:"button",className:`${Qn} whitespace-nowrap`,onClick:()=>{let[Q,ae]=yd().split(":").map(Number);A(Q,ae,!0)}},u.now)),t("div",{className:"flex items-center gap-1 px-2"},t(wi,{count:24,value:S,fallback:B||0,label:u.hour,onPick:Q=>A(Q,_??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(wi,{key:m,count:60/m,step:m,value:_==null?null:Math.round(_/m)%(60/m),fallback:Math.round((T||0)/m)%(60/m),label:u.minute,onPick:Q=>A(S??(B||0),Q*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:Qn,onClick:()=>{a(""),v(!1)}},u.clear):t("span",null),t("button",{type:"button",className:Qn,onClick:()=>v(!1)},u.done))))},To=Nd;var ki={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},er=({message:e,size:a=16,className:o=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${o}`},t("div",{className:`inline-block ${ki[a]||ki[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),Eo=({icon:e="info",children:a,className:o=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${o}`},t(D,{icon:e,size:22,className:"text-gray-400"}),a),_i={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},Sd={info:"info",success:"success",warning:"warning",error:"error"},It=({tone:e="info",icon:a,title:o,children:n,className:r="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${_i[e]||_i.info} ${r}`},t(D,{icon:a||Sd[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},o&&t("div",{className:"font-semibold"},o),n),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(D,{icon:"close",size:16}))),Rt=({value:e,tone:a="bg-blue-500",className:o=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${o}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var Ni=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},tr=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],o=e,n=0;for(;o>=1024&&n<a.length-1;)o/=1024,n+=1;return`${o>=10||n===0?Math.round(o):o.toFixed(1)} ${a[n]}`},Cd=e=>e>=90?"red":e>=70?"amber":"green",Md={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},$d=e=>Math.max(0,Math.min(100,Number(e)||0)),Si=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Ad=({label:e,items:a,peak:o})=>{let n=r=>r>0&&o>0?Math.max(2,Math.min(100,r/o*100)):0;return t("div",{className:`${ze} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(r=>t("div",{key:r.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},r.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},r.text??(r.value==null?"\u2014":Ni(r.value)))),t("div",{className:"mt-0.5"},t(Si,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${r.tone||"bg-blue-500"}`,style:{width:`${n(r.value)}%`}}))))))},Td=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},Ed=({title:e="Host",badge:a,rings:o=[],rates:n=[],bars:r=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[x,v]=k(()=>Td(u)??c),b=l??x,h=T=>{if(v(T),u)try{localStorage.setItem(u,T?"1":"0")}catch{}d&&d(T)},S=V({});j(()=>{b||(S.current={})},[b]);let _=`panel ${m?"panel-glass":""}`;if(!b)return t("button",{type:"button",onClick:()=>h(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${p} h-11 w-11 rounded-2xl shadow-lg ${_} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(D,{icon:"trend",size:18}));n.forEach(T=>{let A=Math.max(0,...T.items.map(H=>Number(H.value)||0));S.current[T.label]=Math.max(S.current[T.label]||0,A)});let B=!s&&!i;return t("div",{className:`${p} w-72 rounded-2xl shadow-xl ${_}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},B&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>h(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(D,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),B&&t(w,null,o.length>0&&t("div",{className:`grid gap-2 py-1 ${o.length>=3?"grid-cols-3":o.length===2?"grid-cols-2":"grid-cols-1"}`},o.slice(0,3).map(T=>t(He,{key:T.label,...T}))),n.length>0&&t("div",{className:`mt-2 grid gap-2 ${n.length>1?"grid-cols-2":"grid-cols-1"}`},n.map(T=>t(Ad,{key:T.label,...T,peak:S.current[T.label]}))),r.length>0&&t("div",{className:"mt-3"},r.map(T=>{let A=$d(T.pct);return t("div",{key:T.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:T.title||T.label},T.label),T.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},T.detail)),t(Si,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${Md[Cd(A)]}`,style:{width:`${A}%`}})))})))))},ar=Ed;function or({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:o="surfaceGlass",defaultAccent:n=Xt,defaultGlass:r=!1}={}){let[s,i]=k(()=>xn(a)),[l,c]=k(()=>vn(e,n)),[d,u]=k(()=>{try{if(localStorage.getItem(o)===null)return r}catch{return r}return yn(o)});return j(()=>{bn(s),Ee(a,s)},[s,a]),j(()=>{_a(l,n),Ee(e,l)},[l,e,n]),j(()=>{hn(d),Ee(o,d)},[d,o]),{dark:s,setDark:i,accent:l,setAccent:c,glass:d,setGlass:u}}function nr({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:o="Your picture"}={}){let[n,r]=k(()=>Nn(e)),[s,i]=k(()=>Sn(a)),l=V(null),c=m=>{r(m),Ee(e,m)},d=async m=>{try{let p=await _n(m);i(p),c("custom"),uo(a,p)||ge("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(p){ge(p&&p.message||"The picture could not be used.","info")}},u=n==="custom"&&!s?Zt:n;return{id:u,current:$a(u,s,o),set:c,custom:s,customLabel:o,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),uo(a,null),n==="custom"&&c(Zt)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var Od=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function rr({key:e="uiLayout",minWidth:a=1024}={}){let o=`(min-width: ${a}px)`,n=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(o).matches,[r,s]=k(()=>Od(e)),[i,l]=k(n);return j(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(o),u=()=>l(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[o]),{current:r,set:d=>{let u=d==="desktop"?"desktop":"classic";s(u),Ee(e,u)},available:i}}function sr(e,a,o=!0,n=void 0){let r=V(e);r.current=e;let s=V(null),i=V(0),l=V(!1),c=V(null),d=V(!1);j(()=>{let u=++i.current,m=()=>i.current===u,p=()=>typeof document>"u"||!document.hidden,x=()=>{s.current&&(clearTimeout(s.current),s.current=null)},v=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await r.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,o&&(x(),p()&&(s.current=setTimeout(v,a)))}};c.current=v,x(),v();let b=()=>{if(m()){if(document.hidden){x();return}o&&!l.current&&(x(),v())}};return typeof document<"u"&&document.addEventListener("visibilitychange",b),()=>{m()&&(i.current+=1),x(),typeof document<"u"&&document.removeEventListener("visibilitychange",b)}},[a,o,n])}var Ld=new URLSearchParams(location.search),lr=Number(Ld.get("seed"))||Math.floor(Math.random()*1e6),ir=lr>>>0,We=()=>{ir=ir+1831565813>>>0;let e=ir;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},X=(e,a)=>Math.floor(We()*(a-e+1))+e,Bt=e=>e[Math.floor(We()*e.length)],Ft=(e,a)=>[...e].sort(()=>We()-.5).slice(0,a),cr=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],Ci=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],Pd=["Designer","Developer","Product lead","Writer","Researcher","Support"],Dd=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],Id=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],Rd=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],zd=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],dr=()=>Bt(cr),at=()=>Bt(Ci),ur=()=>Bt(Dd),pr=()=>`${X(1,9)}.${X(0,20)}.${X(0,99)}`,Oo=(e=3,a=97)=>X(e,a)/100,Lo=(e,a=5)=>`${e}-${String(X(0,10**a-1)).padStart(a,"0")}`,Mi=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,mr=()=>Array.from({length:32},()=>X(0,15).toString(16)).join(""),Po=()=>`${X(1,28)} ${Bt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,gr=()=>({name:`Project ${dr()}`,owner:at(),members:X(4,24),city:ur(),id:Lo("PRJ",4),created:Po(),progress:Oo(20,90),budget:Oo(30,95),storage:Oo(10,80),happiness:Oo(60,98)}),Do=e=>Ft(Ci,e).map(a=>{let o=We(),n=o<.55?"success":o<.8?"warning":"default";return{name:a,role:Bt(Pd),status:n,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[n]}}),fr=e=>Ft(Id,e).map(a=>{let o=We(),n=o<.4?"success":o<.7?"info":o<.88?"warning":"error";return{title:a,owner:at(),due:Po(),status:n,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[n],done:n==="success"}}),Fa=e=>Ft(Rd,e).map(([a,o])=>{let n=We(),r=n<.7?"success":n<.9?"info":"warning";return{name:`${a}.${o}`,type:o.toUpperCase(),size:`${(We()*40+.2).toFixed(1)} MB`,owner:at(),modified:Po(),status:r,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[r]}}),$i=e=>Ft(cr,e).map(a=>{let o=X(8,40),n=X(0,o),r=We(),s=n===o?"success":r<.6?"info":r<.85?"warning":"error";return{name:`Project ${a}`,owner:at(),members:X(3,18),total:o,done:n,due:Po(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),zt=(e,a,o,n)=>Math.max(o,Math.min(n,e+(We()-.5)*2*a)),Bd=1024**3,br=e=>{if(!e){let a=["pool","backup","media"].slice(0,X(1,3)).map(o=>{let n=X(2,16)*512*Bd,r=X(15,92);return{name:o,pct:r,free:n*(1-r/100)}});return{cpu:X(6,45),memory:X(35,78),storage:Math.round(a.reduce((o,n)=>o+n.pct,0)/a.length),temp:X(38,64),rx:X(20,900)*1024,tx:X(5,300)*1024,read:X(0,60)*1024*1024,write:X(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(zt(e.cpu,9,1,100)),memory:Math.round(zt(e.memory,2,5,99)),temp:Math.round(zt(e.temp,2,30,90)),rx:zt(e.rx,e.rx*.6,0,1e9),tx:zt(e.tx,e.tx*.6,0,1e9),read:zt(e.read,e.read*.7+1024,0,1e9),write:zt(e.write,e.write*.7+1024,0,1e9)}},Ai=e=>Ft([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,o])=>({name:a,hint:o,on:We()<.6})),hr=e=>Array.from({length:e},()=>({who:at(),text:`${Bt(zd)} ${Bt(cr)}`,ago:`${X(1,59)} min ago`}));var jd=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],Ud=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Hd=(e,a)=>{let[o,n,r]=e,s=300+a%5*120,i=(c,d,u)=>{let m=`M0 ${c}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${c-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${o}'/><stop offset='0.6' stop-color='${n}'/><stop offset='1' stop-color='${r}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${r}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${r}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},Wd=(e,a)=>{let n=Math.round(22050*a),r=new ArrayBuffer(44+n*2),s=new DataView(r),i=(l,c)=>[...c].forEach((d,u)=>s.setUint8(l+u,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+n*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*2,!0);for(let l=0;l<n;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),u=e.reduce((m,p)=>m+Math.sin(2*Math.PI*p*c),0)/e.length;s.setInt16(44+l*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([r],{type:"audio/wav"}))},qd=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],vr=null,Ti=()=>{let e=Ft(jd.map((a,o)=>[a,o]),5).map(([a,o])=>({name:`${a}.svg`,kind:"image",url:Hd(Ud[o],X(1,40))}));return vr||(vr=qd.map(([a,o])=>({name:a,kind:"audio",url:Wd(o,6)}))),[...e,...vr]};var Ei=new Set(["input","img","hr","br","meta","link"]),Vd=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Gd=new Set(["pre","textarea"]),f=(e,a,...o)=>({tag:e,attrs:a||{},kids:o.flat(1/0).filter(n=>n!=null&&n!==!1&&n!=="")}),Be=e=>({raw:e}),Oi=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),wt=e=>Oi(e).replace(/"/g,"&quot;"),Kd=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,o])=>o===!0?` ${a}`:` ${a}="${wt(o)}"`).join(""),xr=e=>`<${e.tag}${Kd(e.attrs)}>`,Io=e=>typeof e=="string"?Oi(e):e.raw!=null?e.raw:Ei.has(e.tag)?xr(e):`${xr(e)}${e.kids.map(Io).join("")}</${e.tag}>`,Yd=e=>typeof e=="string"||e.raw!=null||Vd.has(e.tag),Ro=(e,a="",o=120)=>{let n=Io(e);return typeof e=="string"||e.raw!=null||Ei.has(e.tag)||!e.kids.length||Gd.has(e.tag)||a.length+n.length<=o&&e.kids.every(Yd)?a+n:[a+xr(e),...e.kids.map(r=>Ro(r,`${a}    `,o)),`${a}</${e.tag}>`].join(`
`)};var z=(e,a,o)=>({key:e,label:a,type:"text",...o}),Ae=(e,a,o)=>({key:e,label:a,type:"textarea",...o}),ue=(e,a,o,n)=>({key:e,label:a,type:"select",options:o,...n}),ot=(e,a,o)=>({key:e,label:a,type:"toggle",...o}),ia=(e="icon",a="Icon",o)=>({key:e,label:a,type:"icon",...o}),kt=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),zo=e=>kt(e).map(a=>{let[o,n]=a.split("|").map(r=>r.trim());return{value:o,label:n||o}}),Jd=["text","bold","mono","number","badge"],Xd=e=>kt(e).map(a=>{let[o,n,r]=a.split("|").map(s=>s.trim());return{header:o,key:n||o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Jd.includes(r)?r:"text"}}),Li={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Zd=e=>{let a=String(e).trim().toLowerCase();return Object.keys(Li).find(o=>Li[o].includes(a))||""},yr=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",jt=(e,a,o="/api/stats")=>[z("source","Read from",{group:"backend",placeholder:o,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),z("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:n=>n.source}),ue("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:n=>n.source})],Ut=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),Qd=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],Fo=(e="/api/status")=>[ue("state","Status corner",Qd,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),z("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),z("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),ue("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],ja=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},kr=["gray","blue","green","red","amber","violet"],eu=[["gray","Grey"],["blue","Blue"],["green","Green"],["red","Red"],["amber","Amber"],["violet","Violet"]],tu=e=>kr.includes(e)?e:"gray",Pi={run:"Running",pause:"Paused",error:"Failed",busy:"Starting",stop:"Stopped"},ji=(e,a,o,n)=>f("span",{class:`oui-glyph-tile oui-glyph-${n?"lg":"md"} oui-hue-${tu(o)}`,"aria-hidden":"true"},e.icon(a)),wr=(e,{label:a,sub:o,status:n,icon:r,hue:s,dot:i,dotTitle:l,end:c,opens:d,selected:u})=>f("button",{type:"button",class:["oui-col-row",u&&"is-selected",s&&kr.includes(s)&&`oui-hue-${s}`].filter(Boolean).join(" "),"data-oui-row":!0,"data-opens":d||null,"aria-current":u?"page":null},i&&f("span",{class:`oui-dot oui-dot-${i}`,title:l||null}),r&&ji(e,r,s),f("span",{class:"oui-col-text"},f("span",{class:"oui-col-label"},a||"Row"),o&&f("span",{class:"oui-col-sub"},o)),n&&f("span",{class:"oui-col-status"},n),c,f("span",{class:"oui-col-chev"},e.icon("chevronRight"))),Di=e=>e&&f("div",{class:"oui-col-head"},f("h2",{class:"oui-col-title"},e)),Ii=e=>f("label",{class:"oui-col-search"},e.icon("search"),f("input",{type:"search",placeholder:"Filter","aria-label":"Filter","data-col-filter":!0})),Ri=(e,a,o)=>{let r=2*Math.PI*11,s=Math.max(0,Math.min(100,Number(e)||0)),i=`${o} ${Math.round(s)}%`;return f("span",{class:"oui-mini-ring",title:i,"aria-label":i,role:"img"},Be(`<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/><circle cx="14" cy="14" r="11" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${(r*(1-s/100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`))},Bo=e=>e!==""&&e!=null&&Number.isFinite(Number(e)),au=(e,a)=>(Bo(e)||Bo(a))&&f("span",{class:"oui-rings"},Bo(e)&&Ri(e,Number(e)>85?"#ef4444":"#3b82f6","CPU"),Bo(a)&&Ri(a,Number(a)>90?"#ef4444":"#a855f7","RAM")),zi=()=>{let[,...e]=Fo();return[ue("state","Status corner",[["","None"],["run","Green: running"],["pause","Amber: paused, needs a look"],["error","Red: failed"],["busy","Blue, breathing: starting, working"],["server","From the server"]],{hint:"Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it."}),...e]},Bi=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],Fi=["button","badge","segmented"],jo=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},ou=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,ye={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Fi,empty:"Buttons"}},fields:[z("title","Title"),z("subtitle","Line under it"),ia()],render:(e,a)=>f("header",a.attrs({class:"oui-header"}),f("div",{class:"oui-header-title"},e.icon&&f("span",{class:"oui-icon-tile"},a.icon(e.icon)),f("div",null,f("h1",null,e.title),e.subtitle&&f("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Fi,empty:"Buttons"}},fields:[z("title","Title"),z("subtitle","Line under it"),ot("glass","Always glass",{hint:"See-through even when the app is solid."}),...Fo()],render:(e,a)=>{let o=a.slot("actions","div",{class:"oui-row"}),n=(e.title||e.subtitle||o)&&f("div",{class:"oui-card-header"},f("div",null,e.title&&f("h3",null,e.title),e.subtitle&&f("p",null,e.subtitle)),o);return f("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...ja(e)}),n,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[ue("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[ue("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>f("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>f("div",a.attrs({class:"oui-tabs-box"}),f("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((o,n)=>f("button",{type:"button",role:"tab","aria-selected":String(n===0),"aria-controls":`tab-${o.id}`,tabindex:n?"-1":null,"data-tab-for":a.edit?o.id:null},o.props.icon&&a.icon(o.props.icon),f("span",null,o.props.label||"Tab"),o.props.count!==""&&o.props.count!=null&&f("span",{class:"oui-tab-count"},o.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[z("label","Name"),ia(),z("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0})},colshell:{label:"Column shell",icon:"layoutSidebar",group:"Columns",hint:"Sections | list | content, like the settings of a phone",pageOnly:!0,props:{side:!0,sideTitle:"Settings",listTitle:"Back",height:"fill",narrowBelow:"768",railBelow:"1100"},slots:{side:{accepts:["colgroup"],empty:"Drop a grouped list: the sections"},list:{empty:"Drop a grouped list, a machine list or column views"},main:{empty:"Drop what a row shows"}},fields:[ot("side","Sections column",{hint:"Off: two columns, the app itself being the section."}),z("sideTitle","Name of the sections",{show:e=>e.side,hint:"On the back button of the list, on a phone."}),z("listTitle","Back from the content says",{hint:"On a phone; the script puts the picked section\u2019s name there once one is picked."}),ue("height","Height",[["fill","The window\u2019s"],["520","Low (520 px)"],["720","Tall (720 px)"]]),ue("narrowBelow","One column at a time below",[["640","640 px"],["768","768 px (phones)"],["1024","1024 px"]]),ue("railBelow","Sections as glyphs alone below",[["0","Never"],["1100","1100 px (tablets)"],["1400","1400 px"]],{show:e=>e.side})],render:(e,a)=>{let o=(n,r)=>f("div",{class:"oui-cols-back"},f("button",{type:"button",class:"oui-back-btn","data-cols-back":r},a.icon("chevronLeft"),f("span",null,n||"Back")));return f("div",a.attrs({class:"oui-cols oui-cols-made","data-cols":!0,"data-narrow":"0","data-view":"all","data-list":"1","data-narrow-below":e.narrowBelow||"768","data-rail-below":e.side?e.railBelow||"0":null,style:e.height==="fill"?"height: calc(100dvh - 7.5rem); min-height: 26rem":`height: ${Number(e.height)||520}px`}),e.side&&a.slot("side","aside",{class:"oui-cols-side","aria-label":e.sideTitle||null}),f("div",{class:"oui-cols-list"},e.side&&o(e.sideTitle,"side"),a.slot("list","div",{class:"oui-cols-list-body oui-col-stack"})),f("div",{class:"oui-cols-main"},o(e.listTitle,"list"),a.slot("main","div",{class:"oui-col-flow"})))}},colpane:{label:"Column view",icon:"layers",group:"Columns",hint:"What a row opens: put it in the list or the content of a column shell",onlyIn:"colshell",props:{name:"general"},slots:{body:{empty:"Drop what this view shows"}},fields:[z("name","Name",{hint:"A row whose \u201Copens\u201D is this name shows it, and hides the other views beside it. The first is shown at first."})],render:(e,a)=>a.container("body","div",{class:"oui-col-pane","data-pane":e.name||null,hidden:a.index>0})},colgroup:{label:"Grouped list",icon:"list",group:"Columns",hint:"Rows on an inset ground, a short status on the right",props:{title:"",caption:"",items:`General | settings | gray | | general
Network | network | blue | 2 adapters | network
Storage | storage | violet | 61% | storage`,selected:"1",filter:!1},fields:[z("title","Title above",{placeholder:"None",hint:"The list\u2019s name; large on a phone."}),z("caption","Caption of the group",{placeholder:"None",hint:"Small capitals above the rows."}),Ae("items","Rows",{rows:6,mono:!0,hint:`One a line: Name | icon | hue | status | opens. The hue is ${kr.join(", ")}; the status a few words on the right; opens the name of a column view.`}),z("selected","Marked row",{placeholder:"None",hint:"Its number, 1 for the first. The script moves the mark to the row picked."}),ot("filter","A filter field above")],render:(e,a)=>{let o=Number(e.selected)||0;return f("div",a.attrs({class:"oui-col-block"}),Di(e.title),e.filter&&Ii(a),e.caption&&f("div",{class:"oui-col-caption"},e.caption),f("div",{class:"oui-col-group",role:"navigation","aria-label":e.title||e.caption||null},kt(e.items).map((n,r)=>{let[s,i,l,c,d]=n.split("|").map(u=>u.trim());return wr(a,{label:s,icon:i,hue:l,status:c,opens:d,selected:r+1===o})})),e.filter&&f("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},machines:{label:"Machine list",icon:"server",group:"Columns",hint:"Things that run: a state dot, a line of what each has, CPU and RAM rings",props:{title:"Machines",all:"All machines",allIcon:"resources",allOpens:"overview",items:`web-01 | run | 4 vCPU \xB7 8 GB \xB7 Debian 13 | 23 | 41 | web-01
db-01 | run | 8 vCPU \xB7 32 GB \xB7 Ubuntu 24.04 | 87 | 64 | db-01
win11 | pause | 4 vCPU \xB7 16 GB \xB7 Windows 11 | | | win11
backup | stop | 2 vCPU \xB7 4 GB \xB7 Debian 13 | | | backup`,selected:"0",filter:"auto"},fields:[z("title","Title above",{placeholder:"None"}),z("all","The \u201CAll\u201D row",{placeholder:"None",hint:"First, with how many there are: the overview."}),ia("allIcon","Its icon",{show:e=>e.all}),z("allOpens","It opens",{placeholder:"overview",show:e=>e.all,hint:"The name of a column view."}),Ae("items","Machines",{rows:6,mono:!0,hint:"One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures."}),z("selected","Marked row",{hint:"0 for the \u201CAll\u201D row, 1 for the first machine; empty for none."}),ue("filter","A filter field",[["auto","From 4 machines"],["on","Always"],["off","Never"]])],render:(e,a)=>{let o=kt(e.items).map(s=>s.split("|").map(i=>i.trim())),n=e.selected===""||e.selected==null?-1:Number(e.selected)||0,r=e.filter==="on"||e.filter!=="off"&&o.length>=4;return f("div",a.attrs({class:"oui-col-block"}),Di(e.title),r&&Ii(a),f("div",{role:"navigation","aria-label":e.title||null},e.all&&f("div",{class:"oui-col-group"},wr(a,{label:e.all,icon:e.allIcon,hue:"blue",status:String(o.length),opens:e.allOpens,selected:n===0})),o.length>0&&f("div",{class:"oui-col-group"},o.map(([s,i,l,c,d,u],m)=>{let p=Pi[i]?i:"stop";return wr(a,{label:s,sub:l,dot:p,dotTitle:Pi[p],opens:u,selected:n===m+1,end:p==="run"&&au(c,d)})}))),r&&f("div",{class:"oui-col-none",hidden:!0,"data-col-none":!0},"Nothing matches."))}},icontile:{label:"Icon tile",icon:"apps",group:"Columns",hint:"A glyph in one of six muted hues on a neutral tile",props:{icon:"network",hue:"blue",size:"lg",label:"",sub:""},fields:[ia(),ue("hue","Hue",eu,{hint:"Muted: the glyph alone is coloured. Related things share one."}),ue("size","Size",[["md","As in a list"],["lg","Large"]]),z("label","Words beside it",{placeholder:"None"}),z("sub","Line under them",{placeholder:"None",show:e=>e.label})],render:(e,a)=>{let o=ji(a,e.icon,e.hue,e.size==="lg");return e.label?f("div",a.attrs({class:"oui-col-tile"}),o,f("span",{class:"oui-col-text"},f("span",{class:"oui-col-label"},e.label),e.sub&&f("span",{class:"oui-col-sub"},e.sub))):f("span",a.attrs({class:"oui-col-tile"}),o)}},detail:{label:"Detail view",icon:"monitor",group:"Columns",hint:"A thing\u2019s views as tabs first, its card with the status corner, its actions in one row below",props:{tabs:`Overview
Hardware
Snapshots
Logs`,title:"web-01",subtitle:"Debian 13 \xB7 4 vCPU \xB7 8 GB",state:"run",actions:`Console | terminal | primary | The console opens.
Restart | refresh | | Restarting.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`,stateSource:"",stateField:"",stateRefresh:""},slots:{body:{empty:"Drop what the card shows"}},fields:[Ae("tabs","Views",{mono:!0,hint:"One a line, as tabs above the card; the first is picked. Empty for none."}),z("title","Title"),z("subtitle","Line under it"),...zi(),Ae("actions","Actions",{rows:5,mono:!0,hint:"One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps."})],render:(e,a)=>{let o=kt(e.tabs),n=kt(e.actions).map(r=>r.split("|").map(s=>s.trim()));return f("div",a.attrs({class:"oui-col-flow"}),o.length>0&&f("div",{class:"oui-detail-top"},f("div",{class:"oui-detail-tabs"},f("div",{class:"oui-segmented",role:"tablist"},o.map((r,s)=>f("button",{type:"button",role:"tab","aria-selected":String(s===0)},r))))),f("section",{class:"oui-card",...ja(e)},(e.title||e.subtitle)&&f("div",{class:"oui-card-header"},f("div",null,e.title&&f("h3",null,e.title),e.subtitle&&f("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"})),n.length>0&&f("div",{class:"oui-action-row"},n.map(([r,s,i,l])=>f("button",{type:"button",class:["oui-btn",["primary","danger","success","warning","outline","ghost"].includes(i)&&`oui-btn-${i}`].filter(Boolean).join(" "),"data-toast":l||null},s&&a.icon(s),r))))}},statuscard:{label:"Status card",icon:"activity",group:"Columns",hint:"A card for something that runs: the status corner says running, paused, failed or starting",props:{title:"Backup",subtitle:"Every night at 2:00",state:"busy",stateSource:"",stateField:"",stateRefresh:""},slots:{body:{optional:!0,empty:"Drop what the card shows"}},fields:[z("title","Title"),z("subtitle","Line under it"),...zi()],render:(e,a)=>f("section",a.attrs({class:"oui-card",...ja(e)}),(e.title||e.subtitle)&&f("div",{class:"oui-card-header"},f("div",null,e.title&&f("h3",null,e.title),e.subtitle&&f("p",null,e.subtitle))),a.slot("body","div",{class:"oui-card-body oui-stack"}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[z("text","Text"),ue("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...jt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>f(e.level||"h2",a.attrs(Ut(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Ae("text","Text",{hint:"A new line starts a new line."}),ue("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),ue("size","Size",[["","Normal"],["small","Small"]]),...jt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>f("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Ut(e)}),String(e.text||"").split(`
`).flatMap((o,n)=>n?[f("br"),o]:[o]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Ae("text","Text"),ue("tone","Colour",Bi)],render:(e,a)=>f("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[z("text","Text"),ue("tone","Colour",[["none","Grey"],...Bi]),ot("dot","A dot before the word")],render:(e,a)=>f("span",a.attrs({class:yr(e.tone)}),e.dot&&f("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[Ae("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),ot("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let o=kt(e.items).map(n=>{let[r,s]=n.split("|").map(i=>i.trim());return f("span",{class:yr(["success","warning","error","info"].includes(s)?s:"")},r)});return e.joined?f("span",a.attrs({class:"oui-chips"}),o):f("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),o)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[z("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),z("alt","What it shows",{hint:"Read out to people who cannot see it."}),ue("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>f("img",a.attrs({src:e.src||ou,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Ae("text","Code")],render:(e,a)=>f("pre",a.attrs({}),f("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Ae("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>f("div",a.attrs({}),Be(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[z("label","Label"),z("value","Value"),...jt("Which field holds the figure, a.b for one inside another.","orders.today"),...Fo()],render:(e,a)=>f("div",a.attrs({class:"oui-stat",...Ut(e),...ja(e)}),f("div",{class:"oui-stat-label"},e.label),f("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[z("label","Label"),z("value","Value"),...jt("Which field holds the value, a.b for one inside another.","id"),...Fo()],render:(e,a)=>f("div",a.attrs({class:"oui-tile",...Ut(e),...ja(e)}),f("div",{class:"oui-tile-label"},e.label),f("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[z("label","Label"),z("value","Percent",{placeholder:"0\u2013100"}),...jt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let o=Math.max(0,Math.min(100,Number(e.value)||0));return f("div",a.attrs({"data-progress":!0,...Ut(e)}),f("div",{class:"oui-row",style:"justify-content: space-between"},f("span",{class:"oui-small"},e.label),f("span",{class:"oui-small oui-muted","data-percent":!0},`${o}%`)),f("div",{class:"oui-progress"},f("span",{style:`width: ${o}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[z("label","Label"),z("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),z("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),ue("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...jt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let o=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),n=o?Math.round(Number(e.value)):null,r=e.tone==="accent"?"oui-ring-accent":n>=90?"oui-ring-error":n>=70?"oui-ring-warn":"";return f("div",a.attrs({class:["oui-ring",r].filter(Boolean).join(" "),style:o?`--p: ${Math.max(0,n)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...Ut(e)}),f("span",{class:"oui-ring-dial"},o?`${n}%`:"\u2014"),e.label&&f("span",{class:"oui-ring-label"},e.label),e.sub&&f("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Ae("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Ae("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),z("empty","When the list is empty"),...jt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let o=Xd(e.columns),n=(r,s)=>r.kind==="badge"?f("td",null,s&&f("span",{class:yr(Zd(s))},s)):r.kind==="bold"?f("td",null,f("b",null,s)):f("td",{class:r.kind==="mono"?"oui-mono":r.kind==="number"?"oui-num":null},s);return f("div",a.attrs({class:"oui-table-wrap"}),f("table",{class:"oui-table",...Ut(e),"data-empty":e.empty||null},f("thead",null,f("tr",null,o.map(r=>f("th",{"data-key":r.key,"data-kind":r.kind!=="text"?r.kind:null,class:r.kind==="number"?"oui-num":null},r.header)))),f("tbody",null,kt(e.rows).map(r=>{let s=r.split("|").map(i=>i.trim());return f("tr",null,o.map((i,l)=>n(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[z("submit","Button"),ia("icon","Button icon"),z("message","Says when sent",{hint:"In a toast at the foot of the screen."}),z("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),ue("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),z("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>f("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),f("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},f("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[z("label","Label"),z("name","Name",{hint:"What the server gets it as."}),ue("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),z("placeholder","Grey example inside"),z("value","Starts with"),z("hint","Hint under it"),ot("required","Must be filled in")],render:(e,a)=>{let o=a.fieldId(e.name);return f("div",a.attrs({}),f("label",{for:o},e.label),f("input",{id:o,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&f("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[z("label","Label"),z("name","Name",{hint:"What the server gets it as."}),z("placeholder","Grey example inside"),Ae("value","Starts with"),ue("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),z("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return f("div",a.attrs({}),f("label",{for:o},e.label),f("textarea",{id:o,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&f("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[z("label","Label"),z("name","Name",{hint:"What the server gets it as."}),Ae("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),z("value","Picked at first",{hint:"The value of a choice."}),z("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name);return f("div",a.attrs({}),f("label",{for:o},e.label),f("select",{id:o,name:e.name||null},zo(e.options).map(n=>f("option",{value:n.value!==n.label?n.value:null,selected:n.value===e.value},n.label))),e.hint&&f("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[z("label","Words beside it"),z("name","Name",{hint:"The server gets true or false."}),ot("checked","Ticked at first")],render:(e,a)=>f("label",a.attrs({class:"oui-check"}),f("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[z("label","Setting"),z("hint","Hint under it"),z("name","Name",{hint:"The server gets true or false."}),ot("checked","On at first")],render:(e,a)=>f("label",a.attrs({class:"oui-setting"}),f("span",null,e.label,e.hint&&f("span",{class:"oui-hint"},e.hint)),f("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[z("label","Label"),z("name","Name",{hint:"The server gets the number."}),z("min","Lowest"),z("max","Highest"),z("step","In steps of"),z("value","Starts at"),z("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),z("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,r=n(e.min,0),s=n(e.max,100),i=Math.min(Math.max(n(e.value,r),Math.min(r,s)),Math.max(r,s)),l=s>r?Math.round((i-r)/(s-r)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return f("div",a.attrs({}),f("label",{for:o},e.label),f("div",{class:"oui-slider-row"},f("input",{id:o,type:"range",class:"oui-slider",name:e.name||null,min:String(r),max:String(s),step:e.step||null,value:String(i),"data-unit":c||null,style:`--p: ${l}`}),f("output",{class:"oui-slider-value",for:o},`${i}${c}`)),e.hint&&f("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[z("label","Label"),z("name","Name",{hint:"The server gets the picked point\u2019s value."}),Ae("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),z("value","Picked at first",{hint:"The value of a point."}),ue("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),z("hint","Hint under it")],render:(e,a)=>{let o=a.fieldId(e.name),n=zo(e.options),r=n.length,s=Math.max(0,n.findIndex(d=>d.value===e.value)),i=(e.names||(r<=5?"all":"value"))==="all",l=d=>r>1?`calc(12px + (100% - 24px) * ${Math.round(d/(r-1)*1e4)/1e4})`:"12px",c=n[s]?n[s].label:"";return f("div",a.attrs({}),f("label",{for:o},e.label),f("select",{id:o,class:"oui-steps",name:e.name||null,"data-names":e.names||null},n.map((d,u)=>f("option",{value:d.value!==d.label?d.value:null,selected:u===s},d.label))),f("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${r>1?Math.round(s/(r-1)*1e4)/1e4:0}`},f("div",{class:"oui-steps-main"},f("div",{class:"oui-steps-track"},f("span",{class:"oui-steps-fill"}),n.map((d,u)=>f("span",{class:u<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(u)}`})),f("span",{class:"oui-steps-knob"})),f("div",{class:"oui-steps-names"},i&&n.map((d,u)=>f("span",{class:[u===0?"oui-first":u===r-1?"oui-last":"",u===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===r-1?"100%":l(u)}`},d.label))),f("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,r-1)),step:"1",value:String(s),"aria-label":e.label||null,"aria-valuetext":c||null})),f("span",{class:"oui-steps-value"},i?"":c)),e.hint&&f("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[z("label","Label"),z("name","Name",{hint:"What the server gets it as."}),Ae("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),z("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>f("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&f("span",{class:"oui-label"},e.label),f("div",{class:"oui-choices"},zo(e.options).map(o=>f("label",{class:"oui-check"},f("input",{type:"radio",name:e.name||null,value:o.value,checked:o.value===e.value}),o.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Ae("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),z("value","Picked at first"),z("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let o=zo(e.options),n=o.some(r=>r.value===e.value)?e.value:o[0]&&o[0].value;return f("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),o.map(r=>f("button",{type:"button",role:"tab",value:r.value!==r.label?r.value:null,"aria-selected":String(r.value===n)},r.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[z("label","Words"),ia(),ue("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),ot("iconOnly","The icon alone",{hint:"The words become its tooltip."}),ue("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),z("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},z("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),ot("newTab","In a new tab",{show:e=>e.action==="link"}),z("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),ue("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),z("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let o=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),n=e.iconOnly&&e.icon,r={class:o,title:n?e.label:null,"aria-label":n?e.label:null},s=[e.icon&&a.icon(e.icon),!n&&e.label];if(e.action==="link")return f("a",a.attrs({...r,href:jo(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return f("button",a.attrs({type:"button",...r,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},_r=["Layout","Columns","Content","Data","Forms","Actions"],De=()=>`b${Math.random().toString(36).slice(2,9)}`,E=(e,a)=>{let o=ye[e],n={id:De(),type:e,props:{...o.props,...a}};return o.slots&&(n.slots=Object.fromEntries(Object.keys(o.slots).map(r=>[r,[]]))),n},Je=(e,a,o)=>{let n=ye[o];if(n&&n.onlyIn&&n.onlyIn!==e)return!1;if(!e)return!0;if(n&&n.pageOnly)return!1;let r=ye[e].slots[a];return!r.accepts||r.accepts.includes(o)};var Wt=2,Xe=(e,a,o)=>(e.slots[a]=o,e),qe=(e,a)=>Xe(E("card",e),"body",a),Ht=(e,a)=>Xe(E("columns",a),"body",e),Uo=(e,a=[])=>Xe(E("header",e),"actions",a),la={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[Uo({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[Uo({title:e,subtitle:"How things stand today",icon:"main"},[E("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),E("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),Ht([E("stat",{label:"Orders today",value:"128",field:"orders"}),E("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),E("stat",{label:"New customers",value:"23",field:"customers"}),E("stat",{label:"Open questions",value:"4",field:"questions"})]),Xe(qe({title:"Latest orders",subtitle:"The last few that came in"},[E("table",{field:""})]),"actions",[E("segmented",{options:`All
Paid
Pending`,value:"All"})]),Ht([qe({title:"This month"},[E("progress",{label:"Monthly goal",value:"64"}),E("progress",{label:"Storage used",value:"38"})]),qe({title:"Messages"},[E("notice",{tone:"success",text:"All payments went through last night."}),E("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[Uo({title:e,subtitle:"How the shop runs",icon:"settings"}),Ht([qe({title:"Shop",subtitle:"Sent to the server when saved"},[Xe(E("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[E("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),E("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),E("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),E("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),E("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),qe({title:"Payment",subtitle:"What customers can pay with"},[Xe(E("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[E("checkbox",{label:"Card",name:"card",checked:!0}),E("checkbox",{label:"PayPal",name:"paypal",checked:!0}),E("checkbox",{label:"Invoice",name:"invoice",checked:!1}),E("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[Uo({title:e,subtitle:"Everyone who ordered",icon:"user"},[E("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),E("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),qe({title:"",subtitle:""},[E("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]},columns3:{label:"Settings in three columns",icon:"layoutSidebar",hint:"Sections, their views, the settings: as on a phone",page:{title:"Settings",icon:"settings"},blocks:()=>{let e=E("colshell",{side:!0,sideTitle:"Settings",listTitle:"General"}),a=(n,r)=>Xe(E("colpane",{name:n}),"body",r),o=n=>E("colgroup",n);return e.slots.side=[o({items:`General | settings | gray | | general
Network | network | blue | 2 | network
Storage | storage | violet | 61% | storage`,selected:"1"}),o({caption:"People",items:`Users | user | green | 3 | users
Notifications | notifications | amber | 1 | notify`,selected:""})],e.slots.list=[a("general",[o({title:"General",items:`About | about | gray | | about
Date and time | clock | blue | Berlin | time
Language | globe | green | English | language`,selected:"1"})]),a("network",[o({title:"Network",items:`Adapters | ethernet | blue | 2 up | adapters
Firewall | lock | red | On | firewall`,selected:"1"})]),a("storage",[o({title:"Storage",items:`Disks | disks | violet | 4 | disks
Backup | backup | green | Last night | backup`,selected:"1"})]),a("users",[o({title:"Users",items:`Alex Morgan | user | green | Admin | about
Sam Lee | user | green | | about
Guest | user | gray | Off | about`,selected:"1"})]),a("notify",[o({title:"Notifications",items:"Email | notifications | amber | 1 to check | about",selected:"1"})])],e.slots.main=[a("about",[qe({title:"About",subtitle:"This system"},[Ht([E("tile",{label:"Name",value:"office-01"}),E("tile",{label:"Version",value:"1.1.4"}),E("tile",{label:"Up for",value:"12 days"})],{min:"sm"})])]),a("time",[qe({title:"Date and time"},[Xe(E("form",{submit:"Save",icon:"check",message:"Saved."}),"body",[E("select",{label:"Time zone",name:"zone",options:`Europe/Berlin
Europe/London
America/New_York`,value:"Europe/Berlin"}),E("switch",{label:"Set the clock from the internet",name:"ntp",checked:!0})])])]),a("language",[qe({title:"Language"},[E("radios",{label:"The app speaks",name:"lang",options:`en | English
de | Deutsch
fr | Fran\xE7ais`,value:"en"})])]),a("adapters",[E("statuscard",{title:"eth0",subtitle:"1 Gbit/s \xB7 192.168.1.20",state:"run"}),E("statuscard",{title:"eth1",subtitle:"No cable",state:"pause"})]),a("firewall",[qe({title:"Firewall"},[E("switch",{label:"Firewall on",name:"firewall",checked:!0})])]),a("disks",[qe({title:"Disks"},[E("progress",{label:"Used",value:"61"})])]),a("backup",[Xe(E("statuscard",{title:"Backup",subtitle:"Every night at 2:00",state:"busy"}),"body",[E("text",{text:"Copying 1,204 files."})])])],[e]}},machines:{label:"Machine list",icon:"server",hint:"Machines with state and rings, one picked in detail",page:{title:"Machines",icon:"server"},blocks:()=>{let e=E("colshell",{side:!1,listTitle:"Machines"}),a=(r,s)=>Xe(E("colpane",{name:r}),"body",s),o=(r,s)=>Xe(E("detail",r),"body",s),n=(r,s,i)=>Ht([E("tile",{label:"CPU",value:r}),E("tile",{label:"Memory",value:s}),E("tile",{label:"Disk",value:i})],{min:"sm"});return e.slots.list=[E("machines",{selected:"0"}),E("colgroup",{caption:"More",items:`Templates | layers | gray | 3 | overview
Networks | network | blue | 2 | overview`,selected:""})],e.slots.main=[a("overview",[Ht([E("stat",{label:"Running",value:"2"}),E("stat",{label:"Paused",value:"1"}),E("stat",{label:"Stopped",value:"1"})],{min:"sm"}),qe({title:"Load",subtitle:"All machines together"},[Ht([E("ring",{label:"CPU",value:"55"}),E("ring",{label:"Memory",value:"52",sub:"31 of 60 GB"})],{min:"sm"})])]),a("web-01",[o({},[n("23%","3.3 of 8 GB","41 GB")])]),a("db-01",[o({title:"db-01",subtitle:"Ubuntu 24.04 \xB7 8 vCPU \xB7 32 GB"},[n("87%","20 of 32 GB","410 GB")])]),a("win11",[o({title:"win11",subtitle:"Windows 11 \xB7 4 vCPU \xB7 16 GB",state:"pause",actions:`Resume | start | primary | Resuming.
Stop | stop | | Stopping.
Delete | trash | danger | Deleted.`},[E("notice",{tone:"warning",text:"Paused since 09:12."})])]),a("backup",[o({title:"backup",subtitle:"Debian 13 \xB7 2 vCPU \xB7 4 GB",state:"",actions:`Start | start | primary | Starting.
Delete | trash | danger | Deleted.`},[E("text",{text:"Stopped.",tone:"muted"})])])],[e]}}},Ua=(e,a)=>{let o=la[e]||la.blank,n=a||o.page.title;return{id:De(),title:n,icon:o.page.icon,section:"",blocks:o.blocks(n)}},ut=e=>({id:De(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),Ho=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[ut({label:"My profile",icon:"user",page:e}),ut({label:"Change password",icon:"key",page:e}),ut({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),Nr=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||Ho((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),Sr=()=>{let e=[Ua("dashboard","Dashboard"),Ua("list","Customers"),{...Ua("settings","Settings"),section:"Admin"}];return{v:Wt,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:Ho(e[2].id),nav:"auto",mark:"tile",lang:"en",api:"",pages:e}};var Wo=Object.keys(ct),Cr={},nu=e=>{if(!(e in Cr)){let a=document.createElement("div");$t(t("svg",null,ct[e]),a),Cr[e]=a.firstChild?a.firstChild.innerHTML:""}return Cr[e]},Ve=e=>ct[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${nu(e)}</svg>`:"";var Mr=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var Ui=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
  var MAX = 3;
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
    list = [...list, { id, message, kind }].slice(-MAX);
    emit();
    setTimeout(() => dismissToast(id), TOAST_MS);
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
`;var Hi=`// The app's own script, written by the One UI page builder: it shows one page\r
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
`;var Wi=`/* One UI - the columns layout (columns.jsx). Plain CSS, \`oui-\` classes:
   an app imports it as it is, with or without the Tailwind preset.
   Reads the accent variables (--accent-300..700, --accent-on as "r g b")
   and .dark / .glass on <html>, as theme.js sets them.

   Like Ignis since 2026-12-20: [sections] | list | content; one column at a
   time when narrow (ColumnsShell sets data-narrow and data-view from its
   own width, so it follows a window, not the screen). No 1px edge around
   any box: fills set them apart; dividers between rows stay. */

.oui-cols { position: relative; display: flex; flex: 1 1 auto; min-height: 0; min-width: 0; height: 100%; overflow: hidden; }

/* The sections. */
.oui-cols-side { display: flex; flex-direction: column; flex-shrink: 0; width: 16.5rem; overflow-y: auto; padding: 1rem .5rem 1rem .75rem; transition: width .2s ease; }
.oui-cols-side.is-rail { width: 4.5rem; padding-left: .5rem; padding-right: .5rem; }
.oui-cols-side.is-rail .oui-col-text, .oui-cols-side.is-rail .oui-col-status, .oui-cols-side.is-rail .oui-col-caption,
.oui-cols-side.is-rail .oui-col-search, .oui-cols-side.is-rail .oui-col-head { display: none; }
.oui-cols-side.is-rail .oui-col-row { justify-content: center; padding: .45rem; }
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
   2026-12-22; the list's aria-label still does for a screen reader). The
   first row starts at the top, level with the content; the list's head
   actions ("+") sit on the filter's line at its right, or at the right end
   of the first row's line, clear of its count. The same for an app whose
   own header names the list (ColumnsShell named, data-named="1"). Else,
   on the icon rail and on a phone the title stays: nothing else names it.
   The actions are centred on the filter's line (2.125rem high, 1.3125rem
   down) or the first row's (1.5625rem), whatever their own height. */
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-cols-list-body { position: relative; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-title { display: none; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head { position: absolute; top: 1.3125rem; right: .375rem; z-index: 1; padding: 0; transform: translateY(-50%); }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head:not(:has(.oui-col-head-end)) { display: none; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head:not(:has(+ .oui-col-search)) { top: 1.5625rem; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head:has(.oui-col-head-end) + .oui-col-search { margin-right: 2.5rem; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-search { box-sizing: border-box; height: 2.125rem; padding-top: 0; padding-bottom: 0; }
:is(.oui-cols:not([data-narrow="1"]) > .oui-cols-side:not(.is-rail) ~ .oui-cols-list, .oui-cols[data-named="1"]:not([data-narrow="1"]) > .oui-cols-list) .oui-col-head:has(.oui-col-head-end) + [role="navigation"] > .oui-col-group:first-child > .oui-col-row:first-child { padding-right: 2.75rem; }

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
`;var qi=`/* The page builder's columns (blocks.js: colshell, colgroup, machines,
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
`;var Ar=e=>{let a=new Set,o={};for(let n of e.pages){let r=String(n.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=r;for(let i=2;a.has(s);i+=1)s=`${r}-${i}`;a.add(s),o[n.id]=s}return o},Vi=()=>["One UI by ",f("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),f("br"),"Designed by ",f("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],$r=(e,a,o=0)=>{let n=ye[e.type];if(!n)return null;let r=c=>e.slots&&e.slots[c]||[],s=c=>a.edit?{"data-slot":`${e.id}:${c}`,"data-empty":n.slots[c].empty,class:n.slots[c].optional?"oui-optional":null}:{},i=(c,d)=>[c,d].filter(Boolean).join(" ")||null,l={attrs:c=>a.edit?{...c,"data-bid":e.id,"data-type":e.type}:c,slot:(c,d,u)=>{let m=r(c);if(!m.length&&n.slots[c].optional&&!a.edit)return null;let p=s(c);return f(d,{...u,...p,class:i(u&&u.class,p.class)},m.map((x,v)=>$r(x,a,v)))},container:(c,d,u)=>{let m=s(c);return f(d,l.attrs({...u,...m,class:i(u&&u.class,m.class)}),r(c).map((p,x)=>$r(p,a,x)))},icon:c=>c?Be(Ve(c)):null,fieldId:c=>{let d=`f-${String(c||"field").replace(/[^\w-]+/g,"-")}`,u=d;for(let m=2;a.ids.has(u);m+=1)u=`${d}-${m}`;return a.ids.add(u),u},pageSlug:c=>a.slugs[c]||null,id:e.id,index:o,blocks:r,edit:!!a.edit};return n.render({...n.props,...e.props},l)},Ji=(e,a,o)=>f("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:o,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((n,r)=>$r(n,a,r))),du=(e,a,o)=>{let n=l=>f("a",{href:`#${a.slugs[l.id]}`,"aria-current":l.id===o?"page":null,"data-page-id":a.edit?l.id:null},l.icon&&Be(Ve(l.icon)),f("span",null,l.title)),r=e.pages.filter(l=>!l.section),s=[...new Set(e.pages.filter(l=>l.section).map(l=>l.section))],i=hu[ol(e)];return f("nav",{class:`oui-nav${i}`,"aria-label":a.t("Pages")},r.map(n),s.map(l=>[f("div",{class:"oui-nav-section"},l),e.pages.filter(c=>c.section===l).map(n)]))},Xi=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Gi={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},Zi=e=>a=>Gi[e]&&Gi[e][a]||a,qo=(e,a,o,n)=>f("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},Be(Ve(o)),n),Qi=(e,a)=>f("div",{class:"oui-look"},f("span",{class:"oui-label"},a("Mode")),f("div",{class:"oui-modes"},qo("data-set-dark","false","sun",a("Light")),qo("data-set-dark","true","moon",a("Dark"))),f("span",{class:"oui-label"},a("Surface")),f("div",{class:"oui-modes"},qo("data-set-glass","false","stop",a("Solid")),qo("data-set-glass","true","layers",a("Glass"))),e.colours?[f("span",{class:"oui-label"},a("Colour")),f("div",{class:"oui-row","data-look-colours":!0})]:null),uu=(e,a)=>f("details",{class:"oui-menu","data-look":!0},f("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},Be(Ve("sun"))),f("div",{class:"oui-menu-panel"},Qi(e,a.t))),pu=e=>Number(e)>99?"99+":String(Number(e)||""),el=(e,a)=>f("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},pu(e)),mu=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Ki=(e,a,o)=>{let n=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=e.count||o&&e.countField,s=[e.icon&&Be(Ve(e.icon)),f("span",null,e.label||"Entry"),r&&el(e.count,{"data-count-field":o&&e.countField||null})];if(e.action==="link")return f("a",{class:n,role:"menuitem",href:jo(e.href)},s);let i={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?jo(e.then):null}:{}}[e.action]||{};return f("button",{type:"button",class:n,role:"menuitem",...i,"data-confirm":e.confirm||null},s)},gu=(e,a)=>{let o=e.user,n=o.items||[],r=n.filter(u=>!u.danger),s=n.filter(u=>u.danger),i=mu(o.name),l=()=>f("hr",{class:"oui-menu-rule"}),c=a.t,d=o.badge||o.source?el(o.badge,{"data-badge":!0}):null;return f("details",{class:"oui-menu oui-user","data-user":!0,"data-source":o.source||null,"data-bid":a.edit?"@user":null},f("summary",{"aria-label":c("Account"),title:c("Account")},f("span",{class:"oui-avatar"},f("span",{"data-initials":!0},i),d),f("span",{class:"oui-user-name","data-field":"name"},o.name||"Account"),Be(Ve("chevronDown"))),f("div",{class:"oui-menu-panel",role:"menu"},f("div",{class:"oui-user-card"},f("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),f("div",null,f("b",{"data-field":"name"},o.name||"Account"),f("small",null,f("span",{class:"oui-tag","data-field":"tag",hidden:!o.tag},o.tag||""),f("span",{"data-field":"subtitle",hidden:!o.subtitle},o.subtitle||"")))),f("div",{"data-user-main":!0},o.look?f("button",{type:"button",class:"oui-menu-item","data-user-look":!0},Be(Ve("sun")),f("span",null,c("Appearance")),Be(Ve("chevronRight"))):null,o.look&&r.length?l():null,r.map(u=>Ki(u,a,!!o.source)),s.length&&(o.look||r.length)?l():null,s.map(u=>Ki(u,a,!!o.source))),o.look?f("div",{"data-user-lookview":!0,hidden:!0},f("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},Be(Ve("chevronLeft")),f("span",null,c("Appearance"))),Qi(e,c)):null))},fu=(e,a)=>f("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},f("div",{class:"oui-brand"},f("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),f("div",null,f("h2",null,e.name||"My app"),e.subtitle&&f("p",null,e.subtitle))),e.top==="user"?gu(e,a):e.top==="look"?uu(e,a):null),tl=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,al=(e,a,o)=>{let n=tl(e),r=a.edit?e.pages.filter(i=>i.id===o):e.pages,s=o||e.pages[0]&&e.pages[0].id;return[fu(e,a),n&&f("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},du(e,a,s),f("p",{class:"oui-credits"},Vi())),f("main",{class:"oui-main"},r.map((i,l)=>Ji(i,a,!a.edit&&l>0)),f("p",{class:"oui-credits oui-main-credits"},Vi()))]},bu=["tile","raised","bar","corner"],ol=e=>bu.includes(e.mark)?e.mark:"bar",hu={tile:" oui-nav-tile",raised:" oui-nav-raised",bar:"",corner:" oui-nav-corner"},Tr=e=>`${tl(e)?"oui-app":"oui-app oui-app-single"} oui-mark-${ol(e)}`,Er=(e,a)=>({edit:a,slugs:Ar(e),ids:new Set,t:Zi(e.lang)}),nl=(e,a)=>al(Nr(e),Er(e,!0),a).filter(Boolean).map(Io).join(""),rl=(e,a)=>{let o=Er(e,!1),n=e.pages.find(r=>r.id===a)||e.pages[0];return`${Ro(Ji(n,o,!1))}
`},sl=`${Wi.replace(/^\.oui-dot \{[^\n]*\n/m,"").replace(/^\.dark \.oui-dot \{[^\n]*\n/m,"").replace(/^\.oui-ring \{[^\n]*\n/m,"").trim()}

${qi.trim()}`,vu=new Set(["colshell","colpane","colgroup","machines","icontile","detail","statuscard"]),il=e=>e.some(a=>vu.has(a.type)||Object.values(a.slots||{}).some(il)),xu=e=>e.pages.some(a=>il(a.blocks||[])),Yi=e=>e.replace(/<\/(script)/gi,"<\\/$1"),yu=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,Vo=(e,{inline:a=!0}={})=>{let o=Nr(e),n=Er(o,!1),r=al(o,n,null).filter(Boolean).map(m=>Ro(m,"")).join(`

`),s=o.accent||"blue",i=o.colours?"data-default-accent":"data-accent",l=Zi(o.lang),c=Hi.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(o.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:l("OK"),cancel:l("Cancel")})};`),d=JSON.stringify(o).replace(/</g,"\\u003c"),u=wt((o.logo||o.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${wt(o.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${wt(o.name||"My app")}</title>`,`    <link rel="icon" href="${wt(yu(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${Mr}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${wt(s)}">
${Yi(Ui)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${wt(s)}"><\/script>`,xu(o)?`    <style>
/* One UI columns: one-ui/columns.css with the page builder's additions. */
${sl}
    </style>`:null,"</head>",`<body class="${Tr(o)}">`,"",r,"",`<script>
${Yi(c)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].filter(m=>m!=null).join(`
`)};var ll=`${Mr}
${sl}`;var wu={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},qt=e=>e&&typeof e=="object"&&!Array.isArray(e),nt=(e,a="")=>e==null?a:String(e),Or=(e,a,o)=>{if(!qt(e))return null;let n=nt(e.type),r=qt(e.props)?{...e.props}:{};ye[n]||(o.push(`An element of an unknown kind (\u201C${n||"none"}\u201D) is kept as a box of your own HTML.`),r={html:`<!-- \u201C${n||"unknown"}\u201D from the imported project: ${JSON.stringify(r).replace(/--/g,"- -").slice(0,400)} -->`},n="html");let s=ye[n],i=typeof e.id=="string"&&e.id?e.id:De();for(;a.has(i);)i=De();a.add(i);let l={id:i,type:n,props:{...s.props,...r}};if(s.slots){l.slots={};let c=Object.keys(s.slots),d=qt(e.slots)?e.slots:{};for(let u of c)l.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>Or(m,a,o)).filter(Boolean);for(let u of Object.keys(d))!c.includes(u)&&Array.isArray(d[u])&&l.slots[c[0]].push(...d[u].map(m=>Or(m,a,o)).filter(Boolean))}return l},Lr=(e,a,o,n)=>{let r=[];for(let s of e){if(s.slots)for(let i of Object.keys(s.slots))s.slots[i]=Lr(s.slots[i],s.type,i,n);if(Je(a,o,s.type))r.push(s);else if(s.type==="tab")r.push(...Lr(s.slots.body,a,o,n));else if(a==="tabs"){let i=E("tab",{label:ye[s.type].label});i.slots.body=[s],r.push(i)}else n.push(s)}return r},ku=(e,a)=>e.flatMap(o=>{let n=[],r=Lr([o],null,"root",n);return n.length&&a.push(`${n.length===1?"A page header was":`${n.length} page headers were`} inside a card or columns and now ${n.length===1?"is":"are"} on the page, after it.`),[...r,...n]}),_u=(e,a)=>{let o=new Set,n=new Set,r=(Array.isArray(e.pages)?e.pages:[]).filter(qt).map((i,l)=>{let c=typeof i.id=="string"&&i.id?i.id:`p${De().slice(1)}`;for(;n.has(c);)c=`p${De().slice(1)}`;n.add(c);let d=ku((Array.isArray(i.blocks)?i.blocks:[]).map(u=>Or(u,o,a)).filter(Boolean),a);return{...i,id:c,title:nt(i.title,`Page ${l+1}`),icon:nt(i.icon,"file"),section:nt(i.section),blocks:d}}),s=qt(e.user)?e.user:Ho((r.find(i=>/setting/i.test(i.title))||{}).id||"");return{...e,name:nt(e.name,"My app"),subtitle:nt(e.subtitle),logo:nt(e.logo).slice(0,2),accent:nt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:nt(e.api),pages:r,user:{...s,badge:nt(s.badge),items:(Array.isArray(s.items)?s.items:[]).filter(qt).map(i=>ut({...i,id:typeof i.id=="string"&&i.id?i.id:De()}))}}},Go=e=>{if(!qt(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],o=Number.isInteger(e.v)&&e.v>0?e.v:1,n=JSON.parse(JSON.stringify(e));o>Wt&&a.push(`It was made with a newer page builder (version ${o}; this one is ${Wt}). What this one does not know is kept as HTML of your own or left out.`);for(let r=o;r<Wt;r+=1)n=wu[r](n);return n=_u({...n,v:Wt},a),o<Wt&&a.unshift(`Brought up to date from page builder version ${o}.`),{project:n,notes:a,from:o}};var Nu=20*1024*1024,rt=class extends Error{},Z=e=>e?e.textContent.replace(/\s+/g," ").trim():"",Le=e=>e?Array.from(e.children):[],oe=(e,a)=>e&&e.classList&&e.classList.contains(a),U=(e,a)=>e&&e.getAttribute(a)||"",Ko=null,ca=e=>{if(!e)return"";if(!Ko){Ko=new Map;let a=document.createElement("div");for(let o of Wo)a.innerHTML=Ve(o),a.firstChild&&Ko.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),o)}return Ko.get(e.innerHTML.replace(/\s+/g," ").trim())||""},da=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Pr=(e,a)=>["success","warning","error","info"].find(o=>oe(e,`${a}-${o}`))||"",Vt=e=>({source:U(e,"data-source"),field:U(e,"data-field"),refresh:U(e,"data-refresh")}),Dr=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:U(e,"data-state-source"),stateField:U(e,"data-state-field"),stateRefresh:U(e,"data-state-refresh")};let a=U(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},cl=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:U(e,"href"),newTab:U(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(U(e,"data-goto"))}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:U(e,"data-action"),method:U(e,"data-method")||"POST",message:U(e,"data-success"),then:U(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:U(e,"data-toast")}:{action:"none"},Yo=e=>e.map(([a,o])=>a&&a!==o?`${a} | ${o}`:o).join(`
`),Su=(e,a)=>{let o=e.tagName.toLowerCase(),n=i=>i.flatMap(l=>Rr(l,a)),r=(i,l,c)=>(i.slots[l]=c,i);if(o==="header"&&oe(e,"oui-header")){let i=e.querySelector(".oui-header-title");return r(E("header",{title:Z(i&&i.querySelector("h1")),subtitle:Z(i&&i.querySelector("p")),icon:ca(da(e.querySelector(".oui-icon-tile")))}),"actions",n(Le(e.querySelector(".oui-header-actions"))))}if(oe(e,"oui-card")){let i=e.querySelector(":scope > .oui-card-header"),l=e.querySelector(":scope > .oui-card-body"),c=E("card",{title:Z(i&&i.querySelector("h3")),subtitle:Z(i&&i.querySelector(":scope > div > p")),glass:oe(e,"oui-glass"),...Dr(e)});return c.slots.actions=n(Le(i&&i.querySelector(":scope > .oui-row"))),c.slots.body=n(l?Le(l):Le(e).filter(d=>d!==i)),c}if(oe(e,"oui-tabs-box")){let l=Le(e.querySelector(":scope > .oui-tabs")).map(c=>{let d=e.ownerDocument.getElementById(U(c,"aria-controls"));return r(E("tab",{label:Z(c.querySelector("span:not(.oui-tab-count)"))||Z(c),icon:ca(da(c)),count:Z(c.querySelector(".oui-tab-count"))}),"body",n(Le(d)))});return r(E("tabs"),"body",l)}if(oe(e,"oui-grid")){let i=U(e,"style");return r(E("columns",{min:/10rem/.test(i)?"sm":/20rem/.test(i)?"lg":"md"}),"body",n(Le(e)))}if(oe(e,"oui-chips"))return E("chips",{joined:!0,items:Le(e).map(i=>`${Z(i)} | ${Pr(i,"oui-badge")||"none"}`).join(`
`)});if(oe(e,"oui-row")){let i=U(e,"style");return r(E("row",{justify:/space-between/.test(i)?"between":/flex-end/.test(i)?"end":"start"}),"body",n(Le(e)))}if(o==="hr")return E("divider");if(/^h[1-6]$/.test(o))return E("heading",{level:o>"h3"?"h3":o,text:Z(e),...Vt(e)});if(o==="p"&&!oe(e,"oui-hint")){let i=[],l="";return e.childNodes.forEach(c=>{c.nodeName==="BR"?(i.push(l),l=""):l+=c.textContent}),i.push(l),E("text",{text:i.map(c=>c.replace(/\s+/g," ").trim()).join(`
`),tone:oe(e,"oui-muted")?"muted":"",size:oe(e,"oui-small")?"small":"",...Vt(e)})}if(oe(e,"oui-notice"))return E("notice",{text:Z(e),tone:Pr(e,"oui-notice")||"info"});if(oe(e,"oui-badge"))return E("badge",{text:Z(e),tone:Pr(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(o==="img"){let i=U(e,"src"),l=/height:\s*(\d+)px/.exec(U(e,"style"));return E("image",{src:i.startsWith("data:image/svg+xml")?"":i,alt:U(e,"alt"),height:l?l[1]:""})}if(o==="pre")return E("code",{text:e.textContent});if(oe(e,"oui-stat"))return E("stat",{label:Z(e.querySelector(".oui-stat-label")),value:Z(e.querySelector(".oui-stat-value")),...Vt(e),...Dr(e)});if(oe(e,"oui-tile"))return E("tile",{label:Z(e.querySelector(".oui-tile-label")),value:Z(e.querySelector(".oui-tile-value")),...Vt(e),...Dr(e)});if(oe(e,"oui-ring")){let i=Z(e.querySelector(".oui-ring-dial"));return E("ring",{label:Z(e.querySelector(".oui-ring-label")),sub:Z(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(i)?String(parseFloat(i)):"",tone:oe(e,"oui-ring-accent")?"accent":"",...Vt(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&o==="div"){let i=e.querySelector(".oui-progress > span"),l=/width:\s*([\d.]+)%/.exec(U(i,"style")),c=e.querySelector(".oui-small:not([data-percent])");return E("progress",{label:Z(c),value:l?l[1]:"0",...Vt(e)})}if(oe(e,"oui-progress")){let i=/width:\s*([\d.]+)%/.exec(U(e.querySelector("span"),"style"));return E("progress",{label:"",value:i?i[1]:"0"})}let s=o==="table"?e:oe(e,"oui-table-wrap")&&e.querySelector("table");if(s){let l=Array.from(s.querySelectorAll("thead th")).map(d=>{let u=U(d,"data-kind"),m=U(d,"data-key");return[Z(d),m,u].filter((p,x)=>x===0||p).join(" | ")}),c=Array.from(s.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(Z).join(" | "));return E("table",{columns:l.join(`
`),rows:c.join(`
`),empty:U(s,"data-empty")||"Nothing here yet.",...Vt(s)})}if(o==="form"){let i=e.querySelector('button[type="submit"]'),l=e.querySelector(":scope > .oui-stack"),c=l?Le(l):Le(e).filter(d=>!(i&&d.contains(i)));return r(E("form",{submit:Z(i)||"Save",icon:ca(da(i)),message:U(e,"data-success"),url:U(e,"data-action"),method:U(e,"data-method")||"POST",source:U(e,"data-source")}),"body",n(c))}if(o==="label"&&oe(e,"oui-setting")){let i=e.querySelector("input"),l=e.querySelector(":scope > span"),c=l&&l.querySelector(".oui-hint"),d=l?Array.from(l.childNodes).filter(u=>u!==c).map(u=>u.textContent).join("").trim():Z(e);return E("switch",{label:d,hint:Z(c),name:U(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(o==="label"&&oe(e,"oui-check")){let i=e.querySelector("input");return E("checkbox",{label:Z(e),name:U(i,"name"),checked:!!(i&&i.hasAttribute("checked"))})}if(U(e,"role")==="radiogroup"){let i=Array.from(e.querySelectorAll('input[type="radio"]')),l=i.find(c=>c.hasAttribute("checked"));return E("radios",{label:Z(e.querySelector(".oui-label"))||U(e,"aria-label"),name:U(i[0],"name"),options:Yo(i.map(c=>[U(c,"value"),Z(c.closest("label"))])),value:l?U(l,"value"):""})}if(oe(e,"oui-segmented")){let i=Array.from(e.querySelectorAll(":scope > button")),l=i.find(c=>U(c,"aria-selected")==="true");return E("segmented",{options:Yo(i.map(c=>[U(c,"value"),Z(c)])),value:l?U(l,"value")||Z(l):"",name:U(e,"data-name")})}if((o==="button"||o==="a")&&oe(e,"oui-btn")){let i=["primary","outline","ghost","success","warning","danger"].find(d=>oe(e,`oui-btn-${d}`))||"",l=ca(da(e)),c=oe(e,"oui-btn-icon");return E("button",{label:(c?U(e,"aria-label")||U(e,"title"):Z(e))||"Button",icon:l,variant:i,iconOnly:c&&!!l,confirm:U(e,"data-confirm"),...cl(e,a.slugToId)})}if(o==="div"&&!e.className){let i=e.querySelector(":scope > label"),l=Z(e.querySelector(":scope > .oui-hint")),c={label:Z(i),hint:l},d=e.querySelector("input.oui-slider");if(d)return E("slider",{...c,name:U(d,"name"),min:U(d,"min")||"0",max:U(d,"max")||"100",step:U(d,"step"),value:U(d,"value"),unit:U(d,"data-unit").trim()});let u=e.querySelector(":scope > select.oui-steps");if(u){let v=Array.from(u.options),b=v.find(h=>h.hasAttribute("selected"))||v[0];return E("steps",{...c,name:U(u,"name"),options:Yo(v.map(h=>[U(h,"value"),Z(h)])),value:b?U(b,"value")||Z(b):"",names:U(u,"data-names")})}let m=e.querySelector(":scope > select");if(m){let v=Array.from(m.options),b=v.find(h=>h.hasAttribute("selected"))||v[0];return E("select",{...c,name:U(m,"name"),options:Yo(v.map(h=>[U(h,"value"),Z(h)])),value:b?U(b,"value")||Z(b):""})}let p=e.querySelector(":scope > textarea");if(p)return E("textarea",{...c,name:U(p,"name"),placeholder:U(p,"placeholder"),value:p.textContent,rows:["2","3","5","8"].includes(U(p,"rows"))?U(p,"rows"):"3"});let x=e.querySelector(":scope > input");if(x&&i)return E("input",{...c,name:U(x,"name"),type:U(x,"type")||"text",placeholder:U(x,"placeholder"),value:U(x,"value"),required:x.hasAttribute("required")})}return null},Cu=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||oe(e,"oui-credits")||oe(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function Rr(e,a){if(Cu(e))return[];let o=Su(e,a);if(o)return[o];let n=e.tagName.toLowerCase();if(["div","section","main","article"].includes(n)&&!e.id&&Le(e).length&&Array.from(e.attributes).every(s=>s.name==="class"&&/^(oui-stack|oui-page)?$/.test(s.value.trim())))return Le(e).flatMap(s=>Rr(s,a));let r=`${n}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(r,(a.kept.get(r)||0)+1),[E("html",{html:e.outerHTML})]}var Mu=e=>{let a=e.body,o=Array.from(e.querySelectorAll("[data-page]")),n=e.querySelector(".oui-titlebar"),r=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let i=(o.length?o:[e.querySelector(".oui-main")||a]).map((h,S)=>{let _=U(h,"data-page"),B=_&&r.find(A=>U(A,"href")===`#${_}`),T="";if(B){for(let A=B.previousElementSibling;A;A=A.previousElementSibling)if(oe(A,"oui-nav-section")){T=Z(A);break}}return{el:h,slug:_,page:{id:`p${De().slice(1)}`,title:Z(B&&B.querySelector("span"))||Z(h.querySelector("h1"))||(_?_.replace(/-/g," "):`Page ${S+1}`),icon:ca(da(B))||"file",section:T,blocks:[]}}}),l={kept:new Map,slugToId:h=>(i.find(S=>S.slug===h)||{page:{}}).page.id||""};for(let h of i){let S=h.el===a?Le(a).filter(_=>!oe(_,"oui-titlebar")&&!oe(_,"oui-sidebar")):Le(h.el);h.page.blocks=S.flatMap(_=>Rr(_,l))}let c={v:2,pages:i.map(h=>h.page)},d=[];if(n){c.name=Z(n.querySelector(".oui-brand h2"))||"My app",c.subtitle=Z(n.querySelector(".oui-brand p")),c.logo=Z(n.querySelector(".oui-logo")).slice(0,2);let h=n.querySelector(".oui-user");if(c.top=h?"user":n.querySelector("[data-look]")?"look":"none",h){let S=Array.from(h.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(_=>!_.hasAttribute("data-user-look"));c.user={name:Z(h.querySelector(".oui-user-name"))||"Account",tag:Z(h.querySelector(".oui-tag")),subtitle:Z(h.querySelector('[data-field="subtitle"]')),source:U(h,"data-source"),badge:Z(h.querySelector("[data-badge]")),look:!!h.querySelector("[data-user-look]"),items:S.map(_=>ut({label:Z(_.querySelector("span"))||Z(_),icon:ca(da(_)),danger:oe(_,"oui-menu-item-danger"),confirm:U(_,"data-confirm"),count:Z(_.querySelector(".oui-count")).replace("+",""),countField:U(_.querySelector(".oui-count"),"data-count-field"),...cl(_,l.slugToId)}))}}}let u=e.querySelector(".oui-nav"),m=(String(a.getAttribute("class")||"").match(/\boui-mark-(tile|raised|bar|corner)\b/)||[])[1];c.mark=m||(u&&oe(u,"oui-nav-corner")?"corner":u&&oe(u,"oui-nav-raised")?"raised":u&&oe(u,"oui-nav-tile")?"tile":"bar"),c.nav=oe(a,"oui-app-single")&&i.length>1?"never":"auto";let p=e.querySelector("script[data-accent], script[data-default-accent]");p&&(c.accent=U(p,"data-accent")||U(p,"data-default-accent"),c.colours=p.hasAttribute("data-default-accent"));let x=U(e.documentElement,"lang");["en","de","fr","es","ru"].includes(x)&&(c.lang=x);let v=Array.from(e.querySelectorAll("script:not([src])")).map(h=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(h.textContent)).find(Boolean);if(v)try{c.api=v[1].startsWith('"')?JSON.parse(v[1]):v[1].slice(1,-1)}catch{}if(!c.pages.reduce((h,S)=>h+S.blocks.length,0)&&!n)return null;if(l.kept.size){let h=Array.from(l.kept).map(([S,_])=>_>1?`${S} (${_}\xD7)`:S).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${h}.`)}return{project:c,notes:d,frame:!!n}},$u=e=>{let a;try{a=JSON.parse(e)}catch(n){throw new rt(`This looks like JSON, but it can\u2019t be read: ${n.message}.`)}let o=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!o||!Array.isArray(o.pages))throw new rt('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return o},dl=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new rt("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>Nu)throw new rt("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new rt("This is not a text file: the page builder imports HTML files and JSON.");let o=a.trim();if(o[0]==="{"||o[0]==="[")return{...Ir($u(o)),kind:"json",frame:!0};if(!o.includes("<"))throw new rt("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let n=new DOMParser().parseFromString(a,"text/html"),r=n.querySelector("script#one-ui-builder"),s=[];if(r)try{return{...Ir(JSON.parse(r.textContent)),kind:"file",frame:!0}}catch(c){s.push(`The project saved in the file could not be read (${c.message}), so the pages were rebuilt from the markup.`)}let i=Mu(n);if(!i)throw new rt("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let l=Ir(i.project);return{project:l.project,notes:[...s,...i.notes,...l.notes.filter(c=>!/^Brought up to date/.test(c))],from:l.from,kind:"markup",frame:i.frame}};function Ir(e){try{return Go(e)}catch(a){throw new rt(`This is not a page builder project. ${a.message}`)}}var ul=e=>{let a=o=>(o||[]).reduce((n,r)=>n+(r.type==="html"?1:0)+Object.values(r.slots||{}).reduce((s,i)=>s+a(i),0),0);return e.pages.reduce((o,n)=>o+a(n.blocks),0)};var _e=(e,a,o=null,n="root")=>{for(let r=0;r<e.length;r+=1){let s=e[r];if(s.id===a)return{block:s,list:e,index:r,parent:o,slot:n};if(s.slots)for(let i of Object.keys(s.slots)){let l=_e(s.slots[i],a,s,i);if(l)return l}}return null},zr=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",pl=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[o,n]=a.split(":"),r=_e(e.blocks,o);return!r||!r.block.slots||!r.block.slots[n]?null:{list:r.block.slots[n],parent:r.block,slot:n}},ml=(e,a)=>e.id===a||Object.values(e.slots||{}).some(o=>o.some(n=>ml(n,a))),Ha=e=>({...e,id:De(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,o])=>[a,o.map(Ha)]))}),Br=(e,a,o,n)=>{let r=_e(e.blocks,a),s=pl(e,o);if(!r||!s||s.parent&&ml(r.block,s.parent.id))return!1;let i=n;return r.list===s.list&&r.index<i&&(i-=1),r.list.splice(r.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,r.block),!0},Fr=(e,a,o,n)=>{let r=pl(e,o);return r?(r.list.splice(n==null?r.list.length:Math.max(0,Math.min(n,r.list.length)),0,a),!0):!1};var Au=`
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
`,Tu="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",Eu=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${Tu}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${ll}</style><style>${Au}</style></head><body class="oui-app"></body></html>`,Ou=1080,Lu={desktop:null,tablet:820,phone:390},Pu=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},gl=12,jr=(e,a,o,n)=>{let r=e.elementFromPoint(a,o);if(!r||n.id&&r.closest(`[data-bid="${n.id}"]`))return null;let s=r.closest("[data-slot]");!s&&r.closest(".oui-main")&&(s=e.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let x=e.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!x)break;let v=x.getBoundingClientRect();if(o-v.top>=gl&&v.bottom-o>=gl)break;i=x,s=x.parentElement&&x.parentElement.closest("[data-slot]")}for(;s;){let x=s.dataset.slot,[v,b]=x==="@root"?[null,null]:x.split(":"),h=v&&e.querySelector(`[data-bid="${v}"]`);if(!h||Je(h.dataset.type,b,n.type))break;i=h,s=h.parentElement&&h.parentElement.closest("[data-slot]")}if(!s||s.dataset.slot==="@root"&&!Je(null,"root",n.type))return null;let l=Array.from(s.children).filter(x=>x.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=Pu(s),d=i;if(!d){let x=1/0;for(let v of l){let b=v.getBoundingClientRect(),h=Math.max(b.left-a,0,a-b.right)+4*Math.max(b.top-o,0,o-b.bottom);h<x&&(x=h,d=v)}}let u=d.getBoundingClientRect(),m=c&&o>=u.top&&o<=u.bottom,p=m?a<u.left+u.width/2:o<u.top+u.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(p?0:1),slot:s,best:d,before:p,across:m,kids:l}},Jo=(e,a)=>{let o=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){o.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),o.style.display="none";return}let n=a.best.getBoundingClientRect(),r=a.kids.indexOf(a.best),s=a.kids[a.before?r-1:r+1],i=s&&s.getBoundingClientRect(),l=o.style;if(a.across){let c=a.before?n.left:n.right,d=i&&Math.abs(i.top-n.top)<n.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${n.top}px`,width:"3px",height:`${n.height}px`})}else{let c=a.before?n.top:n.bottom,d=i&&(a.before?i.bottom<=n.top:i.top>=n.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${n.left}px`,top:`${d-1.5}px`,width:`${n.width}px`,height:"3px"})}},bl=e=>e.closest(".oui-cols-side")?"side":e.closest(".oui-cols-list")?"list":e.closest(".oui-cols-main")?"main":null,fl=(e,a,o)=>{e.querySelectorAll('[data-type="colshell"]').forEach(n=>{let r=n.dataset.bid,s=o[r]||(o[r]={view:null,panes:{}}),i=n.querySelector(":scope > .oui-cols-side"),l=i?"side":"list",c=Array.from(n.querySelectorAll(".oui-col-row.is-selected[data-opens]")).map(h=>h.dataset.opens),d=a?a.dataset.bid:null,u=d!==s.picked;s.picked=d,new Set(Array.from(n.querySelectorAll('[data-type="colpane"]')).map(h=>h.parentNode)).forEach(h=>{let S=Array.from(h.children).filter(A=>A.dataset.type==="colpane"),_=h.dataset.slot,B=a&&S.find(A=>A.contains(a));B&&u&&(s.panes[_]=B.dataset.bid);let T=S.find(A=>A.dataset.bid===s.panes[_])||S.find(A=>c.includes(A.dataset.pane))||S[0];S.forEach(A=>{A.hidden=A!==T})});let p=a&&a!==n&&n.contains(a)&&bl(a);p&&u&&(s.view=p);let x=s.view==="side"&&!i?l:s.view||l,v=n.getBoundingClientRect().width,b=v<(Number(n.dataset.narrowBelow)||768);n.dataset.narrow=b?"1":"0",n.dataset.view=b?x:"all",i&&i.classList.toggle("is-rail",!b&&v<(Number(n.dataset.railBelow)||0))})},Du=(e,a,o,n)=>{let r=a.closest('[data-type="colshell"]');if(!r)return!1;let s=o[r.dataset.bid]||(o[r.dataset.bid]={view:null,panes:{}}),i=r.dataset.narrow==="1",l=a.closest("[data-cols-back]");if(l)return s.view=l.dataset.colsBack,s.picked=n,!0;let c=a.closest(".oui-col-row");if(!c)return!1;s.picked=c.closest("[data-bid]").dataset.bid;let d=c.dataset.opens,u=d&&Array.from(r.querySelectorAll('[data-type="colpane"]')).find(p=>p.dataset.pane===d);u&&(s.panes[u.parentNode.dataset.slot]=u.dataset.bid);let m=bl(c);return i&&m!=="main"&&(s.view=m==="side"?"list":"main"),!0},Iu=({project:e,pageId:a,selected:o,device:n,drag:r,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let u=V(null),m=V(null),[p,x]=k(null),[v,b]=k({w:0,h:0}),h=V({}),S=V({}),_=V({});h.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:o},j(()=>{let $=new ResizeObserver(([O])=>b({w:O.contentRect.width,h:O.contentRect.height}));return $.observe(u.current),()=>$.disconnect()},[]);let B=$=>{let O=$.getElementById("sel-tag"),W=h.current.selected,L=W&&W!=="@app"&&$.querySelector(`[data-bid="${W}"]`);if(!O)return;if(!L){O.style.display="none";return}let G=L.getBoundingClientRect();if(!G.width&&!G.height){O.style.display="none";return}O.textContent=W==="@user"?"User menu":(ye[L.dataset.type]||{}).label||"",Object.assign(O.style,{display:"block",left:`${Math.max(0,G.left-2)}px`,top:`${Math.max(0,G.top-22)}px`})},T=()=>{let $=m.current.contentDocument,O=null,W=()=>{r.current=null,O=null,Jo($,null),$.body.classList.remove("is-dragging"),$.querySelectorAll(".is-dragged").forEach(N=>N.classList.remove("is-dragged"))};$.addEventListener("click",N=>{if(N.preventDefault(),G)return;let K=N.target.closest("[data-page-id]");if(K){h.current.onPage(K.dataset.pageId);return}let ee=N.target.closest("[data-tab-for]");if(ee){h.current.onSelect(ee.dataset.tabFor);return}if(Du($,N.target,_.current,h.current.selected)){let le=N.target.closest("[data-cols-back]"),ce=le?h.current.selected:N.target.closest("[data-bid]").dataset.bid;if(fl($,ce&&$.querySelector(`[data-bid="${ce}"]`),_.current),le)return}let pe=N.target.closest("[data-bid]");h.current.onSelect(pe?pe.dataset.bid:null)},!0),$.addEventListener("submit",N=>N.preventDefault(),!0),$.addEventListener("contextmenu",N=>{if(N.preventDefault(),L&&L.moving)return;let K=m.current.getBoundingClientRect(),ee=K.width/m.current.offsetWidth||1,pe=N.target.closest("[data-bid]");h.current.onMenu({id:pe?pe.dataset.bid:null,x:K.left+N.clientX*ee,y:K.top+N.clientY*ee})}),$.addEventListener("keydown",N=>h.current.onKey(N)),$.addEventListener("scroll",()=>B($),!0);let L=null,G=!1;$.addEventListener("dragstart",N=>N.preventDefault()),$.addEventListener("pointerdown",N=>{if(N.button!==0||N.pointerType==="touch")return;let K=N.target.closest("[data-bid]");!K||K.dataset.bid.startsWith("@")||(L={el:K,id:K.dataset.bid,type:K.dataset.type,x:N.clientX,y:N.clientY,moving:!1})}),$.addEventListener("pointermove",N=>{if(!L)return;if(!L.moving){if(Math.hypot(N.clientX-L.x,N.clientY-L.y)<6)return;L.moving=!0,r.current={id:L.id,type:L.type},h.current.onSelect(L.id),L.el.classList.add("is-dragged"),$.body.classList.add("is-dragging","is-moving");try{L.el.setPointerCapture(N.pointerId)}catch{}}let K=$.defaultView,ee=$.querySelector(".oui-main"),pe=N.clientY<40?-14:N.clientY>K.innerHeight-40?14:0;pe&&(ee&&ee.scrollHeight>ee.clientHeight?ee.scrollTop+=pe:K.scrollBy(0,pe)),O=jr($,N.clientX,N.clientY,r.current),Jo($,O)});let P=N=>{if(!L)return;let K=L;if(L=null,!K.moving)return;let ee=N.type==="pointerup"?O:null;W(),$.body.classList.remove("is-moving"),G=!0,setTimeout(()=>{G=!1},0),ee&&h.current.onDrop({id:K.id,type:K.type},ee.key,ee.index)};$.addEventListener("pointerup",P),$.addEventListener("pointercancel",P),$.addEventListener("dragover",N=>{r.current&&(O=jr($,N.clientX,N.clientY,r.current),Jo($,O),O&&(N.preventDefault(),N.dataTransfer.dropEffect=r.current.id?"move":"copy"))}),$.addEventListener("dragleave",N=>{(!N.relatedTarget||N.relatedTarget.ownerDocument!==$)&&(O=null,Jo($,null))}),$.addEventListener("drop",N=>{N.preventDefault();let K=r.current,ee=O||K&&jr($,N.clientX,N.clientY,K);W(),K&&ee&&h.current.onDrop(K,ee.key,ee.index)}),$.addEventListener("dragend",W),$.clearDrag=W,x($)};j(()=>{if(!p)return;let $=()=>{r.current&&p.body.classList.add("is-dragging")},O=()=>p.clearDrag();return document.addEventListener("dragstart",$),document.addEventListener("dragend",O),()=>{document.removeEventListener("dragstart",$),document.removeEventListener("dragend",O)}},[p]);let A=e.accent;j(()=>{if(!p)return;let $=document.documentElement,O=()=>{p.documentElement.classList.toggle("dark",$.classList.contains("dark")),p.documentElement.classList.toggle("glass",$.classList.contains("glass")),p.documentElement.setAttribute("style",$.getAttribute("style")||""),_a(A,"blue",p.documentElement)};O();let W=new MutationObserver(O);return W.observe($,{attributes:!0,attributeFilter:["class","style"]}),()=>W.disconnect()},[p,A]),j(()=>{if(!p)return;let $=p.querySelector(".oui-main"),O=$?$.scrollTop:0,W=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=Tr(e);let L=p.createElement("template");L.innerHTML=`${nl(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,L.content.querySelectorAll("meta, base").forEach(P=>P.remove()),p.body.replaceChildren(L.content);let G=p.querySelector(".oui-main");G&&(G.scrollTop=O),p.scrollingElement&&(p.scrollingElement.scrollTop=W)},[p,e,a]),j(()=>{if(!p)return;p.querySelectorAll(".is-picked").forEach(O=>O.classList.remove("is-picked"));let $=o&&p.querySelector(`[data-bid="${o}"]`);if(p.querySelectorAll("details[data-bid]").forEach(O=>{O.open=O.dataset.bid===o}),p.querySelectorAll('[data-type="tabs"]').forEach(O=>{let W=Array.from(O.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!W.length)return;let L=$&&W.find(P=>P.contains($));L&&(S.current[O.dataset.bid]=L.dataset.bid);let G=W.find(P=>P.dataset.bid===S.current[O.dataset.bid])||W[0];W.forEach(P=>{P.hidden=P!==G}),O.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(P=>P.setAttribute("aria-selected",String(P.dataset.tabFor===G.dataset.bid)))}),fl(p,$,_.current),$){$.classList.add("is-picked");let O=$.getBoundingClientRect(),W=p.defaultView;(O.bottom<0||O.top>W.innerHeight)&&$.scrollIntoView({block:"center"})}B(p)},[p,e,a,o,n,v.w]);let H=Lu[n]||Math.max(v.w,Ou),Q=v.w?Math.min(1,v.w/H):1,ae=n!=="desktop";return t("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${ae?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:Eu,sandbox:"allow-same-origin allow-scripts",onLoad:T,className:`absolute top-0 border-0 bg-transparent ${ae?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${H}px`,height:`${v.h/Q}px`,left:`${Math.max(0,(v.w-H*Q)/2)}px`,transform:`scale(${Q})`,transformOrigin:"top left"}}))},hl=Iu;var ua=({icon:e,title:a,subtitle:o,actions:n,children:r})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Re,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),o&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},o))),n&&t("div",{className:"flex items-center gap-0.5 shrink-0"},n)),t("div",{className:"p-3 space-y-3"},r)),Ru=({value:e,onChange:a,optional:o})=>{let[n,r]=k(!1),[s,i]=k(""),l=Wo.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>r(!n),"aria-expanded":n,className:`${Ce} flex! items-center gap-2 text-left`},e?t(D,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(D,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${n?"rotate-180":""}`})),n&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Ce,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},o&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),r(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(D,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),r(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(D,{icon:c}))))))},zu=({f:e,value:a,onChange:o,pages:n})=>{let r=`insp-${e.key}`,s=e.hint&&t("p",{className:dt},e.hint);if(e.type==="toggle")return t("div",null,t(Ye,{size:"sm",checked:!!a,onChange:o},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:r,rows:e.rows||3,spellcheck:!e.mono,className:`${Ce} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>o(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...n.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:r,className:Ce,value:a??"",onChange:c=>o(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t(Ru,{value:a,onChange:o,optional:!0}):e.type==="accent"?i=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},ht.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>o(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:Et(l)}}))):i=t("input",{id:r,className:Ce,value:a??"",placeholder:e.placeholder,onInput:l=>o(l.currentTarget.value)});return t("div",null,t("label",{className:xe,htmlFor:e.type==="icon"||e.type==="accent"?void 0:r},e.label),i,s)},Gt=({fields:e,values:a,onChange:o,pages:n})=>e.filter(r=>!r.show||r.show(a)).map(r=>t(zu,{key:r.key,f:r,value:a[r.key],onChange:s=>o(r.key,s),pages:n})),vl=({block:e,pages:a,onProp:o,onParent:n,onUp:r,onDown:s,onCopy:i,onDelete:l})=>{let c=ye[e.type],d=c.fields.filter(m=>m.group!=="backend"),u=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(w,null,t(ua,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(w,null,n&&t(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Pick what holds it"),t(F,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:r},"Move up (Alt+\u2191)"),t(F,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(Gt,{fields:d,values:e.props,onChange:o,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&t(ua,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(Gt,{fields:u,values:e.props,onChange:o,pages:a})))},xl=({project:e,page:a,onPage:o,onLeft:n,onRight:r,onCopy:s,onDelete:i})=>t(ua,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Ar(e)[a.id]}`,actions:t(w,null,t(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:n},"Earlier in the page list"),t(F,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:r},"Later in the page list"),t(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(Gt,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:o})),Ur=({project:e,onApp:a,onUser:o,onRestart:n})=>t(ua,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(Gt,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Selected page and row marked by",type:"select",options:[["tile","Filled tile: a raised row, its icon filled in its colour"],["raised","Raised: a raised row with a bar down its left edge"],["bar","Left bar: a card-coloured row with a bar"],["corner","A corner in the colour"]],hint:"The page list and the rows of the columns alike."},{key:"lang",label:"Language of its own words",type:"select",options:Xi,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,s)=>a(r,r==="logo"?s.slice(0,2):s)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(F,{variant:"secondary",size:"xs",icon:"user",onClick:o},"The user menu"),t(F,{variant:"secondary",size:"xs",icon:"rollback",onClick:n},"Start again from the sample"))),Bu=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],Fu=({items:e,pages:a,onItems:o,onAdd:n})=>{let[r,s]=k(null);return t("div",{className:"space-y-1.5"},e.map((i,l)=>t("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":r===i.id,onClick:()=>s(r===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?t(D,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},i.label||"Entry")),t(F,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>o(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(F,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>o(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>o(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),r===i.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(Gt,{fields:Bu,values:i,pages:a,onChange:(c,d)=>o(u=>{u[l][c]=d},`entry:${i.id}:${c}`)})))),t(F,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(n())},"Entry"))},yl=({project:e,onUser:a,onItems:o,onAdd:n,onApp:r})=>{let s=e.user;return t(w,null,t(ua,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(F,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:r},"The app\u2019s settings")},t(Gt,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),t("div",null,t("span",{className:xe},"Entries"),t(Fu,{items:s.items||[],pages:e.pages,onItems:o,onAdd:n}))),t(ua,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(Gt,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var _l="oneui_builder",ju=100,Uu=()=>{try{let e=JSON.parse(localStorage.getItem(_l));if(e&&Array.isArray(e.pages)&&e.pages.length)return Go(e).project}catch{}return Sr()},Hr=e=>JSON.parse(JSON.stringify(e)),qr=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Vr=(e,a,o="text/html")=>{let n=URL.createObjectURL(new Blob([a],{type:o})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},wl=e=>{let a=E(e);if(e==="form"&&(a.slots.body=[E("input")]),e==="tabs"){let o=E("tab",{label:"Overview",icon:"main"});o.slots.body=[E("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[o,E("tab",{label:"Details",icon:"list"})]}return a},Hu=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),_r.map(o=>t("div",{key:o},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},o),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(ye).filter(([,n])=>n.group===o).map(([n,r])=>t("button",{key:n,type:"button",draggable:!0,title:r.hint||r.label,onDragStart:s=>{e.current={type:n},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",n)},onDragEnd:()=>{e.current=null},onClick:()=>a(n),className:`${ze} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(D,{icon:r.icon,size:18}),t("span",{className:"max-w-full truncate"},r.label))))))),Wu=({open:e,onClose:a,project:o,pageId:n})=>{let[r,s]=k("app"),[i,l]=k("inline"),c=ka(()=>e?r==="app"?Vo(o,{inline:i==="inline"}):r==="project"?`${JSON.stringify(o,null,2)}
`:rl(o,n):"",[e,r,i,o,n]),d=o.pages.find(u=>u.id===n);return t(Oe,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(w,null,t(F,{variant:"secondary",icon:"close",onClick:a},"Close"),t(F,{variant:"secondary",icon:"copy",onClick:async()=>ge(await Mo(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),r==="app"&&t(F,{icon:"download",onClick:()=>Vr(qr(o),c)},"Download"),r==="project"&&t(F,{icon:"download",onClick:()=>Vr(qr(o).replace(/\.html$/,".json"),c,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(tt,{value:r,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),r==="app"&&t(tt,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},r==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":r==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(w,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},qu=({open:e,onClose:a,onAdd:o})=>{let[n,r]=k("blank"),[s,i]=k("");j(()=>{e&&(r("blank"),i(""))},[e]);let l=()=>o(n,s.trim()||la[n].page.title);return t(Oe,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:xe,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Ce,value:s,placeholder:la[n].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:xe},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(la).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>r(c),"aria-pressed":n===c,className:`${ze} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${n===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(D,{icon:d.icon,size:20,className:n===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Vu=({open:e,onClose:a,onImport:o})=>{let[n,r]=k(""),[s,i]=k(""),[l,c]=k(""),[d,u]=k(!1),m=V(null);j(()=>{e||(r(""),i(""),c(""),u(!1))},[e]);let p=async v=>{if(v){if(c(""),v.size>20*1024*1024){c(`${v.name} is too large to be a page (more than 20 MB).`);return}try{r(await v.text()),i(v.name)}catch(b){c(`${v.name} could not be read: ${b.message}`)}}};return t(Oe,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>c(o(n,s||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},s||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:v=>{p(v.currentTarget.files[0]),v.currentTarget.value=""}}),t("div",null,t("label",{className:xe,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Ce} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:n,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:v=>{r(v.currentTarget.value),i(""),c("")},onDragOver:v=>{v.dataTransfer.types.includes("Files")&&(v.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:v=>{v.dataTransfer.files.length&&(v.preventDefault(),u(!1),p(v.dataTransfer.files[0]))}})),l&&t(It,{tone:"error"},l)))},Fe=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),Gu=({open:e,onClose:a})=>t(Oe,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Fe,null,"https://api.example.com"),". It is ",t(Fe,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Fe,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Fe,null,"/api/stats")," and field ",t(Fe,null,"orders.today")," shows ",t(Fe,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Fe,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(Fe,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Fe,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(Fe,null,"/api/me"),", answering ",t(Fe,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(Fe,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Fe,null,"data-")," attribute on its element, and the script explains itself."))),kl=(e,a,o,n="auto")=>{let r=Je(null,"root",a)?{key:"@root",index:null}:null,s=o&&o!=="@app"&&_e(e.blocks,o);if(!s)return r;if(n!=="after"){let l=ye[s.block.type],d=(l.slots?Object.keys(l.slots).sort((u,m)=>+!!l.slots[u].optional-+!!l.slots[m].optional):[]).find(u=>Je(s.block.type,u,a));if(d)return{key:`${s.block.id}:${d}`,index:null};if(n==="inside")return null}let i=s;for(;i&&!Je(i.parent&&i.parent.type,i.slot,a);)i=i.parent?_e(e.blocks,i.parent.id):null;return i?{key:zr(i),index:i.index+1}:r},Wr=(e,a=()=>!0)=>_r.map(o=>({label:o,items:Object.entries(ye).filter(([n,r])=>r.group===o&&a(n)).map(([n,r])=>({label:r.label,icon:r.icon,onClick:()=>e(n)}))})).filter(o=>o.items.length),Ku=({theme:e,onExit:a})=>{let[o,n]=k(Uu),[r,s]=k(()=>o.pages[0].id),[i,l]=k(null),[c,d]=k("desktop"),[u,m]=k(null),[p,x]=k(null),[v,b]=k(null),h=V({past:[],future:[],key:null,at:0}),S=V(null),_=V(null),B=V(null),T=o.pages.find(y=>y.id===r)||o.pages[0];j(()=>{let y=setTimeout(()=>{try{localStorage.setItem(_l,JSON.stringify(o))}catch{}},300);return()=>clearTimeout(y)},[o]);let A=(y,I=null)=>{let R=h.current,Y=Date.now();I&&I===R.key&&Y-R.at<1500||(R.past.push(JSON.stringify(o)),R.past.length>ju&&R.past.shift()),R.future=[],R.key=I,R.at=Y;let se=Hr(o);y(se,se.pages.find(ie=>ie.id===T.id)||se.pages[0]),n(se)},H=y=>{let I=JSON.parse(y);n(I),I.pages.some(R=>R.id===r)||s(I.pages[0].id),i&&!i.startsWith("@")&&!I.pages.some(R=>_e(R.blocks,i))&&l(null)},Q=()=>{let y=h.current;y.past.length&&(y.future.push(JSON.stringify(o)),y.key=null,H(y.past.pop()))},ae=()=>{let y=h.current;y.future.length&&(y.past.push(JSON.stringify(o)),y.key=null,H(y.future.pop()))},$=i&&i!=="@app"?_e(T.blocks,i):null,O=(y,I,R)=>{let Y=!1;if(!kl(T,y.type,I,R)){ge(y.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${ye[y.type].label} can\u2019t go there.`,"info");return}A((se,ie)=>{let we=kl(ie,y.type,I,R);we&&(Y=Fr(ie,y,we.key,we.index))}),Y&&l(y.id)},W=(y,I=i,R="auto")=>O(wl(y),I,R),L=(y,I,R)=>{if(y.id)A((Y,se)=>Br(se,y.id,I,R)),l(y.id);else{let Y=wl(y.type);A((se,ie)=>Fr(ie,Y,I,R)),l(Y.id)}},G=(y,I)=>A((R,Y)=>{_e(Y.blocks,i).block.props[y]=I},`${i}:${y}`),P=(y,I=i)=>{let R=I&&_e(T.blocks,I);if(!R)return;let Y=R.index+y;if(Y>=0&&Y<R.list.length){A((ie,we)=>{let $e=_e(we.blocks,I);$e.list.splice($e.index,1),$e.list.splice(Y,0,$e.block)});return}if(!R.parent)return;let se=_e(T.blocks,R.parent.id);Je(se.parent?se.parent.type:null,se.slot,R.block.type)&&A((ie,we)=>{Br(we,I,zr(se),se.index+(y>0?1:0))})},N=(y=i)=>{let I=y&&_e(T.blocks,y);if(!I)return;let R=Ha(I.block);A((Y,se)=>{let ie=_e(se.blocks,y);ie.list.splice(ie.index+1,0,R)}),l(R.id)},K=(y=i)=>{let I=y&&_e(T.blocks,y);if(!I)return;let R=I.list[I.index+1]||I.list[I.index-1]||I.parent;A((Y,se)=>{let ie=_e(se.blocks,y);ie.list.splice(ie.index,1)}),l(R?R.id:null)},ee=(y=i)=>{let I=y&&_e(T.blocks,y);I&&(_.current=Hr(I.block))},pe=(y=i)=>{ee(y),K(y)},le=(y=i,I="after")=>{_.current&&O(Ha(_.current),y,I)},ce=(y,I)=>A((R,Y)=>{Y[y]=I},`page:${T.id}:${y}`),he=(y,I)=>A(R=>{R[y]=I},`app:${y}`),Ie=(y,I)=>A(R=>{R.user[y]=I},`user:${y}`),je=(y,I=null)=>A(R=>{y(R.user.items)},I),Pe=()=>{let y=ut({label:"New entry",icon:"file",page:T.id});return je(I=>{let R=I.findIndex(Y=>Y.danger);I.splice(R<0?I.length:R,0,y)}),l("@user"),y.id},pt=(y,I)=>{let R=Ua(y,I);A(Y=>{Y.pages.splice(Y.pages.findIndex(se=>se.id===T.id)+1,0,R)}),s(R.id),l(null),m(null)},ga=y=>A(I=>{let R=I.pages.findIndex(se=>se.id===T.id),Y=R+y;Y<0||Y>=I.pages.length||I.pages.splice(Y,0,I.pages.splice(R,1)[0])}),fa=()=>{let y={...Hr(T),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${T.title} (copy)`};y.blocks=y.blocks.map(Ha),A(I=>{I.pages.splice(I.pages.findIndex(R=>R.id===T.id)+1,0,y)}),s(y.id),l(null)},Kt=()=>{let y=o.pages.findIndex(R=>R.id===T.id),I=o.pages[y+1]||o.pages[y-1];A(R=>{R.pages=R.pages.filter(Y=>Y.id!==T.id)}),s(I.id),l(null),m(null),ge(`\u201C${T.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},Ge=y=>{A(I=>{Object.keys(I).forEach(R=>delete I[R]),Object.assign(I,y)}),s(y.pages[0].id),l(null)},Yt=()=>{Ge(Sr()),m(null)},_t=()=>{let y=window.open("","_blank");if(!y){ge("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}y.opener=null;let I=y.document;I.title=`${o.name||"My app"} (preview)`;let R=I.createElement("style");R.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",I.head.appendChild(R);let Y=I.createElement("iframe");Y.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),Y.setAttribute("title",o.name||"My app"),Y.srcdoc=Vo(o),I.body.appendChild(Y)},Nt=()=>Vr(qr(o),Vo(o)),qa=(y,I)=>{let R;try{R=dl(y)}catch($e){return $e.message||String($e)}R.frame?Ge(R.project):(A($e=>{$e.pages.push(...R.project.pages)}),s(R.project.pages[0].id),l(null)),m(null);let Y=R.project.pages.length,se=`${Y} page${Y===1?"":"s"}`;ge(R.frame?`Imported ${I}: ${se}.`:`Imported ${I}: ${se} added.`);let ie=[...R.notes],we=ul(R.project);return we&&ie.push(`It has HTML of its own in ${we===1?"one place":`${we} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),x(ie.length?{tone:R.kind==="markup"||we?"warning":"info",title:`What happened to ${I}`,lines:ie}:null),""},Zo=({id:y,x:I,y:R})=>{let Y=!!_.current,se=Y&&_.current.type;if(y==="@user"){l("@user"),b({x:I,y:R,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:Pe},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(y==="@app"){l("@app"),b({x:I,y:R,title:o.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:_t},{label:"Download",icon:"download",onClick:Nt}]});return}let ie=y&&_e(T.blocks,y);if(!ie){l(null),b({x:I,y:R,title:T.title,items:[{label:"Add",icon:"plus",items:Wr(st=>W(st,null))},{label:"Paste",icon:"download",disabled:!Y,onClick:()=>le(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!h.current.past.length,onClick:Q},{label:"Redo",icon:"refresh",disabled:!h.current.future.length,onClick:ae}]});return}l(y);let we=ye[ie.block.type],$e=!!we.slots,St=st=>$e&&Object.keys(we.slots).some(Va=>Je(ie.block.type,Va,st));b({x:I,y:R,title:we.label,items:[{label:"Add after it",icon:"plus",items:Wr(st=>W(st,y,"after"))},$e&&{label:"Add inside it",icon:"layers",items:Wr(st=>W(st,y,"inside"),St)},"separator",{label:"Cut",icon:"swap",onClick:()=>pe(y)},{label:"Copy",icon:"copy",onClick:()=>ee(y)},{label:"Paste after it",icon:"download",disabled:!Y,onClick:()=>le(y,"after")},$e&&{label:"Paste inside it",icon:"download",disabled:!Y||!St(se),onClick:()=>le(y,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>N(y)},"separator",{label:"Move up",icon:"arrowUp",disabled:ie.index===0,onClick:()=>P(-1,y)},{label:"Move down",icon:"arrowDown",disabled:ie.index===ie.list.length-1,onClick:()=>P(1,y)},ie.parent&&{label:`Pick the ${ye[ie.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(ie.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>K(y)}]})},mt=V(null);mt.current=y=>{let I=y.target;if(u||v||I&&I.closest&&I.closest('input, textarea, select, [contenteditable="true"]'))return;let R=y.ctrlKey||y.metaKey,Y=y.key.toLowerCase();R&&Y==="z"?(y.preventDefault(),y.shiftKey?ae():Q()):R&&Y==="y"?(y.preventDefault(),ae()):R&&Y==="d"&&$?(y.preventDefault(),N()):R&&Y==="c"&&$?(y.preventDefault(),ee()):R&&Y==="x"&&$?(y.preventDefault(),pe()):R&&Y==="v"&&_.current?(y.preventDefault(),le()):(y.key==="Delete"||y.key==="Backspace")&&$?(y.preventDefault(),K()):y.altKey&&y.key==="ArrowUp"&&$?(y.preventDefault(),P(-1)):y.altKey&&y.key==="ArrowDown"&&$?(y.preventDefault(),P(1)):y.key==="Escape"&&l(null)},j(()=>{let y=I=>mt.current(I);return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[]);let ba=h.current;return t("div",{ref:B,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(F,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(D,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:Q,disabled:!ba.past.length},"Undo (Ctrl+Z)"),t(F,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:ae,disabled:!ba.future.length},"Redo (Ctrl+Y)"),t(F,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(F,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(F,{variant:"outline",icon:"external",onClick:_t},"Preview"),t(F,{icon:"download",onClick:Nt},"Download"),t(F,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(ea,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(tt,{value:T.id,onChange:y=>{s(y),l(null)},items:o.pages.map(y=>({id:y.id,label:y.title||"Untitled"}))}),t(F,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(tt,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&t(It,{tone:p.tone,title:p.title,onClose:()=>x(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(y=>t("li",{key:y},y)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(Hu,{drag:S,onAdd:y=>W(y)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(hl,{project:o,pageId:T.id,selected:i,device:c,drag:S,onSelect:l,onPage:y=>{s(y),l(null)},onDrop:L,onKey:y=>mt.current(y),onMenu:Zo})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},$?t(vl,{block:$.block,pages:o.pages,onProp:G,onParent:$.parent?()=>l($.parent.id):null,onUp:()=>P(-1),onDown:()=>P(1),onCopy:()=>N(),onDelete:()=>K()}):i==="@user"&&o.top==="user"?t(yl,{project:o,onUser:Ie,onItems:je,onAdd:Pe,onApp:()=>l("@app")}):t(w,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(Ur,{project:o,onApp:he,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(xl,{project:o,page:T,onPage:ce,onLeft:()=>ga(-1),onRight:()=>ga(1),onCopy:fa,onDelete:()=>m("delete-page")}),i!=="@app"&&t(Ur,{project:o,onApp:he,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(Dt,{menu:v,onClose:()=>b(null)}),t(Wu,{open:u==="code",onClose:()=>m(null),project:o,pageId:T.id}),t(qu,{open:u==="page",onClose:()=>m(null),onAdd:pt}),t(Gu,{open:u==="help",onClose:()=>m(null)}),t(Vu,{open:u==="import",onClose:()=>m(null),onImport:qa}),t(Oe,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${T.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:Kt,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Oe,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:Yt,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(Aa,null))},Nl=Ku;var ne=new URLSearchParams(location.search);ne.has("dark")&&Ee("darkMode",ne.get("dark")==="1");ne.has("accent")&&Ee("accentColor",ne.get("accent"));ne.has("glass")&&Ee("surfaceGlass",ne.get("glass")==="1");ne.has("wallpaper")&&Ee("wallpaper",ne.get("wallpaper"));ne.has("layout")&&Ee("uiLayout",ne.get("layout"));if(ne.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var Yu=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],Ju=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",Xu=e=>`${Math.round(e*100)}%`,Xo=({label:e,value:a,detail:o,color:n})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},Xu(a))),t(Rt,{value:a,tone:n||Ju(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},o)),Zu=()=>{let[e]=k(gr),[a]=k(()=>Do(5)),[o]=k(()=>fr(5)),[n]=k(()=>hr(5)),[r,s]=k("details"),[i,l]=Yn("overview"),[c,d]=k(!1),[u,m]=k(ne.get("help")==="1"),p=a.filter(v=>v.status!=="success").length,x=()=>{d(!0),setTimeout(()=>{d(!1),ge("Up to date.")},700)};return t("div",{className:"space-y-6"},t(et,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(Jn,{on:i,onChange:l,onRefresh:x,busy:c,every:30}),t(F,{icon:"plus"},"New task")),t(Oe,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(Xo,{label:"Progress",value:e.progress,detail:`${X(10,60)} of ${X(61,90)} tasks done`,color:"bg-blue-500"}),t(Xo,{label:"Budget used",value:e.budget,detail:`\u20AC${X(2,40)},${X(100,999)} of \u20AC${X(41,60)},000`}),t(Xo,{label:"Storage",value:e.storage,detail:`${X(2,40)} GB of 50 GB`}),t(Xo,{label:"Happiness",value:e.happiness,detail:`From ${X(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(Kn,{className:"xl:col-span-2",value:r,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},r==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Project ID",value:e.id}),t(be,{label:"Owner",value:e.owner,mono:!1}),t(be,{label:"Contact",value:Mi(e.owner)}),t(be,{label:"Office",value:e.city,mono:!1}),t(be,{label:"Started",value:e.created,mono:!1}),t(be,{label:"Version",value:pr()})):t("div",{className:"space-y-2"},a.map(v=>t("div",{key:v.name,className:`${ze} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(D,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},v.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},v.role))),t(Se,{status:v.status,label:v.statusLabel}))))),t(de,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},n.map((v,b)=>t("li",{key:b,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},v.who," ",v.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},v.ago))))))),t(de,{title:"Tasks",subtitle:`${o.filter(v=>v.done).length} of ${o.length} done`,icon:"check",actions:t(F,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,o.map(v=>t("tr",{key:v.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},v.title),t("td",{className:"text-gray-600 dark:text-gray-300"},v.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},v.due),t("td",null,t(Se,{status:v.status,label:v.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(F,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},pa=({title:e,subtitle:a,icon:o,children:n})=>t(de,{title:e,subtitle:a,icon:o},n),ma=({children:e})=>t("div",{className:`${ze} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),Qu=()=>{let[e,a]=k("status"),[o]=k(()=>br());return t(Ra,{side:"left",value:e,onChange:a,label:"Server views",actions:t(F,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${X(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${o.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(He,{label:"CPU",pct:o.cpu}),t(He,{label:"Memory",pct:o.memory}),t(He,{label:"Storage",pct:o.storage})),e==="storage"&&t("div",{className:"space-y-3"},o.volumes.map(n=>t("div",{key:n.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,n.name),t("span",null,n.pct,"%")),t(Rt,{value:n.pct/100,tone:n.pct>=90?"bg-red-500":n.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(ma,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(yt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${X(10,99)}`,mono:!0}]})),t(ma,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(yt,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(ma,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(Se,{status:"error",label:"Storage"})),t(ma,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(Se,{status:"warning",label:"Network"}))))},ep=()=>{let[e,a]=k(!0),[o,n]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(Ye,{checked:e,onChange:a},"Email me when a task is done"),t(Ye,{checked:o,onChange:n},"Show finished tasks"))},tp=()=>{let[e,a]=k("overview"),[o]=k(gr),[n]=k(()=>fr(4)),[r]=k(()=>Do(3)),s=n.filter(i=>!i.done).length;return t(Ra,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:o.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${n.length-s} of ${n.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${r.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Owner",value:o.owner,mono:!1}),t(be,{label:"Project ID",value:o.id}),t(be,{label:"Office",value:o.city,mono:!1}),t(be,{label:"Started",value:o.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(o.progress*100),"%")),t(Rt,{value:o.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},n.map(i=>t(ma,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(Se,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},r.map(i=>t(ma,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(Se,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(ep,null))},ap={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},op=()=>{let[e,a]=k("activity"),[o,n]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[r]=k(()=>hr(4)),[s]=k(()=>X(3,30)),i=ap[e],l=i.find(c=>c.id===o[e])||i[0];return t("div",{className:"space-y-4"},t(So,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(Ra,{side:"left",value:l.id,onChange:c=>n({...o,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},r.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},Gr=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),np=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(et,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(pa,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(F,{icon:"check"},"Primary"),t(F,{variant:"secondary",icon:"edit"},"Secondary"),t(F,{variant:"outline",icon:"plus"},"Outline"),t(F,{variant:"ghost",icon:"more"},"Ghost"),t(F,{variant:"success",icon:"success"},"Success"),t(F,{variant:"warning",icon:"warning"},"Warning"),t(F,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{size:"xs",icon:"plus"},"Extra small"),t(F,{size:"sm",icon:"plus"},"Small"),t(F,{size:"md",icon:"plus"},"Medium"),t(F,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{icon:"download"},"Download"),t(F,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(F,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(F,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(F,{disabled:!0,icon:"ban"},"Disabled")))),t(pa,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(Se,{status:"success",label:"Done"}),t(Se,{status:"warning",label:"Waiting"}),t(Se,{status:"error",label:"Overdue"}),t(Se,{status:"info",label:`v${pr()}`}),t(Se,{label:"Archived"}))),t(pa,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(yt,{items:[{label:`${X(3,9)} online`,status:"success"},{label:`${X(1,3)} away`,status:"warning"},{label:`${X(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(yt,{joined:!0,items:[{label:`${X(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(yt,{joined:!0,items:[{label:`${(We()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${X(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(yt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(pa,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(He,{label:"Storage",pct:X(20,60)}),t(He,{label:"Budget",pct:X(72,88)}),t(He,{label:"Seats",pct:X(91,99)}),t(He,{label:"Not measured",pct:null}),t(He,{label:"Cores given",pct:X(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(pa,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(tt,{value:e,onChange:a,items:[{id:"all",label:"All",count:X(20,90)},{id:"open",label:"Open",count:X(3,20)},{id:"done",label:"Done",count:X(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(pa,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Re,{icon:"user"}),t(Re,{icon:"success",tone:"text-green-600"}),t(Re,{icon:"warning",tone:"text-amber-500"}),t(Re,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(be,{label:"Order",value:Lo("ORD")}),t(be,{label:"Customer",value:at(),mono:!1}),t(be,{label:"City",value:ur(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(Gr,null,"SideTabs on the left, with a count"),t(Qu,null)),t("div",{className:"space-y-2"},t(Gr,null,"Large SideTabs on the right, the names down the tabs"),t(tp,null))),t("div",{className:"space-y-2"},t(Gr,null,"PageTabs, with SideTabs as their subtabs"),t(op,null)))},rp=()=>{let[e,a]=k(()=>Ai(4)),[o,n]=k(at),[r,s]=k(!0),[i]=k(()=>Do(4)),[l,c]=k(()=>[0,2]),[d,u]=k("mentions"),[m,p]=Tn(),[x,v]=k("08:30"),[b,h]=k(""),[S,_]=k(45),[B,T]=k(2.4),[A,H]=k("normal"),[Q,ae]=k("15");return j(()=>{if(ne.get("open")!=="time")return;let $=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout($)},[]),t("div",{className:"space-y-6"},t(et,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:xe},"Display name"),t("input",{className:Ce,value:o,onInput:$=>n($.currentTarget.value)}),t("p",{className:dt},"This is how others see you.")),t("div",null,t("label",{className:xe},"Reminder"),t("select",{className:Ce},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(It,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(F,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),t(F,{icon:"check",onClick:()=>p(o.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(de,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:xe},"Starts at"),t(To,{value:x,onChange:v,label:"Starts at"}),t("p",{className:dt},"In steps of 5 minutes.")),t("div",null,t("label",{className:xe},"Ends at"),t(To,{value:b,onChange:h,step:15,start:"17:00",label:"Ends at"}),t("p",{className:dt},"In steps of 15 minutes, starting at 17:00.")))),t(de,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map(($,O)=>t("div",{key:$.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},$.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},$.hint)),t(Ye,{label:$.name,checked:$.on,onChange:W=>a(e.map((L,G)=>G===O?{...L,on:W}:L))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(Ye,{checked:r,onChange:s},"Compact rows"),t(Ye,{size:"sm",checked:!r,onChange:$=>s(!$)},"Small, for a toolbar")))),t(de,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:xe},"Volume"),t(za,{value:S,onInput:_,format:$=>`${$} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:xe},"Highest clock"),t(za,{value:B,min:.8,max:5.2,step:.1,onInput:T,format:$=>`${$.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:dt},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:xe},"Notify me from"),t(Co,{"aria-label":"Notify me from",value:A,onChange:H,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:xe},"Lock name"),t("input",{className:Ce,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:xe},"Lock after (minutes)"),t(Co,{"aria-label":"Lock after",value:Q,onChange:ae,items:["1","5","10","15","30","60","120"].map($=>({id:$,label:`${$} min`}))}))),t("p",{className:dt},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(de,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:xe},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map(($,O)=>t("label",{key:$.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(O),onChange:W=>c(W.currentTarget.checked?[...l,O]:l.filter(L=>L!==O))}),$.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:xe},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([$,O])=>t("label",{key:$,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===$,onChange:()=>u($)}),O)))))),t(de,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t($o,{label:"Share link:",value:`https://example.com/share/${mr().slice(0,10)}`}),t($o,{label:"Sample key:",value:mr()})))))},sp=["Design","Finance","Marketing","Archive"],ip=(e,a,o)=>[{label:"Open",icon:"external",onClick:()=>ge(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>o(a.includes(e.name)?a.filter(n=>n!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:sp.map(n=>({label:n,onClick:()=>ge(`Moved ${e.name} to ${n}.`)}))},{label:"Copy link",icon:"link",onClick:()=>ge("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>ge(`${e.name} was deleted.`)}],lp=()=>{let[e]=k(Ti);return j(()=>{let a=ne.get("media");if(!a)return;let o=e.findIndex(n=>n.kind===a);o>=0&&bo(e,o)},[]),t(de,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,o)=>t("button",{key:a.name,type:"button",onClick:()=>bo(e,o),className:`${ze} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(D,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},cp=()=>{let[e]=k(()=>Fa(7)),[a,o]=k([]),[n,r]=k(ne.get("media")?"media":"files");return j(()=>{if(ne.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(et,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(So,{value:n,onChange:r,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),n==="media"?t(lp,null):t(de,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(F,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(Se,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t(No,{items:ip(s,a,o),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(de,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(er,{message:"Loading files\u2026",size:10,className:"py-6"})),t(de,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(Eo,{icon:"file"},"No files in this folder yet."))))},Kr=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],dp=({p:e,startOpen:a,onContextMenu:o})=>{let n=V(null);return j(()=>{if(!a)return;let r=setTimeout(()=>{n.current?.querySelector("button[aria-haspopup]")?.click(),ne.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(r)},[]),t(de,{onContextMenu:o},t("div",{className:"flex items-start justify-between gap-3",ref:n},t("div",{className:"flex items-center gap-3 min-w-0"},t(Re,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(No,{items:Kr,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(Rt,{value:e.done/e.total})),t("div",{className:"mt-3"},t(Se,{status:e.status,label:e.statusLabel})))},up=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],pp=()=>{let[e]=k(()=>$i(6)),[a,o]=k(()=>ne.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:Kr}:null),n=(s,i)=>{s.preventDefault(),s.stopPropagation(),o({x:s.clientX,y:s.clientY,title:i.name,items:Kr})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),o({x:s.clientX,y:s.clientY,items:up}))}},t(et,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(dp,{key:s.name,p:s,startOpen:i===1&&ne.get("menu")==="1",onContextMenu:l=>n(l,s)}))),t(Dt,{menu:a,onClose:()=>o(null)}))},mp=()=>{let[e,a]=k(ne.get("widget")==="1"),[o,n]=k(null);return sr(async()=>{e&&n(r=>br(r))},2e3,e,e),t(ar,{title:"Host",open:e,onOpenChange:a,loading:!o,badge:o&&{text:`${o.temp}\xB0C`,title:"CPU package"},rings:o?[{label:"CPU",pct:o.cpu},{label:"Memory",pct:o.memory},{label:"Storage",pct:o.storage}]:[],rates:o?[{label:"Network",items:[{key:"\u2193",value:o.rx,tone:"bg-blue-500"},{key:"\u2191",value:o.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:o.read,tone:"bg-green-500"},{key:"Write",value:o.write,tone:"bg-amber-500"}]}]:[],bars:o?o.volumes.map(r=>({label:r.name,pct:r.pct,detail:`${tr(r.free)} free`})):[]})},gp=e=>{let a=Date.now();return async()=>{let o=Date.now()-a;return o<3e3||e!=="shutdown"&&o>9e3}},fp=({initial:e})=>{let[a,o]=k(e),[n,r]=k(()=>ne.get("restart")?ne.get("restart"):null),[s,i]=k(["info","success","warning","error"]),l=`Project ${dr()}`,c=Fa(1)[0].name,[d]=k(()=>Fa(9).concat(Fa(9)).map((m,p)=>`${p+1}. ${m.name}`));j(()=>{if(ne.get("toast")!=="1")return;let m=setTimeout(()=>ge(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${at()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${X(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(et,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(de,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(F,{variant:"secondary",icon:"expand",onClick:()=>o("info")},"Open a dialog"),t(F,{variant:"danger",icon:"trash",onClick:()=>o("confirm")},"Ask to confirm"),t(F,{variant:"success",icon:"success",onClick:()=>o("success")},"Show success"),t(F,{variant:"secondary",icon:"list",onClick:()=>o("list")},"A dialog with a list"))),t(de,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(F,{icon:"check",onClick:()=>ge("Saved.")},"Save"),t(F,{variant:"secondary",icon:"info",onClick:()=>ge(`${X(2,9)} files synced.`,"info")},"A neutral note"))),t(de,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(F,{variant:"secondary",icon:"refresh",onClick:()=>o("restart")},"Restart the server"),t(F,{variant:"danger",icon:"power",onClick:()=>o("shutdown")},"Shut down"))),t(de,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(It,{key:m,tone:m,onClose:()=>i(s.filter(p=>p!==m))},u[m])),!s.length&&t(F,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(de,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(be,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(be,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(be,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(be,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(be,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(be,{label:"no state",value:"A reading that is fine",mono:!1}))),t(Oe,{isOpen:a==="info",onClose:()=>o(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(be,{label:"Owner",value:at(),mono:!1}),t(be,{label:"Project ID",value:Lo("PRJ",4)}))),t(Oe,{isOpen:a==="confirm",onClose:()=>o(null),title:"Delete this file?",size:"sm",onConfirm:()=>o("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(Oe,{isOpen:a==="list",onClose:()=>o(null),title:"Pick a file",onConfirm:()=>{o(null),ge("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${ze} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Oe,{isOpen:a==="restart"||a==="shutdown",onClose:()=>o(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{r(a),o(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),n&&t(Gn,{kind:n,check:gp(n),onBack:()=>{r(null),ge("The server is back.")}}),t(Oe,{isOpen:a==="success",onClose:()=>o(null),type:"success",title:"Done",message:"The file was deleted."}))},bp=()=>t("div",{className:"space-y-6"},t(et,{icon:"layers",title:"Icons",subtitle:`${Object.keys(ct).length} line icons, by name: <Icon icon="refresh" />`}),t(de,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(ct).map(e=>t("div",{key:e,className:`${ze} flex flex-col items-center gap-1.5 py-3 px-1`},t(D,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),hp=()=>t("div",{className:"space-y-6"},t(et,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(de,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(de,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(Pt,null))),vp={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(Rt,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},Sl=()=>{},xp=()=>t(de,null,t(Eo,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(F,{icon:"maximize",onClick:()=>Sl()},"Open the page builder"))),Wa={overview:Zu,components:np,forms:rp,tables:cp,menus:pp,dialogs:fp,icons:bp,builder:xp,about:hp},yp=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),wp=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),kp=e=>{let a=Wa[e];return a?t(a,null):null},_p=()=>{let e=or(),a=nr(),o=rr(),n=V(null);j(()=>{let d=(ne.get("windows")||"").split(",").filter(m=>Wa[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>n.current?.(m))},50);return()=>clearTimeout(u)},[]),Wn();let[r,s]=k(ne.get("page")==="builder");Sl=()=>s(!0);let[i,l]=k(Wa[ne.get("page")]&&ne.get("page")!=="builder"?ne.get("page"):"overview"),c=Wa[i];return j(()=>{let d=ne.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),r?t(Nl,{theme:e,onExit:()=>s(!1)}):t(Vn,{logo:yp,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${lr}`,theme:e,wallpaper:a,layout:o,renderPage:kp,desktop:{logo:wp,openRef:n,initialApp:ne.has("windows")?null:i},account:ne.get("account")==="0"?void 0:vp,nav:Yu,active:i,onSelect:d=>{d==="builder"&&o.current!=="desktop"?s(!0):Wa[d]&&l(d)}},t(c,{initial:ne.get("modal")}),ne.get("widget")!=="0"&&t(mp,null))};$t(t(_p,null),document.getElementById("app"));})();
