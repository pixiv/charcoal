import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as n,R as r,St as i,Y as a,ct as o,dt as s,ut as c}from"./iframe-WFF7BvO2.js";import{n as l,t as u}from"./ComponentAbstraction-uuKmmGH3.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=t((()=>{d=e(i(),1),c(),n(),u(),f=r(),p=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1},a){return(0,f.jsx)(v,{active:n,reactive:i,hover:r,onClick:n&&!i?void 0:e,ref:a,children:t})}),m=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1,width:a,height:o},s){return(0,f.jsx)(b,{active:n,reactive:i,hover:r,onClick:n&&!i?void 0:e,ref:s,buttonWidth:a,buttonHeight:o,children:t})}),h=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1,...a},o){let{Link:s}=l();return n&&!i?(0,f.jsx)(y,{active:!0,hover:r,ref:o,children:t}):(0,f.jsx)(s,{...a,onClick:e,children:(0,f.jsx)(y,{active:n,reactive:i,hover:r,ref:o,children:t})})}),g=o`
  display: block;
  outline: none;
  border: none;
  padding: 9px 24px;
  font-size: 14px;
  line-height: 22px;
  font-weight: bold;
  border-radius: /* absurd radius, but ensures rounded corners */ 2000px;
  transition: color 0.2s;
  color: ${({theme:e})=>e.color.text3};
  cursor: pointer;
  user-select: none;
  background-color: transparent;

  &:hover {
    color: ${({theme:e})=>e.color.text2};
  }

  ${({hover:e=!1})=>e&&o`
      color: ${({theme:e})=>e.color.text2};
    `}

  ${({active:e=!1})=>e&&o`
      background-color: ${({theme:e})=>e.color.surface3};
      color: ${({theme:e})=>e.color.text2};
    `}

  ${({active:e=!1,reactive:t=!1})=>e&&!t&&o`
      cursor: default;
    `}

  @media ${({theme:e})=>a(e.breakpoint.screen1)} {
    padding: 5px 16px;
  }
`,_=o`
  padding: 0;

  @media ${({theme:e})=>a(e.breakpoint.screen1)} {
    padding: 0;
  }
`,v=s.button`
  ${g}
`,y=s.span`
  ${g}
`,b=s(v)`
  ${_};
  ${e=>e.buttonWidth!==void 0&&`width: ${e.buttonWidth}px;`}
  ${e=>e.buttonHeight!==void 0&&`height: ${e.buttonHeight}px;`}
`,s.div`
  display: flex;
`})))()}var S,C,w;function T(){return(T=t((()=>{x(),S=r(),C={title:`react-sandbox/Filter`,component:p},w={render:e=>(0,S.jsxs)(S.Fragment,{children:[`FilterButton: `,(0,S.jsx)(p,{...e,children:`test`}),`FilterLink: `,(0,S.jsx)(h,{...e,children:`test`}),`FilterIconButton:`,` `,(0,S.jsx)(m,{width:40,height:40,...e,children:`test`})]})},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (props) => {
    return (
      <>
        FilterButton: <FilterButton {...props}>test</FilterButton>
        FilterLink: <FilterLink {...props}>test</FilterLink>
        FilterIconButton:{' '}
        <FilterIconButton width={40} height={40} {...props}>
          test
        </FilterIconButton>
      </>
    )
  },
}`,...w.parameters?.docs?.source}}}})))()}T();export{w as Default,C as default};