(()=>{var Da,X,bo,Si,Qe,mo,ho,xo,Mn,Ea,Jt,vo,En,Cn,Sn,yo,Aa={},Pa=[],$i=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xt=Array.isArray;function Ke(e,a){for(var n in a)e[n]=a[n];return e}function Tn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,n){var r,o,s,i={};for(s in a)s=="key"?r=a[s]:s=="ref"?o=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?Da.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return Ta(e,i,r,o,null)}function Ta(e,a,n,r,o){var s={type:e,props:a,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++bo,__i:-1,__u:0};return o==null&&X.vnode!=null&&X.vnode(s),s}function h(e){return e.children}function Re(e,a){this.props=e,this.context=a}function it(e,a){if(a==null)return e.__?it(e.__,e.__i+1):null;for(var n;a<e.__k.length;a++)if((n=e.__k[a])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?it(e):null}function Ei(e){if(e.__P&&e.__d){var a=e.__v,n=a.__e,r=[],o=[],s=Ke({},a);s.__v=a.__v+1,X.vnode&&X.vnode(s),An(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[n]:null,r,n??it(a),!!(32&a.__u),o),s.__v=a.__v,s.__.__k[s.__i]=s,Mo(r,s,o),a.__e=a.__=null,s.__e!=n&&wo(s)}}function wo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),wo(e)}function $n(e){(!e.__d&&(e.__d=!0)&&Qe.push(e)&&!La.__r++||mo!=X.debounceRendering)&&((mo=X.debounceRendering)||ho)(La)}function La(){try{for(var e,a=1;Qe.length;)Qe.length>a&&Qe.sort(xo),e=Qe.shift(),a=Qe.length,Ei(e)}finally{Qe.length=La.__r=0}}function ko(e,a,n,r,o,s,i,l,c,d,p){var m,u,b,f,y,x,S=r&&r.__k||Pa,T=a.length;for(c=Ti(n,a,S,c,T),m=0;m<T;m++)(b=n.__k[m])!=null&&(u=b.__i!=-1&&S[b.__i]||Aa,b.__i=m,x=An(e,b,u,o,s,i,l,c,d,p),f=b.__e,b.ref&&u.ref!=b.ref&&(u.ref&&Pn(u.ref,null,b),p.push(b.ref,b.__c||f,b)),y==null&&f!=null&&(y=f),4&b.__u?(c=_o(b,c,e),u.__e&&(u.__e=null)):typeof b.type=="function"&&x!==void 0?c=x:f&&(c=f.nextSibling),b.__u&=-7);return n.__e=y,c}function Ti(e,a,n,r,o){var s,i,l,c,d,p=n.length,m=p,u=0;for(e.__k=new Array(o),s=0;s<o;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=Ta(null,i,null,null,null):Xt(i)?i=e.__k[s]=Ta(h,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=Ta(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+u,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=Ai(i,n,c,m))!=-1&&(m--,(l=n[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(o>p?u--:o<p&&u++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?u--:d==c+1?u++:(d>c?u--:u++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<p;s++)(l=n[s])!=null&&!(2&l.__u)&&(l.__e==r&&(r=it(l)),So(l,l));return r}function _o(e,a,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,a=_o(r[o],a,n));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=it(e)),a=n.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function Zt(e,a){return a=a||[],e==null||typeof e=="boolean"||(Xt(e)?e.some(function(n){Zt(n,a)}):a.push(e)),a}function Ai(e,a,n,r){var o,s,i,l=e.key,c=e.type,d=a[n],p=d!=null&&(2&d.__u)==0;if(d===null&&l==null||p&&l==d.key&&c==d.type)return n;if(r>(p?1:0)){for(o=n-1,s=n+1;o>=0||s<a.length;)if((d=a[i=o>=0?o--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function go(e,a,n){a[0]=="-"?e.setProperty(a,n??""):e[a]=n==null?"":typeof n!="number"||$i.test(a)?n:n+"px"}function $a(e,a,n,r,o){var s,i;e:if(a=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(a in r)n&&a in n||go(e.style,a,"");if(n)for(a in n)r&&n[a]==r[a]||go(e.style,a,n[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(vo,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=n,n?r?n[Jt]=r[Jt]:(n[Jt]=En,e.addEventListener(a,s?Sn:Cn,s)):e.removeEventListener(a,s?Sn:Cn,s);else{if(o=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&n==1?"":n))}}function fo(e){return function(a){if(this.l){var n=this.l[a.type+e];if(a[Ea]==null)a[Ea]=En++;else if(a[Ea]<n[Jt])return;return n(X.event?X.event(a):a)}}}function An(e,a,n,r,o,s,i,l,c,d){var p,m,u,b,f,y,x,S,T,B,L,$,N,I,V,q,U=a.type;if(a.constructor!==void 0)return null;128&n.__u&&(c=!!(32&n.__u),s=[l=a.__e=n.__e]),(p=X.__b)&&p(a);e:if(typeof U=="function"){m=i.length;try{if(T=a.props,B=U.prototype&&U.prototype.render,L=(p=U.contextType)&&r[p.__c],$=p?L?L.props.value:p.__:r,n.__c?S=(u=a.__c=n.__c).__=u.__E:(B?a.__c=u=new U(T,$):(a.__c=u=new Re(T,$),u.constructor=U,u.render=Li),L&&L.sub(u),u.state||(u.state={}),u.__n=r,b=u.__d=!0,u.__h=[],u._sb=[]),B&&u.__s==null&&(u.__s=u.state),B&&U.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Ke({},u.__s)),Ke(u.__s,U.getDerivedStateFromProps(T,u.__s))),f=u.props,y=u.state,u.__v=a,b)B&&U.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),B&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(B&&U.getDerivedStateFromProps==null&&T!==f&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(T,$),a.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(T,u.__s,$)===!1){a.__v!=n.__v&&(u.props=T,u.state=u.__s,u.__d=!1),a.__e=n.__e,a.__k=n.__k,a.__k.some(function(J){J&&(J.__=a)}),Pa.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),l=it(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(T,u.__s,$),B&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(f,y,x)})}if(u.context=$,u.props=T,u.__P=e,u.__e=!1,N=X.__r,I=0,B)u.state=u.__s,u.__d=!1,N&&N(a),p=u.render(u.props,u.state,u.context),Pa.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,N&&N(a),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++I<25);u.state=u.__s,u.getChildContext!=null&&(r=Ke(Ke({},r),u.getChildContext())),B&&!b&&u.getSnapshotBeforeUpdate!=null&&(x=u.getSnapshotBeforeUpdate(f,y)),V=p!=null&&p.type===h&&p.key==null?Co(p.props.children):p,l=ko(e,Xt(V)?V:[V],a,n,r,o,s,i,l,c,d),u.base=a.__e,a.__u&=-161,u.__h.length&&i.push(u),S&&(u.__E=u.__=null)}catch(J){if(i.length=m,a.__v=null,c||s!=null){if(J.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for(q=s.length;q--;)Tn(s[q])}else a.__e=n.__e;a.__k==null&&(a.__k=n.__k||[]),J.then||No(a),X.__e(J,a,n)}}else s==null&&a.__v==n.__v?(a.__k=n.__k,a.__e=n.__e):l=a.__e=Pi(n.__e,a,n,r,o,s,i,c,d);return(p=X.diffed)&&p(a),128&a.__u?void 0:l}function No(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(No))}function Mo(e,a,n){for(var r=0;r<n.length;r++)Pn(n[r],n[++r],n[++r]);X.__c&&X.__c(a,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(s){s.call(o)})}catch(s){X.__e(s,o.__v)}})}function Co(e){return typeof e!="object"||e==null||e.__b>0?e:Xt(e)?e.map(Co):e.constructor!==void 0?null:Ke({},e)}function Pi(e,a,n,r,o,s,i,l,c){var d,p,m,u,b,f,y,x=n.props||Aa,S=a.props,T=a.type;if(T=="svg"?o="http://www.w3.org/2000/svg":T=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((b=s[d])&&"setAttribute"in b==!!T&&(T?b.localName==T:b.nodeType==3)){e=b,s[d]=null;break}}if(e==null){if(T==null)return document.createTextNode(S);e=document.createElementNS(o,T,S.is&&S),l&&(X.__m&&X.__m(a,s),l=!1),s=null}if(T==null)x===S||l&&e.data==S||(e.data=S);else{if(s=T=="textarea"&&S.defaultValue!=null?null:s&&Da.call(e.childNodes),!l&&s!=null)for(x={},d=0;d<e.attributes.length;d++)x[(b=e.attributes[d]).name]=b.value;for(d in x)b=x[d],d=="dangerouslySetInnerHTML"?m=b:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||$a(e,d,null,b,o);for(d in S)b=S[d],d=="children"?u=b:d=="dangerouslySetInnerHTML"?p=b:d=="value"?f=b:d=="checked"?y=b:l&&typeof b!="function"||x[d]===b||$a(e,d,b,x[d],o);if(p)l||m&&(p.__html==m.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),a.__k=[];else if(m&&(e.innerHTML=""),ko(a.type=="template"?e.content:e,Xt(u)?u:[u],a,n,r,T=="foreignObject"?"http://www.w3.org/1999/xhtml":o,s,i,s?s[0]:n.__k&&it(n,0),l,c),s!=null)for(d=s.length;d--;)Tn(s[d]);l&&T!="textarea"||(d="value",T=="progress"&&f==null?e.removeAttribute("value"):f!=null&&(f!==e[d]||T=="progress"&&!f||T=="option"&&f!=x[d])&&$a(e,d,f,x[d],o),d="checked",y!=null&&y!=e[d]&&$a(e,d,y,x[d],o))}return e}function Pn(e,a,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&a==null||(e.__u=e(a))}else e.current=a}catch(o){X.__e(o,n)}}function So(e,a,n){var r,o;if(X.unmount&&X.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Pn(r,null,a)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(s){X.__e(s,a)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&So(r[o],a,n||typeof e.type!="function");n||Tn(e.__e),e.__c=e.__=e.__e=void 0}function Li(e,a,n){return this.constructor(e,n)}function lt(e,a,n){var r,o,s,i;a==document&&(a=document.documentElement),X.__&&X.__(e,a),o=(r=typeof n=="function")?null:n&&n.__k||a.__k,s=[],i=[],An(a,e=(!r&&n||a).__k=t(h,null,[e]),o||Aa,Aa,a.namespaceURI,!r&&n?[n]:o?null:a.firstChild?Da.call(a.childNodes):null,s,!r&&n?n:o?o.__e:a.firstChild,r,i),Mo(s,e,i),e.props.children=null}function Oa(e){function a(n){var r,o;return this.getChildContext||(r=new Set,(o={})[a.__c]=this,this.getChildContext=function(){return o},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&r.forEach(function(i){i.__e=!0,$n(i)})},this.sub=function(s){r.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){r&&r.delete(s),i&&i.call(s)}}),n.children}return a.__c="__cC"+yo++,a.__=e,a.Provider=a.__l=(a.Consumer=function(n,r){return n.children(r)}).contextType=a,a}Da=Pa.slice,X={__e:function(e,a,n,r){for(var o,s,i;a=a.__;)if((o=a.__c)&&!o.__)try{if((s=o.constructor)&&s.getDerivedStateFromError!=null&&(o.setState(s.getDerivedStateFromError(e)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),i=o.__d),i)return o.__E=o}catch(l){e=l}throw e}},bo=0,Si=function(e){return e!=null&&e.constructor===void 0},Re.prototype.setState=function(e,a){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ke({},this.state),typeof e=="function"&&(e=e(Ke({},n),this.props)),e&&Ke(n,e),e!=null&&this.__v&&(a&&this._sb.push(a),$n(this))},Re.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),$n(this))},Re.prototype.render=h,Qe=[],ho=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,xo=function(e,a){return e.__v.__b-a.__v.__b},La.__r=0,Mn=Math.random().toString(8),Ea="__d"+Mn,Jt="__a"+Mn,vo=/(PointerCapture)$|Capture$/i,En=0,Cn=fo(!1),Sn=fo(!0),yo=0;var ct,se,Ln,$o,Qt=0,Io=[],ue=X,Eo=ue.__b,To=ue.__r,Ao=ue.diffed,Po=ue.__c,Lo=ue.unmount,Do=ue.__;function ea(e,a){ue.__h&&ue.__h(se,e,Qt||a),Qt=0;var n=se.__H||(se.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function w(e){return Qt=1,Ro(zo,e)}function Ro(e,a,n){var r=ea(ct++,2);if(r.t=e,!r.__c&&(r.__=[n?n(a):zo(void 0,a),function(l){var c=r.__N?r.__N[0]:r.__[0],d=r.t(c,l);c!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=se,!se.__f)){var o=function(l,c,d){if(!r.__c.__H)return!0;var p=!1,m=r.__c.props!==l;if(r.__c.__H.__.some(function(b){if(b.__N){p=!0;var f=b.__[0];b.__=b.__N,b.__N=void 0,f!==b.__[0]&&(m=!0)}}),s){var u=s.call(this,l,c,d);return p?u||m:u}return!p||m};se.__f=!0;var s=se.shouldComponentUpdate,i=se.componentWillUpdate;se.componentWillUpdate=function(l,c,d){if(this.__e){var p=s;s=void 0,o(l,c,d),s=p}i&&i.call(this,l,c,d)},se.shouldComponentUpdate=o}return r.__N||r.__}function O(e,a){var n=ea(ct++,3);!ue.__s&&In(n.__H,a)&&(n.__=e,n.u=a,se.__H.__h.push(n))}function Be(e,a){var n=ea(ct++,4);!ue.__s&&In(n.__H,a)&&(n.__=e,n.u=a,se.__h.push(n))}function H(e){return Qt=5,ta(function(){return{current:e}},[])}function ta(e,a){var n=ea(ct++,7);return In(n.__H,a)&&(n.__=e(),n.__H=a,n.__h=e),n.__}function et(e,a){return Qt=8,ta(function(){return e},a)}function On(e){var a=se.context[e.__c],n=ea(ct++,9);return n.c=e,a?(n.__==null&&(n.__=!0,a.sub(se)),a.props.value):e.__}function Di(){for(var e;e=Io.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(Ia),a.__h.some(Dn),a.__h=[]}catch(n){a.__h=[],ue.__e(n,e.__v)}}}ue.__b=function(e){se=null,Eo&&Eo(e)},ue.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),Do&&Do(e,a)},ue.__r=function(e){To&&To(e),ct=0;var a=(se=e.__c).__H;a&&(Ln===se?(a.__h=[],se.__h=[],a.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(a.__h.some(Ia),a.__h.some(Dn),a.__h=[],ct=0)),Ln=se},ue.diffed=function(e){Ao&&Ao(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(Io.push(a)!==1&&$o===ue.requestAnimationFrame||(($o=ue.requestAnimationFrame)||Oi)(Di)),a.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Ln=se=null},ue.__c=function(e,a){a.some(function(n){try{n.__h.some(Ia),n.__h=n.__h.filter(function(r){return!r.__||Dn(r)})}catch(r){a.some(function(o){o.__h&&(o.__h=[])}),a=[],ue.__e(r,n.__v)}}),Po&&Po(e,a)},ue.unmount=function(e){Lo&&Lo(e);var a,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Ia(r)}catch(o){a=o}}),n.__H=void 0,a&&ue.__e(a,n.__v))};var Oo=typeof requestAnimationFrame=="function";function Oi(e){var a,n=function(){clearTimeout(r),Oo&&cancelAnimationFrame(a),setTimeout(e)},r=setTimeout(n,35);Oo&&(a=requestAnimationFrame(n))}function Ia(e){var a=se,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),se=a}function Dn(e){var a=se;e.__c=e.__(),se=a}function In(e,a){return!e||e.length!==a.length||a.some(function(n,r){return n!==e[r]})}function zo(e,a){return typeof a=="function"?a(e):a}var Ye={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(h,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(h,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(h,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(h,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),refresh:t(h,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(h,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(h,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(h,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(h,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(h,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(h,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),layoutSidebar:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(h,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(h,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(h,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(h,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(h,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(h,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(h,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(h,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(h,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(h,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(h,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(h,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(h,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(h,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(h,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(h,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(h,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(h,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(h,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(h,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(h,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(h,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(h,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(h,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(h,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(h,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(h,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(h,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(h,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(h,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(h,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(h,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(h,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(h,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(h,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(h,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(h,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(h,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(h,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(h,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(h,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(h,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(h,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(h,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(h,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(h,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(h,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(h,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(h,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(h,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(h,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(h,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(h,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(h,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(h,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(h,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(h,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(h,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(h,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(h,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(h,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(h,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(h,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"}))},A=({icon:e,size:a=16,className:n})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:n},typeof e=="string"?Ye[e]:e),Ee=({icon:e,tone:a="text-gray-800 dark:text-gray-300",spin:n=!1,className:r=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl bg-white dark:bg-gray-700/70 shadow-xs ring-1 ring-black/5 dark:ring-transparent flex items-center justify-center ${a} ${r}`},t(A,{icon:e,size:18,className:n?"animate-spin":void 0}));var Ii=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},dt=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Ri={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},Ra=({item:e})=>{let a=dt(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((n,r)=>t("span",{key:r,title:n.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Ri[n.tone]||"bg-blue-600 text-on-accent"}`},n.n>99?"99+":n.n))):null},zi=({items:e,active:a,onSelect:n,open:r=!0,storageKey:o="sidebarCollapsedSections",footer:s})=>{let[i,l]=w(()=>Ii(o)),c=et(f=>{l(y=>{let x=new Set(y);x.has(f)?x.delete(f):x.add(f);try{localStorage.setItem(o,JSON.stringify([...x]))}catch{}return x})},[o]),d=e.filter(f=>!f.section),p=[...new Set(e.filter(f=>f.section).map(f=>f.section))],m=f=>`group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${f?"panel relative ring-1 ring-black/5 dark:ring-transparent shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:shadow-[inset_4px_0_0_0_rgb(var(--accent-500)/0.65)] dark:after:shadow-[inset_4px_0_0_0_rgb(var(--accent-400)/0.65)]":"hover:bg-white/60 dark:hover:bg-white/5"} ${r?"":"justify-center"}`,u=f=>t("span",{className:`w-2.5 h-2.5 rounded-full ${f.some(y=>y.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),b=f=>{let y=!f.href&&f.id===a,x=dt(f),S=t(h,null,t("span",{className:`relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${y?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(A,{icon:f.icon,size:20}),!r&&x.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},u(x))),r&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`text-[15px] leading-tight truncate ${y?"font-semibold text-blue-700 dark:text-blue-300":"font-medium text-gray-700 dark:text-gray-200"}`},f.label),t(Ra,{item:f}),f.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return f.href?t("a",{key:f.id,href:f.href,target:"_blank",rel:"noopener noreferrer",title:r?void 0:f.label,className:m(!1)},S):t("button",{key:f.id,type:"button",onClick:()=>n(f.id),title:r?void 0:f.label,"aria-current":y?"page":void 0,className:m(y)},S)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${r?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},d.length>0&&t("div",{className:"space-y-0.5 pb-2"},d.map(b)),p.map(f=>{let y=e.filter(B=>B.section===f),x=y.some(B=>B.id===a),S=r&&i.has(f)&&!x,T=`sidebar-section-${f.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:f,className:"pt-2"},r?t("button",{type:"button",onClick:()=>c(f),"aria-expanded":!S,"aria-controls":T,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(A,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${S?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},f),S&&y.some(B=>dt(B).length)&&u(y.flatMap(dt)),S&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},y.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!S&&t("div",{id:T,className:"space-y-0.5"},y.map(b)))})),r&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Rn=zi;var Tt="blue",Fo="26 26 26",tt=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:Fo,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:Fo,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Bo={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},za=e=>tt.find(a=>a.id===e),aa=e=>`rgb(${e.shades[e.swatch||600]})`;function zn(e,a=Tt){if(typeof document>"u")return;let n=za(e)||za(a)||za(Tt),r=document.documentElement;Object.keys(n.shades).forEach(i=>{r.style.setProperty(`--accent-${i}`,n.shades[i])}),r.style.setProperty("--accent-on",n.on||"255 255 255");let o=`rgb(${(n.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;r.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${o}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),r.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${o}'/>`))}function Fn(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function Bn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}function jn(e="accentColor",a=Tt){try{let n=localStorage.getItem(e);if(n&&Bo[n]&&(n=Bo[n]),n&&za(n))return n}catch{}return a}function Un(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function Hn(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function ke(e,a){try{localStorage.setItem(e,String(a))}catch{}}var ja=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let n=a;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}},ce=e=>Math.round(e*10)/10,Fi=e=>{let a=`M${ce(e[0][0])} ${ce(e[0][1])}`;for(let r=1;r<e.length-1;r+=1){let o=(e[r][0]+e[r+1][0])/2,s=(e[r][1]+e[r+1][1])/2;a+=` Q${ce(e[r][0])} ${ce(e[r][1])} ${ce(o)} ${ce(s)}`}let n=e[e.length-1];return`${a} L${ce(n[0])} ${ce(n[1])}`},Vn=e=>`${e} L1620 1020 L-20 1020 Z`,ut=(e,a,n,r=.55,o=7)=>{let s=ja(e),i=1<<o,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let b=c/2;for(let f=b;f<i;f+=c)l[f]=(l[f-b]+l[f+b])/2+(s()-.5)*d;d*=r,c=b}let p=Math.min(...l),m=Math.max(...l),u=l.map((b,f)=>[f/i*1640-20,a-(b-p)/(m-p||1)*n]);return Vn(`M${u.map(b=>`${ce(b[0])} ${ce(b[1])}`).join(" L")}`)},jo=(e,a,n,r,o=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/n*Math.PI*2+r)+o*Math.sin(d/s*Math.PI*2+r*1.7)])}return Fi(l)},Bi=(e,a,n,r="#fff")=>{let o=ja(e),s="";for(let i=0;i<a;i+=1){let l=o()>.92;s+=`<circle cx="${ce(o()*1600)}" cy="${ce(o()*n)}" r="${l?1.6:ce(.5+o()*.7)}" fill="${r}" opacity="${ce(.3+o()*.6)}"/>`}return s},oa=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,pt=(e,a,n=0,r=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${n}" y2="${r}">${a.map(([o,s,i=1])=>`<stop offset="${o}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,ra=(e,a,n=.5,r=.5,o=.5)=>`<radialGradient id="${e}" cx="${n}" cy="${r}" r="${o}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,Fa=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,ji=()=>{let e=ja(5),a=(r,o,s,i,l)=>o+s*Math.sin(r/i*Math.PI*2+l)+s*.4*Math.sin(r/(i*.43)*Math.PI*2+l*1.7),n=(r,o,s,i,l,c,d)=>{let p="";for(let m=-20;m<1620;m+=d){let u=a(m,r,o,s,i),b=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);p+=`<rect x="${ce(m)}" y="${ce(u-b)}" width="${ce(d*.9)}" height="${ce(b)}" fill="url(#${l})" opacity="${ce(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${p}</g><g filter="url(#fine)">${p}</g>`};return oa(`<rect width="1600" height="1000" fill="url(#sky)"/>${Bi(7,190,700)}<g opacity="0.45">${n(300,50,1300,2.4,"gv",220,9)}</g>`+n(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${ut(11,860,150,.5)}" fill="#060c18"/><path d="${ut(12,940,90,.6)}" fill="#010308"/>`,pt("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+pt("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+pt("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+ra("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+Fa("wide",14)+Fa("fine",2))},Ui=()=>oa(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${ut(21,640,230,.52)}" fill="#a05a8c"/><path d="${ut(22,720,210,.55)}" fill="#76406f"/><path d="${ut(23,810,190,.55)}" fill="#4d2a5a"/><path d="${ut(24,900,160,.6)}" fill="#2a1838"/><path d="${ut(25,980,110,.6)}" fill="#160c20"/>`,pt("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+ra("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),Hi=()=>{let e=(a,n,r,o,s,i=1)=>`<path d="${Vn(jo(a,n,r,o,n*.35,r*.37))}" fill="${s}" opacity="${i}"/>`;return oa('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),pt("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},Wi=()=>{let e=(a,n,r,o,s)=>`<path d="${Vn(jo(a,n,r,o,n*.25,r*.5,30))}" fill="${s}"/>`;return oa('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),pt("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+ra("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},Vi=()=>{let e=ja(31),a=o=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=o?8+e()*16:1+e()*2.6;return`<circle cx="${ce(e()*1600)}" cy="${ce(i)}" r="${ce(d)}" fill="${c}" opacity="${ce((o?.18:.35)+(1-s)*.55)}"/>`},n="",r="";for(let o=0;o<26;o+=1)n+=a(!0);for(let o=0;o<260;o+=1)r+=a(!1);return oa(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${n}</g><g filter="url(#halo)">${r}</g>${r}`,pt("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+ra("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+ra("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+Fa("bokeh",9)+Fa("halo",4))},qi=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,na=e=>({backgroundImage:qi(e()),backgroundSize:"cover",backgroundPosition:"center"}),Wn=null,Gi=()=>(Wn||(Wn={aurora:na(ji),mountains:na(Ui),waves:na(Hi),dunes:na(Wi),embers:na(Vi)}),Wn),Ba=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Uo=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:Gi()[e.drawn]}:e,sa=()=>Ba.map(Uo),Ho=Ba.map(e=>e.id),At="wash",ia=(e,a,n="Your picture")=>e==="custom"&&a?{id:"custom",label:n,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Uo(Ba.find(r=>r.id===e)||Ba[0]),qn=e=>new Promise((a,n)=>{if(!e||!/^image\//.test(e.type)){n(new Error("That is not a picture."));return}let r=URL.createObjectURL(e),o=new Image;o.onload=()=>{try{let s=Math.min(1,2560/o.naturalWidth,1600/o.naturalHeight),i=Math.max(1,Math.round(o.naturalWidth*s)),l=Math.max(1,Math.round(o.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(o,0,0,i,l);let p=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,u=0;for(let b=0;b<p.length;b+=4*16)m+=.2126*p[b]+.7152*p[b+1]+.0722*p[b+2],u+=1;a({url:c.toDataURL("image/jpeg",.85),dark:u>0&&m/u<140})}catch(s){n(s)}finally{URL.revokeObjectURL(r)}},o.onerror=()=>{URL.revokeObjectURL(r),n(new Error("The picture could not be read."))},o.src=r}),Gn=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||Ho.indexOf(a)!==-1?a:At}catch{return At}},Kn=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let n=JSON.parse(a);return n&&typeof n.url=="string"&&n.url.startsWith("data:image/")?{url:n.url,dark:!!n.dark}:null}catch{return null}},Ua=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var Pt=({active:e,onClick:a,icon:n,label:r,disabled:o})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:o,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(A,{icon:n,size:16}),r),Wo=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),Vo=({label:e,active:a,onClick:n,className:r="",style:o})=>t("button",{type:"button",onClick:n,title:e,"aria-label":`Wallpaper: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${r} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"ring-1 ring-black/10 dark:ring-white/15 hover:ring-black/25 dark:hover:ring-white/30"}`,style:o}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),Ha=({dark:e,setDark:a,accent:n,setAccent:r,glass:o,setGlass:s,presets:i=tt,layout:l,wallpaper:c,onDone:d})=>t(h,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Mode"),t("div",{className:"grid grid-cols-2 gap-1"},t(Pt,{active:!e,onClick:()=>a(!1),icon:"sun",label:"Light"}),t(Pt,{active:e,onClick:()=>a(!0),icon:"moon",label:"Dark"})),s&&t(h,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Surface"),t("div",{className:"grid grid-cols-2 gap-1"},t(Pt,{active:!o,onClick:()=>s(!1),icon:"stop",label:"Solid"}),t(Pt,{active:o,onClick:()=>s(!0),icon:"layers",label:"Glass"}))),l&&t(h,null,t(Wo,null,"Layout"),t("div",{className:"grid grid-cols-2 gap-1"},t(Pt,{active:l.current!=="desktop",onClick:()=>l.set("classic"),icon:"layoutSidebar",label:"Classic"}),t(Pt,{active:l.current==="desktop",disabled:!l.available,onClick:()=>l.set("desktop"),icon:"layoutDesktop",label:"Desktop"})),!l.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},"The desktop needs a wider window.")),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Color"),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},i.map(p=>{let m=p.id===n;return t("button",{key:p.id,type:"button",onClick:()=>r(p.id),title:p.label,"aria-label":p.label,"aria-pressed":m,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${m?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:aa(p)}})})),c&&t(h,null,t(Wo,null,"Wallpaper"),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},sa().map(p=>t(Vo,{key:p.id,label:p.label,active:c.id===p.id,onClick:()=>c.set(p.id),className:p.className,style:p.style})),c.custom&&t(Vo,{label:c.customLabel||"Your picture",active:c.id==="custom",onClick:()=>c.set("custom"),style:{backgroundImage:`url("${c.custom.url}")`}}),t("button",{type:"button",onClick:()=>{d&&d(),c.choose()},title:"Choose a picture from this computer","aria-label":"Choose a picture for the wallpaper",className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(A,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},"Your own\u2026"))),c.custom&&t("button",{type:"button",onClick:c.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(A,{icon:"trash",size:14}),"Remove your picture"))),Ki=e=>{let{dark:a}=e,[n,r]=w(!1),o=H(null);return O(()=>{if(!n)return;let s=l=>{o.current&&!o.current.contains(l.target)&&r(!1)},i=l=>{l.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",s),document.addEventListener("keydown",i),()=>{document.removeEventListener("mousedown",s),document.removeEventListener("keydown",i)}},[n]),t("div",{className:"relative",ref:o},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":"Appearance","aria-haspopup":"true","aria-expanded":n,title:"Appearance"},t(A,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-2 z-50`,role:"dialog","aria-label":"Appearance"},t(Ha,{...e,onDone:()=>r(!1)})))},Lt=Ki;var Dt=(e,a,n)=>{O(()=>{if(!e)return;let r=s=>{n.some(i=>i.current&&i.current.contains(s.target))||a(!1)},o=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",r),document.addEventListener("keydown",o),()=>{document.removeEventListener("pointerdown",r),document.removeEventListener("keydown",o)}},[e])},Yi=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},qo="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",Yn=({icon:e,tone:a,onClick:n,children:r})=>t("button",{type:"button",role:"menuitem",onClick:n,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(A,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),r),Ji=({account:e,theme:a})=>{let[n,r]=w(!1),[o,s]=w("main"),i=H(null);Dt(n,r,[i]);let l=e.items||[],c=l.filter(f=>f.tone!=="danger"),d=l.filter(f=>f.tone==="danger"),p=e.initials||Yi(e.name),m=a&&(a.presets||tt).find(f=>f.id===a.accent),u=f=>()=>{r(!1),f.onClick&&f.onClick()},b=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:i},t("button",{type:"button",onClick:()=>{s("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":e.label||"Account",className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:`${qo} w-8 h-8 text-xs`},p),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(A,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${qo} w-10 h-10 text-sm shadow-sm`},p),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),o==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":"Appearance"},t("button",{type:"button",onClick:()=>s("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(A,{icon:"chevronLeft",size:16,className:"text-gray-400"}),"Appearance"),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(Ha,{...a,onDone:()=>r(!1)}))):t(h,null,a&&t(Yn,{icon:a.dark?"moon":"sun",onClick:()=>s("look")},t("span",{className:"flex-1"},"Appearance"),m&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:aa(m)}}),t(A,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&c.length>0&&b,c.map(f=>t(Yn,{key:f.label,icon:f.icon,onClick:u(f)},f.label)),d.length>0&&(a||c.length>0)&&b,d.map(f=>t(Yn,{key:f.label,icon:f.icon,tone:"danger",onClick:u(f)},f.label)))))},Wa=Ji;var Va=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],Jn=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),Xi=({compact:e=!1,extra:a=[],className:n=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${n}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(Jn,{...Va[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(Jn,{...Va[1]}))):t("div",{className:`space-y-3 text-sm ${n}`},[...a,...Va].map(r=>t("div",{key:r.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},r.label),r.href?t(Jn,{...r}):t("span",{className:"text-gray-900 dark:text-white text-right"},r.name)))),mt=Xi;var Go=0,je=[],Xn=new Set,Ko=()=>Xn.forEach(e=>e(je)),qa=e=>{let a=je.length;je=je.filter(n=>n.id!==e),je.length!==a&&Ko()},de=(e,a="success")=>{if(e==null||e===""||e===!1)return;Go+=1;let n=Go;je=je.filter(r=>r.message!==e),je=[...je,{id:n,message:e,kind:a}].slice(-3),Ko(),setTimeout(()=>qa(n),3e3)},Zn=e=>(Xn.add(e),e(je),()=>Xn.delete(e));var Zi=()=>{let[e,a]=w([]);return O(()=>Zn(a),[]),t("div",{className:"fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 px-4 pointer-events-none",role:"status","aria-live":"polite"},e.map(n=>t("button",{key:n.id,type:"button",onClick:()=>qa(n.id),className:"pointer-events-auto max-w-[min(36rem,100%)] flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu ring-1 ring-black/5 dark:ring-transparent text-sm text-left text-gray-800 dark:text-gray-100 animate-[oui-rise-in_160ms_ease-out]"},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${n.kind==="info"?"bg-blue-500/15 text-blue-600 dark:text-blue-400":"bg-green-500/15 text-green-600 dark:text-green-400"}`},t(A,{icon:n.kind==="info"?"info":"check",size:13})),t("span",{className:"min-w-0"},n.message))))},Qn=()=>{let[e,a]=w("");return[e,r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"ok"in r){r.ok?(de(r.text),a("")):a(r);return}r&&de(r),a("")}]},la=Zi;var Ot={viewer:null,player:null},er=new Set,Qi=()=>er.forEach(e=>e(Ot)),It=e=>{Ot={...Ot,...e},Qi()},el=new Set(["image","video","audio"]),Ga=(e,a=0)=>{let n=e||[],r=n[Math.min(Math.max(0,a),n.length-1)],o=n.filter(i=>i&&i.url&&el.has(i.kind));if(!o.length)return;let s=o.includes(r)?r:o[0];if(s.kind==="audio"){let i=o.filter(l=>l.kind==="audio");It({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=o.filter(l=>l.kind!=="audio");It({viewer:{items:i,index:i.indexOf(s)}})}},Rt=e=>{let a=Ot.viewer;!a||a.items.length<2||It({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},ca=e=>{let a=Ot.player;if(!a)return;let n=a.index+e;n<0||n>=a.queue.length||It({player:{...a,index:n,started:Date.now()}})},da=()=>It({viewer:null}),tr=()=>It({player:null}),ua=e=>(er.add(e),e(Ot),()=>er.delete(e));var tl={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},Ka="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",al=({text:e})=>{let a={...tl,...e},[n,r]=w(null);if(O(()=>ua(l=>r(l.viewer)),[]),O(()=>{if(!n)return;let l=d=>{d.key==="Escape"?(d.stopPropagation(),da()):d.key==="ArrowRight"?Rt(1):d.key==="ArrowLeft"&&Rt(-1)},c=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",l,!0),()=>{document.body.style.overflow=c,window.removeEventListener("keydown",l,!0)}},[!!n]),!n)return null;let o=n.items[n.index],s=n.items.length>1,i=l=>{l.target===l.currentTarget&&da()};return t("div",{className:"fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none",role:"dialog","aria-modal":"true","aria-label":o.name,onClick:i},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},o.name),s&&t("div",{className:"text-xs text-white/60 tabular-nums"},a.of(n.index+1,n.items.length))),t("a",{className:Ka,href:o.download||o.url,download:o.name,title:a.download,"aria-label":a.download},t(A,{icon:"download",size:18})),t("button",{type:"button",className:Ka,onClick:da,title:a.close,"aria-label":a.close},t(A,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:i},o.kind==="video"?t("video",{key:o.url,src:o.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:o.url,src:o.url,alt:o.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),s&&t("button",{type:"button",className:`${Ka} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Rt(-1),title:a.previous,"aria-label":a.previous},t(A,{icon:"chevronLeft",size:22})),s&&t("button",{type:"button",className:`${Ka} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Rt(1),title:a.next,"aria-label":a.next},t(A,{icon:"chevronRight",size:22}))))},ar=al;var nl={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},Yo=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,nr="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",rl=({text:e,className:a=""})=>{let n={...nl,...e},[r,o]=w(null),[s,i]=w(!1),[l,c]=w(0),[d,p]=w(0),m=H(null);O(()=>ua(y=>o(y.player)),[]);let u=r?r.queue[r.index]:null;if(O(()=>{let y=m.current;!y||!u||(c(0),p(0),y.src=u.url,y.play().catch(()=>i(!1)))},[u&&u.url,r&&r.started]),!r||!u)return null;let b=r.queue.length,f=()=>{let y=m.current;y&&(y.paused?y.play().catch(()=>{}):y.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu ring-1 ring-black/5 dark:ring-transparent p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":n.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:y=>c(y.currentTarget.currentTime),onLoadedMetadata:y=>p(y.currentTarget.duration),onDurationChange:y=>p(y.currentTarget.duration),onEnded:()=>{r.index+1<b?ca(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(A,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:u.name},u.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},Yo(l)," / ",Yo(d),b>1&&` \xB7 ${n.of(r.index+1,b)}`)),t("button",{type:"button",className:nr,onClick:()=>ca(-1),disabled:r.index===0,title:n.previous,"aria-label":n.previous},t(A,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:f,title:s?n.pause:n.play,"aria-label":s?n.pause:n.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(A,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:nr,onClick:()=>ca(1),disabled:r.index+1>=b,title:n.next,"aria-label":n.next},t(A,{icon:"chevronRight",size:16})),t("button",{type:"button",className:nr,onClick:()=>{m.current&&m.current.pause(),tr()},title:n.close,"aria-label":n.close},t(A,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":n.position,onInput:y=>{let x=Number(y.currentTarget.value);m.current&&(m.current.currentTime=x),c(x)}}))},rr=rl;var pa=Oa(!1);var ma=420,ga=260,Ya=6,Ja=48,Jo=120,sr=(e,a)=>{let n=a.w,r=a.h,o=Math.round(n/2),s=Math.round(r/2);switch(e.snap){case"max":return{x:0,y:0,w:n,h:r};case"left":return{x:0,y:0,w:o,h:r};case"right":return{x:o,y:0,w:n-o,h:r};case"tl":return{x:0,y:0,w:o,h:s};case"tr":return{x:o,y:0,w:n-o,h:s};case"bl":return{x:0,y:s,w:o,h:r-s};case"br":return{x:o,y:s,w:n-o,h:r-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},fa=(e,a)=>{let n=Math.max(ma,Math.min(e.w,a.w)),r=Math.max(ga,Math.min(e.h,a.h));return{w:n,h:r,x:Math.max(Jo-n,Math.min(e.x,a.w-Jo)),y:Math.max(0,Math.min(e.y,a.h-40))}},Xa="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",or="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",ol=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],sl=({win:e,app:a,z:n,focused:r,area:o,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:p,onToggleMax:m,onSnapPreview:u,onBusy:b,onHelp:f,onTitleMenu:y,children:x})=>{let S=H(null),T=H(null),B=sr(e,o),L=E=>{let P=T.current;if(!P||E.ctrlKey||P.contains(E.target))return;let re=E.deltaMode===1?16:E.deltaMode===2?P.clientHeight:1;P.scrollBy({top:E.deltaY*re,left:E.deltaX*re}),E.preventDefault()},$=E=>{let P=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:E.clientX-P.left,y:E.clientY-P.top}},N=E=>{let P=E.x<=Ya,re=E.x>=o.w-Ya,ie=E.y<=Ya,ve=E.y>=o.h-Ya,le=E.x<=Ja,ne=E.x>=o.w-Ja,pe=E.y<=Ja,Me=E.y>=o.h-Ja;return P&&pe||ie&&le?"tl":re&&pe||ie&&ne?"tr":P&&Me||ve&&le?"bl":re&&Me||ve&&ne?"br":ie?"max":P?"left":re?"right":null},I=E=>{if(!(E.button!==0||E.target.closest("button"))){l(),S.current={kind:"move",start:$(E),rect:B,moved:!1,snapped:!!e.snap,snap:null};try{E.currentTarget.setPointerCapture(E.pointerId)}catch{}}},V=E=>{let P=S.current;if(!P||P.kind!=="move")return;let re=$(E),ie=re.x-P.start.x,ve=re.y-P.start.y;if(!P.moved){if(Math.abs(ie)+Math.abs(ve)<4)return;if(P.moved=!0,b(!0),P.snapped){let pe=(P.start.x-P.rect.x)/P.rect.w;P.rect={x:Math.round(P.start.x-pe*e.w),y:0,w:e.w,h:e.h},P.snapped=!1}}let le=fa({...P.rect,x:P.rect.x+ie,y:P.rect.y+ve},o),ne=N(re);ne!==P.snap&&(P.snap=ne,u(ne)),c({x:le.x,y:le.y,w:le.w,h:le.h,snap:void 0})},q=()=>{let E=S.current;S.current=null,!(!E||!E.moved)&&(b(!1),u(null),E.snap&&c({snap:E.snap}))},U=E=>P=>{if(P.button===0){P.stopPropagation(),l(),S.current={kind:"size",dir:E,start:$(P),rect:B},b(!0);try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}},J=E=>{let P=S.current;if(!P||P.kind!=="size")return;let re=$(E),ie=re.x-P.start.x,ve=re.y-P.start.y,{x:le,y:ne,w:pe,h:Me}=P.rect;P.dir.includes("e")&&(pe=Math.min(Math.max(ma,P.rect.w+ie),o.w-le)),P.dir.includes("s")&&(Me=Math.min(Math.max(ga,P.rect.h+ve),o.h-ne)),P.dir.includes("w")&&(pe=Math.max(ma,P.rect.w-ie),le=P.rect.x+P.rect.w-pe,le<0&&(pe+=le,le=0)),P.dir.includes("n")&&(Me=Math.max(ga,P.rect.h-ve),ne=P.rect.y+P.rect.h-Me,ne<0&&(Me+=ne,ne=0)),c({x:le,y:ne,w:pe,h:Me,snap:void 0})},M=()=>{S.current&&(S.current=null,b(!1))},j=e.snap==="max";return t("section",{"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${B.x}px`,top:`${B.y}px`,width:`${B.w}px`,height:`${B.h}px`,zIndex:n,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:L,className:`absolute flex flex-col overflow-clip oui-win ${j?"":"rounded-2xl"} ${r?"shadow-2xl ring-1 ring-black/10 dark:ring-transparent":"shadow-xl ring-1 ring-black/5 dark:ring-transparent"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:I,onPointerMove:V,onPointerUp:q,onPointerCancel:q,onDblClick:E=>{E.target.closest("button")||m()},onContextMenu:y},t("div",{className:`flex items-center gap-2 min-w-0 ${r?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},t(A,{icon:a.icon,size:14})),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},f&&t("button",{type:"button",className:`${Xa} ${or} text-[13px] font-semibold`,onClick:f,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${Xa} ${or}`,onClick:p,"aria-label":i.minimize,title:i.minimize},t(A,{icon:"minimize",size:14})),t("button",{type:"button",className:`${Xa} ${or}`,onClick:m,"aria-label":j?i.restore:i.maximize,title:j?i.restore:i.maximize},t(A,{icon:j?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${Xa} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(A,{icon:"close",size:15})))),t("div",{ref:T,className:"oui-win-page flex-1 min-h-0 overflow-auto overscroll-contain px-4 sm:px-5 pb-5 pt-1"},t(pa.Provider,{value:!0},x)),!j&&ol.map(([E,P])=>t("div",{key:E,className:`absolute ${P}`,onPointerDown:U(E),onPointerMove:J,onPointerUp:M,onPointerCancel:M})))},Xo=sl;var zt="application/x-oneui-app",il=["max","left","right","tl","tr","bl","br"],ll=["sm","md","lg"],Za=e=>typeof e=="number"&&Number.isFinite(e)?e:null,Zo=e=>{if(!e||typeof e.id!="string")return null;let a=Za(e.x),n=Za(e.y),r=Za(e.w),o=Za(e.h);if(a===null||n===null||r===null||o===null)return null;let s={id:e.id,x:a,y:n,w:r,h:o,min:!!e.min};return il.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},ir=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,cl=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),Qo=(e,a)=>{let n=cl(a);try{let r=localStorage.getItem(e);if(!r)return n;let o=JSON.parse(r);if(!o||typeof o!="object")return n;let s=Array.isArray(o.wins)?o.wins.map(Zo).filter(Boolean):[],i=s.map(m=>m.id),l=(ir(o.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};o.geo&&typeof o.geo=="object"&&Object.keys(o.geo).forEach(m=>{let u=Zo({id:m,...o.geo[m]});u&&(c[m]={x:u.x,y:u.y,w:u.w,h:u.h})});let d={};o.names&&typeof o.names=="object"&&Object.keys(o.names).forEach(m=>{typeof o.names[m]=="string"&&o.names[m].trim()&&(d[m]=o.names[m].slice(0,40))});let p={};return o.iconPos&&typeof o.iconPos=="object"&&Object.keys(o.iconPos).forEach(m=>{let u=o.iconPos[m];u&&Number.isInteger(u.c)&&Number.isInteger(u.r)&&u.c>=0&&u.r>=0&&u.c<200&&u.r<200&&(p[m]={c:u.c,r:u.r})}),{wins:s,stack:l,shortcuts:ir(o.shortcuts)||n.shortcuts,geo:c,pinned:ir(o.pinned)||[],names:d,iconSize:ll.indexOf(o.iconSize)!==-1?o.iconSize:"md",hideIcons:!!o.hideIcons,pinnedNames:o.pinnedNames!==!1,autoArrange:o.autoArrange!==!1,iconPos:p}}catch{return n}},es=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:n,x:r,y:o,w:s,h:i,min:l,snap:c})=>({id:n,x:r,y:o,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var dl=(e,a)=>{let n=[],r=e.filter(o=>!o.section);return r.length&&n.push({name:"",label:a,apps:r}),e.forEach(o=>{if(!o.section)return;let s=n.find(i=>i.name===o.section);s||(s={name:o.section,label:o.section,apps:[]},n.push(s)),s.apps.push(o)}),n},Qa=({app:e,size:a,className:n=""})=>t(A,{icon:e.icon,size:a,className:n}),ul=({apps:e,text:a,onOpen:n,onContextMenu:r,appMenu:o,onClose:s,footer:i})=>{let[l,c]=w(""),d=H(null);O(()=>{d.current&&d.current.focus()},[]);let p=l.trim().toLowerCase(),m=p?e.filter(f=>`${f.label} ${f.subtitle||""} ${f.section||""}`.toLowerCase().includes(p)):e,u=p?[{name:"results",label:a.results,apps:m}]:dl(m,a.apps),b=f=>t("button",{key:f.id,type:"button",onClick:()=>n(f.id),onContextMenu:f.href?void 0:r(o(f.id,"launcher")),draggable:!f.href,onDragStart:y=>{y.dataTransfer.effectAllowed="copyMove",y.dataTransfer.setData(zt,f.id),y.dataTransfer.setData("text/plain",f.label),setTimeout(s,0)},title:f.subtitle||f.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative w-11 h-11 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105"},t(Qa,{app:f,size:22}),f.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},f.label));return t("div",{className:"absolute left-2 top-full mt-2 w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-3 z-50"},t("div",{className:"relative mb-2"},t(A,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:d,type:"search",value:l,onInput:f=>c(f.currentTarget.value),onKeyDown:f=>{f.key==="Enter"&&m.length&&n(m[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto"},u.map(f=>t("div",{key:f.name,className:"pt-1"},t("div",{className:"px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},f.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},f.apps.map(b)))),!m.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),i&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},i))},pl=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),n=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(n&&n.firstDay)return n.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},ml=(e,a)=>{let n=new Date(e.getFullYear(),e.getMonth(),1);n.setDate(1-(n.getDay()-a+7)%7);let r=[],o=new Date(n);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(o)),o.setDate(o.getDate()+1);r.push(s)}while(o.getMonth()===e.getMonth());return r},gl=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),lr="p-1 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors",fl=({now:e,text:a,onSettings:n})=>{let[r,o]=w(()=>new Date(e.getFullYear(),e.getMonth(),1)),s=ml(r,pl()),i=s[0].map(p=>p.toLocaleDateString(void 0,{weekday:"short"})),l=p=>o(new Date(r.getFullYear(),r.getMonth()+p,1)),c=r.getFullYear()===e.getFullYear()&&r.getMonth()===e.getMonth(),d=r.toLocaleDateString(void 0,{month:"long",year:"numeric"});return t("div",{className:"absolute right-2 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-4 z-50"},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},e.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},d.charAt(0).toLocaleUpperCase()+d.slice(1)),t("div",{className:"flex items-center gap-1"},!c&&t("button",{type:"button",className:`${lr} px-2 text-xs font-medium`,onClick:()=>o(new Date(e.getFullYear(),e.getMonth(),1))},a.today),t("button",{type:"button",className:lr,onClick:()=>l(-1),"aria-label":a.previousMonth,title:a.previousMonth},t(A,{icon:"chevronLeft",size:16})),t("button",{type:"button",className:lr,onClick:()=>l(1),"aria-label":a.nextMonth,title:a.nextMonth},t(A,{icon:"chevronRight",size:16})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},i.map((p,m)=>t("span",{key:`h${m}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},p)),s.flat().map(p=>t("span",{key:p.toISOString(),className:`py-1.5 text-sm tabular-nums rounded-lg ${gl(p,e)?"bg-blue-600 text-on-accent font-semibold":p.getMonth()===r.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`},p.getDate())))),n&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("button",{type:"button",onClick:n,className:"w-full flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-medium bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors"},t(A,{icon:"clock",size:14}),a.clockSettings)))},bl=({text:e,onSettings:a})=>{let[n,r]=w(()=>new Date),[o,s]=w(!1),i=H(null);return Dt(o,s,[i]),O(()=>{let l=setInterval(()=>r(new Date),15e3);return()=>clearInterval(l)},[]),t("div",{ref:i},t("button",{type:"button",onClick:()=>{r(new Date),s(!o)},"aria-haspopup":"true","aria-expanded":o,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${o?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:n.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})},n.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),o&&t(fl,{now:n,text:e,onSettings:a&&(()=>{s(!1),a()})}))},hl=({apps:e,wins:a,focusedId:n,title:r,logo:o,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:p,appMenu:m,onContextMenu:u,pinned:b,pinnedNames:f,onBarMenu:y,onClosePill:x,onShowDesktop:S,tray:T,footer:B})=>{let[L,$]=w(!1),N=H(null);Dt(L,$,[N]);let I=U=>e.find(J=>J.id===U),V=U=>J=>{let M=J.currentTarget.closest("header");U({clientX:J.clientX,clientY:M?M.getBoundingClientRect().bottom+4:J.clientY,preventDefault:()=>J.preventDefault(),stopPropagation:()=>J.stopPropagation()})},q=(b||[]).filter(I).concat(a.map(U=>U.id).filter(U=>(b||[]).indexOf(U)===-1));return t("header",{className:"oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5"},t("div",{ref:N,className:"shrink-0"},t("button",{type:"button",onClick:()=>$(!L),"aria-haspopup":"true","aria-expanded":L,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${L?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof o=="string"?t("img",{src:o,alt:"",className:"h-7 w-7 rounded-lg"}):o,r&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},r),t(A,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),L&&t(ul,{apps:e,text:s,appMenu:m,onContextMenu:u,onOpen:U=>{$(!1),c(U)},onClose:()=>$(!1),footer:B})),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:y},q.map(U=>{let J=I(U);if(!J)return null;let M=a.find(E=>E.id===U),j=M&&U===n&&!M.min;return M?t("button",{key:U,type:"button",onClick:()=>d(U),onMouseDown:E=>{E.button===1&&E.preventDefault()},onAuxClick:E=>{E.button===1&&(E.preventDefault(),x(U))},onContextMenu:V(p(U)),title:`${J.label} - ${s.middleClick}`,className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${j?"panel shadow-sm ring-1 ring-black/5 dark:ring-transparent text-gray-900 dark:text-white":M.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${j?"text-blue-600 dark:text-blue-400":""}`},t(Qa,{app:J,size:16})),t("span",{className:"max-w-[10rem] truncate"},J.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${j?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:U,type:"button",onClick:()=>c(U),onContextMenu:V(p(U)),title:J.label,"aria-label":J.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${f?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},f?t(h,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},t(Qa,{app:J,size:16})),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},J.label)):t(Qa,{app:J,size:17}))})),t("div",{className:"flex items-center gap-1.5 shrink-0"},T,i&&t(bl,{text:s,onSettings:l}),t("button",{type:"button",onClick:S,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(A,{icon:"showDesktop",size:18}))))},ts=hl;var cr="rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-1",dr="min-w-44 w-max max-w-72",as=(e,a)=>`flex w-full items-center gap-2.5 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden enabled:hover:bg-black/5 enabled:focus:bg-black/5 dark:enabled:hover:bg-white/10 dark:enabled:focus:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed ${e.danger?"text-red-600 dark:text-red-400":"text-gray-700 dark:text-gray-200"} ${a?"bg-black/5 dark:bg-white/10":""}`,ns=({item:e})=>t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(A,{icon:"check",size:16}):e.icon&&t(A,{icon:e.icon,size:16})),en=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),ur=(e,a)=>{let n=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let r=en(n);if(!r.length)return;let o=r.indexOf(document.activeElement);(e.key==="ArrowDown"?r[(o+1)%r.length]:r[(o-1+r.length)%r.length]).focus()},xl=({item:e,onPick:a})=>{let[n,r]=w(!1),[o,s]=w({left:!1,up:!1}),i=H(null),l=H(null),c=H(null),d=u=>{if(clearTimeout(c.current),!n&&i.current){let b=i.current.getBoundingClientRect(),f=e.items.filter(Boolean).length;s({left:b.right+288>window.innerWidth,up:b.top+f*34+16>window.innerHeight})}r(u?"focus":!0)},p=()=>{clearTimeout(c.current),c.current=setTimeout(()=>r(!1),180)};O(()=>()=>clearTimeout(c.current),[]),O(()=>{if(n!=="focus"||!l.current)return;let u=en(l.current)[0];u&&u.focus()},[n]);let m=()=>{r(!1),i.current?.querySelector("button")?.focus()};return t("div",{ref:i,className:"relative",onMouseEnter:()=>d(!1),onMouseLeave:p},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:as(e,n),onClick:()=>n?r(!1):d(!0),onKeyDown:u=>{u.key==="ArrowRight"&&(u.preventDefault(),u.stopPropagation(),d(!0))}},t(ns,{item:e}),t("span",{className:"truncate flex-1"},e.label),t(A,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:l,role:"menu","aria-label":e.label,className:`absolute z-10 ${dr} ${cr} ${o.left?"right-full mr-1":"left-full ml-1"} ${o.up?"bottom-0":"-top-1"}`,onKeyDown:u=>ur(u,m)},t(pr,{items:e.items,onPick:a})))},pr=({items:e,onPick:a})=>t(h,null,e.filter(Boolean).map((n,r)=>{if(n==="separator")return t("div",{key:`sep${r}`,role:"separator",className:"my-1 mx-1.5 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(xl,{key:n.label,item:n,onPick:a});let o=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:o?"menuitemcheckbox":"menuitem","aria-checked":o?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:as(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(ns,{item:n}),t("span",{className:"truncate"},n.label))})),rs=(e,a,n,r)=>{O(()=>{if(!e)return;let o=()=>n(),s=l=>{a.current&&!a.current.contains(l.target)&&n()},i=l=>{l.key==="Escape"&&(l.preventDefault(),n())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),r&&(document.addEventListener("scroll",o,!0),window.addEventListener("resize",o),window.addEventListener("blur",o)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),r&&(document.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o),window.removeEventListener("blur",o))}},[e])},vl=({menu:e,onClose:a})=>{let n=H(null);return Be(()=>{let r=n.current;if(!e||!r)return;let o=r.offsetWidth,s=r.offsetHeight,i=Math.max(8,Math.min(e.x,window.innerWidth-o-8)),l=e.y+s+8>window.innerHeight?Math.max(8,e.y-s):e.y;r.style.left=`${i}px`,r.style.top=`${l}px`;let c=en(r)[0];c&&c.focus({preventScroll:!0})},[e]),rs(!!e,n,a,!0),e?t("div",{ref:n,role:"menu","aria-label":e.title||"Actions",className:`fixed z-50 ${dr} ${cr}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:r=>{r.preventDefault(),r.stopPropagation()},onKeyDown:r=>ur(r)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(pr,{items:e.items,onPick:a})):null},tn=({items:e,label:a="More actions",icon:n="more",align:r="right",className:o=""})=>{let[s,i]=w(!1),l=H(null),c=H(null);rs(s,l,()=>i(!1),!0),Be(()=>{let p=c.current;if(!s||!p||!l.current)return;let m=l.current.getBoundingClientRect(),u=p.offsetWidth,b=p.offsetHeight,f=Math.max(8,Math.min(r==="left"?m.left:m.right-u,window.innerWidth-u-8)),y=m.bottom+4+b+8>window.innerHeight?Math.max(8,m.top-4-b):m.bottom+4;p.style.left=`${f}px`,p.style.top=`${y}px`,p.style.visibility="visible";let x=en(p)[0];x&&x.focus({preventScroll:!0})},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${o}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(A,{icon:n,size:16})),s&&t("div",{ref:c,role:"menu","aria-label":a,className:`fixed z-50 text-left ${dr} ${cr}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:p=>ur(p)},t(pr,{items:d,onPick:()=>i(!1)}))):null},mr=(e=!0)=>{O(()=>{if(!e)return;let a=n=>{let r=n.target;r&&r.closest&&r.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||n.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},gt=vl;var yl={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name"},os=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],zt)?null:a.getData(zt)||"pending"},ss={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},wl={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},kl=.75,_l=.25,Nl=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Ml=(e,a,n,r,o)=>{let s={};if(a)return e.forEach((p,m)=>{s[p]={c:Math.floor(m/o),r:m%o}}),s;let i=new Set,l=(p,m)=>`${p},${m}`,c=[];e.forEach(p=>{let m=n[p];m&&m.c<r&&m.r<o&&!i.has(l(m.c,m.r))?(s[p]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(p)});let d=0;return c.forEach(p=>{for(;i.has(l(Math.floor(d/o),d%o));)d+=1;s[p]={c:Math.floor(d/o),r:d%o},i.add(l(s[p].c,s[p].r))}),s},is=1120,ls=740,Ft=30,Cl=e=>{let[a,n]=w({w:1280,h:720});return O(()=>{let r=e.current;if(!r)return;let o=()=>n({w:r.clientWidth,h:r.clientHeight});if(o(),typeof ResizeObserver>"u")return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o);let s=new ResizeObserver(o);return s.observe(r),()=>s.disconnect()},[]),a},Sl=({apps:e=[],renderApp:a,title:n,logo:r,tray:o,wallpaper:s,storageKey:i="oneui_desktop",defaultIcons:l,initialApp:c,onFocusChange:d,onHelp:p,clock:m=!0,onClockSettings:u,openRef:b,footer:f,text:y})=>{let x={...yl,...y},S=e.filter(g=>g&&g.id),T=S.filter(g=>!g.href),B=H(null),L=Cl(B),[$,N]=w(()=>Qo(i,l||T.map(g=>g.id))),[I,V]=w(null),[q,U]=w(!1),[J,M]=w(null),[j,E]=w(null),[P,re]=w({}),[ie,ve]=w(null),le=H(null),ne=g=>T.find(_=>_.id===g),pe=$.wins.filter(g=>ne(g.id)),Me=$.stack.filter(g=>pe.some(_=>_.id===g)),Oe=Me.filter(g=>{let _=pe.find(k=>k.id===g);return _&&!_.min}),Ce=Oe.length?Oe[Oe.length-1]:null;O(()=>{let g=setTimeout(()=>es(i,$),300);return()=>clearTimeout(g)},[$,i]),O(()=>{d&&Ce&&d(Ce)},[Ce]);let Xe=g=>_=>{let k=(typeof g=="function"?g():g)||[];k.filter(Boolean).length&&(_.preventDefault(),_.stopPropagation(),ve({x:_.clientX,y:_.clientY,items:k}))},_a=(g,_)=>N(k=>({...k,wins:k.wins.map(z=>z.id===g?{...z,..._}:z)})),kt=(g,_)=>({...g,stack:g.stack.filter(k=>k!==_).concat(_)}),_t=et(g=>{N(_=>{let k=_.wins.find(W=>W.id===g);if(!k||_.stack[_.stack.length-1]===g&&!k.min)return _;let z=kt(_,g);return k.min?{...z,wins:z.wins.map(W=>W.id===g?{...W,min:!1}:W)}:z})},[]),Ie=et(g=>{let _=S.find(k=>k.id===g&&k.href);if(_){window.open(_.href,"_blank","noopener");return}le.current=null,N(k=>{if(k.wins.some(we=>we.id===g)){let we=kt(k,g);return{...we,wins:we.wins.map(Nn=>Nn.id===g?{...Nn,min:!1}:Nn)}}let z=k.wins.length%8,W=B.current?{w:B.current.clientWidth,h:B.current.clientHeight}:L,ae=Math.min(is,W.w-48),Ge=Math.min(ls,W.h-32),me=fa(k.geo[g]||{w:ae,h:Ge,x:Math.max(0,Math.min(140+z*Ft,W.w-ae-8)),y:Math.max(0,Math.min(12+z*Ft,W.h-Ge-8))},W);return{...k,wins:k.wins.concat({id:g,...me,min:!1}),stack:k.stack.filter(we=>we!==g).concat(g)}})},[L,e]);O(()=>{b&&(b.current=Ie)},[Ie]),O(()=>{c&&ne(c)&&!$.wins.length&&Ie(c)},[]);let ot=g=>N(_=>{let k=_.wins.find(z=>z.id===g);return{..._,wins:_.wins.filter(z=>z.id!==g),stack:_.stack.filter(z=>z!==g),geo:k?{..._.geo,[g]:{x:k.x,y:k.y,w:k.w,h:k.h}}:_.geo}}),Nt=g=>_a(g,{min:!0}),Mt=(g,_)=>N(k=>{let z=kt(k,g);return{...z,wins:z.wins.map(W=>W.id===g?{...W,min:!1,snap:_}:W)}}),Ct=g=>{let _=$.wins.find(k=>k.id===g);Mt(g,_&&_.snap==="max"?void 0:"max")},Na=g=>{let _=pe.find(k=>k.id===g);_&&(!_.min&&g===Ce?Nt(g):_t(g))},v=()=>{if(Oe.length)le.current=Oe.slice(),N(g=>({...g,wins:g.wins.map(_=>({..._,min:!0}))}));else if(le.current){let g=le.current;le.current=null,N(_=>({..._,wins:_.wins.map(k=>g.indexOf(k.id)!==-1?{...k,min:!1}:k),stack:_.stack.filter(k=>g.indexOf(k)===-1).concat(g)}))}},D=()=>N(g=>{let _=g.stack.filter(W=>g.wins.some(ae=>ae.id===W&&!ae.min)),k=Math.min(is,L.w-48-_.length*Ft),z=Math.min(ls,L.h-16-_.length*Ft);return{...g,wins:g.wins.map(W=>{let ae=_.indexOf(W.id);return ae===-1?W:{...W,snap:void 0,...fa({x:24+ae*Ft,y:8+ae*Ft,w:k,h:z},L)}})}}),R=()=>N(g=>{let _=g.stack.filter(me=>g.wins.some(we=>we.id===me&&!we.min)),k=_.length;if(!k)return g;let z=Math.max(1,Math.min(k,Math.round(Math.sqrt(k*(L.w/L.h)/1.4))||1)),W=Math.ceil(k/z),ae=Math.floor(L.w/z),Ge=Math.floor(L.h/W);return{...g,wins:g.wins.map(me=>{let we=_.indexOf(me.id);return we===-1?me:{...me,snap:void 0,x:we%z*ae,y:Math.floor(we/z)*Ge,w:Math.max(ma,ae),h:Math.max(ga,Ge)}})}}),Y=()=>N(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((_,k)=>({..._,[k.id]:{x:k.x,y:k.y,w:k.w,h:k.h}}),g.geo)})),te=g=>N(_=>({..._,shortcuts:_.shortcuts.indexOf(g)===-1?_.shortcuts.concat(g):_.shortcuts.filter(k=>k!==g)})),Z=g=>N(_=>({..._,pinned:_.pinned.indexOf(g)===-1?_.pinned.concat(g):_.pinned.filter(k=>k!==g)})),ye=(g,_)=>N(k=>{let z=ne(g),W={...k.names},ae=(_||"").trim().slice(0,40);return!ae||z&&ae===z.label?delete W[g]:W[g]=ae,{...k,names:W}}),qe=g=>$.names[g.id]||g.label,St=()=>N(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((_,k)=>{let z=(g.names[_]||ne(_)&&ne(_).label||_).toLowerCase(),W=(g.names[k]||ne(k)&&ne(k).label||k).toLowerCase();return z<W?-1:z>W?1:0})}));O(()=>{let g=()=>setTimeout(()=>{let _=document.activeElement;if(_&&_.tagName==="IFRAME"){let k=_.closest("[data-win]");k&&_t(k.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[_t]),O(()=>{let g=_=>{if(!_.altKey||!_.shiftKey||_.ctrlKey||_.metaKey)return;let k=_.key.toLowerCase();k==="w"&&Ce&&(_.preventDefault(),ot(Ce)),k==="m"&&Ce&&(_.preventDefault(),Nt(Ce)),k==="d"&&(_.preventDefault(),v())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),O(()=>{N(g=>{let _=!1,k=g.wins.map(z=>{let W=fa(z,L);return W.x!==z.x||W.y!==z.y||W.w!==z.w||W.h!==z.h?(_=!0,{...z,...W}):z});return _?{...g,wins:k}:g})},[L.w,L.h]);let Pe=()=>({label:x.pinnedNames,checked:$.pinnedNames,onClick:()=>N(g=>({...g,pinnedNames:!g.pinnedNames}))}),$t=(g,_)=>()=>{let k=ne(g);if(!k)return[];let z=pe.find(ae=>ae.id===g);return[!(z&&!z.min&&g===Ce)&&{label:z?z.min?x.restore:x.bringFront:x.open,icon:z&&z.min?"restoreWindow":"expand",onClick:()=>Ie(g)},!z&&{label:x.openMax,icon:"maximize",onClick:()=>{Ie(g),Mt(g,"max")}},z&&!z.min&&{label:x.minimize,icon:"minimize",onClick:()=>Nt(g)},z&&{label:z.snap==="max"?x.restoreSize:x.maximize,icon:z.snap==="max"?"restoreWindow":"maximize",onClick:()=>Ct(g)},z&&{label:x.leftHalf,icon:"snapLeft",onClick:()=>Mt(g,"left")},z&&{label:x.rightHalf,icon:"snapRight",onClick:()=>Mt(g,"right")},"separator",$.shortcuts.indexOf(g)===-1?{label:x.addDesktop,icon:"plus",onClick:()=>N(ae=>({...ae,shortcuts:ae.shortcuts.concat(g),hideIcons:!1}))}:{label:x.removeDesktop,icon:"trash",onClick:()=>te(g)},{label:$.pinned.indexOf(g)===-1?x.pin:x.unpin,icon:"pin",onClick:()=>Z(g)},_==="desktop"&&{label:x.rename,icon:"edit",onClick:()=>M(g)},_==="desktop"&&$.names[g]&&{label:x.ownName,icon:"refresh",onClick:()=>ye(g,"")},p&&{label:`${x.help}: ${k.label}`,icon:"help",onClick:()=>p(g)},z&&{label:x.reload,icon:"refresh",onClick:()=>re(ae=>({...ae,[g]:(ae[g]||0)+1}))},_==="taskbar"&&"separator",_==="taskbar"&&Pe(),z&&"separator",z&&{label:x.close,icon:"close",danger:!0,onClick:()=>ot(g)}]},_i=()=>[Pe(),"separator",{label:x.showDesktop,icon:"showDesktop",onClick:v},{label:x.cascade,icon:"layers",onClick:D,disabled:!Oe.length},{label:x.tile,icon:"apps",onClick:R,disabled:!Oe.length}],lo=$.shortcuts.map(ne).filter(Boolean),Ma=Nl(),Ca=ss[$.iconSize].w*Ma,Sa=ss[$.iconSize].h*Ma,Et=kl*Ma,Ze=_l*Ma,co=Math.max(1,Math.floor((L.w-2*Et+Ze)/(Ca+Ze))),kn=Math.max(1,Math.floor((L.h-2*Et+Ze)/(Sa+Ze))),st=Ml(lo.map(g=>g.id),$.autoArrange,$.iconPos,co,kn),uo=g=>({left:`${Et+g.c*(Ca+Ze)}px`,top:`${Et+g.r*(Sa+Ze)}px`,width:`${Ca}px`,height:`${Sa}px`}),po=g=>{let _=B.current.getBoundingClientRect(),k=Math.max(0,Math.floor((g.clientX-_.left-Et)/(Ca+Ze))),z=Math.max(0,Math.min(kn-1,Math.floor((g.clientY-_.top-Et)/(Sa+Ze))));return{c:$.autoArrange?k:Math.min(co-1,k),r:z}},Ni=(g,_)=>N(k=>{let z=k.shortcuts.indexOf(g)===-1?k.shortcuts.concat(g):k.shortcuts.slice();if(k.autoArrange){let me=z.filter(we=>we!==g);return me.splice(Math.min(_.c*kn+_.r,me.length),0,g),{...k,shortcuts:me,hideIcons:!1}}let W={};Object.keys(st).forEach(me=>{W[me]={...st[me]}});let ae=W[g],Ge=Object.keys(W).find(me=>me!==g&&W[me].c===_.c&&W[me].r===_.r);return Ge&&(ae?W[Ge]=ae:delete W[Ge]),W[g]={c:_.c,r:_.r},{...k,shortcuts:z,iconPos:W,hideIcons:!1}}),Mi=()=>N(g=>{if(g.autoArrange){let k={};return Object.keys(st).forEach(z=>{k[z]={...st[z]}}),{...g,autoArrange:!1,iconPos:k}}let _=g.shortcuts.slice().sort((k,z)=>{let W=st[k],ae=st[z];return!W||!ae?(W?-1:0)+(ae?1:0):W.c-ae.c||W.r-ae.r});return{...g,autoArrange:!0,shortcuts:_}}),Fe=s&&s.set?s:null,_n=Fe?Fe.current:s&&(s.style||s.className)?s:ia("wash"),Ci=()=>[{label:x.view,icon:"apps",items:[{label:x.large,checked:$.iconSize==="lg",onClick:()=>N(g=>({...g,iconSize:"lg"}))},{label:x.medium,checked:$.iconSize==="md",onClick:()=>N(g=>({...g,iconSize:"md"}))},{label:x.small,checked:$.iconSize==="sm",onClick:()=>N(g=>({...g,iconSize:"sm"}))},"separator",{label:$.hideIcons?x.showIcons:x.hideIcons,icon:$.hideIcons?"expand":"ban",onClick:()=>N(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:x.arrange,icon:"list",items:[{label:x.autoArrange,checked:$.autoArrange,onClick:Mi},{label:x.sortName,icon:"list",onClick:St,disabled:$.shortcuts.length<2},"separator",{label:x.cascade,icon:"layers",onClick:D,disabled:!Oe.length},{label:x.tile,icon:"apps",onClick:R,disabled:!Oe.length}]},Fe&&{label:x.wallpaper,icon:"image",items:[...sa().map(g=>({label:g.label,checked:Fe.id===g.id,onClick:()=>Fe.set(g.id)})),Fe.custom&&{label:Fe.customLabel||"Your picture",checked:Fe.id==="custom",onClick:()=>Fe.set("custom")},"separator",{label:x.ownPicture,icon:"upload",onClick:Fe.choose}]},"separator",{label:x.showDesktop,icon:"showDesktop",onClick:v},{label:x.closeAll,icon:"close",onClick:Y,disabled:!pe.length}];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${_n.className||""} ${q?"oui-busy":""}`,style:_n.style},t(ts,{apps:S,wins:pe,focusedId:Ce,title:n,logo:r,text:x,clock:m,onClockSettings:u,onOpen:Ie,onPill:Na,onPillMenu:g=>Xe($t(g,"taskbar")),appMenu:$t,onContextMenu:Xe,pinned:$.pinned,pinnedNames:$.pinnedNames,onBarMenu:Xe(_i),onClosePill:ot,onShowDesktop:v,tray:o,footer:f}),t("div",{ref:B,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:Xe(Ci),onDragOver:g=>{if(!os(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let _=po(g);E(k=>k&&k.c===_.c&&k.r===_.r?k:_)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||E(null)},onDrop:g=>{let _=os(g);E(null),_&&(g.preventDefault(),Ni(_,po(g)))}},f&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm ring-1 ring-black/5 dark:ring-transparent text-xs text-gray-600 dark:text-gray-300"},f),j&&!$.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:uo(j)}),!$.hideIcons&&lo.map(g=>{let _=wl[$.iconSize];return t("div",{key:g.id,className:"absolute",style:uo(st[g.id])},t("button",{type:"button",draggable:J!==g.id,onDragStart:k=>{k.dataTransfer.effectAllowed="move",k.dataTransfer.setData(zt,g.id),k.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>E(null),onClick:()=>{J!==g.id&&Ie(g.id)},onKeyDown:k=>{J!==g.id&&(k.key==="Delete"&&(k.preventDefault(),te(g.id)),k.key==="F2"&&(k.preventDefault(),M(g.id)))},onContextMenu:Xe($t(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${_.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${_.tile} shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`},t(A,{icon:g.icon,size:_.glyph})),J===g.id?t("input",{ref:k=>{k&&document.activeElement!==k&&(k.focus(),k.select())},defaultValue:qe(g),maxLength:40,"aria-label":`${x.newName}: ${g.label}`,onClick:k=>k.stopPropagation(),onKeyDown:k=>{k.stopPropagation(),k.key==="Enter"&&(ye(g.id,k.currentTarget.value),M(null)),k.key==="Escape"&&M(null)},onBlur:k=>{ye(g.id,k.currentTarget.value),M(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${_.text} font-medium leading-tight line-clamp-2 ${_n.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},qe(g))))})),pe.map(g=>{let _=ne(g.id);return t(Xo,{key:g.id,win:g,app:_,text:x,z:10+2*Me.indexOf(g.id),focused:g.id===Ce,area:L,areaRef:B,onFocus:()=>_t(g.id),onChange:k=>_a(g.id,k),onClose:()=>ot(g.id),onMinimize:()=>Nt(g.id),onToggleMax:()=>Ct(g.id),onSnapPreview:V,onBusy:U,onHelp:p?()=>p(g.id):null,onTitleMenu:Xe($t(g.id,"title"))},t(h,{key:P[g.id]||0},a(g.id,Ie)))}),I&&(()=>{let g=sr({snap:I},L);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})()),t(gt,{menu:ie,onClose:()=>ve(null)}))},gr=Sl;var ds="(min-width: 768px)",$l=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(ds).matches,El=()=>{let[e,a]=w($l);return O(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia(ds),r=()=>a(n.matches);return r(),n.addEventListener?n.addEventListener("change",r):n.addListener(r),()=>n.removeEventListener?n.removeEventListener("change",r):n.removeListener(r)},[]),e},cs=({logo:e,title:a,subtitle:n,actions:r,theme:o,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},n))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},r,s?t(Wa,{account:s,theme:o}):o&&t(Lt,{...o})))),Tl=({nav:e,active:a,onSelect:n,onClose:r,panelRef:o})=>{let s=e.filter(c=>!c.section),i=[...new Set(e.filter(c=>c.section).map(c=>c.section))],l=c=>{let d=!c.href&&c.id===a,p=`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${d?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 font-semibold":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`,m=t(h,null,t(A,{icon:c.icon,size:20,className:d?"":"text-gray-500 dark:text-gray-400"}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},c.label),t(Ra,{item:c}),c.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return c.href?t("a",{key:c.id,href:c.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:r,className:p},m):t("button",{key:c.id,type:"button",role:"menuitem",onClick:()=>{r(),n(c.id)},"aria-current":d?"page":void 0,className:p},m)};return t("div",{ref:o,role:"menu","aria-label":"Pages",className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-2 origin-bottom-right"},s.map(l),i.map(c=>t("div",{key:c,className:"pt-1.5"},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},c),e.filter(d=>d.section===c).map(l))))},Al=({nav:e,open:a,onClick:n,buttonRef:r})=>{let o=e.flatMap(dt).filter(c=>c.tone!=="quiet"),s=o.filter(c=>c.tone==="danger"),i=(s.length?s:o).reduce((c,d)=>c+(Number(d.n)||0),0),l=o.map(c=>c.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:r,type:"button",onClick:n,"aria-label":a?"Close the menu":"Open the menu","aria-expanded":a,title:l||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 ring-1 ring-black/10 active:scale-95 transition-transform"},t(A,{icon:a?"close":"menu",size:24}),!a&&i>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${s.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},i>99?"99+":i))},Pl=({logo:e,title:a,subtitle:n,actions:r,theme:o,account:s,nav:i=[],active:l,onSelect:c,credits:d=!0,overlays:p=!0,mediaText:m,wallpaper:u,layout:b,renderPage:f,desktop:y,children:x})=>{let S=El(),[T,B]=w(!0),[L,$]=w(!1),N=H(null),I=H(null);Dt(L,$,[N,I]),O(()=>{S&&$(!1)},[S]);let V=o&&{...o,wallpaper:u,layout:b&&f?b:void 0},q={logo:e,title:a,subtitle:n,actions:r,theme:V,account:s},U=!!(b&&f&&b.current==="desktop"&&b.available),J=t(h,null,p&&t(h,null,t(la,null),t(ar,{text:m}),t(rr,{text:m,className:!U&&i.length>0?T?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),u&&u.input);if(U)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(gr,{apps:i,renderApp:f,title:a,logo:e,wallpaper:u,initialApp:l,onFocusChange:c,footer:d?t(mt,{compact:!0}):null,tray:t(h,null,r,s?t(Wa,{account:s,theme:V}):V&&t(Lt,{...V})),...y}),J);let M=u?u.current:null,j=M?`${M.className||""} ${M.id!=="wash"?"has-wallpaper":""}`:"app-wash",E=M&&M.style;return S?t("div",{className:`flex h-dvh flex-col ${j} text-gray-900 dark:text-gray-100`,style:E},t(cs,{...q,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>B(!T),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":"Toggle sidebar","aria-expanded":T},t(A,{icon:"menu",size:22}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(Rn,{items:i,active:l,onSelect:c,open:T,footer:d?t(mt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},x)),J):t("div",{className:`min-h-dvh ${j} text-gray-900 dark:text-gray-100`,style:E&&{...E,backgroundAttachment:"fixed"}},t(cs,{...q}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},x,d&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(mt,{compact:!0}))),i.length>0&&t(h,null,L&&t(Tl,{nav:i,active:l,onSelect:c,onClose:()=>$(!1),panelRef:N}),t(Al,{nav:i,open:L,onClick:()=>$(!L),buttonRef:I})),J)},fr=Pl;var Ll="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",us={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},ps={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},Dl=({children:e,variant:a="primary",size:n="sm",icon:r,iconOnly:o=!1,spin:s=!1,className:i="",...l})=>{let c=o&&typeof e=="string"?e:void 0,d=o?n==="xs"?14:16:n==="xs"?12:14;return t("button",{type:"button",title:c,"aria-label":c,className:`${Ll} ${us[a]||us.primary} ${ps[n]||ps.sm} ${o?n==="xs"?"px-1.5!":"px-2!":""} ${i}`,...l},r&&t(A,{icon:r,size:d,className:s?"shrink-0 animate-spin":"shrink-0"}),!o&&e)},F=Dl;var Ol={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Il=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Rl=({kind:e="restart",name:a="The server",check:n=Il,onBack:r=()=>window.location.reload(),text:o})=>{let s={...Ol,...o},i=T=>typeof s[T]=="function"?s[T](a):s[T],[l,c]=w(!1),[d,p]=w(!1),[m,u]=w(!1);O(()=>{let T=Date.now(),B=!1,L=!1,$=null,N=async()=>{if(B)return;let I=await n();if(B)return;if(!I&&!L&&(L=!0,c(!0)),I&&L&&e!=="shutdown"){p(!0),$=setTimeout(r,2500);return}if(!I&&e==="shutdown")return;let V=Date.now()-T;(!L&&V>2*60*1e3||V>10*60*1e3)&&u(!0),$=setTimeout(N,3e3)};return $=setTimeout(N,2e3),()=>{B=!0,clearTimeout($)}},[e]);let b=e==="shutdown",f=b&&l,y=d||f?"done":m?"late":"waiting",x=i(b?f?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),S=i(b?f?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":x},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${y==="done"?b?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":y==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},y==="done"?t(A,{icon:b?"power":"check",size:30}):y==="late"?t(A,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},x),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},S),(y==="late"||y==="done"&&!b)&&t("div",{className:"mt-6 flex justify-center"},t(F,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},br=Rl;var zl=({tab:e,icon:a=e?.icon,title:n=e?.label,subtitle:r=e?.subtitle,warning:o=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=On(pa),p=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(A,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},n),r&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},r),o&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(A,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,o)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,p,t("div",{className:"mt-4"},l)):p},Ue=zl;var Fl=({items:e,value:a,onChange:n})=>t("div",{role:"tablist",className:"flex overflow-x-auto sm:grid sm:overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((r,o)=>{let s=r.id===a;return t("button",{key:r.id,type:"button",role:"tab","aria-selected":s,onClick:()=>n(r.id),className:`relative shrink-0 sm:shrink px-3 py-2.5 flex items-center justify-center gap-2 sm:min-w-0 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${o>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${s?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},r.icon&&t(A,{icon:r.icon,size:16,className:"shrink-0"}),t("span",{className:"truncate"},r.label),r.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},r.count),s&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),an=Fl;var Bl=({title:e,subtitle:a,children:n,className:r="",bodyClass:o="p-4",actions:s,icon:i,iconTone:l,iconSpin:c=!1,overflow:d="hidden",glass:p=!1,...m})=>t("div",{...m,className:`panel ${p?"panel-glass":""} rounded-2xl ${d==="visible"?"overflow-visible":"overflow-hidden"} ${r}`},(e||s)&&t("div",{className:"px-4 py-3 rounded-t-2xl bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0"},i&&t(Ee,{icon:i,tone:l,spin:c}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),s&&t("div",{className:"flex items-center gap-2 shrink-0"},s)),t("div",{className:o},n)),Te="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",ge=({label:e,value:a,mono:n=!0,className:r=""})=>t("div",{className:`${Te} px-3 py-2 ${r}`},t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("div",{className:`text-sm text-gray-900 dark:text-white ${n?"font-mono":"font-medium"} wrap-break-word`},a)),oe=Bl;var jl=({items:e,value:a,onChange:n,className:r="",size:o="sm"})=>t("div",{role:"tablist",className:`flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl bg-gray-200/60 dark:bg-gray-800/80 ring-1 ring-inset ring-black/5 dark:ring-transparent ${r}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>n(s.id),className:`whitespace-nowrap ${o==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),He=jl;var fe=16,at=12,nt=8,Ul=({W:e,H:a,t:n,h:r,x:o,flat:s})=>{let i=e+o;return[`M${fe} 0H${e-fe}A${fe} ${fe} 0 0 1 ${e} ${fe}`,s?`V${n}`:`V${n-nt}A${nt} ${nt} 0 0 0 ${e+nt} ${n}`,`H${i-at}A${at} ${at} 0 0 1 ${i} ${n+at}V${n+r-at}A${at} ${at} 0 0 1 ${i-at} ${n+r}`,`H${e+nt}A${nt} ${nt} 0 0 0 ${e} ${n+r+nt}`,`V${a-fe}A${fe} ${fe} 0 0 1 ${e-fe} ${a}H${fe}A${fe} ${fe} 0 0 1 0 ${a-fe}V${fe}A${fe} ${fe} 0 0 1 ${fe} 0Z`].join("")},Hl=(e,a,n)=>{let r=e.W+e.x,o=a?"":` transform="translate(${r} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${e.H}" viewBox="0 0 ${r} ${e.H}"><path${o} d="${Ul(e)}" ${n}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},Wl=({tabs:e=[],value:a,onChange:n,side:r="right",size:o="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:p=!1,bodyClass:m,className:u="",label:b="Views",children:f})=>{let y=H(null),x=H(null),S=r!=="left",T=o==="lg",B=e.find(M=>M.id===a)||e[0],L=d&&(s!==void 0?!!(s||c):!!(B&&B.label)),[$,N]=w(null);Be(()=>{let M=x.current&&x.current.querySelector('[role="tabpanel"]'),j=L&&M?M.firstElementChild:null;if(!j){N(null);return}let E=()=>N(j.offsetHeight);if(E(),typeof ResizeObserver>"u")return;let P=new ResizeObserver(E);return P.observe(j),()=>P.disconnect()},[L,a]);let[I,V]=w(null),q=B&&e[0]&&B.id===e[0].id;Be(()=>{let M=x.current&&x.current.querySelector('[role="tabpanel"]');if(!M||!y.current)return;let j=()=>{let P=y.current.querySelector('[aria-selected="true"]');if(!P||!y.current.offsetParent){V(null);return}let re=M.getBoundingClientRect(),ie=P.getBoundingClientRect();V({W:Math.round(re.width),H:Math.round(re.height),t:Math.round(ie.top-re.top),h:Math.round(ie.height),x:(T?44:36)-2,flat:L&&q})};if(j(),typeof ResizeObserver>"u")return;let E=new ResizeObserver(j);return E.observe(M),E.observe(y.current),()=>E.disconnect()},[a,T,L,e.length]);let J=t("div",{ref:y,role:"tablist","aria-label":b,"aria-orientation":"vertical",onKeyDown:M=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(M.key)===-1)return;M.preventDefault();let j=e.filter(ie=>!ie.disabled),E=j.findIndex(ie=>ie.id===a),P=E;M.key==="ArrowDown"&&(P=(E+1)%j.length),M.key==="ArrowUp"&&(P=(E-1+j.length)%j.length),M.key==="Home"&&(P=0),M.key==="End"&&(P=j.length-1),n(j[P].id);let re=y.current&&y.current.querySelector(`[data-tab="${j[P].id}"]`);re&&re.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${T?"w-11":"w-9"} pb-6 ${L?"":"pt-6"} ${S?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:L?{paddingTop:`${$??60}px`}:void 0},e.map(M=>{let j=M.id===B?.id,E=M.count!=null&&M.count!==0;return t("button",{key:M.id,type:"button",role:"tab","data-tab":M.id,"aria-selected":j,"aria-label":M.label,tabIndex:j?0:-1,disabled:M.disabled,onClick:()=>n(M.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${S?"rounded-r-xl":"rounded-l-xl"} ${T?`${S?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${j?`panel oui-sidetab-on ${T?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${T?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},j&&!(L&&M.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-tl":"oui-curve-tr"}`}),j&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${S?"oui-curve-bl":"oui-curve-br"}`}),t(A,{icon:M.icon||"layers",size:16,className:`shrink-0 ${T?S?"rotate-90":"-rotate-90":""}`}),T&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${S?"":"rotate-180"}`},M.label),E&&t("span",{className:`absolute -top-1 ${S?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${M.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},M.count>99?"99+":M.count),!j&&!T&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${S?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},M.label,E?` \xB7 ${M.count}`:""))}));return t("div",{className:u},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(He,{size:"xs",value:a,onChange:n,items:e.map(M=>({id:M.id,label:M.label,count:M.count,disabled:M.disabled}))})),t("div",{ref:x,className:`relative isolate flex items-stretch ${I?"oui-has-shape":""}`},J,t(oe,{role:"tabpanel","aria-label":B?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${S?"order-1":"order-2"} ${I?`oui-tabbed ${S?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:I?{"--oui-x":`${I.x}px`,"--oui-shape":Hl(I,S,'fill="#000"')}:void 0,glass:p,bodyClass:m,title:d?s!==void 0?s:B?.label:void 0,subtitle:d?s!==void 0?i:B?.subtitle:void 0,icon:d?s!==void 0?l:B?.icon:void 0,actions:d?c:void 0},f)))},ba=Wl;var Vl=({tabs:e,value:a,onChange:n,children:r,className:o="",glass:s=!1})=>e.length===1?t(oe,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:o,glass:s},r):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${o}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>n(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(Ee,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},r)),hr=Vl;var ms={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},ql=({status:e="default",label:a,title:n,children:r,className:o=""})=>t("span",{title:n,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${ms[e]||ms.default} ${o}`},a??r);var be=ql;var gs={md:{track:"h-6 w-11",knob:"h-5 w-5",on:"translate-x-5"},sm:{track:"h-5 w-9",knob:"h-4 w-4",on:"translate-x-4"}},Gl=({checked:e,onChange:a,disabled:n,label:r,size:o="md",className:s="",children:i})=>{let l=gs[o]||gs.md,c=t("button",{type:"button",role:"switch","aria-checked":e,"aria-label":i?void 0:r,disabled:n,onClick:()=>!n&&a(!e),className:`relative inline-flex ${l.track} shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${n?"opacity-50 cursor-not-allowed":""} ${i?"":s}`},t("span",{className:`pointer-events-none inline-block ${l.knob} rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${e?l.on:"translate-x-0"}`}));return i?t("label",{className:`inline-flex items-start gap-3 ${o==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${n?"cursor-default":"cursor-pointer"} ${s}`},c,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):c},ze=Gl;var fs=e=>`oneui_autorefresh:${e}`,xr=(e,a=!0)=>{let[n,r]=w(()=>{try{let s=localStorage.getItem(fs(e));return s?s==="on":a}catch{return a}});return[n,s=>{r(s);try{localStorage.setItem(fs(e),s?"on":"off")}catch{}}]},Kl=({on:e,onChange:a,onRefresh:n,busy:r=!1,every:o,label:s="Auto-refresh",refreshLabel:i="Refresh"})=>t("div",{className:"flex items-center gap-3"},t("span",{title:o?`Updating every ${o}s`:void 0},t(ze,{checked:e,onChange:a},s)),n&&t(F,{variant:"secondary",icon:"refresh",spin:r,onClick:n,disabled:r},i)),vr=Kl;var Yl="dark:bg-blue-500/20! dark:text-blue-300!",Jl="py-0! text-[10px]!",bs={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},Xl=({items:e,className:a="",joined:n=!1,small:r=!1})=>{let o=(e||[]).filter(Boolean);if(!o.length)return null;let s=i=>t(h,null,i.icon&&t(A,{icon:i.icon,size:r?10:11,className:i.flip?"rotate-180":""}),i.label);return n&&o.length>1?t("span",{className:`inline-flex items-stretch rounded-full overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${r?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},o.map((i,l)=>t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 ${r?"":"py-0.5"} ${i.mono?"font-mono":""} ${i.tone||bs[i.status]||bs.default}`},s(i)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${r?"shrink-0":""} ${a}`},o.map((i,l)=>i.tone?t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${r?"text-[10px]":"py-0.5 text-xs"} ${i.mono?"font-mono":""} ${i.tone}`},s(i)):t(be,{key:`${l}-${i.label}`,status:i.status,title:i.title,className:`px-2! font-medium! tabular-nums ${i.status==="info"?Yl:""} ${r?Jl:""} ${i.mono?"font-mono!":""}`},s(i))))},rt=Xl;var xs=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",yr=22,hs=2*Math.PI*yr,Zl=({pct:e,label:a,value:n,sub:r,title:o,tone:s,size:i=56})=>{let l=e!=null&&!Number.isNaN(Number(e)),c=l?Math.max(0,Math.min(100,Number(e))):0,d=n!==void 0?n:l?`${Math.round(Number(e))}%`:"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:o},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:yr,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),l&&t("circle",{cx:"28",cy:"28",r:yr,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":hs,"stroke-dashoffset":hs*(1-c/100),className:`${s||xs(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=64?"text-xs":"text-[11px]"}`},d)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),r&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},r))},Le=Zl;var Ql=2e3,vs={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl"},ys=({onClose:e,children:a})=>t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin"},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:e}),t("div",{className:"flex min-h-full items-center justify-center p-2 sm:p-4 box-border"},a)),ec=({isOpen:e,onClose:a,title:n,children:r,message:o,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:p="primary",confirmIcon:m="check",type:u})=>{let b=u==="success";if(O(()=>{if(!e)return;let x=document.body.style.overflow;document.body.style.overflow="hidden";let S=T=>{T.key==="Escape"&&a&&a()};return document.addEventListener("keydown",S),()=>{document.body.style.overflow=x,document.removeEventListener("keydown",S)}},[e,a]),O(()=>{if(!e||!b||!a)return;let x=setTimeout(a,Ql);return()=>clearTimeout(x)},[e,b,a]),!e)return null;if(b)return t(ys,{onClose:a},t("div",{role:"dialog","aria-modal":"true",className:"relative panel rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent max-w-sm w-full p-5 text-center",onClick:x=>x.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(A,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},n||"Success"),(o||r)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},o||r)));let y=i===!1||!l?null:i||(c?t(h,null,t(F,{onClick:a,variant:"secondary",icon:"close"},"Cancel"),t(F,{onClick:c,variant:p,icon:m},d)):t(F,{onClick:a,variant:"secondary",icon:"close"},"Close"));return t(ys,{onClose:a},t("div",{role:"dialog","aria-modal":"true","aria-label":typeof n=="string"?n:void 0,className:`relative panel rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent ${vs[s]||vs.md} w-full`,onClick:x=>x.stopPropagation()},t("div",{className:"flex items-center justify-between gap-4 px-5 py-3"},t("h2",{className:"text-base font-semibold text-gray-900 dark:text-white"},n),t("button",{type:"button",onClick:a,className:"p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":"Close"},t(A,{icon:"close",size:20}))),t("div",{className:"px-5 py-4 max-h-[75vh] overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible"},r||o&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},o)),y&&t("div",{className:"flex justify-end gap-2 px-5 py-3 rounded-b-2xl bg-gray-100/70 dark:bg-gray-900/30"},y)))},Se=ec;var nn=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let n=document.execCommand("copy");return document.body.removeChild(a),n}catch{return!1}},tc=({label:e,value:a,className:n=""})=>{let[r,o]=w(""),s=H(null);O(()=>()=>clearTimeout(s.current),[]);let i=et(async l=>{l.preventDefault(),l.stopPropagation();let c=await nn(a);o(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>o(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${n}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${r?"opacity-100":"opacity-0"} ${r==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},r==="failed"?"Press Ctrl+C":r==="copied"?"Copied":"")):null},rn=tc;function nc(e,a){for(var n in a)e[n]=a[n];return e}function ws(e,a){for(var n in e)if(n!=="__source"&&!(n in a))return!0;for(var r in a)if(r!=="__source"&&e[r]!==a[r])return!0;return!1}function ks(e,a){this.props=e,this.context=a}(ks.prototype=new Re).isPureReactComponent=!0,ks.prototype.shouldComponentUpdate=function(e,a){return ws(this.props,e)||ws(this.state,a)};var _s=X.__b;X.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),_s&&_s(e)};var Em=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var rc=X.__e;X.__e=function(e,a,n,r){if(e.then){for(var o,s=a;s=s.__;)if((o=s.__c)&&o.__c)return a.__e==null&&(a.__e=n.__e,a.__k=n.__k||[]),o.__c(e,a)}rc(e,a,n,r)};var Ns=X.unmount;function Ts(e,a,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),e.__c.__H=null),(e=nc({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return Ts(r,a,n)})),e}function As(e,a,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return As(r,a,n)}),e.__c&&e.__c.__P===a&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function wr(){this.__u=0,this.o=null,this.__b=null}function Ps(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function on(){this.i=null,this.l=null}X.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),Ns&&Ns(e)},(wr.prototype=new Re).__c=function(e,a){var n=a.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var o=Ps(r.__v),s=!1,i=function(){s||r.__z||(s=!0,n.__R=null,o?o(c):c())};n.__R=i;var l=n.__P;n.__P=null;var c=function(){if(!--r.__u){if(r.state.__a){var d=r.state.__a;r.__v.__k[0]=As(d,d.__c.__P,d.__c.__O)}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate()}};r.__u++||32&a.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(i,i)},wr.prototype.componentWillUnmount=function(){this.o=[]},wr.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=Ts(this.__b,n,r.__O=r.__P)}this.__b=null}var o=a.__a&&t(h,null,e.fallback);return o&&(o.__u&=-33),[t(h,null,a.__a?null:e.children),o]};var Ms=function(e,a,n){if(++n[1]===n[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function oc(e){return this.getChildContext=function(){return e.context},e.children}function sc(e){var a=this,n=e.h;if(a.componentWillUnmount=function(){lt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==n&&a.componentWillUnmount(),!a.v){for(var r=a.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;a.h=n,a.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},namespaceURI:n.namespaceURI,insertBefore:function(o,s){this.childNodes.push(o),a.h.insertBefore(o,s)},removeChild:function(o){this.childNodes.splice(this.childNodes.indexOf(o)>>>1,1),a.h.removeChild(o)}}}lt(t(oc,{context:a.context},e.__v),a.v)}function Ls(e,a){var n=t(sc,{__v:e,h:a});return n.containerInfo=a,n}(on.prototype=new Re).__a=function(e){var a=this,n=Ps(a.__v),r=a.l.get(e);return r[0]++,function(o){var s=function(){a.props.revealOrder?(r.push(o),Ms(a,e,r)):o()};n?n(s):s()}},on.prototype.render=function(e){this.i=null,this.l=new Map;var a=Zt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var n=a.length;n--;)this.l.set(a[n],this.i=[1,0,this.i]);return e.children},on.prototype.componentDidUpdate=on.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,n){Ms(e,n,a)})};var ic=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,lc=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,cc=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,dc=/[A-Z0-9]/g,uc=typeof document<"u",pc=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Re.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Re.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Cs=X.event;X.event=function(e){return Cs&&(e=Cs(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Ds,mc={configurable:!0,get:function(){return this.class}},Ss=X.vnode;X.vnode=function(e){typeof e.type=="string"&&function(a){var n=a.props,r=a.type,o={},s=r.indexOf("-")==-1;for(var i in n){var l=n[i];if(!(i==="value"&&"defaultValue"in n&&l==null||uc&&i==="children"&&r==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in n&&n.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||r!=="input"&&r!=="textarea"||pc(n.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":cc.test(i)&&(i=c):c=i="oninput":s&&lc.test(i)?i=i.replace(dc,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&o[i=c]&&(i="oninputCapture"),o[i]=l}}r=="select"&&(o.multiple&&Array.isArray(o.value)&&(o.value=Zt(n.children).forEach(function(d){d.props.selected=o.value.indexOf(d.props.value)!=-1})),o.defaultValue!=null&&(o.value=Zt(n.children).forEach(function(d){d.props.selected=o.multiple?o.defaultValue.indexOf(d.props.value)!=-1:o.defaultValue==d.props.value}))),n.class&&!n.className?(o.class=n.class,Object.defineProperty(o,"className",mc)):n.className&&(o.class=o.className=n.className),a.props=o}(e),e.$$typeof=ic,Ss&&Ss(e)};var $s=X.__r;X.__r=function(e){$s&&$s(e),Ds=e.__c};var Es=X.diffed;X.diffed=function(e){Es&&Es(e);var a=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in a&&a.value!==n.value&&(n.value=a.value==null?"":a.value),Ds=null};var _e="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/60 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",Ae="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",ft="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var gc=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,ha=e=>String(e).padStart(2,"0"),fc=()=>{let e=new Date;return`${ha(e.getHours())}:${ha(e.getMinutes())}`},bc=({anchor:e,open:a,onClose:n,children:r,width:o=288})=>{let s=H(null),[i,l]=w(null);if(Be(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(gc()){l({sheet:!0});return}let u=e.current.getBoundingClientRect(),b=s.current?s.current.offsetHeight:320,f=Math.min(Math.max(8,u.left),window.innerWidth-o-8),y=u.bottom+6,x=y+b>window.innerHeight-8&&u.top-b-6>8?u.top-b-6:y;l({top:x,left:f})};d();let p=requestAnimationFrame(d),m=u=>{s.current&&u.target instanceof Node&&s.current.contains(u.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(p),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,o]),O(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||n()},p=m=>{m.key==="Escape"&&(m.stopPropagation(),n())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",p,!0)}},[a,n,e]),!a)return null;let c=i&&i.sheet;return Ls(t(h,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl ring-1 ring-black/5 dark:ring-transparent text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:o}},r)),document.body)},he=40,hc=5,Os=5,Is=({count:e,step:a=1,value:n,fallback:r,onPick:o,label:s})=>{let i=H(null),[l,c]=w(0),d=H(null),p=H(null),m=Math.floor(Os/2)*e,u=y=>(y%e+e)%e;Be(()=>{let y=(m+(n??r))*he;i.current.scrollTop=y,c(y),p.current=n??r},[]),O(()=>{let y=i.current;n==null||u(Math.round(y.scrollTop/he))===n||y.scrollTo({top:(m+n)*he,behavior:"smooth"})},[n]),O(()=>()=>clearTimeout(d.current),[]);let b=()=>{let y=i.current;c(y.scrollTop);let x=u(Math.round(y.scrollTop/he));p.current!==x&&(p.current=x,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let S=Math.round(y.scrollTop/he),T=u(S);S!==m+T&&(y.scrollTop=(m+T)*he),T!==n&&o(T)},150)},f=[];for(let y=0;y<e*Os;y++){let x=(y*he-l)/he,S=Math.min(Math.abs(x),3);f.push(t("div",{key:y,onClick:()=>i.current.scrollTo({top:y*he,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${S<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${he}px`,fontSize:S<.5?"22px":"19px",opacity:1-S*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-x*20))}deg)`}},ha(u(y)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*he}px`,height:`${he}px`}}),t("div",{ref:i,onScroll:b,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:y=>{(y.key==="ArrowDown"||y.key==="ArrowUp")&&(y.preventDefault(),i.current.scrollBy({top:y.key==="ArrowDown"?he:-he,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${he*hc}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*he}px`}}),f,t("div",{style:{height:`${2*he}px`}}))))},kr="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",xc={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},vc=({value:e,onChange:a,step:n=5,start:r="07:00",placeholder:o="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let p={...xc,...d},m=60%n===0&&n>0?n:5,u=H(null),[b,f]=w(!1),[y,x]=w(""),[S,T]=e?e.split(":").map(Number):[null,null],[B,L]=r.split(":").map(Number);O(()=>{b&&x(e||"")},[b,e]);let $=(I,V,q)=>{a(`${ha(I)}:${ha(V)}`),q&&f(!1)},N=()=>{let I=y.trim().replace(/[.,]/,":"),V=/^(\d{1,2})(?::?(\d{2}))?$/.exec(I);if(!V)return;let q=Number(V[1]),U=Number(V[2]||0);q<24&&U<60&&$(q,U,!0)};return t(h,null,t("button",{ref:u,type:"button",onClick:()=>f(!b),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":b,className:`${_e} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||o),t(A,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(bc,{anchor:u,open:b,onClose:()=>f(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${_e} text-center text-base font-semibold tabular-nums`,value:y,inputMode:"numeric",placeholder:"HH:MM","aria-label":p.type,onInput:I=>x(I.currentTarget.value),onKeyDown:I=>{I.key==="Enter"&&(I.preventDefault(),N())},onBlur:N}),t("button",{type:"button",className:`${kr} whitespace-nowrap`,onClick:()=>{let[I,V]=fc().split(":").map(Number);$(I,V,!0)}},p.now)),t("div",{className:"flex items-center gap-1 px-2"},t(Is,{count:24,value:S,fallback:B||0,label:p.hour,onPick:I=>$(I,T??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(Is,{key:m,count:60/m,step:m,value:T==null?null:Math.round(T/m)%(60/m),fallback:Math.round((L||0)/m)%(60/m),label:p.minute,onPick:I=>$(S??(B||0),I*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:kr,onClick:()=>{a(""),f(!1)}},p.clear):t("span",null),t("button",{type:"button",className:kr,onClick:()=>f(!1)},p.done))))},sn=vc;var Rs={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},_r=({message:e,size:a=16,className:n=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${n}`},t("div",{className:`inline-block ${Rs[a]||Rs[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),ln=({icon:e="info",children:a,className:n=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${n}`},t(A,{icon:e,size:22,className:"text-gray-400"}),a),zs={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},yc={info:"info",success:"success",warning:"warning",error:"error"},Bt=({tone:e="info",icon:a,title:n,children:r,className:o="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${zs[e]||zs.info} ${o}`},t(A,{icon:a||yc[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},n&&t("div",{className:"font-semibold"},n),r),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(A,{icon:"close",size:16}))),bt=({value:e,tone:a="bg-blue-500",className:n=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${n}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var Fs=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],n=e,r=0;for(;n>=1024&&r<a.length-1;)n/=1024,r+=1;return`${n>=10||r===0?Math.round(n):n.toFixed(1)} ${a[r]}`},Nr=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],n=e,r=0;for(;n>=1024&&r<a.length-1;)n/=1024,r+=1;return`${n>=10||r===0?Math.round(n):n.toFixed(1)} ${a[r]}`},wc=e=>e>=90?"red":e>=70?"amber":"green",kc={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},_c=e=>Math.max(0,Math.min(100,Number(e)||0)),Bs=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Nc=({label:e,items:a,peak:n})=>{let r=o=>o>0&&n>0?Math.max(2,Math.min(100,o/n*100)):0;return t("div",{className:`${Te} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(o=>t("div",{key:o.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},o.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},o.text??(o.value==null?"\u2014":Fs(o.value)))),t("div",{className:"mt-0.5"},t(Bs,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${o.tone||"bg-blue-500"}`,style:{width:`${r(o.value)}%`}}))))))},Mc=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},Cc=({title:e="Host",badge:a,rings:n=[],rates:r=[],bars:o=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:p,glass:m=!1,className:u="fixed bottom-4 right-4 z-40"})=>{let[b,f]=w(()=>Mc(p)??c),y=l??b,x=L=>{if(f(L),p)try{localStorage.setItem(p,L?"1":"0")}catch{}d&&d(L)},S=H({});O(()=>{y||(S.current={})},[y]);let T=`panel ${m?"panel-glass":""} ring-1 ring-black/5 dark:ring-transparent`;if(!y)return t("button",{type:"button",onClick:()=>x(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${u} h-11 w-11 rounded-2xl shadow-lg ${T} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(A,{icon:"trend",size:18}));r.forEach(L=>{let $=Math.max(0,...L.items.map(N=>Number(N.value)||0));S.current[L.label]=Math.max(S.current[L.label]||0,$)});let B=!s&&!i;return t("div",{className:`${u} w-72 rounded-2xl shadow-xl ${T}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},B&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>x(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(A,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),B&&t(h,null,n.length>0&&t("div",{className:`grid gap-2 py-1 ${n.length>=3?"grid-cols-3":n.length===2?"grid-cols-2":"grid-cols-1"}`},n.slice(0,3).map(L=>t(Le,{key:L.label,...L}))),r.length>0&&t("div",{className:`mt-2 grid gap-2 ${r.length>1?"grid-cols-2":"grid-cols-1"}`},r.map(L=>t(Nc,{key:L.label,...L,peak:S.current[L.label]}))),o.length>0&&t("div",{className:"mt-3"},o.map(L=>{let $=_c(L.pct);return t("div",{key:L.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:L.title||L.label},L.label),L.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},L.detail)),t(Bs,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${kc[wc($)]}`,style:{width:`${$}%`}})))})))))},Mr=Cc;function Cr({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:n="surfaceGlass",defaultAccent:r=Tt,defaultGlass:o=!1}={}){let[s,i]=w(()=>Un(a)),[l,c]=w(()=>jn(e,r)),[d,p]=w(()=>{try{if(localStorage.getItem(n)===null)return o}catch{return o}return Hn(n)});return O(()=>{Fn(s),ke(a,s)},[s,a]),O(()=>{zn(l,r),ke(e,l)},[l,e,r]),O(()=>{Bn(d),ke(n,d)},[d,n]),{dark:s,setDark:i,accent:l,setAccent:c,glass:d,setGlass:p}}function Sr({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:n="Your picture"}={}){let[r,o]=w(()=>Gn(e)),[s,i]=w(()=>Kn(a)),l=H(null),c=m=>{o(m),ke(e,m)},d=async m=>{try{let u=await qn(m);i(u),c("custom"),Ua(a,u)||de("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(u){de(u&&u.message||"The picture could not be used.","info")}},p=r==="custom"&&!s?At:r;return{id:p,current:ia(p,s,n),set:c,custom:s,customLabel:n,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),Ua(a,null),r==="custom"&&c(At)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let u=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",u&&d(u)}})}}var Sc=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function $r({key:e="uiLayout",minWidth:a=1024}={}){let n=`(min-width: ${a}px)`,r=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(n).matches,[o,s]=w(()=>Sc(e)),[i,l]=w(r);return O(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(n),p=()=>l(d.matches);return p(),d.addEventListener?d.addEventListener("change",p):d.addListener(p),()=>d.removeEventListener?d.removeEventListener("change",p):d.removeListener(p)},[n]),{current:o,set:d=>{let p=d==="desktop"?"desktop":"classic";s(p),ke(e,p)},available:i}}function Er(e,a,n=!0,r=void 0){let o=H(e);o.current=e;let s=H(null),i=H(0),l=H(!1),c=H(null),d=H(!1);O(()=>{let p=++i.current,m=()=>i.current===p,u=()=>typeof document>"u"||!document.hidden,b=()=>{s.current&&(clearTimeout(s.current),s.current=null)},f=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await o.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,n&&(b(),u()&&(s.current=setTimeout(f,a)))}};c.current=f,b(),f();let y=()=>{if(m()){if(document.hidden){b();return}n&&!l.current&&(b(),f())}};return typeof document<"u"&&document.addEventListener("visibilitychange",y),()=>{m()&&(i.current+=1),b(),typeof document<"u"&&document.removeEventListener("visibilitychange",y)}},[a,n,r])}var $c=new URLSearchParams(location.search),Ar=Number($c.get("seed"))||Math.floor(Math.random()*1e6),Tr=Ar>>>0,De=()=>{Tr=Tr+1831565813>>>0;let e=Tr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},G=(e,a)=>Math.floor(De()*(a-e+1))+e,xt=e=>e[Math.floor(De()*e.length)],vt=(e,a)=>[...e].sort(()=>De()-.5).slice(0,a),Pr=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],js=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],Ec=["Designer","Developer","Product lead","Writer","Researcher","Support"],Tc=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],Ac=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],Pc=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],Lc=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],Lr=()=>xt(Pr),We=()=>xt(js),Dr=()=>xt(Tc),Or=()=>`${G(1,9)}.${G(0,20)}.${G(0,99)}`,cn=(e=3,a=97)=>G(e,a)/100,dn=(e,a=5)=>`${e}-${String(G(0,10**a-1)).padStart(a,"0")}`,Us=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,Ir=()=>Array.from({length:32},()=>G(0,15).toString(16)).join(""),un=()=>`${G(1,28)} ${xt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,Rr=()=>({name:`Project ${Lr()}`,owner:We(),members:G(4,24),city:Dr(),id:dn("PRJ",4),created:un(),progress:cn(20,90),budget:cn(30,95),storage:cn(10,80),happiness:cn(60,98)}),pn=e=>vt(js,e).map(a=>{let n=De(),r=n<.55?"success":n<.8?"warning":"default";return{name:a,role:xt(Ec),status:r,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[r]}}),zr=e=>vt(Ac,e).map(a=>{let n=De(),r=n<.4?"success":n<.7?"info":n<.88?"warning":"error";return{title:a,owner:We(),due:un(),status:r,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[r],done:r==="success"}}),xa=e=>vt(Pc,e).map(([a,n])=>{let r=De(),o=r<.7?"success":r<.9?"info":"warning";return{name:`${a}.${n}`,type:n.toUpperCase(),size:`${(De()*40+.2).toFixed(1)} MB`,owner:We(),modified:un(),status:o,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[o]}}),Hs=e=>vt(Pr,e).map(a=>{let n=G(8,40),r=G(0,n),o=De(),s=r===n?"success":o<.6?"info":o<.85?"warning":"error";return{name:`Project ${a}`,owner:We(),members:G(3,18),total:n,done:r,due:un(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),ht=(e,a,n,r)=>Math.max(n,Math.min(r,e+(De()-.5)*2*a)),Dc=1024**3,Fr=e=>{if(!e){let a=["pool","backup","media"].slice(0,G(1,3)).map(n=>{let r=G(2,16)*512*Dc,o=G(15,92);return{name:n,pct:o,free:r*(1-o/100)}});return{cpu:G(6,45),memory:G(35,78),storage:Math.round(a.reduce((n,r)=>n+r.pct,0)/a.length),temp:G(38,64),rx:G(20,900)*1024,tx:G(5,300)*1024,read:G(0,60)*1024*1024,write:G(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(ht(e.cpu,9,1,100)),memory:Math.round(ht(e.memory,2,5,99)),temp:Math.round(ht(e.temp,2,30,90)),rx:ht(e.rx,e.rx*.6,0,1e9),tx:ht(e.tx,e.tx*.6,0,1e9),read:ht(e.read,e.read*.7+1024,0,1e9),write:ht(e.write,e.write*.7+1024,0,1e9)}},Ws=e=>vt([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,n])=>({name:a,hint:n,on:De()<.6})),Br=e=>Array.from({length:e},()=>({who:We(),text:`${xt(Lc)} ${xt(Pr)}`,ago:`${G(1,59)} min ago`}));var Ic=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],Rc=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],zc=(e,a)=>{let[n,r,o]=e,s=300+a%5*120,i=(c,d,p)=>{let m=`M0 ${c}`;for(let u=0;u<=1200;u+=60)m+=` L${u} ${c-Math.round(Math.sin((u+a*97)/p)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${n}'/><stop offset='0.6' stop-color='${r}'/><stop offset='1' stop-color='${o}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${o}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${o}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},Fc=(e,a)=>{let r=Math.round(22050*a),o=new ArrayBuffer(44+r*2),s=new DataView(o),i=(l,c)=>[...c].forEach((d,p)=>s.setUint8(l+p,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+r*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,r*2,!0);for(let l=0;l<r;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),p=e.reduce((m,u)=>m+Math.sin(2*Math.PI*u*c),0)/e.length;s.setInt16(44+l*2,Math.round(p*d*.4*32767),!0)}return URL.createObjectURL(new Blob([o],{type:"audio/wav"}))},Bc=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],jr=null,Vs=()=>{let e=vt(Ic.map((a,n)=>[a,n]),5).map(([a,n])=>({name:`${a}.svg`,kind:"image",url:zc(Rc[n],G(1,40))}));return jr||(jr=Bc.map(([a,n])=>({name:a,kind:"audio",url:Fc(n,6)}))),[...e,...jr]};var qs=new Set(["input","img","hr","br","meta","link"]),jc=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),Uc=new Set(["pre","textarea"]),C=(e,a,...n)=>({tag:e,attrs:a||{},kids:n.flat(1/0).filter(r=>r!=null&&r!==!1&&r!=="")}),jt=e=>({raw:e}),Gs=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),yt=e=>Gs(e).replace(/"/g,"&quot;"),Hc=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,n])=>n===!0?` ${a}`:` ${a}="${yt(n)}"`).join(""),Ur=e=>`<${e.tag}${Hc(e.attrs)}>`,mn=e=>typeof e=="string"?Gs(e):e.raw!=null?e.raw:qs.has(e.tag)?Ur(e):`${Ur(e)}${e.kids.map(mn).join("")}</${e.tag}>`,Wc=e=>typeof e=="string"||e.raw!=null||jc.has(e.tag),gn=(e,a="",n=120)=>{let r=mn(e);return typeof e=="string"||e.raw!=null||qs.has(e.tag)||!e.kids.length||Uc.has(e.tag)||a.length+r.length<=n&&e.kids.every(Wc)?a+r:[a+Ur(e),...e.kids.map(o=>gn(o,`${a}    `,n)),`${a}</${e.tag}>`].join(`
`)};var K=(e,a,n)=>({key:e,label:a,type:"text",...n}),Ve=(e,a,n)=>({key:e,label:a,type:"textarea",...n}),Ne=(e,a,n,r)=>({key:e,label:a,type:"select",options:n,...r}),wt=(e,a,n)=>({key:e,label:a,type:"toggle",...n}),Hr=(e="icon",a="Icon",n)=>({key:e,label:a,type:"icon",...n}),Vr=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),Wr=e=>Vr(e).map(a=>{let[n,r]=a.split("|").map(o=>o.trim());return{value:n,label:r||n}}),Vc=["text","bold","mono","number","badge"],qc=e=>Vr(e).map(a=>{let[n,r,o]=a.split("|").map(s=>s.trim());return{header:n,key:r||n.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:Vc.includes(o)?o:"text"}}),Ks={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},Gc=e=>{let a=String(e).trim().toLowerCase();return Object.keys(Ks).find(n=>Ks[n].includes(a))||""},Ys=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",Ut=(e,a,n="/api/stats")=>[K("source","Read from",{group:"backend",placeholder:n,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),K("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:r=>r.source}),Ne("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:r=>r.source})],Ht=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),Js=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],Xs=["button","badge","segmented"],Kc=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},Yc=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,$e={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:Xs,empty:"Buttons"}},fields:[K("title","Title"),K("subtitle","Line under it"),Hr()],render:(e,a)=>C("header",a.attrs({class:"oui-header"}),C("div",{class:"oui-header-title"},e.icon&&C("span",{class:"oui-icon-tile"},a.icon(e.icon)),C("div",null,C("h1",null,e.title),e.subtitle&&C("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:Xs,empty:"Buttons"}},fields:[K("title","Title"),K("subtitle","Line under it"),wt("glass","Always glass",{hint:"See-through even when the app is solid."})],render:(e,a)=>{let n=a.slot("actions","div",{class:"oui-row"}),r=(e.title||e.subtitle||n)&&C("div",{class:"oui-card-header"},C("div",null,e.title&&C("h3",null,e.title),e.subtitle&&C("p",null,e.subtitle)),n);return C("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card"}),r,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[Ne("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[Ne("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>C("hr",a.attrs({}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[K("text","Text"),Ne("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...Ut("Which field to show, a.b for one inside another.","title")],render:(e,a)=>C(e.level||"h2",a.attrs(Ht(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Ve("text","Text",{hint:"A new line starts a new line."}),Ne("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),Ne("size","Size",[["","Normal"],["small","Small"]]),...Ut("Which field to show, a.b for one inside another.","message")],render:(e,a)=>C("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Ht(e)}),String(e.text||"").split(`
`).flatMap((n,r)=>r?[C("br"),n]:[n]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Ve("text","Text"),Ne("tone","Colour",Js)],render:(e,a)=>C("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[K("text","Text"),Ne("tone","Colour",[["none","Grey"],...Js]),wt("dot","A dot before the word")],render:(e,a)=>C("span",a.attrs({class:Ys(e.tone)}),e.dot&&C("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[K("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),K("alt","What it shows",{hint:"Read out to people who cannot see it."}),Ne("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>C("img",a.attrs({src:e.src||Yc,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Ve("text","Code")],render:(e,a)=>C("pre",a.attrs({}),C("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Ve("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>C("div",a.attrs({}),jt(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[K("label","Label"),K("value","Value"),...Ut("Which field holds the figure, a.b for one inside another.","orders.today")],render:(e,a)=>C("div",a.attrs({class:"oui-stat",...Ht(e)}),C("div",{class:"oui-stat-label"},e.label),C("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[K("label","Label"),K("value","Value"),...Ut("Which field holds the value, a.b for one inside another.","id")],render:(e,a)=>C("div",a.attrs({class:"oui-tile",...Ht(e)}),C("div",{class:"oui-tile-label"},e.label),C("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[K("label","Label"),K("value","Percent",{placeholder:"0\u2013100"}),...Ut("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let n=Math.max(0,Math.min(100,Number(e.value)||0));return C("div",a.attrs({"data-progress":!0,...Ht(e)}),C("div",{class:"oui-row",style:"justify-content: space-between"},C("span",{class:"oui-small"},e.label),C("span",{class:"oui-small oui-muted","data-percent":!0},`${n}%`)),C("div",{class:"oui-progress"},C("span",{style:`width: ${n}%`})))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Ve("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Ve("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),K("empty","When the list is empty"),...Ut("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let n=qc(e.columns),r=(o,s)=>o.kind==="badge"?C("td",null,s&&C("span",{class:Ys(Gc(s))},s)):o.kind==="bold"?C("td",null,C("b",null,s)):C("td",{class:o.kind==="mono"?"oui-mono":o.kind==="number"?"oui-num":null},s);return C("div",a.attrs({class:"oui-table-wrap"}),C("table",{class:"oui-table",...Ht(e),"data-empty":e.empty||null},C("thead",null,C("tr",null,n.map(o=>C("th",{"data-key":o.key,"data-kind":o.kind!=="text"?o.kind:null,class:o.kind==="number"?"oui-num":null},o.header)))),C("tbody",null,Vr(e.rows).map(o=>{let s=o.split("|").map(i=>i.trim());return C("tr",null,n.map((i,l)=>r(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[K("submit","Button"),Hr("icon","Button icon"),K("message","Says when sent",{hint:"In a toast at the foot of the screen."}),K("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),Ne("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),K("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>C("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),C("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},C("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[K("label","Label"),K("name","Name",{hint:"What the server gets it as."}),Ne("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),K("placeholder","Grey example inside"),K("value","Starts with"),K("hint","Hint under it"),wt("required","Must be filled in")],render:(e,a)=>{let n=a.fieldId(e.name);return C("div",a.attrs({}),C("label",{for:n},e.label),C("input",{id:n,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&C("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[K("label","Label"),K("name","Name",{hint:"What the server gets it as."}),K("placeholder","Grey example inside"),Ve("value","Starts with"),Ne("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),K("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return C("div",a.attrs({}),C("label",{for:n},e.label),C("textarea",{id:n,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&C("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[K("label","Label"),K("name","Name",{hint:"What the server gets it as."}),Ve("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),K("value","Picked at first",{hint:"The value of a choice."}),K("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return C("div",a.attrs({}),C("label",{for:n},e.label),C("select",{id:n,name:e.name||null},Wr(e.options).map(r=>C("option",{value:r.value!==r.label?r.value:null,selected:r.value===e.value},r.label))),e.hint&&C("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[K("label","Words beside it"),K("name","Name",{hint:"The server gets true or false."}),wt("checked","Ticked at first")],render:(e,a)=>C("label",a.attrs({class:"oui-check"}),C("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[K("label","Setting"),K("hint","Hint under it"),K("name","Name",{hint:"The server gets true or false."}),wt("checked","On at first")],render:(e,a)=>C("label",a.attrs({class:"oui-setting"}),C("span",null,e.label,e.hint&&C("span",{class:"oui-hint"},e.hint)),C("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[K("label","Label"),K("name","Name",{hint:"What the server gets it as."}),Ve("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),K("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>C("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&C("span",{class:"oui-label"},e.label),C("div",{class:"oui-choices"},Wr(e.options).map(n=>C("label",{class:"oui-check"},C("input",{type:"radio",name:e.name||null,value:n.value,checked:n.value===e.value}),n.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Ve("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),K("value","Picked at first"),K("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let n=Wr(e.options),r=n.some(o=>o.value===e.value)?e.value:n[0]&&n[0].value;return C("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),n.map(o=>C("button",{type:"button",role:"tab",value:o.value!==o.label?o.value:null,"aria-selected":String(o.value===r)},o.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[K("label","Words"),Hr(),Ne("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),wt("iconOnly","The icon alone",{hint:"The words become its tooltip."}),Ne("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),K("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},K("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),wt("newTab","In a new tab",{show:e=>e.action==="link"}),K("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),Ne("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),K("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let n=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),r=e.iconOnly&&e.icon,o={class:n,title:r?e.label:null,"aria-label":r?e.label:null},s=[e.icon&&a.icon(e.icon),!r&&e.label];if(e.action==="link")return C("a",a.attrs({...o,href:Kc(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return C("button",a.attrs({type:"button",...o,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},qr=["Layout","Content","Data","Forms","Actions"],va=()=>`b${Math.random().toString(36).slice(2,9)}`,Q=(e,a)=>{let n=$e[e],r={id:va(),type:e,props:{...n.props,...a}};return n.slots&&(r.slots=Object.fromEntries(Object.keys(n.slots).map(o=>[o,[]]))),r},Wt=(e,a,n)=>{if(!e)return!0;let r=$e[e].slots[a];return!r.accepts||r.accepts.includes(n)};var Zs=Object.keys(Ye),Gr={},Jc=e=>{if(!(e in Gr)){let a=document.createElement("div");lt(t("svg",null,Ye[e]),a),Gr[e]=a.firstChild?a.firstChild.innerHTML:""}return Gr[e]},fn=e=>Ye[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Jc(e)}</svg>`:"";var Kr=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
    --oui-field: rgb(228 228 231 / 0.6);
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
    box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.05);
}
.dark .oui-segmented { background: rgb(39 39 42 / 0.8); box-shadow: none; }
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
    box-shadow: var(--oui-panel-edge, none), 0 10px 25px rgb(0 0 0 / 0.15), 0 0 0 1px rgb(0 0 0 / 0.05);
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
    box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.15), 0 8px 10px -6px rgb(0 0 0 / 0.1), 0 0 0 1px rgb(0 0 0 / 0.05);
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
`;var Qs=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
  function applyAccent(id, fallback = DEFAULT_ACCENT) {
    if (typeof document === "undefined") return;
    const preset = findPreset(id) || findPreset(fallback) || findPreset(DEFAULT_ACCENT);
    const root = document.documentElement;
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

  // plain/entry.js
  var opts = document.currentScript && document.currentScript.dataset || {};
  var ACCENT_KEY = opts.accentKey || "accentColor";
  var DARK_KEY = opts.darkKey || "darkMode";
  var GLASS_KEY = opts.glassKey || "surfaceGlass";
  var DEFAULT = opts.defaultAccent || "blue";
  var picked = {};
  var dark = () => "dark" in picked ? picked.dark : readStoredDark(DARK_KEY);
  var accent = () => "accent" in picked ? picked.accent : readStoredAccent(ACCENT_KEY, DEFAULT);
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
  window.OneUI = {
    presets: ACCENT_PRESETS,
    // OneUI.toast('Saved.') or OneUI.toast('Synced', 'info').
    toast,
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
`;var ei=`// The app's own script, written by the One UI page builder: it shows one page
// at a time, does what the buttons say, sends the forms and fills the page
// with what the server answers. Plain JavaScript with no build step: change
// anything you like.
(() => {
    // ------------------------------------------------------------ the server

    // Where the server is. Every address in the page that starts with "/" is
    // read from here: '' for the server this page itself comes from, or a full
    // address such as 'https://api.example.com'.
    const API_BASE = '';

    // Sent with every request, say a token: { Authorization: 'Bearer \u2026' }.
    const API_HEADERS = {};

    // Every request goes through here, so this is the one place to change how
    // the app talks to its server. It answers with the parsed JSON, or throws
    // with the server's own message when the answer is not a 2xx.
    async function api(path, method = 'GET', body) {
        let url = /^[a-z]+:/i.test(path) ? path : API_BASE + path;
        const init = { method, headers: { Accept: 'application/json', ...API_HEADERS } };
        if (body !== undefined && method === 'GET') {
            url += (url.includes('?') ? '&' : '?') + new URLSearchParams(body);
        } else if (body !== undefined) {
            init.headers['Content-Type'] = 'application/json';
            init.body = JSON.stringify(body);
        }
        const res = await fetch(url, init);
        const type = res.headers.get('content-type') || '';
        const data = type.includes('json') ? await res.json() : await res.text();
        if (!res.ok) {
            // The server's own words: a JSON { message } or a short text. An
            // error page in HTML is not shown; its status is.
            const text = typeof data === 'string' && !/^\\s*</.test(data) && data.trim().slice(0, 200);
            const why = (data && (data.message || data.error)) || text || '';
            throw new Error(why || \`\${res.status} \${res.statusText}\`);
        }
        return data;
    }

    // What the page reads and sends is written on it, in data- attributes:
    //
    //   data-source="/api/stats"   read this address when the page is shown\u2026
    //   data-field="orders.today"  \u2026and show this field of the answer
    //   data-refresh="30"          \u2026and read it again every 30 seconds
    //
    //   a table      takes a list of objects; each <th data-key="\u2026"> is a field
    //   a form       data-source fills its fields by name; data-action="/api/\u2026"
    //                with data-method sends them as JSON when it is submitted
    //   a button     data-action calls the address, data-goto="page" opens a
    //                page, data-toast says something, data-reload reads the
    //                page's data again, data-confirm asks first

    // ------------------------------------------------------------ helpers

    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const pick = (data, path) => (path ? path.split('.').reduce((v, k) => (v == null ? v : v[k]), data) : data);
    const shown = (v) => (v == null ? '\u2014' : typeof v === 'number' ? v.toLocaleString() : String(v));
    const make = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    };

    // The colour of a status word in a badge column: green for done, amber
    // for waiting, red for failed. Add the words your server uses.
    const TONES = {
        success: ['active', 'approved', 'complete', 'completed', 'delivered', 'done', 'enabled', 'ok', 'online', 'paid', 'ready', 'running', 'success', 'yes'],
        warning: ['away', 'busy', 'draft', 'due', 'open', 'pending', 'processing', 'waiting', 'warning'],
        error: ['blocked', 'cancelled', 'canceled', 'declined', 'disabled', 'error', 'failed', 'no', 'offline', 'overdue', 'refunded', 'stopped'],
        info: ['info', 'new', 'shipped', 'updated'],
    };
    const toneOf = (word) => Object.keys(TONES).find((t) => TONES[t].includes(String(word).trim().toLowerCase()));

    // A message at the top of the page that is shown, for what went wrong.
    // A confirmation is a toast; an error stays until it is dealt with.
    function pageError(text) {
        const page = current();
        let box = page.querySelector(':scope > [data-page-error]');
        if (!text) { if (box) box.remove(); return; }
        if (!box) {
            box = make('div', 'oui-notice oui-notice-error');
            box.setAttribute('role', 'alert');
            box.dataset.pageError = '';
            page.prepend(box);
        }
        box.textContent = text;
    }

    // ------------------------------------------------------------ reading

    function fillTable(table, rows) {
        if (!Array.isArray(rows)) throw new Error('the answer is not a list (set the field the list is in)');
        const cols = $$('thead th', table).map((th) => ({ key: th.dataset.key, kind: th.dataset.kind || 'text' }));
        const body = table.tBodies[0] || table.createTBody();
        if (!rows.length) {
            const td = make('td', 'oui-muted', table.dataset.empty || 'Nothing here yet.');
            td.colSpan = cols.length;
            body.replaceChildren(make('tr'));
            body.rows[0].append(td);
            return;
        }
        body.replaceChildren(...rows.map((row) => {
            const tr = make('tr');
            for (const col of cols) {
                const v = pick(row, col.key);
                const td = tr.insertCell();
                if (col.kind === 'badge') {
                    const tone = toneOf(v);
                    if (v != null && v !== '') td.append(make('span', tone ? \`oui-badge oui-badge-\${tone}\` : 'oui-badge', shown(v)));
                } else if (col.kind === 'bold') {
                    td.append(make('b', '', shown(v)));
                } else {
                    td.textContent = shown(v);
                    if (col.kind === 'mono') td.className = 'oui-mono';
                    if (col.kind === 'number') td.className = 'oui-num';
                }
            }
            return tr;
        }));
    }

    function fillForm(form, data) {
        if (!data || typeof data !== 'object') return;
        for (const f of form.elements) {
            if (!f.name || !(f.name in data)) continue;
            const v = data[f.name];
            if (f.type === 'checkbox') f.checked = !!v;
            else if (f.type === 'radio') f.checked = f.value === String(v);
            else f.value = v == null ? '' : v;
        }
        for (const seg of $$('.oui-segmented[data-name]', form)) {
            if (seg.dataset.name in data) select(seg, String(data[seg.dataset.name]));
        }
    }

    // A number from 0 to 1 is a share, anything larger a percent.
    function fillProgress(box, v) {
        const n = Number(v) || 0;
        const pct = Math.max(0, Math.min(100, Math.round(n > 0 && n <= 1 ? n * 100 : n)));
        box.querySelector('.oui-progress > span').style.width = \`\${pct}%\`;
        const label = box.querySelector('[data-percent]');
        if (label) label.textContent = \`\${pct}%\`;
    }

    function fill(el, data) {
        const v = pick(data, el.dataset.field);
        if (el.matches('table')) fillTable(el, v);
        else if (el.matches('form')) fillForm(el, v);
        else if (el.matches('[data-progress]')) fillProgress(el, v);
        else if (el.matches('.oui-stat')) el.querySelector('.oui-stat-value').textContent = shown(v);
        else if (el.matches('.oui-tile')) el.querySelector('.oui-tile-value').textContent = shown(v);
        else el.textContent = shown(v);
    }

    async function load(el) {
        el.setAttribute('aria-busy', 'true');
        try {
            fill(el, await api(el.dataset.source));
            return true;
        } catch (e) {
            console.warn(\`Could not read \${el.dataset.source}:\`, e);
            pageError(\`Could not read \${el.dataset.source}: \${e.message}\`);
            return false;
        } finally {
            el.removeAttribute('aria-busy');
        }
    }

    // Everything the page that is shown reads, and the timers that read it
    // again. Only the page that is shown is read, and nothing while the
    // window is hidden.
    let timers = [];
    async function loadPage(page) {
        timers.forEach(clearInterval);
        timers = [];
        const sources = $$('[data-source]', page);
        const ok = await Promise.all(sources.map(load));
        if (ok.every(Boolean)) pageError('');
        for (const el of sources) {
            const every = Number(el.dataset.refresh);
            if (every > 0) timers.push(setInterval(() => { if (!document.hidden) load(el); }, every * 1000));
        }
    }

    // ------------------------------------------------------------ pages

    // Each page is a <section data-page="name">, shown when the address ends
    // in #name; the first page when it ends in nothing.
    const pages = $$('[data-page]');
    const current = () => pages.find((p) => \`#\${p.dataset.page}\` === location.hash) || pages[0];
    const appName = document.title;

    function route() {
        const page = current();
        for (const p of pages) p.hidden = p !== page;
        for (const a of $$('.oui-nav a')) {
            if (a.getAttribute('href') === \`#\${page.dataset.page}\`) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        }
        const title = page.querySelector('h1');
        document.title = title && pages.length > 1 ? \`\${title.textContent} \xB7 \${appName}\` : appName;
        const main = document.querySelector('.oui-main');
        if (main) main.scrollTop = 0;
        loadPage(page);
    }
    window.addEventListener('hashchange', route);

    // ------------------------------------------------------------ buttons

    function select(seg, value) {
        for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-selected', String((b.value || b.textContent) === value));
    }

    document.addEventListener('click', async (e) => {
        // A link to one of the pages changes only the address's #name, also
        // where the page sits in a frame whose base address is another's.
        const link = e.target.closest('a[href^="#"]');
        if (link && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
            const name = link.getAttribute('href').slice(1);
            if (pages.some((p) => p.dataset.page === name)) {
                e.preventDefault();
                if (location.hash !== \`#\${name}\`) location.hash = name;
                return;
            }
        }

        // A view switcher: mark the one picked and tell whoever listens, as
        // seg.addEventListener('change', (e) => e.detail).
        const tab = e.target.closest('.oui-segmented > button');
        if (tab) {
            const value = tab.value || tab.textContent;
            select(tab.parentNode, value);
            tab.parentNode.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: value }));
            return;
        }

        const b = e.target.closest('button[data-goto], button[data-toast], button[data-reload], button[data-action]');
        if (!b) return;
        if (b.dataset.confirm && !window.confirm(b.dataset.confirm)) return;
        if (b.dataset.goto) location.hash = b.dataset.goto;
        if (b.dataset.toast) OneUI.toast(b.dataset.toast);
        if ('reload' in b.dataset) {
            b.disabled = true;
            await loadPage(current());
            b.disabled = false;
        }
        if (b.dataset.action) {
            b.disabled = true;
            try {
                await api(b.dataset.action, b.dataset.method || 'POST');
                OneUI.toast(b.dataset.success || 'Done.');
                pageError('');
                await loadPage(current());
            } catch (err) {
                pageError(err.message);
            } finally {
                b.disabled = false;
            }
        }
    });

    // ------------------------------------------------------------ forms

    // The form's fields by name: a checkbox as true or false, a number as a
    // number, the picked radio's value and a view switcher's with data-name.
    function valuesOf(form) {
        const out = {};
        for (const f of form.elements) {
            if (!f.name || f.disabled || f.type === 'submit' || f.type === 'button') continue;
            if (f.type === 'checkbox') out[f.name] = f.checked;
            else if (f.type === 'radio') { if (f.checked) out[f.name] = f.value; }
            else if (f.type === 'number' || f.type === 'range') out[f.name] = f.value === '' ? null : Number(f.value);
            else out[f.name] = f.value;
        }
        for (const seg of $$('.oui-segmented[data-name]', form)) {
            const on = seg.querySelector('[aria-selected="true"]');
            out[seg.dataset.name] = on ? on.value || on.textContent : null;
        }
        return out;
    }

    // A form that cannot be sent says why inside itself, above its button.
    function formError(form, text) {
        let box = form.querySelector('[data-form-error]');
        if (!text) { if (box) box.remove(); return; }
        if (!box) {
            box = make('div', 'oui-notice oui-notice-error');
            box.setAttribute('role', 'alert');
            box.dataset.formError = '';
            box.style.marginTop = '1rem';
            form.lastElementChild.before(box);
        }
        box.textContent = text;
    }

    document.addEventListener('submit', async (e) => {
        const form = e.target;
        e.preventDefault();
        const data = valuesOf(form);
        formError(form, '');
        if (!form.dataset.action) {
            // Nowhere to send it yet: say it was saved, and show what would
            // have gone in the browser's console.
            console.info('Form (no data-action yet):', data);
            OneUI.toast(form.dataset.success || 'Saved.');
            return;
        }
        const buttons = $$('button[type="submit"]', form);
        buttons.forEach((b) => { b.disabled = true; });
        try {
            await api(form.dataset.action, form.dataset.method || 'POST', data);
            OneUI.toast(form.dataset.success || 'Saved.');
        } catch (err) {
            formError(form, err.message);
        } finally {
            buttons.forEach((b) => { b.disabled = false; });
        }
    });

    // ------------------------------------------------------------ appearance

    // The menu top right: light or dark, solid or glass, and the colour.
    // one-ui-plain.js remembers the choice.
    const look = document.querySelector('[data-look]');
    if (look) {
        const dark = look.querySelector('[data-look-dark]');
        const glass = look.querySelector('[data-look-glass]');
        const colours = look.querySelector('[data-look-colours]');
        const sync = () => {
            dark.checked = OneUI.dark;
            glass.checked = OneUI.glass;
            for (const b of colours.children) b.setAttribute('aria-pressed', String(b.dataset.accent === OneUI.accent));
        };
        for (const p of OneUI.presets) {
            const b = make('button', 'oui-swatch');
            b.type = 'button';
            b.title = p.label;
            b.setAttribute('aria-label', p.label);
            b.dataset.accent = p.id;
            b.style.background = b.style.color = \`rgb(\${p.shades[p.swatch || 600]})\`;
            b.addEventListener('click', () => { OneUI.setAccent(p.id); sync(); });
            colours.append(b);
        }
        dark.addEventListener('change', () => OneUI.setDark(dark.checked));
        glass.addEventListener('change', () => OneUI.setGlass(glass.checked));
        look.addEventListener('toggle', sync);
        sync();
    }

    // A menu closes on a click anywhere else and on Escape.
    const closeMenus = (except) => $$('details.oui-menu[open]').forEach((d) => { if (!d.contains(except)) d.open = false; });
    document.addEventListener('click', (e) => closeMenus(e.target));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(null); });

    route();
})();
`;var Jr=e=>{let a=new Set,n={};for(let r of e.pages){let o=String(r.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=o;for(let i=2;a.has(s);i+=1)s=`${o}-${i}`;a.add(s),n[r.id]=s}return n},ti=()=>["One UI by ",C("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),C("br"),"Designed by ",C("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],Yr=(e,a)=>{let n=$e[e.type];if(!n)return null;let r=l=>e.slots&&e.slots[l]||[],o=l=>a.edit?{"data-slot":`${e.id}:${l}`,"data-empty":n.slots[l].empty,class:n.slots[l].optional?"oui-optional":null}:{},s=(l,c)=>[l,c].filter(Boolean).join(" ")||null,i={attrs:l=>a.edit?{...l,"data-bid":e.id,"data-type":e.type}:l,slot:(l,c,d)=>{let p=r(l);if(!p.length&&n.slots[l].optional&&!a.edit)return null;let m=o(l);return C(c,{...d,...m,class:s(d&&d.class,m.class)},p.map(u=>Yr(u,a)))},container:(l,c,d)=>{let p=o(l);return C(c,i.attrs({...d,...p,class:s(d&&d.class,p.class)}),r(l).map(m=>Yr(m,a)))},icon:l=>l?jt(fn(l)):null,fieldId:l=>{let c=`f-${String(l||"field").replace(/[^\w-]+/g,"-")}`,d=c;for(let p=2;a.ids.has(d);p+=1)d=`${c}-${p}`;return a.ids.add(d),d},pageSlug:l=>a.slugs[l]||null};return n.render(e.props,i)},ni=(e,a,n)=>C("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:n,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map(r=>Yr(r,a))),ed=(e,a,n)=>{let r=i=>C("a",{href:`#${a.slugs[i.id]}`,"aria-current":i.id===n?"page":null,"data-page-id":a.edit?i.id:null},i.icon&&jt(fn(i.icon)),C("span",null,i.title)),o=e.pages.filter(i=>!i.section),s=[...new Set(e.pages.filter(i=>i.section).map(i=>i.section))];return C("nav",{class:"oui-nav","aria-label":"Pages"},o.map(r),s.map(i=>[C("div",{class:"oui-nav-section"},i),e.pages.filter(l=>l.section===i).map(r)]))},td=(e,a)=>C("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},C("div",{class:"oui-brand"},C("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),C("div",null,C("h2",null,e.name||"My app"),e.subtitle&&C("p",null,e.subtitle))),C("details",{class:"oui-menu","data-look":!0},C("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:"Appearance","aria-label":"Appearance"},jt(fn("sun"))),C("div",{class:"oui-menu-panel"},C("label",{class:"oui-setting"},"Dark",C("input",{type:"checkbox",class:"oui-switch","data-look-dark":!0})),C("label",{class:"oui-setting"},"Glass",C("input",{type:"checkbox",class:"oui-switch","data-look-glass":!0})),C("div",null,C("span",{class:"oui-label"},"Colour"),C("div",{class:"oui-row","data-look-colours":!0}))))),ri=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,oi=(e,a,n)=>{let r=ri(e),o=a.edit?e.pages.filter(i=>i.id===n):e.pages,s=n||e.pages[0]&&e.pages[0].id;return[td(e,a),r&&C("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},ed(e,a,s),C("p",{class:"oui-credits"},ti())),C("main",{class:"oui-main"},o.map((i,l)=>ni(i,a,!a.edit&&l>0)),C("p",{class:"oui-credits oui-main-credits"},ti()))]},Xr=e=>ri(e)?"oui-app":"oui-app oui-app-single",Zr=(e,a)=>({edit:a,slugs:Jr(e),ids:new Set}),si=(e,a)=>oi(e,Zr(e,!0),a).filter(Boolean).map(mn).join(""),ii=(e,a)=>{let n=Zr(e,!1),r=e.pages.find(o=>o.id===a)||e.pages[0];return`${gn(ni(r,n,!1))}
`},ai=e=>e.replace(/<\/(script)/gi,"<\\/$1"),ad=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,bn=(e,{inline:a=!0}={})=>{let n=Zr(e,!1),r=oi(e,n,null).filter(Boolean).map(c=>gn(c,"")).join(`

`),o=e.accent||"blue",s=ei.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(e.api||"")};`),i=JSON.stringify(e).replace(/</g,"\\u003c"),l=yt((e.logo||e.name||"A").slice(0,1));return["<!DOCTYPE html>",'<html lang="en">',"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${yt(e.name||"My app")}</title>`,`    <link rel="icon" href="${yt(ad(l))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${Kr}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script data-default-accent="${yt(o)}">
${ai(Qs)}
    <\/script>`:`    <script src="one-ui-plain.js" data-default-accent="${yt(o)}"><\/script>`,"</head>",`<body class="${Xr(e)}">`,"",r,"",`<script>
${ai(s)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${i}<\/script>`,"</body>","</html>",""].join(`
`)},li=e=>{let a=/<script type="application\/json" id="one-ui-builder">([\s\S]*?)<\/script>/.exec(e);if(!a)return null;try{let n=JSON.parse(a[1]);return n&&Array.isArray(n.pages)&&n.pages.length?n:null}catch{return null}},ci=Kr;var xe=(e,a,n=null,r="root")=>{for(let o=0;o<e.length;o+=1){let s=e[o];if(s.id===a)return{block:s,list:e,index:o,parent:n,slot:r};if(s.slots)for(let i of Object.keys(s.slots)){let l=xe(s.slots[i],a,s,i);if(l)return l}}return null},di=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",ui=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[n,r]=a.split(":"),o=xe(e.blocks,n);return!o||!o.block.slots||!o.block.slots[r]?null:{list:o.block.slots[r],parent:o.block,slot:r}},pi=(e,a)=>e.id===a||Object.values(e.slots||{}).some(n=>n.some(r=>pi(r,a))),ya=e=>({...e,id:va(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,n])=>[a,n.map(ya)]))}),mi=(e,a,n,r)=>{let o=xe(e.blocks,a),s=ui(e,n);if(!o||!s||s.parent&&pi(o.block,s.parent.id))return!1;let i=r;return o.list===s.list&&o.index<i&&(i-=1),o.list.splice(o.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,o.block),!0},Qr=(e,a,n,r)=>{let o=ui(e,n);return o?(o.list.splice(r==null?o.list.length:Math.max(0,Math.min(r,o.list.length)),0,a),!0):!1};var qt=(e,a,n)=>(e.slots[a]=n,e),Vt=(e,a)=>qt(Q("card",e),"body",a),eo=(e,a)=>qt(Q("columns",a),"body",e),hn=(e,a=[])=>qt(Q("header",e),"actions",a),Gt={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[hn({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[hn({title:e,subtitle:"How things stand today",icon:"main"},[Q("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),Q("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),eo([Q("stat",{label:"Orders today",value:"128",field:"orders"}),Q("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),Q("stat",{label:"New customers",value:"23",field:"customers"}),Q("stat",{label:"Open questions",value:"4",field:"questions"})]),qt(Vt({title:"Latest orders",subtitle:"The last few that came in"},[Q("table",{field:""})]),"actions",[Q("segmented",{options:`All
Paid
Pending`,value:"All"})]),eo([Vt({title:"This month"},[Q("progress",{label:"Monthly goal",value:"64"}),Q("progress",{label:"Storage used",value:"38"})]),Vt({title:"Messages"},[Q("notice",{tone:"success",text:"All payments went through last night."}),Q("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[hn({title:e,subtitle:"How the shop runs",icon:"settings"}),eo([Vt({title:"Shop",subtitle:"Sent to the server when saved"},[qt(Q("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[Q("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),Q("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),Q("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),Q("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),Q("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),Vt({title:"Payment",subtitle:"What customers can pay with"},[qt(Q("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[Q("checkbox",{label:"Card",name:"card",checked:!0}),Q("checkbox",{label:"PayPal",name:"paypal",checked:!0}),Q("checkbox",{label:"Invoice",name:"invoice",checked:!1}),Q("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[hn({title:e,subtitle:"Everyone who ordered",icon:"user"},[Q("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),Q("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),Vt({title:"",subtitle:""},[Q("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]}},wa=(e,a)=>{let n=Gt[e]||Gt.blank,r=a||n.page.title;return{id:va(),title:r,icon:n.page.icon,section:"",blocks:n.blocks(r)}},to=()=>({v:1,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",nav:"auto",api:"",pages:[wa("dashboard","Dashboard"),wa("list","Customers"),{...wa("settings","Settings"),section:"Admin"}]});var nd=`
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
.oui-optional:empty { display: none; }
.is-dragging .oui-optional:empty { display: flex; min-height: 2rem; min-width: 6rem; }
.is-drop-target:empty { border-color: rgb(var(--accent-500)); background: rgb(var(--accent-500) / 0.08); }
#drop-line { position: fixed; z-index: 1000; display: none; pointer-events: none; border-radius: 2px; background: rgb(var(--accent-500)); box-shadow: 0 0 0 2px rgb(var(--accent-500) / 0.25); }
#sel-tag {
  position: fixed; z-index: 1000; display: none; pointer-events: none; padding: 2px 6px; border-radius: 4px;
  font: 600 11px/16px ui-sans-serif, system-ui, sans-serif; color: rgb(var(--accent-on)); background: rgb(var(--accent-500));
}
`,rd="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",od=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${rd}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${ci}</style><style>${nd}</style></head><body class="oui-app"></body></html>`,sd=1080,id={desktop:null,tablet:820,phone:390},ld=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},ao=(e,a,n,r)=>{let o=e.elementFromPoint(a,n);if(!o||r.id&&o.closest(`[data-bid="${r.id}"]`))return null;let s=o.closest("[data-slot]"),i=null;for(;s;){let b=s.dataset.slot,[f,y]=b==="@root"?[null,null]:b.split(":"),x=f&&e.querySelector(`[data-bid="${f}"]`);if(!x||Wt(x.dataset.type,y,r.type))break;i=x,s=x.parentElement&&x.parentElement.closest("[data-slot]")}if(!s)return null;let l=Array.from(s.children).filter(b=>b.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=ld(s),d=i;if(!d){let b=1/0;for(let f of l){let y=f.getBoundingClientRect(),x=Math.max(y.left-a,0,a-y.right)+4*Math.max(y.top-n,0,n-y.bottom);x<b&&(b=x,d=f)}}let p=d.getBoundingClientRect(),m=c&&n>=p.top&&n<=p.bottom,u=m?a<p.left+p.width/2:n<p.top+p.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(u?0:1),slot:s,best:d,before:u,across:m,kids:l}},xn=(e,a)=>{let n=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){n.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),n.style.display="none";return}let r=a.best.getBoundingClientRect(),o=a.kids.indexOf(a.best),s=a.kids[a.before?o-1:o+1],i=s&&s.getBoundingClientRect(),l=n.style;if(a.across){let c=a.before?r.left:r.right,d=i&&Math.abs(i.top-r.top)<r.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${r.top}px`,width:"3px",height:`${r.height}px`})}else{let c=a.before?r.top:r.bottom,d=i&&(a.before?i.bottom<=r.top:i.top>=r.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${r.left}px`,top:`${d-1.5}px`,width:`${r.width}px`,height:"3px"})}},cd=({project:e,pageId:a,selected:n,device:r,drag:o,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let p=H(null),m=H(null),[u,b]=w(null),[f,y]=w({w:0,h:0}),x=H({});x.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:n},O(()=>{let N=new ResizeObserver(([I])=>y({w:I.contentRect.width,h:I.contentRect.height}));return N.observe(p.current),()=>N.disconnect()},[]);let S=N=>{let I=N.getElementById("sel-tag"),V=x.current.selected,q=V&&V!=="@app"&&N.querySelector(`[data-bid="${V}"]`);if(!I)return;if(!q){I.style.display="none";return}let U=q.getBoundingClientRect();I.textContent=($e[q.dataset.type]||{}).label||"",Object.assign(I.style,{display:"block",left:`${Math.max(0,U.left-2)}px`,top:`${Math.max(0,U.top-22)}px`})},T=()=>{let N=m.current.contentDocument,I=null,V=()=>{o.current=null,I=null,xn(N,null),N.body.classList.remove("is-dragging"),N.querySelectorAll(".is-dragged").forEach(M=>M.classList.remove("is-dragged"))};N.addEventListener("click",M=>{if(M.preventDefault(),U)return;let j=M.target.closest("[data-page-id]");if(j){x.current.onPage(j.dataset.pageId);return}let E=M.target.closest("[data-bid]");x.current.onSelect(E?E.dataset.bid:null)},!0),N.addEventListener("submit",M=>M.preventDefault(),!0),N.addEventListener("contextmenu",M=>{if(M.preventDefault(),q&&q.moving)return;let j=m.current.getBoundingClientRect(),E=j.width/m.current.offsetWidth||1,P=M.target.closest("[data-bid]");x.current.onMenu({id:P?P.dataset.bid:null,x:j.left+M.clientX*E,y:j.top+M.clientY*E})}),N.addEventListener("keydown",M=>x.current.onKey(M)),N.addEventListener("scroll",()=>S(N),!0);let q=null,U=!1;N.addEventListener("dragstart",M=>M.preventDefault()),N.addEventListener("pointerdown",M=>{if(M.button!==0||M.pointerType==="touch")return;let j=M.target.closest("[data-bid]");!j||j.dataset.bid==="@app"||(q={el:j,id:j.dataset.bid,type:j.dataset.type,x:M.clientX,y:M.clientY,moving:!1})}),N.addEventListener("pointermove",M=>{if(!q)return;if(!q.moving){if(Math.hypot(M.clientX-q.x,M.clientY-q.y)<6)return;q.moving=!0,o.current={id:q.id,type:q.type},x.current.onSelect(q.id),q.el.classList.add("is-dragged"),N.body.classList.add("is-dragging","is-moving");try{q.el.setPointerCapture(M.pointerId)}catch{}}let j=N.defaultView,E=N.querySelector(".oui-main"),P=M.clientY<40?-14:M.clientY>j.innerHeight-40?14:0;P&&(E&&E.scrollHeight>E.clientHeight?E.scrollTop+=P:j.scrollBy(0,P)),I=ao(N,M.clientX,M.clientY,o.current),xn(N,I)});let J=M=>{if(!q)return;let j=q;if(q=null,!j.moving)return;let E=M.type==="pointerup"?I:null;V(),N.body.classList.remove("is-moving"),U=!0,setTimeout(()=>{U=!1},0),E&&x.current.onDrop({id:j.id,type:j.type},E.key,E.index)};N.addEventListener("pointerup",J),N.addEventListener("pointercancel",J),N.addEventListener("dragover",M=>{o.current&&(I=ao(N,M.clientX,M.clientY,o.current),xn(N,I),I&&(M.preventDefault(),M.dataTransfer.dropEffect=o.current.id?"move":"copy"))}),N.addEventListener("dragleave",M=>{(!M.relatedTarget||M.relatedTarget.ownerDocument!==N)&&(I=null,xn(N,null))}),N.addEventListener("drop",M=>{M.preventDefault();let j=o.current,E=I||j&&ao(N,M.clientX,M.clientY,j);V(),j&&E&&x.current.onDrop(j,E.key,E.index)}),N.addEventListener("dragend",V),N.clearDrag=V,b(N)};O(()=>{if(!u)return;let N=()=>{o.current&&u.body.classList.add("is-dragging")},I=()=>u.clearDrag();return document.addEventListener("dragstart",N),document.addEventListener("dragend",I),()=>{document.removeEventListener("dragstart",N),document.removeEventListener("dragend",I)}},[u]),O(()=>{if(!u)return;let N=document.documentElement,I=()=>{u.documentElement.classList.toggle("dark",N.classList.contains("dark")),u.documentElement.classList.toggle("glass",N.classList.contains("glass")),u.documentElement.setAttribute("style",N.getAttribute("style")||"")};I();let V=new MutationObserver(I);return V.observe(N,{attributes:!0,attributeFilter:["class","style"]}),()=>V.disconnect()},[u]),O(()=>{if(!u)return;let N=u.querySelector(".oui-main"),I=N?N.scrollTop:0,V=u.scrollingElement?u.scrollingElement.scrollTop:0;u.body.className=Xr(e);let q=u.createElement("template");q.innerHTML=`${si(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,q.content.querySelectorAll("meta, base").forEach(J=>J.remove()),u.body.replaceChildren(q.content);let U=u.querySelector(".oui-main");U&&(U.scrollTop=I),u.scrollingElement&&(u.scrollingElement.scrollTop=V)},[u,e,a]),O(()=>{if(!u)return;u.querySelectorAll(".is-selected").forEach(I=>I.classList.remove("is-selected"));let N=n&&u.querySelector(`[data-bid="${n}"]`);if(N){N.classList.add("is-selected");let I=N.getBoundingClientRect(),V=u.defaultView;(I.bottom<0||I.top>V.innerHeight)&&N.scrollIntoView({block:"center"})}S(u)},[u,e,a,n]);let B=id[r]||Math.max(f.w,sd),L=f.w?Math.min(1,f.w/B):1,$=r!=="desktop";return t("div",{ref:p,className:`relative h-full w-full overflow-hidden rounded-2xl ${$?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:od,sandbox:"allow-same-origin allow-scripts",onLoad:T,className:`absolute top-0 border-0 bg-transparent ${$?"rounded-2xl shadow-xl ring-1 ring-black/10":"rounded-2xl"}`,style:{width:`${B}px`,height:`${f.h/L}px`,left:`${Math.max(0,(f.w-B*L)/2)}px`,transform:`scale(${L})`,transformOrigin:"top left"}}))},gi=cd;var vn=({icon:e,title:a,subtitle:n,actions:r,children:o})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Ee,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},n))),r&&t("div",{className:"flex items-center gap-0.5 shrink-0"},r)),t("div",{className:"p-3 space-y-3"},o)),dd=({value:e,onChange:a,optional:n})=>{let[r,o]=w(!1),[s,i]=w(""),l=Zs.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>o(!r),"aria-expanded":r,className:`${_e} flex! items-center gap-2 text-left`},e?t(A,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(A,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${r?"rotate-180":""}`})),r&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:_e,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},n&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),o(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(A,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),o(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(A,{icon:c}))))))},ud=({f:e,value:a,onChange:n,pages:r})=>{let o=`insp-${e.key}`,s=e.hint&&t("p",{className:ft},e.hint);if(e.type==="toggle")return t("div",null,t(ze,{size:"sm",checked:!!a,onChange:n},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:o,rows:e.rows||3,spellcheck:!e.mono,className:`${_e} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>n(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...r.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:o,className:_e,value:a??"",onChange:c=>n(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t(dd,{value:a,onChange:n,optional:!0}):i=t("input",{id:o,className:_e,value:a??"",placeholder:e.placeholder,onInput:l=>n(l.currentTarget.value)});return t("div",null,t("label",{className:Ae,htmlFor:e.type==="icon"?void 0:o},e.label),i,s)},yn=({fields:e,values:a,onChange:n,pages:r})=>e.filter(o=>!o.show||o.show(a)).map(o=>t(ud,{key:o.key,f:o,value:a[o.key],onChange:s=>n(o.key,s),pages:r})),fi=({block:e,pages:a,onProp:n,onParent:r,onUp:o,onDown:s,onCopy:i,onDelete:l})=>{let c=$e[e.type],d=c.fields.filter(m=>m.group!=="backend"),p=c.fields.filter(m=>m.group==="backend");return t(h,null,t(vn,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(h,null,r&&t(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Pick what holds it"),t(F,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:o},"Move up (Alt+\u2191)"),t(F,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(yn,{fields:d,values:e.props,onChange:n,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),p.length>0&&t(vn,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(yn,{fields:p,values:e.props,onChange:n,pages:a})))},bi=({project:e,page:a,onPage:n,onLeft:r,onRight:o,onCopy:s,onDelete:i})=>t(vn,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${Jr(e)[a.id]}`,actions:t(h,null,t(F,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Earlier in the page list"),t(F,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:o},"Later in the page list"),t(F,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(yn,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:n})),no=({project:e,onApp:a,onRestart:n})=>t(vn,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(yn,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"select",options:tt.map(r=>[r.id,r.label]),hint:"For a first visit. Each visitor can pick another top right, and it is remembered."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(r,o)=>a(r,r==="logo"?o.slice(0,2):o)}),t("div",{className:"pt-1"},t(F,{variant:"secondary",size:"xs",icon:"rollback",onClick:n},"Start again from the sample")));var xi="oneui_builder",pd=100,md=()=>{try{let e=JSON.parse(localStorage.getItem(xi));if(e&&Array.isArray(e.pages)&&e.pages.length)return e}catch{}return to()},ro=e=>JSON.parse(JSON.stringify(e)),vi=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,yi=(e,a)=>{let n=URL.createObjectURL(new Blob([a],{type:"text/html"})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},hi=e=>{let a=Q(e);return e==="form"&&(a.slots.body=[Q("input")]),a},gd=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),qr.map(n=>t("div",{key:n},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},n),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries($e).filter(([,r])=>r.group===n).map(([r,o])=>t("button",{key:r,type:"button",draggable:!0,title:o.hint||o.label,onDragStart:s=>{e.current={type:r},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",r)},onDragEnd:()=>{e.current=null},onClick:()=>a(r),className:`${Te} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(A,{icon:o.icon,size:18}),t("span",{className:"max-w-full truncate"},o.label))))))),fd=({open:e,onClose:a,project:n,pageId:r})=>{let[o,s]=w("app"),[i,l]=w("inline"),c=ta(()=>e?o==="app"?bn(n,{inline:i==="inline"}):ii(n,r):"",[e,o,i,n,r]),d=n.pages.find(p=>p.id===r);return t(Se,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(h,null,t(F,{variant:"secondary",icon:"close",onClick:a},"Close"),t(F,{variant:"secondary",icon:"copy",onClick:async()=>de(await nn(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),o==="app"&&t(F,{icon:"download",onClick:()=>yi(vi(n),c)},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(He,{value:o,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`}]}),o==="app"&&t(He,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},o==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(h,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},bd=({open:e,onClose:a,onAdd:n})=>{let[r,o]=w("blank"),[s,i]=w("");O(()=>{e&&(o("blank"),i(""))},[e]);let l=()=>n(r,s.trim()||Gt[r].page.title);return t(Se,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:Ae,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:_e,value:s,placeholder:Gt[r].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:Ae},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(Gt).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>o(c),"aria-pressed":r===c,className:`${Te} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${r===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(A,{icon:d.icon,size:20,className:r===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Je=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),hd=({open:e,onClose:a})=>t(Se,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Je,null,"https://api.example.com"),". It is ",t(Je,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Je,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Je,null,"/api/stats")," and field ",t(Je,null,"orders.today")," shows ",t(Je,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Je,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Je,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Je,null,"data-")," attribute on its element, and the script explains itself."))),xd=(e,a,n,r="auto")=>{let o=n&&n!=="@app"&&xe(e.blocks,n);if(!o)return{key:"@root",index:null};if(r!=="after"){let i=$e[o.block.type],c=(i.slots?Object.keys(i.slots).sort((d,p)=>+!!i.slots[d].optional-+!!i.slots[p].optional):[]).find(d=>Wt(o.block.type,d,a));if(c)return{key:`${o.block.id}:${c}`,index:null};if(r==="inside")return null}let s=o;for(;s&&!Wt(s.parent&&s.parent.type,s.slot,a);)s=s.parent?xe(e.blocks,s.parent.id):null;return s?{key:di(s),index:s.index+1}:{key:"@root",index:null}},oo=(e,a=()=>!0)=>qr.map(n=>({label:n,items:Object.entries($e).filter(([r,o])=>o.group===n&&a(r)).map(([r,o])=>({label:o.label,icon:o.icon,onClick:()=>e(r)}))})).filter(n=>n.items.length),vd=({theme:e,onExit:a})=>{let[n,r]=w(md),[o,s]=w(()=>n.pages[0].id),[i,l]=w(null),[c,d]=w("desktop"),[p,m]=w(null),[u,b]=w(""),[f,y]=w(null),x=H({past:[],future:[],key:null,at:0}),S=H(null),T=H(null),B=H(null),L=H(null),$=n.pages.find(v=>v.id===o)||n.pages[0];O(()=>{let v=setTimeout(()=>{try{localStorage.setItem(xi,JSON.stringify(n))}catch{}},300);return()=>clearTimeout(v)},[n]);let N=(v,D=null)=>{let R=x.current,Y=Date.now();D&&D===R.key&&Y-R.at<1500||(R.past.push(JSON.stringify(n)),R.past.length>pd&&R.past.shift()),R.future=[],R.key=D,R.at=Y;let te=ro(n);v(te,te.pages.find(Z=>Z.id===$.id)||te.pages[0]),r(te)},I=v=>{let D=JSON.parse(v);r(D),D.pages.some(R=>R.id===o)||s(D.pages[0].id),i&&i!=="@app"&&!D.pages.some(R=>xe(R.blocks,i))&&l(null)},V=()=>{let v=x.current;v.past.length&&(v.future.push(JSON.stringify(n)),v.key=null,I(v.past.pop()))},q=()=>{let v=x.current;v.future.length&&(v.past.push(JSON.stringify(n)),v.key=null,I(v.future.pop()))},U=i&&i!=="@app"?xe($.blocks,i):null,J=(v,D,R)=>{let Y=!1;N((te,Z)=>{let ye=xd(Z,v.type,D,R);ye&&(Y=Qr(Z,v,ye.key,ye.index))}),Y&&l(v.id)},M=(v,D=i,R="auto")=>J(hi(v),D,R),j=(v,D,R)=>{if(v.id)N((Y,te)=>mi(te,v.id,D,R)),l(v.id);else{let Y=hi(v.type);N((te,Z)=>Qr(Z,Y,D,R)),l(Y.id)}},E=(v,D)=>N((R,Y)=>{xe(Y.blocks,i).block.props[v]=D},`${i}:${v}`),P=(v,D=i)=>{!D||!xe($.blocks,D)||N((R,Y)=>{let te=xe(Y.blocks,D),Z=te.index+v;Z<0||Z>=te.list.length||(te.list.splice(te.index,1),te.list.splice(Z,0,te.block))})},re=(v=i)=>{let D=v&&xe($.blocks,v);if(!D)return;let R=ya(D.block);N((Y,te)=>{let Z=xe(te.blocks,v);Z.list.splice(Z.index+1,0,R)}),l(R.id)},ie=(v=i)=>{let D=v&&xe($.blocks,v);if(!D)return;let R=D.list[D.index+1]||D.list[D.index-1]||D.parent;N((Y,te)=>{let Z=xe(te.blocks,v);Z.list.splice(Z.index,1)}),l(R?R.id:null)},ve=(v=i)=>{let D=v&&xe($.blocks,v);D&&(T.current=ro(D.block))},le=(v=i)=>{ve(v),ie(v)},ne=(v=i,D="after")=>{T.current&&J(ya(T.current),v,D)},pe=(v,D)=>N((R,Y)=>{Y[v]=D},`page:${$.id}:${v}`),Me=(v,D)=>N(R=>{R[v]=D},`app:${v}`),Oe=(v,D)=>{let R=wa(v,D);N(Y=>{Y.pages.splice(Y.pages.findIndex(te=>te.id===$.id)+1,0,R)}),s(R.id),l(null),m(null)},Ce=v=>N(D=>{let R=D.pages.findIndex(te=>te.id===$.id),Y=R+v;Y<0||Y>=D.pages.length||D.pages.splice(Y,0,D.pages.splice(R,1)[0])}),Xe=()=>{let v={...ro($),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${$.title} (copy)`};v.blocks=v.blocks.map(ya),N(D=>{D.pages.splice(D.pages.findIndex(R=>R.id===$.id)+1,0,v)}),s(v.id),l(null)},_a=()=>{let v=n.pages.findIndex(R=>R.id===$.id),D=n.pages[v+1]||n.pages[v-1];N(R=>{R.pages=R.pages.filter(Y=>Y.id!==$.id)}),s(D.id),l(null),m(null),de(`\u201C${$.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},kt=v=>{N(D=>{Object.keys(D).forEach(R=>delete D[R]),Object.assign(D,v)}),s(v.pages[0].id),l(null)},_t=()=>{kt(to()),m(null)},Ie=()=>{let v=window.open("","_blank");if(!v){de("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}v.opener=null;let D=v.document;D.title=`${n.name||"My app"} (preview)`;let R=D.createElement("style");R.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",D.head.appendChild(R);let Y=D.createElement("iframe");Y.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),Y.setAttribute("title",n.name||"My app"),Y.srcdoc=bn(n),D.body.appendChild(Y)},ot=()=>yi(vi(n),bn(n)),Nt=async v=>{if(!v)return;let D=await v.text(),R=li(D);if(!R)try{let Z=JSON.parse(D);Z&&Array.isArray(Z.pages)&&Z.pages.length&&(R=Z)}catch{}if(!R){b(`${v.name} was not made with the page builder, so there is nothing in it to open here.`);return}b(""),kt(R),de(`Opened ${v.name}.`);let Y=Z=>(Z||[]).reduce((ye,qe)=>ye+(qe.type==="html"?1:0)+Object.values(qe.slots||{}).reduce((St,Pe)=>St+Y(Pe),0),0),te=R.pages.reduce((Z,ye)=>Z+Y(ye.blocks),0);te&&b(`${v.name} has HTML of its own in ${te===1?"one place":`${te} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the HTML elements) before you use it.`)},Mt=({id:v,x:D,y:R})=>{let Y=!!T.current,te=Y&&T.current.type;if(v==="@app"){l("@app"),y({x:D,y:R,title:n.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:Ie},{label:"Download",icon:"download",onClick:ot}]});return}let Z=v&&xe($.blocks,v);if(!Z){l(null),y({x:D,y:R,title:$.title,items:[{label:"Add",icon:"plus",items:oo(Pe=>M(Pe,null))},{label:"Paste",icon:"download",disabled:!Y,onClick:()=>ne(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!x.current.past.length,onClick:V},{label:"Redo",icon:"refresh",disabled:!x.current.future.length,onClick:q}]});return}l(v);let ye=$e[Z.block.type],qe=!!ye.slots,St=Pe=>qe&&Object.keys(ye.slots).some($t=>Wt(Z.block.type,$t,Pe));y({x:D,y:R,title:ye.label,items:[{label:"Add after it",icon:"plus",items:oo(Pe=>M(Pe,v,"after"))},qe&&{label:"Add inside it",icon:"layers",items:oo(Pe=>M(Pe,v,"inside"),St)},"separator",{label:"Cut",icon:"swap",onClick:()=>le(v)},{label:"Copy",icon:"copy",onClick:()=>ve(v)},{label:"Paste after it",icon:"download",disabled:!Y,onClick:()=>ne(v,"after")},qe&&{label:"Paste inside it",icon:"download",disabled:!Y||!St(te),onClick:()=>ne(v,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>re(v)},"separator",{label:"Move up",icon:"arrowUp",disabled:Z.index===0,onClick:()=>P(-1,v)},{label:"Move down",icon:"arrowDown",disabled:Z.index===Z.list.length-1,onClick:()=>P(1,v)},Z.parent&&{label:`Pick the ${$e[Z.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(Z.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>ie(v)}]})},Ct=H(null);Ct.current=v=>{let D=v.target;if(p||f||D&&D.closest&&D.closest('input, textarea, select, [contenteditable="true"]'))return;let R=v.ctrlKey||v.metaKey,Y=v.key.toLowerCase();R&&Y==="z"?(v.preventDefault(),v.shiftKey?q():V()):R&&Y==="y"?(v.preventDefault(),q()):R&&Y==="d"&&U?(v.preventDefault(),re()):R&&Y==="c"&&U?(v.preventDefault(),ve()):R&&Y==="x"&&U?(v.preventDefault(),le()):R&&Y==="v"&&T.current?(v.preventDefault(),ne()):(v.key==="Delete"||v.key==="Backspace")&&U?(v.preventDefault(),ie()):v.altKey&&v.key==="ArrowUp"&&U?(v.preventDefault(),P(-1)):v.altKey&&v.key==="ArrowDown"&&U?(v.preventDefault(),P(1)):v.key==="Escape"&&l(null)},O(()=>{let v=D=>Ct.current(D);return document.addEventListener("keydown",v),()=>document.removeEventListener("keydown",v)},[]);let Na=x.current;return t("div",{ref:B,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(F,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(A,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:V,disabled:!Na.past.length},"Undo (Ctrl+Z)"),t(F,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:q,disabled:!Na.future.length},"Redo (Ctrl+Y)"),t(F,{variant:"secondary",icon:"upload",onClick:()=>L.current.click()},"Open"),t(F,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(F,{variant:"outline",icon:"external",onClick:Ie},"Preview"),t(F,{icon:"download",onClick:ot},"Download"),t(F,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(Lt,{...e}))),t("input",{ref:L,type:"file",accept:".html,.htm,.json",className:"hidden",onChange:v=>{Nt(v.currentTarget.files[0]),v.currentTarget.value=""}}),t("div",{className:"flex flex-wrap items-center gap-2"},t(He,{value:$.id,onChange:v=>{s(v),l(null)},items:n.pages.map(v=>({id:v.id,label:v.title||"Untitled"}))}),t(F,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(He,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),u&&t(Bt,{tone:"error",onClose:()=>b("")},u),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(gd,{drag:S,onAdd:v=>M(v)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(gi,{project:n,pageId:$.id,selected:i,device:c,drag:S,onSelect:l,onPage:v=>{s(v),l(null)},onDrop:j,onKey:v=>Ct.current(v),onMenu:Mt})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},U?t(fi,{block:U.block,pages:n.pages,onProp:E,onParent:U.parent?()=>l(U.parent.id):null,onUp:()=>P(-1),onDown:()=>P(1),onCopy:()=>re(),onDelete:()=>ie()}):t(h,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(no,{project:n,onApp:Me,onRestart:()=>m("restart")}),t(bi,{project:n,page:$,onPage:pe,onLeft:()=>Ce(-1),onRight:()=>Ce(1),onCopy:Xe,onDelete:()=>m("delete-page")}),i!=="@app"&&t(no,{project:n,onApp:Me,onRestart:()=>m("restart")})))),t(gt,{menu:f,onClose:()=>y(null)}),t(fd,{open:p==="code",onClose:()=>m(null),project:n,pageId:$.id}),t(bd,{open:p==="page",onClose:()=>m(null),onAdd:Oe}),t(hd,{open:p==="help",onClose:()=>m(null)}),t(Se,{isOpen:p==="delete-page",onClose:()=>m(null),title:`Delete \u201C${$.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:_a,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Se,{isOpen:p==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:_t,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(la,null))},wi=vd;var ee=new URLSearchParams(location.search);ee.has("dark")&&ke("darkMode",ee.get("dark")==="1");ee.has("accent")&&ke("accentColor",ee.get("accent"));ee.has("glass")&&ke("surfaceGlass",ee.get("glass")==="1");ee.has("wallpaper")&&ke("wallpaper",ee.get("wallpaper"));ee.has("layout")&&ke("uiLayout",ee.get("layout"));if(ee.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var yd=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],wd=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",kd=e=>`${Math.round(e*100)}%`,wn=({label:e,value:a,detail:n,color:r})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},kd(a))),t(bt,{value:a,tone:r||wd(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},n)),_d=()=>{let[e]=w(Rr),[a]=w(()=>pn(5)),[n]=w(()=>zr(5)),[r]=w(()=>Br(5)),[o,s]=w("details"),[i,l]=xr("overview"),[c,d]=w(!1),[p,m]=w(ee.get("help")==="1"),u=a.filter(f=>f.status!=="success").length,b=()=>{d(!0),setTimeout(()=>{d(!1),de("Up to date.")},700)};return t("div",{className:"space-y-6"},t(Ue,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t(vr,{on:i,onChange:l,onRefresh:b,busy:c,every:30}),t(F,{icon:"plus"},"New task")),t(Se,{isOpen:p,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(wn,{label:"Progress",value:e.progress,detail:`${G(10,60)} of ${G(61,90)} tasks done`,color:"bg-blue-500"}),t(wn,{label:"Budget used",value:e.budget,detail:`\u20AC${G(2,40)},${G(100,999)} of \u20AC${G(41,60)},000`}),t(wn,{label:"Storage",value:e.storage,detail:`${G(2,40)} GB of 50 GB`}),t(wn,{label:"Happiness",value:e.happiness,detail:`From ${G(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(hr,{className:"xl:col-span-2",value:o,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:u?`${u} away or offline`:"Everyone online",icon:"user",iconTone:u?"text-amber-500":"text-green-600"}]},o==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Project ID",value:e.id}),t(ge,{label:"Owner",value:e.owner,mono:!1}),t(ge,{label:"Contact",value:Us(e.owner)}),t(ge,{label:"Office",value:e.city,mono:!1}),t(ge,{label:"Started",value:e.created,mono:!1}),t(ge,{label:"Version",value:Or()})):t("div",{className:"space-y-2"},a.map(f=>t("div",{key:f.name,className:`${Te} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(A,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},f.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.role))),t(be,{status:f.status,label:f.statusLabel}))))),t(oe,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},r.map((f,y)=>t("li",{key:y,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},f.who," ",f.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.ago))))))),t(oe,{title:"Tasks",subtitle:`${n.filter(f=>f.done).length} of ${n.length} done`,icon:"check",actions:t(F,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,n.map(f=>t("tr",{key:f.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},f.title),t("td",{className:"text-gray-600 dark:text-gray-300"},f.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},f.due),t("td",null,t(be,{status:f.status,label:f.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(F,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(F,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},Kt=({title:e,subtitle:a,icon:n,children:r})=>t(oe,{title:e,subtitle:a,icon:n},r),Yt=({children:e})=>t("div",{className:`${Te} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),Nd=()=>{let[e,a]=w("status"),[n]=w(()=>Fr());return t(ba,{side:"left",value:e,onChange:a,label:"Server views",actions:t(F,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${G(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${n.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(Le,{label:"CPU",pct:n.cpu}),t(Le,{label:"Memory",pct:n.memory}),t(Le,{label:"Storage",pct:n.storage})),e==="storage"&&t("div",{className:"space-y-3"},n.volumes.map(r=>t("div",{key:r.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,r.name),t("span",null,r.pct,"%")),t(bt,{value:r.pct/100,tone:r.pct>=90?"bg-red-500":r.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(Yt,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(rt,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${G(10,99)}`,mono:!0}]})),t(Yt,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(rt,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(Yt,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(be,{status:"error",label:"Storage"})),t(Yt,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(be,{status:"warning",label:"Network"}))))},Md=()=>{let[e,a]=w(!0),[n,r]=w(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(ze,{checked:e,onChange:a},"Email me when a task is done"),t(ze,{checked:n,onChange:r},"Show finished tasks"))},Cd=()=>{let[e,a]=w("overview"),[n]=w(Rr),[r]=w(()=>zr(4)),[o]=w(()=>pn(3)),s=r.filter(i=>!i.done).length;return t(ba,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:n.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${r.length-s} of ${r.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${o.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Owner",value:n.owner,mono:!1}),t(ge,{label:"Project ID",value:n.id}),t(ge,{label:"Office",value:n.city,mono:!1}),t(ge,{label:"Started",value:n.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(n.progress*100),"%")),t(bt,{value:n.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},r.map(i=>t(Yt,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(be,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},o.map(i=>t(Yt,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(be,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(Md,null))},Sd={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},$d=()=>{let[e,a]=w("activity"),[n,r]=w({summary:"today",activity:"all",files:"recent",settings:"general"}),[o]=w(()=>Br(4)),[s]=w(()=>G(3,30)),i=Sd[e],l=i.find(c=>c.id===n[e])||i[0];return t("div",{className:"space-y-4"},t(an,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(ba,{side:"left",value:l.id,onChange:c=>r({...n,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},o.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},so=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),Ed=()=>{let[e,a]=w("all");return t("div",{className:"space-y-6"},t(Ue,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(Kt,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(F,{icon:"check"},"Primary"),t(F,{variant:"secondary",icon:"edit"},"Secondary"),t(F,{variant:"outline",icon:"plus"},"Outline"),t(F,{variant:"ghost",icon:"more"},"Ghost"),t(F,{variant:"success",icon:"success"},"Success"),t(F,{variant:"warning",icon:"warning"},"Warning"),t(F,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{size:"xs",icon:"plus"},"Extra small"),t(F,{size:"sm",icon:"plus"},"Small"),t(F,{size:"md",icon:"plus"},"Medium"),t(F,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(F,{icon:"download"},"Download"),t(F,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(F,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(F,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(F,{disabled:!0,icon:"ban"},"Disabled")))),t(Kt,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(be,{status:"success",label:"Done"}),t(be,{status:"warning",label:"Waiting"}),t(be,{status:"error",label:"Overdue"}),t(be,{status:"info",label:`v${Or()}`}),t(be,{label:"Archived"}))),t(Kt,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(rt,{items:[{label:`${G(3,9)} online`,status:"success"},{label:`${G(1,3)} away`,status:"warning"},{label:`${G(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(rt,{joined:!0,items:[{label:`${G(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(rt,{joined:!0,items:[{label:`${(De()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${G(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(rt,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(Kt,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(Le,{label:"Storage",pct:G(20,60)}),t(Le,{label:"Budget",pct:G(72,88)}),t(Le,{label:"Seats",pct:G(91,99)}),t(Le,{label:"Not measured",pct:null}),t(Le,{label:"Cores given",pct:G(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(Kt,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(He,{value:e,onChange:a,items:[{id:"all",label:"All",count:G(20,90)},{id:"open",label:"Open",count:G(3,20)},{id:"done",label:"Done",count:G(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(Kt,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Ee,{icon:"user"}),t(Ee,{icon:"success",tone:"text-green-600"}),t(Ee,{icon:"warning",tone:"text-amber-500"}),t(Ee,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(ge,{label:"Order",value:dn("ORD")}),t(ge,{label:"Customer",value:We(),mono:!1}),t(ge,{label:"City",value:Dr(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(so,null,"SideTabs on the left, with a count"),t(Nd,null)),t("div",{className:"space-y-2"},t(so,null,"Large SideTabs on the right, the names down the tabs"),t(Cd,null))),t("div",{className:"space-y-2"},t(so,null,"PageTabs, with SideTabs as their subtabs"),t($d,null)))},Td=()=>{let[e,a]=w(()=>Ws(4)),[n,r]=w(We),[o,s]=w(!0),[i]=w(()=>pn(4)),[l,c]=w(()=>[0,2]),[d,p]=w("mentions"),[m,u]=Qn(),[b,f]=w("08:30"),[y,x]=w("");return O(()=>{if(ee.get("open")!=="time")return;let S=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(S)},[]),t("div",{className:"space-y-6"},t(Ue,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(oe,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:Ae},"Display name"),t("input",{className:_e,value:n,onInput:S=>r(S.currentTarget.value)}),t("p",{className:ft},"This is how others see you.")),t("div",null,t("label",{className:Ae},"Reminder"),t("select",{className:_e},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(Bt,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(F,{variant:"secondary",icon:"close",onClick:()=>u("")},"Cancel"),t(F,{icon:"check",onClick:()=>u(n.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(oe,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:Ae},"Starts at"),t(sn,{value:b,onChange:f,label:"Starts at"}),t("p",{className:ft},"In steps of 5 minutes.")),t("div",null,t("label",{className:Ae},"Ends at"),t(sn,{value:y,onChange:x,step:15,start:"17:00",label:"Ends at"}),t("p",{className:ft},"In steps of 15 minutes, starting at 17:00.")))),t(oe,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((S,T)=>t("div",{key:S.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},S.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},S.hint)),t(ze,{label:S.name,checked:S.on,onChange:B=>a(e.map((L,$)=>$===T?{...L,on:B}:L))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(ze,{checked:o,onChange:s},"Compact rows"),t(ze,{size:"sm",checked:!o,onChange:S=>s(!S)},"Small, for a toolbar")))),t(oe,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:Ae},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map((S,T)=>t("label",{key:S.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(T),onChange:B=>c(B.currentTarget.checked?[...l,T]:l.filter(L=>L!==T))}),S.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:Ae},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([S,T])=>t("label",{key:S,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===S,onChange:()=>p(S)}),T)))))),t(oe,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(rn,{label:"Share link:",value:`https://example.com/share/${Ir().slice(0,10)}`}),t(rn,{label:"Sample key:",value:Ir()})))))},Ad=["Design","Finance","Marketing","Archive"],Pd=(e,a,n)=>[{label:"Open",icon:"external",onClick:()=>de(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>n(a.includes(e.name)?a.filter(r=>r!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:Ad.map(r=>({label:r,onClick:()=>de(`Moved ${e.name} to ${r}.`)}))},{label:"Copy link",icon:"link",onClick:()=>de("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>de(`${e.name} was deleted.`)}],Ld=()=>{let[e]=w(Vs);return O(()=>{let a=ee.get("media");if(!a)return;let n=e.findIndex(r=>r.kind===a);n>=0&&Ga(e,n)},[]),t(oe,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,n)=>t("button",{key:a.name,type:"button",onClick:()=>Ga(e,n),className:`${Te} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(A,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},Dd=()=>{let[e]=w(()=>xa(7)),[a,n]=w([]),[r,o]=w(ee.get("media")?"media":"files");return O(()=>{if(ee.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(Ue,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(an,{value:r,onChange:o,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),r==="media"?t(Ld,null):t(oe,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(F,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(be,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t(tn,{items:Pd(s,a,n),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(oe,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(_r,{message:"Loading files\u2026",size:10,className:"py-6"})),t(oe,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(ln,{icon:"file"},"No files in this folder yet."))))},io=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],Od=({p:e,startOpen:a,onContextMenu:n})=>{let r=H(null);return O(()=>{if(!a)return;let o=setTimeout(()=>{r.current?.querySelector("button[aria-haspopup]")?.click(),ee.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(o)},[]),t(oe,{onContextMenu:n},t("div",{className:"flex items-start justify-between gap-3",ref:r},t("div",{className:"flex items-center gap-3 min-w-0"},t(Ee,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(tn,{items:io,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(bt,{value:e.done/e.total})),t("div",{className:"mt-3"},t(be,{status:e.status,label:e.statusLabel})))},Id=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],Rd=()=>{let[e]=w(()=>Hs(6)),[a,n]=w(()=>ee.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:io}:null),r=(s,i)=>{s.preventDefault(),s.stopPropagation(),n({x:s.clientX,y:s.clientY,title:i.name,items:io})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),n({x:s.clientX,y:s.clientY,items:Id}))}},t(Ue,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(Od,{key:s.name,p:s,startOpen:i===1&&ee.get("menu")==="1",onContextMenu:l=>r(l,s)}))),t(gt,{menu:a,onClose:()=>n(null)}))},zd=()=>{let[e,a]=w(ee.get("widget")==="1"),[n,r]=w(null);return Er(async()=>{e&&r(o=>Fr(o))},2e3,e,e),t(Mr,{title:"Host",open:e,onOpenChange:a,loading:!n,badge:n&&{text:`${n.temp}\xB0C`,title:"CPU package"},rings:n?[{label:"CPU",pct:n.cpu},{label:"Memory",pct:n.memory},{label:"Storage",pct:n.storage}]:[],rates:n?[{label:"Network",items:[{key:"\u2193",value:n.rx,tone:"bg-blue-500"},{key:"\u2191",value:n.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:n.read,tone:"bg-green-500"},{key:"Write",value:n.write,tone:"bg-amber-500"}]}]:[],bars:n?n.volumes.map(o=>({label:o.name,pct:o.pct,detail:`${Nr(o.free)} free`})):[]})},Fd=e=>{let a=Date.now();return async()=>{let n=Date.now()-a;return n<3e3||e!=="shutdown"&&n>9e3}},Bd=({initial:e})=>{let[a,n]=w(e),[r,o]=w(()=>ee.get("restart")?ee.get("restart"):null),[s,i]=w(["info","success","warning","error"]),l=`Project ${Lr()}`,c=xa(1)[0].name,[d]=w(()=>xa(9).concat(xa(9)).map((m,u)=>`${u+1}. ${m.name}`));O(()=>{if(ee.get("toast")!=="1")return;let m=setTimeout(()=>de(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let p={info:`${We()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${G(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(Ue,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(oe,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(F,{variant:"secondary",icon:"expand",onClick:()=>n("info")},"Open a dialog"),t(F,{variant:"danger",icon:"trash",onClick:()=>n("confirm")},"Ask to confirm"),t(F,{variant:"success",icon:"success",onClick:()=>n("success")},"Show success"),t(F,{variant:"secondary",icon:"list",onClick:()=>n("list")},"A dialog with a list"))),t(oe,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(F,{icon:"check",onClick:()=>de("Saved.")},"Save"),t(F,{variant:"secondary",icon:"info",onClick:()=>de(`${G(2,9)} files synced.`,"info")},"A neutral note"))),t(oe,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(F,{variant:"secondary",icon:"refresh",onClick:()=>n("restart")},"Restart the server"),t(F,{variant:"danger",icon:"power",onClick:()=>n("shutdown")},"Shut down"))),t(oe,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(Bt,{key:m,tone:m,onClose:()=>i(s.filter(u=>u!==m))},p[m])),!s.length&&t(F,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(Se,{isOpen:a==="info",onClose:()=>n(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ge,{label:"Owner",value:We(),mono:!1}),t(ge,{label:"Project ID",value:dn("PRJ",4)}))),t(Se,{isOpen:a==="confirm",onClose:()=>n(null),title:"Delete this file?",size:"sm",onConfirm:()=>n("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(Se,{isOpen:a==="list",onClose:()=>n(null),title:"Pick a file",onConfirm:()=>{n(null),de("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Te} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Se,{isOpen:a==="restart"||a==="shutdown",onClose:()=>n(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{o(a),n(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),r&&t(br,{kind:r,check:Fd(r),onBack:()=>{o(null),de("The server is back.")}}),t(Se,{isOpen:a==="success",onClose:()=>n(null),type:"success",title:"Done",message:"The file was deleted."}))},jd=()=>t("div",{className:"space-y-6"},t(Ue,{icon:"layers",title:"Icons",subtitle:`${Object.keys(Ye).length} line icons, by name: <Icon icon="refresh" />`}),t(oe,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(Ye).map(e=>t("div",{key:e,className:`${Te} flex flex-col items-center gap-1.5 py-3 px-1`},t(A,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),Ud=()=>t("div",{className:"space-y-6"},t(Ue,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(oe,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(oe,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(mt,null))),Hd={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(bt,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},ki=()=>{},Wd=()=>t(oe,null,t(ln,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(F,{icon:"maximize",onClick:()=>ki()},"Open the page builder"))),ka={overview:_d,components:Ed,forms:Td,tables:Dd,menus:Rd,dialogs:Bd,icons:jd,builder:Wd,about:Ud},Vd=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),qd=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),Gd=e=>{let a=ka[e];return a?t(a,null):null},Kd=()=>{let e=Cr(),a=Sr(),n=$r(),r=H(null);O(()=>{let d=(ee.get("windows")||"").split(",").filter(m=>ka[m]);if(!d.length)return;let p=setTimeout(()=>{d.forEach(m=>r.current?.(m))},50);return()=>clearTimeout(p)},[]),mr();let[o,s]=w(ee.get("page")==="builder");ki=()=>s(!0);let[i,l]=w(ka[ee.get("page")]&&ee.get("page")!=="builder"?ee.get("page"):"overview"),c=ka[i];return O(()=>{let d=ee.get("open"),p=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let u=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(u)}if(!p)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${p}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(u=>u.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),o?t(wi,{theme:e,onExit:()=>s(!1)}):t(fr,{logo:Vd,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${Ar}`,theme:e,wallpaper:a,layout:n,renderPage:Gd,desktop:{logo:qd,openRef:r,initialApp:ee.has("windows")?null:i},account:ee.get("account")==="0"?void 0:Hd,nav:yd,active:i,onSelect:d=>{d==="builder"&&n.current!=="desktop"?s(!0):ka[d]&&l(d)}},t(c,{initial:ee.get("modal")}),ee.get("widget")!=="0"&&t(zd,null))};lt(t(Kd,null),document.getElementById("app"));})();
