import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,Tt as n}from"./iframe-DnvoP_X-.js";import{n as r,t as i}from"./useClassNames-DOUsAu2b.js";var a,o,s,c,l;function u(){return(u=e((()=>{a=n(),o=(e,t,n)=>{if(!e)return;let r=t??l(n);if(r)return r},s=e=>(0,a.isValidElement)(e)&&!!e.props.children,c=e=>e==null||typeof e==`boolean`||JSON.stringify(e)===`{}`?``:e.toString(),l=e=>!Array.isArray(e)&&!(0,a.isValidElement)(e)?c(e):a.Children.toArray(e).reduce((e,t)=>{let n=``;return n=(0,a.isValidElement)(t)&&s(t)?l(t.props.children):(0,a.isValidElement)(t)&&!s(t)?``:c(t),e.concat(n)},``)})))()}function d({lineHeight:e,lineLimit:t=1,children:n,title:i,hyphens:a=`auto`,showTooltip:s=!0,useNowrap:c=!1,...l}){"use memo";let u=o(s,i,n),d=r(`charcoal-text-ellipsis`,l.className),p=e!==void 0;return(0,f.jsx)(`div`,{...l,className:d,"data-line-limit":t,"data-has-line-height":p,...c?{"data-use-nowrap":c}:{},style:{...p&&{"--charcoal-text-ellipsis-line-height":`${e}px`},"--charcoal-text-ellipsis-line-limit":t,hyphens:a,...l.style},title:u,children:n})}var f;function p(){return(p=e((()=>{u(),i(),f=t();try{d.displayName=`TextEllipsis`,d.__docgenInfo={description:"複数行のテキストに表示行数制限を設けて`...`で省略する",displayName:`TextEllipsis`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/TextEllipsis/index.tsx`,methods:[],props:{lineHeight:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/TextEllipsis/index.tsx`,name:`TypeLiteral`}],description:``,name:`lineHeight`,required:!1,tags:{},type:{name:`number | undefined`}},lineLimit:{defaultValue:{value:`1`},declarations:[{fileName:`charcoal/packages/react/src/components/TextEllipsis/index.tsx`,name:`TypeLiteral`}],description:``,name:`lineLimit`,required:!1,tags:{},type:{name:`number | undefined`}},hyphens:{defaultValue:{value:`auto`},declarations:[{fileName:`charcoal/packages/react/src/components/TextEllipsis/index.tsx`,name:`TypeLiteral`}],description:``,name:`hyphens`,required:!1,tags:{default:`'auto'`},type:{name:`Hyphens | undefined`}},showTooltip:{defaultValue:{value:`true`},declarations:[{fileName:`charcoal/packages/react/src/components/TextEllipsis/index.tsx`,name:`TypeLiteral`}],description:`html title属性を付与。false のときは付与せず、空文字のときは表示しない`,name:`showTooltip`,required:!1,tags:{default:`true`},type:{name:`boolean | undefined`}},useNowrap:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/TextEllipsis/index.tsx`,name:`TypeLiteral`}],description:``,name:`useNowrap`,required:!1,tags:{default:`false
true: use white-space: nowrap if lineLimit is 1
false: use -webkit-line-clamp if lineLimit is 1`},type:{name:`boolean | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{p(),m=t(),h={title:`react/TextEllipsis`,component:d,parameters:{layout:`centered`},render(e){return(0,m.jsx)(`div`,{style:{width:200},children:(0,m.jsx)(d,{...e})})}},g={args:{lineHeight:24,lineLimit:1,children:`これは非常に長いテキストです。1行で収まらない場合に省略記号（...）で表示が切り詰められます。ホバーすると全文がツールチップで表示されます。`}},_={args:{lineHeight:24,lineLimit:1,children:`Single line ellipsis. This long text will be truncated with an ellipsis at the end.`}},v={args:{lineHeight:24,lineLimit:2,children:`複数行の省略表示です。lineLimit で指定した行数まで表示し、それ以降は...で省略されます。`}},y={args:{lineHeight:24,lineLimit:1,title:`カスタムのツールチップ文言`,children:`title を渡すとツールチップはその文言になります。`}},b={args:{lineHeight:24,lineLimit:1,title:``,children:`title="" を渡すとツールチップは表示されません。ホバーしても何も出ません。`}},x=e=>(0,m.jsx)(`div`,{style:{width:80},lang:`en`,children:(0,m.jsx)(d,{...e})}),S={args:{lineHeight:24,lineLimit:2,hyphens:`auto`,children:`internationalization`},render:x},C={args:{lineHeight:24,lineLimit:2,hyphens:`manual`,children:`inter­national­ization`},render:x},w={args:{lineHeight:24,lineLimit:2,hyphens:`none`,children:`internationalization`},render:x},T={args:{lineLimit:2,children:`lineHeight を指定しない場合、親の line-height を継承します。`},render:e=>(0,m.jsx)(`div`,{style:{lineHeight:1.8,width:200},children:(0,m.jsx)(d,{...e})})},E={args:{lineHeight:24,lineLimit:1,showTooltip:!1,children:`showTooltip=false の場合、ホバーしてもツールチップは表示されません。`}},D={render(){return(0,m.jsxs)(`div`,{style:{width:240,borderInline:`2px solid var(--charcoal-border)`},children:[(0,m.jsxs)(`div`,{style:{width:`100%`,display:`flex`,gap:8},children:[(0,m.jsx)(`div`,{children:(0,m.jsx)(d,{children:`これは非常に長いテキストです。`})}),(0,m.jsx)(`div`,{children:`useNowrap={false}`})]}),(0,m.jsxs)(`div`,{style:{width:`100%`,display:`flex`,gap:8},children:[(0,m.jsx)(`div`,{children:(0,m.jsx)(d,{useNowrap:!0,children:`これは非常に長いテキストです。`})}),(0,m.jsx)(`div`,{children:`useNowrap={true}`})]})]})}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    children: 'これは非常に長いテキストです。1行で収まらない場合に省略記号（...）で表示が切り詰められます。ホバーすると全文がツールチップで表示されます。'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    children: 'Single line ellipsis. This long text will be truncated with an ellipsis at the end.'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 2,
    children: '複数行の省略表示です。lineLimit で指定した行数まで表示し、それ以降は...で省略されます。'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    title: 'カスタムのツールチップ文言',
    children: 'title を渡すとツールチップはその文言になります。'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    title: '',
    children: 'title="" を渡すとツールチップは表示されません。ホバーしても何も出ません。'
  }
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 2,
    hyphens: 'auto',
    children: 'internationalization'
  },
  render: narrowRender
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 2,
    hyphens: 'manual',
    children: 'inter\\u00ADnational\\u00ADization'
  },
  render: narrowRender
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 2,
    hyphens: 'none',
    children: 'internationalization'
  },
  render: narrowRender
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    lineLimit: 2,
    children: 'lineHeight を指定しない場合、親の line-height を継承します。'
  },
  render: args => <div style={{
    lineHeight: 1.8,
    width: 200
  }}>
      <TextEllipsis {...args} />
    </div>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    lineHeight: 24,
    lineLimit: 1,
    showTooltip: false,
    children: 'showTooltip=false の場合、ホバーしてもツールチップは表示されません。'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render() {
    return <div style={{
      width: 240,
      borderInline: '2px solid var(--charcoal-border)'
    }}>
        <div style={{
        width: '100%',
        display: 'flex',
        gap: 8
      }}>
          <div>
            <TextEllipsis>これは非常に長いテキストです。</TextEllipsis>
          </div>
          <div>{'useNowrap={false}'}</div>
        </div>

        <div style={{
        width: '100%',
        display: 'flex',
        gap: 8
      }}>
          <div>
            <TextEllipsis useNowrap>
              これは非常に長いテキストです。
            </TextEllipsis>
          </div>
          <div>{'useNowrap={true}'}</div>
        </div>
      </div>;
  }
}`,...D.parameters?.docs?.source}}}})))()}O();export{y as CustomTitle,g as Default,b as EmptyTitle,S as HyphensAuto,C as HyphensManual,w as HyphensNone,T as LineHeightInherit,v as MultiLine,E as ShowTooltipFalse,_ as SingleLine,h as default,D as useLineClamp};