import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{R as n,St as r,ct as i,dt as a,ut as o}from"./iframe-DSPMA6BE.js";import{r as s,t as c}from"./hooks-BkzMjOLK.js";function l({children:e,show:t,pre:n}){let r=(0,u.useRef)(null),i=s(r,[null])?.width??0;return(0,f.jsx)(b,{width:i,show:t,pre:n,children:(0,f.jsx)(x,{ref:r,children:e})})}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=t((()=>{u=r(),d=e(r(),1),o(),c(),f=n(),p=d.memo(function({children:e,icon:t,show:n=!0,prefix:r=!1,width:i,fit:a=!1,fixed:o=!1}){let s=a?i===void 0?(0,f.jsx)(l,{show:n,pre:r,children:t}):(0,f.jsx)(b,{width:i,show:n,pre:r,children:(0,f.jsx)(x,{children:t})}):(0,f.jsx)(v,{show:n,pre:r,children:(0,f.jsx)(y,{children:t})});return(0,f.jsxs)(m,{children:[r&&s,(0,f.jsx)(h,{fixed:o,children:e}),!r&&s]})}),m=a.div`
  display: flex;
  align-items: center;
`,h=a.div`
  ${e=>!e.fixed&&i`
      min-width: 0;
      overflow: hidden;
    `}
  white-space: nowrap;
  text-overflow: ellipsis;
`,g=i`
  > svg {
    display: block;
  }
`,_=i`
  ${e=>e.show===`collapse`?i`
          display: none;
        `:i`
          visibility: ${e.show?`visible`:`hidden`};
        `};
  ${e=>e.pre?i`
          margin-right: 4px;
        `:i`
          margin-left: 4px;
        `}
`,v=a.div`
  display: flex;
  align-items: center;

  ${_}
`,y=a.div`
  display: inline-flex;

  ${g}
`,b=a.div`
  display: flex;
  position: relative;
  /* Iconをline-heightに関与させない */
  height: 0;
  /* 横方向の領域は確保する */
  width: ${e=>e.width}px;

  ${_}
`,x=a.div`
  display: inline-flex;
  position: absolute;
  transform: translateY(-50%);

  ${g}
`})))()}var C,w,T;function E(){return(E=t((()=>{S(),C=n(),w={title:`react-sandbox/WithIcon`,component:p,argTypes:{prefix:{type:`boolean`},fit:{type:`boolean`},width:{type:`number`},fixed:{type:`boolean`}}},T={render:e=>(0,C.jsx)(p,{...e,icon:(0,C.jsx)(`pixiv-icon`,{name:`16/Like`}),children:`children`})},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (props) => {
    return (
      <WithIcon {...props} icon={<pixiv-icon name="16/Like" />}>
        children
      </WithIcon>
    )
  },
}`,...T.parameters?.docs?.source}}}})))()}E();export{T as Default,w as default};