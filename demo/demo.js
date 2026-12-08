(()=>{var Ua,X,So,Bi,at,No,$o,Eo,Dn,Ia,oa,Ao,Fn,Rn,In,To,Fa={},Ba=[],ji=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,sa=Array.isArray;function Ze(e,a){for(var n in a)e[n]=a[n];return e}function Bn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function t(e,a,n){var r,o,s,i={};for(s in a)s=="key"?r=a[s]:s=="ref"?o=a[s]:i[s]=a[s];if(arguments.length>2&&(i.children=arguments.length>3?Ua.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return za(e,i,r,o,null)}function za(e,a,n,r,o){var s={type:e,props:a,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++So,__i:-1,__u:0};return o==null&&X.vnode!=null&&X.vnode(s),s}function w(e){return e.children}function Be(e,a){this.props=e,this.context=a}function ut(e,a){if(a==null)return e.__?ut(e.__,e.__i+1):null;for(var n;a<e.__k.length;a++)if((n=e.__k[a])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function Ui(e){if(e.__P&&e.__d){var a=e.__v,n=a.__e,r=[],o=[],s=Ze({},a);s.__v=a.__v+1,X.vnode&&X.vnode(s),jn(e.__P,s,a,e.__n,e.__P.namespaceURI,32&a.__u?[n]:null,r,n??ut(a),!!(32&a.__u),o),s.__v=a.__v,s.__.__k[s.__i]=s,Ro(r,s,o),a.__e=a.__=null,s.__e!=n&&Lo(s)}}function Lo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(a){if(a!=null&&a.__e!=null)return e.__e=e.__c.base=a.__e}),Lo(e)}function zn(e){(!e.__d&&(e.__d=!0)&&at.push(e)&&!ja.__r++||No!=X.debounceRendering)&&((No=X.debounceRendering)||$o)(ja)}function ja(){try{for(var e,a=1;at.length;)at.length>a&&at.sort(Eo),e=at.shift(),a=at.length,Ui(e)}finally{at.length=ja.__r=0}}function Oo(e,a,n,r,o,s,i,l,c,d,p){var m,u,b,f,h,v,M=r&&r.__k||Ba,C=a.length;for(c=Hi(n,a,M,c,C),m=0;m<C;m++)(b=n.__k[m])!=null&&(u=b.__i!=-1&&M[b.__i]||Fa,b.__i=m,v=jn(e,b,u,o,s,i,l,c,d,p),f=b.__e,b.ref&&u.ref!=b.ref&&(u.ref&&Un(u.ref,null,b),p.push(b.ref,b.__c||f,b)),h==null&&f!=null&&(h=f),4&b.__u?(c=Po(b,c,e),u.__e&&(u.__e=null)):typeof b.type=="function"&&v!==void 0?c=v:f&&(c=f.nextSibling),b.__u&=-7);return n.__e=h,c}function Hi(e,a,n,r,o){var s,i,l,c,d,p=n.length,m=p,u=0;for(e.__k=new Array(o),s=0;s<o;s++)(i=a[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=za(null,i,null,null,null):sa(i)?i=e.__k[s]=za(w,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=za(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,c=s+u,i.__=e,i.__b=e.__b+1,l=null,(d=i.__i=Wi(i,n,c,m))!=-1&&(m--,(l=n[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(o>p?u--:o<p&&u++),typeof i.type!="function"&&(i.__u|=4)):d!=c&&(d==c-1?u--:d==c+1?u++:(d>c?u--:u++,i.__u|=4))):e.__k[s]=null;if(m)for(s=0;s<p;s++)(l=n[s])!=null&&!(2&l.__u)&&(l.__e==r&&(r=ut(l)),zo(l,l));return r}function Po(e,a,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,a=Po(r[o],a,n));return a}e.__e!=a&&(a&&e.type&&!a.parentNode&&(a=ut(e)),a=n.insertBefore(e.__e,a||null));do a=a&&a.nextSibling;while(a!=null&&a.nodeType==8);return a}function ia(e,a){return a=a||[],e==null||typeof e=="boolean"||(sa(e)?e.some(function(n){ia(n,a)}):a.push(e)),a}function Wi(e,a,n,r){var o,s,i,l=e.key,c=e.type,d=a[n],p=d!=null&&(2&d.__u)==0;if(d===null&&l==null||p&&l==d.key&&c==d.type)return n;if(r>(p?1:0)){for(o=n-1,s=n+1;o>=0||s<a.length;)if((d=a[i=o>=0?o--:s++])!=null&&!(2&d.__u)&&l==d.key&&c==d.type)return i}return-1}function Co(e,a,n){a[0]=="-"?e.setProperty(a,n??""):e[a]=n==null?"":typeof n!="number"||ji.test(a)?n:n+"px"}function Ra(e,a,n,r,o){var s,i;e:if(a=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(a in r)n&&a in n||Co(e.style,a,"");if(n)for(a in n)r&&n[a]==r[a]||Co(e.style,a,n[a])}else if(a[0]=="o"&&a[1]=="n")s=a!=(a=a.replace(Ao,"$1")),i=a.toLowerCase(),a=i in e||a=="onFocusOut"||a=="onFocusIn"?i.slice(2):a.slice(2),e.l||(e.l={}),e.l[a+s]=n,n?r?n[oa]=r[oa]:(n[oa]=Fn,e.addEventListener(a,s?In:Rn,s)):e.removeEventListener(a,s?In:Rn,s);else{if(o=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{e[a]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&n==1?"":n))}}function Mo(e){return function(a){if(this.l){var n=this.l[a.type+e];if(a[Ia]==null)a[Ia]=Fn++;else if(a[Ia]<n[oa])return;return n(X.event?X.event(a):a)}}}function jn(e,a,n,r,o,s,i,l,c,d){var p,m,u,b,f,h,v,M,C,W,L,S,R,A,U,j,D=a.type;if(a.constructor!==void 0)return null;128&n.__u&&(c=!!(32&n.__u),s=[l=a.__e=n.__e]),(p=X.__b)&&p(a);e:if(typeof D=="function"){m=i.length;try{if(C=a.props,W=D.prototype&&D.prototype.render,L=(p=D.contextType)&&r[p.__c],S=p?L?L.props.value:p.__:r,n.__c?M=(u=a.__c=n.__c).__=u.__E:(W?a.__c=u=new D(C,S):(a.__c=u=new Be(C,S),u.constructor=D,u.render=qi),L&&L.sub(u),u.state||(u.state={}),u.__n=r,b=u.__d=!0,u.__h=[],u._sb=[]),W&&u.__s==null&&(u.__s=u.state),W&&D.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Ze({},u.__s)),Ze(u.__s,D.getDerivedStateFromProps(C,u.__s))),f=u.props,h=u.state,u.__v=a,b)W&&D.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),W&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(W&&D.getDerivedStateFromProps==null&&C!==f&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(C,S),a.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(C,u.__s,S)===!1){a.__v!=n.__v&&(u.props=C,u.state=u.__s,u.__d=!1),a.__e=n.__e,a.__k=n.__k,a.__k.some(function(K){K&&(K.__=a)}),Ba.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),l=ut(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(C,u.__s,S),W&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(f,h,v)})}if(u.context=S,u.props=C,u.__P=e,u.__e=!1,R=X.__r,A=0,W)u.state=u.__s,u.__d=!1,R&&R(a),p=u.render(u.props,u.state,u.context),Ba.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,R&&R(a),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++A<25);u.state=u.__s,u.getChildContext!=null&&(r=Ze(Ze({},r),u.getChildContext())),W&&!b&&u.getSnapshotBeforeUpdate!=null&&(v=u.getSnapshotBeforeUpdate(f,h)),U=p!=null&&p.type===w&&p.key==null?Io(p.props.children):p,l=Oo(e,sa(U)?U:[U],a,n,r,o,s,i,l,c,d),u.base=a.__e,a.__u&=-161,u.__h.length&&i.push(u),M&&(u.__E=u.__=null)}catch(K){if(i.length=m,a.__v=null,c||s!=null){if(K.then){for(a.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),a.__e=l}else if(s!=null)for(j=s.length;j--;)Bn(s[j])}else a.__e=n.__e;a.__k==null&&(a.__k=n.__k||[]),K.then||Do(a),X.__e(K,a,n)}}else s==null&&a.__v==n.__v?(a.__k=n.__k,a.__e=n.__e):l=a.__e=Vi(n.__e,a,n,r,o,s,i,c,d);return(p=X.diffed)&&p(a),128&a.__u?void 0:l}function Do(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Do))}function Ro(e,a,n){for(var r=0;r<n.length;r++)Un(n[r],n[++r],n[++r]);X.__c&&X.__c(a,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(s){s.call(o)})}catch(s){X.__e(s,o.__v)}})}function Io(e){return typeof e!="object"||e==null||e.__b>0?e:sa(e)?e.map(Io):e.constructor!==void 0?null:Ze({},e)}function Vi(e,a,n,r,o,s,i,l,c){var d,p,m,u,b,f,h,v=n.props||Fa,M=a.props,C=a.type;if(C=="svg"?o="http://www.w3.org/2000/svg":C=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),s!=null){for(d=0;d<s.length;d++)if((b=s[d])&&"setAttribute"in b==!!C&&(C?b.localName==C:b.nodeType==3)){e=b,s[d]=null;break}}if(e==null){if(C==null)return document.createTextNode(M);e=document.createElementNS(o,C,M.is&&M),l&&(X.__m&&X.__m(a,s),l=!1),s=null}if(C==null)v===M||l&&e.data==M||(e.data=M);else{if(s=C=="textarea"&&M.defaultValue!=null?null:s&&Ua.call(e.childNodes),!l&&s!=null)for(v={},d=0;d<e.attributes.length;d++)v[(b=e.attributes[d]).name]=b.value;for(d in v)b=v[d],d=="dangerouslySetInnerHTML"?m=b:d=="children"||d in M||d=="value"&&"defaultValue"in M||d=="checked"&&"defaultChecked"in M||Ra(e,d,null,b,o);for(d in M)b=M[d],d=="children"?u=b:d=="dangerouslySetInnerHTML"?p=b:d=="value"?f=b:d=="checked"?h=b:l&&typeof b!="function"||v[d]===b||Ra(e,d,b,v[d],o);if(p)l||m&&(p.__html==m.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),a.__k=[];else if(m&&(e.innerHTML=""),Oo(a.type=="template"?e.content:e,sa(u)?u:[u],a,n,r,C=="foreignObject"?"http://www.w3.org/1999/xhtml":o,s,i,s?s[0]:n.__k&&ut(n,0),l,c),s!=null)for(d=s.length;d--;)Bn(s[d]);l&&C!="textarea"||(d="value",C=="progress"&&f==null?e.removeAttribute("value"):f!=null&&(f!==e[d]||C=="progress"&&!f||C=="option"&&f!=v[d])&&Ra(e,d,f,v[d],o),d="checked",h!=null&&h!=e[d]&&Ra(e,d,h,v[d],o))}return e}function Un(e,a,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&a==null||(e.__u=e(a))}else e.current=a}catch(o){X.__e(o,n)}}function zo(e,a,n){var r,o;if(X.unmount&&X.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Un(r,null,a)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(s){X.__e(s,a)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&zo(r[o],a,n||typeof e.type!="function");n||Bn(e.__e),e.__c=e.__=e.__e=void 0}function qi(e,a,n){return this.constructor(e,n)}function pt(e,a,n){var r,o,s,i;a==document&&(a=document.documentElement),X.__&&X.__(e,a),o=(r=typeof n=="function")?null:n&&n.__k||a.__k,s=[],i=[],jn(a,e=(!r&&n||a).__k=t(w,null,[e]),o||Fa,Fa,a.namespaceURI,!r&&n?[n]:o?null:a.firstChild?Ua.call(a.childNodes):null,s,!r&&n?n:o?o.__e:a.firstChild,r,i),Ro(s,e,i),e.props.children=null}function Ha(e){function a(n){var r,o;return this.getChildContext||(r=new Set,(o={})[a.__c]=this,this.getChildContext=function(){return o},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(s){this.props.value!=s.value&&r.forEach(function(i){i.__e=!0,zn(i)})},this.sub=function(s){r.add(s);var i=s.componentWillUnmount;s.componentWillUnmount=function(){r&&r.delete(s),i&&i.call(s)}}),n.children}return a.__c="__cC"+To++,a.__=e,a.Provider=a.__l=(a.Consumer=function(n,r){return n.children(r)}).contextType=a,a}Ua=Ba.slice,X={__e:function(e,a,n,r){for(var o,s,i;a=a.__;)if((o=a.__c)&&!o.__)try{if((s=o.constructor)&&s.getDerivedStateFromError!=null&&(o.setState(s.getDerivedStateFromError(e)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),i=o.__d),i)return o.__E=o}catch(l){e=l}throw e}},So=0,Bi=function(e){return e!=null&&e.constructor===void 0},Be.prototype.setState=function(e,a){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ze({},this.state),typeof e=="function"&&(e=e(Ze({},n),this.props)),e&&Ze(n,e),e!=null&&this.__v&&(a&&this._sb.push(a),zn(this))},Be.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),zn(this))},Be.prototype.render=w,at=[],$o=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Eo=function(e,a){return e.__v.__b-a.__v.__b},ja.__r=0,Dn=Math.random().toString(8),Ia="__d"+Dn,oa="__a"+Dn,Ao=/(PointerCapture)$|Capture$/i,Fn=0,Rn=Mo(!1),In=Mo(!0),To=0;var mt,ie,Hn,Fo,la=0,Go=[],pe=X,Bo=pe.__b,jo=pe.__r,Uo=pe.diffed,Ho=pe.__c,Wo=pe.unmount,Vo=pe.__;function ca(e,a){pe.__h&&pe.__h(ie,e,la||a),la=0;var n=ie.__H||(ie.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function k(e){return la=1,Ko(Yo,e)}function Ko(e,a,n){var r=ca(mt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(a):Yo(void 0,a),function(l){var c=r.__N?r.__N[0]:r.__[0],d=r.t(c,l);c!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=ie,!ie.__f)){var o=function(l,c,d){if(!r.__c.__H)return!0;var p=!1,m=r.__c.props!==l;if(r.__c.__H.__.some(function(b){if(b.__N){p=!0;var f=b.__[0];b.__=b.__N,b.__N=void 0,f!==b.__[0]&&(m=!0)}}),s){var u=s.call(this,l,c,d);return p?u||m:u}return!p||m};ie.__f=!0;var s=ie.shouldComponentUpdate,i=ie.componentWillUpdate;ie.componentWillUpdate=function(l,c,d){if(this.__e){var p=s;s=void 0,o(l,c,d),s=p}i&&i.call(this,l,c,d)},ie.shouldComponentUpdate=o}return r.__N||r.__}function B(e,a){var n=ca(mt++,3);!pe.__s&&qn(n.__H,a)&&(n.__=e,n.u=a,ie.__H.__h.push(n))}function De(e,a){var n=ca(mt++,4);!pe.__s&&qn(n.__H,a)&&(n.__=e,n.u=a,ie.__h.push(n))}function V(e){return la=5,da(function(){return{current:e}},[])}function da(e,a){var n=ca(mt++,7);return qn(n.__H,a)&&(n.__=e(),n.__H=a,n.__h=e),n.__}function nt(e,a){return la=8,da(function(){return e},a)}function Vn(e){var a=ie.context[e.__c],n=ca(mt++,9);return n.c=e,a?(n.__==null&&(n.__=!0,a.sub(ie)),a.props.value):e.__}function Gi(){for(var e;e=Go.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(Wa),a.__h.some(Wn),a.__h=[]}catch(n){a.__h=[],pe.__e(n,e.__v)}}}pe.__b=function(e){ie=null,Bo&&Bo(e)},pe.__=function(e,a){e&&a.__k&&a.__k.__m&&(e.__m=a.__k.__m),Vo&&Vo(e,a)},pe.__r=function(e){jo&&jo(e),mt=0;var a=(ie=e.__c).__H;a&&(Hn===ie?(a.__h=[],ie.__h=[],a.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(a.__h.some(Wa),a.__h.some(Wn),a.__h=[],mt=0)),Hn=ie},pe.diffed=function(e){Uo&&Uo(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&(Go.push(a)!==1&&Fo===pe.requestAnimationFrame||((Fo=pe.requestAnimationFrame)||Ki)(Gi)),a.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Hn=ie=null},pe.__c=function(e,a){a.some(function(n){try{n.__h.some(Wa),n.__h=n.__h.filter(function(r){return!r.__||Wn(r)})}catch(r){a.some(function(o){o.__h&&(o.__h=[])}),a=[],pe.__e(r,n.__v)}}),Ho&&Ho(e,a)},pe.unmount=function(e){Wo&&Wo(e);var a,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Wa(r)}catch(o){a=o}}),n.__H=void 0,a&&pe.__e(a,n.__v))};var qo=typeof requestAnimationFrame=="function";function Ki(e){var a,n=function(){clearTimeout(r),qo&&cancelAnimationFrame(a),setTimeout(e)},r=setTimeout(n,35);qo&&(a=requestAnimationFrame(n))}function Wa(e){var a=ie,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ie=a}function Wn(e){var a=ie;e.__c=e.__(),ie=a}function qn(e,a){return!e||e.length!==a.length||a.some(function(n,r){return n!==e[r]})}function Yo(e,a){return typeof a=="function"?a(e):a}var Qe={close:t("path",{d:"M18 6L6 18M6 6l12 12"}),plus:t("path",{d:"M12 5v14M5 12h14"}),minus:t("path",{d:"M5 12h14"}),menu:t("path",{d:"M4 6h16M4 12h16M4 18h16"}),more:t(w,null,t("circle",{cx:"5",cy:"12",r:"1.5"}),t("circle",{cx:"12",cy:"12",r:"1.5"}),t("circle",{cx:"19",cy:"12",r:"1.5"})),trend:t("path",{d:"M3 16l4-6 3 3 4-7 4 3 3-5"}),chevronDown:t("path",{d:"M6 9l6 6 6-6"}),chevronRight:t("path",{d:"M9 6l6 6-6 6"}),chevronLeft:t("path",{d:"M15 6l-6 6 6 6"}),sun:t(w,null,t("circle",{cx:"12",cy:"12",r:"4"}),t("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})),moon:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),copy:t(w,null,t("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),t("path",{d:"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"})),edit:t(w,null,t("path",{d:"M12 20h9"}),t("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})),refresh:t(w,null,t("path",{d:"M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.5-4"}),t("path",{d:"M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.5 4"}),t("path",{d:"M20 3v5h-5"}),t("path",{d:"M4 21v-5h5"})),spinner:t("path",{d:"M12 3a9 9 0 1 0 9 9"}),start:t("path",{d:"M6 4l14 8-14 8V4z"}),stop:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),pause:t(w,null,t("rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}),t("rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"})),music:t(w,null,t("path",{d:"M9 18V5l12-2v13"}),t("circle",{cx:"6",cy:"18",r:"3"}),t("circle",{cx:"18",cy:"16",r:"3"})),image:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("circle",{cx:"9",cy:"10",r:"2"}),t("path",{d:"M21 16l-5-5-8 9"})),help:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.1-2.4 3.8"}),t("path",{d:"M12 17h.01"})),calendar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),t("path",{d:"M16 2v4M8 2v4M3 10h18"}),t("path",{d:"M8 14h2M14 14h2M8 18h2"})),expand:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M9 21H3v-6"}),t("path",{d:"M21 3l-7 7"}),t("path",{d:"M3 21l7-7"})),ban:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M5.6 5.6l12.8 12.8"})),pin:t(w,null,t("path",{d:"M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6z"}),t("path",{d:"M12 15v6"})),minimize:t("path",{d:"M5 12h14"}),maximize:t("rect",{x:"5",y:"5",width:"14",height:"14",rx:"2"}),restoreWindow:t(w,null,t("rect",{x:"4",y:"8",width:"12",height:"12",rx:"2"}),t("path",{d:"M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"})),apps:t(w,null,t("rect",{x:"4",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"4",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"10",width:"4",height:"4",rx:"1"}),t("rect",{x:"4",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"10",y:"16",width:"4",height:"4",rx:"1"}),t("rect",{x:"16",y:"16",width:"4",height:"4",rx:"1"})),layoutSidebar:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M9 4v16"})),layoutDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 8h18"}),t("rect",{x:"6",y:"11",width:"8",height:"6",rx:"1"})),showDesktop:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 16h18"})),snapLeft:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M3 4h9v16H3z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),snapRight:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M12 4v16"}),t("path",{d:"M12 4h9v16h-9z",fill:"currentColor","fill-opacity":"0.25",stroke:"none"})),bell:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),chip:t(w,null,t("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),t("path",{d:"M9 9h6v6H9z"}),t("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"})),health:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),key:t(w,null,t("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),t("path",{d:"M10.7 12.3L21 2M17 6l3 3M15 8l2 2"})),upload:t(w,null,t("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),t("path",{d:"M17 8l-5-5-5 5"}),t("path",{d:"M12 3v12"})),rollback:t(w,null,t("path",{d:"M9 14L4 9l5-5"}),t("path",{d:"M4 9h11a5 5 0 0 1 0 10h-3"})),history:t(w,null,t("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),t("path",{d:"M3 3v5h5"}),t("path",{d:"M12 7v5l3 2"})),warning:t(w,null,t("path",{d:"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),t("path",{d:"M12 9v4"}),t("path",{d:"M12 17h.01"})),info:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),success:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M8 12l3 3 5-6"})),error:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M15 9l-6 6M9 9l6 6"})),check:t("path",{d:"M5 12l5 5L20 7"}),gear:t(w,null,t("circle",{cx:"12",cy:"12",r:"3"}),t("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})),search:t(w,null,t("circle",{cx:"11",cy:"11",r:"7"}),t("path",{d:"M20 20l-3.5-3.5"})),download:t(w,null,t("path",{d:"M12 3v12"}),t("path",{d:"M7 10l5 5 5-5"}),t("path",{d:"M5 21h14"})),trash:t(w,null,t("path",{d:"M3 6h18"}),t("path",{d:"M8 6V4h8v2"}),t("path",{d:"M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"}),t("path",{d:"M10 11v6M14 11v6"})),file:t(w,null,t("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),t("path",{d:"M14 3v5h5"}),t("path",{d:"M9 13h6M9 17h6"})),external:t(w,null,t("path",{d:"M15 3h6v6"}),t("path",{d:"M10 14L21 3"}),t("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"})),clock:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 7v5l3 2"})),logout:t(w,null,t("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),t("path",{d:"M16 17l5-5-5-5"}),t("path",{d:"M21 12H9"})),lock:t(w,null,t("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),t("path",{d:"M8 11V7a4 4 0 0 1 8 0v4"})),power:t(w,null,t("path",{d:"M12 2v10"}),t("path",{d:"M18.4 6.6a9 9 0 1 1-12.8 0"})),link:t(w,null,t("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),t("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),arrowDown:t(w,null,t("path",{d:"M12 5v14"}),t("path",{d:"M6 13l6 6 6-6"})),arrowUp:t(w,null,t("path",{d:"M12 19V5"}),t("path",{d:"M6 11l6-6 6 6"})),upgrade:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 16V8"}),t("path",{d:"M8 12l4-4 4 4"})),zap:t("path",{d:"M13 2L3 14h9l-1 8 10-12h-9l1-8z"}),wrench:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),hammer:t(w,null,t("path",{d:"M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"}),t("path",{d:"M18 15l4-4"}),t("path",{d:"M21.5 11.5l-1.9-1.9a2 2 0 0 1-.6-1.4V7l-2.3-2.3A6 6 0 0 0 12.5 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h1.2a2 2 0 0 1 1.4.6l1.9 1.9"})),cores:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("path",{d:"M10 9v6M14 9v6"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),gauge:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),activity:t("path",{d:"M3 12h4l3-8 4 16 3-8h4"}),rocket:t(w,null,t("path",{d:"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"}),t("path",{d:"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"}),t("path",{d:"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"}),t("path",{d:"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"})),fader:t(w,null,t("path",{d:"M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3"}),t("path",{d:"M2 14h6M9 8h6M16 16h6"})),compass:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"})),server:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),monitor:t(w,null,t("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t("path",{d:"M8 21h8M12 17v4"})),hardDrive:t(w,null,t("rect",{x:"2",y:"13",width:"20",height:"8",rx:"2"}),t("path",{d:"M5.5 13L8 4h8l2.5 9"}),t("path",{d:"M6 17h.01M10 17h.01"})),ssd:t(w,null,t("path",{d:"M3 8h18v8H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"}),t("rect",{x:"6",y:"10.5",width:"4",height:"3",rx:".5"}),t("rect",{x:"12",y:"10.5",width:"4",height:"3",rx:".5"}),t("path",{d:"M19 10v4"})),controller:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"11",rx:"1.5"}),t("path",{d:"M6 16v3M10 16v3M14 16v3"}),t("rect",{x:"6",y:"8.5",width:"5",height:"4",rx:".5"}),t("path",{d:"M14 9h4M14 12h4"})),memory:t(w,null,t("rect",{x:"2",y:"6",width:"20",height:"10",rx:"1.5"}),t("path",{d:"M6 10v2M10 10v2M14 10v2M18 10v2"}),t("path",{d:"M6 16v3M10 16v3M14 16v3M18 16v3"})),usb:t(w,null,t("rect",{x:"7",y:"10",width:"10",height:"12",rx:"2"}),t("path",{d:"M9 10V3h6v7"}),t("path",{d:"M11 6h.01M13 6h.01"})),thermometer:t("path",{d:"M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"}),ethernet:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M8 16v-4h1.5v-2h5v2H16v4z"})),plug:t(w,null,t("path",{d:"M12 22v-5"}),t("path",{d:"M9 8V2M15 8V2"}),t("path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"})),bulb:t(w,null,t("path",{d:"M9 18h6M10 22h4"}),t("path",{d:"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"})),camera:t(w,null,t("path",{d:"M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),t("circle",{cx:"12",cy:"13",r:"4"})),video:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),os:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M3 9h18"}),t("path",{d:"M6.5 6.5h.01M9.5 6.5h.01"})),terminal:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),t("path",{d:"M7 9l3 3-3 3M13 15h4"})),prompt:t(w,null,t("path",{d:"M4 17l6-5-6-5"}),t("path",{d:"M12 19h8"})),package:t(w,null,t("path",{d:"M21 8l-9-5-9 5v8l9 5 9-5z"}),t("path",{d:"M3 8l9 5 9-5M12 13v8"})),layers:t(w,null,t("path",{d:"M12 3l9 5-9 5-9-5z"}),t("path",{d:"M3 13l9 5 9-5"}),t("path",{d:"M3 17.5l9 5 9-5"})),database:t(w,null,t("ellipse",{cx:"12",cy:"5",rx:"8",ry:"3"}),t("path",{d:"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"}),t("path",{d:"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"})),list:t(w,null,t("path",{d:"M9 6h11M9 12h11M9 18h11"}),t("path",{d:"M4 6h.01M4 12h.01M4 18h.01"})),swap:t(w,null,t("path",{d:"M7 4L3 8l4 4"}),t("path",{d:"M3 8h14"}),t("path",{d:"M17 12l4 4-4 4"}),t("path",{d:"M21 16H7"})),tag:t(w,null,t("path",{d:"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"}),t("path",{d:"M7.5 7.5h.01"})),user:t(w,null,t("circle",{cx:"12",cy:"8",r:"4"}),t("path",{d:"M4 21a8 8 0 0 1 16 0"})),timer:t(w,null,t("circle",{cx:"12",cy:"13",r:"8"}),t("path",{d:"M12 9v4l2 2"}),t("path",{d:"M10 2h4"})),heart:t("path",{d:"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"}),main:t(w,null,t("path",{d:"M3 11l9-8 9 8"}),t("path",{d:"M5 9.5V20h14V9.5"}),t("path",{d:"M10 20v-6h4v6"})),settings:t(w,null,t("path",{d:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"}),t("circle",{cx:"15",cy:"6",r:"2"}),t("circle",{cx:"9",cy:"12",r:"2"}),t("circle",{cx:"17",cy:"18",r:"2"})),addons:t(w,null,t("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),t("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})),update:t(w,null,t("path",{d:"M21 12a9 9 0 1 1-3-6.7"}),t("path",{d:"M21 3v6h-6"}),t("path",{d:"M12 16V9M9 12l3-3 3 3"})),storage:t(w,null,t("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),t("path",{d:"M6 12h3l2-3 2 6 2-3h3"})),hibernation:t("path",{d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}),notifications:t(w,null,t("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),t("path",{d:"M13.7 21a2 2 0 0 1-3.4 0"})),backup:t(w,null,t("path",{d:"M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"}),t("rect",{x:"2",y:"3",width:"20",height:"5",rx:"1"}),t("path",{d:"M12 11v6M9 14l3 3 3-3"})),disks:t(w,null,t("rect",{x:"3",y:"4",width:"18",height:"7",rx:"1.5"}),t("rect",{x:"3",y:"13",width:"18",height:"7",rx:"1.5"}),t("path",{d:"M7 7.5h.01M7 16.5h.01"})),resources:t(w,null,t("path",{d:"M3 3v18h18"}),t("path",{d:"M7 15l4-5 3 3 5-7"})),network:t(w,null,t("rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}),t("rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}),t("rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}),t("path",{d:"M12 8v4M5 16v-2h14v2"})),gpu:t(w,null,t("rect",{x:"2",y:"5",width:"20",height:"12",rx:"2"}),t("circle",{cx:"9",cy:"11",r:"3"}),t("path",{d:"M15 9h3M15 13h3"}),t("path",{d:"M6 17v3M10 17v3"})),cpu:t(w,null,t("rect",{x:"6",y:"6",width:"12",height:"12",rx:"1.5"}),t("rect",{x:"9.5",y:"9.5",width:"5",height:"5"}),t("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})),fan:t(w,null,t("circle",{cx:"12",cy:"12",r:"2"}),t("path",{d:"M12 10c0-4 1-7 4-7 2 0 3 2 1 4l-3 3"}),t("path",{d:"M14 12c4 0 7 1 7 4 0 2-2 3-4 1l-3-3"}),t("path",{d:"M12 14c0 4-1 7-4 7-2 0-3-2-1-4l3-3"}),t("path",{d:"M10 12c-4 0-7-1-7-4 0-2 2-3 4-1l3 3"})),services:t("path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"}),permissions:t(w,null,t("circle",{cx:"8",cy:"15",r:"4"}),t("path",{d:"M10.8 12.2L20 3"}),t("path",{d:"M16 7l3 3"}),t("path",{d:"M14 9l2 2"})),film:t(w,null,t("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),t("path",{d:"M16 10l6-3v10l-6-3z"})),benchmark:t(w,null,t("path",{d:"M3 20h18"}),t("path",{d:"M6 20v-6M11 20V8M16 20v-9M21 20V4"})),speedtest:t(w,null,t("path",{d:"M3.3 19a10 10 0 1 1 17.4 0"}),t("path",{d:"M12 14l4-4"}),t("path",{d:"M12 14h.01"})),debug:t(w,null,t("rect",{x:"8",y:"6",width:"8",height:"14",rx:"4"}),t("path",{d:"M12 11v9"}),t("path",{d:"M9 6L7.5 3.5M15 6l1.5-2.5"}),t("path",{d:"M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 19l4-3M20 19l-4-3"})),about:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M12 11v5"}),t("path",{d:"M12 8h.01"})),docs:t(w,null,t("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),t("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"})),globe:t(w,null,t("circle",{cx:"12",cy:"12",r:"9"}),t("path",{d:"M3 12h18"}),t("path",{d:"M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"}))},T=({icon:e,size:a=16,className:n})=>t("svg",{viewBox:"0 0 24 24",width:a,height:a,"aria-hidden":"true",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:n},typeof e=="string"?Qe[e]:e),Te=({icon:e,tone:a="text-gray-800 dark:text-gray-300",spin:n=!1,className:r=""})=>t("span",{className:`w-9 h-9 shrink-0 rounded-xl bg-white dark:bg-gray-700/70 shadow-xs ring-1 ring-black/5 dark:ring-transparent flex items-center justify-center ${a} ${r}`},t(T,{icon:e,size:18,className:n?"animate-spin":void 0}));var Yi=e=>{try{let a=JSON.parse(localStorage.getItem(e));return new Set(Array.isArray(a)?a:[])}catch{return new Set}},gt=e=>[].concat(e?.badge??[]).map(a=>typeof a=="object"?a:{n:a}).filter(a=>a&&a.n),Ji={danger:"bg-red-500 text-white",success:"bg-emerald-600 text-white",quiet:"bg-gray-200 text-gray-600 dark:bg-white/15 dark:text-gray-300"},Va=({item:e})=>{let a=gt(e);return a.length?t("span",{className:"flex items-center gap-1 shrink-0"},a.map((n,r)=>t("span",{key:r,title:n.title,className:`min-w-5 px-1.5 rounded-full text-[11px] leading-[18px] font-semibold text-center tabular-nums ${Ji[n.tone]||"bg-blue-600 text-on-accent"}`},n.n>99?"99+":n.n))):null},Xi="after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:shadow-[inset_4px_0_0_0_rgb(var(--accent-500)/0.65)] dark:after:shadow-[inset_4px_0_0_0_rgb(var(--accent-400)/0.65)]",Zi=({items:e,active:a,onSelect:n,open:r=!0,storageKey:o="sidebarCollapsedSections",footer:s,mark:i="bar"})=>{let[l,c]=k(()=>Yi(o)),d=nt(h=>{c(v=>{let M=new Set(v);M.has(h)?M.delete(h):M.add(h);try{localStorage.setItem(o,JSON.stringify([...M]))}catch{}return M})},[o]),p=e.filter(h=>!h.section),m=[...new Set(e.filter(h=>h.section).map(h=>h.section))],u=h=>`group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-150 ${h?`panel relative ring-1 ring-black/5 dark:ring-transparent shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] ${i==="corner"?"nav-corner":Xi}`:"hover:bg-white/60 dark:hover:bg-white/5"} ${r?"":"justify-center"}`,b=h=>t("span",{className:`w-2.5 h-2.5 rounded-full ${h.some(v=>v.tone!=="quiet")?"bg-red-500":"bg-blue-500"}`}),f=h=>{let v=!h.href&&h.id===a,M=gt(h),C=t(w,null,t("span",{className:`relative flex items-center justify-center shrink-0 w-8 h-8 transition-colors ${v?"text-blue-600 dark:text-blue-400":"text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`},t(T,{icon:h.icon,size:20}),!r&&M.length>0&&t("span",{className:"absolute -top-0.5 -right-0.5 flex"},b(M))),r&&t("span",{className:"flex-1 flex items-center justify-between gap-2 min-w-0"},t("span",{className:`text-[15px] leading-tight truncate ${v?"font-semibold text-blue-700 dark:text-blue-300":"font-medium text-gray-700 dark:text-gray-200"}`},h.label),t(Va,{item:h}),h.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197")));return h.href?t("a",{key:h.id,href:h.href,target:"_blank",rel:"noopener noreferrer",title:r?void 0:h.label,className:u(!1)},C):t("button",{key:h.id,type:"button",onClick:()=>n(h.id),title:r?void 0:h.label,"aria-current":v?"page":void 0,className:u(v)},C)};return t("aside",{className:`transition-all duration-300 ease-in-out flex flex-col shrink-0 overflow-hidden ${r?"w-64":"w-0 md:w-20"}`},t("nav",{className:"flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"},p.length>0&&t("div",{className:"space-y-0.5 pb-2"},p.map(f)),m.map(h=>{let v=e.filter(L=>L.section===h),M=v.some(L=>L.id===a),C=r&&l.has(h)&&!M,W=`sidebar-section-${h.toLowerCase().replace(/\s+/g,"-")}`;return t("div",{key:h,className:"pt-2"},r?t("button",{type:"button",onClick:()=>d(h),"aria-expanded":!C,"aria-controls":W,className:"w-full flex items-center gap-1.5 px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(T,{icon:"chevronDown",size:10,className:`shrink-0 transition-transform duration-200 ${C?"-rotate-90":""}`}),t("span",{className:"flex-1 text-left"},h),C&&v.some(L=>gt(L).length)&&b(v.flatMap(gt)),C&&t("span",{className:"text-[10px] font-normal normal-case tracking-normal"},v.length)):t("div",{className:"mx-auto my-2 w-8 border-t border-gray-300/70 dark:border-gray-700"}),!C&&t("div",{id:W,className:"space-y-0.5"},v.map(f)))})),r&&s&&t("div",{className:"oui-sidebar-foot px-6 py-3 text-center"},s))},Gn=Zi;var Rt="blue",Jo="26 26 26",rt=[{id:"red",label:"Red",shades:{50:"254 242 242",100:"254 226 226",200:"254 202 202",300:"252 165 165",400:"248 113 113",500:"232 68 68",600:"209 43 43",700:"176 32 32",800:"146 28 28",900:"122 28 28",950:"69 10 10"}},{id:"blue",label:"Blue",shades:{50:"239 246 255",100:"219 234 254",200:"191 219 254",300:"147 197 253",400:"96 165 250",500:"59 130 246",600:"37 99 235",700:"29 78 216",800:"30 64 175",900:"30 58 138",950:"23 37 84"}},{id:"amber",label:"Amber",on:Jo,swatch:500,shades:{50:"255 251 235",100:"254 243 199",200:"253 230 138",300:"253 224 138",400:"252 211 77",500:"251 191 36",600:"245 158 11",700:"217 119 6",800:"120 53 15",900:"69 26 3",950:"50 19 2"}},{id:"graphite",label:"Graphite",shades:{50:"248 250 252",100:"241 245 249",200:"226 232 240",300:"203 213 225",400:"148 163 184",500:"100 116 139",600:"71 85 105",700:"51 65 85",800:"30 41 59",900:"15 23 42",950:"2 6 23"}},{id:"green",label:"Pastel Green",on:Jo,shades:{50:"240 253 244",100:"220 252 231",200:"193 241 211",300:"160 228 186",400:"134 214 164",500:"110 199 145",600:"88 180 125",700:"46 125 80",800:"32 96 61",900:"22 70 45",950:"12 40 26"}}],Xo={orange:"amber",slate:"graphite",rose:"red",fuchsia:"red",emerald:"green",lime:"green",cyan:"blue",violet:"blue"},qa=e=>rt.find(a=>a.id===e),ft=e=>`rgb(${e.shades[e.swatch||600]})`;function ua(e,a=Rt,n=typeof document>"u"?null:document.documentElement){if(!n)return;let r=qa(e)||qa(a)||qa(Rt);Object.keys(r.shades).forEach(i=>{n.style.setProperty(`--accent-${i}`,r.shades[i])}),n.style.setProperty("--accent-on",r.on||"255 255 255");let o=`rgb(${(r.on||"255 255 255").split(" ").join(",")})`,s=i=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${i}</svg>`)}")`;n.style.setProperty("--accent-check",s(`<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${o}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`)),n.style.setProperty("--accent-dot",s(`<circle cx='8' cy='8' r='3' fill='${o}'/>`))}function Kn(e){typeof document>"u"||document.documentElement.classList.toggle("dark",!!e)}function Yn(e){typeof document>"u"||document.documentElement.classList.toggle("glass",!!e)}function Jn(e="accentColor",a=Rt){try{let n=localStorage.getItem(e);if(n&&Xo[n]&&(n=Xo[n]),n&&qa(n))return n}catch{}return a}function Xn(e="darkMode"){try{let a=localStorage.getItem(e);if(a==="true"||a==="false")return a==="true"}catch{}return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function Zn(e="surfaceGlass"){try{return localStorage.getItem(e)==="true"}catch{return!1}}function Se(e,a){try{localStorage.setItem(e,String(a))}catch{}}var Ya=e=>{let a=e>>>0;return()=>{a=a+1831565813>>>0;let n=a;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}},ce=e=>Math.round(e*10)/10,Qi=e=>{let a=`M${ce(e[0][0])} ${ce(e[0][1])}`;for(let r=1;r<e.length-1;r+=1){let o=(e[r][0]+e[r+1][0])/2,s=(e[r][1]+e[r+1][1])/2;a+=` Q${ce(e[r][0])} ${ce(e[r][1])} ${ce(o)} ${ce(s)}`}let n=e[e.length-1];return`${a} L${ce(n[0])} ${ce(n[1])}`},er=e=>`${e} L1620 1020 L-20 1020 Z`,bt=(e,a,n,r=.55,o=7)=>{let s=Ya(e),i=1<<o,l=new Array(i+1).fill(0);l[0]=s(),l[i]=s();let c=i,d=1;for(;c>1;){let b=c/2;for(let f=b;f<i;f+=c)l[f]=(l[f-b]+l[f+b])/2+(s()-.5)*d;d*=r,c=b}let p=Math.min(...l),m=Math.max(...l),u=l.map((b,f)=>[f/i*1640-20,a-(b-p)/(m-p||1)*n]);return er(`M${u.map(b=>`${ce(b[0])} ${ce(b[1])}`).join(" L")}`)},Zo=(e,a,n,r,o=0,s=1,i=40)=>{let l=[];for(let c=0;c<=i;c+=1){let d=c/i*1640-20;l.push([d,e+a*Math.sin(d/n*Math.PI*2+r)+o*Math.sin(d/s*Math.PI*2+r*1.7)])}return Qi(l)},el=(e,a,n,r="#fff")=>{let o=Ya(e),s="";for(let i=0;i<a;i+=1){let l=o()>.92;s+=`<circle cx="${ce(o()*1600)}" cy="${ce(o()*n)}" r="${l?1.6:ce(.5+o()*.7)}" fill="${r}" opacity="${ce(.3+o()*.6)}"/>`}return s},ga=(e,a="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${a}</defs>${e}</svg>`,ht=(e,a,n=0,r=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${n}" y2="${r}">${a.map(([o,s,i=1])=>`<stop offset="${o}" stop-color="${s}" stop-opacity="${i}"/>`).join("")}</linearGradient>`,ma=(e,a,n=.5,r=.5,o=.5)=>`<radialGradient id="${e}" cx="${n}" cy="${r}" r="${o}">${a.map(([s,i,l=1])=>`<stop offset="${s}" stop-color="${i}" stop-opacity="${l}"/>`).join("")}</radialGradient>`,Ga=(e,a)=>`<filter id="${e}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1400"><feGaussianBlur stdDeviation="${a}"/></filter>`,tl=()=>{let e=Ya(5),a=(r,o,s,i,l)=>o+s*Math.sin(r/i*Math.PI*2+l)+s*.4*Math.sin(r/(i*.43)*Math.PI*2+l*1.7),n=(r,o,s,i,l,c,d)=>{let p="";for(let m=-20;m<1620;m+=d){let u=a(m,r,o,s,i),b=c*(.45+.35*(.5+.5*Math.sin(m/520*Math.PI*2+i*3))+e()*.2);p+=`<rect x="${ce(m)}" y="${ce(u-b)}" width="${ce(d*.9)}" height="${ce(b)}" fill="url(#${l})" opacity="${ce(.35+e()*.65)}"/>`}return`<g filter="url(#wide)" opacity="0.6">${p}</g><g filter="url(#fine)">${p}</g>`};return ga(`<rect width="1600" height="1000" fill="url(#sky)"/>${el(7,190,700)}<g opacity="0.45">${n(300,50,1300,2.4,"gv",220,9)}</g>`+n(560,110,1700,.5,"gg",380,6)+`<rect width="1600" height="1000" fill="url(#glow)"/><path d="${bt(11,860,150,.5)}" fill="#060c18"/><path d="${bt(12,940,90,.6)}" fill="#010308"/>`,ht("sky",[[0,"#020617"],[.5,"#030a17"],[1,"#04101a"]])+ht("gg",[[0,"#a78bfa",0],[.55,"#2dd4bf",.55],[.9,"#4ade80",.95],[1,"#bbf7d0",.9]])+ht("gv",[[0,"#c084fc",0],[.5,"#818cf8",.45],[.85,"#22d3ee",.8],[1,"#5eead4",.85]])+ma("glow",[[0,"#34d399",.07],[1,"#34d399",0]],.5,.3,.5)+Ga("wide",14)+Ga("fine",2))},al=()=>ga(`<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="1060" cy="520" r="260" fill="url(#sunGlow)"/><circle cx="1060" cy="520" r="70" fill="#fde68a"/><path d="${bt(21,640,230,.52)}" fill="#a05a8c"/><path d="${bt(22,720,210,.55)}" fill="#76406f"/><path d="${bt(23,810,190,.55)}" fill="#4d2a5a"/><path d="${bt(24,900,160,.6)}" fill="#2a1838"/><path d="${bt(25,980,110,.6)}" fill="#160c20"/>`,ht("sky",[[0,"#1e1b4b"],[.4,"#6d28d9"],[.68,"#f472b6"],[.85,"#fb923c"]])+ma("sunGlow",[[0,"#fde68a",.75],[1,"#fb923c",0]])),nl=()=>{let e=(a,n,r,o,s,i=1)=>`<path d="${er(Zo(a,n,r,o,n*.35,r*.37))}" fill="${s}" opacity="${i}"/>`;return ga('<rect width="1600" height="1000" fill="url(#sky)"/>'+e(380,40,1300,.2,"#38bdf8",.45)+e(470,46,1e3,1.4,"#0ea5e9",.7)+e(570,52,1200,2.6,"#0284c7")+e(670,48,900,3.4,"#0369a1")+e(770,44,1100,4.6,"#075985")+e(870,40,800,5.5,"#0c4a6e"),ht("sky",[[0,"#0f172a"],[.6,"#1e3a8a"],[1,"#155e75"]]))},rl=()=>{let e=(a,n,r,o,s)=>`<path d="${er(Zo(a,n,r,o,n*.25,r*.5,30))}" fill="${s}"/>`;return ga('<rect width="1600" height="1000" fill="url(#sky)"/><circle cx="360" cy="260" r="200" fill="url(#sun)"/>'+e(560,60,1700,.6,"#fcd9a6")+e(650,70,1400,2.2,"#f8bf7c")+e(750,60,1500,3.9,"#ee9b55")+e(850,55,1200,5,"#d9773a")+e(940,40,1e3,1,"#b45a2a"),ht("sky",[[0,"#fff7ed"],[.6,"#fde7c8"],[1,"#fbcf98"]])+ma("sun",[[0,"#ffffff",.9],[.4,"#fff1d6",.6],[1,"#fff1d6",0]]))},ol=()=>{let e=Ya(31),a=o=>{let s=Math.pow(e(),1.5),i=1e3-s*1e3*.98,l=e()*(1-s*.6),c=l>.55?"#fde68a":l>.3?"#fb923c":"#f43f5e",d=o?8+e()*16:1+e()*2.6;return`<circle cx="${ce(e()*1600)}" cy="${ce(i)}" r="${ce(d)}" fill="${c}" opacity="${ce((o?.18:.35)+(1-s)*.55)}"/>`},n="",r="";for(let o=0;o<26;o+=1)n+=a(!0);for(let o=0;o<260;o+=1)r+=a(!1);return ga(`<rect width="1600" height="1000" fill="url(#bg)"/><rect width="1600" height="1000" fill="url(#heat)"/><rect width="1600" height="1000" fill="url(#core)"/><g filter="url(#bokeh)">${n}</g><g filter="url(#halo)">${r}</g>${r}`,ht("bg",[[0,"#070505"],[.55,"#1a0905"],[1,"#410f03"]])+ma("heat",[[0,"#f97316",.75],[.45,"#dc2626",.3],[1,"#7f1d1d",0]],.5,1.1,.85)+ma("core",[[0,"#fde68a",.55],[.4,"#f59e0b",.15],[1,"#f59e0b",0]],.5,1.08,.35)+Ga("bokeh",9)+Ga("halo",4))},sl=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,pa=e=>({backgroundImage:sl(e()),backgroundSize:"cover",backgroundPosition:"center"}),Qn=null,il=()=>(Qn||(Qn={aurora:pa(tl),mountains:pa(al),waves:pa(nl),dunes:pa(rl),embers:pa(ol)}),Qn),Ka=[{id:"wash",label:"Soft wash",className:"app-wash"},{id:"accent",label:"Accent",dark:!0,style:{backgroundImage:"radial-gradient(70rem 50rem at 10% 0%, rgb(var(--accent-400)), transparent 60%), radial-gradient(60rem 50rem at 100% 100%, rgb(var(--accent-700)), transparent 60%), linear-gradient(135deg, rgb(var(--accent-600)), rgb(var(--accent-900)))"}},{id:"aurora",label:"Northern lights",dark:!0,drawn:"aurora"},{id:"mountains",label:"Mountains",dark:!0,drawn:"mountains"},{id:"waves",label:"Waves",dark:!0,drawn:"waves"},{id:"dunes",label:"Dunes",drawn:"dunes"},{id:"embers",label:"Embers",dark:!0,drawn:"embers"},{id:"dusk",label:"Dusk",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 80% 0%, #fb923c99, transparent 60%), radial-gradient(60rem 45rem at 0% 100%, #db277788, transparent 60%), linear-gradient(160deg, #312e81, #4c1d95 55%, #831843)"}},{id:"mist",label:"Mist",style:{backgroundImage:"radial-gradient(60rem 40rem at 0% 0%, #bae6fd, transparent 60%), radial-gradient(55rem 40rem at 100% 100%, #e9d5ff, transparent 60%), linear-gradient(160deg, #f8fafc, #e2e8f0)"}},{id:"graphite",label:"Graphite",dark:!0,style:{backgroundImage:"radial-gradient(60rem 40rem at 20% 0%, #3f3f46, transparent 60%), linear-gradient(160deg, #18181b, #09090b)"}}],Qo=e=>e.drawn?{id:e.id,label:e.label,dark:e.dark,style:il()[e.drawn]}:e,fa=()=>Ka.map(Qo),es=Ka.map(e=>e.id),It="wash",ba=(e,a,n="Your picture")=>e==="custom"&&a?{id:"custom",label:n,dark:a.dark,style:{backgroundImage:`url("${a.url}")`,backgroundSize:"cover",backgroundPosition:"center"}}:Qo(Ka.find(r=>r.id===e)||Ka[0]),tr=e=>new Promise((a,n)=>{if(!e||!/^image\//.test(e.type)){n(new Error("That is not a picture."));return}let r=URL.createObjectURL(e),o=new Image;o.onload=()=>{try{let s=Math.min(1,2560/o.naturalWidth,1600/o.naturalHeight),i=Math.max(1,Math.round(o.naturalWidth*s)),l=Math.max(1,Math.round(o.naturalHeight*s)),c=document.createElement("canvas");c.width=i,c.height=l;let d=c.getContext("2d");d.drawImage(o,0,0,i,l);let p=d.getImageData(0,0,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(l/2))).data,m=0,u=0;for(let b=0;b<p.length;b+=4*16)m+=.2126*p[b]+.7152*p[b+1]+.0722*p[b+2],u+=1;a({url:c.toDataURL("image/jpeg",.85),dark:u>0&&m/u<140})}catch(s){n(s)}finally{URL.revokeObjectURL(r)}},o.onerror=()=>{URL.revokeObjectURL(r),n(new Error("The picture could not be read."))},o.src=r}),ar=(e="wallpaper")=>{try{let a=localStorage.getItem(e);return a==="custom"||es.indexOf(a)!==-1?a:It}catch{return It}},nr=(e="wallpaperPicture")=>{try{let a=localStorage.getItem(e);if(!a)return null;let n=JSON.parse(a);return n&&typeof n.url=="string"&&n.url.startsWith("data:image/")?{url:n.url,dark:!!n.dark}:null}catch{return null}},Ja=(e,a)=>{try{return a?localStorage.setItem(e,JSON.stringify(a)):localStorage.removeItem(e),!0}catch{return!1}};var zt=({active:e,onClick:a,icon:n,label:r,disabled:o})=>t("button",{type:"button",onClick:a,"aria-pressed":e,disabled:o,className:`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${e?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300":"bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15"}`},t(T,{icon:n,size:16}),r),ts=({children:e})=>t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},e),as=({label:e,active:a,onClick:n,className:r="",style:o})=>t("button",{type:"button",onClick:n,title:e,"aria-label":`Wallpaper: ${e}`,"aria-pressed":a,className:"flex flex-col gap-1 text-left min-w-0"},t("span",{className:`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${r} ${a?"ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800":"ring-1 ring-black/10 dark:ring-white/15 hover:ring-black/25 dark:hover:ring-white/30"}`,style:o}),t("span",{className:`text-[11px] leading-tight truncate ${a?"font-semibold text-blue-700 dark:text-blue-400":"text-gray-600 dark:text-gray-300"}`},e)),Xa=({dark:e,setDark:a,accent:n,setAccent:r,glass:o,setGlass:s,presets:i=rt,layout:l,wallpaper:c,onDone:d})=>t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Mode"),t("div",{className:"grid grid-cols-2 gap-1"},t(zt,{active:!e,onClick:()=>a(!1),icon:"sun",label:"Light"}),t(zt,{active:e,onClick:()=>a(!0),icon:"moon",label:"Dark"})),s&&t(w,null,t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Surface"),t("div",{className:"grid grid-cols-2 gap-1"},t(zt,{active:!o,onClick:()=>s(!1),icon:"stop",label:"Solid"}),t(zt,{active:o,onClick:()=>s(!0),icon:"layers",label:"Glass"}))),l&&t(w,null,t(ts,null,"Layout"),t("div",{className:"grid grid-cols-2 gap-1"},t(zt,{active:l.current!=="desktop",onClick:()=>l.set("classic"),icon:"layoutSidebar",label:"Classic"}),t(zt,{active:l.current==="desktop",disabled:!l.available,onClick:()=>l.set("desktop"),icon:"layoutDesktop",label:"Desktop"})),!l.available&&t("div",{className:"px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]"},"The desktop needs a wider window.")),t("div",{className:"px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400"},"Color"),t("div",{className:"flex flex-wrap gap-2.5 p-0.5"},i.map(p=>{let m=p.id===n;return t("button",{key:p.id,type:"button",onClick:()=>r(p.id),title:p.label,"aria-label":p.label,"aria-pressed":m,className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${m?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:ft(p)}})})),c&&t(w,null,t(ts,null,"Wallpaper"),t("div",{className:"grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5"},fa().map(p=>t(as,{key:p.id,label:p.label,active:c.id===p.id,onClick:()=>c.set(p.id),className:p.className,style:p.style})),c.custom&&t(as,{label:c.customLabel||"Your picture",active:c.id==="custom",onClick:()=>c.set("custom"),style:{backgroundImage:`url("${c.custom.url}")`}}),t("button",{type:"button",onClick:()=>{d&&d(),c.choose()},title:"Choose a picture from this computer","aria-label":"Choose a picture for the wallpaper",className:"group flex flex-col gap-1 text-left"},t("span",{className:"aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors"},t(T,{icon:"upload",size:16})),t("span",{className:"text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300"},"Your own\u2026"))),c.custom&&t("button",{type:"button",onClick:c.drop,className:"flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"},t(T,{icon:"trash",size:14}),"Remove your picture"))),ll=e=>{let{dark:a}=e,[n,r]=k(!1),o=V(null);return B(()=>{if(!n)return;let s=l=>{o.current&&!o.current.contains(l.target)&&r(!1)},i=l=>{l.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",s),document.addEventListener("keydown",i),()=>{document.removeEventListener("mousedown",s),document.removeEventListener("keydown",i)}},[n]),t("div",{className:"relative",ref:o},t("button",{type:"button",onClick:()=>r(!n),className:"p-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":"Appearance","aria-haspopup":"true","aria-expanded":n,title:"Appearance"},t(T,{icon:a?"sun":"moon",size:20,className:a?"text-yellow-500":"text-gray-600"})),n&&t("div",{className:`absolute right-0 mt-2 min-w-[200px] ${e.wallpaper?"w-64":""} max-w-[calc(100vw-2rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-2 z-50`,role:"dialog","aria-label":"Appearance"},t(Xa,{...e,onDone:()=>r(!1)})))},Ft=ll;var Bt=(e,a,n)=>{B(()=>{if(!e)return;let r=s=>{n.some(i=>i.current&&i.current.contains(s.target))||a(!1)},o=s=>{s.key==="Escape"&&a(!1)};return document.addEventListener("pointerdown",r),document.addEventListener("keydown",o),()=>{document.removeEventListener("pointerdown",r),document.removeEventListener("keydown",o)}},[e])},cl=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},ns="shrink-0 rounded-full bg-linear-to-br from-blue-400 to-blue-600 text-on-accent font-bold flex items-center justify-center",rr=({icon:e,tone:a,onClick:n,children:r})=>t("button",{type:"button",role:"menuitem",onClick:n,className:`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm text-left transition-colors ${a==="danger"?"text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},e&&t(T,{icon:e,size:16,className:a==="danger"?"":"text-gray-500 dark:text-gray-400"}),r),dl=({account:e,theme:a})=>{let[n,r]=k(!1),[o,s]=k("main"),i=V(null);Bt(n,r,[i]);let l=e.items||[],c=l.filter(f=>f.tone!=="danger"),d=l.filter(f=>f.tone==="danger"),p=e.initials||cl(e.name),m=a&&(a.presets||rt).find(f=>f.id===a.accent),u=f=>()=>{r(!1),f.onClick&&f.onClick()},b=t("div",{className:"my-1.5 border-t border-black/5 dark:border-white/10"});return t("div",{className:"relative shrink-0",ref:i},t("button",{type:"button",onClick:()=>{s("main"),r(!n)},"aria-haspopup":"true","aria-expanded":n,"aria-label":e.label||"Account",className:"flex items-center gap-2 pl-1 pr-1 sm:pr-2 py-1 rounded-xl hover:bg-white/70 dark:hover:bg-white/10 transition-colors"},t("span",{className:`${ns} w-8 h-8 text-xs`},p),t("span",{className:"hidden sm:block text-sm font-medium text-gray-800 dark:text-white max-w-32 truncate"},e.name),t(T,{icon:"chevronDown",size:14,className:"hidden sm:block text-gray-400 shrink-0"})),n&&t("div",{className:"absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-1.5 z-40",role:"menu"},t("div",{className:"p-2.5 mb-1.5 rounded-lg bg-linear-to-br from-blue-500/15 to-transparent dark:from-blue-400/15"},t("div",{className:"flex items-center gap-3"},t("span",{className:`${ns} w-10 h-10 text-sm shadow-sm`},p),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),(e.tag||e.subtitle)&&t("div",{className:"flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 min-w-0"},e.tag&&t("span",{className:"shrink-0 px-1.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold uppercase tracking-wide"},e.tag),e.subtitle&&t("span",{className:"truncate"},e.subtitle)))),e.extra&&t("div",{className:"mt-3"},e.extra)),o==="look"&&a?t("div",{className:"grid gap-1.5",role:"group","aria-label":"Appearance"},t("button",{type:"button",onClick:()=>s("main"),className:"w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-left text-gray-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(T,{icon:"chevronLeft",size:16,className:"text-gray-400"}),"Appearance"),t("div",{className:"px-2.5 pb-1 grid gap-1.5"},t(Xa,{...a,onDone:()=>r(!1)}))):t(w,null,a&&t(rr,{icon:a.dark?"moon":"sun",onClick:()=>s("look")},t("span",{className:"flex-1"},"Appearance"),m&&t("span",{className:"w-3 h-3 rounded-full shrink-0",style:{backgroundColor:ft(m)}}),t(T,{icon:"chevronRight",size:14,className:"text-gray-400"})),a&&c.length>0&&b,c.map(f=>t(rr,{key:f.label,icon:f.icon,onClick:u(f)},f.label)),d.length>0&&(a||c.length>0)&&b,d.map(f=>t(rr,{key:f.label,icon:f.icon,tone:"danger",onClick:u(f)},f.label)))))},Za=dl;var Qa=[{label:"Developed by",name:"AuxXxilium",href:"https://github.com/AuxXxilium"},{label:"Designed by",name:"Fulcrum",href:"https://github.com/FulcrumCode"}],or=({name:e,href:a})=>t("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 hover:underline"},e),ul=({compact:e=!1,extra:a=[],className:n=""})=>e?t("p",{className:`text-xs text-gray-500 dark:text-gray-400 ${n}`},t("span",{className:"block whitespace-nowrap"},"One UI by ",t(or,{...Qa[0]})),t("span",{className:"block whitespace-nowrap"},"Designed by ",t(or,{...Qa[1]}))):t("div",{className:`space-y-3 text-sm ${n}`},[...a,...Qa].map(r=>t("div",{key:r.label,className:"flex justify-between items-baseline gap-4"},t("span",{className:"text-gray-600 dark:text-gray-400"},r.label),r.href?t(or,{...r}):t("span",{className:"text-gray-900 dark:text-white text-right"},r.name)))),xt=ul;var rs=0,Ve=[],sr=new Set,os=()=>sr.forEach(e=>e(Ve)),en=e=>{let a=Ve.length;Ve=Ve.filter(n=>n.id!==e),Ve.length!==a&&os()},de=(e,a="success")=>{if(e==null||e===""||e===!1)return;rs+=1;let n=rs;Ve=Ve.filter(r=>r.message!==e),Ve=[...Ve,{id:n,message:e,kind:a}].slice(-3),os(),setTimeout(()=>en(n),3e3)},ir=e=>(sr.add(e),e(Ve),()=>sr.delete(e));var pl=()=>{let[e,a]=k([]);return B(()=>ir(a),[]),t("div",{className:"fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 px-4 pointer-events-none",role:"status","aria-live":"polite"},e.map(n=>t("button",{key:n.id,type:"button",onClick:()=>en(n.id),className:"pointer-events-auto max-w-[min(36rem,100%)] flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu ring-1 ring-black/5 dark:ring-transparent text-sm text-left text-gray-800 dark:text-gray-100 animate-[oui-rise-in_160ms_ease-out]"},t("span",{className:`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${n.kind==="info"?"bg-blue-500/15 text-blue-600 dark:text-blue-400":"bg-green-500/15 text-green-600 dark:text-green-400"}`},t(T,{icon:n.kind==="info"?"info":"check",size:13})),t("span",{className:"min-w-0"},n.message))))},lr=()=>{let[e,a]=k("");return[e,r=>{if(r&&typeof r=="object"&&!Array.isArray(r)&&"ok"in r){r.ok?(de(r.text),a("")):a(r);return}r&&de(r),a("")}]},ha=pl;var jt={viewer:null,player:null},cr=new Set,ml=()=>cr.forEach(e=>e(jt)),Ut=e=>{jt={...jt,...e},ml()},gl=new Set(["image","video","audio"]),tn=(e,a=0)=>{let n=e||[],r=n[Math.min(Math.max(0,a),n.length-1)],o=n.filter(i=>i&&i.url&&gl.has(i.kind));if(!o.length)return;let s=o.includes(r)?r:o[0];if(s.kind==="audio"){let i=o.filter(l=>l.kind==="audio");Ut({player:{queue:i,index:i.indexOf(s),started:Date.now()}})}else{let i=o.filter(l=>l.kind!=="audio");Ut({viewer:{items:i,index:i.indexOf(s)}})}},Ht=e=>{let a=jt.viewer;!a||a.items.length<2||Ut({viewer:{...a,index:(a.index+e+a.items.length)%a.items.length}})},xa=e=>{let a=jt.player;if(!a)return;let n=a.index+e;n<0||n>=a.queue.length||Ut({player:{...a,index:n,started:Date.now()}})},va=()=>Ut({viewer:null}),dr=()=>Ut({player:null}),ya=e=>(cr.add(e),e(jt),()=>cr.delete(e));var fl={of:(e,a)=>`${e} of ${a}`,download:"Download",close:"Close",previous:"Previous",next:"Next"},an="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white transition-colors",bl=({text:e})=>{let a={...fl,...e},[n,r]=k(null);if(B(()=>ya(l=>r(l.viewer)),[]),B(()=>{if(!n)return;let l=d=>{d.key==="Escape"?(d.stopPropagation(),va()):d.key==="ArrowRight"?Ht(1):d.key==="ArrowLeft"&&Ht(-1)},c=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",l,!0),()=>{document.body.style.overflow=c,window.removeEventListener("keydown",l,!0)}},[!!n]),!n)return null;let o=n.items[n.index],s=n.items.length>1,i=l=>{l.target===l.currentTarget&&va()};return t("div",{className:"fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm select-none",role:"dialog","aria-modal":"true","aria-label":o.name,onClick:i},t("div",{className:"flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white"},t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium"},o.name),s&&t("div",{className:"text-xs text-white/60 tabular-nums"},a.of(n.index+1,n.items.length))),t("a",{className:an,href:o.download||o.url,download:o.name,title:a.download,"aria-label":a.download},t(T,{icon:"download",size:18})),t("button",{type:"button",className:an,onClick:va,title:a.close,"aria-label":a.close},t(T,{icon:"close",size:18}))),t("div",{className:"relative flex-1 min-h-0 flex items-center justify-center px-4 pb-6 sm:px-20",onClick:i},o.kind==="video"?t("video",{key:o.url,src:o.url,controls:!0,autoPlay:!0,playsInline:!0,className:"max-w-full max-h-full rounded-xl bg-black shadow-2xl"}):t("img",{key:o.url,src:o.url,alt:o.name,draggable:!1,className:"max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-[oui-rise-in_160ms_ease-out]"}),s&&t("button",{type:"button",className:`${an} absolute left-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Ht(-1),title:a.previous,"aria-label":a.previous},t(T,{icon:"chevronLeft",size:22})),s&&t("button",{type:"button",className:`${an} absolute right-3 top-1/2 -translate-y-1/2 w-11! h-11!`,onClick:()=>Ht(1),title:a.next,"aria-label":a.next},t(T,{icon:"chevronRight",size:22}))))},ur=bl;var hl={player:"Music player",of:(e,a)=>`${e} of ${a}`,previous:"Previous",play:"Play",pause:"Pause",next:"Next",close:"Close",position:"Position"},ss=e=>!Number.isFinite(e)||e<0?"0:00":`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,pr="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-colors",xl=({text:e,className:a=""})=>{let n={...hl,...e},[r,o]=k(null),[s,i]=k(!1),[l,c]=k(0),[d,p]=k(0),m=V(null);B(()=>ya(h=>o(h.player)),[]);let u=r?r.queue[r.index]:null;if(B(()=>{let h=m.current;!h||!u||(c(0),p(0),h.src=u.url,h.play().catch(()=>i(!1)))},[u&&u.url,r&&r.started]),!r||!u)return null;let b=r.queue.length,f=()=>{let h=m.current;h&&(h.paused?h.play().catch(()=>{}):h.pause())};return t("div",{className:`fixed left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-[min(24rem,calc(100vw-6.5rem))] md:w-[min(24rem,calc(100vw-2rem))] rounded-2xl shadow-xl panel panel-menu ring-1 ring-black/5 dark:ring-transparent p-3 transition-[left] duration-300 ${a}`,role:"region","aria-label":n.player},t("audio",{ref:m,preload:"metadata",onPlay:()=>i(!0),onPause:()=>i(!1),onTimeUpdate:h=>c(h.currentTarget.currentTime),onLoadedMetadata:h=>p(h.currentTarget.duration),onDurationChange:h=>p(h.currentTarget.duration),onEnded:()=>{r.index+1<b?xa(1):i(!1)}}),t("div",{className:"flex items-center gap-2"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-1"},t(T,{icon:"music",size:20})),t("div",{className:"min-w-0 flex-1"},t("div",{className:"truncate text-sm font-medium text-gray-900 dark:text-white",title:u.name},u.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400 tabular-nums truncate"},ss(l)," / ",ss(d),b>1&&` \xB7 ${n.of(r.index+1,b)}`)),t("button",{type:"button",className:pr,onClick:()=>xa(-1),disabled:r.index===0,title:n.previous,"aria-label":n.previous},t(T,{icon:"chevronLeft",size:16})),t("button",{type:"button",onClick:f,title:s?n.pause:n.play,"aria-label":s?n.pause:n.play,className:"w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-on-accent shadow-sm transition-colors"},t(T,{icon:s?"pause":"start",size:16})),t("button",{type:"button",className:pr,onClick:()=>xa(1),disabled:r.index+1>=b,title:n.next,"aria-label":n.next},t(T,{icon:"chevronRight",size:16})),t("button",{type:"button",className:pr,onClick:()=>{m.current&&m.current.pause(),dr()},title:n.close,"aria-label":n.close},t(T,{icon:"close",size:16}))),t("input",{type:"range",className:"mt-2 w-full h-1.5",min:0,max:d||0,step:"any",value:l,"aria-label":n.position,onInput:h=>{let v=Number(h.currentTarget.value);m.current&&(m.current.currentTime=v),c(v)}}))},mr=xl;var wa=Ha(!1);var ka=420,_a=260,nn=6,rn=48,is=120,fr=(e,a)=>{let n=a.w,r=a.h,o=Math.round(n/2),s=Math.round(r/2);switch(e.snap){case"max":return{x:0,y:0,w:n,h:r};case"left":return{x:0,y:0,w:o,h:r};case"right":return{x:o,y:0,w:n-o,h:r};case"tl":return{x:0,y:0,w:o,h:s};case"tr":return{x:o,y:0,w:n-o,h:s};case"bl":return{x:0,y:s,w:o,h:r-s};case"br":return{x:o,y:s,w:n-o,h:r-s};default:return{x:e.x,y:e.y,w:e.w,h:e.h}}},Na=(e,a)=>{let n=Math.max(ka,Math.min(e.w,a.w)),r=Math.max(_a,Math.min(e.h,a.h));return{w:n,h:r,x:Math.max(is-n,Math.min(e.x,a.w-is)),y:Math.max(0,Math.min(e.y,a.h-40))}},on="w-7 h-7 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors",gr="hover:bg-black/5 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-white",vl=[["n","top-0 left-3 right-3 h-1.5 cursor-ns-resize"],["s","bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"],["w","left-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["e","right-0 top-3 bottom-3 w-1.5 cursor-ew-resize"],["nw","top-0 left-0 w-3 h-3 cursor-nwse-resize"],["ne","top-0 right-0 w-3 h-3 cursor-nesw-resize"],["sw","bottom-0 left-0 w-3 h-3 cursor-nesw-resize"],["se","bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"]],yl=({win:e,app:a,z:n,focused:r,area:o,areaRef:s,text:i,onFocus:l,onChange:c,onClose:d,onMinimize:p,onToggleMax:m,onSnapPreview:u,onBusy:b,onHelp:f,onTitleMenu:h,children:v})=>{let M=V(null),C=V(null),W=fr(e,o),L=E=>{let $=C.current;if(!$||E.ctrlKey||$.contains(E.target))return;let Q=E.deltaMode===1?16:E.deltaMode===2?$.clientHeight:1;$.scrollBy({top:E.deltaY*Q,left:E.deltaX*Q}),E.preventDefault()},S=E=>{let $=s.current?s.current.getBoundingClientRect():{left:0,top:0};return{x:E.clientX-$.left,y:E.clientY-$.top}},R=E=>{let $=E.x<=nn,Q=E.x>=o.w-nn,se=E.y<=nn,Ce=E.y>=o.h-nn,le=E.x<=rn,re=E.x>=o.w-rn,me=E.y<=rn,$e=E.y>=o.h-rn;return $&&me||se&&le?"tl":Q&&me||se&&re?"tr":$&&$e||Ce&&le?"bl":Q&&$e||Ce&&re?"br":se?"max":$?"left":Q?"right":null},A=E=>{if(!(E.button!==0||E.target.closest("button"))){l(),M.current={kind:"move",start:S(E),rect:W,moved:!1,snapped:!!e.snap,snap:null};try{E.currentTarget.setPointerCapture(E.pointerId)}catch{}}},U=E=>{let $=M.current;if(!$||$.kind!=="move")return;let Q=S(E),se=Q.x-$.start.x,Ce=Q.y-$.start.y;if(!$.moved){if(Math.abs(se)+Math.abs(Ce)<4)return;if($.moved=!0,b(!0),$.snapped){let me=($.start.x-$.rect.x)/$.rect.w;$.rect={x:Math.round($.start.x-me*e.w),y:0,w:e.w,h:e.h},$.snapped=!1}}let le=Na({...$.rect,x:$.rect.x+se,y:$.rect.y+Ce},o),re=R(Q);re!==$.snap&&($.snap=re,u(re)),c({x:le.x,y:le.y,w:le.w,h:le.h,snap:void 0})},j=()=>{let E=M.current;M.current=null,!(!E||!E.moved)&&(b(!1),u(null),E.snap&&c({snap:E.snap}))},D=E=>$=>{if($.button===0){$.stopPropagation(),l(),M.current={kind:"size",dir:E,start:S($),rect:W},b(!0);try{$.currentTarget.setPointerCapture($.pointerId)}catch{}}},K=E=>{let $=M.current;if(!$||$.kind!=="size")return;let Q=S(E),se=Q.x-$.start.x,Ce=Q.y-$.start.y,{x:le,y:re,w:me,h:$e}=$.rect;$.dir.includes("e")&&(me=Math.min(Math.max(ka,$.rect.w+se),o.w-le)),$.dir.includes("s")&&($e=Math.min(Math.max(_a,$.rect.h+Ce),o.h-re)),$.dir.includes("w")&&(me=Math.max(ka,$.rect.w-se),le=$.rect.x+$.rect.w-me,le<0&&(me+=le,le=0)),$.dir.includes("n")&&($e=Math.max(_a,$.rect.h-Ce),re=$.rect.y+$.rect.h-$e,re<0&&($e+=re,re=0)),c({x:le,y:re,w:me,h:$e,snap:void 0})},F=()=>{M.current&&(M.current=null,b(!1))},O=e.snap==="max";return t("section",{"data-win":e.id,role:"dialog","aria-label":a.label,style:{left:`${W.x}px`,top:`${W.y}px`,width:`${W.w}px`,height:`${W.h}px`,zIndex:n,display:e.min?"none":void 0},onPointerDownCapture:l,onWheel:L,className:`absolute flex flex-col overflow-clip oui-win ${O?"":"rounded-2xl"} ${r?"shadow-2xl ring-1 ring-black/10 dark:ring-transparent":"shadow-xl ring-1 ring-black/5 dark:ring-transparent"}`},t("header",{className:"flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 shrink-0 select-none cursor-default",onPointerDown:A,onPointerMove:U,onPointerUp:j,onPointerCancel:j,onDblClick:E=>{E.target.closest("button")||m()},onContextMenu:h},t("div",{className:`flex items-center gap-2 min-w-0 ${r?"":"opacity-60"}`},t("span",{className:"w-6 h-6 shrink-0 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center"},t(T,{icon:a.icon,size:14})),t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100 truncate"},a.label)),t("div",{className:"flex items-center gap-0.5 shrink-0"},f&&t("button",{type:"button",className:`${on} ${gr} text-[13px] font-semibold`,onClick:f,"aria-label":i.help,title:i.help},"?"),t("button",{type:"button",className:`${on} ${gr}`,onClick:p,"aria-label":i.minimize,title:i.minimize},t(T,{icon:"minimize",size:14})),t("button",{type:"button",className:`${on} ${gr}`,onClick:m,"aria-label":O?i.restore:i.maximize,title:O?i.restore:i.maximize},t(T,{icon:O?"restoreWindow":"maximize",size:13})),t("button",{type:"button",className:`${on} hover:bg-red-500/10 hover:text-red-600 dark:hover:bg-red-500/20 dark:hover:text-red-400`,onClick:d,"aria-label":i.close,title:i.close},t(T,{icon:"close",size:15})))),t("div",{ref:C,className:"oui-win-page flex-1 min-h-0 overflow-auto overscroll-contain px-4 sm:px-5 pb-5 pt-1"},t(wa.Provider,{value:!0},v)),!O&&vl.map(([E,$])=>t("div",{key:E,className:`absolute ${$}`,onPointerDown:D(E),onPointerMove:K,onPointerUp:F,onPointerCancel:F})))},ls=yl;var Wt="application/x-oneui-app",wl=["max","left","right","tl","tr","bl","br"],kl=["sm","md","lg"],sn=e=>typeof e=="number"&&Number.isFinite(e)?e:null,cs=e=>{if(!e||typeof e.id!="string")return null;let a=sn(e.x),n=sn(e.y),r=sn(e.w),o=sn(e.h);if(a===null||n===null||r===null||o===null)return null;let s={id:e.id,x:a,y:n,w:r,h:o,min:!!e.min};return wl.indexOf(e.snap)!==-1&&(s.snap=e.snap),s},br=e=>Array.isArray(e)?e.filter(a=>typeof a=="string"):null,_l=e=>({wins:[],stack:[],shortcuts:e.slice(),geo:{},pinned:[],names:{},iconSize:"md",hideIcons:!1,pinnedNames:!0,autoArrange:!0,iconPos:{}}),ds=(e,a)=>{let n=_l(a);try{let r=localStorage.getItem(e);if(!r)return n;let o=JSON.parse(r);if(!o||typeof o!="object")return n;let s=Array.isArray(o.wins)?o.wins.map(cs).filter(Boolean):[],i=s.map(m=>m.id),l=(br(o.stack)||[]).filter(m=>i.indexOf(m)!==-1);i.forEach(m=>{l.indexOf(m)===-1&&l.push(m)});let c={};o.geo&&typeof o.geo=="object"&&Object.keys(o.geo).forEach(m=>{let u=cs({id:m,...o.geo[m]});u&&(c[m]={x:u.x,y:u.y,w:u.w,h:u.h})});let d={};o.names&&typeof o.names=="object"&&Object.keys(o.names).forEach(m=>{typeof o.names[m]=="string"&&o.names[m].trim()&&(d[m]=o.names[m].slice(0,40))});let p={};return o.iconPos&&typeof o.iconPos=="object"&&Object.keys(o.iconPos).forEach(m=>{let u=o.iconPos[m];u&&Number.isInteger(u.c)&&Number.isInteger(u.r)&&u.c>=0&&u.r>=0&&u.c<200&&u.r<200&&(p[m]={c:u.c,r:u.r})}),{wins:s,stack:l,shortcuts:br(o.shortcuts)||n.shortcuts,geo:c,pinned:br(o.pinned)||[],names:d,iconSize:kl.indexOf(o.iconSize)!==-1?o.iconSize:"md",hideIcons:!!o.hideIcons,pinnedNames:o.pinnedNames!==!1,autoArrange:o.autoArrange!==!1,iconPos:p}}catch{return n}},us=(e,a)=>{try{localStorage.setItem(e,JSON.stringify({wins:a.wins.map(({id:n,x:r,y:o,w:s,h:i,min:l,snap:c})=>({id:n,x:r,y:o,w:s,h:i,min:l,snap:c})),stack:a.stack,shortcuts:a.shortcuts,geo:a.geo,pinned:a.pinned,names:a.names,iconSize:a.iconSize,hideIcons:a.hideIcons,pinnedNames:a.pinnedNames,autoArrange:a.autoArrange,iconPos:a.iconPos}))}catch{}};var Nl=(e,a)=>{let n=[],r=e.filter(o=>!o.section);return r.length&&n.push({name:"",label:a,apps:r}),e.forEach(o=>{if(!o.section)return;let s=n.find(i=>i.name===o.section);s||(s={name:o.section,label:o.section,apps:[]},n.push(s)),s.apps.push(o)}),n},ln=({app:e,size:a,className:n=""})=>t(T,{icon:e.icon,size:a,className:n}),Cl=({apps:e,text:a,onOpen:n,onContextMenu:r,appMenu:o,onClose:s,footer:i})=>{let[l,c]=k(""),d=V(null);B(()=>{d.current&&d.current.focus()},[]);let p=l.trim().toLowerCase(),m=p?e.filter(f=>`${f.label} ${f.subtitle||""} ${f.section||""}`.toLowerCase().includes(p)):e,u=p?[{name:"results",label:a.results,apps:m}]:Nl(m,a.apps),b=f=>t("button",{key:f.id,type:"button",onClick:()=>n(f.id),onContextMenu:f.href?void 0:r(o(f.id,"launcher")),draggable:!f.href,onDragStart:h=>{h.dataTransfer.effectAllowed="copyMove",h.dataTransfer.setData(Wt,f.id),h.dataTransfer.setData("text/plain",f.label),setTimeout(s,0)},title:f.subtitle||f.label,className:"group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t("span",{className:"relative w-11 h-11 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105"},t(ln,{app:f,size:22}),f.href&&t("span",{className:"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm","aria-hidden":"true"},"\u2197")),t("span",{className:"text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2"},f.label));return t("div",{className:"absolute left-2 top-full mt-2 w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-3 z-50"},t("div",{className:"relative mb-2"},t(T,{icon:"search",size:16,className:"absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"}),t("input",{ref:d,type:"search",value:l,onInput:f=>c(f.currentTarget.value),onKeyDown:f=>{f.key==="Enter"&&m.length&&n(m[0].id)},placeholder:a.search,"aria-label":a.search,className:"w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"})),t("div",{className:"max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto"},u.map(f=>t("div",{key:f.name,className:"pt-1"},t("div",{className:"px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},f.label),t("div",{className:"grid grid-cols-4 sm:grid-cols-5 gap-1"},f.apps.map(b)))),!m.length&&t("p",{className:"px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400"},a.noMatch)),i&&t("div",{className:"mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400"},i))},Ml=()=>{let e=typeof navigator<"u"&&navigator.language||"en";try{let a=new Intl.Locale(e),n=(typeof a.getWeekInfo=="function"?a.getWeekInfo():a.weekInfo)||null;if(n&&n.firstDay)return n.firstDay%7}catch{}return/^en-US$|^en$/.test(e)?0:1},Sl=(e,a)=>{let n=new Date(e.getFullYear(),e.getMonth(),1);n.setDate(1-(n.getDay()-a+7)%7);let r=[],o=new Date(n);do{let s=[];for(let i=0;i<7;i+=1)s.push(new Date(o)),o.setDate(o.getDate()+1);r.push(s)}while(o.getMonth()===e.getMonth());return r},$l=(e,a)=>e.getFullYear()===a.getFullYear()&&e.getMonth()===a.getMonth()&&e.getDate()===a.getDate(),hr="p-1 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors",El=({now:e,text:a,onSettings:n})=>{let[r,o]=k(()=>new Date(e.getFullYear(),e.getMonth(),1)),s=Sl(r,Ml()),i=s[0].map(p=>p.toLocaleDateString(void 0,{weekday:"short"})),l=p=>o(new Date(r.getFullYear(),r.getMonth()+p,1)),c=r.getFullYear()===e.getFullYear()&&r.getMonth()===e.getMonth(),d=r.toLocaleDateString(void 0,{month:"long",year:"numeric"});return t("div",{className:"absolute right-2 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-4 z-50"},t("p",{className:"text-3xl font-semibold tabular-nums text-gray-900 dark:text-white"},e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),t("p",{className:"text-sm text-gray-600 dark:text-gray-300"},e.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})),t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("div",{className:"flex items-center justify-between mb-2"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},d.charAt(0).toLocaleUpperCase()+d.slice(1)),t("div",{className:"flex items-center gap-1"},!c&&t("button",{type:"button",className:`${hr} px-2 text-xs font-medium`,onClick:()=>o(new Date(e.getFullYear(),e.getMonth(),1))},a.today),t("button",{type:"button",className:hr,onClick:()=>l(-1),"aria-label":a.previousMonth,title:a.previousMonth},t(T,{icon:"chevronLeft",size:16})),t("button",{type:"button",className:hr,onClick:()=>l(1),"aria-label":a.nextMonth,title:a.nextMonth},t(T,{icon:"chevronRight",size:16})))),t("div",{className:"grid grid-cols-7 gap-0.5 text-center"},i.map((p,m)=>t("span",{key:`h${m}`,className:"py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400"},p)),s.flat().map(p=>t("span",{key:p.toISOString(),className:`py-1.5 text-sm tabular-nums rounded-lg ${$l(p,e)?"bg-blue-600 text-on-accent font-semibold":p.getMonth()===r.getMonth()?"text-gray-800 dark:text-gray-100":"text-gray-400 dark:text-gray-500"}`},p.getDate())))),n&&t("div",{className:"mt-4 pt-3 border-t border-black/5 dark:border-white/10"},t("button",{type:"button",onClick:n,className:"w-full flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-medium bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors"},t(T,{icon:"clock",size:14}),a.clockSettings)))},Al=({text:e,onSettings:a})=>{let[n,r]=k(()=>new Date),[o,s]=k(!1),i=V(null);return Bt(o,s,[i]),B(()=>{let l=setInterval(()=>r(new Date),15e3);return()=>clearInterval(l)},[]),t("div",{ref:i},t("button",{type:"button",onClick:()=>{r(new Date),s(!o)},"aria-haspopup":"true","aria-expanded":o,className:`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${o?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`,title:n.toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"})},n.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})),o&&t(El,{now:n,text:e,onSettings:a&&(()=>{s(!1),a()})}))},Tl=({apps:e,wins:a,focusedId:n,title:r,logo:o,text:s,clock:i,onClockSettings:l,onOpen:c,onPill:d,onPillMenu:p,appMenu:m,onContextMenu:u,pinned:b,pinnedNames:f,onBarMenu:h,onClosePill:v,onShowDesktop:M,tray:C,footer:W})=>{let[L,S]=k(!1),R=V(null);Bt(L,S,[R]);let A=D=>e.find(K=>K.id===D),U=D=>K=>{let F=K.currentTarget.closest("header");D({clientX:K.clientX,clientY:F?F.getBoundingClientRect().bottom+4:K.clientY,preventDefault:()=>K.preventDefault(),stopPropagation:()=>K.stopPropagation()})},j=(b||[]).filter(A).concat(a.map(D=>D.id).filter(D=>(b||[]).indexOf(D)===-1));return t("header",{className:"oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5"},t("div",{ref:R,className:"shrink-0"},t("button",{type:"button",onClick:()=>S(!L),"aria-haspopup":"true","aria-expanded":L,title:s.apps,className:`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${L?"bg-black/5 dark:bg-white/10":"hover:bg-black/5 dark:hover:bg-white/10"}`},typeof o=="string"?t("img",{src:o,alt:"",className:"h-7 w-7 rounded-lg"}):o,r&&t("span",{className:"hidden sm:block text-sm font-semibold text-gray-800 dark:text-white"},r),t(T,{icon:"apps",size:16,className:"text-gray-500 dark:text-gray-400"})),L&&t(Cl,{apps:e,text:s,appMenu:m,onContextMenu:u,onOpen:D=>{S(!1),c(D)},onClose:()=>S(!1),footer:W})),t("div",{className:"flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none",onContextMenu:h},j.map(D=>{let K=A(D);if(!K)return null;let F=a.find(E=>E.id===D),O=F&&D===n&&!F.min;return F?t("button",{key:D,type:"button",onClick:()=>d(D),onMouseDown:E=>{E.button===1&&E.preventDefault()},onAuxClick:E=>{E.button===1&&(E.preventDefault(),v(D))},onContextMenu:U(p(D)),title:`${K.label} - ${s.middleClick}`,className:`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${O?"panel shadow-sm ring-1 ring-black/5 dark:ring-transparent text-gray-900 dark:text-white":F.min?"text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`},t("span",{className:`w-6 h-6 rounded-md flex items-center justify-center ${O?"text-blue-600 dark:text-blue-400":""}`},t(ln,{app:K,size:16})),t("span",{className:"max-w-[10rem] truncate"},K.label),t("span",{className:`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${O?"w-5 bg-blue-500":"w-2.5 bg-gray-400 dark:bg-gray-500"}`})):t("button",{key:D,type:"button",onClick:()=>c(D),onContextMenu:U(p(D)),title:K.label,"aria-label":K.label,className:`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${f?"gap-1.5 pl-1.5 pr-3 py-1 text-sm":"w-8 h-8 justify-center"}`},f?t(w,null,t("span",{className:"w-6 h-6 rounded-md flex items-center justify-center opacity-80"},t(ln,{app:K,size:16})),t("span",{className:"max-w-[10rem] truncate text-gray-500 dark:text-gray-400"},K.label)):t(ln,{app:K,size:17}))})),t("div",{className:"flex items-center gap-1.5 shrink-0"},C,i&&t(Al,{text:s,onSettings:l}),t("button",{type:"button",onClick:M,title:s.showDesktop,"aria-label":s.showDesktop,className:"p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"},t(T,{icon:"showDesktop",size:18}))))},ps=Tl;var xr="rounded-xl panel panel-menu shadow-xl ring-1 ring-black/5 dark:ring-transparent p-1",vr="min-w-44 w-max max-w-72",ms=(e,a)=>`flex w-full items-center gap-2.5 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden enabled:hover:bg-black/5 enabled:focus:bg-black/5 dark:enabled:hover:bg-white/10 dark:enabled:focus:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed ${e.danger?"text-red-600 dark:text-red-400":"text-gray-700 dark:text-gray-200"} ${a?"bg-black/5 dark:bg-white/10":""}`,gs=({item:e})=>t("span",{className:"w-4 h-4 shrink-0 flex items-center justify-center"},e.checked?t(T,{icon:"check",size:16}):e.icon&&t(T,{icon:e.icon,size:16})),cn=e=>[...e.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')].filter(a=>a.closest('[role="menu"]')===e),yr=(e,a)=>{let n=e.currentTarget;if(e.key==="ArrowLeft"&&a){e.preventDefault(),e.stopPropagation(),a();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault(),e.stopPropagation();let r=cn(n);if(!r.length)return;let o=r.indexOf(document.activeElement);(e.key==="ArrowDown"?r[(o+1)%r.length]:r[(o-1+r.length)%r.length]).focus()},Ll=({item:e,onPick:a})=>{let[n,r]=k(!1),[o,s]=k({left:!1,up:!1}),i=V(null),l=V(null),c=V(null),d=u=>{if(clearTimeout(c.current),!n&&i.current){let b=i.current.getBoundingClientRect(),f=e.items.filter(Boolean).length;s({left:b.right+288>window.innerWidth,up:b.top+f*34+16>window.innerHeight})}r(u?"focus":!0)},p=()=>{clearTimeout(c.current),c.current=setTimeout(()=>r(!1),180)};B(()=>()=>clearTimeout(c.current),[]),B(()=>{if(n!=="focus"||!l.current)return;let u=cn(l.current)[0];u&&u.focus()},[n]);let m=()=>{r(!1),i.current?.querySelector("button")?.focus()};return t("div",{ref:i,className:"relative",onMouseEnter:()=>d(!1),onMouseLeave:p},t("button",{type:"button",role:"menuitem","aria-haspopup":"menu","aria-expanded":!!n,disabled:e.disabled,title:e.title,className:ms(e,n),onClick:()=>n?r(!1):d(!0),onKeyDown:u=>{u.key==="ArrowRight"&&(u.preventDefault(),u.stopPropagation(),d(!0))}},t(gs,{item:e}),t("span",{className:"truncate flex-1"},e.label),t(T,{icon:"chevronRight",size:14,className:"shrink-0 opacity-60"})),n&&!e.disabled&&t("div",{ref:l,role:"menu","aria-label":e.label,className:`absolute z-10 ${vr} ${xr} ${o.left?"right-full mr-1":"left-full ml-1"} ${o.up?"bottom-0":"-top-1"}`,onKeyDown:u=>yr(u,m)},t(wr,{items:e.items,onPick:a})))},wr=({items:e,onPick:a})=>t(w,null,e.filter(Boolean).map((n,r)=>{if(n==="separator")return t("div",{key:`sep${r}`,role:"separator",className:"my-1 mx-1.5 h-px bg-black/10 dark:bg-white/10"});if(n.items)return t(Ll,{key:n.label,item:n,onPick:a});let o=n.checked!==void 0;return t("button",{key:n.label,type:"button",role:o?"menuitemcheckbox":"menuitem","aria-checked":o?!!n.checked:void 0,disabled:n.disabled,title:n.title,className:ms(n),onClick:()=>{a(),n.onClick&&n.onClick()}},t(gs,{item:n}),t("span",{className:"truncate"},n.label))})),fs=(e,a,n,r)=>{B(()=>{if(!e)return;let o=()=>n(),s=l=>{a.current&&!a.current.contains(l.target)&&n()},i=l=>{l.key==="Escape"&&(l.preventDefault(),n())};return document.addEventListener("mousedown",s,!0),document.addEventListener("keydown",i),r&&(document.addEventListener("scroll",o,!0),window.addEventListener("resize",o),window.addEventListener("blur",o)),()=>{document.removeEventListener("mousedown",s,!0),document.removeEventListener("keydown",i),r&&(document.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o),window.removeEventListener("blur",o))}},[e])},Ol=({menu:e,onClose:a})=>{let n=V(null);return De(()=>{let r=n.current;if(!e||!r)return;let o=r.offsetWidth,s=r.offsetHeight,i=Math.max(8,Math.min(e.x,window.innerWidth-o-8)),l=e.y+s+8>window.innerHeight?Math.max(8,e.y-s):e.y;r.style.left=`${i}px`,r.style.top=`${l}px`;let c=cn(r)[0];c&&c.focus({preventScroll:!0})},[e]),fs(!!e,n,a,!0),e?t("div",{ref:n,role:"menu","aria-label":e.title||"Actions",className:`fixed z-50 ${vr} ${xr}`,style:{left:`${e.x}px`,top:`${e.y}px`},onContextMenu:r=>{r.preventDefault(),r.stopPropagation()},onKeyDown:r=>yr(r)},e.title&&t("div",{className:"px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate"},e.title),t(wr,{items:e.items,onPick:a})):null},dn=({items:e,label:a="More actions",icon:n="more",align:r="right",className:o=""})=>{let[s,i]=k(!1),l=V(null),c=V(null);fs(s,l,()=>i(!1),!0),De(()=>{let p=c.current;if(!s||!p||!l.current)return;let m=l.current.getBoundingClientRect(),u=p.offsetWidth,b=p.offsetHeight,f=Math.max(8,Math.min(r==="left"?m.left:m.right-u,window.innerWidth-u-8)),h=m.bottom+4+b+8>window.innerHeight?Math.max(8,m.top-4-b):m.bottom+4;p.style.left=`${f}px`,p.style.top=`${h}px`,p.style.visibility="visible";let v=cn(p)[0];v&&v.focus({preventScroll:!0})},[s]);let d=(e||[]).filter(Boolean);return d.length?t("div",{className:`relative shrink-0 ${o}`,ref:l},t("button",{type:"button",onClick:()=>i(!s),"aria-haspopup":"menu","aria-expanded":s,title:a,"aria-label":a,className:"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},t(T,{icon:n,size:16})),s&&t("div",{ref:c,role:"menu","aria-label":a,className:`fixed z-50 text-left ${vr} ${xr}`,style:{left:"0px",top:"0px",visibility:"hidden"},onKeyDown:p=>yr(p)},t(wr,{items:d,onPick:()=>i(!1)}))):null},kr=(e=!0)=>{B(()=>{if(!e)return;let a=n=>{let r=n.target;r&&r.closest&&r.closest('textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])')||n.preventDefault()};return document.addEventListener("contextmenu",a),()=>document.removeEventListener("contextmenu",a)},[e])},vt=Ol;var Pl={apps:"Apps",search:"Search apps",results:"Results",noMatch:"Nothing called that.",showDesktop:"Show desktop",middleClick:"middle-click to close",today:"Today",previousMonth:"Previous month",nextMonth:"Next month",clockSettings:"Date and time settings",help:"Help",minimize:"Minimise",maximize:"Maximise",restore:"Restore",close:"Close",open:"Open",openMax:"Open maximised",bringFront:"Bring to front",restoreSize:"Restore size",leftHalf:"Left half",rightHalf:"Right half",addDesktop:"Add to desktop",removeDesktop:"Remove from desktop",pin:"Pin to taskbar",unpin:"Unpin from taskbar",rename:"Rename",ownName:"Use the app's name",reload:"Reload page",pinnedNames:"Show names of pinned apps",cascade:"Cascade windows",tile:"Tile windows",view:"View",large:"Large icons",medium:"Medium icons",small:"Small icons",hideIcons:"Hide desktop icons",showIcons:"Show desktop icons",arrange:"Sort and arrange",autoArrange:"Auto arrange icons",sortName:"Sort icons by name",wallpaper:"Wallpaper",ownPicture:"Your own picture\u2026",closeAll:"Close all windows",newName:"New name"},bs=e=>{let a=e.dataTransfer;return!a||!Array.prototype.includes.call(a.types||[],Wt)?null:a.getData(Wt)||"pending"},hs={sm:{w:5.25,h:5},md:{w:6.5,h:6.5},lg:{w:8,h:8}},Dl={sm:{tile:"w-9 h-9",glyph:18,text:"text-[11px]",gap:"gap-1"},md:{tile:"w-12 h-12",glyph:24,text:"text-xs",gap:"gap-1.5"},lg:{tile:"w-16 h-16",glyph:32,text:"text-sm",gap:"gap-2"}},Rl=.75,Il=.25,zl=()=>{try{return parseFloat(getComputedStyle(document.documentElement).fontSize)||16}catch{return 16}},Fl=(e,a,n,r,o)=>{let s={};if(a)return e.forEach((p,m)=>{s[p]={c:Math.floor(m/o),r:m%o}}),s;let i=new Set,l=(p,m)=>`${p},${m}`,c=[];e.forEach(p=>{let m=n[p];m&&m.c<r&&m.r<o&&!i.has(l(m.c,m.r))?(s[p]={c:m.c,r:m.r},i.add(l(m.c,m.r))):c.push(p)});let d=0;return c.forEach(p=>{for(;i.has(l(Math.floor(d/o),d%o));)d+=1;s[p]={c:Math.floor(d/o),r:d%o},i.add(l(s[p].c,s[p].r))}),s},xs=1120,vs=740,Vt=30,Bl=e=>{let[a,n]=k({w:1280,h:720});return B(()=>{let r=e.current;if(!r)return;let o=()=>n({w:r.clientWidth,h:r.clientHeight});if(o(),typeof ResizeObserver>"u")return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o);let s=new ResizeObserver(o);return s.observe(r),()=>s.disconnect()},[]),a},jl=({apps:e=[],renderApp:a,title:n,logo:r,tray:o,wallpaper:s,storageKey:i="oneui_desktop",defaultIcons:l,initialApp:c,onFocusChange:d,onHelp:p,clock:m=!0,onClockSettings:u,openRef:b,footer:f,text:h})=>{let v={...Pl,...h},M=e.filter(g=>g&&g.id),C=M.filter(g=>!g.href),W=V(null),L=Bl(W),[S,R]=k(()=>ds(i,l||C.map(g=>g.id))),[A,U]=k(null),[j,D]=k(!1),[K,F]=k(null),[O,E]=k(null),[$,Q]=k({}),[se,Ce]=k(null),le=V(null),re=g=>C.find(N=>N.id===g),me=S.wins.filter(g=>re(g.id)),$e=S.stack.filter(g=>me.some(N=>N.id===g)),Fe=$e.filter(g=>{let N=me.find(_=>_.id===g);return N&&!N.min}),Ee=Fe.length?Fe[Fe.length-1]:null;B(()=>{let g=setTimeout(()=>us(i,S),300);return()=>clearTimeout(g)},[S,i]),B(()=>{d&&Ee&&d(Ee)},[Ee]);let Je=g=>N=>{let _=(typeof g=="function"?g():g)||[];_.filter(Boolean).length&&(N.preventDefault(),N.stopPropagation(),Ce({x:N.clientX,y:N.clientY,items:_}))},Oa=(g,N)=>R(_=>({..._,wins:_.wins.map(H=>H.id===g?{...H,...N}:H)})),$t=(g,N)=>({...g,stack:g.stack.filter(_=>_!==N).concat(N)}),Et=nt(g=>{R(N=>{let _=N.wins.find(Y=>Y.id===g);if(!_||N.stack[N.stack.length-1]===g&&!_.min)return N;let H=$t(N,g);return _.min?{...H,wins:H.wins.map(Y=>Y.id===g?{...Y,min:!1}:Y)}:H})},[]),He=nt(g=>{let N=M.find(_=>_.id===g&&_.href);if(N){window.open(N.href,"_blank","noopener");return}le.current=null,R(_=>{if(_.wins.some(Me=>Me.id===g)){let Me=$t(_,g);return{...Me,wins:Me.wins.map(Pn=>Pn.id===g?{...Pn,min:!1}:Pn)}}let H=_.wins.length%8,Y=W.current?{w:W.current.clientWidth,h:W.current.clientHeight}:L,ae=Math.min(xs,Y.w-48),Xe=Math.min(vs,Y.h-32),be=Na(_.geo[g]||{w:ae,h:Xe,x:Math.max(0,Math.min(140+H*Vt,Y.w-ae-8)),y:Math.max(0,Math.min(12+H*Vt,Y.h-Xe-8))},Y);return{..._,wins:_.wins.concat({id:g,...be,min:!1}),stack:_.stack.filter(Me=>Me!==g).concat(g)}})},[L,e]);B(()=>{b&&(b.current=He)},[He]),B(()=>{c&&re(c)&&!S.wins.length&&He(c)},[]);let lt=g=>R(N=>{let _=N.wins.find(H=>H.id===g);return{...N,wins:N.wins.filter(H=>H.id!==g),stack:N.stack.filter(H=>H!==g),geo:_?{...N.geo,[g]:{x:_.x,y:_.y,w:_.w,h:_.h}}:N.geo}}),At=g=>Oa(g,{min:!0}),ct=(g,N)=>R(_=>{let H=$t(_,g);return{...H,wins:H.wins.map(Y=>Y.id===g?{...Y,min:!1,snap:N}:Y)}}),na=g=>{let N=S.wins.find(_=>_.id===g);ct(g,N&&N.snap==="max"?void 0:"max")},Tn=g=>{let N=me.find(_=>_.id===g);N&&(!N.min&&g===Ee?At(g):Et(g))},Tt=()=>{if(Fe.length)le.current=Fe.slice(),R(g=>({...g,wins:g.wins.map(N=>({...N,min:!0}))}));else if(le.current){let g=le.current;le.current=null,R(N=>({...N,wins:N.wins.map(_=>g.indexOf(_.id)!==-1?{..._,min:!1}:_),stack:N.stack.filter(_=>g.indexOf(_)===-1).concat(g)}))}},Lt=()=>R(g=>{let N=g.stack.filter(Y=>g.wins.some(ae=>ae.id===Y&&!ae.min)),_=Math.min(xs,L.w-48-N.length*Vt),H=Math.min(vs,L.h-16-N.length*Vt);return{...g,wins:g.wins.map(Y=>{let ae=N.indexOf(Y.id);return ae===-1?Y:{...Y,snap:void 0,...Na({x:24+ae*Vt,y:8+ae*Vt,w:_,h:H},L)}})}}),ra=()=>R(g=>{let N=g.stack.filter(be=>g.wins.some(Me=>Me.id===be&&!Me.min)),_=N.length;if(!_)return g;let H=Math.max(1,Math.min(_,Math.round(Math.sqrt(_*(L.w/L.h)/1.4))||1)),Y=Math.ceil(_/H),ae=Math.floor(L.w/H),Xe=Math.floor(L.h/Y);return{...g,wins:g.wins.map(be=>{let Me=N.indexOf(be.id);return Me===-1?be:{...be,snap:void 0,x:Me%H*ae,y:Math.floor(Me/H)*Xe,w:Math.max(ka,ae),h:Math.max(_a,Xe)}})}}),y=()=>R(g=>({...g,wins:[],stack:[],geo:g.wins.reduce((N,_)=>({...N,[_.id]:{x:_.x,y:_.y,w:_.w,h:_.h}}),g.geo)})),P=g=>R(N=>({...N,shortcuts:N.shortcuts.indexOf(g)===-1?N.shortcuts.concat(g):N.shortcuts.filter(_=>_!==g)})),I=g=>R(N=>({...N,pinned:N.pinned.indexOf(g)===-1?N.pinned.concat(g):N.pinned.filter(_=>_!==g)})),G=(g,N)=>R(_=>{let H=re(g),Y={..._.names},ae=(N||"").trim().slice(0,40);return!ae||H&&ae===H.label?delete Y[g]:Y[g]=ae,{..._,names:Y}}),ne=g=>S.names[g.id]||g.label,Z=()=>R(g=>({...g,iconPos:{},shortcuts:g.shortcuts.slice().sort((N,_)=>{let H=(g.names[N]||re(N)&&re(N).label||N).toLowerCase(),Y=(g.names[_]||re(_)&&re(_).label||_).toLowerCase();return H<Y?-1:H>Y?1:0})}));B(()=>{let g=()=>setTimeout(()=>{let N=document.activeElement;if(N&&N.tagName==="IFRAME"){let _=N.closest("[data-win]");_&&Et(_.getAttribute("data-win"))}},0);return window.addEventListener("blur",g),()=>window.removeEventListener("blur",g)},[Et]),B(()=>{let g=N=>{if(!N.altKey||!N.shiftKey||N.ctrlKey||N.metaKey)return;let _=N.key.toLowerCase();_==="w"&&Ee&&(N.preventDefault(),lt(Ee)),_==="m"&&Ee&&(N.preventDefault(),At(Ee)),_==="d"&&(N.preventDefault(),Tt())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)}),B(()=>{R(g=>{let N=!1,_=g.wins.map(H=>{let Y=Na(H,L);return Y.x!==H.x||Y.y!==H.y||Y.w!==H.w||Y.h!==H.h?(N=!0,{...H,...Y}):H});return N?{...g,wins:_}:g})},[L.w,L.h]);let fe=()=>({label:v.pinnedNames,checked:S.pinnedNames,onClick:()=>R(g=>({...g,pinnedNames:!g.pinnedNames}))}),ke=(g,N)=>()=>{let _=re(g);if(!_)return[];let H=me.find(ae=>ae.id===g);return[!(H&&!H.min&&g===Ee)&&{label:H?H.min?v.restore:v.bringFront:v.open,icon:H&&H.min?"restoreWindow":"expand",onClick:()=>He(g)},!H&&{label:v.openMax,icon:"maximize",onClick:()=>{He(g),ct(g,"max")}},H&&!H.min&&{label:v.minimize,icon:"minimize",onClick:()=>At(g)},H&&{label:H.snap==="max"?v.restoreSize:v.maximize,icon:H.snap==="max"?"restoreWindow":"maximize",onClick:()=>na(g)},H&&{label:v.leftHalf,icon:"snapLeft",onClick:()=>ct(g,"left")},H&&{label:v.rightHalf,icon:"snapRight",onClick:()=>ct(g,"right")},"separator",S.shortcuts.indexOf(g)===-1?{label:v.addDesktop,icon:"plus",onClick:()=>R(ae=>({...ae,shortcuts:ae.shortcuts.concat(g),hideIcons:!1}))}:{label:v.removeDesktop,icon:"trash",onClick:()=>P(g)},{label:S.pinned.indexOf(g)===-1?v.pin:v.unpin,icon:"pin",onClick:()=>I(g)},N==="desktop"&&{label:v.rename,icon:"edit",onClick:()=>F(g)},N==="desktop"&&S.names[g]&&{label:v.ownName,icon:"refresh",onClick:()=>G(g,"")},p&&{label:`${v.help}: ${_.label}`,icon:"help",onClick:()=>p(g)},H&&{label:v.reload,icon:"refresh",onClick:()=>Q(ae=>({...ae,[g]:(ae[g]||0)+1}))},N==="taskbar"&&"separator",N==="taskbar"&&fe(),H&&"separator",H&&{label:v.close,icon:"close",danger:!0,onClick:()=>lt(g)}]},Ot=()=>[fe(),"separator",{label:v.showDesktop,icon:"showDesktop",onClick:Tt},{label:v.cascade,icon:"layers",onClick:Lt,disabled:!Fe.length},{label:v.tile,icon:"apps",onClick:ra,disabled:!Fe.length}],Pe=S.shortcuts.map(re).filter(Boolean),Pt=zl(),Pa=hs[S.iconSize].w*Pt,Da=hs[S.iconSize].h*Pt,Dt=Rl*Pt,tt=Il*Pt,wo=Math.max(1,Math.floor((L.w-2*Dt+tt)/(Pa+tt))),Ln=Math.max(1,Math.floor((L.h-2*Dt+tt)/(Da+tt))),dt=Fl(Pe.map(g=>g.id),S.autoArrange,S.iconPos,wo,Ln),ko=g=>({left:`${Dt+g.c*(Pa+tt)}px`,top:`${Dt+g.r*(Da+tt)}px`,width:`${Pa}px`,height:`${Da}px`}),_o=g=>{let N=W.current.getBoundingClientRect(),_=Math.max(0,Math.floor((g.clientX-N.left-Dt)/(Pa+tt))),H=Math.max(0,Math.min(Ln-1,Math.floor((g.clientY-N.top-Dt)/(Da+tt))));return{c:S.autoArrange?_:Math.min(wo-1,_),r:H}},Ii=(g,N)=>R(_=>{let H=_.shortcuts.indexOf(g)===-1?_.shortcuts.concat(g):_.shortcuts.slice();if(_.autoArrange){let be=H.filter(Me=>Me!==g);return be.splice(Math.min(N.c*Ln+N.r,be.length),0,g),{..._,shortcuts:be,hideIcons:!1}}let Y={};Object.keys(dt).forEach(be=>{Y[be]={...dt[be]}});let ae=Y[g],Xe=Object.keys(Y).find(be=>be!==g&&Y[be].c===N.c&&Y[be].r===N.r);return Xe&&(ae?Y[Xe]=ae:delete Y[Xe]),Y[g]={c:N.c,r:N.r},{..._,shortcuts:H,iconPos:Y,hideIcons:!1}}),zi=()=>R(g=>{if(g.autoArrange){let _={};return Object.keys(dt).forEach(H=>{_[H]={...dt[H]}}),{...g,autoArrange:!1,iconPos:_}}let N=g.shortcuts.slice().sort((_,H)=>{let Y=dt[_],ae=dt[H];return!Y||!ae?(Y?-1:0)+(ae?1:0):Y.c-ae.c||Y.r-ae.r});return{...g,autoArrange:!0,shortcuts:N}}),We=s&&s.set?s:null,On=We?We.current:s&&(s.style||s.className)?s:ba("wash"),Fi=()=>[{label:v.view,icon:"apps",items:[{label:v.large,checked:S.iconSize==="lg",onClick:()=>R(g=>({...g,iconSize:"lg"}))},{label:v.medium,checked:S.iconSize==="md",onClick:()=>R(g=>({...g,iconSize:"md"}))},{label:v.small,checked:S.iconSize==="sm",onClick:()=>R(g=>({...g,iconSize:"sm"}))},"separator",{label:S.hideIcons?v.showIcons:v.hideIcons,icon:S.hideIcons?"expand":"ban",onClick:()=>R(g=>({...g,hideIcons:!g.hideIcons}))}]},{label:v.arrange,icon:"list",items:[{label:v.autoArrange,checked:S.autoArrange,onClick:zi},{label:v.sortName,icon:"list",onClick:Z,disabled:S.shortcuts.length<2},"separator",{label:v.cascade,icon:"layers",onClick:Lt,disabled:!Fe.length},{label:v.tile,icon:"apps",onClick:ra,disabled:!Fe.length}]},We&&{label:v.wallpaper,icon:"image",items:[...fa().map(g=>({label:g.label,checked:We.id===g.id,onClick:()=>We.set(g.id)})),We.custom&&{label:We.customLabel||"Your picture",checked:We.id==="custom",onClick:()=>We.set("custom")},"separator",{label:v.ownPicture,icon:"upload",onClick:We.choose}]},"separator",{label:v.showDesktop,icon:"showDesktop",onClick:Tt},{label:v.closeAll,icon:"close",onClick:y,disabled:!me.length}];return t("div",{className:`h-full flex flex-col overflow-clip overscroll-none ${On.className||""} ${j?"oui-busy":""}`,style:On.style},t(ps,{apps:M,wins:me,focusedId:Ee,title:n,logo:r,text:v,clock:m,onClockSettings:u,onOpen:He,onPill:Tn,onPillMenu:g=>Je(ke(g,"taskbar")),appMenu:ke,onContextMenu:Je,pinned:S.pinned,pinnedNames:S.pinnedNames,onBarMenu:Je(Ot),onClosePill:lt,onShowDesktop:Tt,tray:o,footer:f}),t("div",{ref:W,className:"relative flex-1 min-h-0 overflow-clip overscroll-none"},t("div",{className:"absolute inset-0",onContextMenu:Je(Fi),onDragOver:g=>{if(!bs(g))return;g.preventDefault(),g.dataTransfer.dropEffect="move";let N=_o(g);E(_=>_&&_.c===N.c&&_.r===N.r?_:N)},onDragLeave:g=>{g.currentTarget.contains(g.relatedTarget)||E(null)},onDrop:g=>{let N=bs(g);E(null),N&&(g.preventDefault(),Ii(N,_o(g)))}},f&&t("div",{className:"absolute left-1/2 -translate-x-1/2 bottom-3 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm ring-1 ring-black/5 dark:ring-transparent text-xs text-gray-600 dark:text-gray-300"},f),O&&!S.hideIcons&&t("div",{className:"absolute rounded-xl ring-2 ring-blue-500/70 bg-blue-500/10 pointer-events-none",style:ko(O)}),!S.hideIcons&&Pe.map(g=>{let N=Dl[S.iconSize];return t("div",{key:g.id,className:"absolute",style:ko(dt[g.id])},t("button",{type:"button",draggable:K!==g.id,onDragStart:_=>{_.dataTransfer.effectAllowed="move",_.dataTransfer.setData(Wt,g.id),_.dataTransfer.setData("text/plain",g.label)},onDragEnd:()=>E(null),onClick:()=>{K!==g.id&&He(g.id)},onKeyDown:_=>{K!==g.id&&(_.key==="Delete"&&(_.preventDefault(),P(g.id)),_.key==="F2"&&(_.preventDefault(),F(g.id)))},onContextMenu:Je(ke(g.id,"desktop")),title:g.subtitle||g.label,className:`group w-full h-full flex flex-col items-center justify-center ${N.gap} p-2 rounded-xl text-center hover:bg-white/40 dark:hover:bg-white/10 focus:bg-blue-500/15 focus:outline-hidden transition-colors`},t("span",{className:`${N.tile} shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-black/15 flex items-center justify-center transition-transform group-hover:scale-105`},t(T,{icon:g.icon,size:N.glyph})),K===g.id?t("input",{ref:_=>{_&&document.activeElement!==_&&(_.focus(),_.select())},defaultValue:ne(g),maxLength:40,"aria-label":`${v.newName}: ${g.label}`,onClick:_=>_.stopPropagation(),onKeyDown:_=>{_.stopPropagation(),_.key==="Enter"&&(G(g.id,_.currentTarget.value),F(null)),_.key==="Escape"&&F(null)},onBlur:_=>{G(g.id,_.currentTarget.value),F(null)},className:"w-full px-1 py-0.5 rounded-md text-xs text-center bg-white dark:bg-zinc-800 text-gray-900 dark:text-white ring-2 ring-blue-500 focus:outline-hidden"}):t("span",{className:`${N.text} font-medium leading-tight line-clamp-2 ${On.dark?"oui-on-dark":"text-gray-800 dark:text-gray-100"}`},ne(g))))})),me.map(g=>{let N=re(g.id);return t(ls,{key:g.id,win:g,app:N,text:v,z:10+2*$e.indexOf(g.id),focused:g.id===Ee,area:L,areaRef:W,onFocus:()=>Et(g.id),onChange:_=>Oa(g.id,_),onClose:()=>lt(g.id),onMinimize:()=>At(g.id),onToggleMax:()=>na(g.id),onSnapPreview:U,onBusy:D,onHelp:p?()=>p(g.id):null,onTitleMenu:Je(ke(g.id,"title"))},t(w,{key:$[g.id]||0},a(g.id,He)))}),A&&(()=>{let g=fr({snap:A},L);return t("div",{className:"absolute z-[44] pointer-events-none rounded-2xl border-2 border-blue-500/60 bg-blue-500/10 transition-all duration-150",style:{left:`${g.x+6}px`,top:`${g.y+6}px`,width:`${g.w-12}px`,height:`${g.h-12}px`}})})()),t(vt,{menu:se,onClose:()=>Ce(null)}))},_r=jl;var ws="(min-width: 768px)",Ul=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(ws).matches,Hl=()=>{let[e,a]=k(Ul);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia(ws),r=()=>a(n.matches);return r(),n.addEventListener?n.addEventListener("change",r):n.addListener(r),()=>n.removeEventListener?n.removeEventListener("change",r):n.removeListener(r)},[]),e},ys=({logo:e,title:a,subtitle:n,actions:r,theme:o,account:s,menuButton:i})=>t("header",{className:"shrink-0 px-4 sm:px-6 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))]"},t("div",{className:"flex items-center justify-between gap-4"},t("div",{className:"flex items-center gap-3 sm:gap-4 min-w-0"},i,typeof e=="string"?t("img",{src:e,alt:"",className:"h-10 w-10 shrink-0"}):e,t("div",{className:"min-w-0"},t("h2",{className:"text-base font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-sm text-gray-500 dark:text-gray-400 truncate"},n))),t("div",{className:"flex items-center gap-1 sm:gap-3 shrink-0"},r,s?t(Za,{account:s,theme:o}):o&&t(Ft,{...o})))),Wl=({nav:e,active:a,onSelect:n,onClose:r,panelRef:o})=>{let s=e.filter(c=>!c.section),i=[...new Set(e.filter(c=>c.section).map(c=>c.section))],l=c=>{let d=!c.href&&c.id===a,p=`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${d?"bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 font-semibold":"text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"}`,m=t(w,null,t(T,{icon:c.icon,size:20,className:d?"":"text-gray-500 dark:text-gray-400"}),t("span",{className:"flex-1 min-w-0 truncate text-[15px]"},c.label),t(Va,{item:c}),c.href&&t("span",{className:"text-xs text-gray-400 dark:text-gray-500","aria-hidden":"true"},"\u2197"));return c.href?t("a",{key:c.id,href:c.href,target:"_blank",rel:"noopener noreferrer",role:"menuitem",onClick:r,className:p},m):t("button",{key:c.id,type:"button",role:"menuitem",onClick:()=>{r(),n(c.id)},"aria-current":d?"page":void 0,className:p},m)};return t("div",{ref:o,role:"menu","aria-label":"Pages",className:"fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl panel panel-menu shadow-2xl ring-1 ring-black/5 dark:ring-transparent p-2 origin-bottom-right"},s.map(l),i.map(c=>t("div",{key:c,className:"pt-1.5"},t("div",{className:"px-3 pt-1 pb-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},c),e.filter(d=>d.section===c).map(l))))},Vl=({nav:e,open:a,onClick:n,buttonRef:r})=>{let o=e.flatMap(gt).filter(c=>c.tone!=="quiet"),s=o.filter(c=>c.tone==="danger"),i=(s.length?s:o).reduce((c,d)=>c+(Number(d.n)||0),0),l=o.map(c=>c.title).filter(Boolean).join(" \xB7 ");return t("button",{ref:r,type:"button",onClick:n,"aria-label":a?"Close the menu":"Open the menu","aria-expanded":a,title:l||void 0,className:"fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-on-accent shadow-lg shadow-black/25 ring-1 ring-black/10 active:scale-95 transition-transform"},t(T,{icon:a?"close":"menu",size:24}),!a&&i>0&&t("span",{className:`absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full text-[10px] font-bold leading-5 text-center tabular-nums ring-2 ring-white dark:ring-gray-900 ${s.length?"bg-red-500 text-white animate-pulse":"bg-white text-blue-700"}`},i>99?"99+":i))},ql=({logo:e,title:a,subtitle:n,actions:r,theme:o,account:s,nav:i=[],active:l,onSelect:c,navMark:d="bar",credits:p=!0,overlays:m=!0,mediaText:u,wallpaper:b,layout:f,renderPage:h,desktop:v,children:M})=>{let C=Hl(),[W,L]=k(!0),[S,R]=k(!1),A=V(null),U=V(null);Bt(S,R,[A,U]),B(()=>{C&&R(!1)},[C]);let j=o&&{...o,wallpaper:b,layout:f&&h?f:void 0},D={logo:e,title:a,subtitle:n,actions:r,theme:j,account:s},K=!!(f&&h&&f.current==="desktop"&&f.available),F=t(w,null,m&&t(w,null,t(ha,null),t(ur,{text:u}),t(mr,{text:u,className:!K&&i.length>0?W?"md:left-[16.75rem]":"md:left-[5.75rem]":""})),b&&b.input);if(K)return t("div",{className:"h-dvh text-gray-900 dark:text-gray-100"},t(_r,{apps:i,renderApp:h,title:a,logo:e,wallpaper:b,initialApp:l,onFocusChange:c,footer:p?t(xt,{compact:!0}):null,tray:t(w,null,r,s?t(Za,{account:s,theme:j}):j&&t(Ft,{...j})),...v}),F);let O=b?b.current:null,E=O?`${O.className||""} ${O.id!=="wash"?"has-wallpaper":""}`:"app-wash",$=O&&O.style;return C?t("div",{className:`flex h-dvh flex-col ${E} text-gray-900 dark:text-gray-100`,style:$},t(ys,{...D,menuButton:i.length>0&&t("button",{type:"button",onClick:()=>L(!W),className:"p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors","aria-label":"Toggle sidebar","aria-expanded":W},t(T,{icon:"menu",size:22}))}),t("div",{className:"flex flex-1 overflow-hidden min-h-0"},i.length>0&&t(Gn,{items:i,active:l,onSelect:c,mark:d,open:W,footer:p?t(xt,{compact:!0}):null}),t("main",{className:"flex-1 min-w-0 overflow-auto p-4 sm:p-6 sm:pl-3"},M)),F):t("div",{className:`min-h-dvh ${E} text-gray-900 dark:text-gray-100`,style:$&&{...$,backgroundAttachment:"fixed"}},t(ys,{...D}),t("main",{className:`min-w-0 px-4 pt-2 ${i.length>0?"pb-[calc(6rem+env(safe-area-inset-bottom))]":"pb-[calc(1.5rem+env(safe-area-inset-bottom))]"}`},M,p&&t("div",{className:"pt-6 text-center text-xs text-gray-500"},t(xt,{compact:!0}))),i.length>0&&t(w,null,S&&t(Wl,{nav:i,active:l,onSelect:c,onClose:()=>R(!1),panelRef:A}),t(Vl,{nav:i,open:S,onClick:()=>R(!S),buttonRef:U})),F)},Nr=ql;var Gl="font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed",ks={primary:"bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500",secondary:"bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500",success:"bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",danger:"bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500",warning:"bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500",outline:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",icon:"bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500",ghost:"text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500"},_s={xs:"px-2 py-0.5 text-xs",sm:"px-2.5 py-1 text-sm",md:"px-3 py-1.5 text-sm",lg:"px-4 py-2 text-sm"},Kl=({children:e,variant:a="primary",size:n="sm",icon:r,iconOnly:o=!1,spin:s=!1,className:i="",...l})=>{let c=o&&typeof e=="string"?e:void 0,d=o?n==="xs"?14:16:n==="xs"?12:14;return t("button",{type:"button",title:c,"aria-label":c,className:`${Gl} ${ks[a]||ks.primary} ${_s[n]||_s.sm} ${o?n==="xs"?"px-1.5!":"px-2!":""} ${i}`,...l},r&&t(T,{icon:r,size:d,className:s?"shrink-0 animate-spin":"shrink-0"}),!o&&e)},z=Kl;var Yl={restarting:e=>`${e} is restarting\u2026`,back:e=>`${e} is back`,late:e=>`${e} has not answered yet`,notRestarted:e=>`${e} has not restarted`,shuttingDown:e=>`${e} is shutting down\u2026`,off:e=>`${e} is off`,waiting:"This page waits and reloads by itself.",waitingBack:"Waiting for it to come back\u2026",reloading:"Loading the page again\u2026",slow:"It may only be slow. Reload once it is up.",stillAnswering:"It is still answering. Reload to see what happened.",shutdownHint:"This page stops responding.",offHint:"To use it again, switch it on.",reload:"Reload"},Jl=async()=>{let e=new AbortController,a=setTimeout(()=>e.abort(),4e3);try{return(await fetch(`${window.location.pathname}?alive=${Date.now()}`,{cache:"no-store",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(a)}},Xl=({kind:e="restart",name:a="The server",check:n=Jl,onBack:r=()=>window.location.reload(),text:o})=>{let s={...Yl,...o},i=C=>typeof s[C]=="function"?s[C](a):s[C],[l,c]=k(!1),[d,p]=k(!1),[m,u]=k(!1);B(()=>{let C=Date.now(),W=!1,L=!1,S=null,R=async()=>{if(W)return;let A=await n();if(W)return;if(!A&&!L&&(L=!0,c(!0)),A&&L&&e!=="shutdown"){p(!0),S=setTimeout(r,2500);return}if(!A&&e==="shutdown")return;let U=Date.now()-C;(!L&&U>2*60*1e3||U>10*60*1e3)&&u(!0),S=setTimeout(R,3e3)};return S=setTimeout(R,2e3),()=>{W=!0,clearTimeout(S)}},[e]);let b=e==="shutdown",f=b&&l,h=d||f?"done":m?"late":"waiting",v=i(b?f?"off":"shuttingDown":d?"back":m?l?"late":"notRestarted":"restarting"),M=i(b?f?"offHint":"shutdownHint":d?"reloading":m?l?"slow":"stillAnswering":l?"waitingBack":"waiting");return t("div",{className:"fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",role:"alertdialog","aria-live":"assertive","aria-label":v},t("div",{className:"bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent w-full max-w-md p-8 text-center"},t("div",{className:`mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center ${h==="done"?b?"bg-gray-500/15 text-gray-500":"bg-green-500/15 text-green-600 dark:text-green-400":h==="late"?"bg-amber-500/15 text-amber-600 dark:text-amber-400":"bg-blue-500/10 text-blue-600 dark:text-blue-400"}`},h==="done"?t(T,{icon:b?"power":"check",size:30}):h==="late"?t(T,{icon:"warning",size:30}):t("span",{className:"w-9 h-9 rounded-full border-4 border-current border-t-transparent animate-spin"})),t("h2",{className:"text-lg font-semibold text-gray-900 dark:text-white"},v),t("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400"},M),(h==="late"||h==="done"&&!b)&&t("div",{className:"mt-6 flex justify-center"},t(z,{icon:"refresh",onClick:()=>window.location.reload()},s.reload))))},Cr=Xl;var Zl=({tab:e,icon:a=e?.icon,title:n=e?.label,subtitle:r=e?.subtitle,warning:o=e?.warning,onHelp:s,helpLabel:i="Help",tabs:l,children:c})=>{let d=Vn(wa),p=t("div",{className:`oui-page-header flex flex-wrap items-center justify-between ${d?"gap-x-4 gap-y-2":"gap-x-4 gap-y-3"}`},t("div",{className:`flex items-center gap-4 min-w-0 flex-1 ${d?"basis-56":"basis-64"}`},a&&!d&&t("span",{className:"w-11 h-11 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent shadow-md shadow-blue-500/20 flex items-center justify-center"},t(T,{icon:a,size:22})),t("div",{className:"min-w-0"},!d&&t("h1",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},n),r&&t("p",{className:`text-sm text-gray-600 dark:text-gray-400 ${d?"":"mt-0.5"}`},r),o&&t("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-1 flex items-start gap-1.5"},t(T,{icon:"warning",size:16,className:"shrink-0 mt-0.5"}),t("span",null,o)))),(c||s)&&t("div",{className:"flex flex-wrap items-center justify-end gap-2 min-w-0 max-w-full ml-auto"},c,s&&t("button",{type:"button",onClick:s,title:i,"aria-label":i,className:"inline-flex items-center justify-center w-[2.125rem] py-1 text-sm font-semibold rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"},"?")));return l?t("div",null,p,t("div",{className:"mt-4"},l)):p},qe=Zl;var Ql=({items:e,value:a,onChange:n})=>t("div",{role:"tablist",className:"flex overflow-x-auto sm:grid sm:overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((r,o)=>{let s=r.id===a;return t("button",{key:r.id,type:"button",role:"tab","aria-selected":s,onClick:()=>n(r.id),className:`relative shrink-0 sm:shrink px-3 py-2.5 flex items-center justify-center gap-2 sm:min-w-0 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${o>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${s?"bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300":"text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5"}`},r.icon&&t(T,{icon:r.icon,size:16,className:"shrink-0"}),t("span",{className:"truncate"},r.label),r.count!=null&&t("span",{className:"text-xs text-gray-400 tabular-nums"},r.count),s&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),un=Ql;var ec=({title:e,subtitle:a,children:n,className:r="",bodyClass:o="p-4",actions:s,icon:i,iconTone:l,iconSpin:c=!1,overflow:d="hidden",glass:p=!1,state:m,...u})=>t("div",{...u,"data-oui-state":m||void 0,className:`panel ${p?"panel-glass":""} rounded-2xl ${d==="visible"?"overflow-visible":"overflow-hidden"} ${r}`},(e||s)&&t("div",{className:"px-4 py-3 rounded-t-2xl bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-3"},t("div",{className:"flex items-center space-x-3 min-w-0"},i&&t(Te,{icon:i,tone:l,spin:c}),t("div",{className:"min-w-0"},e&&t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},e),a&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-0.5"},a))),s&&t("div",{className:"flex items-center gap-2 shrink-0"},s)),t("div",{className:o},n)),Le="bg-gray-100/60 dark:bg-gray-900/40 rounded-xl",ue=({label:e,value:a,mono:n=!0,className:r="",state:o})=>t("div",{className:`${Le} px-3 py-2 ${r}`,"data-oui-state":o||void 0},t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("div",{className:`text-sm text-gray-900 dark:text-white ${n?"font-mono":"font-medium"} wrap-break-word`},a)),oe=ec;var tc=({items:e,value:a,onChange:n,className:r="",size:o="sm"})=>t("div",{role:"tablist",className:`flex w-fit max-w-full flex-wrap items-center gap-0.5 p-1 rounded-xl bg-gray-200/60 dark:bg-gray-800/80 ring-1 ring-inset ring-black/5 dark:ring-transparent ${r}`},e.map(s=>{let i=s.id===a;return t("button",{key:s.id,type:"button",role:"tab","aria-selected":i,title:s.title,disabled:s.disabled,onClick:()=>n(s.id),className:`whitespace-nowrap ${o==="xs"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-sm"} rounded-lg font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${i?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"}`},s.label,s.count!=null&&t("span",{className:`ml-1.5 text-xs tabular-nums ${i?"text-blue-600 dark:text-blue-400":"text-gray-400 dark:text-gray-500"}`},s.count))})),Ge=tc;var ve=16,ot=12,st=8,ac=({W:e,H:a,t:n,h:r,x:o,flat:s})=>{let i=e+o;return[`M${ve} 0H${e-ve}A${ve} ${ve} 0 0 1 ${e} ${ve}`,s?`V${n}`:`V${n-st}A${st} ${st} 0 0 0 ${e+st} ${n}`,`H${i-ot}A${ot} ${ot} 0 0 1 ${i} ${n+ot}V${n+r-ot}A${ot} ${ot} 0 0 1 ${i-ot} ${n+r}`,`H${e+st}A${st} ${st} 0 0 0 ${e} ${n+r+st}`,`V${a-ve}A${ve} ${ve} 0 0 1 ${e-ve} ${a}H${ve}A${ve} ${ve} 0 0 1 0 ${a-ve}V${ve}A${ve} ${ve} 0 0 1 ${ve} 0Z`].join("")},nc=(e,a,n)=>{let r=e.W+e.x,o=a?"":` transform="translate(${r} 0) scale(-1 1)"`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${e.H}" viewBox="0 0 ${r} ${e.H}"><path${o} d="${ac(e)}" ${n}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`},rc=({tabs:e=[],value:a,onChange:n,side:r="right",size:o="sm",title:s,subtitle:i,icon:l,actions:c,header:d=!0,glass:p=!1,bodyClass:m,className:u="",label:b="Views",children:f})=>{let h=V(null),v=V(null),M=r!=="left",C=o==="lg",W=e.find(F=>F.id===a)||e[0],L=d&&(s!==void 0?!!(s||c):!!(W&&W.label)),[S,R]=k(null);De(()=>{let F=v.current&&v.current.querySelector('[role="tabpanel"]'),O=L&&F?F.firstElementChild:null;if(!O){R(null);return}let E=()=>R(O.offsetHeight);if(E(),typeof ResizeObserver>"u")return;let $=new ResizeObserver(E);return $.observe(O),()=>$.disconnect()},[L,a]);let[A,U]=k(null),j=W&&e[0]&&W.id===e[0].id;De(()=>{let F=v.current&&v.current.querySelector('[role="tabpanel"]');if(!F||!h.current)return;let O=()=>{let $=h.current.querySelector('[aria-selected="true"]');if(!$||!h.current.offsetParent){U(null);return}let Q=F.getBoundingClientRect(),se=$.getBoundingClientRect();U({W:Math.round(Q.width),H:Math.round(Q.height),t:Math.round(se.top-Q.top),h:Math.round(se.height),x:(C?44:36)-2,flat:L&&j})};if(O(),typeof ResizeObserver>"u")return;let E=new ResizeObserver(O);return E.observe(F),E.observe(h.current),()=>E.disconnect()},[a,C,L,e.length]);let K=t("div",{ref:h,role:"tablist","aria-label":b,"aria-orientation":"vertical",onKeyDown:F=>{if(["ArrowDown","ArrowUp","Home","End"].indexOf(F.key)===-1)return;F.preventDefault();let O=e.filter(se=>!se.disabled),E=O.findIndex(se=>se.id===a),$=E;F.key==="ArrowDown"&&($=(E+1)%O.length),F.key==="ArrowUp"&&($=(E-1+O.length)%O.length),F.key==="Home"&&($=0),F.key==="End"&&($=O.length-1),n(O[$].id);let Q=h.current&&h.current.querySelector(`[data-tab="${O[$].id}"]`);Q&&Q.focus()},className:`relative z-20 hidden sm:flex flex-col gap-2.5 ${C?"w-11":"w-9"} pb-6 ${L?"":"pt-6"} ${M?"-ml-0.5 items-start order-2":"-mr-0.5 items-end order-1"}`,style:L?{paddingTop:`${S??60}px`}:void 0},e.map(F=>{let O=F.id===W?.id,E=F.count!=null&&F.count!==0;return t("button",{key:F.id,type:"button",role:"tab","data-tab":F.id,"aria-selected":O,"aria-label":F.label,tabIndex:O?0:-1,disabled:F.disabled,onClick:()=>n(F.id),className:`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${M?"rounded-r-xl":"rounded-l-xl"} ${C?`${M?"flex-col":"flex-col-reverse"} items-center gap-2 py-3`:"h-9 items-center justify-center"} ${O?`panel oui-sidetab-on ${C?"w-11":"w-9"} text-blue-600 dark:text-blue-400`:`${C?"w-[2.375rem] enabled:hover:w-11 focus-visible:w-11":"w-[1.875rem] enabled:hover:w-9 focus-visible:w-9"} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`}`},O&&!(L&&F.id===e[0].id)&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-tl":"oui-curve-tr"}`}),O&&t("span",{"aria-hidden":"true",className:`oui-sidetab-curve ${M?"oui-curve-bl":"oui-curve-br"}`}),t(T,{icon:F.icon||"layers",size:16,className:`shrink-0 ${C?M?"rotate-90":"-rotate-90":""}`}),C&&t("span",{className:`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${M?"":"rotate-180"}`},F.label),E&&t("span",{className:`absolute -top-1 ${M?"right-0":"left-0"} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${F.tone==="danger"?"bg-red-500 text-white":"bg-blue-500 text-on-accent"}`},F.count>99?"99+":F.count),!O&&!C&&t("span",{"aria-hidden":"true",className:`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${M?"right-full mr-1":"left-full ml-1"} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`},F.label,E?` \xB7 ${F.count}`:""))}));return t("div",{className:u},e.length>1&&t("div",{className:"sm:hidden mb-2"},t(Ge,{size:"xs",value:a,onChange:n,items:e.map(F=>({id:F.id,label:F.label,count:F.count,disabled:F.disabled}))})),t("div",{ref:v,className:`relative isolate flex items-stretch ${A?"oui-has-shape":""}`},K,t(oe,{role:"tabpanel","aria-label":W?.label,overflow:"visible",className:`relative z-10 flex-1 min-w-0 ${M?"order-1":"order-2"} ${A?`oui-tabbed ${M?"oui-tabbed-r":"oui-tabbed-l"}`:""}`,style:A?{"--oui-x":`${A.x}px`,"--oui-shape":nc(A,M,'fill="#000"')}:void 0,glass:p,bodyClass:m,title:d?s!==void 0?s:W?.label:void 0,subtitle:d?s!==void 0?i:W?.subtitle:void 0,icon:d?s!==void 0?l:W?.icon:void 0,actions:d?c:void 0},f)))},Ca=rc;var oc=({tabs:e,value:a,onChange:n,children:r,className:o="",glass:s=!1})=>e.length===1?t(oe,{title:e[0].title,subtitle:e[0].subtitle,icon:e[0].icon,iconTone:e[0].iconTone,className:o,glass:s},r):t("div",{className:`panel ${s?"panel-glass":""} rounded-2xl overflow-hidden ${o}`},t("div",{role:"tablist",className:"grid bg-gray-200/50 dark:bg-gray-900/30",style:{gridTemplateColumns:`repeat(${e.length}, minmax(0, 1fr))`}},e.map((i,l)=>{let c=i.id===a;return t("button",{key:i.id,type:"button",role:"tab","aria-selected":c,onClick:()=>n(i.id),className:`relative px-4 py-3 flex items-center gap-3 text-left min-w-0 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${l>0?"border-l border-gray-200/80 dark:border-gray-700/70":""} ${c?"bg-white/80 dark:bg-gray-800/80":"hover:bg-white/60 dark:hover:bg-white/5"}`},i.icon&&t(Te,{icon:i.icon,tone:i.iconTone,className:c?"":"opacity-70"}),t("span",{className:"min-w-0"},t("span",{className:`block text-sm font-semibold truncate ${c?"text-gray-800 dark:text-white":"text-gray-600 dark:text-gray-300"}`},i.title),i.subtitle&&t("span",{className:"block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate"},i.subtitle)),c&&t("span",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400","aria-hidden":"true"}))})),t("div",{className:"p-4",role:"tabpanel"},r)),Mr=oc;var Ns={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},sc=({status:e="default",label:a,title:n,children:r,className:o=""})=>t("span",{title:n,className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${Ns[e]||Ns.default} ${o}`},a??r);var ye=sc;var Cs={md:{track:"h-6 w-11",knob:"h-5 w-5",on:"translate-x-5"},sm:{track:"h-5 w-9",knob:"h-4 w-4",on:"translate-x-4"}},ic=({checked:e,onChange:a,disabled:n,label:r,size:o="md",className:s="",children:i})=>{let l=Cs[o]||Cs.md,c=t("button",{type:"button",role:"switch","aria-checked":e,"aria-label":i?void 0:r,disabled:n,onClick:()=>!n&&a(!e),className:`relative inline-flex ${l.track} shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 ${e?"bg-blue-600":"bg-gray-300 dark:bg-gray-600"} ${n?"opacity-50 cursor-not-allowed":""} ${i?"":s}`},t("span",{className:`pointer-events-none inline-block ${l.knob} rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${e?l.on:"translate-x-0"}`}));return i?t("label",{className:`inline-flex items-start gap-3 ${o==="sm"?"text-xs":"text-sm"} text-gray-700 dark:text-gray-300 ${n?"cursor-default":"cursor-pointer"} ${s}`},c,t("span",{className:"min-w-0 pt-0.5 select-none"},i)):c},je=ic;var lc=(e,a,n)=>n>a?Math.min(1,Math.max(0,(Number(e)-a)/(n-a))):0;function Ma({value:e,min:a=0,max:n=100,step:r=1,onInput:o,onChange:s,format:i=String,showValue:l=!0,ends:c=!1,disabled:d,className:p="",...m}){let u=lc(e,a,n),b=i(Number(e));return t("div",{className:`oui-slider-wrap flex items-center gap-3 ${d?"opacity-50":""} ${p}`},t("div",{className:"relative flex-1 min-w-0"},t("div",{className:"relative h-6",style:{"--p":u}},t("span",{"aria-hidden":"true",className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600",style:{width:"calc(10px + (100% - 20px) * var(--p))"}}),t("input",{...m,type:"range",className:"oui-slider-input peer absolute inset-0 w-full h-full",min:a,max:n,step:r,value:e,disabled:d,"aria-valuetext":b,onInput:f=>o&&o(Number(f.currentTarget.value)),onChange:f=>s&&s(Number(f.currentTarget.value))}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md`,style:{left:"calc((100% - 20px) * var(--p))"}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100`,style:{left:"calc(10px + (100% - 20px) * var(--p))"}},b)),c&&t("div",{"aria-hidden":"true",className:"flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400"},t("span",null,i(a)),t("span",null,i(n)))),l&&t("span",{className:"shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white"},b))}function pn({items:e,value:a,onChange:n,names:r,disabled:o,className:s="",...i}){let l=e.length,c=Math.max(0,e.findIndex(M=>M.id===a)),d=l>1?c/(l-1):0,p=(r||(l<=5?"all":"value"))==="all",[m,u]=k(!1),b=V(null);De(()=>{let M=b.current;if(!M)return;let C=()=>{let L=[...M.children].map(R=>R.getBoundingClientRect()),S=!1;if(L.some(R=>R.width>0))for(let R=0;R+1<L.length;R++)L[R].right+8>L[R+1].left&&(S=!0);u(S)};C();let W=typeof ResizeObserver<"u"?new ResizeObserver(C):null;return W&&W.observe(M),()=>W&&W.disconnect()},[p,l,e.map(M=>M.label).join(`
`)]);let f=p&&!m,h=M=>l>1?`calc(12px + (100% - 24px) * ${M/(l-1)})`:"12px",v=e[c]?e[c].label:"";return t("div",{className:`oui-steps-wrap flex items-start gap-2.5 ${o?"opacity-50":""} ${s}`},t("div",{className:"relative flex-1 min-w-0 py-0.5",style:{"--p":d}},t("div",{className:"relative h-6"},t("span",{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600"}),t("span",{"aria-hidden":"true",className:"absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200",style:{width:"calc(24px + (100% - 24px) * var(--p))"}}),e.map((M,C)=>t("span",{key:M.id,"aria-hidden":"true",className:`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${C<=c?"bg-white/70":"bg-gray-500/50 dark:bg-white/30"}`,style:{left:h(C)}}))),p&&t("div",{"aria-hidden":"true",ref:b,className:`relative ${f?"h-5 mt-1":"h-0 invisible"}`},e.map((M,C)=>t("span",{key:M.id,className:`absolute top-0 whitespace-nowrap text-xs ${C===0?"":C===l-1?"-translate-x-full":"-translate-x-1/2"}
                  ${C===c?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{left:C===0?"0":C===l-1?"100%":h(C)}},M.label))),t("input",{...i,type:"range",className:`oui-slider-input peer absolute top-0 left-0.5 ${f?"h-[52px]":"h-7"}`,style:{width:"calc(100% - 4px)"},min:0,max:Math.max(0,l-1),step:1,value:c,disabled:o,"aria-valuetext":v,onInput:M=>{let C=e[Number(M.currentTarget.value)];C&&C.id!==a&&n&&n(C.id)}}),t("span",{"aria-hidden":"true",className:`pointer-events-none absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`,style:{left:"calc(2px + (100% - 24px) * var(--p))"}})),!f&&t("span",{className:"shrink-0 min-w-[3.5rem] leading-7 text-sm font-medium text-gray-900 dark:text-white"},v))}var Ms=e=>`oneui_autorefresh:${e}`,Sr=(e,a=!0)=>{let[n,r]=k(()=>{try{let s=localStorage.getItem(Ms(e));return s?s==="on":a}catch{return a}});return[n,s=>{r(s);try{localStorage.setItem(Ms(e),s?"on":"off")}catch{}}]},cc=({on:e,onChange:a,onRefresh:n,busy:r=!1,every:o,label:s="Auto-refresh",refreshLabel:i="Refresh"})=>t("div",{className:"flex items-center gap-3"},t("span",{title:o?`Updating every ${o}s`:void 0},t(je,{checked:e,onChange:a},s)),n&&t(z,{variant:"secondary",icon:"refresh",spin:r,onClick:n,disabled:r},i)),$r=cc;var dc="dark:bg-blue-500/20! dark:text-blue-300!",uc="py-0! text-[10px]!",Ss={success:"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",warning:"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",error:"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",info:"bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",default:"bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"},pc=({items:e,className:a="",joined:n=!1,small:r=!1})=>{let o=(e||[]).filter(Boolean);if(!o.length)return null;let s=i=>t(w,null,i.icon&&t(T,{icon:i.icon,size:r?10:11,className:i.flip?"rotate-180":""}),i.label);return n&&o.length>1?t("span",{className:`inline-flex items-stretch rounded-full overflow-hidden font-medium tabular-nums whitespace-nowrap divide-x divide-black/10 dark:divide-white/10 ${r?"text-[10px] leading-[1.34] shrink-0":"text-xs"} ${a}`},o.map((i,l)=>t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 ${r?"":"py-0.5"} ${i.mono?"font-mono":""} ${i.tone||Ss[i.status]||Ss.default}`},s(i)))):t("span",{className:`inline-flex flex-wrap items-center gap-1 ${r?"shrink-0":""} ${a}`},o.map((i,l)=>i.tone?t("span",{key:`${l}-${i.label}`,title:i.title,className:`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${r?"text-[10px]":"py-0.5 text-xs"} ${i.mono?"font-mono":""} ${i.tone}`},s(i)):t(ye,{key:`${l}-${i.label}`,status:i.status,title:i.title,className:`px-2! font-medium! tabular-nums ${i.status==="info"?dc:""} ${r?uc:""} ${i.mono?"font-mono!":""}`},s(i))))},it=pc;var Es=e=>e>=90?"text-red-500":e>=70?"text-amber-500":"text-green-500",Er=22,$s=2*Math.PI*Er,mc=({pct:e,label:a,value:n,sub:r,title:o,tone:s,size:i=56})=>{let l=e!=null&&!Number.isNaN(Number(e)),c=l?Math.max(0,Math.min(100,Number(e))):0,d=n!==void 0?n:l?`${Math.round(Number(e))}%`:"\u2014";return t("div",{className:"flex flex-col items-center min-w-0",title:o},t("div",{className:"relative shrink-0",style:{width:`${i}px`,height:`${i}px`}},t("svg",{viewBox:"0 0 56 56",className:"w-full h-full -rotate-90","aria-hidden":"true"},t("circle",{cx:"28",cy:"28",r:Er,fill:"none","stroke-width":"5",className:"stroke-black/10 dark:stroke-white/10"}),l&&t("circle",{cx:"28",cy:"28",r:Er,fill:"none","stroke-width":"5","stroke-linecap":"round",stroke:"currentColor","stroke-dasharray":$s,"stroke-dashoffset":$s*(1-c/100),className:`${s||Es(Number(e))} transition-[stroke-dashoffset] duration-500`})),t("span",{className:`absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-gray-700 dark:text-gray-200 ${i>=64?"text-xs":"text-[11px]"}`},d)),a&&t("span",{className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},a),r&&t("span",{className:"text-[11px] font-mono text-gray-700 dark:text-gray-300 truncate max-w-full"},r))},Re=mc;var gc=2e3,As={sm:"max-w-md",md:"max-w-2xl",lg:"max-w-4xl",xl:"max-w-6xl"},Ts=({onClose:e,children:a})=>t("div",{className:"fixed inset-0 z-50 overflow-y-auto scrollbar-thin"},t("div",{className:"fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity",onClick:e}),t("div",{className:"flex min-h-full items-center justify-center p-2 sm:p-4 box-border"},a)),fc=({isOpen:e,onClose:a,title:n,children:r,message:o,size:s="md",footer:i,showFooter:l=!0,onConfirm:c,confirmLabel:d="Confirm",confirmVariant:p="primary",confirmIcon:m="check",type:u})=>{let b=u==="success";if(B(()=>{if(!e)return;let v=document.body.style.overflow;document.body.style.overflow="hidden";let M=C=>{C.key==="Escape"&&a&&a()};return document.addEventListener("keydown",M),()=>{document.body.style.overflow=v,document.removeEventListener("keydown",M)}},[e,a]),B(()=>{if(!e||!b||!a)return;let v=setTimeout(a,gc);return()=>clearTimeout(v)},[e,b,a]),!e)return null;if(b)return t(Ts,{onClose:a},t("div",{role:"dialog","aria-modal":"true",className:"relative panel rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent max-w-sm w-full p-5 text-center",onClick:v=>v.stopPropagation()},t("div",{className:"mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"},t(T,{icon:"check",size:24})),t("h2",{className:"mt-3 text-base font-semibold text-gray-900 dark:text-white"},n||"Success"),(o||r)&&t("div",{className:"mt-1.5 text-sm text-gray-600 dark:text-gray-400"},o||r)));let h=i===!1||!l?null:i||(c?t(w,null,t(z,{onClick:a,variant:"secondary",icon:"close"},"Cancel"),t(z,{onClick:c,variant:p,icon:m},d)):t(z,{onClick:a,variant:"secondary",icon:"close"},"Close"));return t(Ts,{onClose:a},t("div",{role:"dialog","aria-modal":"true","aria-label":typeof n=="string"?n:void 0,className:`relative panel rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-transparent ${As[s]||As.md} w-full`,onClick:v=>v.stopPropagation()},t("div",{className:"flex items-center justify-between gap-4 px-5 py-3"},t("h2",{className:"text-base font-semibold text-gray-900 dark:text-white"},n),t("button",{type:"button",onClick:a,className:"p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors","aria-label":"Close"},t(T,{icon:"close",size:20}))),t("div",{className:"px-5 py-4 max-h-[75vh] overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible"},r||o&&t("p",{className:"text-sm text-gray-700 dark:text-gray-300"},o)),h&&t("div",{className:"flex justify-end gap-2 px-5 py-3 rounded-b-2xl bg-gray-100/70 dark:bg-gray-900/30"},h)))},Ae=fc;var mn=async e=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select(),a.setSelectionRange(0,a.value.length);let n=document.execCommand("copy");return document.body.removeChild(a),n}catch{return!1}},bc=({label:e,value:a,className:n=""})=>{let[r,o]=k(""),s=V(null);B(()=>()=>clearTimeout(s.current),[]);let i=nt(async l=>{l.preventDefault(),l.stopPropagation();let c=await mn(a);o(c?"copied":"failed"),clearTimeout(s.current),s.current=setTimeout(()=>o(""),c?1500:2500)},[a]);return a?t("div",{className:`flex items-center gap-2 p-2 bg-gray-100/60 dark:bg-gray-900/40 rounded-xl ${n}`},e&&t("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0"},e),t("button",{type:"button",onClick:i,title:"Click to copy",className:"text-xs font-mono text-gray-900 dark:text-white break-all text-left rounded-sm px-1 -mx-1 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"},a),t("span",{"aria-live":"polite",className:`text-xs shrink-0 ml-auto transition-opacity ${r?"opacity-100":"opacity-0"} ${r==="failed"?"text-red-600 dark:text-red-400":"text-green-600 dark:text-green-400"}`},r==="failed"?"Press Ctrl+C":r==="copied"?"Copied":"")):null},gn=bc;function xc(e,a){for(var n in a)e[n]=a[n];return e}function Ls(e,a){for(var n in e)if(n!=="__source"&&!(n in a))return!0;for(var r in a)if(r!=="__source"&&e[r]!==a[r])return!0;return!1}function Os(e,a){this.props=e,this.context=a}(Os.prototype=new Be).isPureReactComponent=!0,Os.prototype.shouldComponentUpdate=function(e,a){return Ls(this.props,e)||Ls(this.state,a)};var Ps=X.__b;X.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Ps&&Ps(e)};var Zm=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;var vc=X.__e;X.__e=function(e,a,n,r){if(e.then){for(var o,s=a;s=s.__;)if((o=s.__c)&&o.__c)return a.__e==null&&(a.__e=n.__e,a.__k=n.__k||[]),o.__c(e,a)}vc(e,a,n,r)};var Ds=X.unmount;function js(e,a,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),e.__c.__H=null),(e=xc({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=a),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return js(r,a,n)})),e}function Us(e,a,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return Us(r,a,n)}),e.__c&&e.__c.__P===a&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function Ar(){this.__u=0,this.o=null,this.__b=null}function Hs(e){var a=e.__&&e.__.__c;return a&&a.__a&&a.__a(e)}function fn(){this.i=null,this.l=null}X.unmount=function(e){var a=e.__c;a&&(a.__z=!0),a&&a.__R&&a.__R(),a&&32&e.__u&&(e.type=null),Ds&&Ds(e)},(Ar.prototype=new Be).__c=function(e,a){var n=a.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var o=Hs(r.__v),s=!1,i=function(){s||r.__z||(s=!0,n.__R=null,o?o(c):c())};n.__R=i;var l=n.__P;n.__P=null;var c=function(){if(!--r.__u){if(r.state.__a){var d=r.state.__a;r.__v.__k[0]=Us(d,d.__c.__P,d.__c.__O)}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate()}};r.__u++||32&a.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(i,i)},Ar.prototype.componentWillUnmount=function(){this.o=[]},Ar.prototype.render=function(e,a){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=js(this.__b,n,r.__O=r.__P)}this.__b=null}var o=a.__a&&t(w,null,e.fallback);return o&&(o.__u&=-33),[t(w,null,a.__a?null:e.children),o]};var Rs=function(e,a,n){if(++n[1]===n[0]&&e.l.delete(a),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function yc(e){return this.getChildContext=function(){return e.context},e.children}function wc(e){var a=this,n=e.h;if(a.componentWillUnmount=function(){pt(null,a.v),a.v=null,a.h=null},a.h&&a.h!==n&&a.componentWillUnmount(),!a.v){for(var r=a.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;a.h=n,a.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},namespaceURI:n.namespaceURI,insertBefore:function(o,s){this.childNodes.push(o),a.h.insertBefore(o,s)},removeChild:function(o){this.childNodes.splice(this.childNodes.indexOf(o)>>>1,1),a.h.removeChild(o)}}}pt(t(yc,{context:a.context},e.__v),a.v)}function Ws(e,a){var n=t(wc,{__v:e,h:a});return n.containerInfo=a,n}(fn.prototype=new Be).__a=function(e){var a=this,n=Hs(a.__v),r=a.l.get(e);return r[0]++,function(o){var s=function(){a.props.revealOrder?(r.push(o),Rs(a,e,r)):o()};n?n(s):s()}},fn.prototype.render=function(e){this.i=null,this.l=new Map;var a=ia(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&a.reverse();for(var n=a.length;n--;)this.l.set(a[n],this.i=[1,0,this.i]);return e.children},fn.prototype.componentDidUpdate=fn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(a,n){Rs(e,n,a)})};var kc=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,_c=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Nc=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Cc=/[A-Z0-9]/g,Mc=typeof document<"u",Sc=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Be.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Be.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(a){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:a})}})});var Is=X.event;X.event=function(e){return Is&&(e=Is(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Vs,$c={configurable:!0,get:function(){return this.class}},zs=X.vnode;X.vnode=function(e){typeof e.type=="string"&&function(a){var n=a.props,r=a.type,o={},s=r.indexOf("-")==-1;for(var i in n){var l=n[i];if(!(i==="value"&&"defaultValue"in n&&l==null||Mc&&i==="children"&&r==="noscript"||i==="class"||i==="className")){var c=i.toLowerCase();i==="defaultValue"&&"value"in n&&n.value==null?i="value":i==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?i="ondblclick":c!=="onchange"||r!=="input"&&r!=="textarea"||Sc(n.type)?c==="onfocus"?i="onfocusin":c==="onblur"?i="onfocusout":Nc.test(i)&&(i=c):c=i="oninput":s&&_c.test(i)?i=i.replace(Cc,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&o[i=c]&&(i="oninputCapture"),o[i]=l}}r=="select"&&(o.multiple&&Array.isArray(o.value)&&(o.value=ia(n.children).forEach(function(d){d.props.selected=o.value.indexOf(d.props.value)!=-1})),o.defaultValue!=null&&(o.value=ia(n.children).forEach(function(d){d.props.selected=o.multiple?o.defaultValue.indexOf(d.props.value)!=-1:o.defaultValue==d.props.value}))),n.class&&!n.className?(o.class=n.class,Object.defineProperty(o,"className",$c)):n.className&&(o.class=o.className=n.className),a.props=o}(e),e.$$typeof=kc,zs&&zs(e)};var Fs=X.__r;X.__r=function(e){Fs&&Fs(e),Vs=e.__c};var Bs=X.diffed;X.diffed=function(e){Bs&&Bs(e);var a=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in a&&a.value!==n.value&&(n.value=a.value==null?"":a.value),Vs=null};var _e="w-full px-2.5 py-1 text-sm rounded-lg border-0 bg-gray-200/60 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500",ge="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5",et="text-xs text-gray-500 dark:text-gray-500 mt-0.5";var Ec=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(max-width: 639px)").matches,Sa=e=>String(e).padStart(2,"0"),Ac=()=>{let e=new Date;return`${Sa(e.getHours())}:${Sa(e.getMinutes())}`},Tc=({anchor:e,open:a,onClose:n,children:r,width:o=288})=>{let s=V(null),[i,l]=k(null);if(De(()=>{if(!a)return;let d=()=>{if(!e.current)return;if(Ec()){l({sheet:!0});return}let u=e.current.getBoundingClientRect(),b=s.current?s.current.offsetHeight:320,f=Math.min(Math.max(8,u.left),window.innerWidth-o-8),h=u.bottom+6,v=h+b>window.innerHeight-8&&u.top-b-6>8?u.top-b-6:h;l({top:v,left:f})};d();let p=requestAnimationFrame(d),m=u=>{s.current&&u.target instanceof Node&&s.current.contains(u.target)||d()};return window.addEventListener("resize",d),window.addEventListener("scroll",m,!0),()=>{cancelAnimationFrame(p),window.removeEventListener("resize",d),window.removeEventListener("scroll",m,!0)}},[a,e,o]),B(()=>{if(!a)return;let d=m=>{s.current&&s.current.contains(m.target)||e.current&&e.current.contains(m.target)||n()},p=m=>{m.key==="Escape"&&(m.stopPropagation(),n())};return document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",p,!0)}},[a,n,e]),!a)return null;let c=i&&i.sheet;return Ws(t(w,null,c&&t("div",{className:"fixed inset-0 z-[69] bg-black/30"}),t("div",{ref:s,role:"dialog",className:`panel panel-menu fixed z-[70] shadow-xl ring-1 ring-black/5 dark:ring-transparent text-gray-900 dark:text-gray-100 ${c?"left-0 right-0 bottom-0 rounded-t-2xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]":"rounded-2xl p-3"}`,style:c?{}:{top:i?i.top:-9999,left:i?i.left:-9999,width:o}},r)),document.body)},we=40,Lc=5,qs=5,Gs=({count:e,step:a=1,value:n,fallback:r,onPick:o,label:s})=>{let i=V(null),[l,c]=k(0),d=V(null),p=V(null),m=Math.floor(qs/2)*e,u=h=>(h%e+e)%e;De(()=>{let h=(m+(n??r))*we;i.current.scrollTop=h,c(h),p.current=n??r},[]),B(()=>{let h=i.current;n==null||u(Math.round(h.scrollTop/we))===n||h.scrollTo({top:(m+n)*we,behavior:"smooth"})},[n]),B(()=>()=>clearTimeout(d.current),[]);let b=()=>{let h=i.current;c(h.scrollTop);let v=u(Math.round(h.scrollTop/we));p.current!==v&&(p.current=v,navigator.vibrate&&navigator.vibrate(4)),clearTimeout(d.current),d.current=setTimeout(()=>{let M=Math.round(h.scrollTop/we),C=u(M);M!==m+C&&(h.scrollTop=(m+C)*we),C!==n&&o(C)},150)},f=[];for(let h=0;h<e*qs;h++){let v=(h*we-l)/we,M=Math.min(Math.abs(v),3);f.push(t("div",{key:h,onClick:()=>i.current.scrollTo({top:h*we,behavior:"smooth"}),className:`snap-center flex items-center justify-center tabular-nums cursor-pointer select-none ${M<.5?"font-semibold text-gray-900 dark:text-white":"text-gray-500 dark:text-gray-400"}`,style:{height:`${we}px`,fontSize:M<.5?"22px":"19px",opacity:1-M*.27,transform:`rotateX(${Math.max(-60,Math.min(60,-v*20))}deg)`}},Sa(u(h)*a)))}return t("div",{className:"relative flex-1"},t("div",{className:"text-[11px] font-medium text-center text-gray-400 dark:text-gray-500 mb-1"},s),t("div",{className:"relative"},t("div",{className:"absolute inset-x-0 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/40 pointer-events-none",style:{top:`${2*we}px`,height:`${we}px`}}),t("div",{ref:i,onScroll:b,role:"listbox","aria-label":s,tabIndex:0,onKeyDown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),i.current.scrollBy({top:h.key==="ArrowDown"?we:-we,behavior:"smooth"}))},className:"no-scrollbar overflow-y-scroll snap-y snap-mandatory overscroll-contain outline-none",style:{height:`${we*Lc}px`,perspective:"600px",WebkitMaskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",maskImage:"linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"}},t("div",{style:{height:`${2*we}px`}}),f,t("div",{style:{height:`${2*we}px`}}))))},Tr="px-2.5 py-1 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-black/5 dark:hover:bg-white/10",Oc={hour:"Hour",minute:"Minute",now:"Now",clear:"Clear",done:"Done",type:"Type a time"},Pc=({value:e,onChange:a,step:n=5,start:r="07:00",placeholder:o="--:--",clearable:s=!0,disabled:i,className:l="",label:c="Time",text:d})=>{let p={...Oc,...d},m=60%n===0&&n>0?n:5,u=V(null),[b,f]=k(!1),[h,v]=k(""),[M,C]=e?e.split(":").map(Number):[null,null],[W,L]=r.split(":").map(Number);B(()=>{b&&v(e||"")},[b,e]);let S=(A,U,j)=>{a(`${Sa(A)}:${Sa(U)}`),j&&f(!1)},R=()=>{let A=h.trim().replace(/[.,]/,":"),U=/^(\d{1,2})(?::?(\d{2}))?$/.exec(A);if(!U)return;let j=Number(U[1]),D=Number(U[2]||0);j<24&&D<60&&S(j,D,!0)};return t(w,null,t("button",{ref:u,type:"button",onClick:()=>f(!b),disabled:i,"aria-label":c,"aria-haspopup":"dialog","aria-expanded":b,className:`${_e} flex items-center justify-between gap-2 text-left disabled:opacity-50 ${l}`},t("span",{className:`truncate tabular-nums ${e?"":"text-gray-400 dark:text-gray-500"}`},e||o),t(T,{icon:"clock",size:16,className:"text-gray-500 dark:text-gray-400 shrink-0"})),t(Tc,{anchor:u,open:b,onClose:()=>f(!1),width:300},t("div",{className:"flex items-center gap-2 mb-2"},t("input",{className:`${_e} text-center text-base font-semibold tabular-nums`,value:h,inputMode:"numeric",placeholder:"HH:MM","aria-label":p.type,onInput:A=>v(A.currentTarget.value),onKeyDown:A=>{A.key==="Enter"&&(A.preventDefault(),R())},onBlur:R}),t("button",{type:"button",className:`${Tr} whitespace-nowrap`,onClick:()=>{let[A,U]=Ac().split(":").map(Number);S(A,U,!0)}},p.now)),t("div",{className:"flex items-center gap-1 px-2"},t(Gs,{count:24,value:M,fallback:W||0,label:p.hour,onPick:A=>S(A,C??0,!1)}),t("div",{className:"text-2xl font-semibold pt-5 text-gray-400"},":"),t(Gs,{key:m,count:60/m,step:m,value:C==null?null:Math.round(C/m)%(60/m),fallback:Math.round((L||0)/m)%(60/m),label:p.minute,onPick:A=>S(M??(W||0),A*m,!1)})),t("div",{className:"flex justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/10"},s&&e?t("button",{type:"button",className:Tr,onClick:()=>{a(""),f(!1)}},p.clear):t("span",null),t("button",{type:"button",className:Tr,onClick:()=>f(!1)},p.done))))},bn=Pc;var Ks={6:"w-6 h-6 border-2",8:"w-8 h-8 border-2",10:"w-10 h-10 border-4",16:"w-16 h-16 border-4"},Lr=({message:e,size:a=16,className:n=""})=>t("div",{role:"status",className:`flex flex-col items-center justify-center py-12 space-y-4 ${n}`},t("div",{className:`inline-block ${Ks[a]||Ks[16]} border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin`,"aria-hidden":"true"}),e&&t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},e)),hn=({icon:e="info",children:a,className:n=""})=>t("div",{className:`flex flex-col items-center justify-center gap-2 py-8 text-sm text-gray-500 dark:text-gray-400 text-center ${n}`},t(T,{icon:e,size:22,className:"text-gray-400"}),a),Ys={info:"bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",success:"bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300",warning:"bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",error:"bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"},Dc={info:"info",success:"success",warning:"warning",error:"error"},qt=({tone:e="info",icon:a,title:n,children:r,className:o="",onClose:s})=>t("div",{role:e==="error"?"alert":void 0,className:`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${Ys[e]||Ys.info} ${o}`},t(T,{icon:a||Dc[e]||"info",size:16,className:"shrink-0 mt-0.5"}),t("div",{className:"min-w-0 flex-1"},n&&t("div",{className:"font-semibold"},n),r),s&&t("button",{type:"button",onClick:s,"aria-label":"Close",title:"Close",className:"shrink-0 -my-0.5 -mr-1 p-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"},t(T,{icon:"close",size:16}))),yt=({value:e,tone:a="bg-blue-500",className:n=""})=>t("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Math.max(0,Math.min(1,e))*100),className:`h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${n}`},t("div",{className:`h-full rounded-full ${a} transition-[width] duration-500 ease-out`,style:{width:`${Math.max(0,Math.min(100,e*100))}%`}}));var Js=e=>{if(!e||e<1)return"0 B/s";let a=["B/s","KB/s","MB/s","GB/s"],n=e,r=0;for(;n>=1024&&r<a.length-1;)n/=1024,r+=1;return`${n>=10||r===0?Math.round(n):n.toFixed(1)} ${a[r]}`},Or=e=>{if(!e)return"0 B";let a=["B","KB","MB","GB","TB","PB"],n=e,r=0;for(;n>=1024&&r<a.length-1;)n/=1024,r+=1;return`${n>=10||r===0?Math.round(n):n.toFixed(1)} ${a[r]}`},Rc=e=>e>=90?"red":e>=70?"amber":"green",Ic={green:"bg-green-500",amber:"bg-amber-500",red:"bg-red-500"},zc=e=>Math.max(0,Math.min(100,Number(e)||0)),Xs=({children:e,thin:a})=>t("div",{className:`${a?"h-1":"h-1.5"} w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`},e),Fc=({label:e,items:a,peak:n})=>{let r=o=>o>0&&n>0?Math.max(2,Math.min(100,o/n*100)):0;return t("div",{className:`${Le} min-w-0 px-2.5 py-2`},t("div",{className:"text-xs font-semibold text-gray-700 dark:text-gray-200"},e),a.map(o=>t("div",{key:o.key,className:"mt-1.5"},t("div",{className:"flex items-baseline justify-between gap-1"},t("span",{className:"text-[10px] text-gray-500 dark:text-gray-400 shrink-0"},o.key),t("span",{className:"text-[11px] tabular-nums text-gray-600 dark:text-gray-300 truncate"},o.text??(o.value==null?"\u2014":Js(o.value)))),t("div",{className:"mt-0.5"},t(Xs,{thin:!0},t("div",{className:`h-full rounded-full transition-[width] duration-500 ${o.tone||"bg-blue-500"}`,style:{width:`${r(o.value)}%`}}))))))},Bc=e=>{if(e)try{let a=localStorage.getItem(e);return a===null?void 0:a==="1"}catch{return}},jc=({title:e="Host",badge:a,rings:n=[],rates:r=[],bars:o=[],loading:s=!1,error:i,open:l,defaultOpen:c=!1,onOpenChange:d,storageKey:p,glass:m=!1,className:u="fixed bottom-4 right-4 z-40"})=>{let[b,f]=k(()=>Bc(p)??c),h=l??b,v=L=>{if(f(L),p)try{localStorage.setItem(p,L?"1":"0")}catch{}d&&d(L)},M=V({});B(()=>{h||(M.current={})},[h]);let C=`panel ${m?"panel-glass":""} ring-1 ring-black/5 dark:ring-transparent`;if(!h)return t("button",{type:"button",onClick:()=>v(!0),title:`Show ${e} statistics`,"aria-label":`Show ${e} statistics`,className:`${u} h-11 w-11 rounded-2xl shadow-lg ${C} flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors`},t(T,{icon:"trend",size:18}));r.forEach(L=>{let S=Math.max(0,...L.items.map(R=>Number(R.value)||0));M.current[L.label]=Math.max(M.current[L.label]||0,S)});let W=!s&&!i;return t("div",{className:`${u} w-72 rounded-2xl shadow-xl ${C}`,role:"region","aria-label":`${e} statistics`},t("div",{className:"flex items-center justify-between gap-2 px-3.5 pt-3 pb-1"},t("span",{className:"text-sm font-semibold text-gray-800 dark:text-gray-100"},e),t("div",{className:"flex items-center gap-2"},W&&a&&t("span",{className:"text-[11px] tabular-nums px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",title:a.title},a.text),t("button",{type:"button",onClick:()=>v(!1),title:"Hide","aria-label":`Hide ${e} statistics`,className:"p-0.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10"},t(T,{icon:"close",size:16})))),t("div",{className:"px-3.5 pb-3.5 pt-1"},s&&!i&&t("p",{className:"text-[11px] text-gray-500 dark:text-gray-400"},"Reading\u2026"),i&&t("p",{className:"text-[11px] text-red-600 dark:text-red-400"},typeof i=="string"?i:"No answer."),W&&t(w,null,n.length>0&&t("div",{className:`grid gap-2 py-1 ${n.length>=3?"grid-cols-3":n.length===2?"grid-cols-2":"grid-cols-1"}`},n.slice(0,3).map(L=>t(Re,{key:L.label,...L}))),r.length>0&&t("div",{className:`mt-2 grid gap-2 ${r.length>1?"grid-cols-2":"grid-cols-1"}`},r.map(L=>t(Fc,{key:L.label,...L,peak:M.current[L.label]}))),o.length>0&&t("div",{className:"mt-3"},o.map(L=>{let S=zc(L.pct);return t("div",{key:L.label,className:"mt-2 first:mt-0"},t("div",{className:"flex items-baseline justify-between gap-2"},t("span",{className:"text-[11px] font-medium truncate text-gray-600 dark:text-gray-300",title:L.title||L.label},L.label),L.detail&&t("span",{className:"text-[11px] tabular-nums text-gray-500 dark:text-gray-400 shrink-0"},L.detail)),t(Xs,null,t("div",{className:`h-full rounded-full transition-[width] duration-500 ${Ic[Rc(S)]}`,style:{width:`${S}%`}})))})))))},Pr=jc;function Dr({accentKey:e="accentColor",darkKey:a="darkMode",glassKey:n="surfaceGlass",defaultAccent:r=Rt,defaultGlass:o=!1}={}){let[s,i]=k(()=>Xn(a)),[l,c]=k(()=>Jn(e,r)),[d,p]=k(()=>{try{if(localStorage.getItem(n)===null)return o}catch{return o}return Zn(n)});return B(()=>{Kn(s),Se(a,s)},[s,a]),B(()=>{ua(l,r),Se(e,l)},[l,e,r]),B(()=>{Yn(d),Se(n,d)},[d,n]),{dark:s,setDark:i,accent:l,setAccent:c,glass:d,setGlass:p}}function Rr({key:e="wallpaper",pictureKey:a="wallpaperPicture",label:n="Your picture"}={}){let[r,o]=k(()=>ar(e)),[s,i]=k(()=>nr(a)),l=V(null),c=m=>{o(m),Se(e,m)},d=async m=>{try{let u=await tr(m);i(u),c("custom"),Ja(a,u)||de("This browser would not keep the picture, so it is the wallpaper until the page is reloaded.","info")}catch(u){de(u&&u.message||"The picture could not be used.","info")}},p=r==="custom"&&!s?It:r;return{id:p,current:ba(p,s,n),set:c,custom:s,customLabel:n,choose:()=>{l.current&&l.current.click()},drop:()=>{i(null),Ja(a,null),r==="custom"&&c(It)},input:t("input",{ref:l,type:"file",accept:"image/*",className:"hidden","aria-hidden":"true",tabIndex:-1,onChange:m=>{let u=m.currentTarget.files&&m.currentTarget.files[0];m.currentTarget.value="",u&&d(u)}})}}var Uc=e=>{try{return localStorage.getItem(e)==="desktop"?"desktop":"classic"}catch{return"classic"}};function Ir({key:e="uiLayout",minWidth:a=1024}={}){let n=`(min-width: ${a}px)`,r=()=>typeof window>"u"||!window.matchMedia||window.matchMedia(n).matches,[o,s]=k(()=>Uc(e)),[i,l]=k(r);return B(()=>{if(typeof window>"u"||!window.matchMedia)return;let d=window.matchMedia(n),p=()=>l(d.matches);return p(),d.addEventListener?d.addEventListener("change",p):d.addListener(p),()=>d.removeEventListener?d.removeEventListener("change",p):d.removeListener(p)},[n]),{current:o,set:d=>{let p=d==="desktop"?"desktop":"classic";s(p),Se(e,p)},available:i}}function zr(e,a,n=!0,r=void 0){let o=V(e);o.current=e;let s=V(null),i=V(0),l=V(!1),c=V(null),d=V(!1);B(()=>{let p=++i.current,m=()=>i.current===p,u=()=>typeof document>"u"||!document.hidden,b=()=>{s.current&&(clearTimeout(s.current),s.current=null)},f=async()=>{if(m()){if(l.current){d.current=!0;return}l.current=!0;try{await o.current()}finally{l.current=!1}if(!m()){d.current&&c.current&&(d.current=!1,c.current());return}d.current=!1,n&&(b(),u()&&(s.current=setTimeout(f,a)))}};c.current=f,b(),f();let h=()=>{if(m()){if(document.hidden){b();return}n&&!l.current&&(b(),f())}};return typeof document<"u"&&document.addEventListener("visibilitychange",h),()=>{m()&&(i.current+=1),b(),typeof document<"u"&&document.removeEventListener("visibilitychange",h)}},[a,n,r])}var Hc=new URLSearchParams(location.search),Br=Number(Hc.get("seed"))||Math.floor(Math.random()*1e6),Fr=Br>>>0,Ie=()=>{Fr=Fr+1831565813>>>0;let e=Fr;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},J=(e,a)=>Math.floor(Ie()*(a-e+1))+e,kt=e=>e[Math.floor(Ie()*e.length)],_t=(e,a)=>[...e].sort(()=>Ie()-.5).slice(0,a),jr=["Apollo","Borealis","Cascade","Driftwood","Ember","Fjord","Granite","Harbor","Juniper","Lumen"],Zs=["Mira Holt","Jonas Weber","Aiko Tanaka","Leo Duarte","Sara Lind","Noah Becker","Elena Ruiz","Tom Hayes","Priya Nair","Omar Haddad"],Wc=["Designer","Developer","Product lead","Writer","Researcher","Support"],Vc=["Lisbon","Oslo","Kyoto","Toronto","Cape Town","Melbourne","Vienna","Bogot\xE1"],qc=["Write the welcome email","Update the price list","Review the new logo","Plan the team offsite","Fix the signup form","Translate the help pages","Order new chairs","Prepare the monthly report","Call the printer","Test the mobile layout","Clean up old files","Book the meeting room"],Gc=[["Brand guide","pdf"],["Budget 2026","xlsx"],["Team photo","jpg"],["Meeting notes","docx"],["Launch plan","pdf"],["Product video","mp4"],["Logo","svg"],["Contracts","zip"],["Survey results","csv"]],Kc=["commented on","finished","uploaded a file to","joined","renamed a task in","shared","archived a task in"],Ur=()=>kt(jr),Ke=()=>kt(Zs),Hr=()=>kt(Vc),Wr=()=>`${J(1,9)}.${J(0,20)}.${J(0,99)}`,xn=(e=3,a=97)=>J(e,a)/100,vn=(e,a=5)=>`${e}-${String(J(0,10**a-1)).padStart(a,"0")}`,Qs=e=>`${e.toLowerCase().replace(/[^a-z]+/g,".")}@example.com`,Vr=()=>Array.from({length:32},()=>J(0,15).toString(16)).join(""),yn=()=>`${J(1,28)} ${kt(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"])}`,qr=()=>({name:`Project ${Ur()}`,owner:Ke(),members:J(4,24),city:Hr(),id:vn("PRJ",4),created:yn(),progress:xn(20,90),budget:xn(30,95),storage:xn(10,80),happiness:xn(60,98)}),wn=e=>_t(Zs,e).map(a=>{let n=Ie(),r=n<.55?"success":n<.8?"warning":"default";return{name:a,role:kt(Wc),status:r,statusLabel:{success:"Online",warning:"Away",default:"Offline"}[r]}}),Gr=e=>_t(qc,e).map(a=>{let n=Ie(),r=n<.4?"success":n<.7?"info":n<.88?"warning":"error";return{title:a,owner:Ke(),due:yn(),status:r,statusLabel:{success:"Done",info:"In progress",warning:"Waiting",error:"Overdue"}[r],done:r==="success"}}),$a=e=>_t(Gc,e).map(([a,n])=>{let r=Ie(),o=r<.7?"success":r<.9?"info":"warning";return{name:`${a}.${n}`,type:n.toUpperCase(),size:`${(Ie()*40+.2).toFixed(1)} MB`,owner:Ke(),modified:yn(),status:o,statusLabel:{success:"Shared",info:"Private",warning:"Draft"}[o]}}),ei=e=>_t(jr,e).map(a=>{let n=J(8,40),r=J(0,n),o=Ie(),s=r===n?"success":o<.6?"info":o<.85?"warning":"error";return{name:`Project ${a}`,owner:Ke(),members:J(3,18),total:n,done:r,due:yn(),status:s,statusLabel:{success:"Finished",info:"On track",warning:"At risk",error:"Late"}[s]}}),wt=(e,a,n,r)=>Math.max(n,Math.min(r,e+(Ie()-.5)*2*a)),Yc=1024**3,Kr=e=>{if(!e){let a=["pool","backup","media"].slice(0,J(1,3)).map(n=>{let r=J(2,16)*512*Yc,o=J(15,92);return{name:n,pct:o,free:r*(1-o/100)}});return{cpu:J(6,45),memory:J(35,78),storage:Math.round(a.reduce((n,r)=>n+r.pct,0)/a.length),temp:J(38,64),rx:J(20,900)*1024,tx:J(5,300)*1024,read:J(0,60)*1024*1024,write:J(0,20)*1024*1024,volumes:a}}return{...e,cpu:Math.round(wt(e.cpu,9,1,100)),memory:Math.round(wt(e.memory,2,5,99)),temp:Math.round(wt(e.temp,2,30,90)),rx:wt(e.rx,e.rx*.6,0,1e9),tx:wt(e.tx,e.tx*.6,0,1e9),read:wt(e.read,e.read*.7+1024,0,1e9),write:wt(e.write,e.write*.7+1024,0,1e9)}},ti=e=>_t([["Email updates","A message when something changes"],["Weekly summary","Every Monday morning"],["Push notifications","On your phone"],["Show completed tasks","In every list"],["Sounds","When a task is finished"]],e).map(([a,n])=>({name:a,hint:n,on:Ie()<.6})),Yr=e=>Array.from({length:e},()=>({who:Ke(),text:`${kt(Kc)} ${kt(jr)}`,ago:`${J(1,59)} min ago`}));var Xc=["Harbor at dawn","Granite ridge","Lumen fields","Fjord evening","Cascade falls","Juniper hill"],Zc=[["#fde68a","#f97316","#7c2d12"],["#bae6fd","#3b82f6","#1e3a8a"],["#d9f99d","#22c55e","#14532d"],["#fbcfe8","#a855f7","#312e81"],["#a5f3fc","#0ea5e9","#0c4a6e"],["#fed7aa","#ef4444","#450a0a"]],Qc=(e,a)=>{let[n,r,o]=e,s=300+a%5*120,i=(c,d,p)=>{let m=`M0 ${c}`;for(let u=0;u<=1200;u+=60)m+=` L${u} ${c-Math.round(Math.sin((u+a*97)/p)*d)}`;return`${m} L1200 800 L0 800 Z`},l=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${n}'/><stop offset='0.6' stop-color='${r}'/><stop offset='1' stop-color='${o}'/></linearGradient></defs>
<rect width='1200' height='800' fill='url(#s)'/>
<circle cx='${s}' cy='300' r='90' fill='#fff' opacity='0.85'/>
<path d='${i(560,50,140)}' fill='${o}' opacity='0.55'/>
<path d='${i(650,40,90)}' fill='${o}'/>
</svg>`;return`data:image/svg+xml,${encodeURIComponent(l)}`},ed=(e,a)=>{let r=Math.round(22050*a),o=new ArrayBuffer(44+r*2),s=new DataView(o),i=(l,c)=>[...c].forEach((d,p)=>s.setUint8(l+p,d.charCodeAt(0)));i(0,"RIFF"),s.setUint32(4,36+r*2,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,22050,!0),s.setUint32(28,22050*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,r*2,!0);for(let l=0;l<r;l+=1){let c=l/22050,d=Math.min(1,c*20)*Math.exp(-c*.8),p=e.reduce((m,u)=>m+Math.sin(2*Math.PI*u*c),0)/e.length;s.setInt16(44+l*2,Math.round(p*d*.4*32767),!0)}return URL.createObjectURL(new Blob([o],{type:"audio/wav"}))},td=[["Morning standup.wav",[261.6,329.6,392]],["Release party.wav",[293.7,370,440]],["Quiet hours.wav",[220,261.6,329.6]]],Jr=null,ai=()=>{let e=_t(Xc.map((a,n)=>[a,n]),5).map(([a,n])=>({name:`${a}.svg`,kind:"image",url:Qc(Zc[n],J(1,40))}));return Jr||(Jr=td.map(([a,n])=>({name:a,kind:"audio",url:ed(n,6)}))),[...e,...Jr]};var ni=new Set(["input","img","hr","br","meta","link"]),ad=new Set(["a","b","button","code","em","h1","h2","h3","img","input","label","option","p","small","span","strong","summary","svg","td","th","textarea"]),nd=new Set(["pre","textarea"]),x=(e,a,...n)=>({tag:e,attrs:a||{},kids:n.flat(1/0).filter(r=>r!=null&&r!==!1&&r!=="")}),ze=e=>({raw:e}),ri=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Nt=e=>ri(e).replace(/"/g,"&quot;"),rd=e=>Object.entries(e).filter(([,a])=>a!=null&&a!==!1).map(([a,n])=>n===!0?` ${a}`:` ${a}="${Nt(n)}"`).join(""),Xr=e=>`<${e.tag}${rd(e.attrs)}>`,kn=e=>typeof e=="string"?ri(e):e.raw!=null?e.raw:ni.has(e.tag)?Xr(e):`${Xr(e)}${e.kids.map(kn).join("")}</${e.tag}>`,od=e=>typeof e=="string"||e.raw!=null||ad.has(e.tag),_n=(e,a="",n=120)=>{let r=kn(e);return typeof e=="string"||e.raw!=null||ni.has(e.tag)||!e.kids.length||nd.has(e.tag)||a.length+r.length<=n&&e.kids.every(od)?a+r:[a+Xr(e),...e.kids.map(o=>_n(o,`${a}    `,n)),`${a}</${e.tag}>`].join(`
`)};var q=(e,a,n)=>({key:e,label:a,type:"text",...n}),Ue=(e,a,n)=>({key:e,label:a,type:"textarea",...n}),he=(e,a,n,r)=>({key:e,label:a,type:"select",options:n,...r}),Ct=(e,a,n)=>({key:e,label:a,type:"toggle",...n}),Zr=(e="icon",a="Icon",n)=>({key:e,label:a,type:"icon",...n}),to=e=>String(e||"").split(`
`).map(a=>a.trim()).filter(Boolean),Nn=e=>to(e).map(a=>{let[n,r]=a.split("|").map(o=>o.trim());return{value:n,label:r||n}}),sd=["text","bold","mono","number","badge"],id=e=>to(e).map(a=>{let[n,r,o]=a.split("|").map(s=>s.trim());return{header:n,key:r||n.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),kind:sd.includes(o)?o:"text"}}),oi={success:["active","approved","complete","completed","delivered","done","enabled","ok","online","paid","ready","running","success","yes"],warning:["away","busy","draft","due","open","pending","processing","waiting","warning"],error:["blocked","cancelled","canceled","declined","disabled","error","failed","no","offline","overdue","refunded","stopped"],info:["info","new","shipped","updated"]},ld=e=>{let a=String(e).trim().toLowerCase();return Object.keys(oi).find(n=>oi[n].includes(a))||""},si=e=>e&&e!=="none"?`oui-badge oui-badge-${e}`:"oui-badge",Gt=(e,a,n="/api/stats")=>[q("source","Read from",{group:"backend",placeholder:n,hint:"An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above."}),q("field","Field of the answer",{group:"backend",placeholder:a,hint:e,show:r=>r.source}),he("refresh","Read it again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:r=>r.source})],Kt=e=>({"data-source":e.source||null,"data-field":e.source&&e.field||null,"data-refresh":e.source&&e.refresh||null}),cd=[["","None"],["ok","Green (runs, protects)"],["warn","Amber (needs a look)"],["error","Red (failed)"],["busy","Blue, breathing (busy)"],["stop","Grey (stopped)"],["server","From the server"]],Qr=(e="/api/status")=>[he("state","Status corner",cd,{hint:"A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red."}),q("stateSource","Status from",{group:"backend",placeholder:e,show:a=>a.state==="server",hint:"An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none."}),q("stateField","Field of the status",{group:"backend",placeholder:"state",show:a=>a.state==="server"&&a.stateSource}),he("stateRefresh","Read the status again",[["","No, once per visit"],["5","Every 5 seconds"],["30","Every 30 seconds"],["60","Every minute"],["300","Every 5 minutes"]],{group:"backend",show:a=>a.state==="server"&&a.stateSource})],eo=e=>e.state==="server"?{"data-oui-state":"","data-state-source":e.stateSource||null,"data-state-field":e.stateSource&&e.stateField||null,"data-state-refresh":e.stateSource&&e.stateRefresh||null}:{"data-oui-state":e.state||null},ii=[["info","Accent (information)"],["success","Green (done, fine)"],["warning","Amber (needs a look)"],["error","Red (failed)"]],li=["button","badge","segmented"],Cn=e=>{let a=String(e||"").trim();return a&&/^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(a)?a:"#"},dd=`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>")}`,Ne={header:{label:"Page header",icon:"main",group:"Layout",hint:"The page\u2019s icon, title and its buttons",pageOnly:!0,props:{icon:"main",title:"Page title",subtitle:"What this page is for"},slots:{actions:{optional:!0,accepts:li,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),Zr()],render:(e,a)=>x("header",a.attrs({class:"oui-header"}),x("div",{class:"oui-header-title"},e.icon&&x("span",{class:"oui-icon-tile"},a.icon(e.icon)),x("div",null,x("h1",null,e.title),e.subtitle&&x("p",null,e.subtitle))),a.slot("actions","div",{class:"oui-header-actions"}))},card:{label:"Card",icon:"maximize",group:"Layout",hint:"A box with a title band, for anything",props:{title:"Card title",subtitle:"",glass:!1},slots:{body:{empty:"Drop elements in the card"},actions:{optional:!0,accepts:li,empty:"Buttons"}},fields:[q("title","Title"),q("subtitle","Line under it"),Ct("glass","Always glass",{hint:"See-through even when the app is solid."}),...Qr()],render:(e,a)=>{let n=a.slot("actions","div",{class:"oui-row"}),r=(e.title||e.subtitle||n)&&x("div",{class:"oui-card-header"},x("div",null,e.title&&x("h3",null,e.title),e.subtitle&&x("p",null,e.subtitle)),n);return x("section",a.attrs({class:e.glass?"oui-card oui-glass":"oui-card",...eo(e)}),r,a.slot("body","div",{class:"oui-card-body oui-stack"}))}},columns:{label:"Columns",icon:"addons",group:"Layout",hint:"Side by side, one under another on a phone",props:{min:"md"},slots:{body:{empty:"Drop elements side by side"}},fields:[he("min","Narrowest column",[["sm","Small (10rem): many columns"],["md","Medium (14rem)"],["lg","Large (20rem): few columns"]])],render:(e,a)=>a.container("body","div",{class:"oui-grid",style:e.min==="sm"?"grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))":e.min==="lg"?"grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))":null})},row:{label:"Row",icon:"more",group:"Layout",hint:"Buttons or badges in a line",props:{justify:"start"},slots:{body:{empty:"Drop buttons or badges"}},fields:[he("justify","Line up",[["start","On the left"],["between","Spread across"],["end","On the right"]])],render:(e,a)=>a.container("body","div",{class:"oui-row",style:e.justify==="between"?"justify-content: space-between":e.justify==="end"?"justify-content: flex-end":null})},divider:{label:"Divider",icon:"minus",group:"Layout",hint:"A thin line between parts",props:{},fields:[],render:(e,a)=>x("hr",a.attrs({}))},heading:{label:"Heading",icon:"docs",group:"Content",props:{level:"h2",text:"A heading"},fields:[q("text","Text"),he("level","Size",[["h1","Large"],["h2","Medium"],["h3","Small"]]),...Gt("Which field to show, a.b for one inside another.","title")],render:(e,a)=>x(e.level||"h2",a.attrs(Kt(e)),e.text)},text:{label:"Text",icon:"file",group:"Content",props:{text:"Some text. Click it, then change what it says on the right.",tone:"",size:""},fields:[Ue("text","Text",{hint:"A new line starts a new line."}),he("tone","Colour",[["","Normal"],["muted","Quiet grey"]]),he("size","Size",[["","Normal"],["small","Small"]]),...Gt("Which field to show, a.b for one inside another.","message")],render:(e,a)=>x("p",a.attrs({class:[e.tone==="muted"&&"oui-muted",e.size==="small"&&"oui-small"].filter(Boolean).join(" ")||null,...Kt(e)}),String(e.text||"").split(`
`).flatMap((n,r)=>r?[x("br"),n]:[n]))},notice:{label:"Notice",icon:"info",group:"Content",hint:"A message in a tinted box",props:{tone:"info",text:"Something worth knowing about this page."},fields:[Ue("text","Text"),he("tone","Colour",ii)],render:(e,a)=>x("div",a.attrs({class:e.tone&&e.tone!=="info"?`oui-notice oui-notice-${e.tone}`:"oui-notice",role:e.tone==="error"?"alert":null}),e.text)},badge:{label:"Badge",icon:"tag",group:"Content",hint:"A word that says how something is",props:{tone:"success",text:"Active",dot:!1},fields:[q("text","Text"),he("tone","Colour",[["none","Grey"],...ii]),Ct("dot","A dot before the word")],render:(e,a)=>x("span",a.attrs({class:si(e.tone)}),e.dot&&x("span",{class:["success","warning","error"].includes(e.tone)?`oui-dot oui-dot-${e.tone}`:"oui-dot"}),e.text)},image:{label:"Picture",icon:"image",group:"Content",props:{src:"",alt:"",height:""},fields:[q("src","Address of the picture",{placeholder:"https://\u2026 or images/photo.jpg"}),q("alt","What it shows",{hint:"Read out to people who cannot see it."}),he("height","Height",[["","As the picture is"],["120","Low (120 px)"],["200","Medium (200 px)"],["320","Tall (320 px)"]])],render:(e,a)=>x("img",a.attrs({src:e.src||dd,alt:e.alt||"",style:`display: block; width: 100%; border-radius: 0.75rem${e.height?`; height: ${e.height}px; object-fit: cover`:""}`}))},code:{label:"Code",icon:"terminal",group:"Content",props:{text:"npm install one-ui"},fields:[Ue("text","Code")],render:(e,a)=>x("pre",a.attrs({}),x("code",null,e.text))},html:{label:"Your own HTML",icon:"prompt",group:"Content",hint:"Markup of your own, as it is",props:{html:"<p>Your own <b>HTML</b>.</p>"},fields:[Ue("html","HTML",{rows:8,mono:!0,hint:"Put in as it is. Scripts run in the file, not here."})],render:(e,a)=>x("div",a.attrs({}),ze(e.html||""))},stat:{label:"Figure",icon:"trend",group:"Data",hint:"A headline number in a box",props:{label:"Orders today",value:"128"},fields:[q("label","Label"),q("value","Value"),...Gt("Which field holds the figure, a.b for one inside another.","orders.today"),...Qr()],render:(e,a)=>x("div",a.attrs({class:"oui-stat",...Kt(e),...eo(e)}),x("div",{class:"oui-stat-label"},e.label),x("div",{class:"oui-stat-value"},e.value))},tile:{label:"Fact",icon:"package",group:"Data",hint:"One value with a small label",props:{label:"Order",value:"ORD-10442"},fields:[q("label","Label"),q("value","Value"),...Gt("Which field holds the value, a.b for one inside another.","id"),...Qr()],render:(e,a)=>x("div",a.attrs({class:"oui-tile",...Kt(e),...eo(e)}),x("div",{class:"oui-tile-label"},e.label),x("div",{class:"oui-tile-value"},e.value))},progress:{label:"Progress bar",icon:"gauge",group:"Data",props:{label:"Monthly goal",value:"64"},fields:[q("label","Label"),q("value","Percent",{placeholder:"0\u2013100"}),...Gt("Which field holds it: 0 to 1, or a percent from 0 to 100.","goal")],render:(e,a)=>{let n=Math.max(0,Math.min(100,Number(e.value)||0));return x("div",a.attrs({"data-progress":!0,...Kt(e)}),x("div",{class:"oui-row",style:"justify-content: space-between"},x("span",{class:"oui-small"},e.label),x("span",{class:"oui-small oui-muted","data-percent":!0},`${n}%`)),x("div",{class:"oui-progress"},x("span",{style:`width: ${n}%`})))}},table:{label:"Table",icon:"list",group:"Data",hint:"Rows of things, filled from the server",props:{columns:`Order | id | mono
Customer | customer | bold
City | city
Total | total | number
Status | status | badge`,rows:`ORD-10442 | Mira Holt | Lisbon | \u20AC120.50 | Paid
ORD-10443 | Jonas Weber | Oslo | \u20AC48.00 | Pending
ORD-10444 | Aiko Tanaka | Kyoto | \u20AC312.90 | Paid
ORD-10445 | Leo Duarte | Toronto | \u20AC19.99 | Refunded`,empty:"Nothing here yet.",source:"",field:"",refresh:""},fields:[Ue("columns","Columns",{rows:5,mono:!0,hint:"One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red)."}),Ue("rows","Sample rows",{rows:5,mono:!0,hint:"One a line, the cells split by |. Shown until the server answers."}),q("empty","When the list is empty"),...Gt("Where the list is in the answer, if the answer is not the list itself: items, data.rows.","items","/api/orders")],render:(e,a)=>{let n=id(e.columns),r=(o,s)=>o.kind==="badge"?x("td",null,s&&x("span",{class:si(ld(s))},s)):o.kind==="bold"?x("td",null,x("b",null,s)):x("td",{class:o.kind==="mono"?"oui-mono":o.kind==="number"?"oui-num":null},s);return x("div",a.attrs({class:"oui-table-wrap"}),x("table",{class:"oui-table",...Kt(e),"data-empty":e.empty||null},x("thead",null,x("tr",null,n.map(o=>x("th",{"data-key":o.key,"data-kind":o.kind!=="text"?o.kind:null,class:o.kind==="number"?"oui-num":null},o.header)))),x("tbody",null,to(e.rows).map(o=>{let s=o.split("|").map(i=>i.trim());return x("tr",null,n.map((i,l)=>r(i,s[l]||"")))}))))}},form:{label:"Form",icon:"edit",group:"Forms",hint:"Fields with a button that sends them",props:{submit:"Save",icon:"check",message:"Saved.",url:"",method:"POST",source:""},slots:{body:{empty:"Drop fields in the form"}},fields:[q("submit","Button"),Zr("icon","Button icon"),q("message","Says when sent",{hint:"In a toast at the foot of the screen."}),q("url","Send to",{group:"backend",placeholder:"/api/settings",hint:"The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was."}),he("method","As",[["POST","POST (new)"],["PUT","PUT (replace)"],["PATCH","PATCH (change)"]],{group:"backend",show:e=>e.url}),q("source","Fill from",{group:"backend",placeholder:"/api/settings",hint:"Read when the page is shown; each field takes the value of the same name."})],render:(e,a)=>x("form",a.attrs({"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null,"data-source":e.source||null}),a.slot("body","div",{class:"oui-stack"}),x("div",{class:"oui-row",style:"justify-content: flex-end; margin-top: 1rem"},x("button",{type:"submit",class:"oui-btn oui-btn-primary"},e.icon&&a.icon(e.icon),e.submit||"Send")))},input:{label:"Text field",icon:"edit",group:"Forms",props:{label:"Name",name:"name",type:"text",placeholder:"",value:"",hint:"",required:!1},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),he("type","Kind",[["text","Text"],["email","Email address"],["password","Password"],["number","Number"],["tel","Phone number"],["url","Web address"],["date","Date"],["time","Time"],["search","Search"]]),q("placeholder","Grey example inside"),q("value","Starts with"),q("hint","Hint under it"),Ct("required","Must be filled in")],render:(e,a)=>{let n=a.fieldId(e.name);return x("div",a.attrs({}),x("label",{for:n},e.label),x("input",{id:n,name:e.name||null,type:e.type&&e.type!=="text"?e.type:null,placeholder:e.placeholder||null,value:e.value||null,required:!!e.required}),e.hint&&x("p",{class:"oui-hint"},e.hint))}},textarea:{label:"Text box",icon:"docs",group:"Forms",hint:"Several lines of text",props:{label:"Notes",name:"notes",placeholder:"",value:"",rows:"3",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),q("placeholder","Grey example inside"),Ue("value","Starts with"),he("rows","Height",[["2","2 lines"],["3","3 lines"],["5","5 lines"],["8","8 lines"]]),q("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return x("div",a.attrs({}),x("label",{for:n},e.label),x("textarea",{id:n,name:e.name||null,rows:e.rows||"3",placeholder:e.placeholder||null},e.value),e.hint&&x("p",{class:"oui-hint"},e.hint))}},select:{label:"Drop-down",icon:"chevronDown",group:"Forms",hint:"One choice from a list",props:{label:"Plan",name:"plan",options:`free | Free
pro | Pro
team | Team`,value:"free",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),Ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."}),q("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name);return x("div",a.attrs({}),x("label",{for:n},e.label),x("select",{id:n,name:e.name||null},Nn(e.options).map(r=>x("option",{value:r.value!==r.label?r.value:null,selected:r.value===e.value},r.label))),e.hint&&x("p",{class:"oui-hint"},e.hint))}},checkbox:{label:"Checkbox",icon:"check",group:"Forms",props:{label:"Send me a copy",name:"copy",checked:!1},fields:[q("label","Words beside it"),q("name","Name",{hint:"The server gets true or false."}),Ct("checked","Ticked at first")],render:(e,a)=>x("label",a.attrs({class:"oui-check"}),x("input",{type:"checkbox",name:e.name||null,checked:!!e.checked}),e.label)},switch:{label:"Switch",icon:"power",group:"Forms",hint:"A setting, on or off",props:{label:"Email me about new orders",hint:"",name:"email",checked:!0},fields:[q("label","Setting"),q("hint","Hint under it"),q("name","Name",{hint:"The server gets true or false."}),Ct("checked","On at first")],render:(e,a)=>x("label",a.attrs({class:"oui-setting"}),x("span",null,e.label,e.hint&&x("span",{class:"oui-hint"},e.hint)),x("input",{type:"checkbox",class:"oui-switch",name:e.name||null,checked:!!e.checked}))},slider:{label:"Slider",icon:"fader",group:"Forms",hint:"A number anywhere in a range",props:{label:"Volume",name:"volume",min:"0",max:"100",step:"1",value:"40",unit:"%",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the number."}),q("min","Lowest"),q("max","Highest"),q("step","In steps of"),q("value","Starts at"),q("unit","Unit",{hint:"Written after the number: %, GHz, \xB0C. Empty for none."}),q("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name),r=(d,p)=>d!==""&&Number.isFinite(Number(d))?Number(d):p,o=r(e.min,0),s=r(e.max,100),i=Math.min(Math.max(r(e.value,o),Math.min(o,s)),Math.max(o,s)),l=s>o?Math.round((i-o)/(s-o)*1e3)/1e3:0,c=e.unit?` ${e.unit}`:"";return x("div",a.attrs({}),x("label",{for:n},e.label),x("div",{class:"oui-slider-row"},x("input",{id:n,type:"range",class:"oui-slider",name:e.name||null,min:String(o),max:String(s),step:e.step||null,value:String(i),"data-unit":c||null,style:`--p: ${l}`}),x("output",{class:"oui-slider-value",for:n},`${i}${c}`)),e.hint&&x("p",{class:"oui-hint"},e.hint))}},steps:{label:"Step slider",icon:"fader",group:"Forms",hint:"One of a few fixed points, in order",props:{label:"Notify me from",name:"level",options:`info | Info
normal | Normal
warning | Warning
error | Error`,value:"normal",names:"",hint:""},fields:[q("label","Label"),q("name","Name",{hint:"The server gets the picked point\u2019s value."}),Ue("options","Points",{mono:!0,hint:"In order, low to high. One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a point."}),he("names","Names",[["","Under the points, up to five"],["all","Always under the points"],["value","Only the picked one, beside it"]],{hint:"Names that would run into each other show only the picked one."}),q("hint","Hint under it")],render:(e,a)=>{let n=a.fieldId(e.name),r=Nn(e.options),o=r.length,s=Math.max(0,r.findIndex(d=>d.value===e.value)),i=(e.names||(o<=5?"all":"value"))==="all",l=d=>o>1?`calc(12px + (100% - 24px) * ${Math.round(d/(o-1)*1e4)/1e4})`:"12px",c=r[s]?r[s].label:"";return x("div",a.attrs({}),x("label",{for:n},e.label),x("select",{id:n,class:"oui-steps",name:e.name||null,"data-names":e.names||null},r.map((d,p)=>x("option",{value:d.value!==d.label?d.value:null,selected:p===s},d.label))),x("div",{class:i?"oui-steps-ui oui-steps-all":"oui-steps-ui",style:`--p: ${o>1?Math.round(s/(o-1)*1e4)/1e4:0}`},x("div",{class:"oui-steps-main"},x("div",{class:"oui-steps-track"},x("span",{class:"oui-steps-fill"}),r.map((d,p)=>x("span",{class:p<=s?"oui-steps-dot oui-on":"oui-steps-dot",style:`left: ${l(p)}`})),x("span",{class:"oui-steps-knob"})),x("div",{class:"oui-steps-names"},i&&r.map((d,p)=>x("span",{class:[p===0?"oui-first":p===o-1?"oui-last":"",p===s?"oui-on":""].filter(Boolean).join(" ")||null,style:`left: ${p===0?"0":p===o-1?"100%":l(p)}`},d.label))),x("input",{type:"range",class:"oui-steps-input",min:"0",max:String(Math.max(0,o-1)),step:"1",value:String(s),"aria-label":e.label||null,"aria-valuetext":c||null})),x("span",{class:"oui-steps-value"},i?"":c)),e.hint&&x("p",{class:"oui-hint"},e.hint))}},radios:{label:"Choices",icon:"success",group:"Forms",hint:"One of a few, all in view",props:{label:"Notify me about",name:"notify",options:`all | Everything
mentions | Mentions only
none | Nothing`,value:"mentions"},fields:[q("label","Label"),q("name","Name",{hint:"What the server gets it as."}),Ue("options","Choices",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first",{hint:"The value of a choice."})],render:(e,a)=>x("div",a.attrs({role:"radiogroup","aria-label":e.label||null}),e.label&&x("span",{class:"oui-label"},e.label),x("div",{class:"oui-choices"},Nn(e.options).map(n=>x("label",{class:"oui-check"},x("input",{type:"radio",name:e.name||null,value:n.value,checked:n.value===e.value}),n.label))))},segmented:{label:"View switcher",icon:"fader",group:"Forms",hint:"Pick one view out of a few",props:{options:`All
Open
Done`,value:"All",name:""},fields:[Ue("options","Views",{mono:!0,hint:"One a line: value | What it says, or just the words."}),q("value","Picked at first"),q("name","Name in a form",{hint:"In a form, the server gets the picked value under this name."})],render:(e,a)=>{let n=Nn(e.options),r=n.some(o=>o.value===e.value)?e.value:n[0]&&n[0].value;return x("div",a.attrs({class:"oui-segmented",role:"tablist","data-name":e.name||null}),n.map(o=>x("button",{type:"button",role:"tab",value:o.value!==o.label?o.value:null,"aria-selected":String(o.value===r)},o.label)))}},button:{label:"Button",icon:"zap",group:"Actions",props:{label:"Button",icon:"check",variant:"primary",iconOnly:!1,action:"toast",message:"Done.",page:"",href:"",newTab:!1,url:"",method:"POST",confirm:""},fields:[q("label","Words"),Zr(),he("variant","Look",[["primary","Accent"],["","Grey"],["outline","Light accent"],["ghost","No fill"],["success","Green"],["warning","Amber"],["danger","Red"]]),Ct("iconOnly","The icon alone",{hint:"The words become its tooltip."}),he("action","When pressed",[["toast","Say something"],["page","Open a page"],["link","Open a web address"],["reload","Read the page\u2019s data again"],["api","Call the server"],["none","Nothing yet"]]),q("message","It says",{show:e=>e.action==="toast"||e.action==="api",hint:"In a toast at the foot of the screen."}),{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},q("href","Address",{placeholder:"https://\u2026",show:e=>e.action==="link"}),Ct("newTab","In a new tab",{show:e=>e.action==="link"}),q("url","Call",{group:"backend",placeholder:"/api/sync",show:e=>e.action==="api",hint:"Then the page\u2019s data is read again."}),he("method","As",[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],{group:"backend",show:e=>e.action==="api"}),q("confirm","Ask first",{placeholder:"Delete this for good?",hint:"A question to say yes to before anything happens.",show:e=>e.action!=="none"&&e.action!=="link"})],render:(e,a)=>{let n=["oui-btn",e.variant&&`oui-btn-${e.variant}`,e.iconOnly&&e.icon&&"oui-btn-icon"].filter(Boolean).join(" "),r=e.iconOnly&&e.icon,o={class:n,title:r?e.label:null,"aria-label":r?e.label:null},s=[e.icon&&a.icon(e.icon),!r&&e.label];if(e.action==="link")return x("a",a.attrs({...o,href:Cn(e.href),target:e.newTab?"_blank":null,rel:e.newTab?"noopener":null}),s);let i={toast:{"data-toast":e.message||"Done."},page:{"data-goto":a.pageSlug(e.page)},reload:{"data-reload":!0},api:{"data-action":e.url||null,"data-method":e.url?e.method:null,"data-success":e.message||null}}[e.action]||{};return x("button",a.attrs({type:"button",...o,...i,"data-confirm":e.action!=="none"&&e.confirm||null}),s)}}},ao=["Layout","Content","Data","Forms","Actions"],Yt=()=>`b${Math.random().toString(36).slice(2,9)}`,ee=(e,a)=>{let n=Ne[e],r={id:Yt(),type:e,props:{...n.props,...a}};return n.slots&&(r.slots=Object.fromEntries(Object.keys(n.slots).map(o=>[o,[]]))),r},Mt=(e,a,n)=>{if(!e)return!0;if(Ne[n]&&Ne[n].pageOnly)return!1;let r=Ne[e].slots[a];return!r.accepts||r.accepts.includes(n)};var Xt=(e,a,n)=>(e.slots[a]=n,e),Jt=(e,a)=>Xt(ee("card",e),"body",a),no=(e,a)=>Xt(ee("columns",a),"body",e),Mn=(e,a=[])=>Xt(ee("header",e),"actions",a),Zt={blank:{label:"Blank",icon:"file",hint:"A header and nothing else",page:{title:"New page",icon:"file"},blocks:e=>[Mn({title:e,subtitle:"",icon:"file"})]},dashboard:{label:"Dashboard",icon:"trend",hint:"Figures, a table and a progress bar",page:{title:"Dashboard",icon:"main"},blocks:e=>[Mn({title:e,subtitle:"How things stand today",icon:"main"},[ee("button",{label:"Refresh",icon:"refresh",variant:"",action:"reload"}),ee("button",{label:"New order",icon:"plus",action:"toast",message:"A new order was started."})]),no([ee("stat",{label:"Orders today",value:"128",field:"orders"}),ee("stat",{label:"Revenue (\u20AC)",value:"6,420",field:"revenue"}),ee("stat",{label:"New customers",value:"23",field:"customers"}),ee("stat",{label:"Open questions",value:"4",field:"questions"})]),Xt(Jt({title:"Latest orders",subtitle:"The last few that came in"},[ee("table",{field:""})]),"actions",[ee("segmented",{options:`All
Paid
Pending`,value:"All"})]),no([Jt({title:"This month"},[ee("progress",{label:"Monthly goal",value:"64"}),ee("progress",{label:"Storage used",value:"38"})]),Jt({title:"Messages"},[ee("notice",{tone:"success",text:"All payments went through last night."}),ee("notice",{tone:"warning",text:"Two orders are waiting for payment."})])],{min:"lg"})]},settings:{label:"Settings",icon:"settings",hint:"A form with fields and switches",page:{title:"Settings",icon:"settings"},blocks:e=>[Mn({title:e,subtitle:"How the shop runs",icon:"settings"}),no([Jt({title:"Shop",subtitle:"Sent to the server when saved"},[Xt(ee("form",{submit:"Save",icon:"check",message:"Settings saved."}),"body",[ee("input",{label:"Shop name",name:"shop_name",value:"Sample Shop",required:!0}),ee("input",{label:"Contact email",name:"email",type:"email",placeholder:"shop@example.com",hint:"Customers write to this address."}),ee("select",{label:"Currency",name:"currency",options:`EUR | Euro (\u20AC)
USD | US dollar ($)
GBP | Pound (\xA3)`,value:"EUR"}),ee("switch",{label:"Email me about new orders",name:"notify_orders",checked:!0}),ee("switch",{label:"Weekly summary",hint:"Every Monday morning",name:"weekly",checked:!1})])]),Jt({title:"Payment",subtitle:"What customers can pay with"},[Xt(ee("form",{submit:"Save",icon:"check",message:"Payment methods saved."}),"body",[ee("checkbox",{label:"Card",name:"card",checked:!0}),ee("checkbox",{label:"PayPal",name:"paypal",checked:!0}),ee("checkbox",{label:"Invoice",name:"invoice",checked:!1}),ee("radios",{label:"Send invoices",name:"invoices",options:`now | At once
month | At the end of the month`,value:"now"})])])],{min:"lg"})]},list:{label:"List",icon:"list",hint:"One big table with its buttons",page:{title:"Customers",icon:"user"},blocks:e=>[Mn({title:e,subtitle:"Everyone who ordered",icon:"user"},[ee("button",{label:"Export",icon:"download",variant:"",action:"toast",message:"The list was exported."}),ee("button",{label:"Add",icon:"plus",action:"toast",message:"Added."})]),Jt({title:"",subtitle:""},[ee("table",{columns:`Name | name | bold
Email | email
Orders | orders | number
Status | status | badge`,rows:`Mira Holt | mira@example.com | 12 | Active
Jonas Weber | jonas@example.com | 3 | Active
Aiko Tanaka | aiko@example.com | 7 | Away
Leo Duarte | leo@example.com | 1 | Blocked`,empty:"No customers yet."})])]}},Ea=(e,a)=>{let n=Zt[e]||Zt.blank,r=a||n.page.title;return{id:Yt(),title:r,icon:n.page.icon,section:"",blocks:n.blocks(r)}},Aa=e=>({id:Yt(),label:"Entry",icon:"chevronRight",action:"page",page:"",href:"",url:"",method:"POST",then:"",message:"",confirm:"",danger:!1,...e}),ci=(e="")=>({name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",source:"",look:!0,items:[Aa({label:"My profile",icon:"user",page:e}),Aa({label:"Change password",icon:"key",page:e}),Aa({label:"Sign out",icon:"logout",action:"api",url:"/api/logout",then:"/",danger:!0})]}),Qt=e=>({top:"look",colours:!0,mark:"bar",...e,user:e.user||ci((e.pages.find(a=>/setting/i.test(a.title))||{}).id||"")}),ro=()=>{let e=[Ea("dashboard","Dashboard"),Ea("list","Customers"),{...Ea("settings","Settings"),section:"Admin"}];return{v:1,name:"Sample Shop",subtitle:"Made with One UI",logo:"S",accent:"blue",colours:!1,top:"user",user:ci(e[2].id),nav:"auto",mark:"bar",api:"",pages:e}};var di=Object.keys(Qe),oo={},ud=e=>{if(!(e in oo)){let a=document.createElement("div");pt(t("svg",null,Qe[e]),a),oo[e]=a.firstChild?a.firstChild.innerHTML:""}return oo[e]},Ye=e=>Qe[e]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ud(e)}</svg>`:"";var so=`/* One UI, plain CSS. Developed by AuxXxilium, designed by Fulcrum -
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
`;var ui=`/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */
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
`;var pi=`// The app's own script, written by the One UI page builder: it shows one page\r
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
    function fill(el, data) {\r
        const v = pick(data, el.dataset.field);\r
        if (el.matches('table')) fillTable(el, v);\r
        else if (el.matches('form')) fillForm(el, v);\r
        else if (el.matches('[data-progress]')) fillProgress(el, v);\r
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
        if (b.dataset.confirm && !window.confirm(b.dataset.confirm)) return;\r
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
`;var lo=e=>{let a=new Set,n={};for(let r of e.pages){let o=String(r.title||"page").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page",s=o;for(let i=2;a.has(s);i+=1)s=`${o}-${i}`;a.add(s),n[r.id]=s}return n},mi=()=>["One UI by ",x("a",{href:"https://github.com/AuxXxilium"},"AuxXxilium"),x("br"),"Designed by ",x("a",{href:"https://github.com/FulcrumCode"},"Fulcrum")],io=(e,a)=>{let n=Ne[e.type];if(!n)return null;let r=l=>e.slots&&e.slots[l]||[],o=l=>a.edit?{"data-slot":`${e.id}:${l}`,"data-empty":n.slots[l].empty,class:n.slots[l].optional?"oui-optional":null}:{},s=(l,c)=>[l,c].filter(Boolean).join(" ")||null,i={attrs:l=>a.edit?{...l,"data-bid":e.id,"data-type":e.type}:l,slot:(l,c,d)=>{let p=r(l);if(!p.length&&n.slots[l].optional&&!a.edit)return null;let m=o(l);return x(c,{...d,...m,class:s(d&&d.class,m.class)},p.map(u=>io(u,a)))},container:(l,c,d)=>{let p=o(l);return x(c,i.attrs({...d,...p,class:s(d&&d.class,p.class)}),r(l).map(m=>io(m,a)))},icon:l=>l?ze(Ye(l)):null,fieldId:l=>{let c=`f-${String(l||"field").replace(/[^\w-]+/g,"-")}`,d=c;for(let p=2;a.ids.has(d);p+=1)d=`${c}-${p}`;return a.ids.add(d),d},pageSlug:l=>a.slugs[l]||null};return n.render(e.props,i)},bi=(e,a,n)=>x("section",{"data-page":a.slugs[e.id],class:"oui-stack",hidden:n,"data-slot":a.edit?"@root":null,"data-empty":a.edit?"Drag elements here from the left":null},e.blocks.map(r=>io(r,a))),fd=(e,a,n)=>{let r=i=>x("a",{href:`#${a.slugs[i.id]}`,"aria-current":i.id===n?"page":null,"data-page-id":a.edit?i.id:null},i.icon&&ze(Ye(i.icon)),x("span",null,i.title)),o=e.pages.filter(i=>!i.section),s=[...new Set(e.pages.filter(i=>i.section).map(i=>i.section))];return x("nav",{class:e.mark==="corner"?"oui-nav oui-nav-corner":"oui-nav","aria-label":"Pages"},o.map(r),s.map(i=>[x("div",{class:"oui-nav-section"},i),e.pages.filter(l=>l.section===i).map(r)]))},Sn=(e,a,n,r)=>x("button",{type:"button",class:"oui-mode",[e]:a,"aria-pressed":"false"},ze(Ye(n)),r),hi=e=>x("div",{class:"oui-look"},x("span",{class:"oui-label"},"Mode"),x("div",{class:"oui-modes"},Sn("data-set-dark","false","sun","Light"),Sn("data-set-dark","true","moon","Dark")),x("span",{class:"oui-label"},"Surface"),x("div",{class:"oui-modes"},Sn("data-set-glass","false","stop","Solid"),Sn("data-set-glass","true","layers","Glass")),e.colours?[x("span",{class:"oui-label"},"Colour"),x("div",{class:"oui-row","data-look-colours":!0})]:null),bd=e=>x("details",{class:"oui-menu","data-look":!0},x("summary",{class:"oui-btn oui-btn-ghost oui-btn-icon",title:"Appearance","aria-label":"Appearance"},ze(Ye("sun"))),x("div",{class:"oui-menu-panel"},hi(e))),hd=e=>{let a=String(e||"?").trim().split(/\s+/);return((a.length>1?a[0][0]+a[a.length-1][0]:a[0].slice(0,2))||"?").toUpperCase()},gi=(e,a)=>{let n=e.danger?"oui-menu-item oui-menu-item-danger":"oui-menu-item",r=[e.icon&&ze(Ye(e.icon)),x("span",null,e.label||"Entry")];if(e.action==="link")return x("a",{class:n,role:"menuitem",href:Cn(e.href)},r);let o={page:{"data-goto":a.slugs[e.page]||null},toast:{"data-toast":e.message||"Done."},api:e.url?{"data-action":e.url,"data-method":e.method||"POST","data-success":e.message||null,"data-then":e.then?Cn(e.then):null}:{}}[e.action]||{};return x("button",{type:"button",class:n,role:"menuitem",...o,"data-confirm":e.confirm||null},r)},xd=(e,a)=>{let n=e.user,r=n.items||[],o=r.filter(c=>!c.danger),s=r.filter(c=>c.danger),i=hd(n.name),l=()=>x("hr",{class:"oui-menu-rule"});return x("details",{class:"oui-menu oui-user","data-user":!0,"data-source":n.source||null,"data-bid":a.edit?"@user":null},x("summary",{"aria-label":"Account",title:"Account"},x("span",{class:"oui-avatar","data-initials":!0},i),x("span",{class:"oui-user-name","data-field":"name"},n.name||"Account"),ze(Ye("chevronDown"))),x("div",{class:"oui-menu-panel",role:"menu"},x("div",{class:"oui-user-card"},x("span",{class:"oui-avatar oui-avatar-lg","data-initials":!0},i),x("div",null,x("b",{"data-field":"name"},n.name||"Account"),x("small",null,x("span",{class:"oui-tag","data-field":"tag",hidden:!n.tag},n.tag||""),x("span",{"data-field":"subtitle",hidden:!n.subtitle},n.subtitle||"")))),x("div",{"data-user-main":!0},n.look?x("button",{type:"button",class:"oui-menu-item","data-user-look":!0},ze(Ye("sun")),x("span",null,"Appearance"),ze(Ye("chevronRight"))):null,n.look&&o.length?l():null,o.map(c=>gi(c,a)),s.length&&(n.look||o.length)?l():null,s.map(c=>gi(c,a))),n.look?x("div",{"data-user-lookview":!0,hidden:!0},x("button",{type:"button",class:"oui-menu-item oui-menu-back","data-user-back":!0},ze(Ye("chevronLeft")),x("span",null,"Appearance")),hi(e)):null))},vd=(e,a)=>x("header",{class:"oui-titlebar","data-bid":a.edit?"@app":null},x("div",{class:"oui-brand"},x("span",{class:"oui-logo"},(e.logo||e.name||"A").slice(0,2)),x("div",null,x("h2",null,e.name||"My app"),e.subtitle&&x("p",null,e.subtitle))),e.top==="user"?xd(e,a):e.top==="look"?bd(e):null),xi=e=>e.nav==="never"?!1:e.nav==="always"||e.pages.length>1,vi=(e,a,n)=>{let r=xi(e),o=a.edit?e.pages.filter(i=>i.id===n):e.pages,s=n||e.pages[0]&&e.pages[0].id;return[vd(e,a),r&&x("aside",{class:"oui-sidebar","data-bid":a.edit?"@app":null},fd(e,a,s),x("p",{class:"oui-credits"},mi())),x("main",{class:"oui-main"},o.map((i,l)=>bi(i,a,!a.edit&&l>0)),x("p",{class:"oui-credits oui-main-credits"},mi()))]},co=e=>xi(e)?"oui-app":"oui-app oui-app-single",uo=(e,a)=>({edit:a,slugs:lo(e),ids:new Set}),yi=(e,a)=>vi(Qt(e),uo(e,!0),a).filter(Boolean).map(kn).join(""),wi=(e,a)=>{let n=uo(e,!1),r=e.pages.find(o=>o.id===a)||e.pages[0];return`${_n(bi(r,n,!1))}
`},fi=e=>e.replace(/<\/(script)/gi,"<\\/$1"),yd=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${e}</text></svg>`)}`,$n=(e,{inline:a=!0}={})=>{let n=Qt(e),r=uo(n,!1),o=vi(n,r,null).filter(Boolean).map(p=>_n(p,"")).join(`

`),s=n.accent||"blue",i=n.colours?"data-default-accent":"data-accent",l=pi.replace("const API_BASE = '';",`const API_BASE = ${JSON.stringify(n.api||"")};`),c=JSON.stringify(n).replace(/</g,"\\u003c"),d=Nt((n.logo||n.name||"A").slice(0,1));return["<!DOCTYPE html>",'<html lang="en">',"<head>",'    <meta charset="UTF-8">','    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',`    <title>${Nt(n.name||"My app")}</title>`,`    <link rel="icon" href="${Nt(yd(d))}">`,"    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.","         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->",a?`    <style>
${so}
    </style>`:'    <link rel="stylesheet" href="one-ui-plain.css">',a?`    <script ${i}="${Nt(s)}">
${fi(ui)}
    <\/script>`:`    <script src="one-ui-plain.js" ${i}="${Nt(s)}"><\/script>`,"</head>",`<body class="${co(n)}">`,"",o,"",`<script>
${fi(l)}<\/script>`,"","<!-- The page builder's own copy of this app: open the file in the builder to change it there. -->",`<script type="application/json" id="one-ui-builder">${c}<\/script>`,"</body>","</html>",""].join(`
`)},ki=e=>{let a=/<script type="application\/json" id="one-ui-builder">([\s\S]*?)<\/script>/.exec(e);if(!a)return null;try{let n=JSON.parse(a[1]);return n&&Array.isArray(n.pages)&&n.pages.length?n:null}catch{return null}},_i=so;var xe=(e,a,n=null,r="root")=>{for(let o=0;o<e.length;o+=1){let s=e[o];if(s.id===a)return{block:s,list:e,index:o,parent:n,slot:r};if(s.slots)for(let i of Object.keys(s.slots)){let l=xe(s.slots[i],a,s,i);if(l)return l}}return null},po=e=>e.parent?`${e.parent.id}:${e.slot}`:"@root",Ni=(e,a)=>{if(a==="@root")return{list:e.blocks,parent:null,slot:"root"};let[n,r]=a.split(":"),o=xe(e.blocks,n);return!o||!o.block.slots||!o.block.slots[r]?null:{list:o.block.slots[r],parent:o.block,slot:r}},Ci=(e,a)=>e.id===a||Object.values(e.slots||{}).some(n=>n.some(r=>Ci(r,a))),Ta=e=>({...e,id:Yt(),props:{...e.props},slots:e.slots&&Object.fromEntries(Object.entries(e.slots).map(([a,n])=>[a,n.map(Ta)]))}),mo=(e,a,n,r)=>{let o=xe(e.blocks,a),s=Ni(e,n);if(!o||!s||s.parent&&Ci(o.block,s.parent.id))return!1;let i=r;return o.list===s.list&&o.index<i&&(i-=1),o.list.splice(o.index,1),s.list.splice(Math.max(0,Math.min(i,s.list.length)),0,o.block),!0},go=(e,a,n,r)=>{let o=Ni(e,n);return o?(o.list.splice(r==null?o.list.length:Math.max(0,Math.min(r,o.list.length)),0,a),!0):!1};var wd=`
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
`,kd="script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'",_d=`<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${kd}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${_i}</style><style>${wd}</style></head><body class="oui-app"></body></html>`,Nd=1080,Cd={desktop:null,tablet:820,phone:390},Md=e=>{let a=e.ownerDocument.defaultView.getComputedStyle(e);return a.display.endsWith("flex")?!a.flexDirection.startsWith("column"):a.display.endsWith("grid")?a.gridTemplateColumns.split(" ").length>1:!1},Mi=12,fo=(e,a,n,r)=>{let o=e.elementFromPoint(a,n);if(!o||r.id&&o.closest(`[data-bid="${r.id}"]`))return null;let s=o.closest("[data-slot]");!s&&o.closest(".oui-main")&&(s=e.querySelector('[data-slot="@root"]'));let i=null;for(;s&&s.dataset.slot!=="@root";){let b=e.querySelector(`[data-bid="${s.dataset.slot.split(":")[0]}"]`);if(!b)break;let f=b.getBoundingClientRect();if(n-f.top>=Mi&&f.bottom-n>=Mi)break;i=b,s=b.parentElement&&b.parentElement.closest("[data-slot]")}for(;s;){let b=s.dataset.slot,[f,h]=b==="@root"?[null,null]:b.split(":"),v=f&&e.querySelector(`[data-bid="${f}"]`);if(!v||Mt(v.dataset.type,h,r.type))break;i=v,s=v.parentElement&&v.parentElement.closest("[data-slot]")}if(!s)return null;let l=Array.from(s.children).filter(b=>b.dataset.bid);if(!l.length)return{key:s.dataset.slot,index:0,slot:s};let c=Md(s),d=i;if(!d){let b=1/0;for(let f of l){let h=f.getBoundingClientRect(),v=Math.max(h.left-a,0,a-h.right)+4*Math.max(h.top-n,0,n-h.bottom);v<b&&(b=v,d=f)}}let p=d.getBoundingClientRect(),m=c&&n>=p.top&&n<=p.bottom,u=m?a<p.left+p.width/2:n<p.top+p.height/2;return{key:s.dataset.slot,index:l.indexOf(d)+(u?0:1),slot:s,best:d,before:u,across:m,kids:l}},En=(e,a)=>{let n=e.getElementById("drop-line");if(e.querySelectorAll(".is-drop-target").forEach(c=>c.classList.remove("is-drop-target")),!a){n.style.display="none";return}if(!a.best){a.slot.classList.add("is-drop-target"),n.style.display="none";return}let r=a.best.getBoundingClientRect(),o=a.kids.indexOf(a.best),s=a.kids[a.before?o-1:o+1],i=s&&s.getBoundingClientRect(),l=n.style;if(a.across){let c=a.before?r.left:r.right,d=i&&Math.abs(i.top-r.top)<r.height?(c+(a.before?i.right:i.left))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${d-1.5}px`,top:`${r.top}px`,width:"3px",height:`${r.height}px`})}else{let c=a.before?r.top:r.bottom,d=i&&(a.before?i.bottom<=r.top:i.top>=r.bottom)?(c+(a.before?i.bottom:i.top))/2:c+(a.before?-4:4);Object.assign(l,{display:"block",left:`${r.left}px`,top:`${d-1.5}px`,width:`${r.width}px`,height:"3px"})}},Sd=({project:e,pageId:a,selected:n,device:r,drag:o,onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d})=>{let p=V(null),m=V(null),[u,b]=k(null),[f,h]=k({w:0,h:0}),v=V({});v.current={onSelect:s,onPage:i,onDrop:l,onKey:c,onMenu:d,selected:n},B(()=>{let A=new ResizeObserver(([U])=>h({w:U.contentRect.width,h:U.contentRect.height}));return A.observe(p.current),()=>A.disconnect()},[]);let M=A=>{let U=A.getElementById("sel-tag"),j=v.current.selected,D=j&&j!=="@app"&&A.querySelector(`[data-bid="${j}"]`);if(!U)return;if(!D){U.style.display="none";return}let K=D.getBoundingClientRect();U.textContent=j==="@user"?"User menu":(Ne[D.dataset.type]||{}).label||"",Object.assign(U.style,{display:"block",left:`${Math.max(0,K.left-2)}px`,top:`${Math.max(0,K.top-22)}px`})},C=()=>{let A=m.current.contentDocument,U=null,j=()=>{o.current=null,U=null,En(A,null),A.body.classList.remove("is-dragging"),A.querySelectorAll(".is-dragged").forEach(O=>O.classList.remove("is-dragged"))};A.addEventListener("click",O=>{if(O.preventDefault(),K)return;let E=O.target.closest("[data-page-id]");if(E){v.current.onPage(E.dataset.pageId);return}let $=O.target.closest("[data-bid]");v.current.onSelect($?$.dataset.bid:null)},!0),A.addEventListener("submit",O=>O.preventDefault(),!0),A.addEventListener("contextmenu",O=>{if(O.preventDefault(),D&&D.moving)return;let E=m.current.getBoundingClientRect(),$=E.width/m.current.offsetWidth||1,Q=O.target.closest("[data-bid]");v.current.onMenu({id:Q?Q.dataset.bid:null,x:E.left+O.clientX*$,y:E.top+O.clientY*$})}),A.addEventListener("keydown",O=>v.current.onKey(O)),A.addEventListener("scroll",()=>M(A),!0);let D=null,K=!1;A.addEventListener("dragstart",O=>O.preventDefault()),A.addEventListener("pointerdown",O=>{if(O.button!==0||O.pointerType==="touch")return;let E=O.target.closest("[data-bid]");!E||E.dataset.bid.startsWith("@")||(D={el:E,id:E.dataset.bid,type:E.dataset.type,x:O.clientX,y:O.clientY,moving:!1})}),A.addEventListener("pointermove",O=>{if(!D)return;if(!D.moving){if(Math.hypot(O.clientX-D.x,O.clientY-D.y)<6)return;D.moving=!0,o.current={id:D.id,type:D.type},v.current.onSelect(D.id),D.el.classList.add("is-dragged"),A.body.classList.add("is-dragging","is-moving");try{D.el.setPointerCapture(O.pointerId)}catch{}}let E=A.defaultView,$=A.querySelector(".oui-main"),Q=O.clientY<40?-14:O.clientY>E.innerHeight-40?14:0;Q&&($&&$.scrollHeight>$.clientHeight?$.scrollTop+=Q:E.scrollBy(0,Q)),U=fo(A,O.clientX,O.clientY,o.current),En(A,U)});let F=O=>{if(!D)return;let E=D;if(D=null,!E.moving)return;let $=O.type==="pointerup"?U:null;j(),A.body.classList.remove("is-moving"),K=!0,setTimeout(()=>{K=!1},0),$&&v.current.onDrop({id:E.id,type:E.type},$.key,$.index)};A.addEventListener("pointerup",F),A.addEventListener("pointercancel",F),A.addEventListener("dragover",O=>{o.current&&(U=fo(A,O.clientX,O.clientY,o.current),En(A,U),U&&(O.preventDefault(),O.dataTransfer.dropEffect=o.current.id?"move":"copy"))}),A.addEventListener("dragleave",O=>{(!O.relatedTarget||O.relatedTarget.ownerDocument!==A)&&(U=null,En(A,null))}),A.addEventListener("drop",O=>{O.preventDefault();let E=o.current,$=U||E&&fo(A,O.clientX,O.clientY,E);j(),E&&$&&v.current.onDrop(E,$.key,$.index)}),A.addEventListener("dragend",j),A.clearDrag=j,b(A)};B(()=>{if(!u)return;let A=()=>{o.current&&u.body.classList.add("is-dragging")},U=()=>u.clearDrag();return document.addEventListener("dragstart",A),document.addEventListener("dragend",U),()=>{document.removeEventListener("dragstart",A),document.removeEventListener("dragend",U)}},[u]);let W=e.accent;B(()=>{if(!u)return;let A=document.documentElement,U=()=>{u.documentElement.classList.toggle("dark",A.classList.contains("dark")),u.documentElement.classList.toggle("glass",A.classList.contains("glass")),u.documentElement.setAttribute("style",A.getAttribute("style")||""),ua(W,"blue",u.documentElement)};U();let j=new MutationObserver(U);return j.observe(A,{attributes:!0,attributeFilter:["class","style"]}),()=>j.disconnect()},[u,W]),B(()=>{if(!u)return;let A=u.querySelector(".oui-main"),U=A?A.scrollTop:0,j=u.scrollingElement?u.scrollingElement.scrollTop:0;u.body.className=co(e);let D=u.createElement("template");D.innerHTML=`${yi(e,a)}<div id="drop-line"></div><div id="sel-tag"></div>`,D.content.querySelectorAll("meta, base").forEach(F=>F.remove()),u.body.replaceChildren(D.content);let K=u.querySelector(".oui-main");K&&(K.scrollTop=U),u.scrollingElement&&(u.scrollingElement.scrollTop=j)},[u,e,a]),B(()=>{if(!u)return;u.querySelectorAll(".is-selected").forEach(U=>U.classList.remove("is-selected"));let A=n&&u.querySelector(`[data-bid="${n}"]`);if(u.querySelectorAll("details[data-bid]").forEach(U=>{U.open=U.dataset.bid===n}),A){A.classList.add("is-selected");let U=A.getBoundingClientRect(),j=u.defaultView;(U.bottom<0||U.top>j.innerHeight)&&A.scrollIntoView({block:"center"})}M(u)},[u,e,a,n]);let L=Cd[r]||Math.max(f.w,Nd),S=f.w?Math.min(1,f.w/L):1,R=r!=="desktop";return t("div",{ref:p,className:`relative h-full w-full overflow-hidden rounded-2xl ${R?"bg-gray-200/50 dark:bg-gray-900/40":""}`},t("iframe",{ref:m,title:"The page being built",srcDoc:_d,sandbox:"allow-same-origin allow-scripts",onLoad:C,className:`absolute top-0 border-0 bg-transparent ${R?"rounded-2xl shadow-xl ring-1 ring-black/10":"rounded-2xl"}`,style:{width:`${L}px`,height:`${f.h/S}px`,left:`${Math.max(0,(f.w-L*S)/2)}px`,transform:`scale(${S})`,transformOrigin:"top left"}}))},Si=Sd;var ea=({icon:e,title:a,subtitle:n,actions:r,children:o})=>t("section",{className:"panel rounded-2xl overflow-hidden"},t("div",{className:"px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2"},t("div",{className:"flex items-center gap-2.5 min-w-0"},e&&t(Te,{icon:e,className:"w-8! h-8!"}),t("div",{className:"min-w-0"},t("h3",{className:"text-sm font-semibold text-gray-800 dark:text-white truncate"},a),n&&t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},n))),r&&t("div",{className:"flex items-center gap-0.5 shrink-0"},r)),t("div",{className:"p-3 space-y-3"},o)),$d=({value:e,onChange:a,optional:n})=>{let[r,o]=k(!1),[s,i]=k(""),l=di.filter(c=>c.toLowerCase().includes(s.toLowerCase()));return t("div",null,t("button",{type:"button",onClick:()=>o(!r),"aria-expanded":r,className:`${_e} flex! items-center gap-2 text-left`},e?t(T,{icon:e}):t("span",{className:"w-4"}),t("span",{className:"flex-1 truncate"},e||"No icon"),t(T,{icon:"chevronDown",size:14,className:`text-gray-400 transition-transform ${r?"rotate-180":""}`})),r&&t("div",{className:"mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2"},t("input",{className:_e,placeholder:"Find an icon",value:s,onInput:c=>i(c.currentTarget.value),"aria-label":"Find an icon"}),t("div",{className:"grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin"},n&&t("button",{type:"button",title:"No icon",onClick:()=>{a(""),o(!1)},className:"h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700"},t(T,{icon:"ban"})),l.map(c=>t("button",{key:c,type:"button",title:c,"aria-label":c,onClick:()=>{a(c),o(!1)},className:`h-8 rounded-lg flex items-center justify-center ${c===e?"bg-blue-600 text-on-accent":"text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700"}`},t(T,{icon:c}))))))},Ed=({f:e,value:a,onChange:n,pages:r})=>{let o=`insp-${e.key}`,s=e.hint&&t("p",{className:et},e.hint);if(e.type==="toggle")return t("div",null,t(je,{size:"sm",checked:!!a,onChange:n},t("span",{className:"text-sm text-gray-700 dark:text-gray-300"},e.label)),s);let i;if(e.type==="textarea")i=t("textarea",{id:o,rows:e.rows||3,spellcheck:!e.mono,className:`${_e} ${e.mono?"font-mono text-xs! leading-5":""} resize-y`,value:a||"",onInput:l=>n(l.currentTarget.value)});else if(e.type==="select"||e.type==="page"){let l=e.type==="page"?[["","Pick a page"],...r.map(c=>[c.id,c.title])]:e.options;i=t("select",{id:o,className:_e,value:a??"",onChange:c=>n(c.currentTarget.value)},l.map(([c,d])=>t("option",{key:c,value:c},d)))}else e.type==="icon"?i=t($d,{value:a,onChange:n,optional:!0}):e.type==="accent"?i=t("div",{className:"flex flex-wrap gap-2.5 p-0.5",role:"radiogroup","aria-label":e.label},rt.map(l=>t("button",{key:l.id,type:"button",role:"radio","aria-checked":l.id===a,title:l.label,"aria-label":l.label,onClick:()=>n(l.id),className:`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${l.id===a?"shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]":"shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]"}`,style:{backgroundColor:ft(l)}}))):i=t("input",{id:o,className:_e,value:a??"",placeholder:e.placeholder,onInput:l=>n(l.currentTarget.value)});return t("div",null,t("label",{className:ge,htmlFor:e.type==="icon"||e.type==="accent"?void 0:o},e.label),i,s)},St=({fields:e,values:a,onChange:n,pages:r})=>e.filter(o=>!o.show||o.show(a)).map(o=>t(Ed,{key:o.key,f:o,value:a[o.key],onChange:s=>n(o.key,s),pages:r})),$i=({block:e,pages:a,onProp:n,onParent:r,onUp:o,onDown:s,onCopy:i,onDelete:l})=>{let c=Ne[e.type],d=c.fields.filter(m=>m.group!=="backend"),p=c.fields.filter(m=>m.group==="backend"&&(!m.show||m.show(e.props)));return t(w,null,t(ea,{icon:c.icon,title:c.label,subtitle:c.hint,actions:t(w,null,r&&t(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Pick what holds it"),t(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,onClick:o},"Move up (Alt+\u2191)"),t(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,onClick:s},"Move down (Alt+\u2193)"),t(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:i},"Duplicate (Ctrl+D)"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:l,className:"text-red-600! dark:text-red-400!"},"Delete (Del)"))},d.length?t(St,{fields:d,values:e.props,onChange:n,pages:a}):t("p",{className:"text-sm text-gray-500 dark:text-gray-400"},"Nothing to set: drag it where it should go.")),p.length>0&&t(ea,{icon:"server",title:"Backend",subtitle:"Where it talks to the server"},t(St,{fields:p,values:e.props,onChange:n,pages:a})))},Ei=({project:e,page:a,onPage:n,onLeft:r,onRight:o,onCopy:s,onDelete:i})=>t(ea,{icon:a.icon||"file",title:"This page",subtitle:`Its address ends in #${lo(e)[a.id]}`,actions:t(w,null,t(z,{variant:"ghost",size:"xs",icon:"chevronLeft",iconOnly:!0,onClick:r},"Earlier in the page list"),t(z,{variant:"ghost",size:"xs",icon:"chevronRight",iconOnly:!0,onClick:o},"Later in the page list"),t(z,{variant:"ghost",size:"xs",icon:"copy",iconOnly:!0,onClick:s},"Duplicate the page"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:i,disabled:e.pages.length<2,className:"text-red-600! dark:text-red-400!"},"Delete the page"))},t(St,{fields:[{key:"title",label:"Name in the page list",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"section",label:"Under the heading",type:"text",placeholder:"None",hint:"Pages with the same heading are grouped under it in the page list."}],values:a,onChange:n})),bo=({project:e,onApp:a,onUser:n,onRestart:r})=>t(ea,{icon:"apps",title:"The app",subtitle:"Its name, colour and server"},t(St,{fields:[{key:"name",label:"Name",type:"text"},{key:"subtitle",label:"Line under the name",type:"text"},{key:"logo",label:"Letters on the logo",type:"text",hint:"One or two."},{key:"accent",label:"Colour",type:"accent"},{key:"colours",label:"Visitors can pick another colour",type:"toggle",hint:"In the appearance choices, kept in their browser. Off: the app is always in this colour."},{key:"top",label:"Top right",type:"select",options:[["user","A user menu"],["look","A light and dark button"],["none","Nothing"]],hint:"The user menu holds the appearance choices too, one step in."},{key:"nav",label:"Page list",type:"select",options:[["auto","When there is more than one page"],["always","Always"],["never","Never"]]},{key:"mark",label:"Current page marked by",type:"select",options:[["bar","A bar down its left edge"],["corner","A corner in the colour"]],show:o=>o.nav!=="never"},{key:"api",label:"Server address",type:"text",placeholder:"Empty: the server the page is on",hint:"Put before every address that starts with /. API_BASE in the file."}],values:e,onChange:(o,s)=>a(o,o==="logo"?s.slice(0,2):s)}),t("div",{className:"pt-1 flex flex-wrap gap-2"},e.top==="user"&&t(z,{variant:"secondary",size:"xs",icon:"user",onClick:n},"The user menu"),t(z,{variant:"secondary",size:"xs",icon:"rollback",onClick:r},"Start again from the sample"))),Ad=[{key:"label",label:"Words",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"action",label:"When picked",type:"select",options:[["page","Open a page"],["link","Open a web address"],["api","Call the server"],["toast","Say something"]]},{key:"page",label:"Page",type:"page",show:e=>e.action==="page"},{key:"href",label:"Address",type:"text",placeholder:"https://\u2026",show:e=>e.action==="link"},{key:"url",label:"Call",type:"text",placeholder:"/api/logout",show:e=>e.action==="api"},{key:"method",label:"As",type:"select",options:[["POST","POST"],["PUT","PUT"],["PATCH","PATCH"],["DELETE","DELETE"],["GET","GET"]],show:e=>e.action==="api"},{key:"then",label:"Then go to",type:"text",placeholder:"/login",hint:"Opened once the server has answered, say the sign-in page. Empty: stay here.",show:e=>e.action==="api"},{key:"message",label:"It says",type:"text",show:e=>e.action==="toast"||e.action==="api"&&!e.then,hint:"In a toast at the foot of the screen."},{key:"confirm",label:"Ask first",type:"text",placeholder:"Sign out?",show:e=>e.action!=="link"},{key:"danger",label:"In red, at the foot",type:"toggle",hint:"As Sign out."}],Td=({items:e,pages:a,onItems:n,onAdd:r})=>{let[o,s]=k(null);return t("div",{className:"space-y-1.5"},e.map((i,l)=>t("div",{key:i.id,className:"rounded-xl bg-gray-100/70 dark:bg-gray-900/40"},t("div",{className:"flex items-center gap-0.5 pl-2.5 pr-1 py-1"},t("button",{type:"button","aria-expanded":o===i.id,onClick:()=>s(o===i.id?null:i.id),className:`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${i.danger?"text-red-600 dark:text-red-400":"text-gray-800 dark:text-gray-100"}`},i.icon?t(T,{icon:i.icon,size:14,className:i.danger?"":"text-gray-500 dark:text-gray-400"}):t("span",{className:"w-3.5"}),t("span",{className:"truncate"},i.label||"Entry")),t(z,{variant:"ghost",size:"xs",icon:"arrowUp",iconOnly:!0,disabled:l===0,onClick:()=>n(c=>c.splice(l-1,0,c.splice(l,1)[0]))},"Move up"),t(z,{variant:"ghost",size:"xs",icon:"arrowDown",iconOnly:!0,disabled:l===e.length-1,onClick:()=>n(c=>c.splice(l+1,0,c.splice(l,1)[0]))},"Move down"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0,onClick:()=>n(c=>c.splice(l,1)),className:"text-red-600! dark:text-red-400!"},"Delete")),o===i.id&&t("div",{className:"px-2.5 pb-3 pt-1 space-y-3"},t(St,{fields:Ad,values:i,pages:a,onChange:(c,d)=>n(p=>{p[l][c]=d},`entry:${i.id}:${c}`)})))),t(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>s(r())},"Entry"))},Ai=({project:e,onUser:a,onItems:n,onAdd:r,onApp:o})=>{let s=e.user;return t(w,null,t(ea,{icon:"user",title:"User menu",subtitle:"Top right: who is signed in, and their menu",actions:t(z,{variant:"ghost",size:"xs",icon:"apps",iconOnly:!0,onClick:o},"The app\u2019s settings")},t(St,{fields:[{key:"name",label:"Name",type:"text",hint:"Shown until the server says who is signed in."},{key:"tag",label:"Tag beside it",type:"text",placeholder:"None",hint:"Such as Admin."},{key:"subtitle",label:"Line under the name",type:"text",placeholder:"None"},{key:"look",label:"Appearance in the menu",type:"toggle",hint:"Light or dark, solid or glass, one step in."}],values:s,onChange:a}),t("div",null,t("span",{className:ge},"Entries"),t(Td,{items:s.items||[],pages:e.pages,onItems:n,onAdd:r}))),t(ea,{icon:"server",title:"Backend",subtitle:"Who is signed in"},t(St,{fields:[{key:"source",label:"Read from",type:"text",placeholder:"/api/me",hint:'Answers { "name", "tag", "subtitle" }, which replace the ones above. Empty: they are shown as written.'}],values:s,onChange:a})))};var Li="oneui_builder",Ld=100,Od=()=>{try{let e=JSON.parse(localStorage.getItem(Li));if(e&&Array.isArray(e.pages)&&e.pages.length)return Qt(e)}catch{}return ro()},ho=e=>JSON.parse(JSON.stringify(e)),Oi=e=>`${String(e.name||"app").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"app"}.html`,Pi=(e,a)=>{let n=URL.createObjectURL(new Blob([a],{type:"text/html"})),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},Ti=e=>{let a=ee(e);return e==="form"&&(a.slots.body=[ee("input")]),a},Pd=({drag:e,onAdd:a})=>t("div",{className:"panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin"},t("p",{className:"text-xs text-gray-500 dark:text-gray-400"},"Drag onto the page, or click to add after what is picked."),ao.map(n=>t("div",{key:n},t("div",{className:"mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},n),t("div",{className:"grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5"},Object.entries(Ne).filter(([,r])=>r.group===n).map(([r,o])=>t("button",{key:r,type:"button",draggable:!0,title:o.hint||o.label,onDragStart:s=>{e.current={type:r},s.dataTransfer.effectAllowed="copy",s.dataTransfer.setData("text/plain",r)},onDragEnd:()=>{e.current=null},onClick:()=>a(r),className:`${Le} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},t(T,{icon:o.icon,size:18}),t("span",{className:"max-w-full truncate"},o.label))))))),Dd=({open:e,onClose:a,project:n,pageId:r})=>{let[o,s]=k("app"),[i,l]=k("inline"),c=da(()=>e?o==="app"?$n(n,{inline:i==="inline"}):wi(n,r):"",[e,o,i,n,r]),d=n.pages.find(p=>p.id===r);return t(Ae,{isOpen:e,onClose:a,title:"The code",size:"xl",footer:t(w,null,t(z,{variant:"secondary",icon:"close",onClick:a},"Close"),t(z,{variant:"secondary",icon:"copy",onClick:async()=>de(await mn(c)?"Copied.":"Could not copy: select the code and copy it instead.","info")},"Copy"),o==="app"&&t(z,{icon:"download",onClick:()=>Pi(Oi(n),c)},"Download"))},t("div",{className:"space-y-3"},t("div",{className:"flex flex-wrap items-center gap-3"},t(Ge,{value:o,onChange:s,items:[{id:"app",label:"The whole app"},{id:"page",label:`Only \u201C${d?d.title:"this page"}\u201D`}]}),o==="app"&&t(Ge,{value:i,onChange:l,items:[{id:"inline",label:"One file"},{id:"linked",label:"Linking One UI"}]})),t("p",{className:"text-sm text-gray-600 dark:text-gray-400"},o==="page"?"The page\u2019s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js.":i==="inline"?"Everything in one file: open it in a browser or put it on any web server. The server\u2019s address is API_BASE in the script near the end.":t(w,null,"The file loads One UI from beside it: put ",t("code",{className:"text-xs"},"one-ui-plain.css")," and ",t("code",{className:"text-xs"},"one-ui-plain.js")," from the"," ",t("a",{className:"text-blue-600 dark:text-blue-400 hover:underline",href:"https://github.com/AuxXxilium/one-ui/tree/main/plain",target:"_blank",rel:"noopener noreferrer"},"plain folder")," next to it.")),t("pre",{className:"max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre"},c)))},Rd=({open:e,onClose:a,onAdd:n})=>{let[r,o]=k("blank"),[s,i]=k("");B(()=>{e&&(o("blank"),i(""))},[e]);let l=()=>n(r,s.trim()||Zt[r].page.title);return t(Ae,{isOpen:e,onClose:a,title:"A new page",size:"md",onConfirm:l,confirmLabel:"Add the page",confirmIcon:"plus"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:ge,htmlFor:"new-page-title"},"Name"),t("input",{id:"new-page-title",className:_e,value:s,placeholder:Zt[r].page.title,onInput:c=>i(c.currentTarget.value),onKeyDown:c=>{c.key==="Enter"&&l()}})),t("div",null,t("div",{className:ge},"Start from"),t("div",{className:"grid gap-2 sm:grid-cols-2"},Object.entries(Zt).map(([c,d])=>t("button",{key:c,type:"button",onClick:()=>o(c),"aria-pressed":r===c,className:`${Le} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${r===c?"ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!":"hover:bg-white dark:hover:bg-gray-700/70"}`},t(T,{icon:d.icon,size:20,className:r===c?"text-blue-600 dark:text-blue-400":"text-gray-500"}),t("span",{className:"min-w-0"},t("span",{className:"block text-sm font-medium text-gray-900 dark:text-white"},d.label),t("span",{className:"block text-xs text-gray-500 dark:text-gray-400"},d.hint))))))))},Oe=({children:e})=>t("code",{className:"px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs"},e),Id=({open:e,onClose:a})=>t(Ae,{isOpen:e,onClose:a,title:"Linking your backend",size:"lg"},t("div",{className:"space-y-4 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file."),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"1. The server\u2019s address"),t("p",null,"In ",t("b",null,"The app")," (click the title bar on the canvas), set ",t("b",null,"Server address"),", e.g. ",t(Oe,null,"https://api.example.com"),". It is ",t(Oe,null,"API_BASE")," in the file\u2019s script; leave it empty when the page is served by the backend itself. A token or other header goes in ",t(Oe,null,"API_HEADERS")," beside it.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"2. What each part reads or sends"),t("p",null,"Pick a figure, fact, progress bar, text or table and fill in ",t("b",null,"Backend"),". Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:"),t("ul",{className:"list-disc pl-5 mt-1 space-y-1"},t("li",null,"a figure with ",t(Oe,null,"/api/stats")," and field ",t(Oe,null,"orders.today")," shows ",t(Oe,null,'{ "orders": { "today": 128 } }')," as 128"),t("li",null,"a table takes a list of objects, ",t(Oe,null,'[{ "id": "ORD-1", "status": "Paid" }]'),", each column by its field; a badge column colours words like Paid, Pending and Failed"),t("li",null,"a progress bar takes 0 to 1, or a percent"),t("li",null,"a status corner (on a card, figure or fact, ",t("b",null,"Status corner")," set to From the server) takes a word: ",t(Oe,null,'{ "state": "running" }')," turns it green; paused amber, failed red, starting blue, stopped grey, anything else shows none"))),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"3. Forms and buttons"),t("p",null,"A form with ",t("b",null,"Send to")," set sends its fields as JSON by their names (switches and checkboxes as true or false), and with ",t("b",null,"Fill from")," set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with ",t(Oe,null,'{ "message": "\u2026" }')," and a 4xx or 5xx status.")),t("div",null,t("h4",{className:"font-semibold text-gray-900 dark:text-white mb-1"},"4. Who is signed in"),t("p",null,"Click the user menu top right and set ",t("b",null,"Read from"),", e.g. ",t(Oe,null,"/api/me"),", answering ",t(Oe,null,'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'),". Its ",t("b",null,"Sign out")," entry calls ",t(Oe,null,"/api/logout")," with a POST, then goes to the address under ",t("b",null,"Then go to"),", say your sign-in page.")),t("p",null,"Everything else is ordinary HTML and JavaScript in the file: each address is a ",t(Oe,null,"data-")," attribute on its element, and the script explains itself."))),zd=(e,a,n,r="auto")=>{let o=n&&n!=="@app"&&xe(e.blocks,n);if(!o)return{key:"@root",index:null};if(r!=="after"){let i=Ne[o.block.type],c=(i.slots?Object.keys(i.slots).sort((d,p)=>+!!i.slots[d].optional-+!!i.slots[p].optional):[]).find(d=>Mt(o.block.type,d,a));if(c)return{key:`${o.block.id}:${c}`,index:null};if(r==="inside")return null}let s=o;for(;s&&!Mt(s.parent&&s.parent.type,s.slot,a);)s=s.parent?xe(e.blocks,s.parent.id):null;return s?{key:po(s),index:s.index+1}:{key:"@root",index:null}},xo=(e,a=()=>!0)=>ao.map(n=>({label:n,items:Object.entries(Ne).filter(([r,o])=>o.group===n&&a(r)).map(([r,o])=>({label:o.label,icon:o.icon,onClick:()=>e(r)}))})).filter(n=>n.items.length),Fd=({theme:e,onExit:a})=>{let[n,r]=k(Od),[o,s]=k(()=>n.pages[0].id),[i,l]=k(null),[c,d]=k("desktop"),[p,m]=k(null),[u,b]=k(""),[f,h]=k(null),v=V({past:[],future:[],key:null,at:0}),M=V(null),C=V(null),W=V(null),L=V(null),S=n.pages.find(y=>y.id===o)||n.pages[0];B(()=>{let y=setTimeout(()=>{try{localStorage.setItem(Li,JSON.stringify(n))}catch{}},300);return()=>clearTimeout(y)},[n]);let R=(y,P=null)=>{let I=v.current,G=Date.now();P&&P===I.key&&G-I.at<1500||(I.past.push(JSON.stringify(n)),I.past.length>Ld&&I.past.shift()),I.future=[],I.key=P,I.at=G;let ne=ho(n);y(ne,ne.pages.find(Z=>Z.id===S.id)||ne.pages[0]),r(ne)},A=y=>{let P=JSON.parse(y);r(P),P.pages.some(I=>I.id===o)||s(P.pages[0].id),i&&!i.startsWith("@")&&!P.pages.some(I=>xe(I.blocks,i))&&l(null)},U=()=>{let y=v.current;y.past.length&&(y.future.push(JSON.stringify(n)),y.key=null,A(y.past.pop()))},j=()=>{let y=v.current;y.future.length&&(y.past.push(JSON.stringify(n)),y.key=null,A(y.future.pop()))},D=i&&i!=="@app"?xe(S.blocks,i):null,K=(y,P,I)=>{let G=!1;R((ne,Z)=>{let fe=zd(Z,y.type,P,I);fe&&(G=go(Z,y,fe.key,fe.index))}),G&&l(y.id)},F=(y,P=i,I="auto")=>K(Ti(y),P,I),O=(y,P,I)=>{if(y.id)R((G,ne)=>mo(ne,y.id,P,I)),l(y.id);else{let G=Ti(y.type);R((ne,Z)=>go(Z,G,P,I)),l(G.id)}},E=(y,P)=>R((I,G)=>{xe(G.blocks,i).block.props[y]=P},`${i}:${y}`),$=(y,P=i)=>{let I=P&&xe(S.blocks,P);if(!I)return;let G=I.index+y;if(G>=0&&G<I.list.length){R((Z,fe)=>{let ke=xe(fe.blocks,P);ke.list.splice(ke.index,1),ke.list.splice(G,0,ke.block)});return}if(!I.parent)return;let ne=xe(S.blocks,I.parent.id);Mt(ne.parent?ne.parent.type:null,ne.slot,I.block.type)&&R((Z,fe)=>{mo(fe,P,po(ne),ne.index+(y>0?1:0))})},Q=(y=i)=>{let P=y&&xe(S.blocks,y);if(!P)return;let I=Ta(P.block);R((G,ne)=>{let Z=xe(ne.blocks,y);Z.list.splice(Z.index+1,0,I)}),l(I.id)},se=(y=i)=>{let P=y&&xe(S.blocks,y);if(!P)return;let I=P.list[P.index+1]||P.list[P.index-1]||P.parent;R((G,ne)=>{let Z=xe(ne.blocks,y);Z.list.splice(Z.index,1)}),l(I?I.id:null)},Ce=(y=i)=>{let P=y&&xe(S.blocks,y);P&&(C.current=ho(P.block))},le=(y=i)=>{Ce(y),se(y)},re=(y=i,P="after")=>{C.current&&K(Ta(C.current),y,P)},me=(y,P)=>R((I,G)=>{G[y]=P},`page:${S.id}:${y}`),$e=(y,P)=>R(I=>{I[y]=P},`app:${y}`),Fe=(y,P)=>R(I=>{I.user[y]=P},`user:${y}`),Ee=(y,P=null)=>R(I=>{y(I.user.items)},P),Je=()=>{let y=Aa({label:"New entry",icon:"file",page:S.id});return Ee(P=>{let I=P.findIndex(G=>G.danger);P.splice(I<0?P.length:I,0,y)}),l("@user"),y.id},Oa=(y,P)=>{let I=Ea(y,P);R(G=>{G.pages.splice(G.pages.findIndex(ne=>ne.id===S.id)+1,0,I)}),s(I.id),l(null),m(null)},$t=y=>R(P=>{let I=P.pages.findIndex(ne=>ne.id===S.id),G=I+y;G<0||G>=P.pages.length||P.pages.splice(G,0,P.pages.splice(I,1)[0])}),Et=()=>{let y={...ho(S),id:`p${Math.random().toString(36).slice(2,9)}`,title:`${S.title} (copy)`};y.blocks=y.blocks.map(Ta),R(P=>{P.pages.splice(P.pages.findIndex(I=>I.id===S.id)+1,0,y)}),s(y.id),l(null)},He=()=>{let y=n.pages.findIndex(I=>I.id===S.id),P=n.pages[y+1]||n.pages[y-1];R(I=>{I.pages=I.pages.filter(G=>G.id!==S.id)}),s(P.id),l(null),m(null),de(`\u201C${S.title}\u201D was deleted. Ctrl+Z brings it back.`,"info")},lt=y=>{R(P=>{Object.keys(P).forEach(I=>delete P[I]),Object.assign(P,y)}),s(y.pages[0].id),l(null)},At=()=>{lt(ro()),m(null)},ct=()=>{let y=window.open("","_blank");if(!y){de("The browser blocked the preview window. Allow pop-ups for this page and try again.","error");return}y.opener=null;let P=y.document;P.title=`${n.name||"My app"} (preview)`;let I=P.createElement("style");I.textContent="html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}",P.head.appendChild(I);let G=P.createElement("iframe");G.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups"),G.setAttribute("title",n.name||"My app"),G.srcdoc=$n(n),P.body.appendChild(G)},na=()=>Pi(Oi(n),$n(n)),Tn=async y=>{if(!y)return;let P=await y.text(),I=ki(P);if(!I)try{let Z=JSON.parse(P);Z&&Array.isArray(Z.pages)&&Z.pages.length&&(I=Z)}catch{}if(!I){b(`${y.name} was not made with the page builder, so there is nothing in it to open here.`);return}b(""),lt(Qt(I)),de(`Opened ${y.name}.`);let G=Z=>(Z||[]).reduce((fe,ke)=>fe+(ke.type==="html"?1:0)+Object.values(ke.slots||{}).reduce((Ot,Pe)=>Ot+G(Pe),0),0),ne=I.pages.reduce((Z,fe)=>Z+G(fe.blocks),0);ne&&b(`${y.name} has HTML of its own in ${ne===1?"one place":`${ne} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the HTML elements) before you use it.`)},Tt=({id:y,x:P,y:I})=>{let G=!!C.current,ne=G&&C.current.type;if(y==="@user"){l("@user"),h({x:P,y:I,title:"User menu",items:[{label:"Its settings",icon:"user",onClick:()=>l("@user")},{label:"New entry",icon:"plus",onClick:Je},"separator",{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")}]});return}if(y==="@app"){l("@app"),h({x:P,y:I,title:n.name||"The app",items:[{label:"The app\u2019s settings",icon:"settings",onClick:()=>l("@app")},{label:"New page\u2026",icon:"plus",onClick:()=>m("page")},"separator",{label:"Code\u2026",icon:"file",onClick:()=>m("code")},{label:"Preview",icon:"external",onClick:ct},{label:"Download",icon:"download",onClick:na}]});return}let Z=y&&xe(S.blocks,y);if(!Z){l(null),h({x:P,y:I,title:S.title,items:[{label:"Add",icon:"plus",items:xo(Pe=>F(Pe,null))},{label:"Paste",icon:"download",disabled:!G,onClick:()=>re(null)},"separator",{label:"New page\u2026",icon:"file",onClick:()=>m("page")},{label:"Page and app settings",icon:"settings",onClick:()=>l(null)},"separator",{label:"Undo",icon:"rollback",disabled:!v.current.past.length,onClick:U},{label:"Redo",icon:"refresh",disabled:!v.current.future.length,onClick:j}]});return}l(y);let fe=Ne[Z.block.type],ke=!!fe.slots,Ot=Pe=>ke&&Object.keys(fe.slots).some(Pt=>Mt(Z.block.type,Pt,Pe));h({x:P,y:I,title:fe.label,items:[{label:"Add after it",icon:"plus",items:xo(Pe=>F(Pe,y,"after"))},ke&&{label:"Add inside it",icon:"layers",items:xo(Pe=>F(Pe,y,"inside"),Ot)},"separator",{label:"Cut",icon:"swap",onClick:()=>le(y)},{label:"Copy",icon:"copy",onClick:()=>Ce(y)},{label:"Paste after it",icon:"download",disabled:!G,onClick:()=>re(y,"after")},ke&&{label:"Paste inside it",icon:"download",disabled:!G||!Ot(ne),onClick:()=>re(y,"inside")},{label:"Duplicate",icon:"plus",onClick:()=>Q(y)},"separator",{label:"Move up",icon:"arrowUp",disabled:Z.index===0,onClick:()=>$(-1,y)},{label:"Move down",icon:"arrowDown",disabled:Z.index===Z.list.length-1,onClick:()=>$(1,y)},Z.parent&&{label:`Pick the ${Ne[Z.parent.type].label.toLowerCase()} around it`,icon:"chevronLeft",onClick:()=>l(Z.parent.id)},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>se(y)}]})},Lt=V(null);Lt.current=y=>{let P=y.target;if(p||f||P&&P.closest&&P.closest('input, textarea, select, [contenteditable="true"]'))return;let I=y.ctrlKey||y.metaKey,G=y.key.toLowerCase();I&&G==="z"?(y.preventDefault(),y.shiftKey?j():U()):I&&G==="y"?(y.preventDefault(),j()):I&&G==="d"&&D?(y.preventDefault(),Q()):I&&G==="c"&&D?(y.preventDefault(),Ce()):I&&G==="x"&&D?(y.preventDefault(),le()):I&&G==="v"&&C.current?(y.preventDefault(),re()):(y.key==="Delete"||y.key==="Backspace")&&D?(y.preventDefault(),se()):y.altKey&&y.key==="ArrowUp"&&D?(y.preventDefault(),$(-1)):y.altKey&&y.key==="ArrowDown"&&D?(y.preventDefault(),$(1)):y.key==="Escape"&&l(null)},B(()=>{let y=P=>Lt.current(P);return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[]);let ra=v.current;return t("div",{ref:W,className:"app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden"},t("header",{className:"flex flex-wrap items-center gap-x-3 gap-y-2"},t(z,{variant:"ghost",icon:"chevronLeft",onClick:a},"One UI demo"),t("div",{className:"flex items-center gap-3 min-w-0 flex-1 basis-64"},t("span",{className:"w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20"},t(T,{icon:"hammer",size:20})),t("div",{className:"min-w-0"},t("h1",{className:"text-base font-semibold text-gray-900 dark:text-white leading-tight truncate"},"Page builder"),t("p",{className:"text-xs text-gray-500 dark:text-gray-400 truncate"},"Drag elements onto the page, then take the code or the file"))),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{variant:"secondary",icon:"rollback",iconOnly:!0,onClick:U,disabled:!ra.past.length},"Undo (Ctrl+Z)"),t(z,{variant:"secondary",icon:"refresh",iconOnly:!0,onClick:j,disabled:!ra.future.length},"Redo (Ctrl+Y)"),t(z,{variant:"secondary",icon:"upload",onClick:()=>L.current.click()},"Open"),t(z,{variant:"secondary",icon:"file",onClick:()=>m("code")},"Code"),t(z,{variant:"outline",icon:"external",onClick:ct},"Preview"),t(z,{icon:"download",onClick:na},"Download"),t(z,{variant:"secondary",icon:"help",iconOnly:!0,onClick:()=>m("help")},"Linking your backend"),e&&t(Ft,{...e}))),t("input",{ref:L,type:"file",accept:".html,.htm,.json",className:"hidden",onChange:y=>{Tn(y.currentTarget.files[0]),y.currentTarget.value=""}}),t("div",{className:"flex flex-wrap items-center gap-2"},t(Ge,{value:S.id,onChange:y=>{s(y),l(null)},items:n.pages.map(y=>({id:y.id,label:y.title||"Untitled"}))}),t(z,{variant:"secondary",size:"xs",icon:"plus",onClick:()=>m("page")},"Page"),t("div",{className:"flex-1"}),t(Ge,{value:c,onChange:d,items:[{id:"desktop",label:"Desktop"},{id:"tablet",label:"Tablet"},{id:"phone",label:"Phone"}]})),u&&t(qt,{tone:"error",onClose:()=>b("")},u),t("div",{className:"grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]"},t(Pd,{drag:M,onAdd:y=>F(y)}),t("div",{className:"h-[75vh] lg:h-auto min-h-0"},t(Si,{project:n,pageId:S.id,selected:i,device:c,drag:M,onSelect:l,onPage:y=>{s(y),l(null)},onDrop:O,onKey:y=>Lt.current(y),onMenu:Tt})),t("div",{className:"space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5"},D?t($i,{block:D.block,pages:n.pages,onProp:E,onParent:D.parent?()=>l(D.parent.id):null,onUp:()=>$(-1),onDown:()=>$(1),onCopy:()=>Q(),onDelete:()=>se()}):i==="@user"&&n.top==="user"?t(Ai,{project:n,onUser:Fe,onItems:Ee,onAdd:Je,onApp:()=>l("@app")}):t(w,null,i!=="@app"&&t("p",{className:"px-1 text-xs text-gray-500 dark:text-gray-400"},"Click something on the page to change it, or right-click it for more. The title bar holds the app\u2019s own settings."),i==="@app"&&t(bo,{project:n,onApp:$e,onUser:()=>l("@user"),onRestart:()=>m("restart")}),t(Ei,{project:n,page:S,onPage:me,onLeft:()=>$t(-1),onRight:()=>$t(1),onCopy:Et,onDelete:()=>m("delete-page")}),i!=="@app"&&t(bo,{project:n,onApp:$e,onUser:()=>l("@user"),onRestart:()=>m("restart")})))),t(vt,{menu:f,onClose:()=>h(null)}),t(Dd,{open:p==="code",onClose:()=>m(null),project:n,pageId:S.id}),t(Rd,{open:p==="page",onClose:()=>m(null),onAdd:Oa}),t(Id,{open:p==="help",onClose:()=>m(null)}),t(Ae,{isOpen:p==="delete-page",onClose:()=>m(null),title:`Delete \u201C${S.title}\u201D?`,size:"sm",message:"The page and everything on it go. Undo (Ctrl+Z) brings them back.",onConfirm:He,confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash"}),t(Ae,{isOpen:p==="restart",onClose:()=>m(null),title:"Start again from the sample?",size:"sm",message:"Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back.",onConfirm:At,confirmLabel:"Start again",confirmVariant:"danger",confirmIcon:"rollback"}),t(ha,null))},Di=Fd;var te=new URLSearchParams(location.search);te.has("dark")&&Se("darkMode",te.get("dark")==="1");te.has("accent")&&Se("accentColor",te.get("accent"));te.has("glass")&&Se("surfaceGlass",te.get("glass")==="1");te.has("wallpaper")&&Se("wallpaper",te.get("wallpaper"));te.has("layout")&&Se("uiLayout",te.get("layout"));if(te.has("windows"))try{localStorage.removeItem("oneui_desktop")}catch{}var Bd=[{id:"overview",label:"Overview",icon:"main"},{id:"components",label:"Buttons & badges",icon:"addons",section:"Elements"},{id:"forms",label:"Forms & settings",icon:"settings",section:"Elements",badge:{n:1,tone:"quiet",title:"1 draft saved"}},{id:"tables",label:"Tables & lists",icon:"list",section:"Elements",badge:[{n:4,title:"4 tasks in progress"},{n:2,tone:"success",title:"2 tasks done"}]},{id:"menus",label:"Menus",icon:"menu",section:"Elements"},{id:"dialogs",label:"Dialogs & messages",icon:"notifications",section:"Elements",badge:{n:3,tone:"danger",title:"3 unread messages"}},{id:"icons",label:"Icons",icon:"layers",section:"Elements"},{id:"builder",label:"Page builder",icon:"hammer",section:"Build"},{id:"about",label:"About",icon:"about",section:"Help"},{id:"plain",label:"Plain HTML version",icon:"file",section:"Help",href:"plain.html"},{id:"docs",label:"Documentation",icon:"docs",section:"Help",href:"https://github.com/AuxXxilium/one-ui#readme"}],jd=e=>e>.85?"bg-red-500":e>.7?"bg-amber-500":"bg-blue-500",Ud=e=>`${Math.round(e*100)}%`,An=({label:e,value:a,detail:n,color:r})=>t("div",{className:"panel rounded-2xl px-4 py-3 space-y-2"},t("div",{className:"flex items-baseline justify-between"},t("span",{className:"text-xs text-gray-500 dark:text-gray-400"},e),t("span",{className:"text-lg font-semibold tabular-nums text-gray-900 dark:text-white"},Ud(a))),t(yt,{value:a,tone:r||jd(a)}),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},n)),Hd=()=>{let[e]=k(qr),[a]=k(()=>wn(5)),[n]=k(()=>Gr(5)),[r]=k(()=>Yr(5)),[o,s]=k("details"),[i,l]=Sr("overview"),[c,d]=k(!1),[p,m]=k(te.get("help")==="1"),u=a.filter(f=>f.status!=="success").length,b=()=>{d(!0),setTimeout(()=>{d(!1),de("Up to date.")},700)};return t("div",{className:"space-y-6"},t(qe,{icon:"main",title:"Overview",subtitle:`${e.name} \xB7 ${e.members} members \xB7 started ${e.created}`,onHelp:()=>m(!0)},t($r,{on:i,onChange:l,onRefresh:b,busy:c,every:30}),t(z,{icon:"plus"},"New task")),t(Ae,{isOpen:p,onClose:()=>m(!1),title:"About this page",size:"sm"},t("div",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300"},t("p",null,"The overview shows how ",e.name," stands: progress, budget, storage and how the team feels about it."),t("p",null,"With Auto-refresh on, the figures are read again every 30 seconds while the page is open. Off, they stay as they are until you press Refresh."))),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-4"},t(An,{label:"Progress",value:e.progress,detail:`${J(10,60)} of ${J(61,90)} tasks done`,color:"bg-blue-500"}),t(An,{label:"Budget used",value:e.budget,detail:`\u20AC${J(2,40)},${J(100,999)} of \u20AC${J(41,60)},000`}),t(An,{label:"Storage",value:e.storage,detail:`${J(2,40)} GB of 50 GB`}),t(An,{label:"Happiness",value:e.happiness,detail:`From ${J(20,90)} answers`,color:"bg-green-500"})),t("div",{className:"grid gap-6 xl:grid-cols-3"},t(Mr,{className:"xl:col-span-2",value:o,onChange:s,tabs:[{id:"details",title:"Project details",subtitle:e.name,icon:"info"},{id:"team",title:"Team",subtitle:u?`${u} away or offline`:"Everyone online",icon:"user",iconTone:u?"text-amber-500":"text-green-600"}]},o==="details"?t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ue,{label:"Project ID",value:e.id}),t(ue,{label:"Owner",value:e.owner,mono:!1}),t(ue,{label:"Contact",value:Qs(e.owner)}),t(ue,{label:"Office",value:e.city,mono:!1}),t(ue,{label:"Started",value:e.created,mono:!1}),t(ue,{label:"Version",value:Wr()})):t("div",{className:"space-y-2"},a.map(f=>t("div",{key:f.name,className:`${Le} px-3 py-2 flex items-center justify-between gap-3`},t("div",{className:"flex items-center gap-3 min-w-0"},t(T,{icon:"user",className:"text-gray-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-medium text-gray-900 dark:text-white truncate"},f.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.role))),t(ye,{status:f.status,label:f.statusLabel}))))),t(oe,{title:"Recent activity",subtitle:"The last few things that happened",icon:"history"},t("ul",{className:"space-y-3"},r.map((f,h)=>t("li",{key:h,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},f.who," ",f.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},f.ago))))))),t(oe,{title:"Tasks",subtitle:`${n.filter(f=>f.done).length} of ${n.length} done`,icon:"check",actions:t(z,{variant:"secondary",size:"xs",icon:"plus"},"Add")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Task"),t("th",null,"Owner"),t("th",null,"Due"),t("th",null,"Status"),t("th",{className:"text-right"},"Actions"))),t("tbody",null,n.map(f=>t("tr",{key:f.title},t("td",{className:"font-medium text-gray-900 dark:text-white"},f.title),t("td",{className:"text-gray-600 dark:text-gray-300"},f.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},f.due),t("td",null,t(ye,{status:f.status,label:f.statusLabel})),t("td",{className:"text-right whitespace-nowrap"},t(z,{variant:"ghost",size:"xs",icon:"edit",iconOnly:!0},"Edit"),t(z,{variant:"ghost",size:"xs",icon:"trash",iconOnly:!0},"Delete"))))))))},ta=({title:e,subtitle:a,icon:n,children:r})=>t(oe,{title:e,subtitle:a,icon:n},r),aa=({children:e})=>t("div",{className:`${Le} px-3 py-2 flex items-center justify-between gap-3 text-sm`},e),Wd=()=>{let[e,a]=k("status"),[n]=k(()=>Kr());return t(Ca,{side:"left",value:e,onChange:a,label:"Server views",actions:t(z,{size:"xs",variant:"secondary",icon:"refresh",iconOnly:!0},"Refresh"),tabs:[{id:"status",label:"Status",icon:"activity",subtitle:`Running for ${J(2,40)} days`},{id:"storage",label:"Storage",icon:"hardDrive",subtitle:`${n.volumes.length} volumes`},{id:"network",label:"Network",icon:"network",subtitle:"2 adapters"},{id:"alerts",label:"Alerts",icon:"warning",subtitle:"2 need a look",count:2,tone:"danger"}]},e==="status"&&t("div",{className:"flex flex-wrap justify-around gap-4 py-2"},t(Re,{label:"CPU",pct:n.cpu}),t(Re,{label:"Memory",pct:n.memory}),t(Re,{label:"Storage",pct:n.storage})),e==="storage"&&t("div",{className:"space-y-3"},n.volumes.map(r=>t("div",{key:r.name},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,r.name),t("span",null,r.pct,"%")),t(yt,{value:r.pct/100,tone:r.pct>=90?"bg-red-500":r.pct>=70?"bg-amber-500":"bg-green-500"})))),e==="network"&&t("div",{className:"space-y-2"},t(aa,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth0"),t(it,{joined:!0,items:[{label:"1 Gb/s",status:"success"},{label:`192.168.1.${J(10,99)}`,mono:!0}]})),t(aa,null,t("span",{className:"font-medium text-gray-900 dark:text-white"},"eth1"),t(it,{items:[{label:"No cable"}]}))),e==="alerts"&&t("div",{className:"space-y-2"},t(aa,null,t("span",{className:"text-gray-900 dark:text-white"},"A volume is nearly full"),t(ye,{status:"error",label:"Storage"})),t(aa,null,t("span",{className:"text-gray-900 dark:text-white"},"eth1 has no cable"),t(ye,{status:"warning",label:"Network"}))))},Vd=()=>{let[e,a]=k(!0),[n,r]=k(!1);return t("div",{className:"flex flex-col items-start gap-3"},t(je,{checked:e,onChange:a},"Email me when a task is done"),t(je,{checked:n,onChange:r},"Show finished tasks"))},qd=()=>{let[e,a]=k("overview"),[n]=k(qr),[r]=k(()=>Gr(4)),[o]=k(()=>wn(3)),s=r.filter(i=>!i.done).length;return t(Ca,{side:"right",size:"lg",value:e,onChange:a,label:"Project views",tabs:[{id:"overview",label:"Overview",icon:"main",subtitle:n.name},{id:"tasks",label:"Tasks",icon:"check",subtitle:`${r.length-s} of ${r.length} done`,count:s},{id:"people",label:"People",icon:"user",subtitle:`${o.length} members`},{id:"settings",label:"Settings",icon:"settings",subtitle:"For this project only"}]},e==="overview"&&t("div",{className:"space-y-3"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ue,{label:"Owner",value:n.owner,mono:!1}),t(ue,{label:"Project ID",value:n.id}),t(ue,{label:"Office",value:n.city,mono:!1}),t(ue,{label:"Started",value:n.created,mono:!1})),t("div",null,t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1"},t("span",null,"Progress"),t("span",null,Math.round(n.progress*100),"%")),t(yt,{value:n.progress}))),e==="tasks"&&t("div",{className:"space-y-2"},r.map(i=>t(aa,{key:i.title},t("div",{className:"min-w-0"},t("div",{className:"font-medium text-gray-900 dark:text-white truncate"},i.title),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.owner)),t(ye,{status:i.status,label:i.statusLabel})))),e==="people"&&t("div",{className:"space-y-2"},o.map(i=>t(aa,{key:i.name},t("div",null,t("div",{className:"font-medium text-gray-900 dark:text-white"},i.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},i.role)),t(ye,{status:i.status,label:i.statusLabel})))),e==="settings"&&t(Vd,null))},Gd={summary:[{id:"today",label:"Today",icon:"clock",subtitle:"Since midnight"},{id:"week",label:"This week",icon:"calendar",subtitle:"Since Monday"}],activity:[{id:"all",label:"Everything",icon:"list",subtitle:"Every change, newest first"},{id:"mine",label:"Mine",icon:"user",subtitle:"What you changed"},{id:"comments",label:"Comments",icon:"edit",subtitle:"Notes left on tasks",count:4}],files:[{id:"recent",label:"Recent",icon:"history",subtitle:"Opened this month"},{id:"shared",label:"Shared",icon:"link",subtitle:"Shared outside the team"}],settings:[{id:"general",label:"General",icon:"settings",subtitle:"Name, owner and dates"},{id:"members",label:"Members",icon:"user",subtitle:"Who can see and change it"},{id:"archive",label:"Archive",icon:"package",subtitle:"Put the project away"}]},Kd=()=>{let[e,a]=k("activity"),[n,r]=k({summary:"today",activity:"all",files:"recent",settings:"general"}),[o]=k(()=>Yr(4)),[s]=k(()=>J(3,30)),i=Gd[e],l=i.find(c=>c.id===n[e])||i[0];return t("div",{className:"space-y-4"},t(un,{value:e,onChange:a,items:[{id:"summary",label:"Summary",icon:"main"},{id:"activity",label:"Activity",icon:"activity"},{id:"files",label:"Files",icon:"file",count:s},{id:"settings",label:"Settings",icon:"settings"}]}),t(Ca,{side:"left",value:l.id,onChange:c=>r({...n,[e]:c}),tabs:i,label:"Subtabs"},t("ul",{className:"space-y-3"},o.map((c,d)=>t("li",{key:d,className:"flex items-start gap-3"},t("span",{className:"mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm text-gray-900 dark:text-white"},c.who," ",c.text),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},c.ago," \xB7 ",l.label)))))))},vo=({children:e})=>t("div",{className:"text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500"},e),Yd=()=>{let[e,a]=k("all");return t("div",{className:"space-y-6"},t(qe,{icon:"addons",title:"Buttons & badges",subtitle:"The small pieces every page is built from"}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(ta,{title:"Button",subtitle:"Seven looks, four sizes, an icon beside the word or alone",icon:"zap"},t("div",{className:"space-y-4"},t("div",{className:"flex flex-wrap gap-2"},t(z,{icon:"check"},"Primary"),t(z,{variant:"secondary",icon:"edit"},"Secondary"),t(z,{variant:"outline",icon:"plus"},"Outline"),t(z,{variant:"ghost",icon:"more"},"Ghost"),t(z,{variant:"success",icon:"success"},"Success"),t(z,{variant:"warning",icon:"warning"},"Warning"),t(z,{variant:"danger",icon:"trash"},"Danger")),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{size:"xs",icon:"plus"},"Extra small"),t(z,{size:"sm",icon:"plus"},"Small"),t(z,{size:"md",icon:"plus"},"Medium"),t(z,{size:"lg",icon:"plus"},"Large")),t("div",{className:"flex flex-wrap items-center gap-2"},t(z,{icon:"download"},"Download"),t(z,{variant:"outline",icon:"refresh",spin:!0},"Refreshing"),t(z,{variant:"secondary",icon:"gear",iconOnly:!0},"Settings"),t(z,{variant:"danger",icon:"trash",iconOnly:!0},"Delete"),t(z,{disabled:!0,icon:"ban"},"Disabled")))),t(ta,{title:"StatusBadge",subtitle:"A word that says how something is",icon:"tag"},t("div",{className:"flex flex-wrap gap-2"},t(ye,{status:"success",label:"Done"}),t(ye,{status:"warning",label:"Waiting"}),t(ye,{status:"error",label:"Overdue"}),t(ye,{status:"info",label:`v${Wr()}`}),t(ye,{label:"Archived"}))),t(ta,{title:"Chips",subtitle:"Figures as badges; one thing's figures joined in one pill",icon:"tag"},t("div",{className:"space-y-3"},t(it,{items:[{label:`${J(3,9)} online`,status:"success"},{label:`${J(1,3)} away`,status:"warning"},{label:`${J(1,4)} offline`},{label:"Admin",tone:"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300"}]}),t("div",{className:"flex flex-wrap items-center gap-2"},t(it,{joined:!0,items:[{label:`${J(4,30)} GB free`,status:"success"},{label:"50 GB in all"}]}),t(it,{joined:!0,items:[{label:`${(Ie()*9+1).toFixed(1)} MB/s`,icon:"arrowUp",flip:!0,status:"info",title:"Download"},{label:`${J(80,900)} KB/s`,icon:"arrowUp",status:"info",title:"Upload"}]}),t(it,{joined:!0,items:[{label:"USB"},{label:"xhci_hcd",mono:!0}]})))),t(ta,{title:"Ring",subtitle:"A share of a whole, as a dial",icon:"gauge"},t("div",{className:"flex flex-wrap items-start gap-6"},t(Re,{label:"Storage",pct:J(20,60)}),t(Re,{label:"Budget",pct:J(72,88)}),t(Re,{label:"Seats",pct:J(91,99)}),t(Re,{label:"Not measured",pct:null}),t(Re,{label:"Cores given",pct:J(110,160),tone:"text-blue-500",sub:"of 16",size:64}))),t(ta,{title:"Segmented",subtitle:"Pick one view out of a few",icon:"fader"},t(Ge,{value:e,onChange:a,items:[{id:"all",label:"All",count:J(20,90)},{id:"open",label:"Open",count:J(3,20)},{id:"done",label:"Done",count:J(3,20)},{id:"hidden",label:"Hidden",disabled:!0}]})),t(ta,{title:"IconTile and InfoTile",subtitle:"An icon in a box; one fact in a box",icon:"info"},t("div",{className:"flex items-center gap-3 mb-3"},t(Te,{icon:"user"}),t(Te,{icon:"success",tone:"text-green-600"}),t(Te,{icon:"warning",tone:"text-amber-500"}),t(Te,{icon:"spinner",tone:"text-blue-600",spin:!0})),t("div",{className:"grid gap-3 sm:grid-cols-3"},t(ue,{label:"Order",value:vn("ORD")}),t(ue,{label:"Customer",value:Ke(),mono:!1}),t(ue,{label:"City",value:Hr(),mono:!1})))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t("div",{className:"space-y-2"},t(vo,null,"SideTabs on the left, with a count"),t(Wd,null)),t("div",{className:"space-y-2"},t(vo,null,"Large SideTabs on the right, the names down the tabs"),t(qd,null))),t("div",{className:"space-y-2"},t(vo,null,"PageTabs, with SideTabs as their subtabs"),t(Kd,null)))},Jd=()=>{let[e,a]=k(()=>ti(4)),[n,r]=k(Ke),[o,s]=k(!0),[i]=k(()=>wn(4)),[l,c]=k(()=>[0,2]),[d,p]=k("mentions"),[m,u]=lr(),[b,f]=k("08:30"),[h,v]=k(""),[M,C]=k(45),[W,L]=k(2.4),[S,R]=k("normal"),[A,U]=k("15");return B(()=>{if(te.get("open")!=="time")return;let j=setTimeout(()=>document.querySelector('button[aria-label="Starts at"]')?.click(),50);return()=>clearTimeout(j)},[]),t("div",{className:"space-y-6"},t(qe,{icon:"settings",title:"Forms & settings",subtitle:"Fields, switches and values to copy",warning:"Changes here apply as soon as you flip them."}),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(oe,{title:"Fields",subtitle:"inputClass, labelClass and hintClass",icon:"edit"},t("div",{className:"space-y-3"},t("div",null,t("label",{className:ge},"Display name"),t("input",{className:_e,value:n,onInput:j=>r(j.currentTarget.value)}),t("p",{className:et},"This is how others see you.")),t("div",null,t("label",{className:ge},"Reminder"),t("select",{className:_e},t("option",null,"Every day at 09:00"),t("option",null,"Every Monday"),t("option",null,"Never"))),t("label",{className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"},t("input",{type:"checkbox",checked:!0})," Send me an email when a task is done"),m&&t(qt,{tone:"error"},m.text),t("div",{className:"flex justify-end gap-2 pt-1"},t(z,{variant:"secondary",icon:"close",onClick:()=>u("")},"Cancel"),t(z,{icon:"check",onClick:()=>u(n.trim()?"Saved.":{ok:!1,text:"A display name is needed."})},"Save")))),t(oe,{title:"TimePicker",subtitle:"A time of day on two wheels to spin",icon:"clock"},t("div",{className:"grid gap-3 sm:grid-cols-2"},t("div",null,t("label",{className:ge},"Starts at"),t(bn,{value:b,onChange:f,label:"Starts at"}),t("p",{className:et},"In steps of 5 minutes.")),t("div",null,t("label",{className:ge},"Ends at"),t(bn,{value:h,onChange:v,step:15,start:"17:00",label:"Ends at"}),t("p",{className:et},"In steps of 15 minutes, starting at 17:00.")))),t(oe,{title:"ToggleSwitch",subtitle:"On or off, applied at once",icon:"power"},t("div",{className:"space-y-1"},e.map((j,D)=>t("div",{key:j.name,className:"flex items-center justify-between gap-3 py-1.5"},t("div",null,t("div",{className:"text-sm font-medium text-gray-900 dark:text-white"},j.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},j.hint)),t(je,{label:j.name,checked:j.on,onChange:K=>a(e.map((F,O)=>O===D?{...F,on:K}:F))}))),t("div",{className:"flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"},t(je,{checked:o,onChange:s},"Compact rows"),t(je,{size:"sm",checked:!o,onChange:j=>s(!j)},"Small, for a toolbar")))),t(oe,{title:"Slider and StepSlider",subtitle:"A value in a range; one of a few fixed points",icon:"fader"},t("div",{className:"space-y-4"},t("div",null,t("label",{className:ge},"Volume"),t(Ma,{value:M,onInput:C,format:j=>`${j} %`,"aria-label":"Volume"})),t("div",null,t("label",{className:ge},"Highest clock"),t(Ma,{value:W,min:.8,max:5.2,step:.1,onInput:L,format:j=>`${j.toFixed(1)} GHz`,ends:!0,"aria-label":"Highest clock"}),t("p",{className:et},"With ends: the lowest and highest value under the track.")),t("div",null,t("label",{className:ge},"Notify me from"),t(pn,{"aria-label":"Notify me from",value:S,onChange:R,items:[{id:"info",label:"Info"},{id:"normal",label:"Normal"},{id:"warning",label:"Warning"},{id:"error",label:"Error"}]})),t("div",{className:"flex items-start gap-3"},t("div",{className:"w-40 shrink-0"},t("label",{className:ge},"Lock name"),t("input",{className:_e,value:"Desk",readOnly:!0})),t("div",{className:"flex-1 min-w-0"},t("label",{className:ge},"Lock after (minutes)"),t(pn,{"aria-label":"Lock after",value:A,onChange:U,items:["1","5","10","15","30","60","120"].map(j=>({id:j,label:`${j} min`}))}))),t("p",{className:et},"Up to five points every name is under the track; with more, or when the names would run into each other, only the chosen one beside it. The track sits on the line of a field beside it."))),t(oe,{title:"Checkboxes and radios",subtitle:"Picking from a list; one choice of a few",icon:"check"},t("div",{className:"grid gap-4 sm:grid-cols-2"},t("div",null,t("div",{className:ge},"Who can edit"),t("div",{className:"space-y-1.5 mt-1"},i.map((j,D)=>t("label",{key:j.name,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"checkbox",checked:l.includes(D),onChange:K=>c(K.currentTarget.checked?[...l,D]:l.filter(F=>F!==D))}),j.name)),t("label",{className:"flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"},t("input",{type:"checkbox",disabled:!0,checked:!0})," Owners, always"))),t("div",null,t("div",{className:ge},"Notify me about"),t("div",{className:"space-y-1.5 mt-1"},[["all","Everything"],["mentions","Mentions only"],["none","Nothing"]].map(([j,D])=>t("label",{key:j,className:"flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"},t("input",{type:"radio",name:"notify",checked:d===j,onChange:()=>p(j)}),D)))))),t(oe,{title:"CopyField",subtitle:"Click the value to copy it",icon:"copy",className:"xl:col-span-2"},t("div",{className:"space-y-2"},t(gn,{label:"Share link:",value:`https://example.com/share/${Vr().slice(0,10)}`}),t(gn,{label:"Sample key:",value:Vr()})))))},Xd=["Design","Finance","Marketing","Archive"],Zd=(e,a,n)=>[{label:"Open",icon:"external",onClick:()=>de(`Opened ${e.name}.`,"info")},{label:"Starred",checked:a.includes(e.name),onClick:()=>n(a.includes(e.name)?a.filter(r=>r!==e.name):[...a,e.name])},{label:"Move to",icon:"swap",items:Xd.map(r=>({label:r,onClick:()=>de(`Moved ${e.name} to ${r}.`)}))},{label:"Copy link",icon:"link",onClick:()=>de("Link copied.")},"separator",{label:"Delete",icon:"trash",danger:!0,onClick:()=>de(`${e.name} was deleted.`)}],Qd=()=>{let[e]=k(ai);return B(()=>{let a=te.get("media");if(!a)return;let n=e.findIndex(r=>r.kind===a);n>=0&&tn(e,n)},[]),t(oe,{title:"Pictures & music",subtitle:"Click one to open it",icon:"image"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-4 xl:grid-cols-8"},e.map((a,n)=>t("button",{key:a.name,type:"button",onClick:()=>tn(e,n),className:`${Le} group overflow-hidden text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`},a.kind==="image"?t("img",{src:a.url,alt:"",className:"aspect-[4/3] w-full object-cover group-hover:opacity-90 transition-opacity"}):t("span",{className:"aspect-[4/3] w-full flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400"},t(T,{icon:"music",size:28})),t("span",{className:"block px-2 py-1.5 text-xs text-gray-700 dark:text-gray-300 truncate"},a.name)))))},eu=()=>{let[e]=k(()=>$a(7)),[a,n]=k([]),[r,o]=k(te.get("media")?"media":"files");return B(()=>{if(te.get("rowmenu")!=="1")return;let s=setTimeout(()=>document.querySelectorAll("td button[aria-haspopup]")[2]?.click(),50);return()=>clearTimeout(s)},[]),t("div",{className:"space-y-6"},t(qe,{icon:"list",title:"Tables & lists",subtitle:"Rows of things, with a quiet header",tabs:t(un,{value:r,onChange:o,items:[{id:"files",label:"Files",icon:"file",count:e.length},{id:"media",label:"Pictures & music",icon:"image"}]})}),r==="media"?t(Qd,null):t(oe,{title:"Files",subtitle:`${e.length} files`,icon:"file",actions:t(z,{variant:"outline",size:"xs",icon:"upload"},"Upload")},t("table",{className:"data-table w-full text-sm"},t("thead",null,t("tr",null,t("th",null,"Name"),t("th",null,"Type"),t("th",{className:"text-right"},"Size"),t("th",null,"Owner"),t("th",null,"Modified"),t("th",null,"Status"),t("th",null))),t("tbody",null,e.map(s=>t("tr",{key:s.name},t("td",{className:"font-medium text-gray-900 dark:text-white"},s.name,a.includes(s.name)&&t("span",{className:"ml-1.5 text-amber-500",title:"Starred"},"\u2605")),t("td",{className:"text-gray-600 dark:text-gray-300"},s.type),t("td",{className:"text-right tabular-nums"},s.size),t("td",{className:"text-gray-600 dark:text-gray-300"},s.owner),t("td",{className:"text-gray-600 dark:text-gray-300 whitespace-nowrap"},s.modified),t("td",null,t(ye,{status:s.status,label:s.statusLabel})),t("td",{className:"text-right"},t(dn,{items:Zd(s,a,n),label:`Actions for ${s.name}`,className:"inline-block"}))))))),t("div",{className:"grid gap-6 xl:grid-cols-2"},t(oe,{title:"Loading",subtitle:"While something is on its way",icon:"spinner"},t(Lr,{message:"Loading files\u2026",size:10,className:"py-6"})),t(oe,{title:"Empty",subtitle:"When there is nothing to show",icon:"package"},t(hn,{icon:"file"},"No files in this folder yet."))))},yo=[{label:"Open",icon:"external"},{label:"Rename",icon:"edit"},{label:"Duplicate",icon:"copy"},{label:"Pinned",checked:!0},{label:"Move to",icon:"swap",items:[{label:"Design",icon:"layers"},{label:"Marketing",icon:"layers"},{label:"Finance",icon:"layers"}]},{label:"Share link",icon:"link"},{label:"Archive",icon:"package"},"separator",{label:"Delete",icon:"trash",danger:!0}],tu=({p:e,startOpen:a,onContextMenu:n})=>{let r=V(null);return B(()=>{if(!a)return;let o=setTimeout(()=>{r.current?.querySelector("button[aria-haspopup]")?.click(),te.get("sub")==="1"&&setTimeout(()=>{[...document.querySelectorAll("[role=menu] button")].find(i=>i.textContent.trim()==="Move to")?.click()},50)},50);return()=>clearTimeout(o)},[]),t(oe,{onContextMenu:n},t("div",{className:"flex items-start justify-between gap-3",ref:r},t("div",{className:"flex items-center gap-3 min-w-0"},t(Te,{icon:"layers"}),t("div",{className:"min-w-0"},t("div",{className:"text-sm font-semibold text-gray-900 dark:text-white truncate"},e.name),t("div",{className:"text-xs text-gray-500 dark:text-gray-400"},e.owner," \xB7 ",e.members," members"))),t(dn,{items:yo,label:`Actions for ${e.name}`})),t("div",{className:"mt-4 space-y-1.5"},t("div",{className:"flex justify-between text-xs text-gray-500 dark:text-gray-400"},t("span",null,e.done," of ",e.total," tasks"),t("span",null,"due ",e.due)),t(yt,{value:e.done/e.total})),t("div",{className:"mt-3"},t(ye,{status:e.status,label:e.statusLabel})))},au=[{label:"New project",icon:"plus"},{label:"Import",icon:"upload"},"separator",{label:"Refresh",icon:"refresh"},{label:"Sort by name",icon:"list",disabled:!0,title:"Already sorted by name"}],nu=()=>{let[e]=k(()=>ei(6)),[a,n]=k(()=>te.get("ctx")==="1"?{x:780,y:392,title:e[4].name,items:yo}:null),r=(s,i)=>{s.preventDefault(),s.stopPropagation(),n({x:s.clientX,y:s.clientY,title:i.name,items:yo})};return t("div",{className:"space-y-6 min-h-full",onContextMenu:s=>{s.target.closest&&s.target.closest('[role="dialog"]')||(s.preventDefault(),n({x:s.clientX,y:s.clientY,items:au}))}},t(qe,{icon:"menu",title:"Menus",subtitle:"A card's ... menu, and a right-click on a card or anywhere on the page"}),t("div",{className:"grid gap-4 sm:grid-cols-2 xl:grid-cols-3"},e.map((s,i)=>t(tu,{key:s.name,p:s,startOpen:i===1&&te.get("menu")==="1",onContextMenu:l=>r(l,s)}))),t(vt,{menu:a,onClose:()=>n(null)}))},ru=()=>{let[e,a]=k(te.get("widget")==="1"),[n,r]=k(null);return zr(async()=>{e&&r(o=>Kr(o))},2e3,e,e),t(Pr,{title:"Host",open:e,onOpenChange:a,loading:!n,badge:n&&{text:`${n.temp}\xB0C`,title:"CPU package"},rings:n?[{label:"CPU",pct:n.cpu},{label:"Memory",pct:n.memory},{label:"Storage",pct:n.storage}]:[],rates:n?[{label:"Network",items:[{key:"\u2193",value:n.rx,tone:"bg-blue-500"},{key:"\u2191",value:n.tx,tone:"bg-violet-500"}]},{label:"Disk",items:[{key:"Read",value:n.read,tone:"bg-green-500"},{key:"Write",value:n.write,tone:"bg-amber-500"}]}]:[],bars:n?n.volumes.map(o=>({label:o.name,pct:o.pct,detail:`${Or(o.free)} free`})):[]})},ou=e=>{let a=Date.now();return async()=>{let n=Date.now()-a;return n<3e3||e!=="shutdown"&&n>9e3}},su=({initial:e})=>{let[a,n]=k(e),[r,o]=k(()=>te.get("restart")?te.get("restart"):null),[s,i]=k(["info","success","warning","error"]),l=`Project ${Ur()}`,c=$a(1)[0].name,[d]=k(()=>$a(9).concat($a(9)).map((m,u)=>`${u+1}. ${m.name}`));B(()=>{if(te.get("toast")!=="1")return;let m=setTimeout(()=>de(`${c} was uploaded.`),100);return()=>clearTimeout(m)},[]);let p={info:`${Ke()} invited you to ${l}.`,success:`${c} was uploaded.`,warning:`${J(2,6)} tasks are due tomorrow.`,error:"The file could not be saved. Please try again."};return t("div",{className:"space-y-6"},t(qe,{icon:"notifications",title:"Dialogs & messages",subtitle:"Things that ask, confirm or tell"}),t(oe,{title:"Modal",subtitle:"A dialog over the page",icon:"monitor"},t("div",{className:"flex flex-wrap gap-2"},t(z,{variant:"secondary",icon:"expand",onClick:()=>n("info")},"Open a dialog"),t(z,{variant:"danger",icon:"trash",onClick:()=>n("confirm")},"Ask to confirm"),t(z,{variant:"success",icon:"success",onClick:()=>n("success")},"Show success"),t(z,{variant:"secondary",icon:"list",onClick:()=>n("list")},"A dialog with a list"))),t(oe,{title:"Toast",subtitle:"A short confirmation at the bottom middle, for three seconds",icon:"check"},t("div",{className:"flex flex-wrap gap-2"},t(z,{icon:"check",onClick:()=>de("Saved.")},"Save"),t(z,{variant:"secondary",icon:"info",onClick:()=>de(`${J(2,9)} files synced.`,"info")},"A neutral note"))),t(oe,{title:"RestartScreen",subtitle:"What the page shows while the server restarts or shuts down",icon:"power"},t("div",{className:"flex flex-wrap gap-2"},t(z,{variant:"secondary",icon:"refresh",onClick:()=>n("restart")},"Restart the server"),t(z,{variant:"danger",icon:"power",onClick:()=>n("shutdown")},"Shut down"))),t(oe,{title:"Notice",subtitle:"A message in a tinted box; can be closed",icon:"info"},t("div",{className:"space-y-2"},s.map(m=>t(qt,{key:m,tone:m,onClose:()=>i(s.filter(u=>u!==m))},p[m])),!s.length&&t(z,{variant:"secondary",size:"xs",icon:"refresh",onClick:()=>i(["info","success","warning","error"])},"Show them again"))),t(oe,{title:"Status corner",subtitle:"A thing's state in the upper-left corner of its card or tile",icon:"info",state:"ok"},t("div",{className:"grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"},t(ue,{label:'state="ok"',value:"Running",mono:!1,state:"ok"}),t(ue,{label:'state="warn"',value:"Paused",mono:!1,state:"warn"}),t(ue,{label:'state="error"',value:"Failed",mono:!1,state:"error"}),t(ue,{label:'state="busy"',value:"Starting",mono:!1,state:"busy"}),t(ue,{label:'state="stop"',value:"Stopped",mono:!1,state:"stop"}),t(ue,{label:"no state",value:"A reading that is fine",mono:!1}))),t(Ae,{isOpen:a==="info",onClose:()=>n(null),title:l},t("div",{className:"grid gap-3 sm:grid-cols-2"},t(ue,{label:"Owner",value:Ke(),mono:!1}),t(ue,{label:"Project ID",value:vn("PRJ",4)}))),t(Ae,{isOpen:a==="confirm",onClose:()=>n(null),title:"Delete this file?",size:"sm",onConfirm:()=>n("success"),confirmLabel:"Delete",confirmVariant:"danger",confirmIcon:"trash",message:`${c} will be removed from ${l} for good. Copies other people downloaded are not touched.`}),t(Ae,{isOpen:a==="list",onClose:()=>n(null),title:"Pick a file",onConfirm:()=>{n(null),de("File attached.")},confirmLabel:"Attach",confirmIcon:"link"},t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3"},"Files in ",l,":"),t("div",{className:"max-h-64 overflow-y-auto space-y-1 pr-1"},d.map(m=>t("label",{key:m,className:`${Le} flex items-center gap-2 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 cursor-pointer`},t("input",{type:"radio",name:"pick"})," ",m)))),t(Ae,{isOpen:a==="restart"||a==="shutdown",onClose:()=>n(null),title:a==="shutdown"?"Shut down the server?":"Restart the server?",size:"sm",onConfirm:()=>{o(a),n(null)},confirmLabel:a==="shutdown"?"Shut down":"Restart",confirmIcon:a==="shutdown"?"power":"refresh",confirmVariant:a==="shutdown"?"danger":"primary",message:"Everyone using it is signed out, and running jobs stop."}),r&&t(Cr,{kind:r,check:ou(r),onBack:()=>{o(null),de("The server is back.")}}),t(Ae,{isOpen:a==="success",onClose:()=>n(null),type:"success",title:"Done",message:"The file was deleted."}))},iu=()=>t("div",{className:"space-y-6"},t(qe,{icon:"layers",title:"Icons",subtitle:`${Object.keys(Qe).length} line icons, by name: <Icon icon="refresh" />`}),t(oe,null,t("div",{className:"grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2"},Object.keys(Qe).map(e=>t("div",{key:e,className:`${Le} flex flex-col items-center gap-1.5 py-3 px-1`},t(T,{icon:e,size:20,className:"text-gray-700 dark:text-gray-200"}),t("span",{className:"text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-full"},e)))))),lu=()=>t("div",{className:"space-y-6"},t(qe,{icon:"about",title:"About",subtitle:"Who makes One UI"}),t(oe,null,t("div",{className:"flex items-center gap-5"},t("span",{className:"w-16 h-16 shrink-0 rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-2xl font-bold"},"1"),t("div",null,t("h2",{className:"text-xl font-bold text-gray-900 dark:text-white leading-tight"},"One UI"),t("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1"},"A UI to rule them all.")))),t(oe,{title:"Credits",subtitle:"Required wherever One UI is used",icon:"heart"},t(xt,null))),cu={name:"Alex Morgan",tag:"Admin",subtitle:"alex@example.com",extra:t("div",{className:"grid gap-1"},t("div",{className:"flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-300"},t("span",null,"Storage"),t("span",{className:"tabular-nums text-gray-500 dark:text-gray-400"},"17 GB of 50 GB")),t(yt,{value:.34,tone:"bg-blue-500"})),items:[{label:"My profile",icon:"user"},{label:"Change password",icon:"lock"},{label:"About One UI",icon:"info"},{label:"Sign out",icon:"logout",tone:"danger"}]},Ri=()=>{},du=()=>t(oe,null,t(hn,{icon:"hammer"},t("span",null,"The page builder fills the whole window."),t(z,{icon:"maximize",onClick:()=>Ri()},"Open the page builder"))),La={overview:Hd,components:Yd,forms:Jd,tables:eu,menus:nu,dialogs:su,icons:iu,builder:du,about:lu},uu=t("span",{className:"w-10 h-10 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center font-bold"},"1"),pu=t("span",{className:"w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center text-sm font-bold"},"1"),mu=e=>{let a=La[e];return a?t(a,null):null},gu=()=>{let e=Dr(),a=Rr(),n=Ir(),r=V(null);B(()=>{let d=(te.get("windows")||"").split(",").filter(m=>La[m]);if(!d.length)return;let p=setTimeout(()=>{d.forEach(m=>r.current?.(m))},50);return()=>clearTimeout(p)},[]),kr();let[o,s]=k(te.get("page")==="builder");Ri=()=>s(!0);let[i,l]=k(La[te.get("page")]&&te.get("page")!=="builder"?te.get("page"):"overview"),c=La[i];return B(()=>{let d=te.get("open"),p=d==="account"||d==="look"?"Account":d==="pages"?"Open the menu":null;if(d==="launcher"){let u=setTimeout(()=>document.querySelector('header.oui-bar button[title="Apps"]')?.click(),150);return()=>clearTimeout(u)}if(!p)return;let m=setTimeout(()=>{document.querySelector(`button[aria-label="${p}"]`)?.click(),d==="look"&&setTimeout(()=>[...document.querySelectorAll("[role=menu] button")].find(u=>u.textContent.trim()==="Appearance")?.click(),50)},50);return()=>clearTimeout(m)},[]),o?t(Di,{theme:e,onExit:()=>s(!1)}):t(Nr,{logo:uu,title:"One UI",subtitle:`A UI to rule them all \xB7 demo seed ${Br}`,theme:e,wallpaper:a,layout:n,renderPage:mu,desktop:{logo:pu,openRef:r,initialApp:te.has("windows")?null:i},account:te.get("account")==="0"?void 0:cu,nav:Bd,active:i,onSelect:d=>{d==="builder"&&n.current!=="desktop"?s(!0):La[d]&&l(d)}},t(c,{initial:te.get("modal")}),te.get("widget")!=="0"&&t(ru,null))};pt(t(gu,null),document.getElementById("app"));})();
