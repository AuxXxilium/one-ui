(()=>{var Za,te,Zr,ml,pt,Jr,Qr,es,Zn,Ga,ga,ts,ao,Qn,eo,as,Ja={},Ya=[],gl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,fa=Array.isArray;function rt(e,a){for(var n in a)e[n]=a[n];return e}function no(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,n){var o,r,i,s={};for(i in a)i=="key"?o=a[i]:i=="ref"?r=a[i]:s[i]=a[i];if(arguments.length>2&&(s.children=arguments.length>3?Za.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)s[i]===void 0&&(s[i]=e.defaultProps[i]);return Ka(e,s,o,r,null)}function Ka(e,a,n,o,r){var i={type:e,props:a,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Zr,__i:-1,__u:0};return r==null&&te.vnode!=null&&te.vnode(i),i}function w(e){return e.children}function Ge(e,a){this.props=e,this.context=a}function Nt(e,a){if(a==null)return e.__?Nt(e.__,e.__i+1):null;for(var n;a<e.__k.length;a++)if((n=e.__k[a])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Nt(e):null}function fl(e){if(e.__P&&e.__d){var a=e.__v,n=a.__e,o=[],r=[],i=rt({},a);i.__v=a.__v+1,te.vnode&&te.vnode(i),oo(e.__P,i,a,e.__n,e.__P.namespaceURI,32&a.__u?[n]:null,o,n??Nt(a),!!(32&a.__u),r),i.__v=a.__v,i.__.__k[i.__i]=i,is(o,i,r),a.__e=a.__=null,i.__e!=n&&ns(i)}}function ns(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),ns(e)}function to(e){(!e.__d&&(e.__d=!0)&&pt.push(e)&&!Xa.__r++||Jr!=te.debounceRendering)&&((Jr=te.debounceRendering)||Qr)(Xa)}function Xa(){try{for(var e,a=1;pt.length;)pt.length>a&&pt.sort(es),e=pt.shift(),a=pt.length,fl(e)}finally{pt.length=Xa.__r=0}}function os(e,a,n,o,r,i,s,c,l,d,u){var m,p,h,b,f,x,_=o&&o.__k||Ya,$=a.length;for(l=bl(n,a,_,l,$),m=0;m<$;m++)(h=n.__k[m])!=null&&(p=h.__i!=-1&&_[h.__i]||Ja,h.__i=m,x=oo(e,h,p,r,i,s,c,l,d,u),b=h.__e,h.ref&&p.ref!=h.ref&&(p.ref&&ro(p.ref,null,h),u.push(h.ref,h.__c||b,h)),f==null&&b!=null&&(f=b),4&h.__u?(l=rs(h,l,e),p.__e&&(p.__e=null)):typeof h.type=="function"&&x!==void 0?l=x:b&&(l=b.nextSibling),h.__u&=-7);return n.__e=f,l}function bl(e,a,n,o,r){var i,s,c,l,d,u=n.length,m=u,p=0;for(e.__k=new Array(r),i=0;i<r;i++)(s=a[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=Ka(null,s,null,null,null):fa(s)?s=e.__k[i]=Ka(w,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=Ka(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,l=i+p,s.__=e,s.__b=e.__b+1,c=null,(d=s.__i=hl(s,n,l,m))!=-1&&(m--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(r>u?p--:r<u&&p++),typeof s.type!="function"&&(s.__u|=4)):d!=l&&(d==l-1?p--:d==l+1?p++:(d>l?p--:p++,s.__u|=4))):e.__k[i]=null;if(m)for(i=0;i<u;i++)(c=n[i])!=null&&!(2&c.__u)&&(c.__e==o&&(o=Nt(c)),cs(c,c));return o}function rs(e,a,n){var o,r;if(typeof e.type=="function"){for(o=e.__k,r=0;o&&r<o.length;r++)o[r]&&(o[r].__=e,a=rs(o[r],a,n));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=Nt(e)),a=n.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function ba(e,a){return a=a||[],e==null||typeof e=="boolean"||(fa(e)?e.some(function(n){ba(n,a)}):a.push(e)),a}function hl(e,a,n,o){var r,i,s,c=e.key,l=e.type,d=a[n],u=d!=null&&(2&d.__u)==0;if(d===null&&c==null||u&&c==d.key&&l==d.type)return n;if(o>(u?1:0)){for(r=n-1,i=n+1;r>=0||i<a.length;)if((d=a[s=r>=0?r--:i++])!=null&&!(2&d.__u)&&c==d.key&&l==d.type)return s}return-1}function Yr(e,a,n){a[0]=="-"?e.setProperty(a,n??""):e[a]=n==null?"":typeof n!="number"||gl.test(a)?n:n+"px"}function Va(e,a,n,o,r){var i,s;e:if(a=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(a in o)n&&a in n||Yr(e.style,a,"");if(n)for(a in n)o&&n[a]==o[a]||Yr(e.style,a,n[a])}else if(a[0]=="o"&&a[1]=="n")i=a!=(a=a.replace(ts,"$1")),s=a.toLowerCase(),a=s in e||a=="onFocusOut"||a=="onFocusIn"?s.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+i]=n,n?o?n[ga]=o[ga]:(n[ga]=ao,e.addEventListener(a,i?eo:Qn,i)):e.removeEventListener(a,i?eo:Qn,i);else{if(r=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&n==1?"":n))}}function Xr(e){return function(a){if(this.l){var n=this.l[a.type+e];if(a[Ga]==null)a[Ga]=ao++;else if(a[Ga]<n[ga])return;return n(te.event?te.event(a):a)}}}function oo(e,a,n,o,r,i,s,c,l,d){var u,m,p,h,b,f,x,_,$,U,C,E,W,Q,L,T,R=a.type;if(a.constructor!==void 0)return null;128&n.__u&&(l=!!(32&n.__u),i=[c=a.__e=n.__e]),(u=te.__b)&&u(a);e:if(typeof R=="function"){m=s.length;try{if($=a.props,U=R.prototype&&R.prototype.render,C=(u=R.contextType)&&o[u.__c],E=u?C?C.props.value:u.__:o,n.__c?_=(p=a.__c=n.__c).__=p.__E:(U?a.__c=p=new R($,E):(a.__c=p=new Ge($,E),p.constructor=R,p.render=vl),C&&C.sub(p),p.state||(p.state={}),p.__n=o,h=p.__d=!0,p.__h=[],p._sb=[]),U&&p.__s==null&&(p.__s=p.state),U&&R.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=rt({},p.__s)),rt(p.__s,R.getDerivedStateFromProps($,p.__s))),b=p.props,f=p.state,p.__v=a,h)U&&R.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),U&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(U&&R.getDerivedStateFromProps==null&&$!==b&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps($,E),a.__v==n.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate($,p.__s,E)===!1){a.__v!=n.__v&&(p.props=$,p.state=p.__s,p.__d=!1),a.__e=n.__e,a.__k=n.__k,a.__k.some(function(B){B&&(B.__=a)}),Ya.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&s.push(p),c=Nt(n);break e}p.componentWillUpdate!=null&&p.componentWillUpdate($,p.__s,E),U&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(b,f,x)})}if(p.context=E,p.props=$,p.__P=e,p.__e=!1,W=te.__r,Q=0,U)p.state=p.__s,p.__d=!1,W&&W(a),u=p.render(p.props,p.state,p.context),Ya.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,W&&W(a),u=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++Q<25);p.state=p.__s,p.getChildContext!=null&&(o=rt(rt({},o),p.getChildContext())),U&&!h&&p.getSnapshotBeforeUpdate!=null&&(x=p.getSnapshotBeforeUpdate(b,f)),L=u!=null&&u.type===w&&u.key==null?ls(u.props.children):u,c=os(e,fa(L)?L:[L],a,n,o,r,i,s,c,l,d),p.base=a.__e,a.__u&=-161,p.__h.length&&s.push(p),_&&(p.__E=p.__=null)}catch(B){if(s.length=m,a.__v=null,l||i!=null){if(B.then){for(a.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),a.__e=c}else if(i!=null)for(T=i.length;T--;)no(i[T])}else a.__e=n.__e;a.__k==null&&(a.__k=n.__k||[]),B.then||ss(a),te.__e(B,a,n)}}else i==null&&a.__v==n.__v?(a.__k=n.__k,a.__e=n.__e):c=a.__e=xl(n.__e,a,n,o,r,i,s,l,d);return(u=te.diffed)&&u(a),128&a.__u?void 0:c}function ss(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ss))}function is(e,a,n){for(var o=0;o<n.length;o++)ro(n[o],n[++o],n[++o]);te.__c&&te.__c(a,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(i){i.call(r)})}catch(i){te.__e(i,r.__v)}})}function ls(e){return typeof e!="object"||e==null||e.__b>0?e:fa(e)?e.map(ls):e.constructor!==void 0?null:rt({},e)}function xl(e,a,n,o,r,i,s,c,l){var d,u,m,p,h,b,f,x=n.props||Ja,_=a.props,$=a.type;if($=="svg"?r="http://www.w3.org/2000/svg":$=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((h=i[d])&&"setAttribute"in h==!!$&&($?h.localName==$:h.nodeType==3)){e=h,i[d]=null;break}}if(e==null){if($==null)return document.createTextNode(_);e=document.createElementNS(r,$,_.is&&_),c&&(te.__m&&te.__m(a,i),c=!1),i=null}if($==null)x===_||c&&e.data==_||(e.data=_);else{if(i=$=="textarea"&&_.defaultValue!=null?null:i&&Za.call(e.childNodes),!c&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(h=e.attributes[d]).name]=h.value;for(d in x)h=x[d],d=="dangerouslySetInnerHTML"?m=h:d=="children"||d in _||d=="value"&&"defaultValue"in _||d=="checked"&&"defaultChecked"in _||Va(e,d,null,h,r);for(d in _)h=_[d],d=="children"?p=h:d=="dangerouslySetInnerHTML"?u=h:d=="value"?b=h:d=="checked"?f=h:c&&typeof h!="function"||x[d]===h||Va(e,d,h,x[d],r);if(u)c||m&&(u.__html==m.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),a.__k=[];else if(m&&(e.innerHTML=""),os(a.type=="template"?e.content:e,fa(p)?p:[p],a,n,o,$=="foreignObject"?"http://www.w3.org/1999/xhtml":r,i,s,i?i[0]:n.__k&&Nt(n,0),c,l),i!=null)for(d=i.length;d--;)no(i[d]);c&&$!="textarea"||(d="value",$=="progress"&&b==null?e.removeAttribute("value"):b!=null&&(b!==e[d]||$=="progress"&&!b||$=="option"&&b!=x[d])&&Va(e,d,b,x[d],r),d="checked",f!=null&&f!=e[d]&&Va(e,d,f,x[d],r))}return e}function ro(e,a,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&a==null||(e.__u=e(a))}else e.current=a}catch(r){te.__e(r,n)}}function cs(e,a,n){var o,r;if(te.unmount&&te.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||ro(o,null,a)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){te.__e(i,a)}o.base=o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&cs(o[r],a,n||typeof e.type!="function");n||no(e.__e),e.__c=e.__=e.__e=void 0}function vl(e,a,n){return this.constructor(e,n)}function St(e,a,n){var o,r,i,s;a==document&&(a=document.documentElement),te.__&&te.__(e,a),r=(o=typeof n=="function")?null:n&&n.__k||a.__k,i=[],s=[],oo(a,e=(!o&&n||a).__k=t(w,null,[e]),r||Ja,Ja,a.namespaceURI,!o&&n?[n]:r?null:a.firstChild?Za.call(a.childNodes):null,i,!o&&n?n:r?r.__e:a.firstChild,o,s),is(i,e,s),e.props.children=null}function Qa(e){function a(n){var o,r;return this.getChildContext||(o=new Set,(r={})[a.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){o=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&o.forEach(function(s){s.__e=!0,to(s)})},this.sub=function(i){o.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){o&&o.delete(i),s&&s.call(i)}}),n.children}return a.__c="__cC"+as++,a.__=e,a.Provider=a.__l=(a.Consumer=function(n,o){return n.children(o)}).contextType=a,a}Za=Ya.slice,te={__e:function(e,a,n,o){for(var r,i,s;a=a.__;)if((r=a.__c)&&!r.__)try{if((i=r.constructor)&&i.getDerivedStateFromError!=null&&(r.setState(i.getDerivedStateFromError(e)),s=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,o||{}),s=r.__d),s)return r.__E=r}catch(c){e=c}throw e}},Zr=0,ml=function(e){return e!=null&&e.constructor===void 0},Ge.prototype.setState=function(e,a){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=rt({},this.state),typeof e=="function"&&(e=e(rt({},n),this.props)),e&&rt(n,e),e!=null&&this.__v&&(a&&this._sb.push(a),to(this))},Ge.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),to(this))},Ge.prototype.render=w,pt=[],Qr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,es=function(e,a){return e.__v.__b-a.__v.__b},Xa.__r=0,Zn=Math.random().toString(8),Ga="__d"+Zn,ga="__a"+Zn,ts=/(PointerCapture)$|Capture$/i,ao=0,Qn=Xr(!1),eo=Xr(!0),as=0;var Ct,ue,so,ds,ha=0,xs=[],be=te,us=be.__b,ps=be.__r,ms=be.diffed,gs=be.__c,fs=be.unmount,bs=be.__;function xa(e,a){be.__h&&be.__h(ue,e,ha||a),ha=0;var n=ue.__H||(ue.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function k(e){return ha=1,vs(ys,e)}function vs(e,a,n){var o=xa(Ct++,2);if(o.t=e,!o.__c&&(o.__=[n?n(a):ys(void 0,a),function(c){var l=o.__N?o.__N[0]:o.__[0],d=o.t(l,c);l!==d&&(o.__N=[d,o.__[1]],o.__c.setState({}))}],o.__c=ue,!ue.__f)){var r=function(c,l,d){if(!o.__c.__H)return!0;var u=!1,m=o.__c.props!==c;if(o.__c.__H.__.some(function(h){if(h.__N){u=!0;var b=h.__[0];h.__=h.__N,h.__N=void 0,b!==h.__[0]&&(m=!0)}}),i){var p=i.call(this,c,l,d);return u?p||m:p}return!u||m};ue.__f=!0;var i=ue.shouldComponentUpdate,s=ue.componentWillUpdate;ue.componentWillUpdate=function(c,l,d){if(this.__e){var u=i;i=void 0,r(c,l,d),i=u}s&&s.call(this,c,l,d)},ue.shouldComponentUpdate=r}return o.__N||o.__}function F(e,a){var n=xa(Ct++,3);!be.__s&&co(n.__H,a)&&(n.__=e,n.u=a,ue.__H.__h.push(n))}function Be(e,a){var n=xa(Ct++,4);!be.__s&&co(n.__H,a)&&(n.__=e,n.u=a,ue.__h.push(n))}function G(e){return ha=5,va(function(){return{current:e}},[])}function va(e,a){var n=xa(Ct++,7);return co(n.__H,a)&&(n.__=e(),n.__H=a,n.__h=e),n.__}function mt(e,a){return ha=8,va(function(){return e},a)}function lo(e){var a=ue.context[e.__c],n=xa(Ct++,9);return n.c=e,a?(n.__==null&&(n.__=!0,a.sub(ue)),a.props.value):e.__}function yl(){for(var e;e=xs.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(en),a.__h.some(io),a.__h=[]}catch(n){a.__h=[],be.__e(n,e.__v)}}}be.__b=function(e){ue=null,us&&us(e)},be.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),bs&&bs(e,a)},be.__r=function(e){ps&&ps(e),Ct=0;var a=(ue=e.__c).__H;a&&(so===ue?(a.__h=[],ue.__h=[],a.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(a.__h.some(en),a.__h.some(io),a.__h=[],Ct=0)),so=ue},be.diffed=function(e){ms&&ms(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(xs.push(a)!==1&&ds===be.requestAnimationFrame||((ds=be.requestAnimationFrame)||wl)(yl)),a.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),so=ue=null},be.__c=function(e,a){a.some(function(n){try{n.__h.some(en),n.__h=n.__h.filter(function(o){return!o.__||io(o)})}catch(o){a.some(function(r){r.__h&&(r.__h=[])}),a=[],be.__e(o,n.__v)}}),gs&&gs(e,a)},be.unmount=function(e){fs&&fs(e);var a,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{en(o)}catch(r){a=r}}),n.__H=void 0,a&&be.__e(a,n.__v))};var hs=typeof requestAnimationFrame=="function";function wl(e){var a,n=function(){clearTimeout(o),hs&&cancelAnimationFrame(a),setTimeout(e)},o=setTimeout(n,35);hs&&(a=requestAnimationFrame(n))}function en(e){var a=ue,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ue=a}function io(e){var a=ue;e.__c=e.__(),ue=a}function co(e,a){return!e||e.length!==a.length||a.some(function(n,o){return n!==e[o]})}function ys(e,a){return typeof a=="function"?a(e):a}var st={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(w,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(w,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(w,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(w,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),refresh:t(w,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(w,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(w,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(w,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(w,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(w,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),sidebarText:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M11 4v16"}),t("path",{d:"M5.5 8.5h3M5.5 12h3M5.5 15.5h3"})),sidebarIcons:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 4v16"}),t("path",{d:"M5.5 8.5h.01M5.5 12h.01M5.5 15.5h.01"})),layoutSidebar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(w,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(w,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(w,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(w,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(w,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(w,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(w,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(w,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(w,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(w,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(w,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(w,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(w,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(w,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(w,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(w,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(w,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(w,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(w,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(w,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(w,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(w,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(w,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(w,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(w,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(w,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(w,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(w,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(w,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(w,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(w,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(w,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(w,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(w,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(w,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(w,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(w,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(w,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(w,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(w,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(w,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(w,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(w,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(w,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(w,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(w,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(w,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"}))},O=({icon:e,size:a=16,className:n})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:n},typeof e=="string"?st[e]:e),Ie=({icon:e,tone:a="text-gray-800 dark:text-gray-300",spin:n=!1,className:o=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl bg-white dark:bg-gray-700/70 shadow-xs flex items-center justify-center ${a} ${o}`},t(O,{icon:e,size:18,className:n?"animate-spin":void 0}));var kl=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},Mt=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),_l={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},tn=({item:e})=>{let a=Mt(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((n,o)=>t("span",{key:o,title:n.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${_l[n.tone]||"bg-blue-600 text-on-accent"}`},n.n>99?"99+":n.n))):null},Nl="after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:shadow-[inset_4px_0_0_0_rgb(var(--accent-500)/0.65)] dark:after:shadow-[inset_4px_0_0_0_rgb(var(--accent-400)/0.65)]",Sl=({items:e,active:a,onSelect:n,open:o=!0,storageKey:r="sidebarCollapsedSections",footer:i,mark:s="bar"})=>{let[c,l]=k(()=>kl(r)),d=mt(f=>{l(x=>{let _=new Set(x);_.has(f)?_.delete(f):_.add(f);try{localStorage.setItem(r,JSON.stringify([..._]))}catch{}return _})},[r]),u=e.filter(f=>!f.section),m=[...new Set(e.filter(f=>f.section).map(f=>f.section))],p=f=>`group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${f?`panel relative shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] ${s==="corner"?"nav-corner":Nl}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${o?"":"justify-center"}`,h=f=>t("span",{className:`w-2.5 h-2.5 rounded-full ${f.some(x=>x.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),b=f=>{let x=!f.href&&f.id===a,_=Mt(f),$=t(w,null,t("span",{className:`relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${x?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(O,{icon:f.icon,size:20}),!o&&_.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},h(_))),o&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`text-[15px] leading-tight truncate ${x?"font-semibold text-blue-700 dark:text-blue-300":"font-medium text-gray-700 dark:text-gray-200"}`},f.label),t(tn,{item:f}),f.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return f.href?t("a",{key:f.id,href:f.href,target:"_blank",rel:"noopener noreferrer",title:o?void 0:f.label,className:p(!1)},$):t("button",{key:f.id,type:"button",onClick:()=>n(f.id),title:o?void 0:f.label,"aria-current":x?"page":void 0,className:p(x)},$)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${o?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},u.length>0&&t("div",{className:"space-y-0.5 pb-2"},u.map(b)),m.map(f=>{let x=e.filter(C=>C.section===f),_=x.some(C=>C.id===a),$=o&&c.has(f)&&!_,U=`sidebar-section-${f.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:f,className:"pt-2"},o?t("button",{type:"button",onClick:()=>d(f),"aria-expanded":!$,"aria-controls":U,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(O,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${$?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},f),$&&x.some(C=>Mt(C).length)&&h(x.flatMap(Mt)),$&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},x.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!$&&t("div",{id:U,className:"space-y-0.5"},x.map(b)))})),o&&i&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},i))},uo=Sl;var Gt="blue",ws="26 26 26",gt=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:ws,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:ws,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],ks={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},an=e=>gt.find(a=>a.id===e),$t=e=>`rgb(${e.shades[e.swatch||600]})`;function ya(e,a=Gt,n=typeof document>"u"?null:document.documentElement){if(!n)return;let o=an(e)||an(a)||an(Gt);Object.keys(o.shades).forEach(s=>{n.style.setProperty(`--accent-${s}`,o.shades[s])}),n.style.setProperty("--accent-on",o.on||"255 255 255");let r=`rgb(${(o.on||"255 255 255").split(" ").join(",")})`,i=s=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${s}</svg>`)}")`;n.style.setProperty("--accent-check",i(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${r}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),n.style.setProperty("--accent-dot",i(`<circle cx='8' cy='8' r='3' fill='${r}'/>`))}function po(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function mo(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}function go(e="accentColor",a=Gt){try{let n=localStorage.getItem(e);if(n&&ks[n]&&(n=ks[n]),n&&an(n))return n}catch{}return a}function fo(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function bo(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function Ee(e,a){try{localStorage.setItem(e,String(a))}catch{}}var rn=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let n=a;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}},me=e=>Math.round(e*10)/10,Cl=e=>{let a=`M${me(e[0][0])} ${me(e[0][1])}`;for(let o=1;o<e.length-1;o+=1){let r=(e[o][0]+e[o+1][0])/2,i=(e[o][1]+e[o+1][1])/2;a+=` Q${me(e[o][0])} ${me(e[o][1])} ${me(r)} ${me(i)}`}let n=e[e.length-1];return`${a} L${me(n[0])} ${me(n[1])}`},xo=e=>`${e} L1620 1020 L-20 1020 Z`,At=(e,a,n,o=.55,r=7)=>{let i=rn(e),s=1<<r,c=new Array(s+1).fill(0);c[0]=i(),c[s]=i();let l=s,d=1;for(;l>1;){let h=l/2;for(let b=h;b<s;b+=l)c[b]=(c[b-h]+c[b+h])/2+(i()-.5)*d;d*=o,l=h}let u=Math.min(...c),m=Math.max(...c),p=c.map((h,b)=>[b/s*1640-20,a-(h-u)/(m-u||1)*n]);return xo(`M${p.map(h=>`${me(h[0])} ${me(h[1])}`).join(" L")}`)},_s=(e,a,n,o,r=0,i=1,s=40)=>{let c=[];for(let l=0;l<=s;l+=1){let d=l/s*1640-20;c.push([d,e+a*Math.sin(d/n*Math.PI*2+o)+r*Math.sin(d/i*Math.PI*2+o*1.7)])}return Cl(c)},Ml=(e,a,n,o="#fff")=>{let r=rn(e),i="";for(let s=0;s<a;s+=1){let c=r()>.92;i+=`<circle cx="${me(r()*1600)}" cy="${me(r()*n)}" r="${c?1.6:me(.5+r()*.7)}" fill="${o}" opacity="${me(.3+r()*.6)}"/>`}return i},_a=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,Et=(e,a,n=0,o=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${n}" y2="${o}">${a.map(([r,i,s=1])=>`<stop offset="${r}" stop-color="${i}" stop-opacity="${s}"/>`).join("")}</linearGradient>`,ka=(e,a,n=.5,o=.5,r=.5)=>`<radialGradient id="${e}" cx="${n}" cy="${o}" r="${r}">${a.map(([i,s,c=1])=>`<stop offset="${i}" stop-color="${s}" stop-opacity="${c}"/>`).join("")}</radialGradient>`,nn=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,$l=()=>{let e=rn(5),a=(o,r,i,s,c)=>r+i*Math.sin(o/s*Math.PI*2+c)+i*.4*Math.sin(o/(s*.43)*Math.PI*2+c*1.7),n=(o,r,i,s,c,l,d)=>{let u="";for(let m=-20;m<1620;m+=d){let p=a(m,o,r,i,s),h=l*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+s*3))+e()*.2);u+=`<rect x="${me(m)}" y="${me(p-h)}" width="${me(d*.9)}" height="${me(h)}" fill="url(#${c})" opacity="${me(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${u}</g><g filter="url(#fine)">${u}</g>`};return _a(`<rect width="1600" height="1000" fill="url(#sky)"/>${Ml(7,190,700)}<g opacity="0.45">${n(300,50,1300,2.4,"gv",220,9)}</g>`+n(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${At(11,860,150,.5)}" fill="#060c18"/><path d="${At(12,940,90,.6)}" fill="#010308"/>`,Et("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+Et("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+Et("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+ka("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+nn("wide",14)+nn("fine",2))},Al=()=>_a(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${At(21,640,230,.52)}" fill="#a05a8c"/><path d="${At(22,720,210,.55)}" fill="#76406f"/><path d="${At(23,810,190,.55)}" fill="#4d2a5a"/><path d="${At(24,900,160,.6)}" fill="#2a1838"/><path d="${At(25,980,110,.6)}" fill="#160c20"/>`,Et("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+ka("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),El=()=>{let e=(a,n,o,r,i,s=1)=>`<path d="${xo(_s(a,n,o,r,n*.35,o*.37))}" fill="${i}" opacity="${s}"/>`;return _a('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),Et("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Tl=()=>{let e=(a,n,o,r,i)=>`<path d="${xo(_s(a,n,o,r,n*.25,o*.5,30))}" fill="${i}"/>`;return _a('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),Et("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+ka("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Ol=()=>{let e=rn(31),a=r=>{let i=Math.pow(e(),1.5),s=1e3-i*1e3*.98,c=e()*(1-i*.6),l=c>.55?"#fde68a":c>.3?"#fb923c":"#f43f5e",d=r?8+e()*16:1+e()*2.6;return`<circle cx="${me(e()*1600)}" cy="${me(s)}" r="${me(d)}" fill="${l}" opacity="${me((r?.18:.35)+(1-i)*.55)}"/>`},n="",o="";for(let r=0;r<26;r+=1)n+=a(!0);for(let r=0;r<260;r+=1)o+=a(!1);return _a(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${n}</g><g filter="url(#halo)">${o}</g>${o}`,Et("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+ka("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+ka("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+nn("bokeh",9)+nn("halo",4))},Ll=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,wa=e=>({backgroundImage:Ll(e()),backgroundSize:"cover",backgroundPosition:"center"}),ho=null,Pl=()=>(ho||(ho={aurora:wa($l),mountains:wa(Al),waves:wa(El),dunes:wa(Tl),embers:wa(Ol)}),ho),on=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Ns=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Pl()[e.drawn]}:e,Na=()=>on.map(Ns),Ss=on.map(e=>e.id),Kt="wash",Sa=(e,a,n="Your picture")=>e==="custom"&&a?{id:"custom",label:n,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Ns(on.find(o=>o.id===e)||on[0]),vo=e=>new Promise((a,n)=>{if(!e||!/^image\//.test(e.type)){n(new Error("That is not a picture."));return}let o=URL.createObjectURL(e),r=new Image;r.onload=()=>{try{let i=Math.min(1,2560/r.naturalWidth,1600/r.naturalHeight),s=Math.max(1,Math.round(r.naturalWidth*i)),c=Math.max(1,Math.round(r.naturalHeight*i)),l=document.createElement("canvas");l.width=s,l.height=c;let d=l.getContext("2d");d.drawImage(r,0,0,s,c);let u=d.getImageData(0,0,Math.max(1,Math.round(s/4)),Math.max(1,Math.round(c/2))).data,m=0,p=0;for(let h=0;h<u.length;h+=4*16)m+=.2126*u[h]+.7152*u[h+1]+.0722*u[h+2],p+=1;a({url:l.toDataURL("image/jpeg",.85),dark:p>0&&m/p<140})}catch(i){n(i)}finally{URL.revokeObjectURL(o)}},r.onerror=()=>{URL.revokeObjectURL(o),n(new Error("The picture could not be read."))},r.src=o}),yo=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||Ss.indexOf(a)!==-1?a:Kt}catch{return Kt}},wo=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let n=JSON.parse(a);return n&&typeof n.url=="string"&&n.url.startsWith("data:image/")?{url:n.url,dark:!!n.dark}:null}catch{return null}},sn=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var Jt=({active:e,onClick:a,icon:n,label:o,disabled:r})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:r,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(O,{icon:n,size:16}),o),Cs=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),Ms=({label:e,active:a,onClick:n,className:o="",style:r,t:i=s=>s})=>t("button",{type:"button",onClick:n,title:e,"aria-label":`${i("Wallpaper")}: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${o} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30"}`,style:r}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),ln=({dark:e,setDark:a,accent:n,setAccent:o,glass:r,setGlass:i,presets:s=gt,layout:c,wallpaper:l,onDone:d,t:u=m=>m})=>t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Mode")),t("div",{className:"grid grid-cols-2 gap-1"},t(Jt,{active:!e,onClick:()=>a(!1),icon:"sun",label:u("Light")}),t(Jt,{active:e,onClick:()=>a(!0),icon:"moon",label:u("Dark")})),i&&t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Surface")),t("div",{className:"grid grid-cols-2 gap-1"},t(Jt,{active:!r,onClick:()=>i(!1),icon:"stop",label:u("Solid")}),t(Jt,{active:r,onClick:()=>i(!0),icon:"layers",label:u("Glass")}))),c&&t(w,null,t(Cs,null,u("Layout")),t("div",{className:"grid grid-cols-2 gap-1"},t(Jt,{active:c.current!=="desktop",onClick:()=>c.set("classic"),icon:"layoutSidebar",label:u("Classic")}),t(Jt,{active:c.current==="desktop",disabled:!c.available,onClick:()=>c.set("desktop"),icon:"layoutDesktop",label:u("Desktop")})),!c.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},u("The desktop needs a wider window."))),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},u("Color")),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},s.map(m=>{let p=m.id===n;return t("button",{key:m.id,type:"button",onClick:()=>o(m.id),title:u(m.label),"aria-label":u(m.label),"aria-pressed":p,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${p?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:$t(m)}})})),l&&t(w,null,t(Cs,null,u("Wallpaper")),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},Na().map(m=>t(Ms,{key:m.id,label:u(m.label),t:u,active:l.id===m.id,onClick:()=>l.set(m.id),className:m.className,style:m.style})),l.custom&&t(Ms,{label:l.customLabel||u("Your picture"),t:u,active:l.id==="custom",onClick:()=>l.set("custom"),style:{backgroundImage:`url("${l.custom.url}")`}}),t("button",{type:"button",onClick:()=>{d&&d(),l.choose()},title:u("Choose a picture from this computer"),"aria-label":u("Choose a picture for the wallpaper"),className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(O,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},u("Your own\u2026")))),l.custom&&t("button",{type:"button",onClick:l.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(O,{icon:"trash",size:14}),u("Remove your picture")))),Dl=e=>{let{dark:a}=e,n=e.t||(s=>s),[o,r]=k(!1),i=G(null);return F(()=>{if(!o)return;let s=l=>{i.current&&!i.current.contains(l.target)&&r(!1)},c=l=>{l.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",s),document.addEventListener("keydown",c),()=>{document.removeEventListener("mousedown",s),document.removeEventListener("keydown",c)}},[o]),t("div",{className:"relative",ref:i},t("button",{type:"button",onClick:()=>r(!o),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":n("Appearance"),"aria-haspopup":"true","aria-expanded":o,title:n("Appearance")},t(O,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),o&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50`,role:"dialog","aria-label":n("Appearance")},t(ln,{...e,onDone:()=>r(!1)})))},Yt=Dl;var Xt=(e,a,n)=>{F(()=>{if(!e)return;let o=i=>{n.some(s=>s.current&&s.current.contains(i.target))||a(!1)},r=i=>{i.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",r)}},[e])},Il=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},$s="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Rl=({n:e})=>e>0?t("span",{className:"min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold leading-5 text-center shrink-0"},e>99?"99+":e):null,ko=({icon:e,tone:a,onClick:n,children:o})=>t("button",{type:"button",role:"menuitem",onClick:n,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(O,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),o),zl=({account:e,theme:a,t:n=o=>o})=>{let[o,r]=k(!1),[i,s]=k("main"),c=G(null);Xt(o,r,[c]);let l=e.items||[],d=l.filter(f=>f.tone!=="danger"),u=l.filter(f=>f.tone==="danger"),m=e.initials||Il(e.name),p=a&&(a.presets||gt).find(f=>f.id===a.accent),h=f=>()=>{r(!1),f.onClick&&f.onClick()},b=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:c},t("button",{type:"button",onClick:()=>{s("main"),r(!o)},"aria-haspopup":"true","aria-expanded":o,"aria-label":(e.label||"Account")+(e.badge>0?` (${e.badge})`:""),className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative shrink-0"},t("span",{className:`${$s} w-8 h-8 text-xs`},m),e.badge>0&&t("span",{className:"absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-4 text-center ring-2 ring-white dark:ring-gray-900"},e.badge>99?"99+":e.badge)),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(O,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),o&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${$s} w-10 h-10 text-sm shadow-sm`},m),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),i==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":n("Appearance")},t("button",{type:"button",onClick:()=>s("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(O,{icon:"chevronLeft",size:16,className:"text-gray-400"}),n("Appearance")),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(ln,{...a,t:n,onDone:()=>r(!1)}))):t(w,null,a&&t(ko,{icon:a.dark?"moon":"sun",onClick:()=>s("look")},t("span",{className:"flex-1"},n("Appearance")),p&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:$t(p)}}),t(O,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&d.length>0&&b,d.map(f=>t(ko,{key:f.label,icon:f.icon,onClick:h(f)},t("span",{className:"flex-1"},f.label),t(Rl,{n:f.count}))),u.length>0&&(a||d.length>0)&&b,u.map(f=>t(ko,{key:f.label,icon:f.icon,tone:"danger",onClick:h(f)},f.label)))))},cn=zl;var dn=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],_o=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),Fl=({compact:e=!1,extra:a=[],className:n=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${n}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(_o,{...dn[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(_o,{...dn[1]}))):t("div",{className:`space-y-3 text-sm ${n}`},[...a,...dn].map(o=>t("div",{key:o.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},o.label),o.href?t(_o,{...o}):t("span",{className:"text-gray-900 dark:text-white text-right"},o.name)))),Tt=Fl;var As=0,Xe=[],No=new Set,Es=()=>No.forEach(e=>e(Xe)),un=e=>{let a=Xe.length;Xe=Xe.filter(n=>n.id!==e),Xe.length!==a&&Es()},pe=(e,a="success")=>{if(e==null||e===""||e===!1)return;As+=1;let n=As;Xe=Xe.filter(o=>o.message!==e),Xe=[...Xe,{id:n,message:e,kind:a}].slice(-3),Es(),setTimeout(()=>un(n),3e3)},So=e=>(No.add(e),e(Xe),()=>No.delete(e));var Bl=()=>{let[e,a]=k([]);return F(()=>So(a),[]),t("div",{className:"fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 px-4 pointer-events-none",role:"status","aria-live":"polite"},e.map(n=>t("button",{key:n.id,type:"button",onClick:()=>un(n.id),className:"pointer-events-auto max-w-[min(36rem,100%)] flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100 animate-[oui-rise-in_160ms_ease-out]"},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${n.kind==="info"?"bg-blue-500/15 text-blue-600 dark:text-blue-400":"bg-green-500/15 text-green-600 dark:text-green-400"}`},t(O,{icon:n.kind==="info"?"info":"check",size:13})),t("span",{className:"min-w-0"},n.message))))},Co=()=>{let[e,a]=k("");return[e,o=>{if(o&&typeof o=="object"&&!Array.isArray(o)&&"ok"in o){o.ok?(pe(o.text),a("")):a(o);return}o&&pe(o),a("")}]},Ca=Bl;var Zt={viewer:null,player:null},Mo=new Set,jl=()=>Mo.forEach(e=>e(Zt)),Qt=e=>{Zt={...Zt,...e},jl()},Ul=new Set(["image","video","audio"]),pn=(e,a=0)=>{let n=e||[],o=n[Math.min(Math.max(0,a),n.length-1)],r=n.filter(s=>s&&s.url&&Ul.has(s.kind));if(!r.length)return;let i=r.includes(o)?o:r[0];if(i.kind==="audio"){let s=r.filter(c=>c.kind==="audio");Qt({player:{queue:s,index:s.indexOf(i),started:Date.now()}})}else{let s=r.filter(c=>c.kind!=="audio");Qt({viewer:{items:s,index:s.indexOf(i)}})}},ea=e=>{let a=Zt.viewer;!a||a.items.length<2||Qt({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},Ma=e=>{let a=Zt.player;if(!a)return;let n=a.index+e;n<0||n>=a.queue.length||Qt({player:{...a,index:n,started:Date.now()}})},$a=()=>Qt({viewer:null}),$o=()=>Qt({player:null}),Aa=e=>(Mo.add(e),e(Zt),()=>Mo.delete(e));var Hl={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},mn="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",Wl=({text:e})=>{let a={...Hl,...e},[n,o]=k(null);if(F(()=>Aa(c=>o(c.viewer)),[]),F(()=>{if(!n)return;let c=d=>{d.key==="Escape"?(d.stopPropagation(),$a()):d.key==="ArrowRight"?ea(1):d.key==="ArrowLeft"&&ea(-1)},l=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",c,!0),()=>{document.body.style.overflow=l,window.removeEventListener("keydown",c,!0)}},[!!n]),!n)return null;let r=n.items[n.index],i=n.items.length>1,s=c=>{c.target===c.currentTarget&&$a()};return t("div",{className:"fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none",role:"dialog","aria-modal":"true","aria-label":r.name,onClick:s},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},r.name),i&&t("div",{className:"text-xs text-white/60 tabular-nums"},a.of(n.index+1,n.items.length))),t("a",{className:mn,href:r.download||r.url,download:r.name,title:a.download,"aria-label":a.download},t(O,{icon:"download",size:18})),t("button",{type:"button",className:mn,onClick:$a,title:a.close,"aria-label":a.close},t(O,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:s},r.kind==="video"?t("video",{key:r.url,src:r.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:r.url,src:r.url,alt:r.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),i&&t("button",{type:"button",className:`${mn} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>ea(-1),title:a.previous,"aria-label":a.previous},t(O,{icon:"chevronLeft",size:22})),i&&t("button",{type:"button",className:`${mn} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>ea(1),title:a.next,"aria-label":a.next},t(O,{icon:"chevronRight",size:22}))))},Ao=Wl;var ql={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Ts=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Eo="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",Vl=({text:e,className:a=""})=>{let n={...ql,...e},[o,r]=k(null),[i,s]=k(!1),[c,l]=k(0),[d,u]=k(0),m=G(null);F(()=>Aa(f=>r(f.player)),[]);let p=o?o.queue[o.index]:null;if(F(()=>{let f=m.current;!f||!p||(l(0),u(0),f.src=p.url,f.play().catch(()=>s(!1)))},[p&&p.url,o&&o.started]),!o||!p)return null;let h=o.queue.length,b=()=>{let f=m.current;f&&(f.paused?f.play().catch(()=>{}):f.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":n.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>s(!0),onPause:()=>s(!1),onTimeUpdate:f=>l(f.currentTarget.currentTime),onLoadedMetadata:f=>u(f.currentTarget.duration),onDurationChange:f=>u(f.currentTarget.duration),onEnded:()=>{o.index+1<h?Ma(1):s(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(O,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:p.name},p.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Ts(c)," / ",Ts(d),h>1&&` \xB7 ${n.of(o.index+1,h)}`)),t("button",{type:"button",className:Eo,onClick:()=>Ma(-1),disabled:o.index===0,title:n.previous,"aria-label":n.previous},t(O,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:b,title:i?n.pause:n.play,"aria-label":i?n.pause:n.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(O,{icon:i?"pause":"start",size:16})),t("button",{type:"button",className:Eo,onClick:()=>Ma(1),disabled:o.index+1>=h,title:n.next,"aria-label":n.next},t(O,{icon:"chevronRight",size:16})),t("button",{type:"button",className:Eo,onClick:()=>{m.current&&m.current.pause(),$o()},title:n.close,"aria-label":n.close},t(O,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:c,"aria-label":n.position,onInput:f=>{let x=Number(f.currentTarget.value);m.current&&(m.current.currentTime=x),l(x)}}))},To=Vl;var Ea=Qa(!1);var Ta=420,Oa=260,gn=6,fn=48,Os=120,Lo=(e,a)=>{let n=a.w,o=a.h,r=Math.round(n/2),i=Math.round(o/2);switch(e.snap){case"max":return{x:0,y:0,w:n,h:o};case"left":return{x:0,y:0,w:r,h:o};case"right":return{x:r,y:0,w:n-r,h:o};case"tl":return{x:0,y:0,w:r,h:i};case"tr":return{x:r,y:0,w:n-r,h:i};case"bl":return{x:0,y:i,w:r,h:o-i};case"br":return{x:r,y:i,w:n-r,h:o-i};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},La=(e,a)=>{let n=Math.max(Ta,Math.min(e.w,a.w)),o=Math.max(Oa,Math.min(e.h,a.h));return{w:n,h:o,x:Math.max(Os-n,Math.min(e.x,a.w-Os)),y:Math.max(0,Math.min(e.y,a.h-40))}},bn="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",Oo="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",Gl=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],Kl=({win:e,app:a,z:n,focused:o,area:r,areaRef:i,text:s,onFocus:c,onChange:l,onClose:d,onMinimize:u,onToggleMax:m,onSnapPreview:p,onBusy:h,onHelp:b,onTitleMenu:f,children:x})=>{let _=G(null),$=G(null),U=Lo(e,r),C=N=>{let A=$.current;if(!A||N.ctrlKey||A.contains(N.target))return;let ee=N.deltaMode===1?16:N.deltaMode===2?A.clientHeight:1;A.scrollBy({top:N.deltaY*ee,left:N.deltaX*ee}),N.preventDefault()},E=N=>{let A=i.current?i.current.getBoundingClientRect():{left:0,top:0};return{x:N.clientX-A.left,y:N.clientY-A.top}},W=N=>{let A=N.x<=gn,ee=N.x>=r.w-gn,oe=N.y<=gn,$e=N.y>=r.h-gn,de=N.x<=fn,ce=N.x>=r.w-fn,fe=N.y<=fn,De=N.y>=r.h-fn;return A&&fe||oe&&de?"tl":ee&&fe||oe&&ce?"tr":A&&De||$e&&de?"bl":ee&&De||$e&&ce?"br":oe?"max":A?"left":ee?"right":null},Q=N=>{if(!(N.button!==0||N.target.closest("button"))){c(),_.current={kind:"move",start:E(N),rect:U,moved:!1,snapped:!!e.snap,snap:null};try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}}},L=N=>{let A=_.current;if(!A||A.kind!=="move")return;let ee=E(N),oe=ee.x-A.start.x,$e=ee.y-A.start.y;if(!A.moved){if(Math.abs(oe)+Math.abs($e)<4)return;if(A.moved=!0,h(!0),A.snapped){let fe=(A.start.x-A.rect.x)/A.rect.w;A.rect={x:Math.round(A.start.x-fe*e.w),y:0,w:e.w,h:e.h},A.snapped=!1}}let de=La({...A.rect,x:A.rect.x+oe,y:A.rect.y+$e},r),ce=W(ee);ce!==A.snap&&(A.snap=ce,p(ce)),l({x:de.x,y:de.y,w:de.w,h:de.h,snap:void 0})},T=()=>{let N=_.current;_.current=null,!(!N||!N.moved)&&(h(!1),p(null),N.snap&&l({snap:N.snap}))},R=N=>A=>{if(A.button===0){A.stopPropagation(),c(),_.current={kind:"size",dir:N,start:E(A),rect:U},h(!0);try{A.currentTarget.setPointerCapture(A.pointerId)}catch{}}},B=N=>{let A=_.current;if(!A||A.kind!=="size")return;let ee=E(N),oe=ee.x-A.start.x,$e=ee.y-A.start.y,{x:de,y:ce,w:fe,h:De}=A.rect;A.dir.includes("e")&&(fe=Math.min(Math.max(Ta,A.rect.w+oe),r.w-de)),A.dir.includes("s")&&(De=Math.min(Math.max(Oa,A.rect.h+$e),r.h-ce)),A.dir.includes("w")&&(fe=Math.max(Ta,A.rect.w-oe),de=A.rect.x+A.rect.w-fe,de<0&&(fe+=de,de=0)),A.dir.includes("n")&&(De=Math.max(Oa,A.rect.h-$e),ce=A.rect.y+A.rect.h-De,ce<0&&(De+=ce,ce=0)),l({x:de,y:ce,w:fe,h:De,snap:void 0})},I=()=>{_.current&&(_.current=null,h(!1))},K=e.snap==="max";return t("section",{"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${U.x}px`,top:`${U.y}px`,width:`${U.w}px`,height:`${U.h}px`,zIndex:n,display:e.min?"none":void 0},onPointerDownCapture:c,onWheel:C,className:`absolute flex flex-col overflow-clip oui-win ${K?"":"rounded-2xl"} ${o?"shadow-2xl":"shadow-xl"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:Q,onPointerMove:L,onPointerUp:T,onPointerCancel:T,onDblClick:N=>{N.target.closest("button")||m()},onContextMenu:f},t("div",{className:`flex items-center gap-2 min-w-0 ${o?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},t(O,{icon:a.icon,size:14})),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},b&&t("button",{type:"button",className:`${bn} ${Oo} text-[13px] font-semibold`,onClick:b,"aria-label":s.help,title:s.help},"?"),t("button",{type:"button",className:`${bn} ${Oo}`,onClick:u,"aria-label":s.minimize,title:s.minimize},t(O,{icon:"minimize",size:14})),t("button",{type:"button",className:`${bn} ${Oo}`,onClick:m,"aria-label":K?s.restore:s.maximize,title:K?s.restore:s.maximize},t(O,{icon:K?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${bn} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":s.close,title:s.close},t(O,{icon:"close",size:15})))),t("div",{ref:$,className:"oui-win-page flex-1 min-h-0 overflow-auto overscroll-contain px-4 sm:px-5 pb-5 pt-1"},t(Ea.Provider,{value:!0},x)),!K&&Gl.map(([N,A])=>t("div",{key:N,className:`absolute ${A}`,onPointerDown:R(N),onPointerMove:B,onPointerUp:I,onPointerCancel:I})))},Ls=Kl;var ta="application/x-oneui-app",Jl=["max","left","right","tl","tr","bl","br"],Yl=["sm","md","lg"],hn=e=>typeof e=="number"&&Number.isFinite(e)?e:null,Ps=e=>{if(!e||typeof e.id!="string")return null;let a=hn(e.x),n=hn(e.y),o=hn(e.w),r=hn(e.h);if(a===null||n===null||o===null||r===null)return null;let i={id:e.id,x:a,y:n,w:o,h:r,min:!!e.min};return Jl.indexOf(e.snap)!==-1&&(i.snap=e.snap),i},Po=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,Xl=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),Ds=(e,a)=>{let n=Xl(a);try{let o=localStorage.getItem(e);if(!o)return n;let r=JSON.parse(o);if(!r||typeof r!="object")return n;let i=Array.isArray(r.wins)?r.wins.map(Ps).filter(Boolean):[],s=i.map(m=>m.id),c=(Po(r.stack)||[]).filter(m=>s.indexOf(m)!==-1);s.forEach(m=>{c.indexOf(m)===-1&&c.push(m)});let l={};r.geo&&typeof r.geo=="object"&&Object.keys(r.geo).forEach(m=>{let p=Ps({id:m,...r.geo[m]});p&&(l[m]={x:p.x,y:p.y,w:p.w,h:p.h})});let d={};r.names&&typeof r.names=="object"&&Object.keys(r.names).forEach(m=>{typeof r.names[m]=="string"&&r.names[m].trim()&&(d[m]=r.names[m].slice(0,40))});let u={};return r.iconPos&&typeof r.iconPos=="object"&&Object.keys(r.iconPos).forEach(m=>{let p=r.iconPos[m];p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&p.c>=0&&p.r>=0&&p.c<200&&p.r<200&&(u[m]={c:p.c,r:p.r})}),{wins:i,stack:c,shortcuts:Po(r.shortcuts)||n.shortcuts,geo:l,pinned:Po(r.pinned)||[],names:d,iconSize:Yl.indexOf(r.iconSize)!==-1?r.iconSize:"md",hideIcons:!!r.hideIcons,pinnedNames:r.pinnedNames!==!1,autoArrange:r.autoArrange!==!1,iconPos:u}}catch{return n}},Is=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:n,x:o,y:r,w:i,h:s,min:c,snap:l})=>({id:n,x:o,y:r,w:i,h:s,min:c,snap:l})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var Zl=(e,a)=>{let n=[],o=e.filter(r=>!r.section);return o.length&&n.push({name:"",label:a,apps:o}),e.forEach(r=>{if(!r.section)return;let i=n.find(s=>s.name===r.section);i||(i={name:r.section,label:r.section,apps:[]},n.push(i)),i.apps.push(r)}),n},xn=({app:e,size:a,className:n=""})=>t(O,{icon:e.icon,size:a,className:n}),Ql=({apps:e,text:a,onOpen:n,onContextMenu:o,appMenu:r,onClose:i,footer:s})=>{let[c,l]=k(""),d=G(null);F(()=>{d.current&&d.current.focus()},[]);let u=c.trim().toLowerCase(),m=u?e.filter(b=>`${b.label} ${b.subtitle||""} ${b.section||""}`.toLowerCase().includes(u)):e,p=u?[{name:"results",label:a.results,apps:m}]:Zl(m,a.apps),h=b=>t("button",{key:b.id,type:"button",onClick:()=>n(b.id),onContextMenu:b.href?void 0:o(r(b.id,"launcher")),draggable:!b.href,onDragStart:f=>{f.dataTransfer.effectAllowed="copyMove",f.dataTransfer.setData(ta,b.id),f.dataTransfer.setData("text/plain",b.label),setTimeout(i,0)},title:b.subtitle||b.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative w-11 h-11 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105"},t(xn,{app:b,size:22}),b.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},b.label));return t("div",{className:"absolute left-2 top-full mt-2 w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50"},t("div",{className:"relative mb-2"},t(O,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:d,type:"search",value:c,onInput:b=>l(b.currentTarget.value),onKeyDown:b=>{b.key==="Enter"&&m.length&&n(m[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto"},p.map(b=>t("div",{key:b.name,className:"pt-1"},t("div",{className:"px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},b.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},b.apps.map(h)))),!m.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),s&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},s))},ec=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),n=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(n&&n.firstDay)return n.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},tc=(e,a)=>{let n=new Date(e.getFullYear(),e.getMonth(),1);n.setDate(1-(n.getDay()-a+7)%7);let o=[],r=new Date(n);do{let i=[];for(let s=0;s<7;s+=1)i.push(new Date(r)),r.setDate(r.getDate()+1);o.push(i)}while(r.getMonth()===e.getMonth());return o},ac=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),Do="p-1 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors",nc=({now:e,text:a,onSettings:n})=>{let[o,r]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),i=tc(o,ec()),s=i[0].map(u=>u.toLocaleDateString(void 0,{weekday:"short"})),c=u=>r(new Date(o.getFullYear(),o.getMonth()+u,1)),l=o.getFullYear()===e.getFullYear()&&o.getMonth()===e.getMonth(),d=o.toLocaleDateString(void 0,{month:"long",year:"numeric"});return t("div",{className:"absolute right-2 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50"},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},e.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},d.charAt(0).toLocaleUpperCase()+d.slice(1)),t("div",{className:"flex items-center gap-1"},!l&&t("button",{type:"button",className:`${Do} px-2 text-xs font-medium`,onClick:()=>r(new Date(e.getFullYear(),e.getMonth(),1))},a.today),t("button",{type:"button",className:Do,onClick:()=>c(-1),"aria-label":a.previousMonth,title:a.previousMonth},t(O,{icon:"chevronLeft",size:16})),t("button",{type:"button",className:Do,onClick:()=>c(1),"aria-label":a.nextMonth,title:a.nextMonth},t(O,{icon:"chevronRight",size:16})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},s.map((u,m)=>t("span",{key:`h${m}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},u)),i.flat().map(u=>t("span",{key:u.toISOString(),className:`py-1.5 text-sm tabular-nums rounded-lg ${ac(u,e)?"bg-blue-600 text-on-accent font-semibold":u.getMonth()===o.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`},u.getDate())))),n&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("button",{type:"button",onClick:n,className:"w-full flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-medium bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors"},t(O,{icon:"clock",size:14}),a.clockSettings)))},oc=({text:e,onSettings:a})=>{let[n,o]=k(()=>new Date),[r,i]=k(!1),s=G(null);return Xt(r,i,[s]),F(()=>{let c=setInterval(()=>o(new Date),15e3);return()=>clearInterval(c)},[]),t("div",{ref:s},t("button",{type:"button",onClick:()=>{o(new Date),i(!r)},"aria-haspopup":"true","aria-expanded":r,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${r?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:n.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})},n.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),r&&t(nc,{now:n,text:e,onSettings:a&&(()=>{i(!1),a()})}))},rc=({apps:e,wins:a,focusedId:n,title:o,logo:r,text:i,clock:s,onClockSettings:c,onOpen:l,onPill:d,onPillMenu:u,appMenu:m,onContextMenu:p,pinned:h,pinnedNames:b,onBarMenu:f,onClosePill:x,onShowDesktop:_,tray:$,footer:U})=>{let[C,E]=k(!1),W=G(null);Xt(C,E,[W]);let Q=R=>e.find(B=>B.id===R),L=R=>B=>{let I=B.currentTarget.closest("header");R({clientX:B.clientX,clientY:I?I.getBoundingClientRect().bottom+4:B.clientY,preventDefault:()=>B.preventDefault(),stopPropagation:()=>B.stopPropagation()})},T=(h||[]).filter(Q).concat(a.map(R=>R.id).filter(R=>(h||[]).indexOf(R)===-1));return t("header",{className:"oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5"},t("div",{ref:W,className:"shrink-0"},t("button",{type:"button",onClick:()=>E(!C),"aria-haspopup":"true","aria-expanded":C,title:i.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${C?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof r=="string"?t("img",{src:r,alt:"",className:"h-7 w-7 rounded-lg"}):r,o&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},o),t(O,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),C&&t(Ql,{apps:e,text:i,appMenu:m,onContextMenu:p,onOpen:R=>{E(!1),l(R)},onClose:()=>E(!1),footer:U})),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:f},T.map(R=>{let B=Q(R);if(!B)return null;let I=a.find(N=>N.id===R),K=I&&R===n&&!I.min;return I?t("button",{key:R,type:"button",onClick:()=>d(R),onMouseDown:N=>{N.button===1&&N.preventDefault()},onAuxClick:N=>{N.button===1&&(N.preventDefault(),x(R))},onContextMenu:L(u(R)),title:`${B.label} - ${i.middleClick}`,className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${K?"panel shadow-sm text-gray-900 dark:text-white":I.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${K?"text-blue-600 dark:text-blue-400":""}`},t(xn,{app:B,size:16})),t("span",{className:"max-w-[10rem] truncate"},B.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${K?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:R,type:"button",onClick:()=>l(R),onContextMenu:L(u(R)),title:B.label,"aria-label":B.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${b?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},b?t(w,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},t(xn,{app:B,size:16})),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},B.label)):t(xn,{app:B,size:17}))})),t("div",{className:"flex items-center gap-1.5 shrink-0"},$,s&&t(oc,{text:i,onSettings:c}),t("button",{type:"button",onClick:_,title:i.showDesktop,"aria-label":i.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(O,{icon:"showDesktop",size:18}))))},Rs=rc;var Io="rounded-xl panel panel-menu shadow-xl p-1",Ro="min-w-44 w-max max-w-72",zs=(e,a)=>`flex w-full items-center gap-2.5 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden enabled:hover:bg-black/5 enabled:focus:bg-black/5 dark:enabled:hover:bg-white/10 dark:enabled:focus:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed ${e.danger?"text-red-600 dark:text-red-400":"text-gray-700 dark:text-gray-200"} ${a?"bg-black/5 dark:bg-white/10":""}`,Fs=({item:e})=>t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(O,{icon:"check",size:16}):e.icon&&t(O,{icon:e.icon,size:16})),vn=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),zo=(e,a)=>{let n=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let o=vn(n);if(!o.length)return;let r=o.indexOf(document.activeElement);(e.key==="ArrowDown"?o[(r+1)%o.length]:o[(r-1+o.length)%o.length]).focus()},sc=({item:e,onPick:a})=>{let[n,o]=k(!1),[r,i]=k({left:!1,up:!1}),s=G(null),c=G(null),l=G(null),d=p=>{if(clearTimeout(l.current),!n&&s.current){let h=s.current.getBoundingClientRect(),b=e.items.filter(Boolean).length;i({left:h.right+288>window.innerWidth,up:h.top+b*34+16>window.innerHeight})}o(p?"focus":!0)},u=()=>{clearTimeout(l.current),l.current=setTimeout(()=>o(!1),180)};F(()=>()=>clearTimeout(l.current),[]),F(()=>{if(n!=="focus"||!c.current)return;let p=vn(c.current)[0];p&&p.focus()},[n]);let m=()=>{o(!1),s.current?.querySelector("button")?.focus()};return t("div",{ref:s,className:"relative",onMouseEnter:()=>d(!1),onMouseLeave:u},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:zs(e,n),onClick:()=>n?o(!1):d(!0),onKeyDown:p=>{p.key==="ArrowRight"&&(p.preventDefault(),p.stopPropagation(),d(!0))}},t(Fs,{item:e}),t("span",{className:"truncate flex-1"},e.label),t(O,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:c,role:"menu","aria-label":e.label,className:`absolute z-10 ${Ro} ${Io} ${r.left?"right-full mr-1":"left-full ml-1"} ${r.up?"bottom-0":"-top-1"}`,onKeyDown:p=>zo(p,m)},t(Fo,{items:e.items,onPick:a})))},Fo=({items:e,onPick:a})=>t(w,null,e.filter(Boolean).map((n,o)=>{if(n==="separator")return t("div",{key:`sep${o}`,role:"separator",className:"my-1 mx-1.5 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(sc,{key:n.label,item:n,onPick:a});let r=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:r?"menuitemcheckbox":"menuitem","aria-checked":r?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:zs(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(Fs,{item:n}),t("span",{className:"truncate"},n.label))})),Bs=(e,a,n,o)=>{F(()=>{if(!e)return;let r=()=>n(),i=c=>{a.current&&!a.current.contains(c.target)&&n()},s=c=>{c.key==="Escape"&&(c.preventDefault(),n())};return document.addEventListener("mousedown",i,!0),document.addEventListener("keydown",s),o&&(document.addEventListener("scroll",r,!0),window.addEventListener("resize",r),window.addEventListener("blur",r)),()=>{document.removeEventListener("mousedown",i,!0),document.removeEventListener("keydown",s),o&&(document.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r),window.removeEventListener("blur",r))}},[e])},ic=({menu:e,onClose:a})=>{let n=G(null);return Be(()=>{let o=n.current;if(!e||!o)return;let r=o.offsetWidth,i=o.offsetHeight,s=Math.max(8,Math.min(e.x,window.innerWidth-r-8)),c=e.y+i+8>window.innerHeight?Math.max(8,e.y-i):e.y;o.style.left=`${s}px`,o.style.top=`${c}px`;let l=vn(o)[0];l&&l.focus({preventScroll:!0})},[e]),Bs(!!e,n,a,!0),e?t("div",{ref:n,role:"menu","aria-label":e.title||"Actions",className:`fixed z-50 ${Ro} ${Io}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:o=>{o.preventDefault(),o.stopPropagation()},onKeyDown:o=>zo(o)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(Fo,{items:e.items,onPick:a})):null},yn=({items:e,label:a="More actions",icon:n="more",align:o="right",className:r=""})=>{let[i,s]=k(!1),c=G(null),l=G(null);Bs(i,c,()=>s(!1),!0),Be(()=>{let u=l.current;if(!i||!u||!c.current)return;let m=c.current.getBoundingClientRect(),p=u.offsetWidth,h=u.offsetHeight,b=Math.max(8,Math.min(o==="left"?m.left:m.right-p,window.innerWidth-p-8)),f=m.bottom+4+h+8>window.innerHeight?Math.max(8,m.top-4-h):m.bottom+4;u.style.left=`${b}px`,u.style.top=`${f}px`,u.style.visibility="visible";let x=vn(u)[0];x&&x.focus({preventScroll:!0})},[i]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${r}`,ref:c},t("button",{type:"button",onClick:()=>s(!i),"aria-haspopup":"menu","aria-expanded":i,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(O,{icon:n,size:16})),i&&t("div",{ref:l,role:"menu","aria-label":a,className:`fixed z-50 text-left ${Ro} ${Io}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:u=>zo(u)},t(Fo,{items:d,onPick:()=>s(!1)}))):null},Bo=(e=!0)=>{F(()=>{if(!e)return;let a=n=>{let o=n.target;o&&o.closest&&o.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||n.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},Ot=ic;var lc={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name"},js=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],ta)?null:a.getData(ta)||"pending"},Us={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},cc={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},dc=.75,uc=.25,pc=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},mc=(e,a,n,o,r)=>{let i={};if(a)return e.forEach((u,m)=>{i[u]={c:Math.floor(m/r),r:m%r}}),i;let s=new Set,c=(u,m)=>`${u},${m}`,l=[];e.forEach(u=>{let m=n[u];m&&m.c<o&&m.r<r&&!s.has(c(m.c,m.r))?(i[u]={c:m.c,r:m.r},s.add(c(m.c,m.r))):l.push(u)});let d=0;return l.forEach(u=>{for(;s.has(c(Math.floor(d/r),d%r));)d+=1;i[u]={c:Math.floor(d/r),r:d%r},s.add(c(i[u].c,i[u].r))}),i},Hs=1120,Ws=740,aa=30,gc=e=>{let[a,n]=k({w:1280,h:720});return F(()=>{let o=e.current;if(!o)return;let r=()=>n({w:o.clientWidth,h:o.clientHeight});if(r(),typeof ResizeObserver>"u")return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r);let i=new ResizeObserver(r);return i.observe(o),()=>i.disconnect()},[]),a},fc=({apps:e=[],renderApp:a,title:n,logo:o,tray:r,wallpaper:i,storageKey:s="oneui_desktop",defaultIcons:c,initialApp:l,onFocusChange:d,onHelp:u,clock:m=!0,onClockSettings:p,openRef:h,footer:b,text:f})=>{let x={...lc,...f},_=e.filter(g=>g&&g.id),$=_.filter(g=>!g.href),U=G(null),C=gc(U),[E,W]=k(()=>Ds(s,c||$.map(g=>g.id))),[Q,L]=k(null),[T,R]=k(!1),[B,I]=k(null),[K,N]=k(null),[A,ee]=k({}),[oe,$e]=k(null),de=G(null),ce=g=>$.find(M=>M.id===g),fe=E.wins.filter(g=>ce(g.id)),De=E.stack.filter(g=>fe.some(M=>M.id===g)),Fe=De.filter(g=>{let M=fe.find(S=>S.id===g);return M&&!M.min}),Le=Fe.length?Fe[Fe.length-1]:null;F(()=>{let g=setTimeout(()=>Is(s,E),300);return()=>clearTimeout(g)},[E,s]),F(()=>{d&&Le&&d(Le)},[Le]);let ct=g=>M=>{let S=(typeof g=="function"?g():g)||[];S.filter(Boolean).length&&(M.preventDefault(),M.stopPropagation(),$e({x:M.clientX,y:M.clientY,items:S}))},ua=(g,M)=>W(S=>({...S,wins:S.wins.map(q=>q.id===g?{...q,...M}:q)})),pa=(g,M)=>({...g,stack:g.stack.filter(S=>S!==M).concat(M)}),Wt=mt(g=>{W(M=>{let S=M.wins.find(Y=>Y.id===g);if(!S||M.stack[M.stack.length-1]===g&&!S.min)return M;let q=pa(M,g);return S.min?{...q,wins:q.wins.map(Y=>Y.id===g?{...Y,min:!1}:Y)}:q})},[]),Ve=mt(g=>{let M=_.find(S=>S.id===g&&S.href);if(M){window.open(M.href,"_blank","noopener");return}de.current=null,W(S=>{if(S.wins.some(Ae=>Ae.id===g)){let Ae=pa(S,g);return{...Ae,wins:Ae.wins.map(Xn=>Xn.id===g?{...Xn,min:!1}:Xn)}}let q=S.wins.length%8,Y=U.current?{w:U.current.clientWidth,h:U.current.clientHeight}:C,re=Math.min(Hs,Y.w-48),ot=Math.min(Ws,Y.h-32),we=La(S.geo[g]||{w:re,h:ot,x:Math.max(0,Math.min(140+q*aa,Y.w-re-8)),y:Math.max(0,Math.min(12+q*aa,Y.h-ot-8))},Y);return{...S,wins:S.wins.concat({id:g,...we,min:!1}),stack:S.stack.filter(Ae=>Ae!==g).concat(g)}})},[C,e]);F(()=>{h&&(h.current=Ve)},[Ve]),F(()=>{l&&ce(l)&&!E.wins.length&&Ve(l)},[]);let qt=g=>W(M=>{let S=M.wins.find(q=>q.id===g);return{...M,wins:M.wins.filter(q=>q.id!==g),stack:M.stack.filter(q=>q!==g),geo:S?{...M.geo,[g]:{x:S.x,y:S.y,w:S.w,h:S.h}}:M.geo}}),yt=g=>ua(g,{min:!0}),wt=(g,M)=>W(S=>{let q=pa(S,g);return{...q,wins:q.wins.map(Y=>Y.id===g?{...Y,min:!1,snap:M}:Y)}}),ja=g=>{let M=E.wins.find(S=>S.id===g);wt(g,M&&M.snap==="max"?void 0:"max")},Kn=g=>{let M=fe.find(S=>S.id===g);M&&(!M.min&&g===Le?yt(g):Wt(g))},dt=()=>{if(Fe.length)de.current=Fe.slice(),W(g=>({...g,wins:g.wins.map(M=>({...M,min:!0}))}));else if(de.current){let g=de.current;de.current=null,W(M=>({...M,wins:M.wins.map(S=>g.indexOf(S.id)!==-1?{...S,min:!1}:S),stack:M.stack.filter(S=>g.indexOf(S)===-1).concat(g)}))}},ma=()=>W(g=>{let M=g.stack.filter(Y=>g.wins.some(re=>re.id===Y&&!re.min)),S=Math.min(Hs,C.w-48-M.length*aa),q=Math.min(Ws,C.h-16-M.length*aa);return{...g,wins:g.wins.map(Y=>{let re=M.indexOf(Y.id);return re===-1?Y:{...Y,snap:void 0,...La({x:24+re*aa,y:8+re*aa,w:S,h:q},C)}})}}),y=()=>W(g=>{let M=g.stack.filter(we=>g.wins.some(Ae=>Ae.id===we&&!Ae.min)),S=M.length;if(!S)return g;let q=Math.max(1,Math.min(S,Math.round(Math.sqrt(S*(C.w/C.h)/1.4))||1)),Y=Math.ceil(S/q),re=Math.floor(C.w/q),ot=Math.floor(C.h/Y);return{...g,wins:g.wins.map(we=>{let Ae=M.indexOf(we.id);return Ae===-1?we:{...we,snap:void 0,x:Ae%q*re,y:Math.floor(Ae/q)*ot,w:Math.max(Ta,re),h:Math.max(Oa,ot)}})}}),P=()=>W(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((M,S)=>({...M,[S.id]:{x:S.x,y:S.y,w:S.w,h:S.h}}),g.geo)})),D=g=>W(M=>({...M,shortcuts:M.shortcuts.indexOf(g)===-1?M.shortcuts.concat(g):M.shortcuts.filter(S=>S!==g)})),J=g=>W(M=>({...M,pinned:M.pinned.indexOf(g)===-1?M.pinned.concat(g):M.pinned.filter(S=>S!==g)})),se=(g,M)=>W(S=>{let q=ce(g),Y={...S.names},re=(M||"").trim().slice(0,40);return!re||q&&re===q.label?delete Y[g]:Y[g]=re,{...S,names:Y}}),ie=g=>E.names[g.id]||g.label,ye=()=>W(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((M,S)=>{let q=(g.names[M]||ce(M)&&ce(M).label||M).toLowerCase(),Y=(g.names[S]||ce(S)&&ce(S).label||S).toLowerCase();return q<Y?-1:q>Y?1:0})}));F(()=>{let g=()=>setTimeout(()=>{let M=document.activeElement;if(M&&M.tagName==="IFRAME"){let S=M.closest("[data-win]");S&&Wt(S.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[Wt]),F(()=>{let g=M=>{if(!M.altKey||!M.shiftKey||M.ctrlKey||M.metaKey)return;let S=M.key.toLowerCase();S==="w"&&Le&&(M.preventDefault(),qt(Le)),S==="m"&&Le&&(M.preventDefault(),yt(Le)),S==="d"&&(M.preventDefault(),dt())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),F(()=>{W(g=>{let M=!1,S=g.wins.map(q=>{let Y=La(q,C);return Y.x!==q.x||Y.y!==q.y||Y.w!==q.w||Y.h!==q.h?(M=!0,{...q,...Y}):q});return M?{...g,wins:S}:g})},[C.w,C.h]);let Me=()=>({label:x.pinnedNames,checked:E.pinnedNames,onClick:()=>W(g=>({...g,pinnedNames:!g.pinnedNames}))}),kt=(g,M)=>()=>{let S=ce(g);if(!S)return[];let q=fe.find(re=>re.id===g);return[!(q&&!q.min&&g===Le)&&{label:q?q.min?x.restore:x.bringFront:x.open,icon:q&&q.min?"restoreWindow":"expand",onClick:()=>Ve(g)},!q&&{label:x.openMax,icon:"maximize",onClick:()=>{Ve(g),wt(g,"max")}},q&&!q.min&&{label:x.minimize,icon:"minimize",onClick:()=>yt(g)},q&&{label:q.snap==="max"?x.restoreSize:x.maximize,icon:q.snap==="max"?"restoreWindow":"maximize",onClick:()=>ja(g)},q&&{label:x.leftHalf,icon:"snapLeft",onClick:()=>wt(g,"left")},q&&{label:x.rightHalf,icon:"snapRight",onClick:()=>wt(g,"right")},"separator",E.shortcuts.indexOf(g)===-1?{label:x.addDesktop,icon:"plus",onClick:()=>W(re=>({...re,shortcuts:re.shortcuts.concat(g),hideIcons:!1}))}:{label:x.removeDesktop,icon:"trash",onClick:()=>D(g)},{label:E.pinned.indexOf(g)===-1?x.pin:x.unpin,icon:"pin",onClick:()=>J(g)},M==="desktop"&&{label:x.rename,icon:"edit",onClick:()=>I(g)},M==="desktop"&&E.names[g]&&{label:x.ownName,icon:"refresh",onClick:()=>se(g,"")},u&&{label:`${x.help}: ${S.label}`,icon:"help",onClick:()=>u(g)},q&&{label:x.reload,icon:"refresh",onClick:()=>ee(re=>({...re,[g]:(re[g]||0)+1}))},M==="taskbar"&&"separator",M==="taskbar"&&Me(),q&&"separator",q&&{label:x.close,icon:"close",danger:!0,onClick:()=>qt(g)}]},nt=()=>[Me(),"separator",{label:x.showDesktop,icon:"showDesktop",onClick:dt},{label:x.cascade,icon:"layers",onClick:ma,disabled:!Fe.length},{label:x.tile,icon:"apps",onClick:y,disabled:!Fe.length}],Ua=E.shortcuts.map(ce).filter(Boolean),Ha=pc(),Wa=Us[E.iconSize].w*Ha,qa=Us[E.iconSize].h*Ha,Vt=dc*Ha,ut=uc*Ha,Vr=Math.max(1,Math.floor((C.w-2*Vt+ut)/(Wa+ut))),Jn=Math.max(1,Math.floor((C.h-2*Vt+ut)/(qa+ut))),_t=mc(Ua.map(g=>g.id),E.autoArrange,E.iconPos,Vr,Jn),Gr=g=>({left:`${Vt+g.c*(Wa+ut)}px`,top:`${Vt+g.r*(qa+ut)}px`,width:`${Wa}px`,height:`${qa}px`}),Kr=g=>{let M=U.current.getBoundingClientRect(),S=Math.max(0,Math.floor((g.clientX-M.left-Vt)/(Wa+ut))),q=Math.max(0,Math.min(Jn-1,Math.floor((g.clientY-M.top-Vt)/(qa+ut))));return{c:E.autoArrange?S:Math.min(Vr-1,S),r:q}},dl=(g,M)=>W(S=>{let q=S.shortcuts.indexOf(g)===-1?S.shortcuts.concat(g):S.shortcuts.slice();if(S.autoArrange){let we=q.filter(Ae=>Ae!==g);return we.splice(Math.min(M.c*Jn+M.r,we.length),0,g),{...S,shortcuts:we,hideIcons:!1}}let Y={};Object.keys(_t).forEach(we=>{Y[we]={..._t[we]}});let re=Y[g],ot=Object.keys(Y).find(we=>we!==g&&Y[we].c===M.c&&Y[we].r===M.r);return ot&&(re?Y[ot]=re:delete Y[ot]),Y[g]={c:M.c,r:M.r},{...S,shortcuts:q,iconPos:Y,hideIcons:!1}}),ul=()=>W(g=>{if(g.autoArrange){let S={};return Object.keys(_t).forEach(q=>{S[q]={..._t[q]}}),{...g,autoArrange:!1,iconPos:S}}let M=g.shortcuts.slice().sort((S,q)=>{let Y=_t[S],re=_t[q];return!Y||!re?(Y?-1:0)+(re?1:0):Y.c-re.c||Y.r-re.r});return{...g,autoArrange:!0,shortcuts:M}}),Ye=i&&i.set?i:null,Yn=Ye?Ye.current:i&&(i.style||i.className)?i:Sa("wash"),pl=()=>[{label:x.view,icon:"apps",items:[{label:x.large,checked:E.iconSize==="lg",onClick:()=>W(g=>({...g,iconSize:"lg"}))},{label:x.medium,checked:E.iconSize==="md",onClick:()=>W(g=>({...g,iconSize:"md"}))},{label:x.small,checked:E.iconSize==="sm",onClick:()=>W(g=>({...g,iconSize:"sm"}))},"separator",{label:E.hideIcons?x.showIcons:x.hideIcons,icon:E.hideIcons?"expand":"ban",onClick:()=>W(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:x.arrange,icon:"list",items:[{label:x.autoArrange,checked:E.autoArrange,onClick:ul},{label:x.sortName,icon:"list",onClick:ye,disabled:E.shortcuts.length<2},"separator",{label:x.cascade,icon:"layers",onClick:ma,disabled:!Fe.length},{label:x.tile,icon:"apps",onClick:y,disabled:!Fe.length}]},Ye&&{label:x.wallpaper,icon:"image",items:[...Na().map(g=>({label:g.label,checked:Ye.id===g.id,onClick:()=>Ye.set(g.id)})),Ye.custom&&{label:Ye.customLabel||"Your picture",checked:Ye.id==="custom",onClick:()=>Ye.set("custom")},"separator",{label:x.ownPicture,icon:"upload",onClick:Ye.choose}]},"separator",{label:x.showDesktop,icon:"showDesktop",onClick:dt},{label:x.closeAll,icon:"close",onClick:P,disabled:!fe.length}];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${Yn.className||""} ${T?"oui-busy":""}`,style:Yn.style},t(Rs,{apps:_,wins:fe,focusedId:Le,title:n,logo:o,text:x,clock:m,onClockSettings:p,onOpen:Ve,onPill:Kn,onPillMenu:g=>ct(kt(g,"taskbar")),appMenu:kt,onContextMenu:ct,pinned:E.pinned,pinnedNames:E.pinnedNames,onBarMenu:ct(nt),onClosePill:qt,onShowDesktop:dt,tray:r,footer:b}),t("div",{ref:U,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:ct(pl),onDragOver:g=>{if(!js(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let M=Kr(g);N(S=>S&&S.c===M.c&&S.r===M.r?S:M)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||N(null)},onDrop:g=>{let M=js(g);N(null),M&&(g.preventDefault(),dl(M,Kr(g)))}},b&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm text-xs text-gray-600 dark:text-gray-300"},b),K&&!E.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:Gr(K)}),!E.hideIcons&&Ua.map(g=>{let M=cc[E.iconSize];return t("div",{key:g.id,className:"absolute",style:Gr(_t[g.id])},t("button",{type:"button",draggable:B!==g.id,onDragStart:S=>{S.dataTransfer.effectAllowed="move",S.dataTransfer.setData(ta,g.id),S.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>N(null),onClick:()=>{B!==g.id&&Ve(g.id)},onKeyDown:S=>{B!==g.id&&(S.key==="Delete"&&(S.preventDefault(),D(g.id)),S.key==="F2"&&(S.preventDefault(),I(g.id)))},onContextMenu:ct(kt(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${M.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${M.tile} shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`},t(O,{icon:g.icon,size:M.glyph})),B===g.id?t("input",{ref:S=>{S&&document.activeElement!==S&&(S.focus(),S.select())},defaultValue:ie(g),maxLength:40,"aria-label":`${x.newName}: ${g.label}`,onClick:S=>S.stopPropagation(),onKeyDown:S=>{S.stopPropagation(),S.key==="Enter"&&(se(g.id,S.currentTarget.value),I(null)),S.key==="Escape"&&I(null)},onBlur:S=>{se(g.id,S.currentTarget.value),I(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${M.text} font-medium leading-tight line-clamp-2 ${Yn.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},ie(g))))})),fe.map(g=>{let M=ce(g.id);return t(Ls,{key:g.id,win:g,app:M,text:x,z:10+2*De.indexOf(g.id),focused:g.id===Le,area:C,areaRef:U,onFocus:()=>Wt(g.id),onChange:S=>ua(g.id,S),onClose:()=>qt(g.id),onMinimize:()=>yt(g.id),onToggleMax:()=>ja(g.id),onSnapPreview:L,onBusy:R,onHelp:u?()=>u(g.id):null,onTitleMenu:ct(kt(g.id,"title"))},t(w,{key:A[g.id]||0},a(g.id,Ve)))}),Q&&(()=>{let g=Lo({snap:Q},C);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})()),t(Ot,{menu:oe,onClose:()=>$e(null)}))},jo=fc;var Vs="(min-width: 768px)",bc=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(Vs).matches,hc=()=>{let[e,a]=k(bc);return F(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia(Vs),o=()=>a(n.matches);return o(),n.addEventListener?n.addEventListener("change",o):n.addListener(o),()=>n.removeEventListener?n.removeEventListener("change",o):n.removeListener(o)},[]),e},qs=({logo:e,title:a,subtitle:n,actions:o,theme:r,account:i,menuButton:s})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},s,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},n))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},o,i?t(cn,{account:i,theme:r}):r&&t(Yt,{...r})))),xc=({nav:e,active:a,onSelect:n,onClose:o,panelRef:r})=>{let i=e.filter(l=>!l.section),s=[...new Set(e.filter(l=>l.section).map(l=>l.section))],c=l=>{let d=!l.href&&l.id===a,u=`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${d?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 font-semibold":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`,m=t(w,null,t(O,{icon:l.icon,size:20,className:d?"":"text-gray-500 dark:text-gray-400"}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},l.label),t(tn,{item:l}),l.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return l.href?t("a",{key:l.id,href:l.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:o,className:u},m):t("button",{key:l.id,type:"button",role:"menuitem",onClick:()=>{o(),n(l.id)},"aria-current":d?"page":void 0,className:u},m)};return t("div",{ref:r,role:"menu","aria-label":"Pages",className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl p-2 origin-bottom-right"},i.map(c),s.map(l=>t("div",{key:l,className:"pt-1.5"},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},l),e.filter(d=>d.section===l).map(c))))},vc=({nav:e,open:a,onClick:n,buttonRef:o})=>{let r=e.flatMap(Mt).filter(l=>l.tone!=="quiet"),i=r.filter(l=>l.tone==="danger"),s=(i.length?i:r).reduce((l,d)=>l+(Number(d.n)||0),0),c=r.map(l=>l.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:o,type:"button",onClick:n,"aria-label":a?"Close the menu":"Open the menu","aria-expanded":a,title:c||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 active:scale-95 transition-transform"},t(O,{icon:a?"close":"menu",size:24}),!a&&s>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${i.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},s>99?"99+":s))},yc=({logo:e,title:a,subtitle:n,actions:o,theme:r,account:i,nav:s=[],active:c,onSelect:l,navMark:d="bar",credits:u=!0,overlays:m=!0,mediaText:p,wallpaper:h,layout:b,renderPage:f,desktop:x,children:_})=>{let $=hc(),[U,C]=k(!0),[E,W]=k(!1),Q=G(null),L=G(null);Xt(E,W,[Q,L]),F(()=>{$&&W(!1)},[$]);let T=r&&{...r,wallpaper:h,layout:b&&f?b:void 0},R={logo:e,title:a,subtitle:n,actions:o,theme:T,account:i},B=!!(b&&f&&b.current==="desktop"&&b.available),I=t(w,null,m&&t(w,null,t(Ca,null),t(Ao,{text:p}),t(To,{text:p,className:!B&&s.length>0?U?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),h&&h.input);if(B)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(jo,{apps:s,renderApp:f,title:a,logo:e,wallpaper:h,initialApp:c,onFocusChange:l,footer:u?t(Tt,{compact:!0}):null,tray:t(w,null,o,i?t(cn,{account:i,theme:T}):T&&t(Yt,{...T})),...x}),I);let K=h?h.current:null,N=K?`${K.className||""} ${K.id!=="wash"?"has-wallpaper":""}`:"app-wash",A=K&&K.style;return $?t("div",{className:`flex h-dvh flex-col ${N} text-gray-900 dark:text-gray-100`,style:A},t(qs,{...R,menuButton:s.length>0&&t("button",{type:"button",onClick:()=>C(!U),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":U?"Sidebar with icons only":"Sidebar with names",title:U?"Sidebar with icons only":"Sidebar with names","aria-expanded":U},t(O,{icon:U?"sidebarIcons":"sidebarText",size:20}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},s.length>0&&t(uo,{items:s,active:c,onSelect:l,mark:d,open:U,footer:u?t(Tt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},_)),I):t("div",{className:`min-h-dvh ${N} text-gray-900 dark:text-gray-100`,style:A&&{...A,backgroundAttachment:"fixed"}},t(qs,{...R}),t("main",{className:`min-w-0 px-4 pt-2 ${s.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},_,u&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(Tt,{compact:!0}))),s.length>0&&t(w,null,E&&t(xc,{nav:s,active:c,onSelect:l,onClose:()=>W(!1),panelRef:Q}),t(vc,{nav:s,open:E,onClick:()=>W(!E),buttonRef:L})),I)},Uo=yc;var wc="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",Gs={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},Ks={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},kc=({children:e,variant:a="primary",size:n="sm",icon:o,iconOnly:r=!1,spin:i=!1,className:s="",...c})=>{let l=r&&typeof e=="string"?e:void 0,d=r?n==="xs"?14:16:n==="xs"?12:14;return t("button",{type:"button",title:l,"aria-label":l,className:`${wc} ${Gs[a]||Gs.primary} ${Ks[n]||Ks.sm} ${r?n==="xs"?"px-1.5!":"px-2!":""} ${s}`,...c},o&&t(O,{icon:o,size:d,className:i?"shrink-0 animate-spin":"shrink-0"}),!r&&e)},z=kc;var _c={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Nc=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Sc=({kind:e="restart",name:a="The server",check:n=Nc,onBack:o=()=>window.location.reload(),text:r})=>{let i={..._c,...r},s=$=>typeof i[$]=="function"?i[$](a):i[$],[c,l]=k(!1),[d,u]=k(!1),[m,p]=k(!1);F(()=>{let $=Date.now(),U=!1,C=!1,E=null,W=async()=>{if(U)return;let Q=await n();if(U)return;if(!Q&&!C&&(C=!0,l(!0)),Q&&C&&e!=="shutdown"){u(!0),E=setTimeout(o,2500);return}if(!Q&&e==="shutdown")return;let L=Date.now()-$;(!C&&L>2*60*1e3||L>10*60*1e3)&&p(!0),E=setTimeout(W,3e3)};return E=setTimeout(W,2e3),()=>{U=!0,clearTimeout(E)}},[e]);let h=e==="shutdown",b=h&&c,f=d||b?"done":m?"late":"waiting",x=s(h?b?"off":"shuttingDown":d?"back":m?c?"late":"notRestarted":"restarting"),_=s(h?b?"offHint":"shutdownHint":d?"reloading":m?c?"slow":"stillAnswering":c?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":x},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${f==="done"?h?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":f==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},f==="done"?t(O,{icon:h?"power":"check",size:30}):f==="late"?t(O,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},x),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},_),(f==="late"||f==="done"&&!h)&&t("div",{className:"mt-6 flex justify-center"},t(z,{icon:"refresh",onClick:()=>window.location.reload()},i.reload))))},Ho=Sc;var Cc=({tab:e,icon:a=e?.icon,title:n=e?.label,subtitle:o=e?.subtitle,warning:r=e?.warning,onHelp:i,helpLabel:s="Help",tabs:c,children:l})=>{let d=lo(Ea),u=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(O,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},n),o&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},o),r&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(O,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,r)))),(l||i)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},l,i&&t("button",{type:"button",onClick:i,title:s,"aria-label":s,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return c?t("div",null,u,t("div",{className:"mt-4"},c)):u},Ze=Cc;var Mc=({items:e,value:a,onChange:n})=>t("div",{role:"tablist",className:"flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"},e.map(o=>{let r=o.id===a;return t("button",{key:o.id,type:"button",role:"tab","aria-selected":r,onClick:()=>n(o.id),className:`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${r?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},o.icon&&t(O,{icon:o.icon,size:16,className:"shrink-0"}),t("span",null,o.label),o.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},o.count),r&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),wn=Mc;var $c=({title:e,subtitle:a,children:n,className:o="",bodyClass:r="p-4",actions:i,icon:s,iconTone:c,iconSpin:l=!1,overflow:d="hidden",glass:u=!1,state:m,...p})=>t("div",{...p,"data-oui-state":m||void 0,className:`panel ${u?"panel-glass":""} rounded-2xl ${d==="visible"?"overflow-visible":"overflow-hidden"} ${o}`},(e||i)&&t("div",{className:"px-4 py-3 rounded-t-2xl bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0"},s&&t(Ie,{icon:s,tone:c,spin:l}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),i&&t("div",{className:"flex items-center gap-2 shrink-0"},i)),t("div",{className:r},n)),Re="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",ge=({label:e,value:a,mono:n=!0,className:o="",state:r})=>t("div",{className:`${Re} px-3 py-2 ${o}`,"data-oui-state":r||void 0},t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("div",{className:`text-sm text-gray-900 dark:text-white ${n?"font-mono":"font-medium"} wrap-break-word`},a)),le=$c;var Ac=({items:e,value:a,onChange:n,className:o="",size:r="sm"})=>t("div",{role:"tablist",className:`flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl bg-gray-200/60 dark:bg-gray-800/80 ${o}`},e.map(i=>{let s=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":s,title:i.title,disabled:i.disabled,onClick:()=>n(i.id),className:`whitespace-nowrap ${r==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${s?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},i.label,i.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${s?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},i.count))})),Qe=Ac;var _e=16,ft=12,bt=8,Ec=({W:e,H:a,t:n,h:o,x:r,flat:i})=>{let s=e+r;return[`M${_e} 0H${e-_e}A${_e} ${_e} 0 0 1 ${e} ${_e}`,i?`V${n}`:`V${n-bt}A${bt} ${bt} 0 0 0 ${e+bt} ${n}`,`H${s-ft}A${ft} ${ft} 0 0 1 ${s} ${n+ft}V${n+o-ft}A${ft} ${ft} 0 0 1 ${s-ft} ${n+o}`,`H${e+bt}A${bt} ${bt} 0 0 0 ${e} ${n+o+bt}`,`V${a-_e}A${_e} ${_e} 0 0 1 ${e-_e} ${a}H${_e}A${_e} ${_e} 0 0 1 0 ${a-_e}V${_e}A${_e} ${_e} 0 0 1 ${_e} 0Z`].join("")},Tc=(e,a,n)=>{let o=e.W+e.x,r=a?"":` transform="translate(${o} 0) scale(-1 1)"`,i=`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${e.H}" viewBox="0 0 ${o} ${e.H}"><path${r} d="${Ec(e)}" ${n}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(i)}")`},Oc=({tabs:e=[],value:a,onChange:n,side:o="right",size:r="sm",title:i,subtitle:s,icon:c,actions:l,header:d=!0,glass:u=!1,bodyClass:m,className:p="",label:h="Views",children:b})=>{let f=G(null),x=G(null),_=o!=="left",$=r==="lg",U=e.find(I=>I.id===a)||e[0],C=d&&(i!==void 0?!!(i||l):!!(U&&U.label)),[E,W]=k(null);Be(()=>{let I=x.current&&x.current.querySelector('[role="tabpanel"]'),K=C&&I?I.firstElementChild:null;if(!K){W(null);return}let N=()=>W(K.offsetHeight);if(N(),typeof ResizeObserver>"u")return;let A=new ResizeObserver(N);return A.observe(K),()=>A.disconnect()},[C,a]);let[Q,L]=k(null),T=U&&e[0]&&U.id===e[0].id;Be(()=>{let I=x.current&&x.current.querySelector('[role="tabpanel"]');if(!I||!f.current)return;let K=()=>{let A=f.current.querySelector('[aria-selected="true"]');if(!A||!f.current.offsetParent){L(null);return}let ee=I.getBoundingClientRect(),oe=A.getBoundingClientRect();L({W:Math.round(ee.width),H:Math.round(ee.height),t:Math.round(oe.top-ee.top),h:Math.round(oe.height),x:($?44:36)-2,flat:C&&T})};if(K(),typeof ResizeObserver>"u")return;let N=new ResizeObserver(K);return N.observe(I),N.observe(f.current),()=>N.disconnect()},[a,$,C,e.length]);let B=t("div",{ref:f,role:"tablist","aria-label":h,"aria-orientation":"vertical",onKeyDown:I=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(I.key)===-1)return;I.preventDefault();let K=e.filter(oe=>!oe.disabled),N=K.findIndex(oe=>oe.id===a),A=N;I.key==="ArrowDown"&&(A=(N+1)%K.length),I.key==="ArrowUp"&&(A=(N-1+K.length)%K.length),I.key==="Home"&&(A=0),I.key==="End"&&(A=K.length-1),n(K[A].id);let ee=f.current&&f.current.querySelector(`[data-tab="${K[A].id}"]`);ee&&ee.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${$?"w-11":"w-9"} pb-6 ${C?"":"pt-6"} ${_?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:C?{paddingTop:`${E??60}px`}:void 0},e.map(I=>{let K=I.id===U?.id,N=I.count!=null&&I.count!==0;return t("button",{key:I.id,type:"button",role:"tab","data-tab":I.id,"aria-selected":K,"aria-label":I.label,tabIndex:K?0:-1,disabled:I.disabled,onClick:()=>n(I.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${_?"rounded-r-xl":"rounded-l-xl"} ${$?`${_?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${K?`panel oui-sidetab-on ${$?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${$?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},K&&!(C&&I.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${_?"oui-curve-tl":"oui-curve-tr"}`}),K&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${_?"oui-curve-bl":"oui-curve-br"}`}),t(O,{icon:I.icon||"layers",size:16,className:`shrink-0 ${$?_?"rotate-90":"-rotate-90":""}`}),$&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${_?"":"rotate-180"}`},I.label),N&&t("span",{className:`absolute -top-1 ${_?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${I.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},I.count>99?"99+":I.count),!K&&!$&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${_?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},I.label,N?` \xB7 ${I.count}`:""))}));return t("div",{className:p},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(Qe,{size:"xs",value:a,onChange:n,items:e.map(I=>({id:I.id,label:I.label,count:I.count,disabled:I.disabled}))})),t("div",{ref:x,className:`relative isolate flex items-stretch ${Q?"oui-has-shape":""}`},B,t(le,{role:"tabpanel","aria-label":U?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${_?"order-1":"order-2"} ${Q?`oui-tabbed ${_?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:Q?{"--oui-x":`${Q.x}px`,"--oui-shape":Tc(Q,_,'fill="#000"')}:void 0,glass:u,bodyClass:m,title:d?i!==void 0?i:U?.label:void 0,subtitle:d?i!==void 0?s:U?.subtitle:void 0,icon:d?i!==void 0?c:U?.icon:void 0,actions:d?l:void 0},b)))},Pa=Oc;var Lc=({tabs:e,value:a,onChange:n,children:o,className:r="",glass:i=!1})=>e.length===1?t(le,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:r,glass:i},o):t("div",{className:`panel ${i?"panel-glass":""} rounded-2xl overflow-hidden ${r}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((s,c)=>{let l=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":l,onClick:()=>n(s.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${c>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${l?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},s.icon&&t(Ie,{icon:s.icon,tone:s.iconTone,className:l?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${l?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},s.title),s.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},s.subtitle)),l&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},o)),Wo=Lc;var Js={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Pc=({status:e="default",label:a,title:n,children:o,className:r=""})=>t("span",{title:n,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${Js[e]||Js.default} ${r}`},a??o);var Ne=Pc;var Ys={md:{track:"h-6 w-11",knob:"h-5 w-5",on:"translate-x-5"},sm:{track:"h-5 w-9",knob:"h-4 w-4",on:"translate-x-4"}},Dc=({checked:e,onChange:a,disabled:n,label:o,size:r="md",className:i="",children:s})=>{let c=Ys[r]||Ys.md,l=t("button",{type:"button",role:"switch","aria-checked":e,"aria-label":s?void 0:o,disabled:n,onClick:()=>!n&&a(!e),className:`relative inline-flex ${c.track} shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${n?"opacity-50 cursor-not-allowed":""} ${s?"":i}`},t("span",{className:`pointer-events-none inline-block ${c.knob} rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${e?c.on:"translate-x-0"}`}));return s?t("label",{className:`inline-flex items-start gap-3 ${r==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${n?"cursor-default":"cursor-pointer"} ${i}`},l,t("span",{className:"min-w-0 pt-0.5 select-none"},s)):l},Ke=Dc;var Ic=(e,a,n)=>n>a?Math.min(1,Math.max(0,(Number(e)-a)/(n-a))):0;function Da({value:e,min:a=0,max:n=100,step:o=1,onInput:r,onChange:i,format:s=String,showValue:c=!0,ends:l=!1,disabled:d,className:u="",...m}){let p=Ic(e,a,n),h=s(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${u}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":p}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:n,step:o,value:e,disabled:d,"aria-valuetext":h,onInput:b=>r&&r(Number(b.currentTarget.value)),onChange:b=>i&&i(Number(b.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},h)),l&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,s(a)),t("span",null,s(n)))),c&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},h))}function kn({items:e,value:a,onChange:n,names:o,disabled:r,className:i="",...s}){let c=e.length,l=Math.max(0,e.findIndex(_=>_.id===a)),d=c>1?l/(c-1):0,u=(o||(c<=5?"all":"value"))==="all",[m,p]=k(!1),h=G(null);Be(()=>{let _=h.current;if(!_)return;let $=()=>{let C=[..._.children].map(W=>W.getBoundingClientRect()),E=!1;if(C.some(W=>W.width>0))for(let W=0;W+1<C.length;W++)C[W].right+8>C[W+1].left&&(E=!0);p(E)};$();let U=typeof ResizeObserver<"u"?new ResizeObserver($):null;return U&&U.observe(_),()=>U&&U.disconnect()},[u,c,e.map(_=>_.label).join(`
`)]);let b=u&&!m,f=_=>c>1?`calc(12px + (100% - 24px) * ${_/(c-1)})`:"12px",x=e[l]?e[l].label:"";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${r?"opacity-50":""} ${i}`},t("div",{className:"relative flex-1 min-w-0 py-0.5",style:{"--p":d}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((_,$)=>t("span",{key:_.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${$<=l?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:f($)}}))),u&&t("div",{"aria-hidden":"true",ref:h,className:`relative ${b?"h-5 mt-1":"h-0 invisible"}`},e.map((_,$)=>t("span",{key:_.id,className:`absolute top-0 whitespace-nowrap text-xs ${$===0?"":$===c-1?"-translate-x-full":"-translate-x-1/2"}
                  ${$===l?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:$===0?"0":$===c-1?"100%":f($)}},_.label))),t("input",{...s,type:"range",className:`oui-slider-input peer absolute top-0 left-0.5 ${b?"h-[52px]":"h-7"}`,style:{width:"calc(100% - 4px)"},min:0,max:Math.max(0,c-1),step:1,value:l,disabled:r,"aria-valuetext":x,onInput:_=>{let $=e[Number(_.currentTarget.value)];$&&$.id!==a&&n&&n($.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))"}})),!b&&t("span",{className:"shrink-0 min-w-[3.5rem] leading-7 text-sm font-medium text-gray-900 dark:text-white"},x))}var Xs=e=>`oneui_autorefresh:${e}`,qo=(e,a=!0)=>{let[n,o]=k(()=>{try{let i=localStorage.getItem(Xs(e));return i?i==="on":a}catch{return a}});return[n,i=>{o(i);try{localStorage.setItem(Xs(e),i?"on":"off")}catch{}}]},Rc=({on:e,onChange:a,onRefresh:n,busy:o=!1,every:r,label:i="Auto-refresh",refreshLabel:s="Refresh"})=>t("div",{className:"flex items-center gap-3"},t("span",{title:r?`Updating every ${r}s`:void 0},t(Ke,{checked:e,onChange:a},i)),n&&t(z,{variant:"secondary",icon:"refresh",spin:o,onClick:n,disabled:o},s)),Vo=Rc;var zc="dark:bg-blue-500/20! dark:text-blue-300!",Fc="py-0! text-[10px]!",Zs={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Bc=({items:e,className:a="",joined:n=!1,small:o=!1})=>{let r=(e||[]).filter(Boolean);if(!r.length)return null;let i=s=>t(w,null,s.icon&&t(O,{icon:s.icon,size:o?10:11,className:s.flip?"rotate-180":""}),s.label);return n&&r.length>1?t("span",{className:`inline-flex items-stretch rounded-full overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${o?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},r.map((s,c)=>t("span",{key:`${c}-${s.label}`,title:s.title,className:`inline-flex items-center gap-1 px-2 ${o?"":"py-0.5"} ${s.mono?"font-mono":""} ${s.tone||Zs[s.status]||Zs.default}`},i(s)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${o?"shrink-0":""} ${a}`},r.map((s,c)=>s.tone?t("span",{key:`${c}-${s.label}`,title:s.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${o?"text-[10px]":"py-0.5 text-xs"} ${s.mono?"font-mono":""} ${s.tone}`},i(s)):t(Ne,{key:`${c}-${s.label}`,status:s.status,title:s.title,className:`px-2! font-medium! tabular-nums ${s.status==="info"?zc:""} ${o?Fc:""} ${s.mono?"font-mono!":""}`},i(s))))},ht=Bc;var ei=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",Go=22,Qs=2*Math.PI*Go,jc=({pct:e,label:a,value:n,sub:o,title:r,tone:i,size:s=56})=>{let c=e!=null&&!Number.isNaN(Number(e)),l=c?Math.max(0,Math.min(100,Number(e))):0,d=n!==void 0?n:c?`${Math.round(Number(e))}%`:"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:r},t("div",{className:"relative shrink-0",style:{width:`${s}px`,height:`${s}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:Go,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),c&&t("circle",{cx:"28",cy:"28",r:Go,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":Qs,"stroke-dashoffset":Qs*(1-l/100),className:`${i||ei(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${s>=64?"text-xs":"text-[11px]"}`},d)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),o&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},o))},je=jc;var Uc=2e3,ti={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl"},ai=({onClose:e,children:a})=>t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin"},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:e}),t("div",{className:"flex min-h-full items-center justify-center p-2 sm:p-4 box-border"},a)),Hc=({isOpen:e,onClose:a,title:n,children:o,message:r,size:i="md",footer:s,showFooter:c=!0,onConfirm:l,confirmLabel:d="Confirm",confirmVariant:u="primary",confirmIcon:m="check",type:p})=>{let h=p==="success";if(F(()=>{if(!e)return;let x=document.body.style.overflow;document.body.style.overflow="hidden";let _=$=>{$.key==="Escape"&&a&&a()};return document.addEventListener("keydown",_),()=>{document.body.style.overflow=x,document.removeEventListener("keydown",_)}},[e,a]),F(()=>{if(!e||!h||!a)return;let x=setTimeout(a,Uc);return()=>clearTimeout(x)},[e,h,a]),!e)return null;if(h)return t(ai,{onClose:a},t("div",{role:"dialog","aria-modal":"true",className:"relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 text-center",onClick:x=>x.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(O,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},n||"Success"),(r||o)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},r||o)));let f=s===!1||!c?null:s||(l?t(w,null,t(z,{onClick:a,variant:"secondary",icon:"close"},"Cancel"),t(z,{onClick:l,variant:u,icon:m},d)):t(z,{onClick:a,variant:"secondary",icon:"close"},"Close"));return t(ai,{onClose:a},t("div",{role:"dialog","aria-modal":"true","aria-label":typeof n=="string"?n:void 0,className:`relative panel panel-dialog rounded-2xl shadow-2xl ${ti[i]||ti.md} w-full`,onClick:x=>x.stopPropagation()},t("div",{className:"flex items-center justify-between gap-4 px-5 py-3"},t("h2",{className:"text-base font-semibold text-gray-900 dark:text-white"},n),t("button",{type:"button",onClick:a,className:"p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":"Close"},t(O,{icon:"close",size:20}))),t("div",{className:"px-5 py-4 max-h-[75vh] overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible"},o||r&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},r)),f&&t("div",{className:"flex justify-end gap-2 px-5 py-3 rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]"},f)))},Te=Hc;var _n=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let n=document.execCommand("copy");return document.body.removeChild(a),n}catch{return!1}},Wc=({label:e,value:a,className:n=""})=>{let[o,r]=k(""),i=G(null);F(()=>()=>clearTimeout(i.current),[]);let s=mt(async c=>{c.preventDefault(),c.stopPropagation();let l=await _n(a);r(l?"copied":"failed"),clearTimeout(i.current),i.current=setTimeout(()=>r(""),l?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${n}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:s,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${o?"opacity-100":"opacity-0"} ${o==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},o==="failed"?"Press Ctrl+C":o==="copied"?"Copied":"")):null},Nn=Wc;function Vc(e,a){for(var n in a)e[n]=a[n];return e}function ni(e,a){for(var n in e)if(n!=="__source"&&!(n in a))return!0;for(var o in a)if(o!=="__source"&&e[o]!==a[o])return!0;return!1}function oi(e,a){this.props=e,this.context=a}(oi.prototype=new Ge).isPureReactComponent=!0,oi.prototype.shouldComponentUpdate=function(e,a){return ni(this.props,e)||ni(this.state,a)};var ri=te.__b;te.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),ri&&ri(e)};var D0=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var Gc=te.__e;te.__e=function(e,a,n,o){if(e.then){for(var r,i=a;i=i.__;)if((r=i.__c)&&r.__c)return a.__e==null&&(a.__e=n.__e,a.__k=n.__k||[]),r.__c(e,a)}Gc(e,a,n,o)};var si=te.unmount;function pi(e,a,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(o){typeof o.__c=="function"&&o.__c()}),e.__c.__H=null),(e=Vc({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(o){return pi(o,a,n)})),e}function mi(e,a,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(o){return mi(o,a,n)}),e.__c&&e.__c.__P===a&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function Ko(){this.__u=0,this.o=null,this.__b=null}function gi(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function Sn(){this.i=null,this.l=null}te.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),si&&si(e)},(Ko.prototype=new Ge).__c=function(e,a){var n=a.__c,o=this;o.o==null&&(o.o=[]),o.o.push(n);var r=gi(o.__v),i=!1,s=function(){i||o.__z||(i=!0,n.__R=null,r?r(l):l())};n.__R=s;var c=n.__P;n.__P=null;var l=function(){if(!--o.__u){if(o.state.__a){var d=o.state.__a;o.__v.__k[0]=mi(d,d.__c.__P,d.__c.__O)}var u;for(o.setState({__a:o.__b=null});u=o.o.pop();)u.__P=c,u.forceUpdate()}};o.__u++||32&a.__u||o.setState({__a:o.__b=o.__v.__k[0]}),e.then(s,s)},Ko.prototype.componentWillUnmount=function(){this.o=[]},Ko.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),o=this.__v.__k[0].__c;this.__v.__k[0]=pi(this.__b,n,o.__O=o.__P)}this.__b=null}var r=a.__a&&t(w,null,e.fallback);return r&&(r.__u&=-33),[t(w,null,a.__a?null:e.children),r]};var ii=function(e,a,n){if(++n[1]===n[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function Kc(e){return this.getChildContext=function(){return e.context},e.children}function Jc(e){var a=this,n=e.h;if(a.componentWillUnmount=function(){St(null,a.v),a.v=null,a.h=null},a.h&&a.h!==n&&a.componentWillUnmount(),!a.v){for(var o=a.__v;o!==null&&!o.__m&&o.__!==null;)o=o.__;a.h=n,a.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:o.__m},contains:function(){return!0},namespaceURI:n.namespaceURI,insertBefore:function(r,i){this.childNodes.push(r),a.h.insertBefore(r,i)},removeChild:function(r){this.childNodes.splice(this.childNodes.indexOf(r)>>>1,1),a.h.removeChild(r)}}}St(t(Kc,{context:a.context},e.__v),a.v)}function fi(e,a){var n=t(Jc,{__v:e,h:a});return n.containerInfo=a,n}(Sn.prototype=new Ge).__a=function(e){var a=this,n=gi(a.__v),o=a.l.get(e);return o[0]++,function(r){var i=function(){a.props.revealOrder?(o.push(r),ii(a,e,o)):r()};n?n(i):i()}},Sn.prototype.render=function(e){this.i=null,this.l=new Map;var a=ba(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var n=a.length;n--;)this.l.set(a[n],this.i=[1,0,this.i]);return e.children},Sn.prototype.componentDidUpdate=Sn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,n){ii(e,n,a)})};var Yc=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Xc=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Zc=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Qc=/[A-Z0-9]/g,ed=typeof document<"u",td=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ge.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ge.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var li=te.event;te.event=function(e){return li&&(e=li(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var bi,ad={configurable:!0,get:function(){return this.class}},ci=te.vnode;te.vnode=function(e){typeof e.type=="string"&&function(a){var n=a.props,o=a.type,r={},i=o.indexOf("-")==-1;for(var s in n){var c=n[s];if(!(s==="value"&&"defaultValue"in n&&c==null||ed&&s==="children"&&o==="noscript"||s==="class"||s==="className")){var l=s.toLowerCase();s==="defaultValue"&&"value"in n&&n.value==null?s="value":s==="download"&&c===!0?c="":l==="translate"&&c==="no"?c=!1:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?s="ondblclick":l!=="onchange"||o!=="input"&&o!=="textarea"||td(n.type)?l==="onfocus"?s="onfocusin":l==="onblur"?s="onfocusout":Zc.test(s)&&(s=l):l=s="oninput":i&&Xc.test(s)?s=s.replace(Qc,"-$&").toLowerCase():c===null&&(c=void 0),l==="oninput"&&r[s=l]&&(s="oninputCapture"),r[s]=c}}o=="select"&&(r.multiple&&Array.isArray(r.value)&&(r.value=ba(n.children).forEach(function(d){d.props.selected=r.value.indexOf(d.props.value)!=-1})),r.defaultValue!=null&&(r.value=ba(n.children).forEach(function(d){d.props.selected=r.multiple?r.defaultValue.indexOf(d.props.value)!=-1:r.defaultValue==d.props.value}))),n.class&&!n.className?(r.class=n.class,Object.defineProperty(r,"className",ad)):n.className&&(r.class=r.className=n.className),a.props=r}(e),e.$$typeof=Yc,ci&&ci(e)};var di=te.__r;te.__r=function(e){di&&di(e),bi=e.__c};var ui=te.diffed;te.diffed=function(e){ui&&ui(e);var a=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in a&&a.value!==n.value&&(n.value=a.value==null?"":a.value),bi=null};var Se="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/80 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",he="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",it="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var nd=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Ia=e=>String(e).padStart(2,"0"),od=()=>{let e=new Date;return`${Ia(e.getHours())}:${Ia(e.getMinutes())}`},rd=({anchor:e,open:a,onClose:n,children:o,width:r=288})=>{let i=G(null),[s,c]=k(null);if(Be(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(nd()){c({sheet:!0});return}let p=e.current.getBoundingClientRect(),h=i.current?i.current.offsetHeight:320,b=Math.min(Math.max(8,p.left),window.innerWidth-r-8),f=p.bottom+6,x=f+h>window.innerHeight-8&&p.top-h-6>8?p.top-h-6:f;c({top:x,left:b})};d();let u=requestAnimationFrame(d),m=p=>{i.current&&p.target instanceof Node&&i.current.contains(p.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(u),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,r]),F(()=>{if(!a)return;let d=m=>{i.current&&i.current.contains(m.target)||e.current&&e.current.contains(m.target)||n()},u=m=>{m.key==="Escape"&&(m.stopPropagation(),n())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",u,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",u,!0)}},[a,n,e]),!a)return null;let l=s&&s.sheet;return fi(t(w,null,l&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:i,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl text-gray-900 dark:text-gray-100 ${l?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:l?{}:{top:s?s.top:-9999,left:s?s.left:-9999,width:r}},o)),document.body)},Ce=40,sd=5,hi=5,xi=({count:e,step:a=1,value:n,fallback:o,onPick:r,label:i})=>{let s=G(null),[c,l]=k(0),d=G(null),u=G(null),m=Math.floor(hi/2)*e,p=f=>(f%e+e)%e;Be(()=>{let f=(m+(n??o))*Ce;s.current.scrollTop=f,l(f),u.current=n??o},[]),F(()=>{let f=s.current;n==null||p(Math.round(f.scrollTop/Ce))===n||f.scrollTo({top:(m+n)*Ce,behavior:"smooth"})},[n]),F(()=>()=>clearTimeout(d.current),[]);let h=()=>{let f=s.current;l(f.scrollTop);let x=p(Math.round(f.scrollTop/Ce));u.current!==x&&(u.current=x,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let _=Math.round(f.scrollTop/Ce),$=p(_);_!==m+$&&(f.scrollTop=(m+$)*Ce),$!==n&&r($)},150)},b=[];for(let f=0;f<e*hi;f++){let x=(f*Ce-c)/Ce,_=Math.min(Math.abs(x),3);b.push(t("div",{key:f,onClick:()=>s.current.scrollTo({top:f*Ce,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${_<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${Ce}px`,fontSize:_<.5?"22px":"19px",opacity:1-_*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-x*20))}deg)`}},Ia(p(f)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},i),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*Ce}px`,height:`${Ce}px`}}),t("div",{ref:s,onScroll:h,role:"listbox","aria-label":i,tabIndex:0,onKeyDown:f=>{(f.key==="ArrowDown"||f.key==="ArrowUp")&&(f.preventDefault(),s.current.scrollBy({top:f.key==="ArrowDown"?Ce:-Ce,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${Ce*sd}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*Ce}px`}}),b,t("div",{style:{height:`${2*Ce}px`}}))))},Jo="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",id={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},ld=({value:e,onChange:a,step:n=5,start:o="07:00",placeholder:r="--:--",clearable:i=!0,disabled:s,className:c="",label:l="Time",text:d})=>{let u={...id,...d},m=60%n===0&&n>0?n:5,p=G(null),[h,b]=k(!1),[f,x]=k(""),[_,$]=e?e.split(":").map(Number):[null,null],[U,C]=o.split(":").map(Number);F(()=>{h&&x(e||"")},[h,e]);let E=(Q,L,T)=>{a(`${Ia(Q)}:${Ia(L)}`),T&&b(!1)},W=()=>{let Q=f.trim().replace(/[.,]/,":"),L=/^(\d{1,2})(?::?(\d{2}))?$/.exec(Q);if(!L)return;let T=Number(L[1]),R=Number(L[2]||0);T<24&&R<60&&E(T,R,!0)};return t(w,null,t("button",{ref:p,type:"button",onClick:()=>b(!h),disabled:s,"aria-label":l,"aria-haspopup":"dialog","aria-expanded":h,className:`${Se} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${c}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||r),t(O,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(rd,{anchor:p,open:h,onClose:()=>b(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${Se} text-center text-base font-semibold tabular-nums`,value:f,inputMode:"numeric",placeholder:"HH:MM","aria-label":u.type,onInput:Q=>x(Q.currentTarget.value),onKeyDown:Q=>{Q.key==="Enter"&&(Q.preventDefault(),W())},onBlur:W}),t("button",{type:"button",className:`${Jo} whitespace-nowrap`,onClick:()=>{let[Q,L]=od().split(":").map(Number);E(Q,L,!0)}},u.now)),t("div",{className:"flex items-center gap-1 px-2"},t(xi,{count:24,value:_,fallback:U||0,label:u.hour,onPick:Q=>E(Q,$??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(xi,{key:m,count:60/m,step:m,value:$==null?null:Math.round($/m)%(60/m),fallback:Math.round((C||0)/m)%(60/m),label:u.minute,onPick:Q=>E(_??(U||0),Q*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},i&&e?t("button",{type:"button",className:Jo,onClick:()=>{a(""),b(!1)}},u.clear):t("span",null),t("button",{type:"button",className:Jo,onClick:()=>b(!1)},u.done))))},Cn=ld;var vi={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},Yo=({message:e,size:a=16,className:n=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${n}`},t("div",{className:`inline-block ${vi[a]||vi[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),Mn=({icon:e="info",children:a,className:n=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${n}`},t(O,{icon:e,size:22,className:"text-gray-400"}),a),yi={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},cd={info:"info",success:"success",warning:"warning",error:"error"},Lt=({tone:e="info",icon:a,title:n,children:o,className:r="",onClose:i})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${yi[e]||yi.info} ${r}`},t(O,{icon:a||cd[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},n&&t("div",{className:"font-semibold"},n),o),i&&t("button",{type:"button",onClick:i,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(O,{icon:"close",size:16}))),Pt=({value:e,tone:a="bg-blue-500",className:n=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${n}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var wi=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],n=e,o=0;for(;n>=1024&&o<a.length-1;)n/=1024,o+=1;return`${n>=10||o===0?Math.round(n):n.toFixed(1)} ${a[o]}`},Xo=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],n=e,o=0;for(;n>=1024&&o<a.length-1;)n/=1024,o+=1;return`${n>=10||o===0?Math.round(n):n.toFixed(1)} ${a[o]}`},dd=e=>e>=90?"red":e>=70?"amber":"green",ud={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},pd=e=>Math.max(0,Math.min(100,Number(e)||0)),ki=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),md=({label:e,items:a,peak:n})=>{let o=r=>r>0&&n>0?Math.max(2,Math.min(100,r/n*100)):0;return t("div",{className:`${Re} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(r=>t("div",{key:r.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},r.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},r.text??(r.value==null?"\u2014":wi(r.value)))),t("div",{className:"mt-0.5"},t(ki,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${r.tone||"bg-blue-500"}`,style:{width:`${o(r.value)}%`}}))))))},gd=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},fd=({title:e="Host",badge:a,rings:n=[],rates:o=[],bars:r=[],loading:i=!1,error:s,open:c,defaultOpen:l=!1,onOpenChange:d,storageKey:u,glass:m=!1,className:p="fixed bottom-4 right-4 z-40"})=>{let[h,b]=k(()=>gd(u)??l),f=c??h,x=C=>{if(b(C),u)try{localStorage.setItem(u,C?"1":"0")}catch{}d&&d(C)},_=G({});F(()=>{f||(_.current={})},[f]);let $=`panel ${m?"panel-glass":""}`;if(!f)return t("button",{type:"button",onClick:()=>x(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${p} h-11 w-11 rounded-2xl shadow-lg ${$} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(O,{icon:"trend",size:18}));o.forEach(C=>{let E=Math.max(0,...C.items.map(W=>Number(W.value)||0));_.current[C.label]=Math.max(_.current[C.label]||0,E)});let U=!i&&!s;return t("div",{className:`${p} w-72 rounded-2xl shadow-xl ${$}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},U&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>x(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(O,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},i&&!s&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),s&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof s=="string"?s:"No answer."),U&&t(w,null,n.length>0&&t("div",{className:`grid gap-2 py-1 ${n.length>=3?"grid-cols-3":n.length===2?"grid-cols-2":"grid-cols-1"}`},n.slice(0,3).map(C=>t(je,{key:C.label,...C}))),o.length>0&&t("div",{className:`mt-2 grid gap-2 ${o.length>1?"grid-cols-2":"grid-cols-1"}`},o.map(C=>t(md,{key:C.label,...C,peak:_.current[C.label]}))),r.length>0&&t("div",{className:"mt-3"},r.map(C=>{let E=pd(C.pct);return t("div",{key:C.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:C.title||C.label},C.label),C.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},C.detail)),t(ki,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${ud[dd(E)]}`,style:{width:`${E}%`}})))})))))},Zo=fd;function Qo({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:n="surfaceGlass",defaultAccent:o=Gt,defaultGlass:r=!1}={}){let[i,s]=k(()=>fo(a)),[c,l]=k(()=>go(e,o)),[d,u]=k(()=>{try{if(localStorage.getItem(n)===null)return r}catch{return r}return bo(n)});return F(()=>{po(i),Ee(a,i)},[i,a]),F(()=>{ya(c,o),Ee(e,c)},[c,e,o]),F(()=>{mo(d),Ee(n,d)},[d,n]),{dark:i,setDark:s,accent:c,setAccent:l,glass:d,setGlass:u}}function er({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:n="Your picture"}={}){let[o,r]=k(()=>yo(e)),[i,s]=k(()=>wo(a)),c=G(null),l=m=>{r(m),Ee(e,m)},d=async m=>{try{let p=await vo(m);s(p),l("custom"),sn(a,p)||pe("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(p){pe(p&&p.message||"The picture could not be used.","info")}},u=o==="custom"&&!i?Kt:o;return{id:u,current:Sa(u,i,n),set:l,custom:i,customLabel:n,choose:()=>{c.current&&c.current.click()},drop:()=>{s(null),sn(a,null),o==="custom"&&l(Kt)},input:t("input",{ref:c,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let p=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",p&&d(p)}})}}var bd=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function tr({key:e="uiLayout",minWidth:a=1024}={}){let n=`(min-width: ${a}px)`,o=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(n).matches,[r,i]=k(()=>bd(e)),[s,c]=k(o);return F(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(n),u=()=>c(d.matches);return u(),d.addEventListener?d.addEventListener("change",u):d.addListener(u),()=>d.removeEventListener?d.removeEventListener("change",u):d.removeListener(u)},[n]),{current:r,set:d=>{let u=d==="desktop"?"desktop":"classic";i(u),Ee(e,u)},available:s}}function ar(e,a,n=!0,o=void 0){let r=G(e);r.current=e;let i=G(null),s=G(0),c=G(!1),l=G(null),d=G(!1);F(()=>{let u=++s.current,m=()=>s.current===u,p=()=>typeof document>"u"||!document.hidden,h=()=>{i.current&&(clearTimeout(i.current),i.current=null)},b=async()=>{if(m()){if(c.current){d.current=!0;return}c.current=!0;try{await r.current()}finally{c.current=!1}if(!m()){d.current&&l.current&&(d.current=!1,l.current());return}d.current=!1,n&&(h(),p()&&(i.current=setTimeout(b,a)))}};l.current=b,h(),b();let f=()=>{if(m()){if(document.hidden){h();return}n&&!c.current&&(h(),b())}};return typeof document<"u"&&document.addEventListener("visibilitychange",f),()=>{m()&&(s.current+=1),h(),typeof document<"u"&&document.removeEventListener("visibilitychange",f)}},[a,n,o])}var hd=new URLSearchParams(location.search),or=Number(hd.get("seed"))||Math.floor(Math.random()*1e6),nr=or>>>0,Ue=()=>{nr=nr+1831565813>>>0;let e=nr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},X=(e,a)=>Math.floor(Ue()*(a-e+1))+e,It=e=>e[Math.floor(Ue()*e.length)],Rt=(e,a)=>[...e].sort(()=>Ue()-.5).slice(0,a),rr=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],_i=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],xd=["Designer","Developer","Product lead","Writer","Researcher","Support"],vd=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],yd=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],wd=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],kd=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],sr=()=>It(rr),et=()=>It(_i),ir=()=>It(vd),lr=()=>`${X(1,9)}.${X(0,20)}.${X(0,99)}`,$n=(e=3,a=97)=>X(e,a)/100,An=(e,a=5)=>`${e}-${String(X(0,10**a-1)).padStart(a,"0")}`,Ni=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,cr=()=>Array.from({length:32},()=>X(0,15).toString(16)).join(""),En=()=>`${X(1,28)} ${It(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,dr=()=>({name:`Project ${sr()}`,owner:et(),members:X(4,24),city:ir(),id:An("PRJ",4),created:En(),progress:$n(20,90),budget:$n(30,95),storage:$n(10,80),happiness:$n(60,98)}),Tn=e=>Rt(_i,e).map(a=>{let n=Ue(),o=n<.55?"success":n<.8?"warning":"default";return{name:a,role:It(xd),status:o,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[o]}}),ur=e=>Rt(yd,e).map(a=>{let n=Ue(),o=n<.4?"success":n<.7?"info":n<.88?"warning":"error";return{title:a,owner:et(),due:En(),status:o,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[o],done:o==="success"}}),Ra=e=>Rt(wd,e).map(([a,n])=>{let o=Ue(),r=o<.7?"success":o<.9?"info":"warning";return{name:`${a}.${n}`,type:n.toUpperCase(),size:`${(Ue()*40+.2).toFixed(1)} MB`,owner:et(),modified:En(),status:r,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[r]}}),Si=e=>Rt(rr,e).map(a=>{let n=X(8,40),o=X(0,n),r=Ue(),i=o===n?"success":r<.6?"info":r<.85?"warning":"error";return{name:`Project ${a}`,owner:et(),members:X(3,18),total:n,done:o,due:En(),status:i,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[i]}}),Dt=(e,a,n,o)=>Math.max(n,Math.min(o,e+(Ue()-.5)*2*a)),_d=1024**3,pr=e=>{if(!e){let a=["pool","backup","media"].slice(0,X(1,3)).map(n=>{let o=X(2,16)*512*_d,r=X(15,92);return{name:n,pct:r,free:o*(1-r/100)}});return{cpu:X(6,45),memory:X(35,78),storage:Math.round(a.reduce((n,o)=>n+o.pct,0)/a.length),temp:X(38,64),rx:X(20,900)*1024,tx:X(5,300)*1024,read:X(0,60)*1024*1024,write:X(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(Dt(e.cpu,9,1,100)),memory:Math.round(Dt(e.memory,2,5,99)),temp:Math.round(Dt(e.temp,2,30,90)),rx:Dt(e.rx,e.rx*.6,0,1e9),tx:Dt(e.tx,e.tx*.6,0,1e9),read:Dt(e.read,e.read*.7+1024,0,1e9),write:Dt(e.write,e.write*.7+1024,0,1e9)}},Ci=e=>Rt([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,n])=>({name:a,hint:n,on:Ue()<.6})),mr=e=>Array.from({length:e},()=>({who:et(),text:`${It(kd)} ${It(rr)}`,ago:`${X(1,59)} min ago`}));var Sd=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],Cd=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Md=(e,a)=>{let[n,o,r]=e,i=300+a%5*120,s=(l,d,u)=>{let m=`M0 ${l}`;for(let p=0;p<=1200;p+=60)m+=` L${p} ${l-Math.round(Math.sin((p+a*97)/u)*d)}`;return`${m} L1200 800 L0 800 Z`},c=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${n}'/><stop offset='0.6' stop-color='${o}'/><stop offset='1' stop-color='${r}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${i}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${s(560,50,140)}' fill='${r}' opacity='0.55'/>
<path d='${s(650,40,90)}' fill='${r}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(c)}`},$d=(e,a)=>{let o=Math.round(22050*a),r=new ArrayBuffer(44+o*2),i=new DataView(r),s=(c,l)=>[...l].forEach((d,u)=>i.setUint8(c+u,d.charCodeAt(0)));s(0,"RIFF"),i.setUint32(4,36+o*2,!0),s(8,"WAVE"),s(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,22050,!0),i.setUint32(28,22050*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),s(36,"data"),i.setUint32(40,o*2,!0);for(let c=0;c<o;c+=1){let l=c/22050,d=Math.min(1,l*20)*Math.exp(-l*.8),u=e.reduce((m,p)=>m+Math.sin(2*Math.PI*p*l),0)/e.length;i.setInt16(44+c*2,Math.round(u*d*.4*32767),!0)}return URL.createObjectURL(new Blob([r],{type:"audio/wav"}))},Ad=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],gr=null,Mi=()=>{let e=Rt(Sd.map((a,n)=>[a,n]),5).map(([a,n])=>({name:`${a}.svg`,kind:"image",url:Md(Cd[n],X(1,40))}));return gr||(gr=Ad.map(([a,n])=>({name:a,kind:"audio",url:$d(n,6)}))),[...e,...gr]};var $i=new Set(["input","img","hr","br","meta","link"]),Ed=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Td=new Set(["pre","textarea"]),v=(e,a,...n)=>({tag:e,attrs:a||{},kids:n.flat(1/0).filter(o=>o!=null&&o!==!1&&o!=="")}),He=e=>({raw:e}),Ai=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),xt=e=>Ai(e).replace(/"/g,"&quot;"),Od=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,n])=>n===!0?` ${a}`:` ${a}="${xt(n)}"`).join(""),fr=e=>`<${e.tag}${Od(e.attrs)}>`,On=e=>typeof e=="string"?Ai(e):e.raw!=null?e.raw:$i.has(e.tag)?fr(e):`${fr(e)}${e.kids.map(On).join("")}</${e.tag}>`,Ld=e=>typeof e=="string"||e.raw!=null||Ed.has(e.tag),Ln=(e,a="",n=120)=>{let o=On(e);return typeof e=="string"||e.raw!=null||$i.has(e.tag)||!e.kids.length||Td.has(e.tag)||a.length+o.length<=n&&e.kids.every(Ld)?a+o:[a+fr(e),...e.kids.map(r=>Ln(r,`${a}    `,n)),`${a}</${e.tag}>`].join(`
`)};var V=(e,a,n)=>({key:e,label:a,type:"text",...n}),We=(e,a,n)=>({key:e,label:a,type:"textarea",...n}),ve=(e,a,n,o)=>({key:e,label:a,type:"select",options:n,...o}),vt=(e,a,n)=>({key:e,label:a,type:"toggle",...n}),Pn=(e="icon",a="Icon",n)=>({key:e,label:a,type:"icon",...n}),In=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),Dn=e=>In(e).map(a=>{let[n,o]=a.split("|").map(r=>r.trim());return{value:n,label:o||n}}),Pd=["text","bold","mono","number","badge"],Dd=e=>In(e).map(a=>{let[n,o,r]=a.split("|").map(i=>i.trim());return{header:n,key:o||n.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Pd.includes(r)?r:"text"}}),Ei={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Id=e=>{let a=String(e).trim().toLowerCase();return Object.keys(Ei).find(n=>Ei[n].includes(a))||""},br=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",zt=(e,a,n="/api/stats")=>[V("source","Read from",{group:"backend",placeholder:n,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),V("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:o=>o.source}),ve("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:o=>o.source})],Ft=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),Rd=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],hr=(e="/api/status")=>[ve("state","Status corner",Rd,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),V("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),V("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),ve("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],xr=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},Ti=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],Oi=["button","badge","segmented"],Rn=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},zd=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,xe={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Oi,empty:"Buttons"}},fields:[V("title","Title"),V("subtitle","Line under it"),Pn()],render:(e,a)=>v("header",a.attrs({class:"oui-header"}),v("div",{class:"oui-header-title"},e.icon&&v("span",{class:"oui-icon-tile"},a.icon(e.icon)),v("div",null,v("h1",null,e.title),e.subtitle&&v("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Oi,empty:"Buttons"}},fields:[V("title","Title"),V("subtitle","Line under it"),vt("glass","Always glass",{hint:"See-through even when the app is solid."}),...hr()],render:(e,a)=>{let n=a.slot("actions","div",{class:"oui-row"}),o=(e.title||e.subtitle||n)&&v("div",{class:"oui-card-header"},v("div",null,e.title&&v("h3",null,e.title),e.subtitle&&v("p",null,e.subtitle)),n);return v("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...xr(e)}),o,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[ve("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[ve("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>v("hr",a.attrs({}))},tabs:{label:"Page tabs",icon:"layers",group:"Layout",hint:"Views of one page across the top, each with its own elements",props:{},slots:{body:{accepts:["tab"],empty:"Drop tabs here"}},fields:[],render:(e,a)=>v("div",a.attrs({class:"oui-tabs-box"}),v("div",{class:"oui-tabs",role:"tablist"},a.blocks("body").map((n,o)=>v("button",{type:"button",role:"tab","aria-selected":String(o===0),"aria-controls":`tab-${n.id}`,tabindex:o?"-1":null,"data-tab-for":a.edit?n.id:null},n.props.icon&&a.icon(n.props.icon),v("span",null,n.props.label||"Tab"),n.props.count!==""&&n.props.count!=null&&v("span",{class:"oui-tab-count"},n.props.count)))),a.slot("body","div",{class:"oui-tabs-panels"}))},tab:{label:"Tab",icon:"file",group:"Layout",hint:"One view of page tabs: drop it on them",onlyIn:"tabs",props:{label:"Tab",icon:"",count:""},slots:{body:{empty:"Drop elements in this tab"}},fields:[V("label","Name"),Pn(),V("count","Number beside it",{placeholder:"None",hint:"Such as how many files are in it."})],render:(e,a)=>a.container("body","div",{class:"oui-tab-panel oui-stack",role:"tabpanel",id:`tab-${a.id}`,"aria-label":e.label||null,hidden:a.index>0})},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[V("text","Text"),ve("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...zt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>v(e.level||"h2",a.attrs(Ft(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[We("text","Text",{hint:"A new line starts a new line."}),ve("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),ve("size","Size",[["","Normal"],["small","Small"]]),...zt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>v("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Ft(e)}),String(e.text||"").split(`
`).flatMap((n,o)=>o?[v("br"),n]:[n]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[We("text","Text"),ve("tone","Colour",Ti)],render:(e,a)=>v("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[V("text","Text"),ve("tone","Colour",[["none","Grey"],...Ti]),vt("dot","A dot before the word")],render:(e,a)=>v("span",a.attrs({class:br(e.tone)}),e.dot&&v("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},chips:{label:"Chips",icon:"tag",group:"Content",hint:"Figures of one thing as one pill, or a row of badges",props:{items:`13 GB free | success
14 GB usable`,joined:!0},fields:[We("items","Chips",{mono:!0,hint:"One a line: words | colour. The colour is success, warning, error, info or none."}),vt("joined","Joined into one pill",{hint:"For the figures of one thing. Off: separate badges, for separate things."})],render:(e,a)=>{let n=In(e.items).map(o=>{let[r,i]=o.split("|").map(s=>s.trim());return v("span",{class:br(["success","warning","error","info"].includes(i)?i:"")},r)});return e.joined?v("span",a.attrs({class:"oui-chips"}),n):v("div",a.attrs({class:"oui-row",style:"gap: 0.25rem"}),n)}},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[V("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),V("alt","What it shows",{hint:"Read out to people who cannot see it."}),ve("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>v("img",a.attrs({src:e.src||zd,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[We("text","Code")],render:(e,a)=>v("pre",a.attrs({}),v("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[We("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>v("div",a.attrs({}),He(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[V("label","Label"),V("value","Value"),...zt("Which field holds the figure, a.b for one inside another.","orders.today"),...hr()],render:(e,a)=>v("div",a.attrs({class:"oui-stat",...Ft(e),...xr(e)}),v("div",{class:"oui-stat-label"},e.label),v("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[V("label","Label"),V("value","Value"),...zt("Which field holds the value, a.b for one inside another.","id"),...hr()],render:(e,a)=>v("div",a.attrs({class:"oui-tile",...Ft(e),...xr(e)}),v("div",{class:"oui-tile-label"},e.label),v("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[V("label","Label"),V("value","Percent",{placeholder:"0\u2013100"}),...zt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let n=Math.max(0,Math.min(100,Number(e.value)||0));return v("div",a.attrs({"data-progress":!0,...Ft(e)}),v("div",{class:"oui-row",style:"justify-content: space-between"},v("span",{class:"oui-small"},e.label),v("span",{class:"oui-small oui-muted","data-percent":!0},`${n}%`)),v("div",{class:"oui-progress"},v("span",{style:`width: ${n}%`})))}},ring:{label:"Ring",icon:"activity",group:"Data",hint:"A share of a whole as a dial: CPU, memory, a disk",props:{label:"CPU",value:"42",sub:"",tone:""},fields:[V("label","Label"),V("value","Percent",{placeholder:"0\u2013100",hint:"Empty: a dash, for a figure that is not measured."}),V("sub","Second line",{placeholder:"None",hint:"Such as 3.1 of 8 GB."}),ve("tone","Colour",[["","By the figure: green, amber from 70, red from 90"],["accent","The app\u2019s colour (a high figure is no warning)"]]),...zt("Which field holds it: 0 to 1, or a percent from 0 to 100.","cpu")],render:(e,a)=>{let n=e.value!==""&&e.value!=null&&Number.isFinite(Number(e.value)),o=n?Math.round(Number(e.value)):null,r=e.tone==="accent"?"oui-ring-accent":o>=90?"oui-ring-error":o>=70?"oui-ring-warn":"";return v("div",a.attrs({class:["oui-ring",r].filter(Boolean).join(" "),style:n?`--p: ${Math.max(0,o)}`:null,"data-ring":e.tone==="accent"?"accent":"auto",...Ft(e)}),v("span",{class:"oui-ring-dial"},n?`${o}%`:"\u2014"),e.label&&v("span",{class:"oui-ring-label"},e.label),e.sub&&v("span",{class:"oui-ring-sub"},e.sub))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[We("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),We("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),V("empty","When the list is empty"),...zt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let n=Dd(e.columns),o=(r,i)=>r.kind==="badge"?v("td",null,i&&v("span",{class:br(Id(i))},i)):r.kind==="bold"?v("td",null,v("b",null,i)):v("td",{class:r.kind==="mono"?"oui-mono":r.kind==="number"?"oui-num":null},i);return v("div",a.attrs({class:"oui-table-wrap"}),v("table",{class:"oui-table",...Ft(e),"data-empty":e.empty||null},v("thead",null,v("tr",null,n.map(r=>v("th",{"data-key":r.key,"data-kind":r.kind!=="text"?r.kind:null,class:r.kind==="number"?"oui-num":null},r.header)))),v("tbody",null,In(e.rows).map(r=>{let i=r.split("|").map(s=>s.trim());return v("tr",null,n.map((s,c)=>o(s,i[c]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[V("submit","Button"),Pn("icon","Button icon"),V("message","Says when sent",{hint:"In a toast at the foot of the screen."}),V("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),ve("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),V("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>v("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),v("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},v("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[V("label","Label"),V("name","Name",{hint:"What the server gets it as."}),ve("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),V("placeholder","Grey example inside"),V("value","Starts with"),V("hint","Hint under it"),vt("required","Must be filled in")],render:(e,a)=>{let n=a.fieldId(e.name);return v("div",a.attrs({}),v("label",{for:n},e.label),v("input",{id:n,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&v("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[V("label","Label"),V("name","Name",{hint:"What the server gets it as."}),V("placeholder","Grey example inside"),We("value","Starts with"),ve("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),V("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return v("div",a.attrs({}),v("label",{for:n},e.label),v("textarea",{id:n,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&v("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[V("label","Label"),V("name","Name",{hint:"What the server gets it as."}),We("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),V("value","Picked at first",{hint:"The value of a choice."}),V("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return v("div",a.attrs({}),v("label",{for:n},e.label),v("select",{id:n,name:e.name||null},Dn(e.options).map(o=>v("option",{value:o.value!==o.label?o.value:null,selected:o.value===e.value},o.label))),e.hint&&v("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[V("label","Words beside it"),V("name","Name",{hint:"The server gets true or false."}),vt("checked","Ticked at first")],render:(e,a)=>v("label",a.attrs({class:"oui-check"}),v("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[V("label","Setting"),V("hint","Hint under it"),V("name","Name",{hint:"The server gets true or false."}),vt("checked","On at first")],render:(e,a)=>v("label",a.attrs({class:"oui-setting"}),v("span",null,e.label,e.hint&&v("span",{class:"oui-hint"},e.hint)),v("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[V("label","Label"),V("name","Name",{hint:"The server gets the number."}),V("min","Lowest"),V("max","Highest"),V("step","In steps of"),V("value","Starts at"),V("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),V("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name),o=(d,u)=>d!==""&&Number.isFinite(Number(d))?Number(d):u,r=o(e.min,0),i=o(e.max,100),s=Math.min(Math.max(o(e.value,r),Math.min(r,i)),Math.max(r,i)),c=i>r?Math.round((s-r)/(i-r)*1e3)/1e3:0,l=e.unit?` ${e.unit}`:"";return v("div",a.attrs({}),v("label",{for:n},e.label),v("div",{class:"oui-slider-row"},v("input",{id:n,type:"range",class:"oui-slider",name:e.name||null,min:String(r),max:String(i),step:e.step||null,value:String(s),"data-unit":l||null,style:`--p: ${c}`}),v("output",{class:"oui-slider-value",for:n},`${s}${l}`)),e.hint&&v("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[V("label","Label"),V("name","Name",{hint:"The server gets the picked point\u2019s value."}),We("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),V("value","Picked at first",{hint:"The value of a point."}),ve("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),V("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name),o=Dn(e.options),r=o.length,i=Math.max(0,o.findIndex(d=>d.value===e.value)),s=(e.names||(r<=5?"all":"value"))==="all",c=d=>r>1?`calc(12px + (100% - 24px) * ${Math.round(d/(r-1)*1e4)/1e4})`:"12px",l=o[i]?o[i].label:"";return v("div",a.attrs({}),v("label",{for:n},e.label),v("select",{id:n,class:"oui-steps",name:e.name||null,"data-names":e.names||null},o.map((d,u)=>v("option",{value:d.value!==d.label?d.value:null,selected:u===i},d.label))),v("div",{class:s?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${r>1?Math.round(i/(r-1)*1e4)/1e4:0}`},v("div",{class:"oui-steps-main"},v("div",{class:"oui-steps-track"},v("span",{class:"oui-steps-fill"}),o.map((d,u)=>v("span",{class:u<=i?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${c(u)}`})),v("span",{class:"oui-steps-knob"})),v("div",{class:"oui-steps-names"},s&&o.map((d,u)=>v("span",{class:[u===0?"oui-first":u===r-1?"oui-last":"",u===i?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${u===0?"0":u===r-1?"100%":c(u)}`},d.label))),v("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,r-1)),step:"1",value:String(i),"aria-label":e.label||null,"aria-valuetext":l||null})),v("span",{class:"oui-steps-value"},s?"":l)),e.hint&&v("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[V("label","Label"),V("name","Name",{hint:"What the server gets it as."}),We("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),V("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>v("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&v("span",{class:"oui-label"},e.label),v("div",{class:"oui-choices"},Dn(e.options).map(n=>v("label",{class:"oui-check"},v("input",{type:"radio",name:e.name||null,value:n.value,checked:n.value===e.value}),n.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[We("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),V("value","Picked at first"),V("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let n=Dn(e.options),o=n.some(r=>r.value===e.value)?e.value:n[0]&&n[0].value;return v("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),n.map(r=>v("button",{type:"button",role:"tab",value:r.value!==r.label?r.value:null,"aria-selected":String(r.value===o)},r.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[V("label","Words"),Pn(),ve("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),vt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),ve("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),V("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},V("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),vt("newTab","In a new tab",{show:e=>e.action==="link"}),V("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),ve("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),V("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let n=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),o=e.iconOnly&&e.icon,r={class:n,title:o?e.label:null,"aria-label":o?e.label:null},i=[e.icon&&a.icon(e.icon),!o&&e.label];if(e.action==="link")return v("a",a.attrs({...r,href:Rn(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),i);let s={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return v("button",a.attrs({type:"button",...r,...s,"data-confirm":e.action!=="none"&&e.confirm||null}),i)}}},vr=["Layout","Content","Data","Forms","Actions"],Pe=()=>`b${Math.random().toString(36).slice(2,9)}`,H=(e,a)=>{let n=xe[e],o={id:Pe(),type:e,props:{...n.props,...a}};return n.slots&&(o.slots=Object.fromEntries(Object.keys(n.slots).map(r=>[r,[]]))),o},Je=(e,a,n)=>{let o=xe[n];if(o&&o.onlyIn&&o.onlyIn!==e)return!1;if(!e)return!0;if(o&&o.pageOnly)return!1;let r=xe[e].slots[a];return!r.accepts||r.accepts.includes(n)};var Bt=2,oa=(e,a,n)=>(e.slots[a]=n,e),na=(e,a)=>oa(H("card",e),"body",a),yr=(e,a)=>oa(H("columns",a),"body",e),zn=(e,a=[])=>oa(H("header",e),"actions",a),ra={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[zn({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[zn({title:e,subtitle:"How things stand today",icon:"main"},[H("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),H("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),yr([H("stat",{label:"Orders today",value:"128",field:"orders"}),H("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),H("stat",{label:"New customers",value:"23",field:"customers"}),H("stat",{label:"Open questions",value:"4",field:"questions"})]),oa(na({title:"Latest orders",subtitle:"The last few that came in"},[H("table",{field:""})]),"actions",[H("segmented",{options:`All
Paid
Pending`,value:"All"})]),yr([na({title:"This month"},[H("progress",{label:"Monthly goal",value:"64"}),H("progress",{label:"Storage used",value:"38"})]),na({title:"Messages"},[H("notice",{tone:"success",text:"All payments went through last night."}),H("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[zn({title:e,subtitle:"How the shop runs",icon:"settings"}),yr([na({title:"Shop",subtitle:"Sent to the server when saved"},[oa(H("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[H("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),H("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),H("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),H("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),H("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),na({title:"Payment",subtitle:"What customers can pay with"},[oa(H("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[H("checkbox",{label:"Card",name:"card",checked:!0}),H("checkbox",{label:"PayPal",name:"paypal",checked:!0}),H("checkbox",{label:"Invoice",name:"invoice",checked:!1}),H("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[zn({title:e,subtitle:"Everyone who ordered",icon:"user"},[H("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),H("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),na({title:"",subtitle:""},[H("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]}},za=(e,a)=>{let n=ra[e]||ra.blank,o=a||n.page.title;return{id:Pe(),title:o,icon:n.page.icon,section:"",blocks:n.blocks(o)}},lt=e=>({id:Pe(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,count:"",countField:"",...e}),Fn=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",badge:"",look:!0,items:[lt({label:"My profile",icon:"user",page:e}),lt({label:"Change password",icon:"key",page:e}),lt({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),wr=e=>({top:"look",colours:!0,mark:"bar",lang:"en",...e,user:e.user||Fn((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),kr=()=>{let e=[za("dashboard","Dashboard"),za("list","Customers"),{...za("settings","Settings"),section:"Admin"}];return{v:Bt,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:Fn(e[2].id),nav:"auto",mark:"bar",lang:"en",api:"",pages:e}};var Bn=Object.keys(st),_r={},Fd=e=>{if(!(e in _r)){let a=document.createElement("div");St(t("svg",null,st[e]),a),_r[e]=a.firstChild?a.firstChild.innerHTML:""}return _r[e]},qe=e=>st[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Fd(e)}</svg>`:"";var Nr=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
   pill with the accent bar down its left edge. */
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
    color: rgb(var(--accent-700));
    background: var(--oui-surface);
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.05), inset 4px 0 0 rgb(var(--accent-500) / 0.65);
    -webkit-backdrop-filter: var(--oui-blur);
    backdrop-filter: var(--oui-blur);
}
.dark .oui-nav a[aria-current="page"] {
    color: rgb(var(--accent-300));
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
    .oui-main,
    .oui-app-single .oui-main { padding: 0.5rem 1rem calc(1.5rem + env(safe-area-inset-bottom)); overflow: visible; }
    .oui-main-credits { display: block; }
}

/* ---------------------------------------------------------------- text */

.oui-muted { color: var(--oui-muted); }
.oui-small { font-size: 0.75rem; }
.oui-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.oui-credits { font-size: 0.75rem; color: var(--oui-muted); }
`;var Li=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var Pi=`// The app's own script, written by the One UI page builder: it shows one page\r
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
    // A menu closes on a click anywhere else and on Escape.\r
    const closeMenus = (except) => $$('details.oui-menu[open]').forEach((d) => { if (!d.contains(except)) d.open = false; });\r
    document.addEventListener('click', (e) => closeMenus(e.target));\r
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(null); });\r
\r
    route();\r
})();\r
`;var Cr=e=>{let a=new Set,n={};for(let o of e.pages){let r=String(o.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",i=r;for(let s=2;a.has(i);s+=1)i=`${r}-${s}`;a.add(i),n[o.id]=i}return n},Di=()=>["One UI by ",v("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),v("br"),"Designed by ",v("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Sr=(e,a,n=0)=>{let o=xe[e.type];if(!o)return null;let r=l=>e.slots&&e.slots[l]||[],i=l=>a.edit?{"data-slot":`${e.id}:${l}`,"data-empty":o.slots[l].empty,class:o.slots[l].optional?"oui-optional":null}:{},s=(l,d)=>[l,d].filter(Boolean).join(" ")||null,c={attrs:l=>a.edit?{...l,"data-bid":e.id,"data-type":e.type}:l,slot:(l,d,u)=>{let m=r(l);if(!m.length&&o.slots[l].optional&&!a.edit)return null;let p=i(l);return v(d,{...u,...p,class:s(u&&u.class,p.class)},m.map((h,b)=>Sr(h,a,b)))},container:(l,d,u)=>{let m=i(l);return v(d,c.attrs({...u,...m,class:s(u&&u.class,m.class)}),r(l).map((p,h)=>Sr(p,a,h)))},icon:l=>l?He(qe(l)):null,fieldId:l=>{let d=`f-${String(l||"field").replace(/[^\w-]+/g,"-")}`,u=d;for(let m=2;a.ids.has(u);m+=1)u=`${d}-${m}`;return a.ids.add(u),u},pageSlug:l=>a.slugs[l]||null,id:e.id,index:n,blocks:r,edit:!!a.edit};return o.render({...o.props,...e.props},c)},Fi=(e,a,n)=>v("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:n,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map((o,r)=>Sr(o,a,r))),Hd=(e,a,n)=>{let o=s=>v("a",{href:`#${a.slugs[s.id]}`,"aria-current":s.id===n?"page":null,"data-page-id":a.edit?s.id:null},s.icon&&He(qe(s.icon)),v("span",null,s.title)),r=e.pages.filter(s=>!s.section),i=[...new Set(e.pages.filter(s=>s.section).map(s=>s.section))];return v("nav",{class:e.mark==="corner"?"oui-nav oui-nav-corner":"oui-nav","aria-label":a.t("Pages")},r.map(o),i.map(s=>[v("div",{class:"oui-nav-section"},s),e.pages.filter(c=>c.section===s).map(o)]))},Bi=[["en","English"],["de","Deutsch"],["fr","Fran\xE7ais"],["es","Espa\xF1ol"],["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]],Ii={de:{Appearance:"Darstellung",Mode:"Modus",Light:"Hell",Dark:"Dunkel",Surface:"Oberfl\xE4che",Solid:"Deckend",Glass:"Glas",Colour:"Farbe",Account:"Konto",Pages:"Seiten",OK:"OK",Cancel:"Abbrechen"},fr:{Appearance:"Apparence",Mode:"Mode",Light:"Clair",Dark:"Sombre",Surface:"Surface",Solid:"Opaque",Glass:"Verre",Colour:"Couleur",Account:"Compte",Pages:"Pages",OK:"OK",Cancel:"Annuler"},es:{Appearance:"Apariencia",Mode:"Modo",Light:"Claro",Dark:"Oscuro",Surface:"Superficie",Solid:"S\xF3lido",Glass:"Cristal",Colour:"Color",Account:"Cuenta",Pages:"P\xE1ginas",OK:"Aceptar",Cancel:"Cancelar"},ru:{Appearance:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",Mode:"\u0420\u0435\u0436\u0438\u043C",Light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F",Dark:"\u0422\u0451\u043C\u043D\u0430\u044F",Surface:"\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",Solid:"\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F",Glass:"\u0421\u0442\u0435\u043A\u043B\u043E",Colour:"\u0426\u0432\u0435\u0442",Account:"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",Pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",OK:"\u041E\u041A",Cancel:"\u041E\u0442\u043C\u0435\u043D\u0430"}},ji=e=>a=>Ii[e]&&Ii[e][a]||a,jn=(e,a,n,o)=>v("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},He(qe(n)),o),Ui=(e,a)=>v("div",{class:"oui-look"},v("span",{class:"oui-label"},a("Mode")),v("div",{class:"oui-modes"},jn("data-set-dark","false","sun",a("Light")),jn("data-set-dark","true","moon",a("Dark"))),v("span",{class:"oui-label"},a("Surface")),v("div",{class:"oui-modes"},jn("data-set-glass","false","stop",a("Solid")),jn("data-set-glass","true","layers",a("Glass"))),e.colours?[v("span",{class:"oui-label"},a("Colour")),v("div",{class:"oui-row","data-look-colours":!0})]:null),Wd=(e,a)=>v("details",{class:"oui-menu","data-look":!0},v("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:a.t("Appearance"),"aria-label":a.t("Appearance")},He(qe("sun"))),v("div",{class:"oui-menu-panel"},Ui(e,a.t))),qd=e=>Number(e)>99?"99+":String(Number(e)||""),Hi=(e,a)=>v("span",{class:"oui-count",...a,hidden:!(Number(e)>0)},qd(e)),Vd=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},Ri=(e,a,n)=>{let o=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=e.count||n&&e.countField,i=[e.icon&&He(qe(e.icon)),v("span",null,e.label||"Entry"),r&&Hi(e.count,{"data-count-field":n&&e.countField||null})];if(e.action==="link")return v("a",{class:o,role:"menuitem",href:Rn(e.href)},i);let s={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?Rn(e.then):null}:{}}[e.action]||{};return v("button",{type:"button",class:o,role:"menuitem",...s,"data-confirm":e.confirm||null},i)},Gd=(e,a)=>{let n=e.user,o=n.items||[],r=o.filter(u=>!u.danger),i=o.filter(u=>u.danger),s=Vd(n.name),c=()=>v("hr",{class:"oui-menu-rule"}),l=a.t,d=n.badge||n.source?Hi(n.badge,{"data-badge":!0}):null;return v("details",{class:"oui-menu oui-user","data-user":!0,"data-source":n.source||null,"data-bid":a.edit?"@user":null},v("summary",{"aria-label":l("Account"),title:l("Account")},v("span",{class:"oui-avatar"},v("span",{"data-initials":!0},s),d),v("span",{class:"oui-user-name","data-field":"name"},n.name||"Account"),He(qe("chevronDown"))),v("div",{class:"oui-menu-panel",role:"menu"},v("div",{class:"oui-user-card"},v("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},s),v("div",null,v("b",{"data-field":"name"},n.name||"Account"),v("small",null,v("span",{class:"oui-tag","data-field":"tag",hidden:!n.tag},n.tag||""),v("span",{"data-field":"subtitle",hidden:!n.subtitle},n.subtitle||"")))),v("div",{"data-user-main":!0},n.look?v("button",{type:"button",class:"oui-menu-item","data-user-look":!0},He(qe("sun")),v("span",null,l("Appearance")),He(qe("chevronRight"))):null,n.look&&r.length?c():null,r.map(u=>Ri(u,a,!!n.source)),i.length&&(n.look||r.length)?c():null,i.map(u=>Ri(u,a,!!n.source))),n.look?v("div",{"data-user-lookview":!0,hidden:!0},v("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},He(qe("chevronLeft")),v("span",null,l("Appearance"))),Ui(e,l)):null))},Kd=(e,a)=>v("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},v("div",{class:"oui-brand"},v("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),v("div",null,v("h2",null,e.name||"My app"),e.subtitle&&v("p",null,e.subtitle))),e.top==="user"?Gd(e,a):e.top==="look"?Wd(e,a):null),Wi=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,qi=(e,a,n)=>{let o=Wi(e),r=a.edit?e.pages.filter(s=>s.id===n):e.pages,i=n||e.pages[0]&&e.pages[0].id;return[Kd(e,a),o&&v("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},Hd(e,a,i),v("p",{class:"oui-credits"},Di())),v("main",{class:"oui-main"},r.map((s,c)=>Fi(s,a,!a.edit&&c>0)),v("p",{class:"oui-credits oui-main-credits"},Di()))]},Mr=e=>Wi(e)?"oui-app":"oui-app oui-app-single",$r=(e,a)=>({edit:a,slugs:Cr(e),ids:new Set,t:ji(e.lang)}),Vi=(e,a)=>qi(wr(e),$r(e,!0),a).filter(Boolean).map(On).join(""),Gi=(e,a)=>{let n=$r(e,!1),o=e.pages.find(r=>r.id===a)||e.pages[0];return`${Ln(Fi(o,n,!1))}
`},zi=e=>e.replace(/<\/(script)/gi,"<\\/$1"),Jd=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,Un=(e,{inline:a=!0}={})=>{let n=wr(e),o=$r(n,!1),r=qi(n,o,null).filter(Boolean).map(m=>Ln(m,"")).join(`

`),i=n.accent||"blue",s=n.colours?"data-default-accent":"data-accent",c=ji(n.lang),l=Pi.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(n.api||"")};`).replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };",`const WORDS = ${JSON.stringify({ok:c("OK"),cancel:c("Cancel")})};`),d=JSON.stringify(n).replace(/</g,"\\u003c"),u=xt((n.logo||n.name||"A").slice(0,1));return["<!DOCTYPE html>",`<html lang="${xt(n.lang||"en")}">`,"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${xt(n.name||"My app")}</title>`,`    <link rel="icon" href="${xt(Jd(u))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${Nr}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${s}="${xt(i)}">
${zi(Li)}
    <\/script>`:`    <script src="one-ui-plain.js" ${s}="${xt(i)}"><\/script>`,"</head>",`<body class="${Mr(n)}">`,"",r,"",`<script>
${zi(l)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${d}<\/script>`,"</body>","</html>",""].join(`
`)};var Ki=Nr;var Yd={1:e=>({top:"look",colours:!0,mark:"bar",...e,lang:e.lang||"en",v:2})},jt=e=>e&&typeof e=="object"&&!Array.isArray(e),tt=(e,a="")=>e==null?a:String(e),Ar=(e,a,n)=>{if(!jt(e))return null;let o=tt(e.type),r=jt(e.props)?{...e.props}:{};xe[o]||(n.push(`An element of an unknown kind (\u201C${o||"none"}\u201D) is kept as a box of your own HTML.`),r={html:`<!-- \u201C${o||"unknown"}\u201D from the imported project: ${JSON.stringify(r).replace(/--/g,"- -").slice(0,400)} -->`},o="html");let i=xe[o],s=typeof e.id=="string"&&e.id?e.id:Pe();for(;a.has(s);)s=Pe();a.add(s);let c={id:s,type:o,props:{...i.props,...r}};if(i.slots){c.slots={};let l=Object.keys(i.slots),d=jt(e.slots)?e.slots:{};for(let u of l)c.slots[u]=(Array.isArray(d[u])?d[u]:[]).map(m=>Ar(m,a,n)).filter(Boolean);for(let u of Object.keys(d))!l.includes(u)&&Array.isArray(d[u])&&c.slots[l[0]].push(...d[u].map(m=>Ar(m,a,n)).filter(Boolean))}return c},Er=(e,a,n,o)=>{let r=[];for(let i of e){if(i.slots)for(let s of Object.keys(i.slots))i.slots[s]=Er(i.slots[s],i.type,s,o);if(Je(a,n,i.type))r.push(i);else if(i.type==="tab")r.push(...Er(i.slots.body,a,n,o));else if(a==="tabs"){let s=H("tab",{label:xe[i.type].label});s.slots.body=[i],r.push(s)}else o.push(i)}return r},Xd=(e,a)=>e.flatMap(n=>{let o=[],r=Er([n],null,"root",o);return o.length&&a.push(`${o.length===1?"A page header was":`${o.length} page headers were`} inside a card or columns and now ${o.length===1?"is":"are"} on the page, after it.`),[...r,...o]}),Zd=(e,a)=>{let n=new Set,o=new Set,r=(Array.isArray(e.pages)?e.pages:[]).filter(jt).map((s,c)=>{let l=typeof s.id=="string"&&s.id?s.id:`p${Pe().slice(1)}`;for(;o.has(l);)l=`p${Pe().slice(1)}`;o.add(l);let d=Xd((Array.isArray(s.blocks)?s.blocks:[]).map(u=>Ar(u,n,a)).filter(Boolean),a);return{...s,id:l,title:tt(s.title,`Page ${c+1}`),icon:tt(s.icon,"file"),section:tt(s.section),blocks:d}}),i=jt(e.user)?e.user:Fn((r.find(s=>/setting/i.test(s.title))||{}).id||"");return{...e,name:tt(e.name,"My app"),subtitle:tt(e.subtitle),logo:tt(e.logo).slice(0,2),accent:tt(e.accent,"blue"),nav:["auto","always","never"].includes(e.nav)?e.nav:"auto",api:tt(e.api),pages:r,user:{...i,badge:tt(i.badge),items:(Array.isArray(i.items)?i.items:[]).filter(jt).map(s=>lt({...s,id:typeof s.id=="string"&&s.id?s.id:Pe()}))}}},Hn=e=>{if(!jt(e)||!Array.isArray(e.pages)||!e.pages.length)throw new Error('It has no pages: a page builder project has a list of them ("pages").');let a=[],n=Number.isInteger(e.v)&&e.v>0?e.v:1,o=JSON.parse(JSON.stringify(e));n>Bt&&a.push(`It was made with a newer page builder (version ${n}; this one is ${Bt}). What this one does not know is kept as HTML of your own or left out.`);for(let r=n;r<Bt;r+=1)o=Yd[r](o);return o=Zd({...o,v:Bt},a),n<Bt&&a.unshift(`Brought up to date from page builder version ${n}.`),{project:o,notes:a,from:n}};var Qd=20*1024*1024,at=class extends Error{},Z=e=>e?e.textContent.replace(/\s+/g," ").trim():"",Oe=e=>e?Array.from(e.children):[],ae=(e,a)=>e&&e.classList&&e.classList.contains(a),j=(e,a)=>e&&e.getAttribute(a)||"",Wn=null,sa=e=>{if(!e)return"";if(!Wn){Wn=new Map;let a=document.createElement("div");for(let n of Bn)a.innerHTML=qe(n),a.firstChild&&Wn.set(a.firstChild.innerHTML.replace(/\s+/g," ").trim(),n)}return Wn.get(e.innerHTML.replace(/\s+/g," ").trim())||""},ia=e=>e?Array.from(e.children).find(a=>a.tagName.toLowerCase()==="svg"):null,Tr=(e,a)=>["success","warning","error","info"].find(n=>ae(e,`${a}-${n}`))||"",Ut=e=>({source:j(e,"data-source"),field:j(e,"data-field"),refresh:j(e,"data-refresh")}),Or=e=>{if(!e.hasAttribute("data-oui-state"))return{};if(e.hasAttribute("data-state-source"))return{state:"server",stateSource:j(e,"data-state-source"),stateField:j(e,"data-state-field"),stateRefresh:j(e,"data-state-refresh")};let a=j(e,"data-oui-state");return{state:{run:"ok",pause:"warn",start:"busy"}[a]||a}},Ji=(e,a)=>e.tagName.toLowerCase()==="a"?{action:"link",href:j(e,"href"),newTab:j(e,"target")==="_blank"}:e.hasAttribute("data-goto")?{action:"page",page:a(j(e,"data-goto"))}:e.hasAttribute("data-reload")?{action:"reload"}:e.hasAttribute("data-action")?{action:"api",url:j(e,"data-action"),method:j(e,"data-method")||"POST",message:j(e,"data-success"),then:j(e,"data-then")}:e.hasAttribute("data-toast")?{action:"toast",message:j(e,"data-toast")}:{action:"none"},qn=e=>e.map(([a,n])=>a&&a!==n?`${a} | ${n}`:n).join(`
`),eu=(e,a)=>{let n=e.tagName.toLowerCase(),o=s=>s.flatMap(c=>Pr(c,a)),r=(s,c,l)=>(s.slots[c]=l,s);if(n==="header"&&ae(e,"oui-header")){let s=e.querySelector(".oui-header-title");return r(H("header",{title:Z(s&&s.querySelector("h1")),subtitle:Z(s&&s.querySelector("p")),icon:sa(ia(e.querySelector(".oui-icon-tile")))}),"actions",o(Oe(e.querySelector(".oui-header-actions"))))}if(ae(e,"oui-card")){let s=e.querySelector(":scope > .oui-card-header"),c=e.querySelector(":scope > .oui-card-body"),l=H("card",{title:Z(s&&s.querySelector("h3")),subtitle:Z(s&&s.querySelector(":scope > div > p")),glass:ae(e,"oui-glass"),...Or(e)});return l.slots.actions=o(Oe(s&&s.querySelector(":scope > .oui-row"))),l.slots.body=o(c?Oe(c):Oe(e).filter(d=>d!==s)),l}if(ae(e,"oui-tabs-box")){let c=Oe(e.querySelector(":scope > .oui-tabs")).map(l=>{let d=e.ownerDocument.getElementById(j(l,"aria-controls"));return r(H("tab",{label:Z(l.querySelector("span:not(.oui-tab-count)"))||Z(l),icon:sa(ia(l)),count:Z(l.querySelector(".oui-tab-count"))}),"body",o(Oe(d)))});return r(H("tabs"),"body",c)}if(ae(e,"oui-grid")){let s=j(e,"style");return r(H("columns",{min:/10rem/.test(s)?"sm":/20rem/.test(s)?"lg":"md"}),"body",o(Oe(e)))}if(ae(e,"oui-chips"))return H("chips",{joined:!0,items:Oe(e).map(s=>`${Z(s)} | ${Tr(s,"oui-badge")||"none"}`).join(`
`)});if(ae(e,"oui-row")){let s=j(e,"style");return r(H("row",{justify:/space-between/.test(s)?"between":/flex-end/.test(s)?"end":"start"}),"body",o(Oe(e)))}if(n==="hr")return H("divider");if(/^h[1-6]$/.test(n))return H("heading",{level:n>"h3"?"h3":n,text:Z(e),...Ut(e)});if(n==="p"&&!ae(e,"oui-hint")){let s=[],c="";return e.childNodes.forEach(l=>{l.nodeName==="BR"?(s.push(c),c=""):c+=l.textContent}),s.push(c),H("text",{text:s.map(l=>l.replace(/\s+/g," ").trim()).join(`
`),tone:ae(e,"oui-muted")?"muted":"",size:ae(e,"oui-small")?"small":"",...Ut(e)})}if(ae(e,"oui-notice"))return H("notice",{text:Z(e),tone:Tr(e,"oui-notice")||"info"});if(ae(e,"oui-badge"))return H("badge",{text:Z(e),tone:Tr(e,"oui-badge")||"none",dot:!!e.querySelector(".oui-dot")});if(n==="img"){let s=j(e,"src"),c=/height:\s*(\d+)px/.exec(j(e,"style"));return H("image",{src:s.startsWith("data:image/svg+xml")?"":s,alt:j(e,"alt"),height:c?c[1]:""})}if(n==="pre")return H("code",{text:e.textContent});if(ae(e,"oui-stat"))return H("stat",{label:Z(e.querySelector(".oui-stat-label")),value:Z(e.querySelector(".oui-stat-value")),...Ut(e),...Or(e)});if(ae(e,"oui-tile"))return H("tile",{label:Z(e.querySelector(".oui-tile-label")),value:Z(e.querySelector(".oui-tile-value")),...Ut(e),...Or(e)});if(ae(e,"oui-ring")){let s=Z(e.querySelector(".oui-ring-dial"));return H("ring",{label:Z(e.querySelector(".oui-ring-label")),sub:Z(e.querySelector(".oui-ring-sub")),value:/^-?\d/.test(s)?String(parseFloat(s)):"",tone:ae(e,"oui-ring-accent")?"accent":"",...Ut(e)})}if(e.hasAttribute("data-progress")||e.querySelector(":scope > .oui-progress")&&n==="div"){let s=e.querySelector(".oui-progress > span"),c=/width:\s*([\d.]+)%/.exec(j(s,"style")),l=e.querySelector(".oui-small:not([data-percent])");return H("progress",{label:Z(l),value:c?c[1]:"0",...Ut(e)})}if(ae(e,"oui-progress")){let s=/width:\s*([\d.]+)%/.exec(j(e.querySelector("span"),"style"));return H("progress",{label:"",value:s?s[1]:"0"})}let i=n==="table"?e:ae(e,"oui-table-wrap")&&e.querySelector("table");if(i){let c=Array.from(i.querySelectorAll("thead th")).map(d=>{let u=j(d,"data-kind"),m=j(d,"data-key");return[Z(d),m,u].filter((p,h)=>h===0||p).join(" | ")}),l=Array.from(i.querySelectorAll("tbody tr")).map(d=>Array.from(d.cells).map(Z).join(" | "));return H("table",{columns:c.join(`
`),rows:l.join(`
`),empty:j(i,"data-empty")||"Nothing here yet.",...Ut(i)})}if(n==="form"){let s=e.querySelector('button[type="submit"]'),c=e.querySelector(":scope > .oui-stack"),l=c?Oe(c):Oe(e).filter(d=>!(s&&d.contains(s)));return r(H("form",{submit:Z(s)||"Save",icon:sa(ia(s)),message:j(e,"data-success"),url:j(e,"data-action"),method:j(e,"data-method")||"POST",source:j(e,"data-source")}),"body",o(l))}if(n==="label"&&ae(e,"oui-setting")){let s=e.querySelector("input"),c=e.querySelector(":scope > span"),l=c&&c.querySelector(".oui-hint"),d=c?Array.from(c.childNodes).filter(u=>u!==l).map(u=>u.textContent).join("").trim():Z(e);return H("switch",{label:d,hint:Z(l),name:j(s,"name"),checked:!!(s&&s.hasAttribute("checked"))})}if(n==="label"&&ae(e,"oui-check")){let s=e.querySelector("input");return H("checkbox",{label:Z(e),name:j(s,"name"),checked:!!(s&&s.hasAttribute("checked"))})}if(j(e,"role")==="radiogroup"){let s=Array.from(e.querySelectorAll('input[type="radio"]')),c=s.find(l=>l.hasAttribute("checked"));return H("radios",{label:Z(e.querySelector(".oui-label"))||j(e,"aria-label"),name:j(s[0],"name"),options:qn(s.map(l=>[j(l,"value"),Z(l.closest("label"))])),value:c?j(c,"value"):""})}if(ae(e,"oui-segmented")){let s=Array.from(e.querySelectorAll(":scope > button")),c=s.find(l=>j(l,"aria-selected")==="true");return H("segmented",{options:qn(s.map(l=>[j(l,"value"),Z(l)])),value:c?j(c,"value")||Z(c):"",name:j(e,"data-name")})}if((n==="button"||n==="a")&&ae(e,"oui-btn")){let s=["primary","outline","ghost","success","warning","danger"].find(d=>ae(e,`oui-btn-${d}`))||"",c=sa(ia(e)),l=ae(e,"oui-btn-icon");return H("button",{label:(l?j(e,"aria-label")||j(e,"title"):Z(e))||"Button",icon:c,variant:s,iconOnly:l&&!!c,confirm:j(e,"data-confirm"),...Ji(e,a.slugToId)})}if(n==="div"&&!e.className){let s=e.querySelector(":scope > label"),c=Z(e.querySelector(":scope > .oui-hint")),l={label:Z(s),hint:c},d=e.querySelector("input.oui-slider");if(d)return H("slider",{...l,name:j(d,"name"),min:j(d,"min")||"0",max:j(d,"max")||"100",step:j(d,"step"),value:j(d,"value"),unit:j(d,"data-unit").trim()});let u=e.querySelector(":scope > select.oui-steps");if(u){let b=Array.from(u.options),f=b.find(x=>x.hasAttribute("selected"))||b[0];return H("steps",{...l,name:j(u,"name"),options:qn(b.map(x=>[j(x,"value"),Z(x)])),value:f?j(f,"value")||Z(f):"",names:j(u,"data-names")})}let m=e.querySelector(":scope > select");if(m){let b=Array.from(m.options),f=b.find(x=>x.hasAttribute("selected"))||b[0];return H("select",{...l,name:j(m,"name"),options:qn(b.map(x=>[j(x,"value"),Z(x)])),value:f?j(f,"value")||Z(f):""})}let p=e.querySelector(":scope > textarea");if(p)return H("textarea",{...l,name:j(p,"name"),placeholder:j(p,"placeholder"),value:p.textContent,rows:["2","3","5","8"].includes(j(p,"rows"))?j(p,"rows"):"3"});let h=e.querySelector(":scope > input");if(h&&s)return H("input",{...l,name:j(h,"name"),type:j(h,"type")||"text",placeholder:j(h,"placeholder"),value:j(h,"value"),required:h.hasAttribute("required")})}return null},tu=e=>{let a=e.tagName.toLowerCase();return["script","style","link","meta","template","noscript","title","base"].includes(a)||ae(e,"oui-credits")||ae(e,"oui-toasts")||e.hasAttribute("data-page-error")||e.hasAttribute("data-form-error")};function Pr(e,a){if(tu(e))return[];let n=eu(e,a);if(n)return[n];let o=e.tagName.toLowerCase();if(["div","section","main","article"].includes(o)&&!e.id&&Oe(e).length&&Array.from(e.attributes).every(i=>i.name==="class"&&/^(oui-stack|oui-page)?$/.test(i.value.trim())))return Oe(e).flatMap(i=>Pr(i,a));let r=`${o}${e.classList.length?`.${Array.from(e.classList).join(".")}`:""}`;return a.kept.set(r,(a.kept.get(r)||0)+1),[H("html",{html:e.outerHTML})]}var au=e=>{let a=e.body,n=Array.from(e.querySelectorAll("[data-page]")),o=e.querySelector(".oui-titlebar"),r=Array.from(e.querySelectorAll('.oui-nav a[href^="#"]'));if(!e.querySelector('[class*="oui-"], [data-page], [data-oui-state]'))return null;let s=(n.length?n:[e.querySelector(".oui-main")||a]).map((f,x)=>{let _=j(f,"data-page"),$=_&&r.find(C=>j(C,"href")===`#${_}`),U="";if($){for(let C=$.previousElementSibling;C;C=C.previousElementSibling)if(ae(C,"oui-nav-section")){U=Z(C);break}}return{el:f,slug:_,page:{id:`p${Pe().slice(1)}`,title:Z($&&$.querySelector("span"))||Z(f.querySelector("h1"))||(_?_.replace(/-/g," "):`Page ${x+1}`),icon:sa(ia($))||"file",section:U,blocks:[]}}}),c={kept:new Map,slugToId:f=>(s.find(x=>x.slug===f)||{page:{}}).page.id||""};for(let f of s){let x=f.el===a?Oe(a).filter(_=>!ae(_,"oui-titlebar")&&!ae(_,"oui-sidebar")):Oe(f.el);f.page.blocks=x.flatMap(_=>Pr(_,c))}let l={v:2,pages:s.map(f=>f.page)},d=[];if(o){l.name=Z(o.querySelector(".oui-brand h2"))||"My app",l.subtitle=Z(o.querySelector(".oui-brand p")),l.logo=Z(o.querySelector(".oui-logo")).slice(0,2);let f=o.querySelector(".oui-user");if(l.top=f?"user":o.querySelector("[data-look]")?"look":"none",f){let x=Array.from(f.querySelectorAll("[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item")).filter(_=>!_.hasAttribute("data-user-look"));l.user={name:Z(f.querySelector(".oui-user-name"))||"Account",tag:Z(f.querySelector(".oui-tag")),subtitle:Z(f.querySelector('[data-field="subtitle"]')),source:j(f,"data-source"),badge:Z(f.querySelector("[data-badge]")),look:!!f.querySelector("[data-user-look]"),items:x.map(_=>lt({label:Z(_.querySelector("span"))||Z(_),icon:sa(ia(_)),danger:ae(_,"oui-menu-item-danger"),confirm:j(_,"data-confirm"),count:Z(_.querySelector(".oui-count")).replace("+",""),countField:j(_.querySelector(".oui-count"),"data-count-field"),...Ji(_,c.slugToId)}))}}}let u=e.querySelector(".oui-nav");l.mark=u&&ae(u,"oui-nav-corner")?"corner":"bar",l.nav=ae(a,"oui-app-single")&&s.length>1?"never":"auto";let m=e.querySelector("script[data-accent], script[data-default-accent]");m&&(l.accent=j(m,"data-accent")||j(m,"data-default-accent"),l.colours=m.hasAttribute("data-default-accent"));let p=j(e.documentElement,"lang");["en","de","fr","es","ru"].includes(p)&&(l.lang=p);let h=Array.from(e.querySelectorAll("script:not([src])")).map(f=>/const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(f.textContent)).find(Boolean);if(h)try{l.api=h[1].startsWith('"')?JSON.parse(h[1]):h[1].slice(1,-1)}catch{}if(!l.pages.reduce((f,x)=>f+x.blocks.length,0)&&!o)return null;if(c.kept.size){let f=Array.from(c.kept).map(([x,_])=>_>1?`${x} (${_}\xD7)`:x).join(", ");d.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${f}.`)}return{project:l,notes:d,frame:!!o}},nu=e=>{let a;try{a=JSON.parse(e)}catch(o){throw new at(`This looks like JSON, but it can\u2019t be read: ${o.message}.`)}let n=a&&(Array.isArray(a.pages)?a:a.project||a["one-ui-builder"]);if(!n||!Array.isArray(n.pages))throw new at('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code \u25B8 The project (JSON), or the whole file from Download.');return n},Yi=e=>{let a=String(e||"").replace(/^﻿/,"");if(!a.trim())throw new at("There is nothing to import: pick a file, or paste its text into the box.");if(a.length>Qd)throw new at("This is too large to be a page (more than 20 MB).");if(/\u0000/.test(a))throw new at("This is not a text file: the page builder imports HTML files and JSON.");let n=a.trim();if(n[0]==="{"||n[0]==="[")return{...Lr(nu(n)),kind:"json",frame:!0};if(!n.includes("<"))throw new at("This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.");let o=new DOMParser().parseFromString(a,"text/html"),r=o.querySelector("script#one-ui-builder"),i=[];if(r)try{return{...Lr(JSON.parse(r.textContent)),kind:"file",frame:!0}}catch(l){i.push(`The project saved in the file could not be read (${l.message}), so the pages were rebuilt from the markup.`)}let s=au(o);if(!s)throw new at("There is no One UI in this HTML: the builder rebuilds pages from One UI\u2019s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.");let c=Lr(s.project);return{project:c.project,notes:[...i,...s.notes,...c.notes.filter(l=>!/^Brought up to date/.test(l))],from:c.from,kind:"markup",frame:s.frame}};function Lr(e){try{return Hn(e)}catch(a){throw new at(`This is not a page builder project. ${a.message}`)}}var Xi=e=>{let a=n=>(n||[]).reduce((o,r)=>o+(r.type==="html"?1:0)+Object.values(r.slots||{}).reduce((i,s)=>i+a(s),0),0);return e.pages.reduce((n,o)=>n+a(o.blocks),0)};var ke=(e,a,n=null,o="root")=>{for(let r=0;r<e.length;r+=1){let i=e[r];if(i.id===a)return{block:i,list:e,index:r,parent:n,slot:o};if(i.slots)for(let s of Object.keys(i.slots)){let c=ke(i.slots[s],a,i,s);if(c)return c}}return null},Dr=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",Zi=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[n,o]=a.split(":"),r=ke(e.blocks,n);return!r||!r.block.slots||!r.block.slots[o]?null:{list:r.block.slots[o],parent:r.block,slot:o}},Qi=(e,a)=>e.id===a||Object.values(e.slots||{}).some(n=>n.some(o=>Qi(o,a))),Fa=e=>({...e,id:Pe(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,n])=>[a,n.map(Fa)]))}),Ir=(e,a,n,o)=>{let r=ke(e.blocks,a),i=Zi(e,n);if(!r||!i||i.parent&&Qi(r.block,i.parent.id))return!1;let s=o;return r.list===i.list&&r.index<s&&(s-=1),r.list.splice(r.index,1),i.list.splice(Math.max(0,Math.min(s,i.list.length)),0,r.block),!0},Rr=(e,a,n,o)=>{let r=Zi(e,n);return r?(r.list.splice(o==null?r.list.length:Math.max(0,Math.min(o,r.list.length)),0,a),!0):!1};var ou=`
html { scrollbar-width: thin; }
body { -webkit-user-select: none; user-select: none; }
.is-moving, .is-moving * { cursor: grabbing !important; }
[data-bid] { cursor: default; }
[data-bid]:not([data-bid="@app"]):hover { outline: 1px dashed rgb(var(--accent-500) / 0.7); outline-offset: 2px; }
[data-bid].is-selected, [data-bid].is-selected:hover { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }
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
.is-dragging .oui-optional:empty { display: flex; min-height: 2rem; min-width: 6rem; }
.is-drop-target:empty { border-color: rgb(var(--accent-500)); background: rgb(var(--accent-500) / 0.08); }
#drop-line { position: fixed; z-index: 1000; display: none; pointer-events: none; border-radius: 2px; background: rgb(var(--accent-500)); box-shadow: 0 0 0 2px rgb(var(--accent-500) / 0.25); }
#sel-tag {
  position: fixed; z-index: 1000; display: none; pointer-events: none; padding: 2px 6px; border-radius: 4px;
  font: 600 11px/16px ui-sans-serif, system-ui, sans-serif; color: rgb(var(--accent-on)); background: rgb(var(--accent-500));
}
`,ru="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",su=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${ru}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${Ki}</style><style>${ou}</style></head><body class="oui-app"></body></html>`,iu=1080,lu={desktop:null,tablet:820,phone:390},cu=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},el=12,zr=(e,a,n,o)=>{let r=e.elementFromPoint(a,n);if(!r||o.id&&r.closest(`[data-bid="${o.id}"]`))return null;let i=r.closest("[data-slot]");!i&&r.closest(".oui-main")&&(i=e.querySelector('[data-slot="@root"]'));let s=null;for(;i&&i.dataset.slot!=="@root";){let h=e.querySelector(`[data-bid="${i.dataset.slot.split(":")[0]}"]`);if(!h)break;let b=h.getBoundingClientRect();if(n-b.top>=el&&b.bottom-n>=el)break;s=h,i=h.parentElement&&h.parentElement.closest("[data-slot]")}for(;i;){let h=i.dataset.slot,[b,f]=h==="@root"?[null,null]:h.split(":"),x=b&&e.querySelector(`[data-bid="${b}"]`);if(!x||Je(x.dataset.type,f,o.type))break;s=x,i=x.parentElement&&x.parentElement.closest("[data-slot]")}if(!i||i.dataset.slot==="@root"&&!Je(null,"root",o.type))return null;let c=Array.from(i.children).filter(h=>h.dataset.bid);if(!c.length)return{key:i.dataset.slot,index:0,slot:i};let l=cu(i),d=s;if(!d){let h=1/0;for(let b of c){let f=b.getBoundingClientRect(),x=Math.max(f.left-a,0,a-f.right)+4*Math.max(f.top-n,0,n-f.bottom);x<h&&(h=x,d=b)}}let u=d.getBoundingClientRect(),m=l&&n>=u.top&&n<=u.bottom,p=m?a<u.left+u.width/2:n<u.top+u.height/2;return{key:i.dataset.slot,index:c.indexOf(d)+(p?0:1),slot:i,best:d,before:p,across:m,kids:c}},Vn=(e,a)=>{let n=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(l=>l.classList.remove("is-drop-target")),!a){n.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),n.style.display="none";return}let o=a.best.getBoundingClientRect(),r=a.kids.indexOf(a.best),i=a.kids[a.before?r-1:r+1],s=i&&i.getBoundingClientRect(),c=n.style;if(a.across){let l=a.before?o.left:o.right,d=s&&Math.abs(s.top-o.top)<o.height?(l+(a.before?s.right:s.left))/2:l+(a.before?-4:4);Object.assign(c,{display:"block",left:`${d-1.5}px`,top:`${o.top}px`,width:"3px",height:`${o.height}px`})}else{let l=a.before?o.top:o.bottom,d=s&&(a.before?s.bottom<=o.top:s.top>=o.bottom)?(l+(a.before?s.bottom:s.top))/2:l+(a.before?-4:4);Object.assign(c,{display:"block",left:`${o.left}px`,top:`${d-1.5}px`,width:`${o.width}px`,height:"3px"})}},du=({project:e,pageId:a,selected:n,device:o,drag:r,onSelect:i,onPage:s,onDrop:c,onKey:l,onMenu:d})=>{let u=G(null),m=G(null),[p,h]=k(null),[b,f]=k({w:0,h:0}),x=G({}),_=G({});x.current={onSelect:i,onPage:s,onDrop:c,onKey:l,onMenu:d,selected:n},F(()=>{let L=new ResizeObserver(([T])=>f({w:T.contentRect.width,h:T.contentRect.height}));return L.observe(u.current),()=>L.disconnect()},[]);let $=L=>{let T=L.getElementById("sel-tag"),R=x.current.selected,B=R&&R!=="@app"&&L.querySelector(`[data-bid="${R}"]`);if(!T)return;if(!B){T.style.display="none";return}let I=B.getBoundingClientRect();T.textContent=R==="@user"?"User menu":(xe[B.dataset.type]||{}).label||"",Object.assign(T.style,{display:"block",left:`${Math.max(0,I.left-2)}px`,top:`${Math.max(0,I.top-22)}px`})},U=()=>{let L=m.current.contentDocument,T=null,R=()=>{r.current=null,T=null,Vn(L,null),L.body.classList.remove("is-dragging"),L.querySelectorAll(".is-dragged").forEach(N=>N.classList.remove("is-dragged"))};L.addEventListener("click",N=>{if(N.preventDefault(),I)return;let A=N.target.closest("[data-page-id]");if(A){x.current.onPage(A.dataset.pageId);return}let ee=N.target.closest("[data-tab-for]");if(ee){x.current.onSelect(ee.dataset.tabFor);return}let oe=N.target.closest("[data-bid]");x.current.onSelect(oe?oe.dataset.bid:null)},!0),L.addEventListener("submit",N=>N.preventDefault(),!0),L.addEventListener("contextmenu",N=>{if(N.preventDefault(),B&&B.moving)return;let A=m.current.getBoundingClientRect(),ee=A.width/m.current.offsetWidth||1,oe=N.target.closest("[data-bid]");x.current.onMenu({id:oe?oe.dataset.bid:null,x:A.left+N.clientX*ee,y:A.top+N.clientY*ee})}),L.addEventListener("keydown",N=>x.current.onKey(N)),L.addEventListener("scroll",()=>$(L),!0);let B=null,I=!1;L.addEventListener("dragstart",N=>N.preventDefault()),L.addEventListener("pointerdown",N=>{if(N.button!==0||N.pointerType==="touch")return;let A=N.target.closest("[data-bid]");!A||A.dataset.bid.startsWith("@")||(B={el:A,id:A.dataset.bid,type:A.dataset.type,x:N.clientX,y:N.clientY,moving:!1})}),L.addEventListener("pointermove",N=>{if(!B)return;if(!B.moving){if(Math.hypot(N.clientX-B.x,N.clientY-B.y)<6)return;B.moving=!0,r.current={id:B.id,type:B.type},x.current.onSelect(B.id),B.el.classList.add("is-dragged"),L.body.classList.add("is-dragging","is-moving");try{B.el.setPointerCapture(N.pointerId)}catch{}}let A=L.defaultView,ee=L.querySelector(".oui-main"),oe=N.clientY<40?-14:N.clientY>A.innerHeight-40?14:0;oe&&(ee&&ee.scrollHeight>ee.clientHeight?ee.scrollTop+=oe:A.scrollBy(0,oe)),T=zr(L,N.clientX,N.clientY,r.current),Vn(L,T)});let K=N=>{if(!B)return;let A=B;if(B=null,!A.moving)return;let ee=N.type==="pointerup"?T:null;R(),L.body.classList.remove("is-moving"),I=!0,setTimeout(()=>{I=!1},0),ee&&x.current.onDrop({id:A.id,type:A.type},ee.key,ee.index)};L.addEventListener("pointerup",K),L.addEventListener("pointercancel",K),L.addEventListener("dragover",N=>{r.current&&(T=zr(L,N.clientX,N.clientY,r.current),Vn(L,T),T&&(N.preventDefault(),N.dataTransfer.dropEffect=r.current.id?"move":"copy"))}),L.addEventListener("dragleave",N=>{(!N.relatedTarget||N.relatedTarget.ownerDocument!==L)&&(T=null,Vn(L,null))}),L.addEventListener("drop",N=>{N.preventDefault();let A=r.current,ee=T||A&&zr(L,N.clientX,N.clientY,A);R(),A&&ee&&x.current.onDrop(A,ee.key,ee.index)}),L.addEventListener("dragend",R),L.clearDrag=R,h(L)};F(()=>{if(!p)return;let L=()=>{r.current&&p.body.classList.add("is-dragging")},T=()=>p.clearDrag();return document.addEventListener("dragstart",L),document.addEventListener("dragend",T),()=>{document.removeEventListener("dragstart",L),document.removeEventListener("dragend",T)}},[p]);let C=e.accent;F(()=>{if(!p)return;let L=document.documentElement,T=()=>{p.documentElement.classList.toggle("dark",L.classList.contains("dark")),p.documentElement.classList.toggle("glass",L.classList.contains("glass")),p.documentElement.setAttribute("style",L.getAttribute("style")||""),ya(C,"blue",p.documentElement)};T();let R=new MutationObserver(T);return R.observe(L,{attributes:!0,attributeFilter:["class","style"]}),()=>R.disconnect()},[p,C]),F(()=>{if(!p)return;let L=p.querySelector(".oui-main"),T=L?L.scrollTop:0,R=p.scrollingElement?p.scrollingElement.scrollTop:0;p.body.className=Mr(e);let B=p.createElement("template");B.innerHTML=`${Vi(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,B.content.querySelectorAll("meta, base").forEach(K=>K.remove()),p.body.replaceChildren(B.content);let I=p.querySelector(".oui-main");I&&(I.scrollTop=T),p.scrollingElement&&(p.scrollingElement.scrollTop=R)},[p,e,a]),F(()=>{if(!p)return;p.querySelectorAll(".is-selected").forEach(T=>T.classList.remove("is-selected"));let L=n&&p.querySelector(`[data-bid="${n}"]`);if(p.querySelectorAll("details[data-bid]").forEach(T=>{T.open=T.dataset.bid===n}),p.querySelectorAll('[data-type="tabs"]').forEach(T=>{let R=Array.from(T.querySelectorAll(':scope > .oui-tabs-panels > [data-type="tab"]'));if(!R.length)return;let B=L&&R.find(K=>K.contains(L));B&&(_.current[T.dataset.bid]=B.dataset.bid);let I=R.find(K=>K.dataset.bid===_.current[T.dataset.bid])||R[0];R.forEach(K=>{K.hidden=K!==I}),T.querySelectorAll(":scope > .oui-tabs > [data-tab-for]").forEach(K=>K.setAttribute("aria-selected",String(K.dataset.tabFor===I.dataset.bid)))}),L){L.classList.add("is-selected");let T=L.getBoundingClientRect(),R=p.defaultView;(T.bottom<0||T.top>R.innerHeight)&&L.scrollIntoView({block:"center"})}$(p)},[p,e,a,n]);let E=lu[o]||Math.max(b.w,iu),W=b.w?Math.min(1,b.w/E):1,Q=o!=="desktop";return t("div",{ref:u,className:`relative h-full w-full overflow-hidden rounded-2xl ${Q?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:su,sandbox:"allow-same-origin allow-scripts",onLoad:U,className:`absolute top-0 border-0 bg-transparent ${Q?"rounded-2xl shadow-xl":"rounded-2xl"}`,style:{width:`${E}px`,height:`${b.h/W}px`,left:`${Math.max(0,(b.w-E*W)/2)}px`,transform:`scale(${W})`,transformOrigin:"top left"}}))},tl=du;var la=({icon:e,title:a,subtitle:n,actions:o,children:r})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Ie,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},n))),o&&t("div",{className:"flex items-center gap-0.5 shrink-0"},o)),t("div",{className:"p-3 space-y-3"},r)),uu=({value:e,onChange:a,optional:n})=>{let[o,r]=k(!1),[i,s]=k(""),c=Bn.filter(l=>l.toLowerCase().includes(i.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>r(!o),"aria-expanded":o,className:`${Se} flex! items-center gap-2 text-left`},e?t(O,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(O,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${o?"rotate-180":""}`})),o&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:Se,placeholder:"Find an icon",value:i,onInput:l=>s(l.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},n&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),r(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(O,{icon:"ban"})),c.map(l=>t("button",{key:l,type:"button",title:l,"aria-label":l,onClick:()=>{a(l),r(!1)},className:`h-8 rounded-lg flex items-center justify-center ${l===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(O,{icon:l}))))))},pu=({f:e,value:a,onChange:n,pages:o})=>{let r=`insp-${e.key}`,i=e.hint&&t("p",{className:it},e.hint);if(e.type==="toggle")return t("div",null,t(Ke,{size:"sm",checked:!!a,onChange:n},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),i);let s;if(e.type==="textarea")s=t("textarea",{id:r,rows:e.rows||3,spellcheck:!e.mono,className:`${Se} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:c=>n(c.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let c=e.type==="page"?[["","Pick a page"],...o.map(l=>[l.id,l.title])]:e.options;s=t("select",{id:r,className:Se,value:a??"",onChange:l=>n(l.currentTarget.value)},c.map(([l,d])=>t("option",{key:l,value:l},d)))}else e.type==="icon"?s=t(uu,{value:a,onChange:n,optional:!0}):e.type==="accent"?s=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},gt.map(c=>t("button",{key:c.id,type:"button",role:"radio","aria-checked":c.id===a,title:c.label,"aria-label":c.label,onClick:()=>n(c.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${c.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:$t(c)}}))):s=t("input",{id:r,className:Se,value:a??"",placeholder:e.placeholder,onInput:c=>n(c.currentTarget.value)});return t("div",null,t("label",{className:he,htmlFor:e.type==="icon"||e.type==="accent"?void 0:r},e.label),s,i)},Ht=({fields:e,values:a,onChange:n,pages:o})=>e.filter(r=>!r.show||r.show(a)).map(r=>t(pu,{key:r.key,f:r,value:a[r.key],onChange:i=>n(r.key,i),pages:o})),al=({block:e,pages:a,onProp:n,onParent:o,onUp:r,onDown:i,onCopy:s,onDelete:c})=>{let l=xe[e.type],d=l.fields.filter(m=>m.group!=="backend"),u=l.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(w,null,t(la,{icon:l.icon,title:l.label,subtitle:l.hint,actions:t(w,null,o&&t(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Pick what holds it"),t(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:r},"Move up (Alt+\u2191)"),t(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:i},"Move down (Alt+\u2193)"),t(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate (Ctrl+D)"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:c,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(Ht,{fields:d,values:e.props,onChange:n,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),u.length>0&&t(la,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(Ht,{fields:u,values:e.props,onChange:n,pages:a})))},nl=({project:e,page:a,onPage:n,onLeft:o,onRight:r,onCopy:i,onDelete:s})=>t(la,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Cr(e)[a.id]}`,actions:t(w,null,t(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:o},"Earlier in the page list"),t(z,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:r},"Later in the page list"),t(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate the page"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:s,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(Ht,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:n})),Fr=({project:e,onApp:a,onUser:n,onRestart:o})=>t(la,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(Ht,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Current page marked by",type:"select",options:[["bar","A bar down its left edge"],["corner","A corner in the colour"]],show:r=>r.nav!=="never"},{key:"lang",label:"Language of its own words",type:"select",options:Bi,hint:"The appearance choices, the user menu\u2019s button and the buttons of a question. Your pages say what you write on them."},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,i)=>a(r,r==="logo"?i.slice(0,2):i)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(z,{variant:"secondary",size:"xs",icon:"user",onClick:n},"The user menu"),t(z,{variant:"secondary",size:"xs",icon:"rollback",onClick:o},"Start again from the sample"))),mu=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"count",label:"Number beside it",type:"text",placeholder:"None",hint:"A red pill at its end: what waits there, such as open reports."},{key:"countField",label:"Number from the server",type:"text",placeholder:"reports",hint:"A field of what the user menu reads (Read from), in place of the number above."},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],gu=({items:e,pages:a,onItems:n,onAdd:o})=>{let[r,i]=k(null);return t("div",{className:"space-y-1.5"},e.map((s,c)=>t("div",{key:s.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":r===s.id,onClick:()=>i(r===s.id?null:s.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${s.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},s.icon?t(O,{icon:s.icon,size:14,className:s.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},s.label||"Entry")),t(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:c===0,onClick:()=>n(l=>l.splice(c-1,0,l.splice(c,1)[0]))},"Move up"),t(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:c===e.length-1,onClick:()=>n(l=>l.splice(c+1,0,l.splice(c,1)[0]))},"Move down"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>n(l=>l.splice(c,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),r===s.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(Ht,{fields:mu,values:s,pages:a,onChange:(l,d)=>n(u=>{u[c][l]=d},`entry:${s.id}:${l}`)})))),t(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>i(o())},"Entry"))},ol=({project:e,onUser:a,onItems:n,onAdd:o,onApp:r})=>{let i=e.user;return t(w,null,t(la,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(z,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:r},"The app\u2019s settings")},t(Ht,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"badge",label:"Number on the disc",type:"text",placeholder:"None",hint:'What waits for them, shown before the menu is opened. From the server: its "badge".'},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:i,onChange:a}),t("div",null,t("span",{className:he},"Entries"),t(gu,{items:i.items||[],pages:e.pages,onItems:n,onAdd:o}))),t(la,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(Ht,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.'}],values:i,onChange:a})))};var il="oneui_builder",fu=100,bu=()=>{try{let e=JSON.parse(localStorage.getItem(il));if(e&&Array.isArray(e.pages)&&e.pages.length)return Hn(e).project}catch{}return kr()},Br=e=>JSON.parse(JSON.stringify(e)),Ur=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Hr=(e,a,n="text/html")=>{let o=URL.createObjectURL(new Blob([a],{type:n})),r=document.createElement("a");r.href=o,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e4)},rl=e=>{let a=H(e);if(e==="form"&&(a.slots.body=[H("input")]),e==="tabs"){let n=H("tab",{label:"Overview",icon:"main"});n.slots.body=[H("text",{text:"What the first tab shows. Drop elements here; click a tab above to see its own."})],a.slots.body=[n,H("tab",{label:"Details",icon:"list"})]}return a},hu=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),vr.map(n=>t("div",{key:n},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},n),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(xe).filter(([,o])=>o.group===n).map(([o,r])=>t("button",{key:o,type:"button",draggable:!0,title:r.hint||r.label,onDragStart:i=>{e.current={type:o},i.dataTransfer.effectAllowed="copy",i.dataTransfer.setData("text/plain",o)},onDragEnd:()=>{e.current=null},onClick:()=>a(o),className:`${Re} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(O,{icon:r.icon,size:18}),t("span",{className:"max-w-full truncate"},r.label))))))),xu=({open:e,onClose:a,project:n,pageId:o})=>{let[r,i]=k("app"),[s,c]=k("inline"),l=va(()=>e?r==="app"?Un(n,{inline:s==="inline"}):r==="project"?`${JSON.stringify(n,null,2)}
`:Gi(n,o):"",[e,r,s,n,o]),d=n.pages.find(u=>u.id===o);return t(Te,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(w,null,t(z,{variant:"secondary",icon:"close",onClick:a},"Close"),t(z,{variant:"secondary",icon:"copy",onClick:async()=>pe(await _n(l)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),r==="app"&&t(z,{icon:"download",onClick:()=>Hr(Ur(n),l)},"Download"),r==="project"&&t(z,{icon:"download",onClick:()=>Hr(Ur(n).replace(/\.html$/,".json"),l,"application/json")},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(Qe,{value:r,onChange:i,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`},{id:"project",label:"The project (JSON)"}]}),r==="app"&&t(Qe,{value:s,onChange:c,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},r==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page.":r==="project"?"The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.":s==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(w,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},l)))},vu=({open:e,onClose:a,onAdd:n})=>{let[o,r]=k("blank"),[i,s]=k("");F(()=>{e&&(r("blank"),s(""))},[e]);let c=()=>n(o,i.trim()||ra[o].page.title);return t(Te,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:c,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:he,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:Se,value:i,placeholder:ra[o].page.title,onInput:l=>s(l.currentTarget.value),onKeyDown:l=>{l.key==="Enter"&&c()}})),t("div",null,t("div",{className:he},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(ra).map(([l,d])=>t("button",{key:l,type:"button",onClick:()=>r(l),"aria-pressed":o===l,className:`${Re} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${o===l?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(O,{icon:d.icon,size:20,className:o===l?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},yu=({open:e,onClose:a,onImport:n})=>{let[o,r]=k(""),[i,s]=k(""),[c,l]=k(""),[d,u]=k(!1),m=G(null);F(()=>{e||(r(""),s(""),l(""),u(!1))},[e]);let p=async b=>{if(b){if(l(""),b.size>20*1024*1024){l(`${b.name} is too large to be a page (more than 20 MB).`);return}try{r(await b.text()),s(b.name)}catch(f){l(`${b.name} could not be read: ${f.message}`)}}};return t(Te,{isOpen:e,onClose:a,title:"Import",size:"lg",onConfirm:()=>l(n(o,i||"the pasted text")||""),confirmLabel:"Import",confirmIcon:"upload"},t("div",{className:"space-y-3"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},"A file from the page builder, from any version of it; the project as JSON (Code \u25B8 The project); or One UI markup, which is rebuilt into elements as far as it goes. It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages."),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{variant:"secondary",icon:"file",onClick:()=>m.current.click()},"Choose a file\u2026"),t("span",{className:"min-w-0 truncate text-sm text-gray-500 dark:text-gray-400"},i||"or drop one on the box below")),t("input",{ref:m,type:"file",accept:".html,.htm,.json,.txt,text/html,application/json,text/plain",className:"hidden",onChange:b=>{p(b.currentTarget.files[0]),b.currentTarget.value=""}}),t("div",null,t("label",{className:he,htmlFor:"import-text"},"Or paste the text"),t("textarea",{id:"import-text",rows:12,spellcheck:!1,className:`${Se} font-mono text-xs! leading-5 resize-y ${d?"ring-2! ring-blue-500!":""}`,value:o,placeholder:`<!DOCTYPE html>\u2026 a file from Download
{ "pages": [ \u2026 ] } the project
<section data-page="\u2026">\u2026 a page\u2019s markup`,onInput:b=>{r(b.currentTarget.value),s(""),l("")},onDragOver:b=>{b.dataTransfer.types.includes("Files")&&(b.preventDefault(),u(!0))},onDragLeave:()=>u(!1),onDrop:b=>{b.dataTransfer.files.length&&(b.preventDefault(),u(!1),p(b.dataTransfer.files[0]))}})),c&&t(Lt,{tone:"error"},c)))},ze=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),wu=({open:e,onClose:a})=>t(Te,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(ze,null,"https://api.example.com"),". It is ",t(ze,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(ze,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(ze,null,"/api/stats")," and field ",t(ze,null,"orders.today")," shows ",t(ze,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(ze,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(ze,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(ze,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(ze,null,"/api/me"),", answering ",t(ze,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(ze,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(ze,null,"data-")," attribute on its element, and the script explains itself."))),sl=(e,a,n,o="auto")=>{let r=Je(null,"root",a)?{key:"@root",index:null}:null,i=n&&n!=="@app"&&ke(e.blocks,n);if(!i)return r;if(o!=="after"){let c=xe[i.block.type],d=(c.slots?Object.keys(c.slots).sort((u,m)=>+!!c.slots[u].optional-+!!c.slots[m].optional):[]).find(u=>Je(i.block.type,u,a));if(d)return{key:`${i.block.id}:${d}`,index:null};if(o==="inside")return null}let s=i;for(;s&&!Je(s.parent&&s.parent.type,s.slot,a);)s=s.parent?ke(e.blocks,s.parent.id):null;return s?{key:Dr(s),index:s.index+1}:r},jr=(e,a=()=>!0)=>vr.map(n=>({label:n,items:Object.entries(xe).filter(([o,r])=>r.group===n&&a(o)).map(([o,r])=>({label:r.label,icon:r.icon,onClick:()=>e(o)}))})).filter(n=>n.items.length),ku=({theme:e,onExit:a})=>{let[n,o]=k(bu),[r,i]=k(()=>n.pages[0].id),[s,c]=k(null),[l,d]=k("desktop"),[u,m]=k(null),[p,h]=k(null),[b,f]=k(null),x=G({past:[],future:[],key:null,at:0}),_=G(null),$=G(null),U=G(null),C=n.pages.find(y=>y.id===r)||n.pages[0];F(()=>{let y=setTimeout(()=>{try{localStorage.setItem(il,JSON.stringify(n))}catch{}},300);return()=>clearTimeout(y)},[n]);let E=(y,P=null)=>{let D=x.current,J=Date.now();P&&P===D.key&&J-D.at<1500||(D.past.push(JSON.stringify(n)),D.past.length>fu&&D.past.shift()),D.future=[],D.key=P,D.at=J;let se=Br(n);y(se,se.pages.find(ie=>ie.id===C.id)||se.pages[0]),o(se)},W=y=>{let P=JSON.parse(y);o(P),P.pages.some(D=>D.id===r)||i(P.pages[0].id),s&&!s.startsWith("@")&&!P.pages.some(D=>ke(D.blocks,s))&&c(null)},Q=()=>{let y=x.current;y.past.length&&(y.future.push(JSON.stringify(n)),y.key=null,W(y.past.pop()))},L=()=>{let y=x.current;y.future.length&&(y.past.push(JSON.stringify(n)),y.key=null,W(y.future.pop()))},T=s&&s!=="@app"?ke(C.blocks,s):null,R=(y,P,D)=>{let J=!1;if(!sl(C,y.type,P,D)){pe(y.type==="tab"?"A tab goes in page tabs: pick them, or drop it on them.":`${xe[y.type].label} can\u2019t go there.`,"info");return}E((se,ie)=>{let ye=sl(ie,y.type,P,D);ye&&(J=Rr(ie,y,ye.key,ye.index))}),J&&c(y.id)},B=(y,P=s,D="auto")=>R(rl(y),P,D),I=(y,P,D)=>{if(y.id)E((J,se)=>Ir(se,y.id,P,D)),c(y.id);else{let J=rl(y.type);E((se,ie)=>Rr(ie,J,P,D)),c(J.id)}},K=(y,P)=>E((D,J)=>{ke(J.blocks,s).block.props[y]=P},`${s}:${y}`),N=(y,P=s)=>{let D=P&&ke(C.blocks,P);if(!D)return;let J=D.index+y;if(J>=0&&J<D.list.length){E((ie,ye)=>{let Me=ke(ye.blocks,P);Me.list.splice(Me.index,1),Me.list.splice(J,0,Me.block)});return}if(!D.parent)return;let se=ke(C.blocks,D.parent.id);Je(se.parent?se.parent.type:null,se.slot,D.block.type)&&E((ie,ye)=>{Ir(ye,P,Dr(se),se.index+(y>0?1:0))})},A=(y=s)=>{let P=y&&ke(C.blocks,y);if(!P)return;let D=Fa(P.block);E((J,se)=>{let ie=ke(se.blocks,y);ie.list.splice(ie.index+1,0,D)}),c(D.id)},ee=(y=s)=>{let P=y&&ke(C.blocks,y);if(!P)return;let D=P.list[P.index+1]||P.list[P.index-1]||P.parent;E((J,se)=>{let ie=ke(se.blocks,y);ie.list.splice(ie.index,1)}),c(D?D.id:null)},oe=(y=s)=>{let P=y&&ke(C.blocks,y);P&&($.current=Br(P.block))},$e=(y=s)=>{oe(y),ee(y)},de=(y=s,P="after")=>{$.current&&R(Fa($.current),y,P)},ce=(y,P)=>E((D,J)=>{J[y]=P},`page:${C.id}:${y}`),fe=(y,P)=>E(D=>{D[y]=P},`app:${y}`),De=(y,P)=>E(D=>{D.user[y]=P},`user:${y}`),Fe=(y,P=null)=>E(D=>{y(D.user.items)},P),Le=()=>{let y=lt({label:"New entry",icon:"file",page:C.id});return Fe(P=>{let D=P.findIndex(J=>J.danger);P.splice(D<0?P.length:D,0,y)}),c("@user"),y.id},ct=(y,P)=>{let D=za(y,P);E(J=>{J.pages.splice(J.pages.findIndex(se=>se.id===C.id)+1,0,D)}),i(D.id),c(null),m(null)},ua=y=>E(P=>{let D=P.pages.findIndex(se=>se.id===C.id),J=D+y;J<0||J>=P.pages.length||P.pages.splice(J,0,P.pages.splice(D,1)[0])}),pa=()=>{let y={...Br(C),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${C.title} (copy)`};y.blocks=y.blocks.map(Fa),E(P=>{P.pages.splice(P.pages.findIndex(D=>D.id===C.id)+1,0,y)}),i(y.id),c(null)},Wt=()=>{let y=n.pages.findIndex(D=>D.id===C.id),P=n.pages[y+1]||n.pages[y-1];E(D=>{D.pages=D.pages.filter(J=>J.id!==C.id)}),i(P.id),c(null),m(null),pe(`\u201C${C.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},Ve=y=>{E(P=>{Object.keys(P).forEach(D=>delete P[D]),Object.assign(P,y)}),i(y.pages[0].id),c(null)},qt=()=>{Ve(kr()),m(null)},yt=()=>{let y=window.open("","_blank");if(!y){pe("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}y.opener=null;let P=y.document;P.title=`${n.name||"My app"} (preview)`;let D=P.createElement("style");D.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",P.head.appendChild(D);let J=P.createElement("iframe");J.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),J.setAttribute("title",n.name||"My app"),J.srcdoc=Un(n),P.body.appendChild(J)},wt=()=>Hr(Ur(n),Un(n)),ja=(y,P)=>{let D;try{D=Yi(y)}catch(Me){return Me.message||String(Me)}D.frame?Ve(D.project):(E(Me=>{Me.pages.push(...D.project.pages)}),i(D.project.pages[0].id),c(null)),m(null);let J=D.project.pages.length,se=`${J} page${J===1?"":"s"}`;pe(D.frame?`Imported ${P}: ${se}.`:`Imported ${P}: ${se} added.`);let ie=[...D.notes],ye=Xi(D.project);return ye&&ie.push(`It has HTML of its own in ${ye===1?"one place":`${ye} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the \u201CYour own HTML\u201D elements) before you use it.`),h(ie.length?{tone:D.kind==="markup"||ye?"warning":"info",title:`What happened to ${P}`,lines:ie}:null),""},Kn=({id:y,x:P,y:D})=>{let J=!!$.current,se=J&&$.current.type;if(y==="@user"){c("@user"),f({x:P,y:D,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>c("@user")},{label:"New entry",icon:"plus",onClick:Le},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>c("@app")}]});return}if(y==="@app"){c("@app"),f({x:P,y:D,title:n.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>c("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Import\u2026",icon:"upload",onClick:()=>m("import")},{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:yt},{label:"Download",icon:"download",onClick:wt}]});return}let ie=y&&ke(C.blocks,y);if(!ie){c(null),f({x:P,y:D,title:C.title,items:[{label:"Add",icon:"plus",items:jr(nt=>B(nt,null))},{label:"Paste",icon:"download",disabled:!J,onClick:()=>de(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>c(null)},"separator",{label:"Undo",icon:"rollback",disabled:!x.current.past.length,onClick:Q},{label:"Redo",icon:"refresh",disabled:!x.current.future.length,onClick:L}]});return}c(y);let ye=xe[ie.block.type],Me=!!ye.slots,kt=nt=>Me&&Object.keys(ye.slots).some(Ua=>Je(ie.block.type,Ua,nt));f({x:P,y:D,title:ye.label,items:[{label:"Add after it",icon:"plus",items:jr(nt=>B(nt,y,"after"))},Me&&{label:"Add inside it",icon:"layers",items:jr(nt=>B(nt,y,"inside"),kt)},"separator",{label:"Cut",icon:"swap",onClick:()=>$e(y)},{label:"Copy",icon:"copy",onClick:()=>oe(y)},{label:"Paste after it",icon:"download",disabled:!J,onClick:()=>de(y,"after")},Me&&{label:"Paste inside it",icon:"download",disabled:!J||!kt(se),onClick:()=>de(y,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>A(y)},"separator",{label:"Move up",icon:"arrowUp",disabled:ie.index===0,onClick:()=>N(-1,y)},{label:"Move down",icon:"arrowDown",disabled:ie.index===ie.list.length-1,onClick:()=>N(1,y)},ie.parent&&{label:`Pick the ${xe[ie.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>c(ie.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>ee(y)}]})},dt=G(null);dt.current=y=>{let P=y.target;if(u||b||P&&P.closest&&P.closest('input, textarea, select, [contenteditable="true"]'))return;let D=y.ctrlKey||y.metaKey,J=y.key.toLowerCase();D&&J==="z"?(y.preventDefault(),y.shiftKey?L():Q()):D&&J==="y"?(y.preventDefault(),L()):D&&J==="d"&&T?(y.preventDefault(),A()):D&&J==="c"&&T?(y.preventDefault(),oe()):D&&J==="x"&&T?(y.preventDefault(),$e()):D&&J==="v"&&$.current?(y.preventDefault(),de()):(y.key==="Delete"||y.key==="Backspace")&&T?(y.preventDefault(),ee()):y.altKey&&y.key==="ArrowUp"&&T?(y.preventDefault(),N(-1)):y.altKey&&y.key==="ArrowDown"&&T?(y.preventDefault(),N(1)):y.key==="Escape"&&c(null)},F(()=>{let y=P=>dt.current(P);return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[]);let ma=x.current;return t("div",{ref:U,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(z,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(O,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:Q,disabled:!ma.past.length},"Undo (Ctrl+Z)"),t(z,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:L,disabled:!ma.future.length},"Redo (Ctrl+Y)"),t(z,{variant:"secondary",icon:"upload",onClick:()=>m("import")},"Import"),t(z,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(z,{variant:"outline",icon:"external",onClick:yt},"Preview"),t(z,{icon:"download",onClick:wt},"Download"),t(z,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(Yt,{...e}))),t("div",{className:"flex flex-wrap items-center gap-2"},t(Qe,{value:C.id,onChange:y=>{i(y),c(null)},items:n.pages.map(y=>({id:y.id,label:y.title||"Untitled"}))}),t(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(Qe,{value:l,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),p&&t(Lt,{tone:p.tone,title:p.title,onClose:()=>h(null)},t("ul",{className:"list-disc pl-4 space-y-0.5"},p.lines.map(y=>t("li",{key:y},y)))),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(hu,{drag:_,onAdd:y=>B(y)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(tl,{project:n,pageId:C.id,selected:s,device:l,drag:_,onSelect:c,onPage:y=>{i(y),c(null)},onDrop:I,onKey:y=>dt.current(y),onMenu:Kn})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},T?t(al,{block:T.block,pages:n.pages,onProp:K,onParent:T.parent?()=>c(T.parent.id):null,onUp:()=>N(-1),onDown:()=>N(1),onCopy:()=>A(),onDelete:()=>ee()}):s==="@user"&&n.top==="user"?t(ol,{project:n,onUser:De,onItems:Fe,onAdd:Le,onApp:()=>c("@app")}):t(w,null,s!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),s==="@app"&&t(Fr,{project:n,onApp:fe,onUser:()=>c("@user"),onRestart:()=>m("restart")}),t(nl,{project:n,page:C,onPage:ce,onLeft:()=>ua(-1),onRight:()=>ua(1),onCopy:pa,onDelete:()=>m("delete-page")}),s!=="@app"&&t(Fr,{project:n,onApp:fe,onUser:()=>c("@user"),onRestart:()=>m("restart")})))),t(Ot,{menu:b,onClose:()=>f(null)}),t(xu,{open:u==="code",onClose:()=>m(null),project:n,pageId:C.id}),t(vu,{open:u==="page",onClose:()=>m(null),onAdd:ct}),t(wu,{open:u==="help",onClose:()=>m(null)}),t(yu,{open:u==="import",onClose:()=>m(null),onImport:ja}),t(Te,{isOpen:u==="delete-page",onClose:()=>m(null),title:`Delete \u201C${C.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:Wt,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Te,{isOpen:u==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:qt,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(Ca,null))},ll=ku;var ne=new URLSearchParams(location.search);ne.has("dark")&&Ee("darkMode",ne.get("dark")==="1");ne.has("accent")&&Ee("accentColor",ne.get("accent"));ne.has("glass")&&Ee("surfaceGlass",ne.get("glass")==="1");ne.has("wallpaper")&&Ee("wallpaper",ne.get("wallpaper"));ne.has("layout")&&Ee("uiLayout",ne.get("layout"));if(ne.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var _u=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],Nu=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",Su=e=>`${Math.round(e*100)}%`,Gn=({label:e,value:a,detail:n,color:o})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},Su(a))),t(Pt,{value:a,tone:o||Nu(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},n)),Cu=()=>{let[e]=k(dr),[a]=k(()=>Tn(5)),[n]=k(()=>ur(5)),[o]=k(()=>mr(5)),[r,i]=k("details"),[s,c]=qo("overview"),[l,d]=k(!1),[u,m]=k(ne.get("help")==="1"),p=a.filter(b=>b.status!=="success").length,h=()=>{d(!0),setTimeout(()=>{d(!1),pe("Up to date.")},700)};return t("div",{className:"space-y-6"},t(Ze,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(Vo,{on:s,onChange:c,onRefresh:h,busy:l,every:30}),t(z,{icon:"plus"},"New task")),t(Te,{isOpen:u,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(Gn,{label:"Progress",value:e.progress,detail:`${X(10,60)} of ${X(61,90)} tasks done`,color:"bg-blue-500"}),t(Gn,{label:"Budget used",value:e.budget,detail:`\u20AC${X(2,40)},${X(100,999)} of \u20AC${X(41,60)},000`}),t(Gn,{label:"Storage",value:e.storage,detail:`${X(2,40)} GB of 50 GB`}),t(Gn,{label:"Happiness",value:e.happiness,detail:`From ${X(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(Wo,{className:"xl:col-span-2",value:r,onChange:i,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:p?`${p} away or offline`:"Everyone online",icon:"user",iconTone:p?"text-amber-500":"text-green-600"}]},r==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Project ID",value:e.id}),t(ge,{label:"Owner",value:e.owner,mono:!1}),t(ge,{label:"Contact",value:Ni(e.owner)}),t(ge,{label:"Office",value:e.city,mono:!1}),t(ge,{label:"Started",value:e.created,mono:!1}),t(ge,{label:"Version",value:lr()})):t("div",{className:"space-y-2"},a.map(b=>t("div",{key:b.name,className:`${Re} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(O,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},b.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},b.role))),t(Ne,{status:b.status,label:b.statusLabel}))))),t(le,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},o.map((b,f)=>t("li",{key:f,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},b.who," ",b.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},b.ago))))))),t(le,{title:"Tasks",subtitle:`${n.filter(b=>b.done).length} of ${n.length} done`,icon:"check",actions:t(z,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,n.map(b=>t("tr",{key:b.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},b.title),t("td",{className:"text-gray-600 dark:text-gray-300"},b.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},b.due),t("td",null,t(Ne,{status:b.status,label:b.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(z,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ca=({title:e,subtitle:a,icon:n,children:o})=>t(le,{title:e,subtitle:a,icon:n},o),da=({children:e})=>t("div",{className:`${Re} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),Mu=()=>{let[e,a]=k("status"),[n]=k(()=>pr());return t(Pa,{side:"left",value:e,onChange:a,label:"Server views",actions:t(z,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${X(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${n.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(je,{label:"CPU",pct:n.cpu}),t(je,{label:"Memory",pct:n.memory}),t(je,{label:"Storage",pct:n.storage})),e==="storage"&&t("div",{className:"space-y-3"},n.volumes.map(o=>t("div",{key:o.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,o.name),t("span",null,o.pct,"%")),t(Pt,{value:o.pct/100,tone:o.pct>=90?"bg-red-500":o.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(da,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(ht,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${X(10,99)}`,mono:!0}]})),t(da,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(ht,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(da,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(Ne,{status:"error",label:"Storage"})),t(da,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(Ne,{status:"warning",label:"Network"}))))},$u=()=>{let[e,a]=k(!0),[n,o]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(Ke,{checked:e,onChange:a},"Email me when a task is done"),t(Ke,{checked:n,onChange:o},"Show finished tasks"))},Au=()=>{let[e,a]=k("overview"),[n]=k(dr),[o]=k(()=>ur(4)),[r]=k(()=>Tn(3)),i=o.filter(s=>!s.done).length;return t(Pa,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:n.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${o.length-i} of ${o.length} done`,count:i},{id:"people",label:"People",icon:"user",subtitle:`${r.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Owner",value:n.owner,mono:!1}),t(ge,{label:"Project ID",value:n.id}),t(ge,{label:"Office",value:n.city,mono:!1}),t(ge,{label:"Started",value:n.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(n.progress*100),"%")),t(Pt,{value:n.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},o.map(s=>t(da,{key:s.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},s.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.owner)),t(Ne,{status:s.status,label:s.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},r.map(s=>t(da,{key:s.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},s.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},s.role)),t(Ne,{status:s.status,label:s.statusLabel})))),e==="settings"&&t($u,null))},Eu={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},Tu=()=>{let[e,a]=k("activity"),[n,o]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[r]=k(()=>mr(4)),[i]=k(()=>X(3,30)),s=Eu[e],c=s.find(l=>l.id===n[e])||s[0];return t("div",{className:"space-y-4"},t(wn,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:i},{id:"settings",label:"Settings",icon:"settings"}]}),t(Pa,{side:"left",value:c.id,onChange:l=>o({...n,[e]:l}),tabs:s,label:"Subtabs"},t("ul",{className:"space-y-3"},r.map((l,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},l.who," ",l.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},l.ago," \xB7 ",c.label)))))))},Wr=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),Ou=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(Ze,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(ca,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(z,{icon:"check"},"Primary"),t(z,{variant:"secondary",icon:"edit"},"Secondary"),t(z,{variant:"outline",icon:"plus"},"Outline"),t(z,{variant:"ghost",icon:"more"},"Ghost"),t(z,{variant:"success",icon:"success"},"Success"),t(z,{variant:"warning",icon:"warning"},"Warning"),t(z,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{size:"xs",icon:"plus"},"Extra small"),t(z,{size:"sm",icon:"plus"},"Small"),t(z,{size:"md",icon:"plus"},"Medium"),t(z,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{icon:"download"},"Download"),t(z,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(z,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(z,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(z,{disabled:!0,icon:"ban"},"Disabled")))),t(ca,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(Ne,{status:"success",label:"Done"}),t(Ne,{status:"warning",label:"Waiting"}),t(Ne,{status:"error",label:"Overdue"}),t(Ne,{status:"info",label:`v${lr()}`}),t(Ne,{label:"Archived"}))),t(ca,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(ht,{items:[{label:`${X(3,9)} online`,status:"success"},{label:`${X(1,3)} away`,status:"warning"},{label:`${X(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(ht,{joined:!0,items:[{label:`${X(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(ht,{joined:!0,items:[{label:`${(Ue()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${X(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(ht,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(ca,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(je,{label:"Storage",pct:X(20,60)}),t(je,{label:"Budget",pct:X(72,88)}),t(je,{label:"Seats",pct:X(91,99)}),t(je,{label:"Not measured",pct:null}),t(je,{label:"Cores given",pct:X(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(ca,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(Qe,{value:e,onChange:a,items:[{id:"all",label:"All",count:X(20,90)},{id:"open",label:"Open",count:X(3,20)},{id:"done",label:"Done",count:X(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(ca,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Ie,{icon:"user"}),t(Ie,{icon:"success",tone:"text-green-600"}),t(Ie,{icon:"warning",tone:"text-amber-500"}),t(Ie,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(ge,{label:"Order",value:An("ORD")}),t(ge,{label:"Customer",value:et(),mono:!1}),t(ge,{label:"City",value:ir(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(Wr,null,"SideTabs on the left, with a count"),t(Mu,null)),t("div",{className:"space-y-2"},t(Wr,null,"Large SideTabs on the right, the names down the tabs"),t(Au,null))),t("div",{className:"space-y-2"},t(Wr,null,"PageTabs, with SideTabs as their subtabs"),t(Tu,null)))},Lu=()=>{let[e,a]=k(()=>Ci(4)),[n,o]=k(et),[r,i]=k(!0),[s]=k(()=>Tn(4)),[c,l]=k(()=>[0,2]),[d,u]=k("mentions"),[m,p]=Co(),[h,b]=k("08:30"),[f,x]=k(""),[_,$]=k(45),[U,C]=k(2.4),[E,W]=k("normal"),[Q,L]=k("15");return F(()=>{if(ne.get("open")!=="time")return;let T=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(T)},[]),t("div",{className:"space-y-6"},t(Ze,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(le,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:he},"Display name"),t("input",{className:Se,value:n,onInput:T=>o(T.currentTarget.value)}),t("p",{className:it},"This is how others see you.")),t("div",null,t("label",{className:he},"Reminder"),t("select",{className:Se},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(Lt,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(z,{variant:"secondary",icon:"close",onClick:()=>p("")},"Cancel"),t(z,{icon:"check",onClick:()=>p(n.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(le,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:he},"Starts at"),t(Cn,{value:h,onChange:b,label:"Starts at"}),t("p",{className:it},"In steps of 5 minutes.")),t("div",null,t("label",{className:he},"Ends at"),t(Cn,{value:f,onChange:x,step:15,start:"17:00",label:"Ends at"}),t("p",{className:it},"In steps of 15 minutes, starting at 17:00.")))),t(le,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((T,R)=>t("div",{key:T.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},T.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},T.hint)),t(Ke,{label:T.name,checked:T.on,onChange:B=>a(e.map((I,K)=>K===R?{...I,on:B}:I))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(Ke,{checked:r,onChange:i},"Compact rows"),t(Ke,{size:"sm",checked:!r,onChange:T=>i(!T)},"Small, for a toolbar")))),t(le,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:he},"Volume"),t(Da,{value:_,onInput:$,format:T=>`${T} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:he},"Highest clock"),t(Da,{value:U,min:.8,max:5.2,step:.1,onInput:C,format:T=>`${T.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:it},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:he},"Notify me from"),t(kn,{"aria-label":"Notify me from",value:E,onChange:W,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:he},"Lock name"),t("input",{className:Se,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:he},"Lock after (minutes)"),t(kn,{"aria-label":"Lock after",value:Q,onChange:L,items:["1","5","10","15","30","60","120"].map(T=>({id:T,label:`${T} min`}))}))),t("p",{className:it},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(le,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:he},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},s.map((T,R)=>t("label",{key:T.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:c.includes(R),onChange:B=>l(B.currentTarget.checked?[...c,R]:c.filter(I=>I!==R))}),T.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:he},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([T,R])=>t("label",{key:T,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===T,onChange:()=>u(T)}),R)))))),t(le,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(Nn,{label:"Share link:",value:`https://example.com/share/${cr().slice(0,10)}`}),t(Nn,{label:"Sample key:",value:cr()})))))},Pu=["Design","Finance","Marketing","Archive"],Du=(e,a,n)=>[{label:"Open",icon:"external",onClick:()=>pe(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>n(a.includes(e.name)?a.filter(o=>o!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:Pu.map(o=>({label:o,onClick:()=>pe(`Moved ${e.name} to ${o}.`)}))},{label:"Copy link",icon:"link",onClick:()=>pe("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>pe(`${e.name} was deleted.`)}],Iu=()=>{let[e]=k(Mi);return F(()=>{let a=ne.get("media");if(!a)return;let n=e.findIndex(o=>o.kind===a);n>=0&&pn(e,n)},[]),t(le,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,n)=>t("button",{key:a.name,type:"button",onClick:()=>pn(e,n),className:`${Re} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(O,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},Ru=()=>{let[e]=k(()=>Ra(7)),[a,n]=k([]),[o,r]=k(ne.get("media")?"media":"files");return F(()=>{if(ne.get("rowmenu")!=="1")return;let i=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(i)},[]),t("div",{className:"space-y-6"},t(Ze,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(wn,{value:o,onChange:r,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),o==="media"?t(Iu,null):t(le,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(z,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(i=>t("tr",{key:i.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},i.name,a.includes(i.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},i.type),t("td",{className:"text-right tabular-nums"},i.size),t("td",{className:"text-gray-600 dark:text-gray-300"},i.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},i.modified),t("td",null,t(Ne,{status:i.status,label:i.statusLabel})),t("td",{className:"text-right"},t(yn,{items:Du(i,a,n),label:`Actions for ${i.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(le,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(Yo,{message:"Loading files\u2026",size:10,className:"py-6"})),t(le,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(Mn,{icon:"file"},"No files in this folder yet."))))},qr=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],zu=({p:e,startOpen:a,onContextMenu:n})=>{let o=G(null);return F(()=>{if(!a)return;let r=setTimeout(()=>{o.current?.querySelector("button[aria-haspopup]")?.click(),ne.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(s=>s.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(r)},[]),t(le,{onContextMenu:n},t("div",{className:"flex items-start justify-between gap-3",ref:o},t("div",{className:"flex items-center gap-3 min-w-0"},t(Ie,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(yn,{items:qr,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(Pt,{value:e.done/e.total})),t("div",{className:"mt-3"},t(Ne,{status:e.status,label:e.statusLabel})))},Fu=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],Bu=()=>{let[e]=k(()=>Si(6)),[a,n]=k(()=>ne.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:qr}:null),o=(i,s)=>{i.preventDefault(),i.stopPropagation(),n({x:i.clientX,y:i.clientY,title:s.name,items:qr})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:i=>{i.target.closest&&i.target.closest('[role="dialog"]')||(i.preventDefault(),n({x:i.clientX,y:i.clientY,items:Fu}))}},t(Ze,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((i,s)=>t(zu,{key:i.name,p:i,startOpen:s===1&&ne.get("menu")==="1",onContextMenu:c=>o(c,i)}))),t(Ot,{menu:a,onClose:()=>n(null)}))},ju=()=>{let[e,a]=k(ne.get("widget")==="1"),[n,o]=k(null);return ar(async()=>{e&&o(r=>pr(r))},2e3,e,e),t(Zo,{title:"Host",open:e,onOpenChange:a,loading:!n,badge:n&&{text:`${n.temp}\xB0C`,title:"CPU package"},rings:n?[{label:"CPU",pct:n.cpu},{label:"Memory",pct:n.memory},{label:"Storage",pct:n.storage}]:[],rates:n?[{label:"Network",items:[{key:"\u2193",value:n.rx,tone:"bg-blue-500"},{key:"\u2191",value:n.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:n.read,tone:"bg-green-500"},{key:"Write",value:n.write,tone:"bg-amber-500"}]}]:[],bars:n?n.volumes.map(r=>({label:r.name,pct:r.pct,detail:`${Xo(r.free)} free`})):[]})},Uu=e=>{let a=Date.now();return async()=>{let n=Date.now()-a;return n<3e3||e!=="shutdown"&&n>9e3}},Hu=({initial:e})=>{let[a,n]=k(e),[o,r]=k(()=>ne.get("restart")?ne.get("restart"):null),[i,s]=k(["info","success","warning","error"]),c=`Project ${sr()}`,l=Ra(1)[0].name,[d]=k(()=>Ra(9).concat(Ra(9)).map((m,p)=>`${p+1}. ${m.name}`));F(()=>{if(ne.get("toast")!=="1")return;let m=setTimeout(()=>pe(`${l} was uploaded.`),100);return()=>clearTimeout(m)},[]);let u={info:`${et()} invited you to ${c}.`,success:`${l} was uploaded.`,warning:`${X(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(Ze,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(le,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(z,{variant:"secondary",icon:"expand",onClick:()=>n("info")},"Open a dialog"),t(z,{variant:"danger",icon:"trash",onClick:()=>n("confirm")},"Ask to confirm"),t(z,{variant:"success",icon:"success",onClick:()=>n("success")},"Show success"),t(z,{variant:"secondary",icon:"list",onClick:()=>n("list")},"A dialog with a list"))),t(le,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(z,{icon:"check",onClick:()=>pe("Saved.")},"Save"),t(z,{variant:"secondary",icon:"info",onClick:()=>pe(`${X(2,9)} files synced.`,"info")},"A neutral note"))),t(le,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(z,{variant:"secondary",icon:"refresh",onClick:()=>n("restart")},"Restart the server"),t(z,{variant:"danger",icon:"power",onClick:()=>n("shutdown")},"Shut down"))),t(le,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},i.map(m=>t(Lt,{key:m,tone:m,onClose:()=>s(i.filter(p=>p!==m))},u[m])),!i.length&&t(z,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>s(["info","success","warning","error"])},"Show them again"))),t(le,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(ge,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(ge,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(ge,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(ge,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(ge,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(ge,{label:"no state",value:"A reading that is fine",mono:!1}))),t(Te,{isOpen:a==="info",onClose:()=>n(null),title:c},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Owner",value:et(),mono:!1}),t(ge,{label:"Project ID",value:An("PRJ",4)}))),t(Te,{isOpen:a==="confirm",onClose:()=>n(null),title:"Delete this file?",size:"sm",onConfirm:()=>n("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${l} will be removed from ${c} for good. Copies other people downloaded are not touched.`}),t(Te,{isOpen:a==="list",onClose:()=>n(null),title:"Pick a file",onConfirm:()=>{n(null),pe("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",c,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Re} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Te,{isOpen:a==="restart"||a==="shutdown",onClose:()=>n(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{r(a),n(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),o&&t(Ho,{kind:o,check:Uu(o),onBack:()=>{r(null),pe("The server is back.")}}),t(Te,{isOpen:a==="success",onClose:()=>n(null),type:"success",title:"Done",message:"The file was deleted."}))},Wu=()=>t("div",{className:"space-y-6"},t(Ze,{icon:"layers",title:"Icons",subtitle:`${Object.keys(st).length} line icons, by name: <Icon icon="refresh" />`}),t(le,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(st).map(e=>t("div",{key:e,className:`${Re} flex flex-col items-center gap-1.5 py-3 px-1`},t(O,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),qu=()=>t("div",{className:"space-y-6"},t(Ze,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(le,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(le,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(Tt,null))),Vu={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(Pt,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},cl=()=>{},Gu=()=>t(le,null,t(Mn,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(z,{icon:"maximize",onClick:()=>cl()},"Open the page builder"))),Ba={overview:Cu,components:Ou,forms:Lu,tables:Ru,menus:Bu,dialogs:Hu,icons:Wu,builder:Gu,about:qu},Ku=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),Ju=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),Yu=e=>{let a=Ba[e];return a?t(a,null):null},Xu=()=>{let e=Qo(),a=er(),n=tr(),o=G(null);F(()=>{let d=(ne.get("windows")||"").split(",").filter(m=>Ba[m]);if(!d.length)return;let u=setTimeout(()=>{d.forEach(m=>o.current?.(m))},50);return()=>clearTimeout(u)},[]),Bo();let[r,i]=k(ne.get("page")==="builder");cl=()=>i(!0);let[s,c]=k(Ba[ne.get("page")]&&ne.get("page")!=="builder"?ne.get("page"):"overview"),l=Ba[s];return F(()=>{let d=ne.get("open"),u=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let p=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(p)}if(!u)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${u}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(p=>p.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),r?t(ll,{theme:e,onExit:()=>i(!1)}):t(Uo,{logo:Ku,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${or}`,theme:e,wallpaper:a,layout:n,renderPage:Yu,desktop:{logo:Ju,openRef:o,initialApp:ne.has("windows")?null:s},account:ne.get("account")==="0"?void 0:Vu,nav:_u,active:s,onSelect:d=>{d==="builder"&&n.current!=="desktop"?i(!0):Ba[d]&&c(d)}},t(l,{initial:ne.get("modal")}),ne.get("widget")!=="0"&&t(ju,null))};St(t(Xu,null),document.getElementById("app"));})();
