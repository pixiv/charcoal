import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,Q as r,R as i,St as a,Y as o,ct as s,dt as c,ut as l}from"./iframe-CUOxtXLD.js";import{n as u,t as d}from"./Base-DQvEqpvh.js";var f;function p(){return(p=e((()=>{l(),t(),f=n(c)})))()}function m(){return(0,h.jsx)(d,{viewBoxSize:g,size:g,currentColor:!0,path:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`path`,{d:`M8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183
           0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16Z`}),(0,h.jsx)(_,{d:`M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629
           4.68629 2 8 2C11.3137 2 14 4.68629 14 8ZM8 6.25C8.69036 6.25 9.25 5.69036
           9.25 5C9.25 4.30964 8.69036 3.75 8 3.75C7.30964 3.75 6.75 4.30964 6.75
           5C6.75 5.69036 7.30964 6.25 8 6.25ZM7 7.75V11.25C7 11.8023 7.44772 12.25
           8 12.25C8.55228 12.25 9 11.8023 9 11.25V7.75C9 7.19772 8.55228 6.75 8
           6.75C7.44772 6.75 7 7.19772 7 7.75Z`})]})})}var h,g,_;function v(){return(v=e((()=>{l(),u(),h=i(),g=16,_=c.path`
  fill: ${({theme:e})=>e.color.surface1};
  fill-rule: evenodd;
`})))()}function y({children:e,context:t,className:n}){return(0,S.jsxs)(C,{className:n,...b({children:e,context:t,className:n}),children:[(0,S.jsx)(w,{children:(0,S.jsx)(m,{})}),(0,S.jsx)(T,{children:e})]})}function b(e){return{...e,...x(e.context)}}function x(e){switch(e){case`page`:return{default:{horizontal:40,vertical:24},screen1:{horizontal:16,vertical:16}};case`section`:return{default:{horizontal:16,vertical:16},screen1:{horizontal:16,vertical:16}}}}var S,C,w,T;function E(){return(E=e((()=>{a(),l(),p(),v(),r(),S=i(),C=c.div`
  ${e=>f(t=>[t.bg.surface3,t.borderRadius(8),t.padding.vertical(e.default.vertical),t.padding.horizontal(e.default.horizontal)])}

  @media ${({theme:e})=>o(e.breakpoint.screen1)} {
    ${e=>f(t=>[t.padding.vertical(e.screen1.vertical),t.padding.horizontal(e.screen1.horizontal)])}
  }

  display: flex;
  align-items: flex-start;
  ${e=>e.context===`page`&&s`
      justify-content: center;
    `}
`,w=c.div`
  display: flex;
  align-items: center;
  color: ${e=>e.theme.color.text4};
  height: 22px;
  margin: -4px 4px -4px 0;
`,T=c.p`
  ${f(e=>[e.font.text2,e.typography(14)])}
  margin: 0;
  min-width: 0;
  overflow-wrap: break-word;
`})))()}var D,O,k,A;function j(){return(j=e((()=>{E(),D=i(),O={title:`react-sandbox/HintText`,component:y,parameters:{layout:`centered`},argTypes:{children:{type:`string`},context:{control:{type:`select`,options:[`page`,`section`]}}}},k={args:{children:`HintText`,context:`section`},render:e=>(0,D.jsx)(y,{...e})},A={args:{children:`LongLongLongLongLongLongLongLongLongText`,context:`section`},render:e=>(0,D.jsx)(`div`,{style:{width:200},children:(0,D.jsx)(y,{...e})})},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'HintText',
    context: 'section',
  },
  render: (props) => <HintText {...props} />,
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'LongLongLongLongLongLongLongLongLongText',
    context: 'section',
  },
  render: (props) => (
    <div style={{ width: 200 }}>
      <HintText {...props} />
    </div>
  ),
}`,...A.parameters?.docs?.source}}}})))()}j();export{k as Default,A as NarrowWidth,O as default};