import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t}from"./iframe-DSPMA6BE.js";import{n,t as r}from"./useClassNames-Cdad5npd.js";import{n as i,t as a}from"./Icon-D-03EZYM.js";function o({children:e,context:t=`section`,className:r}){let i=n(`charcoal-hint-text`,r);return(0,s.jsxs)(`div`,{className:i,"data-context":t,children:[(0,s.jsx)(`div`,{className:`charcoal-hint-text-icon`,children:(0,s.jsx)(a,{name:`16/Info`})}),(0,s.jsx)(`p`,{className:`charcoal-hint-text-message`,children:e})]})}var s;function c(){return(c=e((()=>{i(),r(),s=t()})))()}var l,u,d,f,p;function m(){return(m=e((()=>{c(),l=t(),u={title:`react/HintText`,component:o,parameters:{layout:`centered`},argTypes:{children:{type:`string`},context:{control:{type:`select`,options:[`page`,`section`]}}}},d={args:{children:`HintText`,context:`section`},render:e=>(0,l.jsx)(o,{...e})},f={args:{children:`LongLongLongLongLongLongLongLongLongText`,context:`section`},render:e=>(0,l.jsx)(`div`,{style:{width:200},children:(0,l.jsx)(o,{...e})})},p={parameters:{tokenVersion:`v2`},render:()=>(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,width:320},children:[(0,l.jsx)(o,{context:`section`,children:`Section hint text`}),(0,l.jsx)(o,{context:`page`,children:`Page hint text`})]})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'HintText',
    context: 'section',
  },
  render: (props) => <HintText {...props} />,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'LongLongLongLongLongLongLongLongLongText',
    context: 'section',
  },
  render: (props) => (
    <div style={{ width: 200 }}>
      <HintText {...props} />
    </div>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 320 }}>
      <HintText context="section">Section hint text</HintText>
      <HintText context="page">Page hint text</HintText>
    </div>
  ),
}`,...p.parameters?.docs?.source}}}})))()}m();export{d as Default,f as NarrowWidth,p as TokenV2,u as default};