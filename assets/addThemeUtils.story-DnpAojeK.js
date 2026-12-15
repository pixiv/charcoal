import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{R as n,ct as r,dt as i,lt as a,ut as o}from"./iframe-WFF7BvO2.js";function s(e){return e===void 0?``:typeof e==`number`?`${e}px`:e}function c(e,t,n,i){return r`
    margin: ${s(e)} ${s(t)} ${s(n)} ${s(i)};
  `}function l(e){return r`
    margin-top: ${s(e)};
  `}function u(e){return r`
    margin-bottom: ${s(e)};
  `}function d(e){return r`
    margin-left: ${s(e)};
  `}function f(e){return r`
    margin-right: ${s(e)};
  `}function p(){return(p=e((()=>{o()})))()}function m(e,t,n,i){return r`
    padding: ${e}px ${s(t)} ${s(n)} ${s(i)};
  `}function h(e){return r`
    padding-top: ${e}px;
  `}function g(e){return r`
    padding-bottom: ${e}px;
  `}function _(e){return r`
    padding-left: ${e}px;
  `}function v(e){return r`
    padding-right: ${e}px;
  `}function y(){return(y=e((()=>{o()})))()}function b(e,t){return r`
    gap: ${e}px ${s(t)};
  `}function x(e){return r`
    row-gap: ${e}px;
  `}function S(e){return r`
    column-gap: ${e}px;
  `}function C(){return(C=e((()=>{o()})))()}var w;function T(){return(T=e((()=>{o(),w=r`
  &:disabled,
  &[aria-disabled]:not([aria-disabled='false']) {
    opacity: 0.32;
    cursor: default;
  }
`})))()}function E(e,t=!1,n=!1){return r`
    font-size: ${e}px;
    line-height: ${e+8}px;
    display: flow-root;
    ${t===!0&&D}
    ${n!==!0&&O}
  `}var D,O;function k(){return(k=e((()=>{o(),D=r`
  font-weight: bold;
`,O=r`
  &::before {
    display: block;
    width: 0;
    height: 0;
    content: '';
    margin-top: -4px;
  }

  &::after {
    display: block;
    width: 0;
    height: 0;
    content: '';
    margin-bottom: -4px;
  }
`})))()}var A;function j(){return(j=e((()=>{o(),A=r`
  &:focus {
    outline: none;
    box-shadow: 0 0 0 4px rgba(0, 150, 250, 0.32);
  }
  &:focus:not(:focus-visible) {
    box-shadow: none;
  }
  &:focus-visible {
    box-shadow: 0 0 0 4px rgba(0, 150, 250, 0.32);
  }
`})))()}var M;function N(){return(N=e((()=>{o(),M=r`
  box-shadow: 0 0 0 4px rgba(255, 43, 0, 0.32);
`})))()}function P(e){return{...e,utils:{margin:c,marginTop:l,marginLeft:d,marginBottom:u,marginRight:f,padding:m,paddingTop:h,paddingLeft:_,paddingBottom:g,paddingRight:v,gap:b,rowGap:x,columnGap:S,typography:E,focusVisibleFocusRingCss:A,assertiveRingCss:M,disabledCss:w}}}function F(){return(F=e((()=>{p(),y(),C(),T(),k(),j(),N()})))()}function I(e){return{...P(e),color:{...e.color,mycolor:`#ff9e8c`}}}function L(){return(L=e((()=>{F()})))()}var R=t({Example:()=>V,default:()=>B}),z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{o(),L(),z=n(),B={title:`styled/addThemeUtils`},V=()=>(0,z.jsx)(a,{theme:I,children:(0,z.jsxs)(H,{children:[(0,z.jsx)(q,{children:(0,z.jsx)(G,{children:"${({ theme }) => theme.utils.typography(14, true)}"})}),(0,z.jsx)(q,{children:(0,z.jsx)(K,{children:(0,z.jsx)(U,{children:(0,z.jsx)(W,{children:`\${({ theme }) => [
    theme.utils.margin(16, 'auto'),
    theme.utils.padding(4, 8, 16, 24),
  ]}`})})})}),(0,z.jsx)(q,{children:(0,z.jsx)(J,{children:`theme.utils.assertiveRingCss`})}),(0,z.jsxs)(q,{children:[(0,z.jsx)(Y,{children:`theme.utils.focusVisibleFocusRingCss`}),(0,z.jsx)(Y,{disabled:!0,children:`theme.utils.disabledCss`})]})]})}),H=i.div`
  ${({theme:e})=>e.utils.gap(40)}
  color: ${({theme:e})=>e.color.text1};
  display: flex;
  flex-direction: column;
  white-space: nowrap;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono',
    'Courier New', monospace;
`,U=i.pre`
  margin: 0;
`,W=i.code`
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono',
    'Courier New', monospace;
`,G=i.div`
  ${({theme:e})=>e.utils.typography(14,!0)}
`,K=i.div`
  color: ${({theme:e})=>e.color.text1};
  background-color: ${({theme:e})=>e.color.background2};
  border: 1px solid ${({theme:e})=>e.color.border};
  ${({theme:e})=>[e.utils.margin(16,`auto`),e.utils.padding(4,8,16,24)]}
`,q=i.div`
  box-sizing: border-box;
  display: flex;
  background-color: ${({theme:e})=>e.color.background1};
  border: 1px solid ${({theme:e})=>e.color.border};
  overflow-x: auto;
  overflow-y: hidden;
`,J=i.div`
  ${({theme:e})=>[e.utils.assertiveRingCss,e.utils.margin(8)]}
  transition: 0.2s box-shadow;
`,Y=i.button`
  ${({theme:e})=>[e.utils.focusVisibleFocusRingCss,e.utils.disabledCss,e.utils.padding(0,16),e.utils.margin(16)]}
  transition: 0.2s box-shadow;

  cursor: pointer;
  height: 40px;
  background-color: ${({theme:e})=>e.color.brand};
  color: ${({theme:e})=>e.color.text5};
  border: none;
  border-radius: 9999px;

  :not(:disabled):active {
    background-color: var(--charcoal-brand-press);
  }
`,V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => (
  <ThemeProvider theme={myTheme}>
    <RootDiv>
      <Bg1Div>
        <TypographyDiv>
          {'\${({ theme }) => theme.utils.typography(14, true)}'}
        </TypographyDiv>
      </Bg1Div>

      <Bg1Div>
        <MarginDiv>
          <Pre>
            <Code>
              {\`\\\${({ theme }) => [
    theme.utils.margin(16, 'auto'),
    theme.utils.padding(4, 8, 16, 24),
  ]}\`}
            </Code>
          </Pre>
        </MarginDiv>
      </Bg1Div>

      <Bg1Div>
        <AssertiveRingDiv>{'theme.utils.assertiveRingCss'}</AssertiveRingDiv>
      </Bg1Div>

      <Bg1Div>
        <StyledButton>{'theme.utils.focusVisibleFocusRingCss'}</StyledButton>

        <StyledButton disabled>{'theme.utils.disabledCss'}</StyledButton>
      </Bg1Div>
    </RootDiv>
  </ThemeProvider>
)`,...V.parameters?.docs?.source}}}})))()}export{R as n,X as r,V as t};