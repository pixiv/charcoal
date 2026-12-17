import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as n,R as r,St as i,X as a,ct as o,dt as s,ut as c}from"./iframe-CUOxtXLD.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=t((()=>{l=e(i(),1),c(),n(),u=r(),d=l.forwardRef(function({gtmClass:e,flex:t=!1,rowReverse:n=!1,children:r,disabled:i,...a},o){return(0,u.jsxs)(p,{className:e===void 0?``:`gtm-${e}`,flex:t,rowReverse:n,"aria-disabled":i,children:[(0,u.jsxs)(m,{children:[(0,u.jsx)(_,{...a,disabled:i,ref:o}),(0,u.jsx)(h,{children:(0,u.jsx)(g,{})})]}),r!=null&&(0,u.jsx)(f,{rowReverse:n,children:r})]})}),f=s.span`
  ${e=>e.rowReverse?o`
          margin-right: 8px;
        `:o`
          margin-left: 8px;
        `}
`,p=s.label`
  display: inline-flex;
  align-items: center;
  ${({flex:e})=>e&&o`
      display: flex;
      justify-content: space-between;
    `}
  ${({rowReverse:e})=>o`
    flex-direction: ${e?`row-reverse`:`row`};
  `}
  cursor: pointer;
  outline: 0;

  &[aria-disabled='true'] {
    cursor: auto;
  }
`,m=s.span`
  display: inline-flex;
  position: relative;
  z-index: 0;
`,h=s.div`
  position: relative;
  box-sizing: border-box;
  width: 28px;
  height: 16px;
  border-radius: 16px;
  border: 2px solid transparent;
  background: ${({theme:e})=>e.color.text4};
  transition:
    box-shadow 0.2s,
    background-color 0.2s;
`,g=s.div`
  position: absolute;
  display: block;
  top: 0;
  left: 0;
  width: 12px;
  height: 12px;
  background-color: ${({theme:e})=>e.color.text5};
  border-radius: 50%;
  transform: translateX(0);
  transition: transform 0.2s;
`,_=s.input.attrs({type:`checkbox`})`
  position: absolute;
  /* NOTE: this is contained by the GraphicCheckboxOuter */
  z-index: 1;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* just to control the clickable area if used standalone */
  border-radius: 16px;
  opacity: 0;
  appearance: none;
  outline: none;
  cursor: pointer;

  &:checked {
    ~ ${h} {
      background-color: ${({theme:e})=>e.color.brand};

      ${g} {
        transform: translateX(12px);
      }
    }
  }

  &:disabled {
    cursor: auto;

    ~ ${h} {
      opacity: ${({theme:e})=>e.elementEffect.disabled.opacity};
    }
  }

  &:not(:disabled):focus {
    ~ ${h} {
      box-shadow: 0 0 0 4px
        ${({theme:e})=>a(e.color.brand,e.elementEffect.disabled)};
    }
  }
`})))()}var y,b,x;function S(){return(S=t((()=>{v(),y=r(),b={title:`react-sandbox/SwitchCheckbox`,component:d},x={render:e=>(0,y.jsx)(d,{...e,children:`children`})},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (props) => {
    return <SwitchCheckbox {...props}>children</SwitchCheckbox>
  },
}`,...x.parameters?.docs?.source}}}})))()}S();export{x as Default,b as default};