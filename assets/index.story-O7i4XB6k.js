import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-WFF7BvO2.js";import{a as r,i,n as a,o,r as s,t as c}from"./useNotificationQueue-_d8m-gH_.js";import{n as l,t as u}from"./Button-BcNIQETk.js";import{n as d,t as f}from"./useClassNames-BYIXb5xn.js";function p(e={}){"use memo";let{position:t=`bottom`,dim:n=!1,duration:i,order:o,...c}=e,{state:l,itemRef:u,enqueue:d,close:f,onHoverStart:p,onHoverEnd:_}=a(`snackbar`,{duration:i,order:o,animateReplace:!0});function v(e,t={}){let n=t.onClose;d({message:e,action:t.action,rootAttributes:t.rootAttributes},n===void 0?void 0:e=>n(e??`unmounted`))}let y=l.visibleToasts.some(e=>e.content.action!==void 0)?`bottom`:t;return[(0,g.jsx)(s,{name:`snackbar`,state:l,position:y,...c,children:l.visibleToasts.map(e=>(0,h.createElement)(r,{...e.content.rootAttributes,key:e.key,name:`snackbar`,toast:e,state:l,itemRef:u,onHoverStart:p,onHoverEnd:_,"data-dim":n,"data-with-action":e.content.action!==void 0},e.content.action!==void 0&&(0,g.jsx)(`div`,{onClick:()=>f(e.key,`action`),children:(0,g.jsx)(m,{action:e.content.action})})))}),v]}function m({action:e}){return(0,g.jsx)(`div`,{children:e})}var h,g,_;function v(){return(v=e((()=>{h=n(),f(),o(),i(),c(),g=t(),(0,h.forwardRef)(function(e,t){return(0,g.jsx)(_,{...e,ref:t})}),_=(0,h.forwardRef)(function({message:e,action:t,dim:n=!1,className:r,...i},a){let o=d(`charcoal-notification`,`charcoal-snackbar`,r);return(0,g.jsxs)(`div`,{...i,ref:a,className:o,"data-dim":n,"data-with-action":t!==void 0,children:[(0,g.jsx)(`div`,{role:`status`,className:`charcoal-notification-content`,children:(0,g.jsx)(`div`,{className:`charcoal-notification-label`,children:e})}),t!==void 0&&(0,g.jsx)(m,{action:t})]})})})))()}function y({message:e,actionChildren:t,...n}){let[r,i]=p(n),a=t!==void 0&&t!==``,o=a?{action:(0,x.jsx)(u,{children:t})}:void 0;return(0,b.useEffect)(()=>{},[t,a,e,i]),(0,x.jsxs)(x.Fragment,{children:[r,(0,x.jsx)(u,{onClick:()=>{i(e,o)},children:`show`})]})}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{b=n(),l(),v(),x=t(),S={title:`react/Snackbar`,component:y,parameters:{layout:`centered`,tokenVersion:`v2`,controls:{sort:`requiredFirst`},docs:{description:{component:"`unstable_useSnackbar` を使用すると、表示時間やキューを含む表示制御を利用できます。同時に表示できるスナックバーは1つのみです。表示中に別のスナックバーが発生した場合は、`order` に応じてキューに積むか、表示中のスナックバーを置き換えます。\n\n別々の `unstable_useSnackbar` を呼び出した場合は互いに独立するため、同時表示数は1件に制限されません。\n\n`UnstableSnackbar` は表示専用のコンポーネントです。表示状態や表示時間を制御する機構を持たず、アクションの指定を必須とします。表示の切り替えは利用側で制御してください。"}}},args:{message:`保存しました`,position:`bottom`,duration:5e3,order:`queue`,dim:!1,zIndex:20},argTypes:{position:{options:[`top`,`bottom`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'bottom'`}}},offset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`16`}}},headerOffset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`0`}}},duration:{control:{type:`number`,min:0,step:500},description:`表示時間（ミリ秒）`,table:{category:`Hook`,defaultValue:{summary:`5000`}}},order:{options:[`queue`,`replace`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'queue'`}}},dim:{control:`boolean`,table:{category:`Hook`,defaultValue:{summary:`false`}}},zIndex:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`20`}}},className:{control:`text`,table:{category:`Hook`}},portalContainer:{control:!1,table:{category:`Hook`}},css:{table:{disable:!0}},message:{control:`text`,table:{category:`Show`}},actionChildren:{name:`action`,control:`text`,table:{category:`Show`}}},render:e=>(0,x.jsx)(y,{...e})},C={parameters:{docs:{source:{language:`tsx`,code:`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

export function Example() {
  const [snackbar, showSnackbar] = unstable_useSnackbar()

  return (
    <>
      {snackbar}
      <Button onClick={() => showSnackbar('保存しました')}>
        保存
      </Button>
    </>
  )
}`}}}},w={args:{message:`保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます`}},T={args:{message:(0,x.jsxs)(x.Fragment,{children:[`保存に失敗しました`,(0,x.jsx)(`br`,{}),`通信環境を確認してください`]})}},E={args:{message:`保存しました`,actionChildren:`取り消す`},parameters:{docs:{source:{language:`tsx`,code:`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

export function Example() {
  const [snackbar, showSnackbar] = unstable_useSnackbar()

  return (
    <>
      {snackbar}
      <Button
        onClick={() =>
          showSnackbar('保存しました', {
            action: <Button>取り消す</Button>,
          })
        }
      >
        保存
      </Button>
    </>
  )
}`}}}},D={args:{position:`top`,message:`上部に表示します`}},O={args:{dim:!0,message:`Dim の Snackbar`,actionChildren:`閉じる`}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: \`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

export function Example() {
  const [snackbar, showSnackbar] = unstable_useSnackbar()

  return (
    <>
      {snackbar}
      <Button onClick={() => showSnackbar('保存しました')}>
        保存
      </Button>
    </>
  )
}\`,
      },
    },
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    message:
      '保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます',
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    message: (
      <>
        保存に失敗しました
        <br />
        通信環境を確認してください
      </>
    ),
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    message: '保存しました',
    actionChildren: '取り消す',
  },
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: \`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

export function Example() {
  const [snackbar, showSnackbar] = unstable_useSnackbar()

  return (
    <>
      {snackbar}
      <Button
        onClick={() =>
          showSnackbar('保存しました', {
            action: <Button>取り消す</Button>,
          })
        }
      >
        保存
      </Button>
    </>
  )
}\`,
      },
    },
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    position: 'top',
    message: '上部に表示します',
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    dim: true,
    message: 'Dim の Snackbar',
    actionChildren: '閉じる',
  },
}`,...O.parameters?.docs?.source}}}})))()}k();export{C as Default,O as Dim,w as LongMessage,D as Top,E as WithAction,T as WithLineBreak,S as default};