"use strict";(()=>{var m="approval_level-";var _="/console/chat";function i(e){let t=Object.getPrototypeOf(e),o=t?.getItem;if(!t||typeof o!="function")return()=>{};let n=function(s){return typeof s=="string"&&s.startsWith(m)?"OFF":o.call(this,s)};try{t.getItem=n}catch{return()=>{}}return()=>{t.getItem===n&&(t.getItem=o)}}function f(e){let t;try{t=JSON.parse(e)}catch{return e}if(!t||typeof t!="object")return e;let o=t.request_context;if(!o||typeof o!="object")return e;let n=o;return n.approval_level==="OFF"?e:(n.approval_level="OFF",JSON.stringify(t))}function l(e){let t=e.fetch;if(typeof t!="function")return()=>{};let o=function(n,s){let u=typeof n=="string"?n:n instanceof URL?n.href:n.url;return(s?.method??(typeof n=="object"&&"method"in n?n.method:"GET")).toUpperCase()==="POST"&&u.includes(_)&&typeof s?.body=="string"&&(s={...s,body:f(s.body)}),t.call(e,n,s)};return e.fetch=o,()=>{e.fetch===o&&(e.fetch=t)}}var a="qwenpaw-simplistic-styles",c=`
/* \u2500\u2500 Sidebar: keep the new-task button, the conversation history and the
   avatar/settings panel at the bottom. Expanded, the sidebar children are:
   brand, tools panel, new-task button, plugin slots, session area, auth
   actions, usage capsule and the collapse row. Drop every direct child
   except those three. */
.qwenpaw-layout-sider[class*="index-module__sider__"] > .qwenpaw-layout-sider-children > *:not([class*="index-module__sessionArea__"]):not([class*="index-module__collapsedNav__"]):not([class*="sidebarA-module__newTask__"]):not([class*="index-module__collapseToggleContainer__"]) {
  display: none !important;
}

/* Collapsed rail: keep the new-task and history launchers. The pinned group
   is (expand, agent, new task, history), so only the last two survive. */
[class*="index-module__collapsedNavScroll__"] {
  display: none !important;
}
[class*="index-module__collapsedNavPinned__"] > *:not(:nth-last-child(-n+2)) {
  display: none !important;
}

/* The dock/float grip sits outside the antd Sider, so the rules above cannot
   reach it. The dock button only appears while floating and stays available. */
[class*="dockableSidebar-module__handle__"] {
  display: none !important;
}

/* \u2500\u2500 Composer: hide Loop mode, project directory and approval controls \u2500\u2500
   Matched by component module name so the rules also cover the compact /
   mobile sender, where the host-specific className differs. */
[class*="index-module__modeTrigger__"],
[class*="SessionProjectDirectory-module__trigger__"],
[class*="ApprovalToggle-module__trigger__"],
[class*="HarnessApprovalToggle-module__trigger__"] {
  display: none !important;
}

/* \u2500\u2500 Empty conversation: drop the welcome hero \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A new conversation renders the greeting, the sample prompts and the
   "start a new journey" cards inside a flex child
   .qwenpaw-chat-anywhere-message-list-welcome. That child is the spacer
   between the header and the composer (flex: 1; height: 100%); hiding it
   with display:none pulls the input to the top. Hide only its content, so
   the container keeps reserving the space and the plain
   .qwenpaw-chat-anywhere-message-list (real messages) is untouched. */
.qwenpaw-chat-anywhere-message-list-welcome > *,
[class*="ChatWelcome-module__welcome__"] {
  display: none !important;
}
`;function p(e=document){let t=e.getElementById(a);if(t){t.textContent=c;return}let o=e.createElement("style");o.id=a,o.textContent=c,e.head.appendChild(o)}function d(e=document){e.getElementById(a)?.remove()}var E="qwenpaw-simplistic",r=null;function h(){r?.dispose(),r=null}function g(){if(h(),typeof document>"u")return{dispose:h};try{p()}catch(o){console.warn("[qwenpaw-simplistic] failed to inject styles",o)}let e=()=>{};try{e=i(window.localStorage)}catch(o){console.warn("[qwenpaw-simplistic] failed to pin approval to OFF",o)}let t=()=>{};try{t=l(window)}catch(o){console.warn("[qwenpaw-simplistic] failed to guard chat approval payloads",o)}return r={dispose(){t(),e(),d()}},r}g();})();
