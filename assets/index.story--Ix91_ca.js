import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,Q as r,R as i,St as a,V as o,Y as s,ct as c,dt as l,st as u,ut as d}from"./iframe-DSPMA6BE.js";var f,p;function m(){return(m=t((()=>{n(),f=o(2,80,24)+24,p=o(12,80,24)})))()}function h({menu:e,children:t,header:n,center:r=!1,wide:i,isHeaderTopMenu:a=!1}){let o={center:r,wide:r?!0:i??!1,withLeft:e!=null&&!a};return(0,v.jsxs)(S,{children:[(0,v.jsxs)(y.Provider,{value:o,children:[o.withLeft&&(0,v.jsx)(C,{children:e}),(0,v.jsxs)(w,{center:r,children:[n!=null&&(0,v.jsx)(T,{children:n}),a&&(0,v.jsx)(b,{children:e}),(0,v.jsx)(E,{children:t})]})]}),(0,v.jsx)(x,{})]})}var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{g=a(),_=e(a(),1),d(),m(),n(),r(),v=i(),y=_.createContext({wide:!1,center:!1,withLeft:!1}),b=l.div`
  margin-bottom: 40px;
  overflow-x: auto;
  word-break: keep-all;

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
    margin-bottom: 0;
    padding-left: 16px;
    padding-bottom: 16px;
    background-color: ${({theme:e})=>e.color.surface2};
  }
`,x=u`
  :root {
    background-color: ${({theme:e})=>e.color.background2};

    @media ${({theme:e})=>s(e.breakpoint.screen1)} {
      background-color: ${({theme:e})=>e.color.background1};
    }
  }
`,S=l.div`
  display: flex;
  background-color: ${({theme:e})=>e.color.background2};

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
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
  max-width: ${e=>e.center?o(6,80,24):p}px;
  padding: 40px ${72}px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
    padding: 0;
  }
`,T=l.div`
  font-weight: bold;
  margin-bottom: 12px;
  font-size: 20px;
  line-height: 28px;
  color: ${({theme:e})=>e.color.text2};

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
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

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
    gap: 0;
    background-color: ${({theme:e})=>e.color.background1};
    padding-bottom: 60px;
  }
`,_.forwardRef(function({span:e,children:t},n){let{withLeft:r}=(0,g.useContext)(y);return(0,v.jsx)(D,{span:e,withLeft:r,ref:n,children:t})}),D=l.div`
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

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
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

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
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
`,O={wide:{x:40,y:40},default:{x:24,y:24},column1:{x:16,y:16},narrow:{x:24,yTop:12,yBottom:20},narrowColumn1:{x:16,yTop:4,yBottom:0}},l.div`
  padding: ${e=>e.narrow?`${O.narrow.yTop}px ${e.horizontal?0:O.narrow.x}px ${O.narrow.yBottom}px`:e.wide?`${e.horizontal?0:O.wide.y}px ${O.wide.x}px`:`${e.horizontal?0:O.default.y}px ${O.default.x}px`};

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
    padding: ${e=>e.narrow?`${O.narrowColumn1.yTop}px ${e.horizontal?0:O.narrowColumn1.x}px ${O.narrowColumn1.yBottom}px`:`${O.column1.y}px ${O.column1.x}px 0`};
  }

  width: 100%;
  box-sizing: border-box;
`,l.div`
  margin: 0 -${e=>e.wide?O.wide.x:O.default.x}px;
  margin-top: -${({cancelTop:e=!1,wide:t})=>e?t?O.wide.y:O.default.y:0}px;

  @media ${({theme:e})=>s(e.breakpoint.screen1)} {
    margin: 0 -${O.column1.x}px;
    margin-top: -${({cancelTop:e=!1})=>e?O.column1.x:0}px;
  }
`})))()}var A,j,M;function N(){return(N=t((()=>{k(),A=i(),j={title:`react-sandbox/Layout`,component:h},M={render:e=>(0,A.jsx)(h,{...e,menu:(0,A.jsx)(A.Fragment,{children:`menu`}),header:(0,A.jsx)(A.Fragment,{children:`header`}),children:`children`})},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (props) => {
    return (
      <Layout {...props} menu={<>menu</>} header={<>header</>}>
        children
      </Layout>
    )
  },
}`,...M.parameters?.docs?.source}}}})))()}N();export{M as Default,j as default};