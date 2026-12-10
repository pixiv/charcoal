import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,J as r,P as i,Tt as a,at as o,ct as s,st as c}from"./iframe-CFBULZls.js";import{n as l,t as u}from"./ComponentAbstraction-Cijiv4Hk.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=t((()=>{d=e(a(),1),c(),r(),u(),f=i(),p=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1},a){return(0,f.jsx)(v,{active:n,reactive:i,hover:r,onClick:n&&!i?void 0:e,ref:a,children:t})}),m=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1,width:a,height:o},s){return(0,f.jsx)(b,{active:n,reactive:i,hover:r,onClick:n&&!i?void 0:e,ref:s,buttonWidth:a,buttonHeight:o,children:t})}),h=d.forwardRef(function({onClick:e,children:t,active:n=!1,hover:r,reactive:i=!1,...a},o){let{Link:s}=l();return n&&!i?(0,f.jsx)(y,{active:!0,hover:r,ref:o,children:t}):(0,f.jsx)(s,{...a,onClick:e,children:(0,f.jsx)(y,{active:n,reactive:i,hover:r,ref:o,children:t})})}),g=o`
  display: block;
  outline: none;
  border: none;
  padding: 9px 24px;
  font-size: 14px;
  line-height: 22px;
  font-weight: bold;
  border-radius: /* absurd radius, but ensures rounded corners */ 2000px;
  transition: color 0.2s;
  color: ${({theme:e})=>e.color.text3};
  cursor: pointer;
  user-select: none;
  background-color: transparent;

  &:hover {
    color: ${({theme:e})=>e.color.text2};
  }

  ${({hover:e=!1})=>e&&o`
      color: ${({theme:e})=>e.color.text2};
    `}

  ${({active:e=!1})=>e&&o`
      background-color: ${({theme:e})=>e.color.surface3};
      color: ${({theme:e})=>e.color.text2};
    `}

  ${({active:e=!1,reactive:t=!1})=>e&&!t&&o`
      cursor: default;
    `}

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    padding: 5px 16px;
  }
`,_=o`
  padding: 0;

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    padding: 0;
  }
`,v=s.button`
  ${g}
`,y=s.span`
  ${g}
`,b=s(v)`
  ${_};
  ${e=>e.buttonWidth!==void 0&&`width: ${e.buttonWidth}px;`}
  ${e=>e.buttonHeight!==void 0&&`height: ${e.buttonHeight}px;`}
`,x=s.div`
  display: flex;
`;try{p.displayName=`FilterButton`,p.__docgenInfo={description:``,displayName:`FilterButton`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,methods:[],props:{active:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`active`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},hover:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`hover`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},reactive:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`reactive`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},onClick:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`onClick`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`MouseEventHandler<HTMLButtonElement> | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}try{m.displayName=`FilterIconButton`,m.__docgenInfo={description:``,displayName:`FilterIconButton`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,methods:[],props:{width:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`FilterIconButtonProps`}],description:``,name:`width`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`FilterIconButtonProps`},required:!1,tags:{},type:{name:`number | undefined`}},height:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`FilterIconButtonProps`}],description:``,name:`height`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`FilterIconButtonProps`},required:!1,tags:{},type:{name:`number | undefined`}},active:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`active`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},hover:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`hover`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},reactive:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`reactive`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},onClick:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`onClick`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`MouseEventHandler<HTMLButtonElement> | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}try{h.displayName=`FilterLink`,h.__docgenInfo={description:``,displayName:`FilterLink`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,methods:[],props:{active:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`active`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},hover:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`hover`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},reactive:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`}],description:``,name:`reactive`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},onClick:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`DOMAttributes`}],description:``,name:`onClick`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`MouseEventHandler<HTMLAnchorElement> | undefined`}},to:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/_lib/ComponentAbstraction.tsx`,name:`TypeLiteral`}],description:`リンクのURL`,name:`to`,required:!0,tags:{},type:{name:`string`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}try{x.displayName=`Filter`,x.__docgenInfo={description:``,displayName:`Filter`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Filter/index.tsx`,methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},theme:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`theme`,required:!1,tags:{},type:{name:`DefaultTheme | undefined`}},as:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`as`,required:!1,tags:{},type:{name:`undefined`}},forwardedAs:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`forwardedAs`,required:!1,tags:{},type:{name:`undefined`}}},tags:{}}}catch{}})))()}var C,w,T;function E(){return(E=t((()=>{S(),C=i(),w={title:`react-sandbox/Filter`,component:p},T={render:e=>(0,C.jsxs)(C.Fragment,{children:[`FilterButton: `,(0,C.jsx)(p,{...e,children:`test`}),`FilterLink: `,(0,C.jsx)(h,{...e,children:`test`}),`FilterIconButton:`,` `,(0,C.jsx)(m,{width:40,height:40,...e,children:`test`})]})},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: props => {
    return <>
        FilterButton: <FilterButton {...props}>test</FilterButton>
        FilterLink: <FilterLink {...props}>test</FilterLink>
        FilterIconButton:{' '}
        <FilterIconButton width={40} height={40} {...props}>
          test
        </FilterIconButton>
      </>;
  }
}`,...T.parameters?.docs?.source}}}})))()}E();export{T as Default,w as default};