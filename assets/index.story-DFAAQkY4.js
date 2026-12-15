import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n,W as r,ct as i,dt as a,ut as o}from"./iframe-WFF7BvO2.js";import{n as s}from"./utils-Dh9p214R.js";function c({size:e=16}){return(0,l.jsx)(u,{viewBox:`0 0 20 6`,width:e,height:e,children:(0,l.jsx)(`path`,{fillRule:`evenodd`,d:`M5,14.5 C3.61928813,14.5 2.5,13.3807119 2.5,12 C2.5,10.6192881 3.61928813,9.5 5,9.5
          C6.38071187,9.5 7.5,10.6192881 7.5,12 C7.5,13.3807119 6.38071187,14.5 5,14.5 Z M12,14.5
          C10.6192881,14.5 9.5,13.3807119 9.5,12 C9.5,10.6192881 10.6192881,9.5 12,9.5
          C13.3807119,9.5 14.5,10.6192881 14.5,12 C14.5,13.3807119 13.3807119,14.5 12,14.5 Z M19,14.5
          C17.6192881,14.5 16.5,13.3807119 16.5,12 C16.5,10.6192881 17.6192881,9.5 19,9.5
          C20.3807119,9.5 21.5,10.6192881 21.5,12 C21.5,13.3807119 20.3807119,14.5 19,14.5 Z`,transform:`translate(-2 -9)`})})}var l,u;function d(){return(d=e((()=>{o(),l=t(),u=a.svg`
  fill: currentColor;
`})))()}function f({size:e=16,direction:t}){return(0,m.jsx)(`svg`,{viewBox:`0 0 10 8`,width:e,height:e,children:(0,m.jsx)(g,{strokeWidth:`2`,points:`1,2 5,6 9,2`,transform:p(t)})})}function p(e){switch(e){case`up`:return`rotate(180 5 4)`;case`down`:return;case`left`:return`rotate(90 5 4)`;case`right`:return`rotate(-90 5 4)`;default:return s(e)}}var m,h,g;function _(){return(_=e((()=>{o(),m=t(),h=function(e){return e.Up=`up`,e.Down=`down`,e.Left=`left`,e.Right=`right`,e}({}),g=a.polyline`
  fill: none;
  stroke-linejoin: round;
  stroke-linecap: round;
  stroke: currentColor;
`})))()}function v(e,t,n=7){let r=(0,y.useMemo)(()=>{let r=Math.min(t,Math.max(e+Math.floor(n/2),n));if(r<=n)return Array.from({length:1+r-1},(e,t)=>1+t);{let e=r-(n-1)+2;return[1,`...`,...Array.from({length:1+r-e},(t,n)=>e+n)]}},[e,t,n]);return(0,y.useDebugValue)(r),r}var y,b,x,S,C,w,T;function E(){return(E=e((()=>{y=n(),o(),r(),d(),_(),b=t(),x=(0,y.memo)(function({page:e,pageCount:t,pageRangeDisplayed:n,onChange:r}){let i=v(e,t,n),a=(0,y.useCallback)(e=>()=>{r(e)},[r]),o=e<t,s=e>1;return(0,b.jsxs)(S,{children:[(0,b.jsx)(C,{type:`button`,hidden:!s,disabled:!s,onClick:a(Math.max(1,e-1)),noBackground:!0,children:(0,b.jsx)(f,{size:16,direction:h.Left})}),i.map(t=>t===`...`?(0,b.jsx)(w,{children:(0,b.jsx)(c,{size:20})},t):t===e?(0,b.jsx)(C,{type:`button`,"aria-current":!0,children:(0,b.jsx)(T,{children:t})},t):(0,b.jsx)(C,{type:`button`,onClick:a(t),children:(0,b.jsx)(T,{children:t})},t)),(0,b.jsx)(C,{type:`button`,hidden:!o,disabled:!o,onClick:a(Math.min(t,e+1)),noBackground:!0,children:(0,b.jsx)(f,{size:16,direction:h.Right})})]})}),S=a.nav`
  display: flex;
  justify-content: center;
  align-items: center;
`,C=a.button`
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
`,w=a(C).attrs({type:`button`,disabled:!0})`
  && {
    color: ${({theme:e})=>e.color.text3};
    background: none;
  }
`,T=`span`})))()}function D(e){let[t,n]=(0,O.useState)(e.page);return(0,k.jsx)(x,{...e,page:t,onChange:n})}var O,k,A,j;function M(){return(M=e((()=>{E(),O=n(),k=t(),A={title:`react-sandbox/Pager`,component:x,parameters:{layout:`centered`}},j={args:{page:5,pageCount:10},render:e=>(0,k.jsx)(D,{...e})},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10,
  },
  render: (args) => <PagerWithState {...args} />,
}`,...j.parameters?.docs?.source}}}})))()}M();export{j as Default,A as default};