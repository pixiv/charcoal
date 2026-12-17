import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-CUOxtXLD.js";import{a as r,i,n as a,o,r as s,t as c}from"./useNotificationQueue-Cil-6GoX.js";import{n as l,t as u}from"./Button-W9W70JX0.js";function d(e={}){"use memo";let t=(0,f.useRef)(null),n=(0,p.jsx)(m,{ref:t,...e});function r(e,n){t.current?.show(e,n)}return[n,r]}var f,p,m;function h(){return(h=e((()=>{f=n(),o(),i(),c(),p=t(),m=(0,f.forwardRef)(function({position:e=`top`,duration:t,order:n,...i},o){"use memo";let{state:c,itemRef:l,enqueue:u,onHoverStart:d,onHoverEnd:m}=a(`toast`,{duration:t,order:n});function h(e,t){u({message:e,type:t.type})}return(0,f.useImperativeHandle)(o,()=>({show:h})),(0,p.jsx)(s,{name:`toast`,state:c,position:e,...i,children:c.visibleToasts.map(e=>(0,p.jsx)(r,{name:`toast`,toast:e,state:c,itemRef:l,onHoverStart:d,onHoverEnd:m,"data-type":e.content.type},e.key))})})})))()}function g({message:e,type:t,...n}){let[r,i]=d(n),a={type:t};return(0,_.useEffect)(()=>{},[e,i,t]),(0,v.jsxs)(v.Fragment,{children:[r,(0,v.jsx)(u,{onClick:()=>{i(e,a)},children:`show`})]})}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{_=n(),l(),h(),v=t(),y={title:`react/Toast`,component:m,parameters:{layout:`centered`,tokenVersion:`v2`,controls:{sort:`requiredFirst`},docs:{description:{component:"同時に表示できるトーストは1つのみです。表示中に別のトーストが発生した場合は、`order` に応じてキューに積むか、表示中のトーストを置き換えます。\n\n別々の `useToast` を呼び出した場合は互いに独立するため、同時表示数は1件に制限されません。"}}},args:{message:`保存しました`,position:`top`,duration:5e3,order:`queue`,zIndex:20,type:`success`},argTypes:{position:{options:[`top`,`bottom`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'top'`}}},offset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`16`}}},headerOffset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`0`}}},duration:{control:{type:`number`,min:0,step:500},description:`表示時間（ミリ秒）`,table:{category:`Hook`,defaultValue:{summary:`5000`}}},order:{options:[`queue`,`replace`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'queue'`}}},zIndex:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`20`}}},className:{control:`text`,table:{category:`Hook`}},portalContainer:{control:!1,table:{category:`Hook`}},css:{table:{disable:!0}},type:{options:[`success`,`error`],control:{type:`inline-radio`},table:{category:`Show`}},message:{control:`text`,table:{category:`Show`}}},render:e=>(0,v.jsx)(g,{...e})},b={parameters:{docs:{source:{language:`tsx`,code:`import { Button, unstable_useToast } from '@charcoal-ui/react'

export function Example() {
  const [toast, showToast] = unstable_useToast()

  return (
    <>
      {toast}
      <Button
        onClick={() => showToast('保存しました', { type: 'success' })}
      >
        保存
      </Button>
    </>
  )
}`}}}},x={args:{type:`error`,message:`保存に失敗しました`}},S={args:{message:`保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます`}},C={args:{message:(0,v.jsxs)(v.Fragment,{children:[`保存に失敗しました`,(0,v.jsx)(`br`,{}),`通信環境を確認してください`]})}},w={args:{position:`bottom`,message:`下部に表示します`}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: \`import { Button, unstable_useToast } from '@charcoal-ui/react'

export function Example() {
  const [toast, showToast] = unstable_useToast()

  return (
    <>
      {toast}
      <Button
        onClick={() => showToast('保存しました', { type: 'success' })}
      >
        保存
      </Button>
    </>
  )
}\`,
      },
    },
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    message: '保存に失敗しました',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    message:
      '保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます',
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    message: (
      <>
        保存に失敗しました
        <br />
        通信環境を確認してください
      </>
    ),
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    position: 'bottom',
    message: '下部に表示します',
  },
}`,...w.parameters?.docs?.source}}}})))()}T();export{w as Bottom,b as Default,x as Error,S as LongMessage,C as WithLineBreak,y as default};