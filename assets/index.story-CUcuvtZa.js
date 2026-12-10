import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t}from"./iframe-B9tuN6NO.js";import{n,t as r}from"./useClassNames-CgvXe6aD.js";import{n as i,t as a}from"./Icon-aLICYwZb.js";function o({children:e,context:t=`section`,className:r}){let i=n(`charcoal-hint-text`,r);return(0,s.jsxs)(`div`,{className:i,"data-context":t,children:[(0,s.jsx)(`div`,{className:`charcoal-hint-text-icon`,children:(0,s.jsx)(a,{name:`16/Info`})}),(0,s.jsx)(`p`,{className:`charcoal-hint-text-message`,children:e})]})}var s;function c(){return(c=e((()=>{i(),r(),s=t();try{o.displayName=`HintText`,o.__docgenInfo={description:``,displayName:`HintText`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/HintText/index.tsx`,methods:[],props:{context:{defaultValue:{value:`section`},declarations:[{fileName:`charcoal/packages/react/src/components/HintText/index.tsx`,name:`HintTextProps`}],description:``,name:`context`,parent:{fileName:`charcoal/packages/react/src/components/HintText/index.tsx`,name:`HintTextProps`},required:!1,tags:{},type:{name:`HintTextContext | undefined`}},className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/HintText/index.tsx`,name:`HintTextProps`}],description:``,name:`className`,parent:{fileName:`charcoal/packages/react/src/components/HintText/index.tsx`,name:`HintTextProps`},required:!1,tags:{},type:{name:`string | undefined`}}},tags:{}}}catch{}})))()}var l,u,d,f,p;function m(){return(m=e((()=>{c(),l=t(),u={title:`react/HintText`,component:o,parameters:{layout:`centered`},argTypes:{children:{type:`string`},context:{control:{type:`select`,options:[`page`,`section`]}}}},d={args:{children:`HintText`,context:`section`},render:e=>(0,l.jsx)(o,{...e})},f={args:{children:`LongLongLongLongLongLongLongLongLongText`,context:`section`},render:e=>(0,l.jsx)(`div`,{style:{width:200},children:(0,l.jsx)(o,{...e})})},p={parameters:{tokenVersion:`v2`},render:()=>(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,width:320},children:[(0,l.jsx)(o,{context:`section`,children:`Section hint text`}),(0,l.jsx)(o,{context:`page`,children:`Page hint text`})]})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'HintText',
    context: 'section'
  },
  render: props => <HintText {...props} />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'LongLongLongLongLongLongLongLongLongText',
    context: 'section'
  },
  render: props => <div style={{
    width: 200
  }}>
      <HintText {...props} />
    </div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    width: 320
  }}>
      <HintText context="section">Section hint text</HintText>
      <HintText context="page">Page hint text</HintText>
    </div>
}`,...p.parameters?.docs?.source}}}})))()}m();export{d as Default,f as NarrowWidth,p as TokenV2,u as default};