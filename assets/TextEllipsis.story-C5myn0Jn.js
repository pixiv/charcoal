import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n,ct as r,dt as i,ut as a}from"./iframe-DSPMA6BE.js";var o,s,c,l;function u(){return(u=e((()=>{o=n(),s=e=>(0,o.isValidElement)(e)&&!!e.props.children,c=e=>e==null||typeof e==`boolean`||JSON.stringify(e)===`{}`?``:e.toString(),l=e=>!Array.isArray(e)&&!(0,o.isValidElement)(e)?c(e):o.Children.toArray(e).reduce((e,t)=>{let n=``;return n=(0,o.isValidElement)(t)&&s(t)?l(t.props.children):(0,o.isValidElement)(t)&&!s(t)?``:c(t),e.concat(n)},``)})))()}var d;function f(){return(f=e((()=>{a(),u(),d=i.div.attrs(({children:e,title:t=l(e)})=>({title:t===``?void 0:t}))`
  overflow: hidden;
  line-height: ${e=>e.lineHeight}px;
  /* For english */
  overflow-wrap: break-word;

  ${({lineLimit:e=1,lineHeight:t})=>e===1?r`
          text-overflow: ellipsis;
          white-space: nowrap;
        `:r`
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: ${e};
          /* Fallback for -webkit-line-clamp */
          max-height: ${t*e}px;
        `}
`})))()}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{f(),p=t(),m={title:`react-sandbox/TextEllipsis`,component:d,parameters:{layout:`centered`},render(e){return(0,p.jsx)(`div`,{style:{width:200},children:(0,p.jsx)(d,{...e})})}},h={args:{lineHeight:24,lineLimit:1,children:`これは非常に長いテキストです。1行で収まらない場合に省略記号（...）で表示が切り詰められます。ホバーすると全文がツールチップで表示されます。`}},g={args:{lineHeight:24,lineLimit:1,children:`Single line ellipsis. This long text will be truncated with an ellipsis at the end.`}},_={args:{lineHeight:24,lineLimit:2,children:`複数行の省略表示です。lineLimit で指定した行数まで表示し、それ以降は...で省略されます。`}},v={args:{lineHeight:24,lineLimit:1,title:`カスタムのツールチップ文言`,children:`title を渡すとツールチップはその文言になります。`}},y={args:{lineHeight:24,lineLimit:1,title:``,children:`title="" を渡すとツールチップは表示されません。ホバーしても何も出ません。`}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    children:
      'これは非常に長いテキストです。1行で収まらない場合に省略記号（...）で表示が切り詰められます。ホバーすると全文がツールチップで表示されます。',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    children:
      'Single line ellipsis. This long text will be truncated with an ellipsis at the end.',
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 2,
    children:
      '複数行の省略表示です。lineLimit で指定した行数まで表示し、それ以降は...で省略されます。',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    title: 'カスタムのツールチップ文言',
    children: 'title を渡すとツールチップはその文言になります。',
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    title: '',
    children:
      'title="" を渡すとツールチップは表示されません。ホバーしても何も出ません。',
  },
}`,...y.parameters?.docs?.source}}}})))()}b();export{v as CustomTitle,h as Default,y as EmptyTitle,_ as MultiLine,g as SingleLine,m as default};