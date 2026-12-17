import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-CUOxtXLD.js";import{n as r,t as i}from"./useClassNames-BW4PV2Vu.js";var a,o,s,c,l;function u(){return(u=e((()=>{a=n(),i(),o=t(),s=(0,a.forwardRef)(function({size:e=48,padding:t=16,transparent:n=!1,...i},a){let s=r(`charcoal-loading-spinner`,i.className);return(0,o.jsx)(`div`,{role:`progressbar`,style:{"--charcoal-loading-spinner-size":`${e}px`,"--charcoal-loading-spinner-padding":`${t}px`},"data-transparent":n,className:s,ref:a,children:(0,o.jsx)(l,{})})}),c=(0,a.memo)(s),l=(0,a.forwardRef)(function({once:e=!1},t){let n=(0,a.useRef)(null);return(0,a.useImperativeHandle)(t,()=>({restart:()=>{n.current&&(n.current.dataset.resetAnimation=`true`,n.current.offsetWidth,delete n.current.dataset.resetAnimation)}})),(0,o.jsx)(`div`,{role:`presentation`,ref:n,"data-once":e,className:`charcoal-loading-spinner-icon`})})})))()}var d,f,p,m,h,g,_;function v(){return(v=e((()=>{u(),d=t(),f={title:`react/LoadingSpinner`,component:c,tags:[`skip-test`],parameters:{layout:`centered`}},p={render:e=>(0,d.jsx)(c,{...e})},m={render:()=>(0,d.jsx)(c,{transparent:!0})},h={render:()=>(0,d.jsx)(c,{size:128})},g={render:()=>(0,d.jsx)(c,{padding:24})},_={parameters:{tokenVersion:`v2`},render:()=>(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:24},children:[(0,d.jsx)(c,{}),(0,d.jsx)(c,{transparent:!0}),(0,d.jsx)(c,{size:48})]})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (props) => <LoadingSpinner {...props} />,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <LoadingSpinner transparent />,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <LoadingSpinner size={128} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <LoadingSpinner padding={24} />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <LoadingSpinner />
      <LoadingSpinner transparent />
      <LoadingSpinner size={48} />
    </div>
  ),
}`,..._.parameters?.docs?.source}}}})))()}v();export{p as Default,g as Padding,h as Size,_ as TokenV2,m as Transparent,f as default};