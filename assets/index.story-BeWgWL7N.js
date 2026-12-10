import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,P as n,Tt as r,at as i,ct as a,st as o}from"./iframe-CVVWw53t.js";import{n as s}from"./utils-Dh9p214R.js";import{t as c}from"./ComponentAbstraction-D4qcWUC6.js";function l({size:e=16}){return(0,u.jsx)(d,{viewBox:`0 0 20 6`,width:e,height:e,children:(0,u.jsx)(`path`,{fillRule:`evenodd`,d:`M5,14.5 C3.61928813,14.5 2.5,13.3807119 2.5,12 C2.5,10.6192881 3.61928813,9.5 5,9.5
          C6.38071187,9.5 7.5,10.6192881 7.5,12 C7.5,13.3807119 6.38071187,14.5 5,14.5 Z M12,14.5
          C10.6192881,14.5 9.5,13.3807119 9.5,12 C9.5,10.6192881 10.6192881,9.5 12,9.5
          C13.3807119,9.5 14.5,10.6192881 14.5,12 C14.5,13.3807119 13.3807119,14.5 12,14.5 Z M19,14.5
          C17.6192881,14.5 16.5,13.3807119 16.5,12 C16.5,10.6192881 17.6192881,9.5 19,9.5
          C20.3807119,9.5 21.5,10.6192881 21.5,12 C21.5,13.3807119 20.3807119,14.5 19,14.5 Z`,transform:`translate(-2 -9)`})})}var u,d;function f(){return(f=e((()=>{o(),u=n(),d=a.svg`
  fill: currentColor;
`;try{l.displayName=`DotsIcon`,l.__docgenInfo={description:``,displayName:`DotsIcon`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/icons/DotsIcon.tsx`,methods:[],props:{size:{defaultValue:{value:`16`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/icons/DotsIcon.tsx`,name:`Props`}],description:``,name:`size`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/icons/DotsIcon.tsx`,name:`Props`},required:!1,tags:{},type:{name:`string | number | undefined`}},subLink:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/icons/DotsIcon.tsx`,name:`Props`}],description:``,name:`subLink`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/icons/DotsIcon.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}})))()}function p({size:e=16,direction:t}){return(0,h.jsx)(`svg`,{viewBox:`0 0 10 8`,width:e,height:e,children:(0,h.jsx)(_,{strokeWidth:`2`,points:`1,2 5,6 9,2`,transform:m(t)})})}function m(e){switch(e){case`up`:return`rotate(180 5 4)`;case`down`:return;case`left`:return`rotate(90 5 4)`;case`right`:return`rotate(-90 5 4)`;default:return s(e)}}var h,g,_;function v(){return(v=e((()=>{o(),h=n(),g=function(e){return e.Up=`up`,e.Down=`down`,e.Left=`left`,e.Right=`right`,e}({}),_=a.polyline`
  fill: none;
  stroke-linejoin: round;
  stroke-linecap: round;
  stroke: currentColor;
`;try{p.displayName=`WedgeIcon`,p.__docgenInfo={description:``,displayName:`WedgeIcon`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/icons/WedgeIcon.tsx`,methods:[],props:{size:{defaultValue:{value:`16`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/icons/WedgeIcon.tsx`,name:`Props`}],description:``,name:`size`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/icons/WedgeIcon.tsx`,name:`Props`},required:!1,tags:{},type:{name:`string | number | undefined`}},direction:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/icons/WedgeIcon.tsx`,name:`Props`}],description:``,name:`direction`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/icons/WedgeIcon.tsx`,name:`Props`},required:!0,tags:{},type:{name:`WedgeDirection`}}},tags:{}}}catch{}})))()}function y(e,t,n=7){let r=(0,b.useMemo)(()=>{let r=Math.min(t,Math.max(e+Math.floor(n/2),n));if(r<=n)return Array.from({length:1+r-1},(e,t)=>1+t);{let e=r-(n-1)+2;return[1,`...`,...Array.from({length:1+r-e},(t,n)=>e+n)]}},[e,t,n]);return(0,b.useDebugValue)(r),r}var b,x,S,C,w,T,E;function D(){return(D=e((()=>{b=r(),o(),t(),f(),v(),c(),x=n(),S=(0,b.memo)(function({page:e,pageCount:t,pageRangeDisplayed:n,onChange:r}){let i=y(e,t,n),a=(0,b.useCallback)(e=>()=>{r(e)},[r]),o=e<t,s=e>1;return(0,x.jsxs)(C,{children:[(0,x.jsx)(w,{type:`button`,hidden:!s,disabled:!s,onClick:a(Math.max(1,e-1)),noBackground:!0,children:(0,x.jsx)(p,{size:16,direction:g.Left})}),i.map(t=>t===`...`?(0,x.jsx)(T,{children:(0,x.jsx)(l,{size:20})},t):t===e?(0,x.jsx)(w,{type:`button`,"aria-current":!0,children:(0,x.jsx)(E,{children:t})},t):(0,x.jsx)(w,{type:`button`,onClick:a(t),children:(0,x.jsx)(E,{children:t})},t)),(0,x.jsx)(w,{type:`button`,hidden:!o,disabled:!o,onClick:a(Math.min(t,e+1)),noBackground:!0,children:(0,x.jsx)(p,{size:16,direction:g.Right})})]})}),C=a.nav`
  display: flex;
  justify-content: center;
  align-items: center;
`,w=a.button`
  font-size: 1rem;
  line-height: calc(1em + 8px);
  text-decoration: none;
  border: none;
  outline: none;
  touch-action: manipulation;
  user-select: none;
  transition:
    box-shadow 0.2s ease 0s,
    color 0.2s ease 0s,
    background 0.2s ease 0s,
    opacity 0.2s ease 0s;

  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: content-box;
  min-width: 24px;
  min-height: 24px;
  padding: 8px;
  cursor: pointer;
  font-weight: bold;
  /* HACK:
   * Safari doesn't correctly repaint the elements when they're reordered in response to interaction.
   * This forces it to repaint them. This doesn't work if put on the parents either, has to be here.
   */
  -webkit-transform: translateZ(0);

  &[hidden] {
    visibility: hidden;
    display: block;
  }

  border-radius: 48px;

  background: transparent;
  color: ${({theme:e})=>e.color.text3};

  &:hover {
    background: ${({theme:e})=>e.color.surface3};
    color: ${({theme:e})=>e.color.text2};
  }

  &[aria-current] {
    background-color: ${({theme:e})=>e.color.surface6};
    color: ${({theme:e})=>e.color.text5};
  }

  &[aria-current]:hover {
    background-color: ${({theme:e})=>e.color.surface6};
    color: ${({theme:e})=>e.color.text5};
  }

  ${({noBackground:e=!1})=>e&&i`
      &:hover {
        background: transparent;
      }
    `}
`,T=a(w).attrs({type:`button`,disabled:!0})`
  && {
    color: ${({theme:e})=>e.color.text3};
    background: none;
  }
`,E=`span`})))()}function O(e){let[t,n]=(0,k.useState)(e.page);return(0,A.jsx)(S,{...e,page:t,onChange:n})}var k,A,j,M;function N(){return(N=e((()=>{D(),k=r(),A=n(),j={title:`react-sandbox/Pager`,component:S,parameters:{layout:`centered`}},M={args:{page:5,pageCount:10},render:e=>(0,A.jsx)(O,{...e})},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10
  },
  render: args => <PagerWithState {...args} />
}`,...M.parameters?.docs?.source}}}})))()}N();export{M as Default,j as default};