import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,Tt as n}from"./iframe-DEfZgQbQ.js";import{a as r,i,n as a,o,r as s,t as c}from"./useNotificationQueue-DKiOmdTi.js";import{n as l,t as u}from"./Button-_q-LDqCn.js";import{n as d,t as f}from"./useClassNames-DIzPf9AG.js";function p(e={}){"use memo";let{position:t=`bottom`,dim:n=!1,duration:i,order:o,...c}=e,{state:l,itemRef:u,enqueue:d,close:f,onHoverStart:p,onHoverEnd:_}=a(`snackbar`,{duration:i,order:o,animateReplace:!0});function v(e,t={}){let n=t.onClose;d({message:e,action:t.action,rootAttributes:t.rootAttributes},n===void 0?void 0:e=>n(e??`unmounted`))}let y=l.visibleToasts.some(e=>e.content.action!==void 0)?`bottom`:t;return[(0,g.jsx)(s,{name:`snackbar`,state:l,position:y,...c,children:l.visibleToasts.map(e=>(0,h.createElement)(r,{...e.content.rootAttributes,key:e.key,name:`snackbar`,toast:e,state:l,itemRef:u,onHoverStart:p,onHoverEnd:_,"data-dim":n,"data-with-action":e.content.action!==void 0},e.content.action!==void 0&&(0,g.jsx)(`div`,{onClick:()=>f(e.key,`action`),children:(0,g.jsx)(m,{action:e.content.action})})))}),v]}function m({action:e}){return(0,g.jsx)(`div`,{children:e})}var h,g,_,v;function y(){return(y=e((()=>{h=n(),f(),o(),i(),c(),g=t(),_=(0,h.forwardRef)(function(e,t){return(0,g.jsx)(v,{...e,ref:t})}),v=(0,h.forwardRef)(function({message:e,action:t,dim:n=!1,className:r,...i},a){let o=d(`charcoal-notification`,`charcoal-snackbar`,r);return(0,g.jsxs)(`div`,{...i,ref:a,className:o,"data-dim":n,"data-with-action":t!==void 0,children:[(0,g.jsx)(`div`,{role:`status`,className:`charcoal-notification-content`,children:(0,g.jsx)(`div`,{className:`charcoal-notification-label`,children:e})}),t!==void 0&&(0,g.jsx)(m,{action:t})]})});try{p.displayName=`useSnackbar`,p.__docgenInfo={description:``,displayName:`useSnackbar`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},offset:{defaultValue:{value:`16`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:`画面端からの距離（ピクセル）`,name:`offset`,required:!1,tags:{default:`16`},type:{name:`number | undefined`}},order:{defaultValue:{value:`'queue'`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:`表示中の通知がある場合の次の通知の表示方法`,name:`order`,required:!1,tags:{default:`'queue'`},type:{name:`NotificationOrder | undefined`}},headerOffset:{defaultValue:{value:`0`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:`スクロールに追従しないヘッダーの高さを指定する`,name:`headerOffset`,required:!1,tags:{default:`0`},type:{name:`number | undefined`}},duration:{defaultValue:{value:`5000`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:`通知を表示する時間（ミリ秒）。負の値は 0、数値でない値は 5000 として扱う`,name:`duration`,required:!1,tags:{default:`5000`},type:{name:`number | undefined`}},zIndex:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:``,name:`zIndex`,required:!1,tags:{},type:{name:`number | undefined`}},portalContainer:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/types.ts`,name:`TypeLiteral`}],description:``,name:`portalContainer`,required:!1,tags:{},type:{name:`HTMLElement | undefined`}},position:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,name:`TypeLiteral`}],description:``,name:`position`,required:!1,tags:{},type:{name:`Position | undefined`}},dim:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,name:`TypeLiteral`}],description:``,name:`dim`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}try{_.displayName=`Snackbar`,_.__docgenInfo={description:``,displayName:`Snackbar`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,methods:[],props:{message:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,name:`TypeLiteral`}],description:``,name:`message`,required:!0,tags:{},type:{name:`ReactNode`}},dim:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,name:`TypeLiteral`}],description:``,name:`dim`,required:!1,tags:{},type:{name:`boolean | undefined`}},action:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Notification/Snackbar/index.tsx`,name:`TypeLiteral`}],description:`Snackbar の右側に表示するアクション`,name:`action`,required:!0,tags:{},type:{name:`NonNullable<ReactNode>`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}function b({message:e,actionChildren:t,...n}){let[r,i]=p(n),a=t!==void 0&&t!==``,o=a?{action:(0,S.jsx)(u,{children:t})}:void 0;return(0,x.useEffect)(()=>{},[t,a,e,i]),(0,S.jsxs)(S.Fragment,{children:[r,(0,S.jsx)(u,{onClick:()=>{i(e,o)},children:`show`})]})}var x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x=n(),l(),y(),S=t(),C={title:`react/Snackbar`,component:b,parameters:{layout:`centered`,tokenVersion:`v2`,controls:{sort:`requiredFirst`},docs:{description:{component:"`unstable_useSnackbar` を使用すると、表示時間やキューを含む表示制御を利用できます。同時に表示できるスナックバーは1つのみです。表示中に別のスナックバーが発生した場合は、`order` に応じてキューに積むか、表示中のスナックバーを置き換えます。\n\n別々の `unstable_useSnackbar` を呼び出した場合は互いに独立するため、同時表示数は1件に制限されません。\n\n`UnstableSnackbar` は表示専用のコンポーネントです。表示状態や表示時間を制御する機構を持たず、アクションの指定を必須とします。表示の切り替えは利用側で制御してください。"}}},args:{message:`保存しました`,position:`bottom`,duration:5e3,order:`queue`,dim:!1,zIndex:20},argTypes:{position:{options:[`top`,`bottom`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'bottom'`}}},offset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`16`}}},headerOffset:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`0`}}},duration:{control:{type:`number`,min:0,step:500},description:`表示時間（ミリ秒）`,table:{category:`Hook`,defaultValue:{summary:`5000`}}},order:{options:[`queue`,`replace`],control:{type:`inline-radio`},table:{category:`Hook`,defaultValue:{summary:`'queue'`}}},dim:{control:`boolean`,table:{category:`Hook`,defaultValue:{summary:`false`}}},zIndex:{control:{type:`number`,min:0,step:1},table:{category:`Hook`,defaultValue:{summary:`20`}}},className:{control:`text`,table:{category:`Hook`}},portalContainer:{control:!1,table:{category:`Hook`}},css:{table:{disable:!0}},message:{control:`text`,table:{category:`Show`}},actionChildren:{name:`action`,control:`text`,table:{category:`Show`}}},render:e=>(0,S.jsx)(b,{...e})},w={parameters:{docs:{source:{language:`tsx`,code:`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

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
}`}}}},T={args:{message:`保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます`}},E={args:{message:(0,S.jsxs)(S.Fragment,{children:[`保存に失敗しました`,(0,S.jsx)(`br`,{}),`通信環境を確認してください`]})}},D={args:{message:`保存しました`,actionChildren:`取り消す`},parameters:{docs:{source:{language:`tsx`,code:`import { Button, unstable_useSnackbar } from '@charcoal-ui/react'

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
}`}}}},O={args:{position:`top`,message:`上部に表示します`}},k={args:{dim:!0,message:`Dim の Snackbar`,actionChildren:`閉じる`}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}\`
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    message: '保存した内容はすべての端末に同期され、あとから設定画面で変更できます。長いメッセージは2行を超えると省略されます'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    message: <>
        保存に失敗しました
        <br />
        通信環境を確認してください
      </>
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    message: '保存しました',
    actionChildren: '取り消す'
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
}\`
      }
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    position: 'top',
    message: '上部に表示します'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    dim: true,
    message: 'Dim の Snackbar',
    actionChildren: '閉じる'
  }
}`,...k.parameters?.docs?.source}}}})))()}A();export{w as Default,k as Dim,T as LongMessage,O as Top,D as WithAction,E as WithLineBreak,C as default};