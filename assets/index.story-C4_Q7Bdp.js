import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,R as n,wt as r}from"./iframe-DSPMA6BE.js";import{n as i,t as a}from"./Clickable-B8QNu7kM.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{t(),i(),o=n(),r(),{action:s}=__STORYBOOK_MODULE_ACTIONS__,c={title:`react/Clickable`,component:a},l={render:()=>(0,o.jsx)(a,{onClick:s(`click`),children:`button`})},u={render:()=>(0,o.jsx)(a,{component:`a`,href:`#`,onClick:s(`click`),children:`link`})},d={parameters:{tokenVersion:`v2`},render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:16},children:[(0,o.jsx)(a,{onClick:s(`click`),children:`button`}),(0,o.jsx)(a,{component:`a`,href:`#`,onClick:s(`click`),children:`link`})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Clickable onClick={action('click')}>button</Clickable>,
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Clickable component="a" href="#" onClick={action('click')}>
      link
    </Clickable>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Clickable onClick={action('click')}>button</Clickable>
      <Clickable component="a" href="#" onClick={action('click')}>
        link
      </Clickable>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}f();export{l as Button,u as Link,d as TokenV2,c as default};