import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,dt as n,ut as r}from"./iframe-DSPMA6BE.js";import{n as i,t as a}from"./ComponentAbstraction-Cft0uf-c.js";function o({links:e,active:t}){let{Link:n}=i();return(0,s.jsx)(c,{children:e.map((e,r)=>(0,s.jsx)(n,{to:e.to,children:(0,s.jsx)(l,{"aria-current":e.id===t||void 0,children:e.text})},r))})}var s,c,l;function u(){return(u=e((()=>{r(),a(),s=t(),c=n.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,l=n.div`
  display: flex;
  align-items: center;
  color: ${({theme:e})=>e.color.text3};
  border-radius: 24px;
  font-weight: bold;
  font-size: 14px;
  line-height: 22px;
  padding: 0 16px;
  height: 40px;
  transition: 0.2s color;
  &:hover {
    transition: 0.2s color;
    color: ${({theme:e})=>e.color.text2};
  }
  &[aria-current] {
    color: ${({theme:e})=>e.color.text2};
    background-color: ${({theme:e})=>e.color.surface3};
  }
`})))()}var d,f,p,m;function h(){return(h=e((()=>{u(),d=t(),f={title:`react-sandbox/LeftMenu`,component:o},p=[{text:`text1`,to:``,id:`1`},{text:`text2`,to:``,id:`2`},{text:`text3`,to:``,id:`3`}],m={render:e=>(0,d.jsx)(o,{...e,links:p,active:`1`,children:`children`})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (props) => {
    return (
      <LeftMenu {...props} links={links} active="1">
        children
      </LeftMenu>
    )
  },
}`,...m.parameters?.docs?.source}}}})))()}h();export{m as Default,f as default};