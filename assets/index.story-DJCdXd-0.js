import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,I as r,J as i,L as a,P as o,Tt as s,at as c,ct as l,it as u,st as d}from"./iframe-DJ5p1-O8.js";var f,p;function m(){return(m=t((()=>{r(),f=a(2,80,24)+24,p=a(12,80,24)})))()}function h({menu:e,children:t,header:n,center:r=!1,wide:i,isHeaderTopMenu:a=!1}){let o={center:r,wide:r?!0:i??!1,withLeft:e!=null&&!a};return(0,v.jsxs)(S,{children:[(0,v.jsxs)(y.Provider,{value:o,children:[o.withLeft&&(0,v.jsx)(C,{children:e}),(0,v.jsxs)(w,{center:r,children:[n!=null&&(0,v.jsx)(T,{children:n}),a&&(0,v.jsx)(b,{children:e}),(0,v.jsx)(E,{children:t})]})]}),(0,v.jsx)(x,{})]})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=t((()=>{g=s(),_=e(s(),1),d(),m(),r(),i(),v=o(),y=_.createContext({wide:!1,center:!1,withLeft:!1}),b=l.div`
  margin-bottom: 40px;
  overflow-x: auto;
  word-break: keep-all;

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    margin-bottom: 0;
    padding-left: 16px;
    padding-bottom: 16px;
    background-color: ${({theme:e})=>e.color.surface2};
  }
`,x=u`
  :root {
    background-color: ${({theme:e})=>e.color.background2};

    @media ${({theme:e})=>n(e.breakpoint.screen1)} {
      background-color: ${({theme:e})=>e.color.background1};
    }
  }
`,S=l.div`
  display: flex;
  background-color: ${({theme:e})=>e.color.background2};

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    background-color: ${({theme:e})=>e.color.background1};
  }
`,C=l.div`
  min-width: ${f}px;
  padding: 40px 0 40px ${24}px;
  box-sizing: border-box;

  @media ${({theme:e})=>e.breakpoint.screen3} {
    display: none;
  }
`,w=l.div`
  flex-grow: 1;
  /* https://www.w3.org/TR/css-flexbox-1/#min-size-auto */
  min-width: 0;
  max-width: ${e=>e.center?a(6,80,24):p}px;
  padding: 40px ${72}px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    padding: 0;
  }
`,T=l.div`
  font-weight: bold;
  margin-bottom: 12px;
  font-size: 20px;
  line-height: 28px;
  color: ${({theme:e})=>e.color.text2};

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    margin-bottom: 0;
    padding: 12px;
    font-size: 16px;
    line-height: 24px;
    display: flex;
    justify-content: center;
    background-color: ${({theme:e})=>e.color.surface2};
  }
`,E=l.div`
  display: grid;
  gap: ${24}px;
  grid-template-columns: 1fr;
  grid-auto-columns: 1fr;
  grid-auto-rows: auto;

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    gap: 0;
    background-color: ${({theme:e})=>e.color.background1};
    padding-bottom: 60px;
  }
`,D=_.forwardRef(function({span:e,children:t},n){let{withLeft:r}=(0,g.useContext)(y);return(0,v.jsx)(O,{span:e,withLeft:r,ref:n,children:t})}),O=l.div`
  grid-column-start: auto;
  grid-column-end: span ${e=>e.span};
  border-radius: 24px;
  color: ${({theme:e})=>e.color.text2};
  background-color: ${({theme:e})=>e.color.background1};
  /* https://www.w3.org/TR/css-grid-1/#min-size-auto */
  min-width: 0;

  @media ${e=>e.withLeft?e.theme.breakpoint.screen4:e.theme.breakpoint.screen3} {
    ${e=>e.span>2&&c`
        grid-column-end: span 2;
      `}
  }

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    ${e=>e.span>1&&c`
        grid-column-end: span 1;
      `}

    border-radius: 0;
    padding-bottom: 40px;
  }
`,l.div`
  padding: 0 ${e=>e.wide?40:24}px;
  height: ${e=>e.wide?64:48}px;
  display: grid;
  align-items: center;
  font-size: 16px;
  line-height: 24px;
  font-weight: bold;
  background-color: ${({theme:e})=>e.color.surface2};
  color: ${({theme:e})=>e.color.text2};
  border-radius: 24px 24px 0 0;
  ${e=>e.center&&c`
      justify-content: center;
    `}

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    margin-top: 4px;
    padding: 0 16px;
    background: none;
    overflow-x: auto;
    border-radius: unset;
    ${e=>e.wide&&c`
        height: 48px;
        margin-top: 0;
      `}
  }
`,k={wide:{x:40,y:40},default:{x:24,y:24},column1:{x:16,y:16},narrow:{x:24,yTop:12,yBottom:20},narrowColumn1:{x:16,yTop:4,yBottom:0}},A=l.div`
  padding: ${e=>e.narrow?`${k.narrow.yTop}px ${e.horizontal?0:k.narrow.x}px ${k.narrow.yBottom}px`:e.wide?`${e.horizontal?0:k.wide.y}px ${k.wide.x}px`:`${e.horizontal?0:k.default.y}px ${k.default.x}px`};

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    padding: ${e=>e.narrow?`${k.narrowColumn1.yTop}px ${e.horizontal?0:k.narrowColumn1.x}px ${k.narrowColumn1.yBottom}px`:`${k.column1.y}px ${k.column1.x}px 0`};
  }

  width: 100%;
  box-sizing: border-box;
`,j=l.div`
  margin: 0 -${e=>e.wide?k.wide.x:k.default.x}px;
  margin-top: -${({cancelTop:e=!1,wide:t})=>e?t?k.wide.y:k.default.y:0}px;

  @media ${({theme:e})=>n(e.breakpoint.screen1)} {
    margin: 0 -${k.column1.x}px;
    margin-top: -${({cancelTop:e=!1})=>e?k.column1.x:0}px;
  }
`;try{h.displayName=`Layout`,h.__docgenInfo={description:``,displayName:`Layout`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,methods:[],props:{menu:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`}],description:``,name:`menu`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`ReactNode`}},isHeaderTopMenu:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`}],description:``,name:`isHeaderTopMenu`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},header:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`}],description:``,name:`header`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`ReactNode`}},wide:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`}],description:``,name:`wide`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}},center:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`}],description:``,name:`center`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`Props`},required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}try{D.displayName=`LayoutItem`,D.__docgenInfo={description:``,displayName:`LayoutItem`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,methods:[],props:{span:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`LayoutItemProps`}],description:``,name:`span`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`LayoutItemProps`},required:!0,tags:{},type:{name:`number`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}try{A.displayName=`StyledLayoutItemBody`,A.__docgenInfo={description:``,displayName:`StyledLayoutItemBody`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},horizontal:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`}],description:``,name:`horizontal`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`},required:!0,tags:{},type:{name:`boolean`}},wide:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`}],description:``,name:`wide`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`},required:!0,tags:{},type:{name:`boolean`}},narrow:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`}],description:``,name:`narrow`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledLayoutItemBodyProps`},required:!0,tags:{},type:{name:`boolean`}},theme:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`theme`,required:!1,tags:{},type:{name:`DefaultTheme | undefined`}},as:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`as`,required:!1,tags:{},type:{name:`undefined`}},forwardedAs:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`forwardedAs`,required:!1,tags:{},type:{name:`undefined`}}},tags:{}}}catch{}try{j.displayName=`StyledCancelLayoutItemBodyPadding`,j.__docgenInfo={description:``,displayName:`StyledCancelLayoutItemBodyPadding`,filePath:`/home/runner/work/charcoal/charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+react@18.3.20/node_modules/@types/react/index.d.ts`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},wide:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledCancelLayoutItemBodyPaddingProps`}],description:``,name:`wide`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledCancelLayoutItemBodyPaddingProps`},required:!0,tags:{},type:{name:`boolean`}},cancelTop:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledCancelLayoutItemBodyPaddingProps`}],description:``,name:`cancelTop`,parent:{fileName:`charcoal/packages/react-sandbox/src/components/Layout/index.tsx`,name:`StyledCancelLayoutItemBodyPaddingProps`},required:!1,tags:{},type:{name:`boolean | undefined`}},theme:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`theme`,required:!1,tags:{},type:{name:`DefaultTheme | undefined`}},as:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`as`,required:!1,tags:{},type:{name:`undefined`}},forwardedAs:{defaultValue:null,declarations:[{fileName:`charcoal/node_modules/.pnpm/@types+styled-components@5.1.34/node_modules/@types/styled-components/index.d.ts`,name:`TypeLiteral`}],description:``,name:`forwardedAs`,required:!1,tags:{},type:{name:`undefined`}}},tags:{}}}catch{}})))()}var N,P,F;function I(){return(I=t((()=>{M(),N=o(),P={title:`react-sandbox/Layout`,component:h},F={render:e=>(0,N.jsx)(h,{...e,menu:(0,N.jsx)(N.Fragment,{children:`menu`}),header:(0,N.jsx)(N.Fragment,{children:`header`}),children:`children`})},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: props => {
    return <Layout {...props} menu={<>menu</>} header={<>header</>}>
        children
      </Layout>;
  }
}`,...F.parameters?.docs?.source}}}})))()}I();export{F as Default,P as default};