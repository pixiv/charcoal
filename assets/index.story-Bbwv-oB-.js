import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,J as r,P as i,Tt as a,at as o,ct as s,st as c}from"./iframe-B9tuN6NO.js";import{n as l,t as u}from"./ComponentAbstraction-LiEPQr1U.js";import{n as d,t as f}from"./styled-DWaSHtot.js";import{n as p}from"./TextEllipsis-B8clpGPB.js";var m,h,g;function _(){return(_=t((()=>{a(),m=e(a(),1),c(),f(),p(),u(),r(),i(),m.createContext({padding:24}),s.div`
  display: flex;
  height: ${e=>e.hasSubLabel?56:40}px;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${e=>e.sidePadding}px;
  user-select: none;
  cursor: ${e=>e.noClick?`default`:`pointer`};
  transition: 0.2s background-color;

  &:hover {
    ${e=>!e.noHover&&o`
        background-color: ${({theme:e})=>e.color.surface3};
      `}
  }

  ${d(e=>e.disabled)}

  ${n} {
    cursor: default;
    pointer-events: none;

    &:hover {
      background-color: unset;
    }
  }
`,s.div`
  display: flex;
  flex-direction: column;
`,s.div`
  color: ${e=>e.theme.color.text2};
  line-height: 22px;
  font-size: 14px;
  display: grid;
`,s.div`
  color: ${e=>e.theme.color.text3};
  line-height: 18px;
  font-size: 10px;
`,s.a`
  display: block;
`,s.div`
  display: grid;
  gap: 8px;
  grid-auto-flow: column;
  align-items: center;
`,s.div`
  color: ${({theme:e})=>e.color.text3};
  display: flex;
`,h=s.div`
  height: 24px;
`,g=s.div`
  padding: 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${({theme:e})=>e.color.text3};
  margin-top: -2px;
  margin-bottom: 6px;
`;try{h.displayName=`MenuListSpacer`,h.__docgenInfo={description:``,displayName:`MenuListSpacer`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/MenuListItem/index.tsx`,methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},theme:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`theme`,required:!1,tags:{},type:{name:`DefaultTheme | undefined`}},as:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`as`,required:!1,tags:{},type:{name:`undefined`}},forwardedAs:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`forwardedAs`,required:!1,tags:{},type:{name:`undefined`}}},tags:{}}}catch{}try{g.displayName=`MenuListLabel`,g.__docgenInfo={description:``,displayName:`MenuListLabel`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/MenuListItem/index.tsx`,methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},theme:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`theme`,required:!1,tags:{},type:{name:`DefaultTheme | undefined`}},as:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`as`,required:!1,tags:{},type:{name:`undefined`}},forwardedAs:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`forwardedAs`,required:!1,tags:{},type:{name:`undefined`}}},tags:{}}}catch{}})))()}function v({links:e,active:t}){let{Link:n}=l();return(0,y.jsx)(b,{children:e.map((e,r)=>(0,y.jsx)(n,{to:e.to,children:(0,y.jsx)(x,{"aria-current":e.id===t||void 0,children:e.text})},r))})}var y,b,x;function S(){return(S=t((()=>{c(),_(),u(),y=i(),b=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,x=s.div`
  display: flex;
  align-items: center;
  color: ${({theme:e})=>e.color.text3};
  border-radius: 24px;
  font-weight: bold;
  font-size: 14px;
  line-height: 22px;
  padding: 0 16px;
  height: 40px;
  transition: 0.2s color;
  &:hover {
    transition: 0.2s color;
    color: ${({theme:e})=>e.color.text2};
  }
  &[aria-current] {
    color: ${({theme:e})=>e.color.text2};
    background-color: ${({theme:e})=>e.color.surface3};
  }
`;try{v.displayName=`LeftMenu`,v.__docgenInfo={description:``,displayName:`LeftMenu`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/LeftMenu/index.tsx`,methods:[],props:{links:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/LeftMenu/index.tsx`,name:`Props`}],description:``,name:`links`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/LeftMenu/index.tsx`,name:`Props`},required:!0,tags:{},type:{name:`readonly { text: string; to: string; id: ID; }[]`}},active:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/LeftMenu/index.tsx`,name:`Props`}],description:``,name:`active`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/LeftMenu/index.tsx`,name:`Props`},required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var C,w,T,E;function D(){return(D=t((()=>{S(),C=i(),w={title:`react-sandbox/LeftMenu`,component:v},T=[{text:`text1`,to:``,id:`1`},{text:`text2`,to:``,id:`2`},{text:`text3`,to:``,id:`3`}],E={render:e=>(0,C.jsx)(v,{...e,links:T,active:`1`,children:`children`})},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: props => {
    return <LeftMenu {...props} links={links} active="1">
        children
      </LeftMenu>;
  }
}`,...E.parameters?.docs?.source}}}})))()}D();export{E as Default,w as default};