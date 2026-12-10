import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,P as n,Tt as r}from"./iframe-smj0n5qc.js";import{n as i,t as a}from"./useClassNames-B0yQXP0U.js";import{n as o,t as s}from"./IconButton-DWAW-s9P.js";function c(e,t,n=7){"use memo";let r=Math.min(t,Math.max(e+Math.floor(n/2),n)),i=(()=>{if(r<=n)return Array.from({length:1+r-1},(e,t)=>1+t);{let e=r-(n-1)+2;return[1,`...`,...Array.from({length:1+r-e},(t,n)=>e+n)]}})();return(0,l.useDebugValue)(i),i}var l;function u(){return(u=e((()=>{l=r(),t()})))()}function d(){let e=(0,f.useContext)(p);if(e==null)throw Error(`Pagination components must be used within a Pagination component`);return e}var f,p;function m(){return(m=e((()=>{f=r(),p=(0,f.createContext)(null)})))()}function h({direction:e,ariaLabel:t}){"use memo";let{page:n,pageCount:r,size:a,isLinkMode:o,makeUrl:c,LinkComponent:l,makeClickHandler:u,linkProps:f}=d(),p=e===`prev`,m=p?Math.max(1,n-1):Math.min(r,n+1),h=p?n<=1:n>=r,g=i(`charcoal-pagination-nav-button`,f?.className);return(0,v.jsx)(s,{icon:p?`24/Prev`:`24/Next`,size:a,"data-hidden":h||void 0,"aria-label":t,...o&&c?{component:l,href:c(m),"aria-disabled":h,...f,className:g}:{disabled:h,onClick:u(m),className:g}})}function g({value:e}){"use memo";let{page:t,size:n,isLinkMode:r,makeUrl:a,LinkComponent:o,makeClickHandler:c,linkProps:l}=d(),u=i(`charcoal-pagination-button`,l?.className);return e===`...`?(0,v.jsx)(s,{icon:`24/Dot`,size:n,disabled:!0,className:`charcoal-pagination-spacer`,"aria-hidden":!0}):e===t?(0,v.jsx)(`span`,{className:`charcoal-pagination-button`,"aria-current":`page`,children:e}):typeof e==`number`?r&&a?(0,v.jsx)(o,{href:a(e),...l,className:u,children:e}):(0,v.jsx)(`button`,{type:`button`,className:`charcoal-pagination-button`,onClick:c(e),children:e}):null}function _({page:e,pageCount:t,pageRangeDisplayed:n,size:r=`M`,onChange:a,makeUrl:o,component:s=`a`,linkProps:l,className:u,ariaLabelNext:d=`Next`,ariaLabelPrev:f=`Previous`,...m}){"use memo";let _=c(e,t,n),y=o!==void 0,b=e=>()=>a?.(e),x=i(`charcoal-pagination`,u),S={page:e,pageCount:t,size:r,isLinkMode:y,makeUrl:o,LinkComponent:s,makeClickHandler:b,linkProps:l};return(0,v.jsx)(p.Provider,{value:S,children:(0,v.jsxs)(`nav`,{"data-size":r,"aria-label":`Pagination`,...m,className:x,children:[(0,v.jsx)(h,{direction:`prev`,ariaLabel:f}),_.map(e=>(0,v.jsx)(g,{value:e},e)),(0,v.jsx)(h,{direction:`next`,ariaLabel:d})]})})}var v;function y(){return(y=e((()=>{u(),a(),o(),m(),v=n();try{_.displayName=`Pagination`,_.__docgenInfo={description:``,displayName:`Pagination`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Pagination/index.tsx`,methods:[],props:{page:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`page`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!0,tags:{},type:{name:`number`}},pageCount:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`pageCount`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!0,tags:{},type:{name:`number`}},pageRangeDisplayed:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`pageRangeDisplayed`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!1,tags:{},type:{name:`PageRangeDisplayed | undefined`}},size:{defaultValue:{value:`M`},declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`size`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!1,tags:{},type:{name:`Size | undefined`}},ariaLabelPrev:{defaultValue:{value:`Previous`},declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`ariaLabelPrev`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!1,tags:{},type:{name:`string | undefined`}},ariaLabelNext:{defaultValue:{value:`Next`},declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`}],description:``,name:`ariaLabelNext`,parent:{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`PaginationCommonProps`},required:!1,tags:{},type:{name:`string | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`},{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((newPage: number) => void) | undefined`}},makeUrl:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`},{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`makeUrl`,required:!1,tags:{},type:{name:`((page: number) => string) | undefined`}},component:{defaultValue:{value:`'a'`},declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`},{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:"The component used for link elements. Receives `href`, `className`, and `children`.",name:`component`,required:!1,tags:{default:`'a'`},type:{name:`ElementType<any, keyof IntrinsicElements> | undefined`}},linkProps:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`},{fileName:`charcoal/packages/react/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:`Additional props passed to all link elements (e.g. Next.js Link's scroll, prefetch).`,name:`linkProps`,required:!1,tags:{},type:{name:`Omit<PropsWithoutRef<ComponentProps<T>>, "children" | "href"> | undefined`}}},tags:{}}}catch{}})))()}function b(e){let[t,n]=(0,C.useState)(e.page);return(0,w.jsx)(_,{page:t,pageCount:e.pageCount,pageRangeDisplayed:e.pageRangeDisplayed,size:e.size,onChange:n})}function x(e){let t=window.location.hash.match(/^#page-(\d+)$/);return t?parseInt(t[1],10):e}function S(e){let[t,n]=(0,C.useState)(()=>x(e.page));return(0,C.useEffect)(()=>{let t=()=>n(x(e.page));return window.addEventListener(`hashchange`,t),()=>window.removeEventListener(`hashchange`,t)},[e.page]),(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`p`,{style:{marginBottom:8,fontSize:14,color:`#666`},children:[`Current page: `,t]}),(0,w.jsx)(_,{page:t,pageCount:e.pageCount,pageRangeDisplayed:e.pageRangeDisplayed,size:e.size,makeUrl:e=>`#page-${e}`,linkProps:e.linkProps})]})}var C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{C=r(),y(),w=n(),T={title:`react/Pagination`,component:_,parameters:{layout:`centered`},render:e=>(0,w.jsx)(b,{...e})},E={args:{page:5,pageCount:10}},D={args:{page:1,pageCount:10}},O={args:{page:10,pageCount:10}},k={args:{page:50,pageCount:103}},A={args:{page:5,pageCount:10,size:`S`}},j={args:{page:5,pageCount:10,pageRangeDisplayed:5,size:`S`}},M={parameters:{tokenVersion:`v2`},args:{page:50,pageCount:103,pageRangeDisplayed:5}},N={args:{page:5,pageCount:10},render:e=>(0,w.jsx)(S,{...e})},P={args:{page:5,pageCount:10,linkProps:{scroll:`marker`}},render:e=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`p`,{style:{marginBottom:8,fontSize:14,color:`#666`},children:`linkProps を渡した例（scroll: 'marker' は Next.js Link 用）`}),(0,w.jsx)(S,{...e})]})},F={render:()=>(0,w.jsx)(_,{page:5,pageCount:100,component:`a`,makeUrl:e=>`https://example.com?page=${e}`})},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    page: 1,
    pageCount: 10
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    page: 10,
    pageCount: 10
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    page: 50,
    pageCount: 103
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10,
    size: 'S'
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10,
    pageRangeDisplayed: 5,
    size: 'S'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  args: {
    page: 50,
    pageCount: 103,
    pageRangeDisplayed: 5
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10
  },
  render: args => <LinkPaginationWithState {...args} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    pageCount: 10,
    linkProps: {
      scroll: 'marker'
    }
  },
  render: args => <div>
      <p style={{
      marginBottom: 8,
      fontSize: 14,
      color: '#666'
    }}>
        linkProps を渡した例（scroll: &apos;marker&apos; は Next.js Link 用）
      </p>
      <LinkPaginationWithState {...args} />
    </div>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination page={5} pageCount={100} component="a" makeUrl={p => \`https://example.com?page=\${p}\`} />;
  }
}`,...F.parameters?.docs?.source}}}})))()}I();export{F as ComponentAStory,E as Default,D as FirstPage,O as LastPage,N as LinkPaginationStory,P as LinkPaginationWithLinkProps,k as ManyPages,j as PageRange5,A as SizeS,M as TokenV2,T as default};