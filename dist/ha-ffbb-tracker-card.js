var Qe=globalThis,et=Qe.ShadowRoot&&(Qe.ShadyCSS===void 0||Qe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ct=Symbol(),Mo=new WeakMap,Ee=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==Ct)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(et&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=Mo.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&Mo.set(t,e))}return e}toString(){return this.cssText}},Io=o=>new Ee(typeof o=="string"?o:o+"",void 0,Ct),oe=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((a,n,r)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[r+1],o[0]);return new Ee(t,o,Ct)},No=(o,e)=>{if(et)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),n=Qe.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=t.cssText,o.appendChild(a)}},Et=et?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return Io(t)})(o):o;var{is:on,defineProperty:an,getOwnPropertyDescriptor:nn,getOwnPropertyNames:rn,getOwnPropertySymbols:sn,getPrototypeOf:ln}=Object,X=globalThis,Oo=X.trustedTypes,cn=Oo?Oo.emptyScript:"",dn=X.reactiveElementPolyfillSupport,Le=(o,e)=>o,Lt={toAttribute(o,e){switch(e){case Boolean:o=o?cn:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Ro=(o,e)=>!on(o,e),Do={attribute:!0,type:String,converter:Lt,reflect:!1,useDefault:!1,hasChanged:Ro};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),X.litPropertyMetadata??(X.litPropertyMetadata=new WeakMap);var j=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Do){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),n=this.getPropertyDescriptor(e,a,t);n!==void 0&&an(this.prototype,e,n)}}static getPropertyDescriptor(e,t,a){let{get:n,set:r}=nn(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:n,set(s){let l=n?.call(this);r?.call(this,s),this.requestUpdate(e,l,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Do}static _$Ei(){if(this.hasOwnProperty(Le("elementProperties")))return;let e=ln(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Le("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Le("properties"))){let t=this.properties,a=[...rn(t),...sn(t)];for(let n of a)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,n]of t)this.elementProperties.set(a,n)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let n=this._$Eu(t,a);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let n of a)t.unshift(Et(n))}else e!==void 0&&t.push(Et(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return No(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,a);if(n!==void 0&&a.reflect===!0){let r=(a.converter?.toAttribute!==void 0?a.converter:Lt).toAttribute(t,a.type);this._$Em=e,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(e,t){let a=this.constructor,n=a._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let r=a.getPropertyOptions(n),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Lt;this._$Em=n;let l=s.fromAttribute(t,r.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(e,t,a,n=!1,r){if(e!==void 0){let s=this.constructor;if(n===!1&&(r=this[e]),a??(a=s.getPropertyOptions(e)),!((a.hasChanged??Ro)(r,t)||a.useDefault&&a.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:n,wrapped:r},s){a&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[n,r]of a){let{wrapped:s}=r,l=this[n];s!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,r,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[Le("elementProperties")]=new Map,j[Le("finalized")]=new Map,dn?.({ReactiveElement:j}),(X.reactiveElementVersions??(X.reactiveElementVersions=[])).push("2.1.2");var Me=globalThis,Po=o=>o,tt=Me.trustedTypes,zo=tt?tt.createPolicy("lit-html",{createHTML:o=>o}):void 0,jo="$lit$",Z=`lit$${Math.random().toFixed(9).slice(2)}$`,qo="?"+Z,pn=`<${qo}>`,re=document,Ie=()=>re.createComment(""),Ne=o=>o===null||typeof o!="object"&&typeof o!="function",Rt=Array.isArray,hn=o=>Rt(o)||typeof o?.[Symbol.iterator]=="function",Tt=`[ 	
\f\r]`,Te=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fo=/-->/g,Bo=/>/g,ae=RegExp(`>|${Tt}(?:([^\\s"'>=/]+)(${Tt}*=${Tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Uo=/'/g,Ho=/"/g,Go=/^(?:script|style|textarea|title)$/i,Pt=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),d=Pt(1),Kn=Pt(2),Yn=Pt(3),se=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Vo=new WeakMap,ne=re.createTreeWalker(re,129);function Wo(o,e){if(!Rt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return zo!==void 0?zo.createHTML(e):e}var un=(o,e)=>{let t=o.length-1,a=[],n,r=e===2?"<svg>":e===3?"<math>":"",s=Te;for(let l=0;l<t;l++){let i=o[l],h,u,p=-1,g=0;for(;g<i.length&&(s.lastIndex=g,u=s.exec(i),u!==null);)g=s.lastIndex,s===Te?u[1]==="!--"?s=Fo:u[1]!==void 0?s=Bo:u[2]!==void 0?(Go.test(u[2])&&(n=RegExp("</"+u[2],"g")),s=ae):u[3]!==void 0&&(s=ae):s===ae?u[0]===">"?(s=n??Te,p=-1):u[1]===void 0?p=-2:(p=s.lastIndex-u[2].length,h=u[1],s=u[3]===void 0?ae:u[3]==='"'?Ho:Uo):s===Ho||s===Uo?s=ae:s===Fo||s===Bo?s=Te:(s=ae,n=void 0);let c=s===ae&&o[l+1].startsWith("/>")?" ":"";r+=s===Te?i+pn:p>=0?(a.push(h),i.slice(0,p)+jo+i.slice(p)+Z+c):i+Z+(p===-2?l:c)}return[Wo(o,r+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},Oe=class o{constructor({strings:e,_$litType$:t},a){let n;this.parts=[];let r=0,s=0,l=e.length-1,i=this.parts,[h,u]=un(e,t);if(this.el=o.createElement(h,a),ne.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=ne.nextNode())!==null&&i.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(jo)){let g=u[s++],c=n.getAttribute(p).split(Z),m=/([.?@])?(.*)/.exec(g);i.push({type:1,index:r,name:m[2],strings:c,ctor:m[1]==="."?It:m[1]==="?"?Nt:m[1]==="@"?Ot:ue}),n.removeAttribute(p)}else p.startsWith(Z)&&(i.push({type:6,index:r}),n.removeAttribute(p));if(Go.test(n.tagName)){let p=n.textContent.split(Z),g=p.length-1;if(g>0){n.textContent=tt?tt.emptyScript:"";for(let c=0;c<g;c++)n.append(p[c],Ie()),ne.nextNode(),i.push({type:2,index:++r});n.append(p[g],Ie())}}}else if(n.nodeType===8)if(n.data===qo)i.push({type:2,index:r});else{let p=-1;for(;(p=n.data.indexOf(Z,p+1))!==-1;)i.push({type:7,index:r}),p+=Z.length-1}r++}}static createElement(e,t){let a=re.createElement("template");return a.innerHTML=e,a}};function he(o,e,t=o,a){if(e===se)return e;let n=a!==void 0?t._$Co?.[a]:t._$Cl,r=Ne(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(o),n._$AT(o,t,a)),a!==void 0?(t._$Co??(t._$Co=[]))[a]=n:t._$Cl=n),n!==void 0&&(e=he(o,n._$AS(o,e.values),n,a)),e}var Mt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,n=(e?.creationScope??re).importNode(t,!0);ne.currentNode=n;let r=ne.nextNode(),s=0,l=0,i=a[0];for(;i!==void 0;){if(s===i.index){let h;i.type===2?h=new De(r,r.nextSibling,this,e):i.type===1?h=new i.ctor(r,i.name,i.strings,this,e):i.type===6&&(h=new Dt(r,this,e)),this._$AV.push(h),i=a[++l]}s!==i?.index&&(r=ne.nextNode(),s++)}return ne.currentNode=re,n}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},De=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,n){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=he(this,e,t),Ne(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==se&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):hn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&Ne(this._$AH)?this._$AA.nextSibling.data=e:this.T(re.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:a}=e,n=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=Oe.createElement(Wo(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===n)this._$AH.p(t);else{let r=new Mt(n,this),s=r.u(this.options);r.p(t),this.T(s),this._$AH=r}}_$AC(e){let t=Vo.get(e.strings);return t===void 0&&Vo.set(e.strings,t=new Oe(e)),t}k(e){Rt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,n=0;for(let r of e)n===t.length?t.push(a=new o(this.O(Ie()),this.O(Ie()),this,this.options)):a=t[n],a._$AI(r),n++;n<t.length&&(this._$AR(a&&a._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=Po(e).nextSibling;Po(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ue=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,n,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=f}_$AI(e,t=this,a,n){let r=this.strings,s=!1;if(r===void 0)e=he(this,e,t,0),s=!Ne(e)||e!==this._$AH&&e!==se,s&&(this._$AH=e);else{let l=e,i,h;for(e=r[0],i=0;i<r.length-1;i++)h=he(this,l[a+i],t,i),h===se&&(h=this._$AH[i]),s||(s=!Ne(h)||h!==this._$AH[i]),h===f?e=f:e!==f&&(e+=(h??"")+r[i+1]),this._$AH[i]=h}s&&!n&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},It=class extends ue{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}},Nt=class extends ue{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}},Ot=class extends ue{constructor(e,t,a,n,r){super(e,t,a,n,r),this.type=5}_$AI(e,t=this){if((e=he(this,e,t,0)??f)===se)return;let a=this._$AH,n=e===f&&a!==f||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,r=e!==f&&(a===f||n);n&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Dt=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){he(this,e)}};var fn=Me.litHtmlPolyfillSupport;fn?.(Oe,De),(Me.litHtmlVersions??(Me.litHtmlVersions=[])).push("3.3.3");var Ko=(o,e,t)=>{let a=t?.renderBefore??e,n=a._$litPart$;if(n===void 0){let r=t?.renderBefore??null;a._$litPart$=n=new De(e.insertBefore(Ie(),r),r,void 0,t??{})}return n._$AI(o),n};var Re=globalThis,V=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ko(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return se}};V._$litElement$=!0,V.finalized=!0,Re.litElementHydrateSupport?.({LitElement:V});var gn=Re.litElementPolyfillSupport;gn?.({LitElement:V});(Re.litElementVersions??(Re.litElementVersions=[])).push("4.2.2");var Pe="1.2.0";var ze={custom_team_name:"",logo_size:"medium",logo_click_action:"team_url",default_match_view:"auto",accent_color:"default",custom_accent_color:"",show_title:!0,title:"",icon:"mdi:basketball",show_header:!0,show_rank:!0,rank_badge_style:"outline",display_mode:"match",standings_title:"",standings_icon:"mdi:format-list-numbered",standings_popup_detailed:!1,show_form:!0,show_venue:!0,show_watermark:!0,show_calendar_logos:!0,show_standings_logos:!0,disable_external_links:!1};var Yo={nextOpponent:["prochain_match_adversaire","next_match_opponent"],nextDate:["prochain_match_date","next_match_date"],nextLocation:["prochain_match_lieu","next_match_location"],nextVenue:["prochain_match_terrain","next_match_venue","next_match_venue_type"],lastScore:["dernier_match_score","last_match_score"],lastOpponent:["dernier_match_adversaire","last_match_opponent"],lastResult:["dernier_match_resultat","last_match_result"],lastDate:["dernier_match_date","last_match_date"],poule:["poule","pool"],rank:["classement","rank"],rankEvolution:["classement_evolution","rank_evolution"],form:["forme_recente","recent_form","form"]},Jo={matchInProgress:["match_en_cours","match_in_progress"]},zt=["prochain_match","next_match","dernier_match","last_match","classement","rank","poule","pool","forme_recente","recent_form","form","game_day","jour_de_match","match_en_cours","match_in_progress","changement_de_phase_probable","phase_change_suspected"],dr=new RegExp(`^(sensor|binary_sensor)\\.([a-z0-9_]+?)_(${zt.join("|")})`),ot="ffbb_tracker",mn={nextOpponent:"next_match_opponent",nextDate:"next_match_date",nextLocation:"next_match_location",nextVenue:"next_match_venue_type",lastScore:"last_match_score",lastOpponent:"last_match_opponent",lastResult:"last_match_result",lastDate:"last_match_date",poule:"poule",rank:"rank",rankEvolution:"rank_evolution",form:"form",matchInProgress:"match_in_progress"},Xo=new Map(Object.entries(mn).map(([o,e])=>[e,o]));var _n=["win","loss","draw"],$="/local/community/ha-ffbb-tracker-card/brand/icon.png";function Ft(o){return typeof o=="string"?o:typeof o=="number"?String(o):""}function S(o){return typeof o=="number"&&Number.isFinite(o)?String(o):typeof o=="string"?o.trim():""}function st(o,e){let t=S(e);return!t||!Array.isArray(o)?null:o.find(a=>a&&S(a.engagement_id)===t)||null}var Zo={fr:{win:"V",loss:"D",draw:"N"},en:{win:"W",loss:"L",draw:"D"}};function Ut(o){let e=String(o??"").trim().toLowerCase();return e?e.replace(/_/g,"-").split("-")[0]:""}function Ht(o,e){let t=String(o??"").trim().toUpperCase();if(!t)return null;let a=Ut(e);if(a){let n=Zo[a]||Zo.en,r=Object.keys(n).find(s=>n[s]===t);if(r)return r}return t==="V"||t==="W"?"win":t==="L"?"loss":t==="N"?"draw":t==="D"?a?null:"loss":null}function na(o,e){return Ht(o,e)??"draw"}function at(o,e,t){let a=Ut(e);return!a||typeof o!="string"||!t?o:o.split("-").map(n=>{let r=Ht(n,a);return r&&t[r]||n}).join("-")}function nt(o,e,t){let a=Ut(e);if(!a||typeof o!="string"||!t)return o;let n=/^(\d+)\s*([A-Za-z])$/.exec(o.trim());if(!n)return o;let r=Ht(n[2],a);return r?`${n[1]}${t[r]||n[2]}`:o}function Vt(o,e=""){if(typeof o?.is_home=="boolean")return{isHomeMyTeam:o.is_home,isAwayMyTeam:!o.is_home};let t=S(e),a=S(o?.home_engagement_id),n=S(o?.away_engagement_id);return{isHomeMyTeam:!!t&&a===t,isAwayMyTeam:!!t&&n===t}}function Fe(o,e,t=null){if(!o||!e)return null;let a=yn(o,e),n=bn(o,e,t);if(!n||!a)return a;let r={};for(let s of Object.keys(a))r[s]=n[s]??a[s];return r}function ra(o){let e=o?.entities;if(!e||typeof e!="object")return"";let t=o?.states??{};return Object.keys(e).filter(a=>a.startsWith("sensor.")&&e[a]?.platform===ot&&!!t[a]).sort()[0]??""}function bn(o,e,t){let a=t?.[o];if(!t||!a?.device_id||a.platform&&a.platform!==ot)return null;let n={},r=!1;for(let[s,l]of Object.entries(t)){if(l?.device_id!==a.device_id||l.platform&&l.platform!==ot)continue;let i=Xo.get(l.translation_key);i&&e[s]&&(n[i]=e[s],r=!0)}return r?n:null}function xn(o,e,t){let a=r=>{for(let s of r)if(t[s])return t[s];return null},n={};for(let[r,s]of Object.entries(Yo))n[r]=a(s.map(l=>`${o}${l}`));for(let[r,s]of Object.entries(Jo))n[r]=a(s.map(l=>`${e}${l}`));return n}function yn(o,e){let t=o.slice(o.indexOf(".")+1),a=[];for(let s=1;s<t.length;s++)if(t[s]==="_"&&zt.some(l=>t.startsWith(l,s+1))){let l=t.slice(0,s);a.push([`sensor.${l}_`,`binary_sensor.${l}_`])}if(a.length===0){let s=t.lastIndexOf("_"),l=s>0?t.slice(0,s):t;a.push([`sensor.${l}_`,`binary_sensor.${l}_`])}let n=null,r=-1;for(let[s,l]of a){let i=xn(s,l,e),h=Object.values(i).filter(Boolean).length;h>r&&(n=i,r=h)}return n}function P(o){return/^exempt(?:[\s-]+\d+)?$/.test(String(o??"").trim().toLowerCase())}function vn(o,e){let t=st(e,o);return t?t.position??t.rank??null:null}function fe(o,e){if(o==null||o===""||typeof o=="boolean"||isNaN(Number(o)))return null;let t=parseInt(o,10);if(!Number.isFinite(t)||t<=0)return null;if(e==="fr")return t===1?"1er":`${t}e`;let a=t%10,n=t%100;return a===1&&n!==11?`${t}st`:a===2&&n!==12?`${t}nd`:a===3&&n!==13?`${t}rd`:`${t}th`}function jt(o,e){if(typeof o!="string")return null;let t=o.match(/^\s*(\d+)\s*-\s*(\d+)\s*$/);if(!t)return null;let[,a,n]=t;return e?{my:a,opponent:n,mineFirst:!0}:{my:n,opponent:a,mineFirst:!1}}function wn(o,e,t){let a=s=>/^\d+$/.test(String(s??"").trim())?Number(s):null,n=a(e?.team_score),r=a(e?.opponent_score);if(n===null||r===null){let s=typeof o=="string"?o.match(/^\s*(\d+)\s*-\s*(\d+)\s*$/):null;if(!s)return o;n=Number(s[1]),r=Number(s[2])}return t?`${n} - ${r}`:`${r} - ${n}`}function rt(o,e,t){let a=st(e,o);if(!a)return null;for(let n of t)if(a[n]){let r=I(a[n]);if(r)return r}return null}function $n(o){if(!Array.isArray(o)||o.length<2)return o;let e=o.map(t=>{let a=parseInt(String(t?.round??"").trim(),10);return Number.isFinite(a)?a:null});return e.some(t=>t===null)||new Set(e).size!==e.length?o:o.map((t,a)=>({m:t,r:e[a]})).sort((t,a)=>t.r-a.r).map(t=>t.m)}function qt(o,e){return $n(kn(o,e))}function kn(o,e){let t=o?.poule?.attributes?.calendar||o?.poule?.attributes?.matches||o?.poule?.attributes?.schedule;if(Array.isArray(t)&&t.length>0)return t;let a=o?.nextDate?.attributes?.calendar||o?.nextDate?.attributes?.matches;if(Array.isArray(a)&&a.length>0)return a;let n=o?.rank?.attributes?.calendar||o?.rank?.attributes?.matches;if(Array.isArray(n)&&n.length>0)return n;let r=e?.attributes?.calendar||e?.attributes?.matches;return Array.isArray(r)&&r.length>0?r:[]}function I(o){if(!o||typeof o!="string")return null;let e=o.trim();return e.startsWith("http://")||e.startsWith("https://")||e.startsWith("/local/")||e.startsWith("/api/")?e:e.startsWith("/")?`https://competitions.ffbb.com${e}`:null}function Gt(o){let e=a=>{if(typeof a!="string"||!a.trim())return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:a.trim()}),!0}catch{return!1}},t=o?.locale?.time_zone;if(t==="server"){let a=o?.config?.time_zone;return e(a)?a.trim():void 0}if(t!=="local"&&e(t))return t.trim()}function ge(o,e){let t=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(o),a=n=>Number(t.find(r=>r.type===n)?.value);return Math.round(Date.UTC(a("year"),a("month")-1,a("day"))/864e5)}function Wt(o){if(!o||o==="unknown"||o==="unavailable")return null;let e=new Date(o);return isNaN(e.getTime())?null:e}function Qo(o,e=new Date,t=void 0){let a=Wt(o);return a?ge(a,t)===ge(e,t):!1}function sa(o,e=new Date,t=void 0){let a=Wt(o);return a?e.getTime()>=a.getTime()&&ge(e,t)<=ge(a,t)+1:!1}function Sn(o,e=new Date,t=void 0){let a=Wt(o);return a?ge(e,t)>=ge(a,t)-1:!1}var Kt=3;function Yt(o){let e=Number(o?.nextDate?.attributes?.result_grace_hours);return Number.isFinite(e)&&e>0?e:Kt}var ia=o=>o?o.score?String(o.score):o.home_score!=null&&o.away_score!=null?`${o.home_score} - ${o.away_score}`:"":"",me=o=>!!(o&&(o.is_played||ia(o))),q=o=>Date.parse(o?.date??o?.datetime);function it(o,e=new Date,t=Kt){if(!o||o.is_exempt||me(o))return!1;let a=q(o);return Number.isNaN(a)?!1:e.getTime()-a>t*36e5}function ea(o,e=new Date,t=void 0){if(!Array.isArray(o))return-1;let a=-1,n=-1/0;for(let r=0;r<o.length;r++){let s=o[r],l=s?.date??s?.datetime;if(s&&!me(s)&&l&&sa(l,e,t)){let i=q(s),h=Number.isFinite(i)?i:-1/0;(a===-1||h>=n)&&(a=r,n=h)}}return a}function An(o){let e=-1,t=-1/0;for(let a=0;a<o.length;a++){let n=q(o[a]);Number.isFinite(n)&&(e===-1||n>=t)&&(e=a,t=n)}return e!==-1?e:o.length-1}function Cn(o){if(!Array.isArray(o))return-1;let e=-1,t=-1/0;for(let a=0;a<o.length;a++){if(!me(o[a]))continue;let n=q(o[a]),r=Number.isFinite(n)?n:-1/0;(e===-1||r>=t)&&(e=a,t=r)}return e}function Jt(o,e=new Date,t=Kt){if(!Array.isArray(o))return-1;let a=s=>!!s?.is_exempt,n=s=>{let l=-1,i=1/0;return o.forEach((h,u)=>{if(!s(h))return;let p=q(h),g=Number.isFinite(p)?p:1/0;(l===-1||g<i)&&(l=u,i=g)}),l},r=n(s=>!a(s)&&!me(s)&&!it(s,e,t));return r!==-1?r:n(s=>!a(s)&&!me(s))}function ta(o,e,t){if(!Array.isArray(o)||!Number.isInteger(e)||e<0||e>=o.length)return-1;let a=o.map((l,i)=>i),n=a.filter(l=>Number.isFinite(q(o[l]))),r=[...n].sort((l,i)=>q(o[l])-q(o[i])||l-i);n.forEach((l,i)=>{a[l]=r[i]});let s=a.indexOf(e)+(t==="prev"?-1:1);return s>=0&&s<a.length?a[s]:-1}function En(o,{matchNumber:e,dateStr:t}={}){if(!Array.isArray(o))return-1;let a=String(e??"").trim();if(a){let r=o.findIndex(s=>String(s?.match_number??"").trim()===a);if(r!==-1)return r}let n=Date.parse(t);return Number.isNaN(n)?-1:o.findIndex(r=>q(r)===n)}function Ln({defaultView:o="auto",manualView:e=null,isLive:t=!1,lastDate:a=null,hasLastScore:n=!1,hasLastMatch:r=!0,nextDate:s=null,hasNextMatch:l=!1,nextIsStale:i=!1,now:h=new Date,timeZone:u=void 0}={}){return t||!r?!1:e!==null?e==="last":o==="next"?!1:o==="last"?!(!n||l&&!i&&Sn(s,h,u)):!!(n&&(i||sa(a,h,u)))}var Tn=["match","standings","both"];function H(o){return o&&o!=="unknown"&&o!=="unavailable"?o:""}function _e(o){return Tn.includes(o?.display_mode)?o.display_mode:"match"}var oa=3,Mn=3,In=2;function aa(o){let e=Number.isFinite(o)&&o>0?o:0;return Mn+Math.ceil(e/In)}function la({config:o,standings:e}={}){let t=_e(o),a=Array.isArray(e)?e.length:0;return t==="match"?oa:t==="standings"?aa(a):oa+aa(a)}function lt(o){return Array.isArray(o)?[...o].sort((e,t)=>{let a=n=>{let r=parseInt(n?.position??n?.rank,10);return isNaN(r)?999:r};return a(e)-a(t)}):[]}function Nn(o,e){return typeof CSS<"u"&&typeof CSS.supports=="function"?CSS.supports(o,e):null}var On=/^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(rgb|rgba|hsl|hsla)\(\s*[\d.]+%?(deg)?\s*[,\s]\s*[\d.]+%?\s*[,\s]\s*[\d.]+%?(\s*[,/]\s*[\d.]+%?)?\s*\))$/i;function Be(o,e=Nn){if(typeof o!="string")return!1;let t=o.trim();if(!t||/[;{}<>\\"']/.test(t))return!1;let a=e("color",t);return typeof a=="boolean"?a:On.test(t)}function Xt(o){let e=o?.accent_color||"default";return e==="theme"?"var(--primary-color)":e==="custom"&&Be(o?.custom_accent_color)?o.custom_accent_color.trim():"#ff6b00"}function ca(o,e){if(o==="12"||o==="am_pm")return!0;if(o==="24"||o==="twenty_four")return!1;let t=o==="system"?void 0:e;try{let a=new Intl.DateTimeFormat(t,{hour:"numeric"}).resolvedOptions();return typeof a.hour12=="boolean"?a.hour12:a.hourCycle==="h12"||a.hourCycle==="h11"}catch{return!1}}function Zt(o,e="en-US",{hour12:t,timeZone:a}={}){if(!o||o==="unknown"||o==="unavailable")return null;let n=new Date(o);if(isNaN(n.getTime()))return null;let r=typeof t=="boolean"?{hour:t?"numeric":"2-digit",minute:"2-digit",hourCycle:t?"h12":"h23"}:{hour:"2-digit",minute:"2-digit"},s=(l,i)=>({weekday:n.toLocaleDateString(l,{weekday:"short",timeZone:i}),day:n.toLocaleDateString(l,{day:"numeric",month:"short",timeZone:i}),time:n.toLocaleTimeString(l,{...r,timeZone:i})});try{return s(e||"en-US",a)}catch{try{return s(e||"en-US",void 0)}catch{return s("en-US",void 0)}}}function Bt({isHome:o=!0,isMyTeam:e=o,teamId:t="",entities:a={},opponentSensor:n=null,selectedEntity:r=null}={}){let s=(l,i)=>{if(!l||typeof l!="object")return null;for(let h of i)if(l[h]){let u=I(l[h]);if(u)return u}return null};if(e){let l=s(n?.attributes,["team_url","team_link"]);if(l)return l;let i=[r,a?.nextDate,a?.lastDate,a?.rank];for(let p of i){let g=s(p?.attributes,["team_url","team_link"]);if(g)return g}let h=a?.rank?.attributes?.standings||r?.attributes?.standings,u=rt(t,h,["team_url","url","link"]);if(u)return u}else{let l=s(n?.attributes,["opponent_url","opponent_team_url","opponent_link"]);if(l)return l;let i=a?.rank?.attributes?.standings||r?.attributes?.standings,h=rt(t,i,["team_url","url","link"]);if(h)return h}return null}function ct({teamId:o="",matchLogo:e=null,isMyTeam:t=!1,myTeamLogo:a=null,nextOpponentId:n="",nextOpponentLogo:r=null,lastOpponentId:s="",lastOpponentLogo:l=null,standings:i=null}={}){let h=I(e);if(h)return h;let u=I(a);if(t&&u&&u!==$)return u;let p=S(o);if(p){if(S(n)===p){let c=I(r);if(c)return c}if(S(s)===p){let c=I(l);if(c)return c}let g=rt(p,i,["team_logo_url","opponent_logo_url","logo_url","logo","team_logo","club_logo","crest","image","image_url","badge"]);if(g)return g}return t&&u?u:$}function da({entities:o={},config:e={},manualView:t=null,matchIndex:a=null,states:n={},lang:r="fr",locale:s=null,hour12:l=void 0,t:i=(c,m="")=>m,isPreview:h=!1,now:u=new Date,instanceLanguage:p="",timeZone:g=void 0}={}){let c=A=>!!(A&&A!=="unknown"&&A!=="unavailable"),m=!!(o.matchInProgress&&o.matchInProgress.state==="on"),v=o.lastScore?.state,y=c(v),k=o.nextDate?.state,R=c(k),z=y||c(o.lastOpponent?.state)||c(o.lastDate?.state),E=R||c(o.nextOpponent?.state),L=e.entity&&n?n[e.entity]:null,x=qt(o,L),C=Array.isArray(x)&&x.length>0,w=C?Cn(x):-1,G=Yt(o),W=C?Jt(x,u,G):-1,K=C&&W===-1&&ea(x,u,g)===-1&&!R&&y&&!m&&t===null&&e.default_match_view!=="next"||Ln({defaultView:e.default_match_view||"auto",manualView:t,isLive:m,lastDate:o.lastDate?.state,hasLastScore:y,hasLastMatch:z,nextDate:k,hasNextMatch:R,nextIsStale:!!o.nextDate?.attributes?.is_stale&&Date.parse(k)<Date.parse(o.lastDate?.state),now:u,timeZone:g}),Y=C&&!m&&!K&&t===null&&e.default_match_view!=="next"&&typeof a!="number"?ea(x,u,g):-1,Q=typeof a=="number"&&!m?a:Y!==-1?Y:null,ie=A=>C?En(x,{matchNumber:o[A]?.attributes?.match_number,dateStr:o[A]?.state}):-1,F=(A,ke)=>A!==-1?A:ke,N=ie("lastDate"),O=ie("nextDate"),T=F(N,w),ye=F(O,W),no=C?An(x):0,D;typeof Q=="number"&&C?D=Math.max(0,Math.min(Q,x.length-1)):t==="last"?D=T!==-1?T:0:t==="next"?D=ye!==-1?ye:no:K?D=T!==-1?T:0:D=ye!==-1?ye:no;let _=typeof Q=="number"&&C&&!!x[D]?x[D]:null,M=_?me(_):K,va=!m&&(C&&x.length>1||z&&E),Ve=C&&x.length>1,ro=Ve?ta(x,D,"prev"):-1,so=Ve?ta(x,D,"next"):-1,wa=Ve?ro!==-1:!M,$a=Ve?so!==-1:M,io=_?_.date??_.datetime:null,ka=!M&&!m&&(_?!!(io&&Qo(io,u,g)):R&&Qo(k,u,g)),lo=o.poule?.attributes?.team||"",co=Ft(e.custom_team_name).trim(),ut=co||lo||i("card.unknown_team","My team"),le=S(o.poule?.attributes?.engagement_id),b,ee,te,ve,we,je,qe,Ge,We,Ke,$e,ft,ce,B,U=M?o.lastOpponent:o.nextOpponent,Ye=U?.state;if(_){let A=_.home_team||"",ke=_.away_team||"",{isHomeMyTeam:Qa}=Vt(_,le);b=Qa,ee=b?ke:A;let kt=S(_.home_engagement_id),St=S(_.away_engagement_id);te=b?St:kt;let J=Se=>o[Se]?.attributes,vo=S(J("nextOpponent")?.opponent_engagement_id),wo=S(J("lastOpponent")?.opponent_engagement_id),en=J("nextOpponent")?.team_logo_url||J("lastOpponent")?.team_logo_url||J("nextDate")?.team_logo_url||J("lastDate")?.team_logo_url||null,$o=o.rank?.attributes?.standings,ko=M?D===T:D===ye,So=ko?I(U?.attributes?.opponent_logo_url):null,Ao=(Se,Ae,At,pe)=>{let Ce=ct({teamId:pe?le:Ae,matchLogo:At,isMyTeam:pe,myTeamLogo:en,nextOpponentId:vo,nextOpponentLogo:J("nextOpponent")?.opponent_logo_url,lastOpponentId:wo,lastOpponentLogo:J("lastOpponent")?.opponent_logo_url,standings:$o});return Ce===$&&!pe&&!P(Se)&&So?So:Ce},Co=Ao(A,kt,_.home_logo||_.home_team_logo,b),Eo=Ao(ke,St,_.away_logo||_.away_team_logo,!b);ve=b?Co:Eo,we=b?Eo:Co;let Lo=(Se,Ae,At,pe)=>{if(!pe&&P(Se))return null;let Ce=I(At);if(Ce)return Ce;if(pe)return Bt({isHome:!0,teamId:le,entities:o,opponentSensor:U,selectedEntity:L});if(ko){let Ze=I(U?.attributes?.opponent_url);if(Ze)return Ze}for(let[Ze,tn]of[[o.nextOpponent,vo],[o.lastOpponent,wo]])if(Ae&&tn===Ae){let To=I(Ze?.attributes?.opponent_url);if(To)return To}return rt(Ae,$o,["team_url","url","link"])};je=Lo(A,kt,_.home_url,b),qe=Lo(ke,St,_.away_url,!b),Ge=_.gym_name||"",We=_.gym_city||"",Ke=_.formatted_address||"",$e=_.date??_.datetime??null,ft=String(_.round??""),ce=!!_.is_stale,B=!!_.is_exempt||P(ee)}else ee=c(Ye)?Ye:i("card.unknown_opponent","Opponent"),te=S(U?.attributes?.opponent_engagement_id),b=M?o.lastScore?.attributes?.is_home??o.lastDate?.attributes?.is_home??!0:o.nextVenue?.state==="home"||o.nextOpponent?.attributes?.is_home===!0,ve=I(U?.attributes?.team_logo_url)||$,we=I(U?.attributes?.opponent_logo_url)||$,je=Bt({isHome:b,teamId:b?le:te,entities:o,opponentSensor:U,selectedEntity:L}),qe=Bt({isHome:!b,teamId:b?te:le,entities:o,opponentSensor:U,selectedEntity:L}),ft=M?o.lastDate?.attributes?.round||"":o.nextDate?.attributes?.round||"",M?(Ge=o.lastDate?.attributes?.gym_name||"",We=o.lastDate?.attributes?.gym_city||"",Ke=o.lastDate?.attributes?.formatted_address||""):(Ge=o.nextLocation?.attributes?.gym_name||o.nextOpponent?.attributes?.gym_name||"",We=o.nextLocation?.attributes?.gym_city||o.nextOpponent?.attributes?.gym_city||"",Ke=o.nextLocation?.attributes?.formatted_address||o.nextOpponent?.attributes?.formatted_address||""),$e=M?o.lastDate?.state:o.nextDate?.state,ce=!!o.nextDate?.attributes?.is_stale,B=!M&&(!!o.nextDate?.attributes?.is_exempt||P(Ye));B&&(ee=i("card.exempt","Bye"),te="",b?qe=null:je=null);let Sa=b?ut:ee,Aa=b?ee:ut,Ca=b?ve:we,Ea=b?we:ve,po=B?null:U?.entity_id,La=b?e.entity:po,Ta=b?po:e.entity,Ma=H(o.poule?.attributes?.competition),Ia=H(o.poule?.state),Na=Zt($e,s||r,{hour12:l,timeZone:g}),Je={win:i("card.form_letter_win","W"),loss:i("card.form_letter_loss","L"),draw:i("card.form_letter_draw","D")},ho=nt(o.form?.attributes?.current_streak||"",p,Je),gt=o.form?.state,mt=c(gt)?at(gt,p,Je):gt,Xe=c(mt),Oa=Xe?mt:h?at("V-V-D-V-N","fr",Je):"",Da=Xe?ho:h?nt("2V","fr",Je):"",Ra=e.show_form&&(Xe||h),Pa=!!e.show_venue&&C&&x.some(A=>A&&(A.gym_name||A.gym_city)),za=e.show_title!==!1,_t=Ft(e.title).trim(),de=i("card.default_title","Next match");m?de=i("card.live_title","Live match"):M?de=!!_&&w!==-1&&D!==w?i("card.played_title","Played match"):i("card.last_title","Last match"):B?de=i("card.exempt_title","Bye week"):ce&&(de=i("card.postponed_title","Postponed match"));let Fa=_t?`${_t} \u2022 ${de}`:de,Ba=e.icon!==void 0?e.icon:"mdi:basketball",Ua=`logo-box-${e.logo_size||"medium"}`,Ha=_e(e),Va=Ft(e.standings_title).trim()||i("card.standings_title","Standings"),ja=e.standings_icon!==void 0?e.standings_icon:"mdi:format-list-numbered",uo=e.show_rank!==!1,bt=o.rank?.state,fo=c(bt)?bt:null,go=B?null:vn(te,o.rank?.attributes?.standings),xt=fe(fo,r),yt=fe(go,r),vt=b?xt:yt,wt=b?yt:xt;h&&uo&&(!vt&&(b||!B)&&(vt=fe(b?2:5,r)),!wt&&(!b||!B)&&(wt=fe(b?5:2,r)));let mo=_||(!M&&O!==-1?x[O]:null),_o=!!mo&&!M&&!m&&!ce&&!B&&it(mo,u,G),$t=!!e.disable_external_links,qa=!$t&&!m&&!M&&!_o&&!ce&&!B&&!!$e,Ga=!!(e.logo_click_action&&e.logo_click_action!=="none"&&!($t&&e.logo_click_action==="team_url")),Wa=!$t,Ka=Array.isArray(o.rank?.attributes?.standings)&&o.rank.attributes.standings.length>0,Ya=Xt(e),bo=!_||M&&D===T,Ja=bo&&c(o.lastScore?.state)?wn(o.lastScore.state,o.lastScore.attributes,b):null,xo=ia(_)||Ja||"-",yo=A=>_n.includes(A)?A:null,Xa=yo(_?.result)||(bo?yo(o.lastResult?.state):null),Za=jt(xo,b);return{isValidState:c,isLive:m,lastScoreState:v,hasLastScore:y,nextDateState:k,hasNextMatch:R,hasLastMatchData:z,hasNextMatchData:E,canToggleView:va,canGoPrev:wa,canGoNext:$a,chevronPrevIndex:ro,chevronNextIndex:so,currentIndex:D,hasCalendar:C,calendarMatches:x,displayedScore:xo,displayedResult:Xa,scoreParts:Za,isPostMatch:M,isGameDay:ka,currentOpponentSensor:U,officialTeamName:lo,configuredTeamName:co,teamName:ut,rawOpponent:Ye,opponentName:ee,teamId:le,opponentId:te,isHome:b,teamLogoUrl:ve,opponentLogoUrl:we,leftName:Sa,rightName:Aa,leftLogo:Ca,rightLogo:Ea,leftUrl:je,rightUrl:qe,leftEntityId:La,rightEntityId:Ta,competition:Ma,pouleName:Ia,roundNumber:ft,gymName:Ge,gymCity:We,gymAddress:Ke,targetDateStr:$e,dateFormatted:Na,formStreak:ho,formSequence:mt,hasValidForm:Xe,isPreview:h,displayFormSequence:Oa,displayFormStreak:Da,showFormBlock:Ra,reserveVenueRow:Pa,showTitle:za,configuredTitle:_t,titleText:Fa,titleIcon:Ba,displayMode:Ha,standingsTitle:Va,standingsIcon:ja,logoSizeClass:Ua,showRank:uo,rawUserRank:bt,userRankNum:fo,opponentRankNum:go,userRankFormatted:xt,opponentRankFormatted:yt,leftRank:vt,rightRank:wt,isCalendarClickable:qa,isLogoClickable:Ga,isVenueClickable:Wa,hasStandingsData:Ka,accentColor:Ya,isStale:ce,isExempt:B,isResultPending:_o}}var pa={card:{not_configured:"Carte non configur\xE9e",default_title:"Prochain match",unknown_team:"Mon \xE9quipe",unknown_opponent:"Adversaire",round:"Journ\xE9e",round_short:"J",live:"En direct",gameday:"Jour de match",postponed:"Report\xE9",postponed_title:"Match report\xE9",exempt:"Exempt",exempt_title:"Journ\xE9e d'exempt",result_pending:"R\xE9sultat en attente",result_pending_short:"En attente",win:"Victoire",loss:"D\xE9faite",draw:"Nul",your_score:"Notre score",home_short:"DOM",away_short:"EXT",opponent_score:"Score adversaire",form:"Forme",preview_example:"exemple",open_maps:"Ouvrir dans Google Maps",add_to_calendar:"Ajouter \xE0 Google Agenda",view_standings:"Voir le classement de la poule",view_form_details:"Voir le d\xE9tail de la forme",view_calendar:"Voir le calendrier complet de la saison",view_previous_match:"Afficher le match pr\xE9c\xE9dent",view_next_match:"Afficher le match suivant",close:"Fermer",view_team:"Voir {team}",standings_title:"Classement",calendar_title:"Calendrier de la saison",form_letter_win:"V",form_letter_loss:"D",form_letter_draw:"N",form_title:"D\xE9tail de la forme r\xE9cente",current_streak:"S\xE9rie en cours",table_team:"\xC9quipe",table_pts:"Pts",table_played:"J",table_wins:"G",table_losses:"P",table_draws:"N",table_group_matches:"Rencontres",table_irregularities:"I",table_penalties:"P\xE9n.",table_forfeits:"For.",table_defaults:"D\xE9f.",table_group_penalties:"P\xE9nalit\xE9s",table_referee:"Arb",table_coach:"Ent",table_group_points:"Points",table_scored:"M",table_conceded:"E",table_diff:"D",table_played_full:"Matchs jou\xE9s",table_wins_full:"Victoires",table_losses_full:"D\xE9faites",table_draws_full:"Matchs nuls",table_irregularities_full:"Irr\xE9gularit\xE9s",table_penalties_full:"P\xE9nalit\xE9s (total)",table_forfeits_full:"Forfaits",table_defaults_full:"D\xE9fauts",table_referee_full:"P\xE9nalit\xE9s arbitrage",table_coach_full:"P\xE9nalit\xE9s entra\xEEneur",table_scored_full:"Points marqu\xE9s",table_conceded_full:"Points encaiss\xE9s",table_diff_full:"Diff\xE9rence de points",no_standings:"Aucune donn\xE9e de classement disponible.",no_calendar:"Aucun calendrier de rencontres disponible.",no_form:"Aucune forme r\xE9cente disponible.",live_title:"Match en direct",played_title:"Match jou\xE9",last_title:"Dernier match",kickoff:"Coup d'envoi",calendar_details:"Match FFBB\xA0: {home} vs {away}"},editor:{entity:"\xC9quipe FFBB (capteur)",entity_helper:"S\xE9lectionnez n'importe quel capteur de l'\xE9quipe",entity_missing:"\xAB {entity} \xBB n'existe plus (sans doute renomm\xE9e) : s\xE9lectionnez-la \xE0 nouveau.",entity_suggestion:"Suggestion : {entity}",custom_team_name:"Nom personnalis\xE9 de mon \xE9quipe",custom_team_name_helper:"Laissez vide pour conserver le nom officiel FFBB",logo_section:"Logos",logo_size:"Taille des logos",logo_size_small:"Petite",logo_size_medium:"Moyenne (par d\xE9faut)",logo_size_large:"Grande",logo_size_extra_large:"Tr\xE8s grande",logo_click_action:"Action au clic sur les logos du match",logo_click_action_helper:"Choisit ce qui s'ouvre lorsqu'on clique sur un logo d'\xE9quipe de la carte match.",logo_action_none:"Aucune action",logo_action_team_url:"Page officielle FFBB de l'\xE9quipe",logo_action_more_info:"Fiche d\xE9taill\xE9e (plus d'infos)",default_match_view:"Affichage initial",view_auto:"Dernier match jou\xE9 jusqu'\xE0 J+1",view_next:"Toujours le prochain match",view_last:"Dernier match (prochain match \xE0 J-1)",accent_color:"Couleur d'accentuation",accent_color_default:"Orange Basketball (par d\xE9faut)",accent_color_theme:"Th\xE8me Home Assistant",accent_color_custom:"Couleur personnalis\xE9e",custom_accent_color:"Code couleur personnalis\xE9 (HEX)",custom_accent_color_helper:"Exemple : #1e88e5 ou #ff6b00",custom_accent_color_invalid:"Couleur non valide (les noms de couleurs sont en Anglais : blue, red\u2026) : l'orange par d\xE9faut est utilis\xE9.",show_title:"Afficher le titre",title:"Titre",title_helper:"Laissez vide pour un titre dynamique par d\xE9faut (\xAB Prochain match \xBB / \xAB Match en direct \xBB / \xAB Dernier match \xBB). Si renseign\xE9, il s'affiche en pr\xE9fixe devant ce titre dynamique.",icon:"Ic\xF4ne",show_header:"Afficher l'en-t\xEAte / Journ\xE9e",ranking_section:"Classement",show_rank:"Afficher le classement des \xE9quipes",rank_badge_style:"Style des badges de classement",rank_badge_none:"Neutre (sans podium)",rank_badge_outline:"Bordure (or, argent, bronze) \u2014 (par d\xE9faut)",rank_badge_solid:"Plein m\xE9tallique (or, argent, bronze)",standings_popup_detailed:"Classement d\xE9taill\xE9 dans la popup",standings_popup_detailed_helper:"Affiche le tableau complet (m\xEAmes colonnes que la carte classement secondaire) \xE0 la place du tableau simple.",display_mode:"Cartes \xE0 afficher",display_mode_match:"Carte match uniquement (par d\xE9faut)",display_mode_standings:"Carte classement uniquement",display_mode_both:"Carte match + carte classement",standings_card_section:"Carte classement",standings_title:"Titre de la carte classement",standings_title_helper:"Laissez vide pour utiliser le titre par d\xE9faut",standings_icon:"Ic\xF4ne de la carte classement",show_form:"Afficher la forme r\xE9cente",show_venue:"Afficher la salle",show_watermark:"Logos en transparence en arri\xE8re-plan",show_calendar_logos:"Logos d'\xE9quipe dans les lignes du calendrier",show_standings_logos:"Logos d'\xE9quipe dans les lignes de classement (popup et carte classement)",disable_external_links:"D\xE9sactiver les liens externes",disable_external_links_helper:"Emp\xEAche l'ouverture d'onglets externes (Google Maps, Google Agenda, Pages FFBB). Les fen\xEAtres internes restent actives.",tab_general:"G\xE9n\xE9ral",tab_appearance:"Apparence & Logos",tab_ranking_links:"Classement & Liens",banner_empty:"S\xE9lectionnez un capteur d'\xE9quipe FFBB ci-dessous pour commencer.",banner_use_suggestion:"Utiliser {entity}",banner_custom_name_badge:"Nom personnalis\xE9",color_section:"Identit\xE9 & Couleurs",color_picker_label:"Choisir une couleur",color_presets_label:"Couleurs rapides",interactions_section:"Interactions & Liens",standings_only_hint:"Mode \xAB Carte classement uniquement \xBB actif : les options propres \xE0 la carte de match sont masqu\xE9es."}};var ha={card:{not_configured:"Card not configured",default_title:"Next match",unknown_team:"My team",unknown_opponent:"Opponent",round:"Round",round_short:"R",live:"Live",gameday:"Game day",postponed:"Postponed",postponed_title:"Postponed match",exempt:"Bye",exempt_title:"Bye week",result_pending:"Result pending",result_pending_short:"Pending",win:"Win",loss:"Loss",draw:"Draw",your_score:"Our score",home_short:"HOME",away_short:"AWAY",opponent_score:"Opponent score",form:"Form",preview_example:"example",open_maps:"Open in Google Maps",add_to_calendar:"Add to Google Calendar",view_standings:"View league standings",view_form_details:"View form details",view_calendar:"View full season schedule",view_previous_match:"Show previous match",view_next_match:"Show next match",close:"Close",view_team:"View {team}",standings_title:"Standings",calendar_title:"Season schedule",form_letter_win:"W",form_letter_loss:"L",form_letter_draw:"D",form_title:"Recent form details",current_streak:"Current streak",table_team:"Team",table_pts:"Pts",table_played:"P",table_wins:"W",table_losses:"L",table_draws:"D",table_group_matches:"Games",table_irregularities:"I",table_penalties:"Pen.",table_forfeits:"Forf.",table_defaults:"Def.",table_group_penalties:"Penalties",table_referee:"Ref",table_coach:"Coach",table_group_points:"Points",table_scored:"F",table_conceded:"A",table_diff:"D",table_played_full:"Games played",table_wins_full:"Wins",table_losses_full:"Losses",table_draws_full:"Draws",table_irregularities_full:"Irregularities",table_penalties_full:"Penalties (total)",table_forfeits_full:"Forfeits",table_defaults_full:"Defaults",table_referee_full:"Referee penalties",table_coach_full:"Coach penalties",table_scored_full:"Points scored (for)",table_conceded_full:"Points conceded (against)",table_diff_full:"Points difference",no_standings:"No standings data available.",no_calendar:"No schedule available.",no_form:"No recent form data available.",live_title:"Live match",played_title:"Played match",last_title:"Last match",kickoff:"Kick-off",calendar_details:"FFBB match: {home} vs {away}"},editor:{entity:"FFBB team (sensor)",entity_helper:"Select any sensor belonging to the team",entity_missing:'"{entity}" no longer exists (probably renamed): select it again.',entity_suggestion:"Suggestion: {entity}",custom_team_name:"Custom name for my team",custom_team_name_helper:"Leave blank to keep official FFBB team name",logo_section:"Logos",logo_size:"Team logo size",logo_size_small:"Small",logo_size_medium:"Medium (default)",logo_size_large:"Large",logo_size_extra_large:"Extra Large",logo_click_action:"Action on match logos click",logo_click_action_helper:"Choose what opens when clicking a team logo on the match card.",logo_action_none:"No action",logo_action_team_url:"Official FFBB team page",logo_action_more_info:"Detailed view (more-info)",default_match_view:"Initial view",view_auto:"Last match played until D+1",view_next:"Always upcoming match",view_last:"Last match (upcoming match at D-1)",accent_color:"Accent color",accent_color_default:"Basketball orange (default)",accent_color_theme:"Home Assistant theme",accent_color_custom:"Custom color",custom_accent_color:"Custom color code (HEX)",custom_accent_color_helper:"Example: #1e88e5 or #ff6b00",custom_accent_color_invalid:"Not a valid color: the default orange is used.",show_title:"Show title",title:"Title",title_helper:'Leave blank for a dynamic default title ("Next match" / "Live match" / "Last match"). If filled in, it is shown as a prefix in front of that dynamic title.',icon:"Icon",show_header:"Show header / Round",ranking_section:"Ranking",show_rank:"Show team ranking",rank_badge_style:"Rank badge style",rank_badge_none:"Neutral (no podium)",rank_badge_outline:"Outline (gold, silver, bronze) \u2014 (default)",rank_badge_solid:"Solid metallic (gold, silver, bronze)",standings_popup_detailed:"Detailed standings in popup",standings_popup_detailed_helper:"Show the full table (same columns as the secondary standings card) instead of the simple one.",display_mode:"Cards to display",display_mode_match:"Match card only (default)",display_mode_standings:"Standings card only",display_mode_both:"Match card + standings card",standings_card_section:"Standings card",standings_title:"Standings card title",standings_title_helper:"Leave blank for the default title",standings_icon:"Standings card icon",show_form:"Show recent form",show_venue:"Show venue",show_watermark:"Transparent background logos",show_calendar_logos:"Team logos in the calendar rows",show_standings_logos:"Team logos in standings rows (popup and standings card)",disable_external_links:"Disable external links",disable_external_links_helper:"Prevents opening external tabs (Google Maps, Google Calendar, FFBB pages). Internal popups stay active.",tab_general:"General",tab_appearance:"Appearance & Logos",tab_ranking_links:"Ranking & Links",banner_empty:"Select an FFBB team sensor below to get started.",banner_use_suggestion:"Use {entity}",banner_custom_name_badge:"Custom name",color_section:"Identity & Colors",color_picker_label:"Pick a color",color_presets_label:"Quick colors",interactions_section:"Interactions & Links",standings_only_hint:'"Standings card only" mode active: match-card-only options are hidden.'}};var ua={fr:pa,en:ha};function dt(o){return(o?.locale?.language||o?.language||"en").substring(0,2).toLowerCase()}function be(o){return ua[o]||ua.en}function pt(o,e,t=""){if(!o||!e)return t;let a=e.split("."),n=o;for(let r of a){if(!n||typeof n!="object"||!(r in n))return t;n=n[r]}return typeof n=="string"?n:t}var fa=oe`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    position: relative;
    container-type: inline-size;
  }
  @supports (width: 1cqw) {
    ha-card {
      --ffbb-logo-cap: max(44px, calc((100cqw - clamp(118px, 38cqw, 144px) - 76px) / 2));
    }
  }
  /* Visually hidden but readable by screen readers -- standard "sr-only"
     recipe (not display:none/visibility:hidden, which most ATs also skip). */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  .card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px 16px 0 16px;
    font-size: 1.7em;
    font-weight: 600;
    line-height: 1.2;
    color: var(--ha-card-header-color, var(--primary-text-color));
  }
  .card-header ha-icon {
    --mdc-icon-size: 28px;
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .card-header-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .card-warning {
    padding: 16px;
    color: var(--warning-color, #ffa600);
  }
  .container {
    position: relative;
    padding: 14px 16px;
  }
  .watermark {
    position: absolute;
    top: -10%;
    width: 60%;
    max-width: 210px;
    opacity: 0.08;
    pointer-events: none;
    z-index: 0;
    border-radius: 24%;
    -webkit-mask-image: radial-gradient(
      ellipse at center,
      rgba(0, 0, 0, 1) 20%,
      rgba(0, 0, 0, 0) 70%
    );
    mask-image: radial-gradient(
      ellipse at center,
      rgba(0, 0, 0, 1) 20%,
      rgba(0, 0, 0, 0) 70%
    );
  }
  .watermark-left {
    left: -7%;
  }
  .watermark-right {
    right: -7%;
  }
  .header {
    text-align: center;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
    color: var(--secondary-text-color);
  }
  .header-main {
    font-size: 0.92em;
    font-weight: 500;
    line-height: 1.3;
  }
  .header .poule {
    margin-left: 4px;
  }
  .header-round {
    margin-top: 3px;
    font-size: 0.95em;
    font-weight: 600;
    opacity: 0.85;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
  .header-round.clickable-round {
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 8px;
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.06));
    transition: background 0.15s ease, color 0.15s ease;
  }
  .header-round.clickable-round:hover {
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.16));
    color: var(--primary-text-color);
  }
  .round-cal-icon {
    --mdc-icon-size: 15px;
    color: var(--ffbb-accent-color, #ff6b00);
    transition: filter 0.15s ease;
  }
  .header-round.clickable-round:hover .round-cal-icon {
    filter: brightness(1.35);
  }
  .match-area {
    display: grid;
    /* The centre column width depends only on card width (never on match text
       content), so logos stay at the exact same x between played/upcoming/bye
       states while still yielding space on narrow multi-column cards. */
    grid-template-columns: minmax(0, 1fr) 144px minmax(0, 1fr);
    grid-template-columns: minmax(0, 1fr) clamp(118px, 38cqw, 144px) minmax(0, 1fr);
    align-items: start;
    position: relative;
    z-index: 1;
    margin: 4px 0 6px;
    row-gap: 6px;
  }
  .team-logo-cell {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cell-left {
    grid-column: 1;
    grid-row: 1;
  }
  .cell-right {
    grid-column: 3;
    grid-row: 1;
  }
  .center-meta-wrapper {
    grid-column: 2;
    grid-row: 1;
    align-self: center;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: 0 14px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
  .center-meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 100px;
    /* Takes the width of its content instead of shrinking to the (fixed)
       centre column: a wide score overflows it evenly on both sides, which
       does not move anything else. */
    flex: none;
    /* The tallest content (day + score + result badge, once a match is played)
       sets the height; every other state (upcoming, bye, live...) keeps it, so
       the card doesn't change height from one match to the next. */
    min-height: calc(4.3em + 28px);
    box-sizing: border-box;
    position: relative;
    text-align: center;
    user-select: none;
    padding: 4px 8px;
    border-radius: 12px;
    transition: background-color 0.15s ease, transform 0.15s ease;
  }
  .nav-chevron {
    cursor: pointer;
    /* Bigger glyph, and padding that widens the clickable/touchable area
       well beyond the glyph itself (48x48px box, the usual touch target). */
    --mdc-icon-size: 32px;
    padding: 8px;
    border-radius: 50%;
    -webkit-tap-highlight-color: transparent;
    color: var(--secondary-text-color);
    opacity: 0.75;
    transition: transform 0.15s ease, opacity 0.15s ease, color 0.15s ease;
    position: absolute;
    /* Above the centre block, which the wider touch area overlaps. */
    z-index: 1;
  }
  .nav-chevron-left {
    left: -26px;
  }
  .nav-chevron-right {
    right: -26px;
  }
  .nav-chevron:hover:not(.disabled) {
    opacity: 1;
    color: var(--ffbb-accent-color, #ff6b00);
    transform: scale(1.2);
  }
  .nav-chevron.disabled {
    opacity: 0.12;
    cursor: default;
    pointer-events: none;
  }
  /* align-self (not the inner align-items below) is what actually centres a
     one-line team name against a two-line one on the other side: with the
     grid's align-items: start, this item's own box only takes its content's
     height and sits at the top of shared row 2 -- align-self: center
     repositions that box within the row instead (row height still set by
     the taller two-line side). The inner align-items: center now matters
     too: .team-title reserves 2 lines of height even for a one-line name
     (see .team-title's min-height), so that name needs centering within
     its own now-taller box, not just top-aligned inside it. */
  .team-name-cell {
    display: flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }
  .name-left {
    grid-column: 1;
    grid-row: 2;
  }
  .name-right {
    grid-column: 3;
    grid-row: 2;
  }
  .team-title {
    font-size: 1em;
    font-weight: 600;
    line-height: 1.25;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-align: center;
    /* Always reserve the space for 2 lines (line-height 1.25 x 2), even for
       a one-line name, so row 2's height -- and the whole card's vertical
       size -- stays constant match to match instead of shrinking/growing
       with how long the two team names happen to be. */
    min-height: 2.5em;
  }
  .team-rank-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }
  .rank-left {
    grid-column: 1;
    grid-row: 3;
  }
  .rank-right {
    grid-column: 3;
    grid-row: 3;
  }
  .rank-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 20px;
    box-sizing: border-box;
    white-space: nowrap;
    font-size: 0.9em;
    font-weight: 700;
    padding: 0;
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.14));
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.28));
    color: var(--primary-text-color);
    line-height: 1;
    transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
  }
  .rank-badge.rank-gold {
    background: rgba(241, 184, 21, 0.14);
    border: 1.5px solid #d49809;
    color: #b88200;
    color: color-mix(in srgb, #c98a00 65%, var(--primary-text-color));
    box-shadow: 0 0 6px rgba(241, 184, 21, 0.25);
  }
  .rank-badge.rank-silver {
    background: rgba(154, 166, 178, 0.16);
    border: 1.5px solid #9aa6b2;
    color: #6b7480;
    color: color-mix(in srgb, #8a94a0 65%, var(--primary-text-color));
    box-shadow: 0 0 6px rgba(154, 166, 178, 0.2);
  }
  .rank-badge.rank-bronze {
    background: rgba(205, 127, 50, 0.14);
    border: 1.5px solid #cd7f32;
    color: #a8581a;
    color: color-mix(in srgb, #c46d29 70%, var(--primary-text-color));
    box-shadow: 0 0 6px rgba(205, 127, 50, 0.2);
  }
  .rank-badge.rank-solid {
    border: none;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.18));
    background: color-mix(in srgb, var(--primary-text-color, #888888) 14%, transparent);
    color: var(--primary-text-color);
  }
  .rank-badge.rank-solid.rank-gold {
    background: linear-gradient(135deg, #ffd753 0%, #d49809 50%, #f5c430 100%);
    color: #1a1a1a;
    box-shadow: 0 2px 6px rgba(212, 152, 9, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.5);
  }
  .rank-badge.rank-solid.rank-silver {
    background: linear-gradient(135deg, #f0f3f6 0%, #9aa6b2 50%, #dce2e8 100%);
    color: #1a1a1a;
    box-shadow: 0 2px 6px rgba(154, 166, 178, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.6);
  }
  .rank-badge.rank-solid.rank-bronze {
    background: linear-gradient(135deg, #e89b5c 0%, #a8581a 50%, #d98642 100%);
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(168, 88, 26, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.35);
  }
  .rank-badge.clickable-badge {
    cursor: pointer;
  }
  .rank-badge.clickable-badge:hover {
    transform: scale(1.08);
  }
  .rank-badge:not(.rank-solid):not(.rank-gold):not(.rank-silver):not(.rank-bronze).clickable-badge:hover {
    background: var(--ffbb-accent-color, #ff6b00);
    border-color: var(--ffbb-accent-color, #ff6b00);
    color: #ffffff;
  }
  .rank-badge:not(.rank-solid).rank-gold.clickable-badge:hover {
    background: rgba(255, 215, 0, 0.24);
    box-shadow: 0 0 10px rgba(241, 184, 21, 0.45);
  }
  .rank-badge:not(.rank-solid).rank-silver.clickable-badge:hover {
    background: rgba(220, 227, 235, 0.24);
    box-shadow: 0 0 10px rgba(192, 199, 208, 0.4);
  }
  .rank-badge:not(.rank-solid).rank-bronze.clickable-badge:hover {
    background: rgba(205, 127, 50, 0.24);
    box-shadow: 0 0 10px rgba(205, 127, 50, 0.4);
  }
  .rank-badge.rank-solid.clickable-badge:hover {
    filter: brightness(1.15);
  }
  .rank-badge.rank-solid:not(.rank-gold):not(.rank-silver):not(.rank-bronze).clickable-badge:hover {
    background: var(--ffbb-accent-color, #ff6b00);
    color: #ffffff;
  }
  .logo-box {
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
    margin-bottom: 0;
    box-sizing: border-box;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .logo-box-small {
    width: 56px;
    height: 56px;
    width: min(56px, var(--ffbb-logo-cap, 56px));
    height: min(56px, var(--ffbb-logo-cap, 56px));
    border-radius: 19.5%;
    padding: 4px;
  }
  .logo-box-medium {
    width: 72px;
    height: 72px;
    width: min(72px, var(--ffbb-logo-cap, 72px));
    height: min(72px, var(--ffbb-logo-cap, 72px));
    border-radius: 19.5%;
    padding: 6px;
    padding: clamp(4px, 1.6cqw, 6px);
  }
  .logo-box-large {
    width: 104px;
    height: 104px;
    width: min(104px, var(--ffbb-logo-cap, 104px));
    height: min(104px, var(--ffbb-logo-cap, 104px));
    border-radius: 19.5%;
    padding: 8px;
    padding: clamp(5px, 2cqw, 8px);
  }
  .logo-box-extra_large {
    width: 136px;
    height: 136px;
    width: min(136px, var(--ffbb-logo-cap, 136px));
    height: min(136px, var(--ffbb-logo-cap, 136px));
    border-radius: 19.5%;
    padding: 10px;
    padding: clamp(5px, 2.2cqw, 10px);
  }
  .logo {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .match-day {
    font-size: 1.05em;
    font-weight: 600;
    color: var(--secondary-text-color);
    text-transform: capitalize;
    transition: color 0.15s ease;
  }
  .match-time {
    font-size: 1.7em;
    font-weight: 800;
    letter-spacing: -0.5px;
    line-height: 1.15;
    margin-top: 2px;
    transition: color 0.15s ease;
  }
  /* One fixed-height row shared by the time (upcoming / bye) and the score
     (played), so the date above it sits at the same place in every state. */
  .match-main {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 2.2em;
    margin-top: 2px;
  }
  .match-main .match-time {
    margin-top: 0;
  }
  .score-display {
    /* The score is NEVER split over two lines, whatever the width of the
       centre column (it is fixed, see .match-area). */
    white-space: nowrap;
    font-size: 2em;
    font-weight: 800;
    line-height: 1;
    letter-spacing: 1px;
    margin-bottom: 0;
  }
  /* My own score reads at a glance: bold + the card's accent color. The
     opponent's stays visibly secondary (lighter weight, muted color) so
     the two numbers are never confused at a quick glance. */
  .score-mine {
    color: var(--ffbb-accent-color, #ff6b00);
    font-weight: 900;
  }
  .score-theirs {
    color: var(--primary-text-color, #fff);
    font-weight: 600;
  }
  .score-sep {
    color: var(--secondary-text-color);
    font-weight: 400;
    opacity: 0.55;
    margin: 0 1px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.92em;
    font-weight: 800;
    padding: 5px 14px;
    border-radius: 13px;
    text-transform: uppercase;
    margin-top: 6px;
    line-height: 1;
    letter-spacing: 0.6px;
  }
  .badge-live {
    background-color: var(--error-color, #db4437);
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    line-height: 1.1;
    box-shadow: 0 0 10px rgba(219, 68, 55, 0.45);
  }
  .live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #ffffff;
    display: inline-block;
    animation: live-pulse 1.4s infinite ease-in-out;
  }
  @keyframes live-pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.3;
      transform: scale(0.75);
    }
  }
  /* The pulsing dot never stops on its own: people who asked their system
     to reduce motion get a steady dot (the badge still says "Live"). */
  @media (prefers-reduced-motion: reduce) {
    .live-dot {
      animation: none;
    }
    .badge-gameday {
      animation: none;
    }
  }
  .live-clock {
    font-size: 0.9em;
    font-weight: 600;
    color: var(--secondary-text-color);
    margin-top: 5px;
    text-align: center;
    letter-spacing: 0.2px;
  }
  .badge-gameday {
    background-color: rgba(255, 107, 0, 0.12);
    background-color: color-mix(in srgb, var(--ffbb-accent-color, #ff6b00) 14%, transparent);
    border: 1.5px solid var(--ffbb-accent-color, #ff6b00);
    color: var(--ffbb-accent-color, #ff6b00);
    animation: gamedayPulse 2.5s infinite ease-in-out;
  }
  @keyframes gamedayPulse {
    0%, 100% {
      opacity: 1;
      box-shadow: 0 0 0 transparent;
    }
    50% {
      opacity: 0.85;
      box-shadow: 0 0 10px color-mix(in srgb, var(--ffbb-accent-color, #ff6b00) 35%, transparent);
    }
  }
  .badge-win {
    background-color: #2e7d32;
    color: #ffffff;
  }
  .badge-loss {
    background-color: #c62828;
    color: #ffffff;
  }
  .badge-draw {
    background-color: #616161;
    color: #ffffff;
  }
  .badge-postponed {
    background-color: #ef6c00;
    color: #ffffff;
  }
  .badge-pending {
    background-color: #546e7a;
    color: #ffffff;
  }
  .badge-gameday,
  .badge-postponed,
  .badge-pending,
  .badge-win,
  .badge-loss,
  .badge-draw {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 8px;
    white-space: nowrap;
  }
  /* "Result pending" is the longest badge: on two balanced lines
     ("RESULT / PENDING", "RÉSULTAT / EN ATTENTE") it no longer runs into the
     team names on either side. */
  .badge-pending {
    white-space: normal;
    width: max-content;
    max-width: 7.6em;
    text-align: center;
    text-wrap: balance;
    line-height: 1.2;
    padding: 5px 12px;
  }
  .footer-form {
    margin: 10px 0 12px;
    text-align: center;
    font-size: 0.95em;
    color: var(--secondary-text-color);
    position: relative;
    z-index: 1;
    transition: color 0.15s ease;
  }
  .footer-form.clickable:hover {
    color: var(--primary-text-color);
  }
  .footer-form.clickable:hover .form-sequence {
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .form-label {
    margin-right: 0;
  }
  .form-sequence {
    font-weight: 700;
    letter-spacing: 3px;
    transition: color 0.15s ease;
  }
  .form-streak {
    margin-left: 0.25em;
    opacity: 0.85;
  }
  .form-preview-tag {
    margin-left: 4px;
    opacity: 0.6;
  }
  .footer-venue {
    border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    padding-top: 10px;
    margin-top: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85em;
    position: relative;
    z-index: 1;
    color: var(--secondary-text-color);
    text-align: center;
  }
  /* Same size as a real venue row, nothing visible: it only holds the place
     when this match has no gym, so the card keeps its height. */
  .footer-venue-empty {
    border-top-color: transparent;
    pointer-events: none;
  }
  .footer-venue-empty .venue-info {
    visibility: hidden;
  }
  .venue-info {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    max-width: 90%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .venue-info ha-icon {
    --mdc-icon-size: 16px;
  }
  .clickable {
    cursor: pointer;
  }
  .header-round:focus-visible,
  .logo-box:focus-visible,
  .nav-chevron:focus-visible,
  .center-meta:focus-visible,
  .rank-badge:focus-visible,
  .footer-form:focus-visible,
  .footer-venue:focus-visible,
  .modal-close-btn:focus-visible,
  .modal-body:focus-visible,
  .calendar-row:focus-visible {
    outline: 2px solid var(--ffbb-accent-color, #ff6b00);
    outline-offset: 2px;
  }
  .logo-box.clickable:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
  }
  .center-meta.clickable:hover {
    background-color: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
  }
  .center-meta.clickable:hover .match-day {
    color: var(--primary-text-color);
  }
  .center-meta.clickable:hover .match-time {
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .center-meta.clickable:active {
    transform: scale(0.97);
  }
  .footer-venue.clickable:hover .venue-text {
    text-decoration: underline;
    color: var(--primary-text-color);
  }
  .modal-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(2px);
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    animation: fadeIn 0.2s ease;
  }
  .modal-card {
    background: var(--card-background-color, #1c1c1e);
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
    border-radius: 16px;
    width: 100%;
    max-height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  }
  .modal-card:focus {
    outline: none;
  }
  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px 8px;
    border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
  }
  .modal-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 700;
    font-size: 1.05em;
    color: var(--primary-text-color);
  }
  .modal-title ha-icon {
    color: var(--ffbb-accent-color, #ff6b00);
    --mdc-icon-size: 20px;
  }
  .modal-close-btn {
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.15s ease;
  }
  .modal-close-btn:hover {
    opacity: 1;
  }
  .modal-subtitle {
    padding: 2px 16px 4px;
    font-size: 0.82em;
    color: var(--secondary-text-color);
  }
  .modal-body {
    padding: 4px 16px 12px;
    padding: 4px clamp(10px, 3.8cqw, 16px) 12px;
    overflow: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.25) transparent;
  }
  .modal-body::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  .modal-body::-webkit-scrollbar-track {
    background: transparent;
  }
  .modal-body::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
  .modal-body::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.35);
  }
  .standings-table {
    width: 100%;
    border-collapse: collapse;
  }
  .modal-card .standings-table {
    font-size: 0.85em;
  }
  .standings-table th {
    text-align: center;
    padding: 6px 4px;
    color: var(--secondary-text-color);
    font-weight: 600;
    border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
  }
  .standings-table td {
    padding: 4px 4px;
    text-align: center;
  }
  .standings-table .col-team {
    text-align: left;
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .standings-table .pos-cell {
    font-weight: 700;
  }
  .standings-table .pts-cell {
    font-weight: 700;
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .standings-table tr.highlight-row {
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
    font-weight: 700;
  }
  /* My own team (not the opponent, who only gets the grey highlight above):
     position and name in the accent colour, in the standings popup and in
     the standings blocks. The other columns keep the normal text
     colour so the (already accent-coloured) points column still stands out. */
  .standings-table tr.my-team-row .pos-cell,
  .standings-table tr.my-team-row .col-team {
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .form-modal-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding-top: 14px;
  }
  .form-badges-container {
    display: flex;
    gap: 10px;
    gap: clamp(5px, 2cqw, 10px);
    flex-wrap: nowrap;
    justify-content: center;
    width: 100%;
  }
  /* The pills reuse .badge-win/.badge-loss/.badge-draw for their colours.
     Cancel the absolute positioning those classes get for the centre badge,
     otherwise every pill is stacked/clipped outside the popup. */
  .form-badge-pill.badge-win,
  .form-badge-pill.badge-loss,
  .form-badge-pill.badge-draw {
    position: static;
    top: auto;
    left: auto;
    transform: none;
    margin-top: 0;
    white-space: normal;
  }
  .form-badge-pill {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 0 1 74px;
    min-width: 0;
    min-height: 72px;
    min-height: clamp(56px, 18cqw, 72px);
    padding: 8px 10px;
    padding: clamp(6px, 2cqw, 8px) clamp(3px, 1.5cqw, 10px);
    border-radius: 14px;
    border-radius: clamp(10px, 3.5cqw, 14px);
    box-sizing: border-box;
  }
  .pill-char {
    font-size: 2em;
    font-size: clamp(1.35em, 5.2cqw, 2em);
    font-weight: 800;
    line-height: 1;
  }
  .pill-label {
    font-size: 0.9em;
    font-size: clamp(0.68em, 2.5cqw, 0.9em);
    font-weight: 600;
    margin-top: 4px;
    text-transform: capitalize;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .form-streak-box {
    font-size: 0.9em;
    color: var(--secondary-text-color);
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.05));
    padding: 6px 14px;
    border-radius: 20px;
  }
  .streak-val {
    color: var(--primary-text-color);
    margin-left: 0;
  }
  .calendar-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .calendar-row {
    display: grid;
    grid-template-columns: 42px 1fr auto;
    align-items: center;
    gap: 8px;
    padding: 3px 8px;
    min-height: 44px;
    box-sizing: border-box;
    border-radius: 8px;
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.04));
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease, transform 0.1s ease;
    border-left: 3px solid transparent;
  }
  .calendar-row:hover {
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.12));
    transform: translateX(2px);
  }
  .calendar-row.highlight-row {
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
    border-left: 3px solid rgba(255, 255, 255, 0.18);
  }
  .calendar-row.next-match-row {
    border-left: 3px solid var(--ffbb-accent-color, #ff6b00);
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.12));
  }
  .calendar-col-round {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }
  .cal-round-tag {
    font-size: 0.78em;
    font-weight: 700;
    color: var(--secondary-text-color);
    line-height: 1;
  }
  .cal-team.bye-text {
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .cal-venue-pill {
    font-size: 0.65em;
    font-weight: 800;
    padding: 1px 3px;
    border-radius: 4px;
    line-height: 1;
    letter-spacing: 0.5px;
  }
  .pill-dom {
    background: rgba(46, 125, 50, 0.18);
    color: #2e7d32;
    color: color-mix(in srgb, #2e7d32 65%, var(--primary-text-color));
  }
  .pill-ext {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    color: var(--secondary-text-color);
  }
  .calendar-col-teams {
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow: hidden;
  }
  .cal-team-line {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow: hidden;
  }
  .cal-mini-logo {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    object-fit: contain;
    flex-shrink: 0;
    background: #ffffff;
    padding: 1px;
    box-sizing: border-box;
  }
  .cal-team {
    font-size: 0.84em;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .cal-team.my-team-text {
    font-weight: 700;
    color: var(--ffbb-accent-color, #ff6b00);
  }
  .calendar-col-meta {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
    align-self: stretch;
    text-align: right;
    min-width: 58px;
    padding: 4px 0;
    box-sizing: border-box;
  }
  .calendar-col-meta > :only-child {
    margin: auto 0;
  }
  .cal-score {
    font-weight: 800;
    font-size: 1.25em;
    color: var(--primary-text-color);
    line-height: 1;
    letter-spacing: 0.5px;
  }
  .cal-date {
    font-size: 0.84em;
    font-weight: 700;
    color: var(--secondary-text-color);
    line-height: 1.2;
    margin-top: 2px;
  }
  .cal-time {
    font-size: 0.9em;
    font-weight: 600;
    line-height: 1.2;
  }
  .cal-pending {
    font-size: 0.72em;
    font-weight: 600;
    line-height: 1.2;
    color: #546e7a;
  }
  .modal-empty-text {
    text-align: center;
    padding: 16px;
    color: var(--secondary-text-color);
    font-style: italic;
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;var ga=["unknown","unavailable"];function Pn(o,e){if(ht(o))return!1;let t=S(e);return!!t&&S(o?.engagement_id)===t}function ma(o){return o==null||o===""?"-":o}function zn(o){if(o==null||o==="")return"-";let e=Number(o);return Number.isFinite(e)?e>0?`+${e}`:String(e):o}function Fn(o){let e=Number(o);return o==null||o===""||!Number.isFinite(e)||e===0?"":e>0?"diff-pos":"diff-neg"}var Bn={matches:[{key:"table_played",fb:"J",full:"table_played_full",fullFb:"Games played",get:o=>o.played},{key:"table_wins",fb:"G",full:"table_wins_full",fullFb:"Wins",get:o=>o.wins??o.won},{key:"table_losses",fb:"P",full:"table_losses_full",fullFb:"Losses",get:o=>o.losses??o.lost},{key:"table_draws",fb:"N",full:"table_draws_full",fullFb:"Draws",get:o=>o.draws}],singles:[{key:"table_irregularities",fb:"I",full:"table_irregularities_full",fullFb:"Irregularities",get:o=>o.irregularities},{key:"table_penalties",fb:"P\xE9n.",full:"table_penalties_full",fullFb:"Penalties",get:o=>o.total_penalties},{key:"table_forfeits",fb:"For.",full:"table_forfeits_full",fullFb:"Forfeits",get:o=>o.forfeits},{key:"table_defaults",fb:"D\xE9f.",full:"table_defaults_full",fullFb:"Defaults",get:o=>o.defaults}],penalties:[{key:"table_referee",fb:"Arb",full:"table_referee_full",fullFb:"Referee penalties",get:o=>o.referee_penalties},{key:"table_coach",fb:"Ent",full:"table_coach_full",fullFb:"Coach penalties",get:o=>o.coach_penalties}],points:[{key:"table_scored",fb:"M",full:"table_scored_full",fullFb:"Points scored",get:o=>o.points_for},{key:"table_conceded",fb:"E",full:"table_conceded_full",fullFb:"Points conceded",get:o=>o.points_against},{key:"table_diff",fb:"D",full:"table_diff_full",fullFb:"Points difference",get:o=>o.points_diff,signed:!0}]};function Qt(o,e=!0){if(!e)return f;let t=I(o)||$;return d`
    <img
      class="col-team-logo"
      src=${t}
      alt=""
      @error=${a=>{let n=a.target;n.src.endsWith($)||(n.src=$)}}
    />
  `}function ht(o){return P(o?.team_name??o?.name)}function eo(o,e){return ht(o)?e("card.exempt","Bye"):o?.team_name||o?.name||"-"}function to({rows:o,teamId:e,displayTeamName:t,t:a,showLogos:n=!0}){let{matches:r,singles:s,penalties:l,points:i}=Bn,h=c=>a(`card.${c.key}`,c.fb),u=c=>a(`card.${c.full}`,c.fullFb),p=c=>d`<th class="sub-head" scope="col"><abbr title=${u(c)}>${h(c)}</abbr></th>`,g=(c,m)=>{let v=c.get(m);return c.signed?d`<td class="num ${Fn(v)}">${zn(v)}</td>`:d`<td class="num">${ma(v)}</td>`};return d`
    <div class="standings-scroll">
      <table class="standings-table standings-table-detailed">
        <thead>
          <tr class="group-row">
            <th class="col-pos" rowspan="2" scope="col">#</th>
            <th class="col-team" rowspan="2" scope="col">${a("card.table_team","Team")}</th>
            <th class="single-head" rowspan="2" scope="col">${a("card.table_pts","Pts")}</th>
            <th class="group-head" colspan=${r.length} scope="colgroup">${a("card.table_group_matches","Games")}</th>
            ${s.map(c=>d`<th class="single-head" rowspan="2" scope="col" title=${u(c)}><abbr title=${u(c)}>${h(c)}</abbr></th>`)}
            <th class="group-head" colspan=${l.length} scope="colgroup">${a("card.table_group_penalties","Penalties")}</th>
            <th class="group-head" colspan=${i.length} scope="colgroup">${a("card.table_group_points","Points")}</th>
          </tr>
          <tr class="sub-row">
            ${r.map(p)}
            ${l.map(p)}
            ${i.map(p)}
          </tr>
        </thead>
        <tbody>
          ${o.map(c=>{let m=Pn(c,e),v=m&&t?t:eo(c,a);return d`
              <tr class=${m?"highlight-row my-team-row":""}>
                <td class="pos-cell col-pos">${c.position||c.rank||"-"}</td>
                <td class="col-team">${Qt(c.logo_url,n)}<span>${v}</span></td>
                <td class="pts-cell">${ma(c.points??c.pts)}</td>
                ${r.map(y=>g(y,c))}
                ${s.map(y=>g(y,c))}
                ${l.map(y=>g(y,c))}
                ${i.map(y=>g(y,c))}
              </tr>
            `})}
        </tbody>
      </table>
    </div>
  `}function _a({standings:o,poule:e,competition:t,teamId:a,displayTeamName:n,accentColor:r,title:s,icon:l,compact:i,showLogos:h=!0,t:u}){let p=lt(o),g=e&&!ga.includes(e)?e:"",c=t&&!ga.includes(t)?t:"",m=s||u("card.standings_title","Standings"),v=l!==void 0?l:"mdi:format-list-numbered";return d`
    <ha-card class="standings-card ${i?"standings-compact":""}" style="--ffbb-accent-color: ${r};">
      <div class="standings-card-header">
        ${v?d`<ha-icon icon=${v}></ha-icon>`:f}
        <span>${m}${g?` \u2022 ${g}`:""}</span>
      </div>
      ${c?d`<div class="standings-card-subtitle">${c}</div>`:f}
      <div class="standings-card-body">
        ${p.length>0?to({rows:p,teamId:a,displayTeamName:n,t:u,showLogos:h}):d`<div class="standings-empty-text">${u("card.no_standings","No standings data available.")}</div>`}
      </div>
    </ha-card>
  `}var ba=oe`
  .standings-card {
    display: block;
    overflow: hidden;
  }
  .standings-card.standings-compact {
    margin-top: 12px;
  }
  .standings-card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 16px 4px;
    font-weight: 700;
    font-size: 1.05em;
    color: var(--primary-text-color);
  }
  .standings-card-header ha-icon {
    color: var(--ffbb-accent-color, #ff6b00);
    --mdc-icon-size: 20px;
  }
  /* Standing alone as the only card on the dashboard (display_mode
     "standings", compact === false), the title reads at the exact same
     size/weight as the match card's own header (.card-header in styles.js:
     1.7em, weight 600, 28px icon) instead of the smaller size used when
     this card sits under the match card ("both", compact === true). */
  .standings-card:not(.standings-compact) .standings-card-header {
    padding: 16px 16px 0 16px;
    font-size: 1.7em;
    font-weight: 600;
  }
  .standings-card:not(.standings-compact) .standings-card-header ha-icon {
    --mdc-icon-size: 28px;
  }
  .standings-card-subtitle {
    padding: 0 16px 6px;
    font-size: 0.82em;
    color: var(--secondary-text-color);
  }
  .standings-card-body {
    padding: 6px 8px 14px;
  }
  .standings-empty-text {
    text-align: center;
    padding: 16px;
    color: var(--secondary-text-color);
    font-style: italic;
  }

  /* ---- table layout --------------------------------------------------- */
  .standings-scroll {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  /* Inside the standings modal, .modal-body is already the scroll container:
     keeping overflow-x: auto on .standings-scroll traps the horizontal
     scrollbar at the bottom of the full table (below the vertical fold).
     Letting .modal-body own both axes keeps the horizontal scrollbar visible
     at the bottom of the popup at all times. */
  .modal-body .standings-scroll {
    overflow-x: visible;
  }
  .standings-table-detailed {
    min-width: 560px;
    font-variant-numeric: tabular-nums;
  }
  /* Only when the card sits right under the match card (display_mode
     "both") do we shrink the table to match the popup's simple standings
     table (0.85em). Standing alone as the only card on the dashboard, it
     keeps a normal card's text size instead -- see the "compact" doc
     comment on renderStandingsBlock. */
  .standings-compact .standings-table-detailed {
    font-size: 0.85em;
  }
  .standings-table-detailed th {
    padding: 8px 6px 4px;
    color: var(--primary-text-color);
    font-weight: 700;
    font-size: 0.78em;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    white-space: nowrap;
    border-bottom: none;
  }
  /* Not scoped to .standings-card: this must un-truncate the team name
     wherever the detailed table renders -- the standings card
     AND the popup opened from the rank badges (standings_popup_detailed) --
     so both look and behave identically (horizontal scroll via
     .standings-scroll, never wrapped, never an ellipsis).

     The compound selector (.standings-table.standings-table-detailed, both
     classes on the same <table>) is deliberate, not just
     ".standings-table-detailed .col-team": that has the SAME specificity
     (0,0,2,0) as the truncating base rule (.standings-table .col-team in
     styles.js), so it depends entirely on source order to win -- which, in
     practice, it did not (regression: this broke the standings card too,
     which the old .standings-card .standings-table .col-team selector,
     3 classes, had safely beaten on specificity alone regardless of order).
     Three class components here (.standings-table + .standings-table-detailed
     + .col-team) gives (0,0,3,0), reliably higher than the base rule's
     (0,0,2,0), independent of stylesheet order. */
  .standings-table.standings-table-detailed .col-team {
    text-align: left;
    min-width: 110px;
    max-width: none;
    white-space: nowrap;
    overflow: visible;
    text-overflow: clip;
  }
  /* Deliberately tiny and inline (not a flex layout on .col-team, which
     would fight the sticky/scroll positioning rules above and below this
     block): a 16px circle plus a small margin adds only ~2px to a
     ~29-31px detailed-table row, and 0px to a table using this same class
     elsewhere (styles.js's simple popup table) -- the point was adding
     logos without growing any row. Shared with that simple table via
     renderStandingsLogo() so both use one rule, not two that could drift. */
  /* Measured against real screenshots (popup: 27px row / 8px padding;
     detailed table: 31px row / 12px padding), both landed on ~19px of
     already-reserved text content height regardless of table -- 18px
     stays safely under that in both, so this grows the logo without
     growing either row. */
  .col-team-logo {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    object-fit: contain;
    vertical-align: middle;
    margin-right: 4px;
    background: #ffffff;
    padding: 1px;
    box-sizing: border-box;
  }
  .standings-table-detailed .col-team,
  .standings-table-detailed .col-pos {
    position: sticky;
    background: var(--card-background-color, var(--ha-card-background, #fff));
    z-index: 1;
  }
  .standings-table-detailed .col-pos {
    left: 0;
    width: 28px;
    min-width: 28px;
    box-sizing: border-box;
  }
  .standings-table-detailed .col-team {
    left: 28px;
  }
  .standings-table-detailed tr.highlight-row .col-pos,
  .standings-table-detailed tr.highlight-row .col-team {
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
  }
  .standings-table-detailed .group-row th {
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .standings-table-detailed .group-row th.group-head {
    border-bottom: 2px solid var(--ffbb-accent-color, #ff6b00);
  }
  .standings-table-detailed .group-head + .single-head,
  .standings-table-detailed .single-head + .group-head,
  .standings-table-detailed .group-head + .group-head {
    padding-left: 10px;
  }
  .standings-table-detailed .sub-row th {
    padding: 3px 6px 6px;
    font-size: 0.72em;
    font-weight: 600;
    color: var(--secondary-text-color);
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .standings-table-detailed .sub-row abbr,
  .standings-table-detailed .single-head abbr {
    text-decoration: none;
    cursor: help;
  }
  .standings-table-detailed td {
    padding: 6px 4px;
    white-space: nowrap;
  }
  .standings-table-detailed .diff-pos {
    color: var(--success-color, #43a047);
  }
  .standings-table-detailed .diff-neg {
    color: var(--error-color, #e53935);
  }

  /* Narrow screens: keep team names on a single line, let the table scroll
     horizontally instead of shrinking/wrapping the column. */
  @media (max-width: 600px) {
    .standings-card-body {
      padding-left: 4px;
      padding-right: 4px;
    }
    .standings-table-detailed .col-team {
      font-size: 0.92em;
    }
  }
`;var xe=[{id:"general",icon:"mdi:tune-variant",key:"editor.tab_general",fallback:"General"},{id:"appearance",icon:"mdi:palette-outline",key:"editor.tab_appearance",fallback:"Appearance & Logos"},{id:"ranking_links",icon:"mdi:trophy-outline",key:"editor.tab_ranking_links",fallback:"Ranking & Links"}],Un=["#ff6b00","#1e88e5","#1a237e","#e53935","#2e7d32","#7b1fa2","#ffb300","#37474f"],oo=class extends V{static get properties(){return{hass:{attribute:!1},_config:{state:!0},_translations:{state:!0},_activeTab:{state:!0}}}static get styles(){return oe`
      :host {
        display: block;
      }
      .editor-root {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .editor-banner {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
        border-left: 4px solid var(--editor-accent, #ff6b00);
      }
      .editor-banner-empty {
        color: var(--secondary-text-color);
        font-size: 0.9em;
      }
      .editor-banner-empty ha-icon {
        color: var(--editor-accent, #ff6b00);
        --mdc-icon-size: 22px;
        flex-shrink: 0;
      }
      .editor-banner-warning {
        border-left-color: var(--warning-color, #ffa600);
        background: rgba(255, 166, 0, 0.08);
        flex-wrap: wrap;
      }
      .editor-banner-warning ha-icon.banner-warn-icon {
        color: var(--warning-color, #ffa600);
        --mdc-icon-size: 22px;
        flex-shrink: 0;
      }
      .banner-warn-body {
        flex: 1 1 200px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .banner-warn-text {
        font-size: 0.86em;
        line-height: 1.35;
        color: var(--primary-text-color);
        word-break: break-word;
      }
      .banner-fix-btn {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid var(--warning-color, #ffa600);
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 0.82em;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        transition: background 0.15s ease, transform 0.1s ease;
      }
      .banner-fix-btn:hover {
        background: rgba(255, 166, 0, 0.16);
      }
      .banner-fix-btn ha-icon {
        --mdc-icon-size: 16px;
        color: var(--warning-color, #ffa600);
      }
      .banner-logo {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: contain;
        background: #ffffff;
        padding: 3px;
        box-sizing: border-box;
        flex-shrink: 0;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
      }
      .banner-info {
        flex: 1 1 auto;
        min-width: 0;
      }
      .banner-title-row {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .banner-team-name {
        font-weight: 700;
        font-size: 0.96em;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 100%;
      }
      .banner-pill {
        font-size: 0.7em;
        font-weight: 600;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(127, 127, 127, 0.16);
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .banner-subtitle {
        font-size: 0.8em;
        color: var(--secondary-text-color);
        margin-top: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .banner-rank {
        flex-shrink: 0;
        font-weight: 800;
        font-size: 0.86em;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1.5px solid var(--editor-accent, #ff6b00);
        color: var(--editor-accent, #ff6b00);
      }
      .editor-tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 4px;
        padding: 4px;
        border-radius: 12px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.16));
      }
      .editor-tab {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px 6px;
        border: none;
        border-radius: 9px;
        background: transparent;
        color: var(--secondary-text-color);
        font-family: inherit;
        font-size: 0.84em;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
        min-width: 0;
      }
      .editor-tab:hover {
        color: var(--primary-text-color);
      }
      .editor-tab[aria-selected="true"] {
        background: var(--card-background-color, #ffffff);
        color: var(--primary-text-color);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
      }
      .editor-tab ha-icon {
        --mdc-icon-size: 18px;
        flex-shrink: 0;
      }
      .editor-tab[aria-selected="true"] ha-icon {
        color: var(--editor-accent, #ff6b00);
      }
      .editor-tab-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .editor-panel {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .editor-section {
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
        border-radius: 12px;
        padding: 14px;
        background: var(--card-background-color, transparent);
      }
      .editor-section-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-weight: 700;
        font-size: 0.92em;
        color: var(--primary-text-color);
      }
      .editor-section-header ha-icon {
        --mdc-icon-size: 19px;
        color: var(--editor-accent, #ff6b00);
      }
      .editor-mode-hint {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
        color: var(--secondary-text-color);
        font-size: 0.82em;
        line-height: 1.35;
      }
      .editor-mode-hint ha-icon {
        --mdc-icon-size: 18px;
        color: var(--editor-accent, #ff6b00);
        flex-shrink: 0;
      }
      .color-picker-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.25));
      }
      .color-picker-control {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.84em;
        font-weight: 600;
        color: var(--primary-text-color);
        cursor: pointer;
      }
      .color-native-input {
        width: 34px;
        height: 34px;
        padding: 2px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        background: var(--card-background-color, #ffffff);
        cursor: pointer;
      }
      .color-presets-group {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .color-presets-label {
        font-size: 0.78em;
        color: var(--secondary-text-color);
      }
      .color-swatches {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .color-swatch {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.75);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.2);
        padding: 0;
        cursor: pointer;
        transition: transform 0.12s ease, box-shadow 0.12s ease;
      }
      .color-swatch:hover {
        transform: scale(1.12);
      }
      .color-swatch.active {
        box-shadow: 0 0 0 2px var(--primary-text-color);
        transform: scale(1.12);
      }
      .editor-tab:focus-visible,
      .banner-fix-btn:focus-visible,
      .color-swatch:focus-visible,
      .color-native-input:focus-visible {
        outline: 2px solid var(--editor-accent, #ff6b00);
        outline-offset: 2px;
      }
      .card-version {
        text-align: right;
        font-size: 0.75em;
        font-weight: 500;
        color: var(--secondary-text-color);
        margin-top: 4px;
        opacity: 0.6;
      }
      @media (max-width: 440px) {
        .editor-tab {
          flex-direction: column;
          gap: 3px;
          padding: 7px 4px;
          font-size: 0.76em;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .banner-fix-btn,
        .editor-tab,
        .color-swatch {
          transition: none;
        }
      }
    `}constructor(){super(),this.hass=void 0,this._config=void 0,this._translationsLang="fr",this._translations=be("fr"),this._activeTab="general"}setConfig(e){this._config={entity:"",...ze,...e}}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this.hass){let t=dt(this.hass);t!==this._translationsLang&&(this._translationsLang=t,this._translations=be(t))}}_t(e,t=""){return pt(this._translations,e,t)}_normalizeHex(e){let t=String(e??"").trim().toLowerCase();if(/^#[0-9a-f]{6}$/.test(t))return t;let a=t.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/);return a?`#${a[1]}${a[1]}${a[2]}${a[2]}${a[3]}${a[3]}`:""}_customColorHelper(){let e=this._t("editor.custom_accent_color_helper","Example: #1e88e5 or #ff6b00"),t=String(this._config?.custom_accent_color??"").trim();return t&&!Be(t)?`\u26A0 ${this._t("editor.custom_accent_color_invalid","Not a valid color: the default orange is used.")} ${e}`:e}_entityHelper(){let e=this._t("editor.entity_helper","Select any sensor belonging to the team"),t=String(this._config?.entity??"").trim(),a=this.hass?.states;if(!t||!a||Object.keys(a).length===0||Object.prototype.hasOwnProperty.call(a,t))return e;let n=this._t("editor.entity_missing",'"{entity}" no longer exists (probably renamed): select it again.').replace("{entity}",()=>t),r=this._suggestEntity(t,a);if(!r)return`\u26A0 ${n}`;let s=this._t("editor.entity_suggestion","Suggestion: {entity}").replace("{entity}",()=>r);return`\u26A0 ${n} ${s}`}_suggestEntity(e,t){let a=Fe(e,t,this.hass?.entities);return[a.poule,a.nextDate,...Object.values(a)].map(r=>r?.entity_id).find(r=>typeof r=="string"&&r.startsWith("sensor."))??""}_emitConfig(e){let t=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}_applySuggestedEntity(e){!this._config||!e||this._emitConfig({...this._config,entity:e})}_setCustomColor(e){this._config&&this._emitConfig({...this._config,accent_color:"custom",custom_accent_color:e})}_schemaFieldNames(e){let t=new Set;for(let a of e||[])if(Array.isArray(a.schema))for(let n of this._schemaFieldNames(a.schema))t.add(n);else a.name&&t.add(a.name);return t}_valueChanged(e,t=null){if(!this._config||!this.hass||!e.detail||e.detail.value===void 0)return;let a=e.detail.value,n=["entity","custom_team_name","title","icon","custom_accent_color","standings_title","standings_icon"],r,s=t?this._schemaFieldNames(t):null;if(s){r={...this._config};for(let i of s)i in a&&(r[i]=a[i]);for(let i of n)s.has(i)&&(!(i in a)||a[i]===void 0||a[i]===null)&&(r[i]="")}else{let i={...a};for(let h of n)(!(h in i)||i[h]===void 0||i[h]===null)&&(i[h]="");r={...this._config,...i}}let l=!s||s.has("logo_click_action");!this._config.disable_external_links&&r.disable_external_links?r.logo_click_action="none":l&&this._config.disable_external_links&&r.disable_external_links&&a.logo_click_action==="team_url"&&(r.disable_external_links=!1),this._emitConfig(r)}_onTabKeydown(e,t){let a=-1;if(e.key==="ArrowRight"?a=(t+1)%xe.length:e.key==="ArrowLeft"?a=(t-1+xe.length)%xe.length:e.key==="Home"?a=0:e.key==="End"&&(a=xe.length-1),a===-1)return;e.preventDefault();let n=xe[a];this._activeTab=n.id,this.updateComplete.then(()=>{this.shadowRoot?.querySelector(`[data-tab="${n.id}"]`)?.focus()})}_renderBanner(){let e=String(this._config?.entity??"").trim();if(!e)return d`
        <div class="editor-banner editor-banner-empty">
          <ha-icon icon="mdi:basketball"></ha-icon>
          <span>${this._t("editor.banner_empty","Select an FFBB team sensor below to get started.")}</span>
        </div>
      `;let t=this.hass?.states,a=!!(t&&Object.keys(t).length>0);if(a&&!Object.prototype.hasOwnProperty.call(t,e)){let v=this._t("editor.entity_missing",'"{entity}" no longer exists (probably renamed): select it again.').replace("{entity}",()=>e),y=this._suggestEntity(e,t);return d`
        <div class="editor-banner editor-banner-warning">
          <ha-icon class="banner-warn-icon" icon="mdi:alert-circle-outline"></ha-icon>
          <div class="banner-warn-body">
            <div class="banner-warn-text">${v}</div>
            ${y?d`
                  <button
                    type="button"
                    class="banner-fix-btn"
                    @click=${()=>this._applySuggestedEntity(y)}
                  >
                    <ha-icon icon="mdi:auto-fix"></ha-icon>
                    <span>${this._t("editor.banner_use_suggestion","Use {entity}").replace("{entity}",()=>y)}</span>
                  </button>
                `:f}
          </div>
        </div>
      `}let n=a?Fe(e,t,this.hass?.entities):null,r=H(n?.poule?.attributes?.team)||(a?t[e]?.attributes?.friendly_name:"")||e,s=String(this._config?.custom_team_name??"").trim(),l=s||r,i=H(n?.poule?.attributes?.competition),h=H(n?.poule?.state),u=[i,h].filter(Boolean).join(" \u2022 ")||e,p=n?.nextOpponent?.attributes?.team_logo_url||n?.lastOpponent?.attributes?.team_logo_url||n?.nextDate?.attributes?.team_logo_url||n?.lastDate?.attributes?.team_logo_url||st(n?.rank?.attributes?.standings,S(n?.poule?.attributes?.engagement_id))?.logo_url||null,g=I(p)||$,c=Number(n?.rank?.state),m=Number.isFinite(c)&&c>0;return d`
      <div class="editor-banner editor-banner-team">
        <img
          class="banner-logo"
          src=${g}
          alt=""
          @error=${v=>{let y=v.target;y.src.endsWith($)||(y.src=$)}}
        />
        <div class="banner-info">
          <div class="banner-title-row">
            <span class="banner-team-name">${l}</span>
            ${s?d`<span class="banner-pill">${this._t("editor.banner_custom_name_badge","Custom name")}</span>`:f}
          </div>
          <div class="banner-subtitle">${u}</div>
        </div>
        ${m?d`<span class="banner-rank">#${c}</span>`:f}
      </div>
    `}_renderTabs(){return d`
      <div class="editor-tabs" role="tablist">
        ${xe.map((e,t)=>{let a=this._activeTab===e.id;return d`
            <button
              type="button"
              class="editor-tab"
              role="tab"
              data-tab=${e.id}
              aria-selected=${a?"true":"false"}
              tabindex=${a?"0":"-1"}
              @click=${()=>{this._activeTab=e.id}}
              @keydown=${n=>this._onTabKeydown(n,t)}
            >
              <ha-icon icon=${e.icon}></ha-icon>
              <span class="editor-tab-label">${this._t(e.key,e.fallback)}</span>
            </button>
          `})}
      </div>
    `}_renderForm(e,t){let a=this._config.disable_external_links&&this._config.logo_click_action==="team_url"?{...this._config,logo_click_action:"none"}:this._config;return d`
      <ha-form
        class="editor-form"
        data-form=${t}
        .hass=${this.hass}
        .data=${a}
        .schema=${e}
        .computeLabel=${n=>n.label||n.title}
        .computeHelper=${n=>n.helper}
        @value-changed=${n=>this._valueChanged(n,e)}
      ></ha-form>
    `}_renderModeHint(){return d`
      <div class="editor-mode-hint">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <span>${this._t("editor.standings_only_hint",'"Standings card only" mode active: match-card-only options are hidden.')}</span>
      </div>
    `}_buildGeneralSchema(e){return[{name:"entity",label:this._t("editor.entity","FFBB team (sensor)"),helper:this._entityHelper(),selector:{entity:{filter:{integration:"ffbb_tracker",domain:"sensor"}}}},{name:"display_mode",label:this._t("editor.display_mode","Cards to display"),default:"match",selector:{select:{mode:"dropdown",options:[{value:"match",label:this._t("editor.display_mode_match","Match card only (default)")},{value:"standings",label:this._t("editor.display_mode_standings","Standings card only")},{value:"both",label:this._t("editor.display_mode_both","Match card + standings card")}]}}},...e?[]:[{name:"default_match_view",label:this._t("editor.default_match_view","Initial view"),default:"auto",selector:{select:{mode:"dropdown",options:[{value:"auto",label:this._t("editor.view_auto","Last match played until D+1")},{value:"next",label:this._t("editor.view_next","Always upcoming match")},{value:"last",label:this._t("editor.view_last","Last match (upcoming match at D-1)")}]}}},{name:"show_title",label:this._t("editor.show_title","Show title"),default:!0,selector:{boolean:{}}},...this._config.show_title!==!1?[{name:"title",label:this._t("editor.title","Title"),helper:this._t("editor.title_helper",'Leave blank for a dynamic default title ("Next match" / "Live match" / "Last match"). If filled in, it is shown as a prefix in front of that dynamic title.'),selector:{text:{}}},{name:"icon",label:this._t("editor.icon","Icon"),selector:{icon:{}}}]:[],{name:"show_header",label:this._t("editor.show_header","Show header / Round"),default:!0,selector:{boolean:{}}},{name:"show_form",label:this._t("editor.show_form","Show recent form"),default:!0,selector:{boolean:{}}},{name:"show_venue",label:this._t("editor.show_venue","Show venue"),default:!0,selector:{boolean:{}}}]]}_buildColorSchema(){return[{name:"custom_team_name",label:this._t("editor.custom_team_name","Custom name for my team"),helper:this._t("editor.custom_team_name_helper","Leave blank to keep official FFBB team name"),selector:{text:{}}},{name:"accent_color",label:this._t("editor.accent_color","Accent color"),default:"default",selector:{select:{mode:"dropdown",options:[{value:"default",label:this._t("editor.accent_color_default","Basketball orange (default)")},{value:"theme",label:this._t("editor.accent_color_theme","Home Assistant theme")},{value:"custom",label:this._t("editor.accent_color_custom","Custom color")}]}}},...this._config.accent_color==="custom"?[{name:"custom_accent_color",label:this._t("editor.custom_accent_color","Custom color code (HEX)"),helper:this._customColorHelper(),selector:{text:{}}}]:[]]}_buildLogoSchema(e){return[...e?[]:[{name:"logo_size",label:this._t("editor.logo_size","Team logo size"),default:"medium",selector:{select:{mode:"dropdown",options:[{value:"small",label:this._t("editor.logo_size_small","Small")},{value:"medium",label:this._t("editor.logo_size_medium","Medium (default)")},{value:"large",label:this._t("editor.logo_size_large","Large")},{value:"extra_large",label:this._t("editor.logo_size_extra_large","Extra Large")}]}}},{name:"show_watermark",label:this._t("editor.show_watermark","Transparent background logos"),default:!0,selector:{boolean:{}}},{name:"show_calendar_logos",label:this._t("editor.show_calendar_logos","Team logos in the calendar rows"),default:!0,selector:{boolean:{}}}],{name:"show_standings_logos",label:this._t("editor.show_standings_logos","Team logos in standings rows (popup and standings card)"),default:!0,selector:{boolean:{}}}]}_buildRankingSchema(){return[{name:"show_rank",label:this._t("editor.show_rank","Show team ranking"),default:!0,selector:{boolean:{}}},...this._config.show_rank!==!1?[{name:"rank_badge_style",label:this._t("editor.rank_badge_style","Rank badge style"),default:"outline",selector:{select:{mode:"dropdown",options:[{value:"none",label:this._t("editor.rank_badge_none","Neutral (no podium)")},{value:"outline",label:this._t("editor.rank_badge_outline","Outline (gold, silver, bronze) \u2014 (default)")},{value:"solid",label:this._t("editor.rank_badge_solid","Solid metallic (gold, silver, bronze)")}]}}},{name:"standings_popup_detailed",label:this._t("editor.standings_popup_detailed","Detailed standings in popup"),helper:this._t("editor.standings_popup_detailed_helper","Show the full table (same columns as the secondary standings card) instead of the simple one."),default:!1,selector:{boolean:{}}}]:[]]}_buildStandingsCardSchema(){return[{name:"standings_title",label:this._t("editor.standings_title","Standings card title"),helper:this._t("editor.standings_title_helper","Leave blank for the default title"),selector:{text:{}}},{name:"standings_icon",label:this._t("editor.standings_icon","Standings card icon"),selector:{icon:{}}},{name:"show_standings_logos",label:this._t("editor.show_standings_logos","Team logos in standings rows (popup and standings card)"),default:!0,selector:{boolean:{}}}]}_buildInteractionsSchema(){return[{name:"logo_click_action",label:this._t("editor.logo_click_action","Action on match logos click"),helper:this._t("editor.logo_click_action_helper","Choose what opens when clicking a team logo on the match card."),default:"team_url",selector:{select:{mode:"dropdown",options:[{value:"none",label:this._t("editor.logo_action_none","No action")},{value:"team_url",label:this._t("editor.logo_action_team_url","Official FFBB team page")},{value:"more-info",label:this._t("editor.logo_action_more_info","Detailed view (more-info)")}]}}},{name:"disable_external_links",label:this._t("editor.disable_external_links","Disable external links"),helper:this._t("editor.disable_external_links_helper","Prevents opening external tabs (Google Maps, Google Calendar, FFBB pages). Internal popups stay active."),default:!1,selector:{boolean:{}}}]}_renderColorPicker(){if(this._config.accent_color!=="custom")return f;let e=this._normalizeHex(this._config.custom_accent_color),t=e||"#ff6b00",a=this._t("editor.color_picker_label","Pick a color");return d`
      <div class="color-picker-row">
        <label class="color-picker-control">
          <input
            type="color"
            class="color-native-input"
            aria-label=${a}
            .value=${t}
            @input=${n=>this._setCustomColor(n.target.value)}
          />
          <span>${a}</span>
        </label>
        <div class="color-presets-group">
          <span class="color-presets-label">${this._t("editor.color_presets_label","Quick colors")}</span>
          <div class="color-swatches">
            ${Un.map(n=>{let r=e===n;return d`
                <button
                  type="button"
                  class="color-swatch ${r?"active":""}"
                  style="background-color: ${n};"
                  title=${n}
                  aria-label=${n}
                  aria-pressed=${r?"true":"false"}
                  @click=${()=>this._setCustomColor(n)}
                ></button>
              `})}
          </div>
        </div>
      </div>
    `}_renderActivePanel(e){let t=e==="standings";return this._activeTab==="appearance"?d`
        <div class="editor-panel" role="tabpanel">
          ${t?this._renderModeHint():f}
          <div class="editor-section" data-section="color">
            <div class="editor-section-header">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>${this._t("editor.color_section","Identity & Colors")}</span>
            </div>
            ${this._renderForm(this._buildColorSchema(),"color")}
            ${this._renderColorPicker()}
          </div>
          <div class="editor-section" data-section="logo">
            <div class="editor-section-header">
              <ha-icon icon="mdi:shield-account"></ha-icon>
              <span>${this._t("editor.logo_section","Logos")}</span>
            </div>
            ${this._renderForm(this._buildLogoSchema(t),"logo")}
          </div>
        </div>
      `:this._activeTab==="ranking_links"?d`
        <div class="editor-panel" role="tabpanel">
          ${t?this._renderModeHint():f}
          ${t?f:d`
                <div class="editor-section" data-section="ranking">
                  <div class="editor-section-header">
                    <ha-icon icon="mdi:format-list-numbered"></ha-icon>
                    <span>${this._t("editor.ranking_section","Ranking")}</span>
                  </div>
                  ${this._renderForm(this._buildRankingSchema(),"ranking")}
                </div>
              `}
          ${e!=="match"?d`
                <div class="editor-section" data-section="standings_card">
                  <div class="editor-section-header">
                    <ha-icon icon="mdi:card-multiple-outline"></ha-icon>
                    <span>${this._t("editor.standings_card_section","Standings card")}</span>
                  </div>
                  ${this._renderForm(this._buildStandingsCardSchema(),"standings_card")}
                </div>
              `:f}
          ${t?f:d`
                <div class="editor-section" data-section="interactions">
                  <div class="editor-section-header">
                    <ha-icon icon="mdi:gesture-tap-button"></ha-icon>
                    <span>${this._t("editor.interactions_section","Interactions & Links")}</span>
                  </div>
                  ${this._renderForm(this._buildInteractionsSchema(),"interactions")}
                </div>
              `}
        </div>
      `:d`
      <div class="editor-panel" role="tabpanel">
        <div class="editor-section" data-section="general">
          ${this._renderForm(this._buildGeneralSchema(t),"general")}
        </div>
        ${t?this._renderModeHint():f}
      </div>
    `}render(){if(!this.hass||!this._config)return d``;let e=_e(this._config),t=Xt(this._config);return d`
      <div class="editor-root" style="--editor-accent: ${t};">
        ${this._renderBanner()}
        ${this._renderTabs()}
        ${this._renderActivePanel(e)}
        <div class="card-version">FFBB Tracker Card v${Pe}</div>
      </div>
    `}};customElements.get("ffbb-tracker-card-editor")||customElements.define("ffbb-tracker-card-editor",oo);var ao=class extends V{static get properties(){return{hass:{attribute:!1},_config:{state:!0},_activeModal:{state:!0},_manualView:{state:!0},_matchIndex:{state:!0}}}constructor(){super(),this.hass=void 0,this.preview=void 0,this._config=void 0,this._warnedAccentColor=null,this._translationsLang="en",this._translations=be("en"),this._activeModal=null,this._manualView=null,this._matchIndex=null,this._modalTrigger=null}static async getConfigElement(){return document.createElement("ffbb-tracker-card-editor")}static getStubConfig(e){return{entity:ra(e),...ze}}getCardSize(){let e=this._config?this._resolveEntities():null;return la({config:this._config,standings:e?.rank?.attributes?.standings})}getGridOptions(){return{columns:12,min_columns:9,min_rows:3}}setConfig(e){if(!e||!e.entity)throw new Error("Please define an entity from the FFBB Tracker integration.");let t={...ze,...e},a=this._config;a&&((a.entity!==t.entity||a.default_match_view!==t.default_match_view)&&(this._matchIndex=null,this._manualView=null),(a.entity!==t.entity||_e(t)==="standings")&&(this._activeModal=null)),this._config=t,this._warnIfInvalidAccentColor()}_warnIfInvalidAccentColor(){let{accent_color:e,custom_accent_color:t}=this._config,a=String(t??"").trim();e!=="custom"||!a||Be(a)||this._warnedAccentColor!==a&&(this._warnedAccentColor=a,console.warn(`[FFBB Tracker Card] custom_accent_color "${a}" is not a valid CSS color (use e.g. #1e88e5 or "blue"): the default orange is used.`))}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this.hass){let t=dt(this.hass);t!==this._translationsLang&&(this._translationsLang=t,this._translations=be(t))}}_t(e,t=""){return pt(this._translations,e,t)}_colon(){return this._translationsLang==="fr"?"\xA0:":":"}_getRankClass(e){if(!e||this._config?.rank_badge_style==="none")return"";let a=String(e).trim().match(/^(\d+)/);if(!a)return"";let n=parseInt(a[1],10);return n===1?"rank-gold":n===2?"rank-silver":n===3?"rank-bronze":""}_resolveEntities(){return Fe(this._config.entity,this.hass?.states,this.hass?.entities)}_localeInfo(){let e=this.hass?.locale?.language||this.hass?.language||"en-US";return{language:e,hour12:ca(this.hass?.locale?.time_format,e)}}_formatDate(e){let{language:t,hour12:a}=this._localeInfo();return Zt(e,t,{hour12:a,timeZone:Gt(this.hass)})}_openMaps(e,t,a=""){if(this._config?.disable_external_links)return;let n=encodeURIComponent(a?.trim()||`${e} ${t}`.trim());window.open(`https://www.google.com/maps/search/?api=1&query=${n}`,"_blank","noreferrer")}_openCalendar(e,t,a,n,r,s=""){if(this._config?.disable_external_links||!e||e==="unknown"||e==="unavailable")return;let l=new Date(e);if(isNaN(l.getTime()))return;let i=new Date(l.getTime()+7200*1e3),h=m=>m.toISOString().replace(/[-:]|\.\d{3}/g,""),u=`${t} vs ${a}`,p=s?.trim()||`${n} ${r}`.trim(),g=this._t("card.calendar_details","FFBB match: {home} vs {away}").replace(/\{(home|away)\}/g,(m,v)=>v==="home"?t:a),c=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(u)}&dates=${h(l)}/${h(i)}&details=${encodeURIComponent(g)}&location=${encodeURIComponent(p)}`;window.open(c,"_blank","noreferrer")}_handleLogoClick(e,t,a){if(P(a)||a===this._t("card.exempt","Bye"))return;let n=this._config.logo_click_action||"team_url";if(n==="team_url"){if(this._config?.disable_external_links)return;t?window.open(t,"_blank","noreferrer"):(console.warn(`[FFBB Tracker Card] No URL found for team: "${a}".`),e&&this._fireMoreInfo(e))}else n==="more-info"&&e&&this._fireMoreInfo(e)}_fireMoreInfo(e){let t=new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}});this.dispatchEvent(t)}_openModal(e){this._modalTrigger=this.shadowRoot?.activeElement??null,this._activeModal=e}_closeModal(){this._activeModal=null}updated(e){if(super.updated(e),!e.has("_activeModal"))return;let t=e.get("_activeModal");if(this._activeModal&&!t)this.shadowRoot?.querySelector(".modal-card")?.focus();else if(!this._activeModal&&t){let a=this._modalTrigger;this._modalTrigger=null,a&&a.isConnected&&typeof a.focus=="function"&&a.focus()}}_onModalKeydown(e){if(e.key==="Escape"){e.stopPropagation(),this._closeModal();return}if(e.key!=="Tab")return;let t=e.currentTarget.querySelector(".modal-card");if(!t)return;let a=[...t.querySelectorAll('[tabindex]:not([tabindex="-1"])')];if(a.length===0){e.preventDefault(),t.focus();return}let n=a[0],r=a[a.length-1],s=this.shadowRoot?.activeElement;e.shiftKey&&(s===n||s===t)?(e.preventDefault(),r.focus()):!e.shiftKey&&s===r&&(e.preventDefault(),n.focus())}_setManualView(e){this._manualView=e,this._matchIndex=null}_handleChevronClick(e,t){if(!(e==="prev"&&t.canGoPrev===!1||e==="next"&&t.canGoNext===!1))if(t.hasCalendar&&t.calendarMatches.length>1){let a=e==="prev"?t.chevronPrevIndex:t.chevronNextIndex;if(Number.isInteger(a)&&a>=0&&a<t.calendarMatches.length){this._matchIndex=a;let n=t.calendarMatches[a],r=!!(n.score||n.home_score!=null&&n.away_score!=null);this._manualView=n.is_played||r?"last":"next"}}else this._setManualView(e==="prev"?"last":"next")}_selectCalendarMatch(e,t){let a=this._config?this._resolveEntities():null;a?.matchInProgress&&a.matchInProgress.state==="on"||(this._matchIndex=e,this._manualView=t?"last":"next"),this._closeModal()}_onKeyActivate(e){return t=>{(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}}_extractCalendarMatches(e){let t=this._config.entity?this.hass?.states[this._config.entity]:null;return qt(e,t)}_renderScoreParts(e){let t=d`<span class="score-mine">${e.my}</span>`,a=d`<span class="score-theirs">${e.opponent}</span>`,n=d`<span class="score-sep"> - </span>`;return e.mineFirst===!1?d`${a}${n}${t}`:d`${t}${n}${a}`}_renderModal(e,t,a,n){if(!this._activeModal)return d``;if(this._activeModal==="standings"){let r=e.rank?.attributes?.standings||[],s=lt(r),l=H(e.poule?.attributes?.competition),i=H(e.poule?.state),h=(p,g)=>{let c=S(g);return!!c&&S(p?.engagement_id)===c},u=!!this._config?.standings_popup_detailed;return d`
        <div
          class="modal-backdrop"
          @click=${this._closeModal}
          @keydown=${this._onModalKeydown}
        >
          <div
            class="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ffbb-modal-title"
            tabindex="-1"
            @click=${p=>p.stopPropagation()}
          >
            <div class="modal-header">
              <div class="modal-title" id="ffbb-modal-title">
                <ha-icon icon="mdi:format-list-numbered"></ha-icon>
                <span>${this._t("card.standings_title","Standings")} ${i?`\u2022 ${i}`:""}</span>
              </div>
              <ha-icon
                class="modal-close-btn"
                icon="mdi:close"
                @click=${this._closeModal}
                @keydown=${this._onKeyActivate(this._closeModal)}
                role="button"
                tabindex="0"
                aria-label=${this._t("card.close","Close")}
              ></ha-icon>
            </div>
            ${l?d`<div class="modal-subtitle">${l}</div>`:""}
            <div class="modal-body" tabindex="0">
              ${s.length===0?d`
                    <div class="modal-empty-text">
                      ${this._t("card.no_standings","No standings data available.")}
                    </div>
                  `:u?to({rows:s,teamId:t,displayTeamName:n,t:(p,g)=>this._t(p,g),showLogos:this._config.show_standings_logos!==!1}):d`
                    <table class="standings-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th class="col-team">${this._t("card.table_team","Team")}</th>
                          <th>${this._t("card.table_pts","Pts")}</th>
                          <th>${this._t("card.table_played","J")}</th>
                          <th>${this._t("card.table_wins","G")}</th>
                          <th>${this._t("card.table_losses","P")}</th>
                          <th>${this._t("card.table_draws","N")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${s.map(p=>{let g=ht(p),c=!g&&h(p,t),m=c||!g&&h(p,a),v=c&&n?n:eo(p,(y,k)=>this._t(y,k));return d`
                            <tr class=${[m?"highlight-row":"",c?"my-team-row":""].filter(Boolean).join(" ")}>
                              <td class="pos-cell">${p.position||p.rank||"-"}</td>
                              <td class="col-team">${Qt(p.logo_url,this._config.show_standings_logos!==!1)}<span>${v}</span></td>
                              <td class="pts-cell">${p.points??p.pts??"-"}</td>
                              <td>${p.played??"-"}</td>
                              <td>${p.wins??p.won??"-"}</td>
                              <td>${p.losses??p.lost??"-"}</td>
                              <td>${p.draws??"0"}</td>
                            </tr>
                          `})}
                      </tbody>
                    </table>
                  `}
            </div>
          </div>
        </div>
      `}if(this._activeModal==="form"){let r=e.form?.state,s=r&&r!=="unknown"&&r!=="unavailable",l=s?r:"",i=this.hass?.config?.language||"",h={win:this._t("card.form_letter_win","W"),loss:this._t("card.form_letter_loss","L"),draw:this._t("card.form_letter_draw","D")},u=s?nt(e.form?.attributes?.current_streak||"",i,h):"",p=l.split("-").filter(Boolean);return d`
        <div
          class="modal-backdrop"
          @click=${this._closeModal}
          @keydown=${this._onModalKeydown}
        >
          <div
            class="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ffbb-modal-title"
            tabindex="-1"
            @click=${g=>g.stopPropagation()}
          >
            <div class="modal-header">
              <div class="modal-title" id="ffbb-modal-title">
                <ha-icon icon="mdi:chart-timeline-variant"></ha-icon>
                <span>${this._t("card.form_title","Recent form details")}</span>
              </div>
              <ha-icon
                class="modal-close-btn"
                icon="mdi:close"
                @click=${this._closeModal}
                @keydown=${this._onKeyActivate(this._closeModal)}
                role="button"
                tabindex="0"
                aria-label=${this._t("card.close","Close")}
              ></ha-icon>
            </div>
            <div class="modal-body form-modal-content" tabindex="0">
              ${p.length>0?d`
                    <div class="form-badges-container">
                      ${p.map(g=>{let c=na(g,i),m=`badge-${c}`,v=this._t(`card.${c}`,c),y=at(g,i,h);return d`
                          <div class="form-badge-pill ${m}">
                            <span class="pill-char">${y}</span>
                            <span class="pill-label">${v}</span>
                          </div>
                        `})}
                    </div>
                    ${u?d`
                          <div class="form-streak-box">
                            <span class="streak-label">${this._t("card.current_streak","Current streak")}${this._colon()}</span>
                            <strong class="streak-val">${u}</strong>
                          </div>
                        `:""}
                  `:d`
                    <div class="modal-empty-text">
                      ${this._t("card.no_form","No recent form data available.")}
                    </div>
                  `}
            </div>
          </div>
        </div>
      `}if(this._activeModal==="calendar"){let r=this._extractCalendarMatches(e),s=H(e.poule?.attributes?.competition),l=H(e.poule?.state),i=new Date,h=Yt(e),u=Jt(r,i,h),p=e.nextOpponent?.attributes?.team_logo_url||e.lastOpponent?.attributes?.team_logo_url||e.nextDate?.attributes?.team_logo_url||$,g=e.rank?.attributes?.standings;return d`
        <div
          class="modal-backdrop"
          @click=${this._closeModal}
          @keydown=${this._onModalKeydown}
        >
          <div
            class="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ffbb-modal-title"
            tabindex="-1"
            @click=${c=>c.stopPropagation()}
          >
            <div class="modal-header">
              <div class="modal-title" id="ffbb-modal-title">
                <ha-icon icon="mdi:calendar-month-outline"></ha-icon>
                <span>${this._t("card.calendar_title","Season schedule")} ${l?`\u2022 ${l}`:""}</span>
              </div>
              <ha-icon
                class="modal-close-btn"
                icon="mdi:close"
                @click=${this._closeModal}
                @keydown=${this._onKeyActivate(this._closeModal)}
                role="button"
                tabindex="0"
                aria-label=${this._t("card.close","Close")}
              ></ha-icon>
            </div>
            ${s?d`<div class="modal-subtitle">${s}</div>`:""}
            <div class="modal-body" tabindex="0">
              ${r.length>0?d`
                    <div class="calendar-list">
                      ${r.map((c,m)=>{let v=c.home_team||"-",y=c.away_team||"-",k=!!c.is_exempt||P(c.home_team)||P(c.away_team),R=k?"":c.score||(c.home_score!=null&&c.away_score!=null?`${c.home_score} - ${c.away_score}`:""),z=this._formatDate(c.date||c.datetime),{isHomeMyTeam:E,isAwayMyTeam:L}=Vt(c,t),x=E||L,C=!!(c.is_played||R),w=null;k&&(E!==L?w=E?"away":"home":w=P(v)?"home":"away");let G=this._t("card.exempt","Bye"),W=w==="home"?G:v,He=w==="away"?G:y,K=m===u,Y=!!c.is_stale&&!k&&!C,Q=!Y&&it(c,i,h),ie=w==="home"?$:ct({teamId:E?t:c.home_engagement_id,matchLogo:c.home_logo||c.home_team_logo,isMyTeam:E,myTeamLogo:p,nextOpponentId:e.nextOpponent?.attributes?.opponent_engagement_id,nextOpponentLogo:e.nextOpponent?.attributes?.opponent_logo_url,lastOpponentId:e.lastOpponent?.attributes?.opponent_engagement_id,lastOpponentLogo:e.lastOpponent?.attributes?.opponent_logo_url,standings:g}),F=w==="away"?$:ct({teamId:L?t:c.away_engagement_id,matchLogo:c.away_logo||c.away_team_logo,isMyTeam:L,myTeamLogo:p,nextOpponentId:e.nextOpponent?.attributes?.opponent_engagement_id,nextOpponentLogo:e.nextOpponent?.attributes?.opponent_logo_url,lastOpponentId:e.lastOpponent?.attributes?.opponent_engagement_id,lastOpponentLogo:e.lastOpponent?.attributes?.opponent_logo_url,standings:g}),N="";return k?N="":E?N="home":L&&(N="away"),d`
                          <div
                            class="calendar-row ${x?"highlight-row":""} ${K?"next-match-row":""} ${k?"bye-row":""}"
                            @click=${()=>this._selectCalendarMatch(m,C)}
                            @keydown=${this._onKeyActivate(()=>this._selectCalendarMatch(m,C))}
                            role="button"
                            tabindex="0"
                            aria-label="${E&&n?n:W} vs ${L&&n?n:He}"
                          >
                            <div class="calendar-col-round">
                              <span class="cal-round-tag">${this._t("card.round_short","R")}${c.round||"-"}</span>
                              ${N?d`<span class="cal-venue-pill ${N==="home"?"pill-dom":"pill-ext"}">${N==="home"?this._t("card.home_short","HOME"):this._t("card.away_short","AWAY")}</span>`:""}
                            </div>
                            <div class="calendar-col-teams">
                              <div class="cal-team-line">
                                ${this._config.show_calendar_logos!==!1?d`
                                      <img
                                        class="cal-mini-logo"
                                        src=${ie}
                                        alt=""
                                        @error=${O=>{let T=O.target;T.src.endsWith($)||(T.src=$)}}
                                      />
                                    `:f}
                                <span class="cal-team ${E?"my-team-text":""} ${w==="home"?"bye-text":""}">${E&&n?n:W}</span>
                              </div>
                              <div class="cal-team-line">
                                ${this._config.show_calendar_logos!==!1?d`
                                      <img
                                        class="cal-mini-logo"
                                        src=${F}
                                        alt=""
                                        @error=${O=>{let T=O.target;T.src.endsWith($)||(T.src=$)}}
                                      />
                                    `:f}
                                <span class="cal-team ${L?"my-team-text":""} ${w==="away"?"bye-text":""}">${L&&n?n:He}</span>
                              </div>
                            </div>
                            <div class="calendar-col-meta">
                              ${R?d`
                                    ${z?d`<div class="cal-date">${z.day}</div>`:f}
                                    <div class="cal-score">
                                      ${(()=>{let O=x?jt(R,E):null;return O?this._renderScoreParts(O):R})()}
                                    </div>
                                  `:z?d`
                                    <div class="cal-date">${z.day}</div>
                                    ${Y?d`<div class="cal-pending" title=${this._t("card.postponed","Postponed")}>${this._t("card.postponed","Postponed")}</div>`:Q?d`<div class="cal-pending" title=${this._t("card.result_pending","Result pending")}>${this._t("card.result_pending_short","Pending")}</div>`:d`<div class="cal-time">${k?"-":z.time}</div>`}
                                  `:d`<div class="cal-date">-</div>`}
                            </div>
                          </div>
                        `})}
                    </div>
                  `:d`
                    <div class="modal-empty-text">
                      ${this._t("card.no_calendar","No schedule available.")}
                    </div>
                  `}
            </div>
          </div>
        </div>
      `}return d``}_computeViewModel(e){let{language:t,hour12:a}=this._localeInfo();return da({entities:e,config:this._config,manualView:this._manualView,matchIndex:this._matchIndex,states:this.hass?.states,lang:this._translationsLang,locale:t,hour12:a,timeZone:Gt(this.hass),t:(n,r)=>this._t(n,r),instanceLanguage:this.hass?.config?.language||"",isPreview:!!(this.preview||this.parentElement?.tagName==="HUI-CARD-PREVIEW"||this.closest&&this.closest("hui-card-preview"))})}render(){if(!this.hass||!this._config)return d``;let e=this._resolveEntities();if(!e)return d`
        <ha-card class="card-warning">
          ${this._t("card.not_configured","Card not configured")}
        </ha-card>
      `;let t=this._computeViewModel(e);return d`
      ${t.displayMode!=="standings"?d`
            <ha-card style="--ffbb-accent-color: ${t.accentColor};">
              ${this._renderHeader(t)}

              <div class="container">
                ${this._renderWatermark(t)}
                ${this._renderMatchHeader(t)}
                ${this._renderMatchArea(t)}
                ${this._renderFooter(t)}
              </div>

              ${this._renderModal(e,t.teamId,t.opponentId,t.configuredTeamName)}
            </ha-card>
          `:f}

      ${t.displayMode!=="match"?_a({standings:e.rank?.attributes?.standings,poule:e.poule?.state,competition:e.poule?.attributes?.competition,teamId:t.teamId,displayTeamName:t.configuredTeamName,accentColor:t.accentColor,title:t.standingsTitle,icon:t.standingsIcon,compact:t.displayMode==="both",showLogos:this._config.show_standings_logos!==!1,t:(a,n)=>this._t(a,n)}):f}
    `}_renderHeader(e){let{showTitle:t,titleText:a,titleIcon:n}=e;return d`
      ${t&&(a||n)?d`
            <div class="card-header">
              ${n?d`<ha-icon .icon=${n}></ha-icon>`:""}
              ${a?d`<span class="card-header-title">${a}</span>`:""}
            </div>
          `:""}
    `}_renderWatermark(e){let{leftLogo:t,rightLogo:a}=e;return d`
      ${this._config.show_watermark?d`
            <img
              class="watermark watermark-left"
              src=${t}
              alt=""
              aria-hidden="true"
              @error=${n=>n.target.style.display="none"}
              @load=${n=>n.target.style.display=""}
            />
            <img
              class="watermark watermark-right"
              src=${a}
              alt=""
              aria-hidden="true"
              @error=${n=>n.target.style.display="none"}
              @load=${n=>n.target.style.display=""}
            />
          `:""}
    `}_renderMatchHeader(e){let{competition:t,pouleName:a,roundNumber:n}=e;return d`
      ${this._config.show_header?d`
            <div class="header">
              ${t||a?d`
                    <div class="header-main">
                      <span class="competition">${t}</span>
                      ${a?d`<span class="poule">${t?"\u2022 ":""}${a}</span>`:""}
                    </div>
                  `:""}
              <div
                class="header-round clickable-round"
                @click=${()=>this._openModal("calendar")}
                @keydown=${this._onKeyActivate(()=>this._openModal("calendar"))}
                role="button"
                tabindex="0"
                aria-label=${this._t("card.view_calendar","View full season schedule")}
                title=${this._t("card.view_calendar","View full season schedule")}
              >
                <span>${n?`${this._t("card.round","Round")} ${n}`:this._t("card.calendar_title","Schedule")}</span>
                <ha-icon icon="mdi:calendar-month-outline" class="round-cal-icon"></ha-icon>
              </div>
            </div>
          `:""}
    `}_renderMatchArea(e){let{isLive:t,canToggleView:a,isPostMatch:n,isGameDay:r,leftName:s,rightName:l,leftLogo:i,rightLogo:h,leftUrl:u,rightUrl:p,leftEntityId:g,rightEntityId:c,gymName:m,gymCity:v,gymAddress:y,dateFormatted:k,logoSizeClass:R,showRank:z,leftRank:E,rightRank:L,isCalendarClickable:x,isLogoClickable:C,hasStandingsData:w}=e,G=this._t("card.view_previous_match","Show previous match"),W=this._t("card.view_next_match","Show next match"),K=this._config?.rank_badge_style==="solid"?"rank-solid":"",Y=this._t("card.exempt","Bye"),Q=e.isExempt&&!e.isHome||P(s)||s===Y,ie=e.isExempt&&e.isHome||P(l)||l===Y,F=!!(C&&!Q),N=!!(C&&!ie);return d`
      <div class="match-area">
        <div class="team-logo-cell cell-left">
          <div
            class="logo-box ${R} ${F?"clickable":""}"
            @click=${()=>{F&&this._handleLogoClick(g,u,s)}}
            @keydown=${F?this._onKeyActivate(()=>this._handleLogoClick(g,u,s)):f}
            role=${F?"button":f}
            tabindex=${F?"0":f}
            aria-label=${F?this._t("card.view_team","View {team}").replace("{team}",s):f}
          >
            <img
              class="logo"
              src=${i}
              alt=""
              @error=${O=>{let T=O.target;T.src.endsWith($)||(T.src=$)}}
            />
          </div>
        </div>

        <div class="center-meta-wrapper">
          ${a?d`
                <ha-icon
                  icon="mdi:chevron-left"
                  class="nav-chevron nav-chevron-left ${e.canGoPrev?"":"disabled"}"
                  @click=${()=>this._handleChevronClick("prev",e)}
                  @keydown=${this._onKeyActivate(()=>this._handleChevronClick("prev",e))}
                  role="button"
                  tabindex=${e.canGoPrev?"0":"-1"}
                  aria-disabled=${e.canGoPrev?f:"true"}
                  aria-label=${G}
                  title=${G}
                ></ha-icon>
              `:""}

          <div
            class="center-meta ${x?"clickable":""}"
            @click=${()=>{x&&this._openCalendar(e.targetDateStr,s,l,m,v,y)}}
            @keydown=${x?this._onKeyActivate(()=>this._openCalendar(e.targetDateStr,s,l,m,v,y)):f}
            role=${x?"button":f}
            tabindex=${x?"0":f}
            aria-label=${x?this._t("card.add_to_calendar","Add to Google Calendar"):f}
            title=${x?this._t("card.add_to_calendar","Add to Google Calendar"):""}
          >
            ${t?d`
                  <div class="badge badge-live">
                    <span class="live-dot"></span>
                    <span>${this._t("card.live","Live")}</span>
                  </div>
                  <div class="live-clock">
                    ${k?`${this._t("card.kickoff","Kick-off")} ${k.time}`:""}
                  </div>
                `:n?d`
                  ${k?d`<div class="match-day">${k.weekday} ${k.day}</div>`:""}
                  <div class="match-main">
                    <div class="score-display">
                      ${e.scoreParts?d`
                            <span class="sr-only">${`${this._t("card.your_score","Our score")}: ${e.scoreParts.my} \u2014 ${this._t("card.opponent_score","Opponent score")}: ${e.scoreParts.opponent}`}</span
                            ><span aria-hidden="true">${this._renderScoreParts(e.scoreParts)}</span
                            >
                          `:e.displayedScore}
                    </div>
                  </div>
                  ${e.displayedResult?d`<div class="badge badge-${e.displayedResult}">
                        ${this._t(`card.${e.displayedResult}`)}
                      </div>`:""}
                `:d`
                  ${k?d`
                        <div class="match-day">${k.weekday} ${k.day}</div>
                        <div class="match-main">
                          <div class="match-time">${e.isExempt?"-":k.time}</div>
                        </div>
                      `:d`<div class="match-main"><div class="match-time">-</div></div>`}
                  ${r&&!e.isStale&&!e.isExempt&&!e.isResultPending?d`<div class="badge badge-gameday">${this._t("card.gameday","Game day")}</div>`:""}
                  ${e.isExempt?d`<div class="badge badge-postponed">${this._t("card.exempt","Bye")}</div>`:""}
                  ${e.isResultPending&&!e.isExempt?d`<div class="badge badge-pending">${this._t("card.result_pending","Result pending")}</div>`:""}
                  ${e.isStale&&!e.isExempt?d`<div class="badge badge-postponed">${this._t("card.postponed","Postponed")}</div>`:""}
                `}
          </div>

          ${a?d`
                <ha-icon
                  icon="mdi:chevron-right"
                  class="nav-chevron nav-chevron-right ${e.canGoNext?"":"disabled"}"
                  @click=${()=>this._handleChevronClick("next",e)}
                  @keydown=${this._onKeyActivate(()=>this._handleChevronClick("next",e))}
                  role="button"
                  tabindex=${e.canGoNext?"0":"-1"}
                  aria-disabled=${e.canGoNext?f:"true"}
                  aria-label=${W}
                  title=${W}
                ></ha-icon>
              `:""}
        </div>

        <div class="team-logo-cell cell-right">
          <div
            class="logo-box ${R} ${N?"clickable":""}"
            @click=${()=>{N&&this._handleLogoClick(c,p,l)}}
            @keydown=${N?this._onKeyActivate(()=>this._handleLogoClick(c,p,l)):f}
            role=${N?"button":f}
            tabindex=${N?"0":f}
            aria-label=${N?this._t("card.view_team","View {team}").replace("{team}",l):f}
          >
            <img
              class="logo"
              src=${h}
              alt=""
              @error=${O=>{let T=O.target;T.src.endsWith($)||(T.src=$)}}
            />
          </div>
        </div>

        <div class="team-name-cell name-left">
          <div class="team-title">${s}</div>
        </div>

        <div class="team-name-cell name-right">
          <div class="team-title">${l}</div>
        </div>

        ${z&&(E||L)?d`
              <div class="team-rank-cell rank-left">
                ${E?d`
                      <span
                        class="rank-badge ${this._getRankClass(E)} ${K} ${w?"clickable-badge":""}"
                        @click=${()=>{w&&this._openModal("standings")}}
                        @keydown=${w?this._onKeyActivate(()=>this._openModal("standings")):f}
                        role=${w?"button":f}
                        tabindex=${w?"0":f}
                        aria-label=${w?this._t("card.view_standings","View league standings"):f}
                        title=${w?this._t("card.view_standings","View league standings"):""}
                      >${E}</span>
                    `:""}
              </div>
              <div class="team-rank-cell rank-right">
                ${L?d`
                      <span
                        class="rank-badge ${this._getRankClass(L)} ${K} ${w?"clickable-badge":""}"
                        @click=${()=>{w&&this._openModal("standings")}}
                        @keydown=${w?this._onKeyActivate(()=>this._openModal("standings")):f}
                        role=${w?"button":f}
                        tabindex=${w?"0":f}
                        aria-label=${w?this._t("card.view_standings","View league standings"):f}
                        title=${w?this._t("card.view_standings","View league standings"):""}
                      >${L}</span>
                    `:""}
              </div>
            `:""}
      </div>
    `}_renderFooter(e){let{gymName:t,gymCity:a,gymAddress:n,hasValidForm:r,isPreview:s,displayFormSequence:l,displayFormStreak:i,showFormBlock:h,reserveVenueRow:u,isVenueClickable:p}=e;return d`
      ${h?d`
            <div
              class="footer-form clickable"
              @click=${()=>this._openModal("form")}
              @keydown=${this._onKeyActivate(()=>this._openModal("form"))}
              role="button"
              tabindex="0"
              aria-label=${this._t("card.view_form_details","View form details")}
              title=${this._t("card.view_form_details","View form details")}
            >
              <span class="form-label">${this._t("card.form","Form")}${this._colon()}</span>
              <span class="form-sequence">${l}</span>${i?d`<span class="form-streak">(${i})</span>`:""}
              ${!r&&s?d`<span class="form-preview-tag">(${this._t("card.preview_example","example")})</span>`:""}
            </div>
          `:""}

      ${this._config.show_venue&&(t||a)?d`
            <div
              class="footer-venue ${p?"clickable":""}"
              @click=${()=>{p&&this._openMaps(t,a,n)}}
              @keydown=${p?this._onKeyActivate(()=>this._openMaps(t,a,n)):f}
              role=${p?"button":f}
              tabindex=${p?"0":f}
              aria-label=${p?this._t("card.open_maps","Open in Google Maps"):f}
              title=${p?this._t("card.open_maps","Open in Google Maps"):""}
            >
              <div class="venue-info">
                <ha-icon icon="mdi:map-marker-radius"></ha-icon>
                <span class="venue-text">${t?`${t}${a?` (${a})`:""}`:a}</span>
              </div>
            </div>
          `:this._config.show_venue&&u?d`
              <div class="footer-venue footer-venue-empty" aria-hidden="true">
                <div class="venue-info">
                  <ha-icon icon="mdi:map-marker-radius"></ha-icon>
                  <span class="venue-text">&nbsp;</span>
                </div>
              </div>
            `:""}
    `}static get styles(){return[fa,ba]}};customElements.get("ffbb-tracker-card")||customElements.define("ffbb-tracker-card",ao);console.info(`%c FFBB Tracker Card %c v${Pe} `,"color: white; background: #e02424; font-weight: 700; border-radius: 3px 0 0 3px;","color: #e02424; background: white; font-weight: 700; border-radius: 0 3px 3px 0;");var Ue=window;Ue.customCards=Ue.customCards||[];var xa=Ue.customCards.findIndex(o=>o.type==="ffbb-tracker-card"),ya={type:"ffbb-tracker-card",name:`FFBB Tracker v${Pe}`,preview:!0,description:"Display French Basketball Federation match schedules, live scores, and gym venue."};xa!==-1?Ue.customCards[xa]=ya:Ue.customCards.push(ya);
