import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,P as r,Tt as i}from"./iframe-DnvoP_X-.js";import{n as a,t as o}from"./useClassNames-DOUsAu2b.js";var s,c;function l(){return(l=t((()=>{s=e(i(),1),c=s.createContext({name:void 0,selected:void 0,disabled:!1,readonly:!1,invalid:!1,onChange(){throw Error(`Cannot find onChange() handler. Perhaps you forgot to wrap with <RadioGroup> ?`)}})})))()}var u,d,f,p;function m(){return(m=t((()=>{u=i(),o(),d=r(),f=(0,u.forwardRef)(function({onChange:e,invalid:t,className:n,...r},i){let o=(0,u.useCallback)(t=>{let n=t.currentTarget;e?.(n.value)},[e]),s=a(`charcoal-radio-input`,n);return(0,d.jsx)(`input`,{className:s,ref:i,type:`radio`,onChange:o,"aria-invalid":t,...r})}),p=(0,u.memo)(f);try{f.displayName=`RadioInput`,f.__docgenInfo={description:``,displayName:`RadioInput`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Radio/RadioInput/index.tsx`,methods:[],props:{invalid:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioInput/index.tsx`,name:`TypeLiteral`}],description:``,name:`invalid`,required:!1,tags:{},type:{name:`boolean | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioInput/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((value: string) => void) | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}var h,g,_,v,y;function b(){return(b=t((()=>{h=i(),i(),g=e(n(),1),o(),l(),m(),_=r(),v=(0,h.forwardRef)(function({value:e,disabled:t=!1,children:n,...r},i){let{name:o,selected:s,disabled:l,readonly:u,invalid:d,onChange:f}=(0,h.useContext)(c),m=a(`charcoal-radio__label`,r.className);(0,g.default)(o!==void 0,`"name" is not Provided for <Radio>. Perhaps you forgot to wrap with <RadioGroup> ?`);let v=e===s,y=t||l,b=u&&!v;return(0,_.jsxs)(`label`,{"aria-disabled":y||b,className:m,children:[(0,_.jsx)(p,{name:o,value:e,checked:v,"aria-invalid":d,onChange:f,disabled:y||b,ref:i}),n!=null&&(0,_.jsx)(`div`,{className:`charcoal-radio__label_div`,children:n})]})}),y=(0,h.memo)(v);try{v.displayName=`Radio`,v.__docgenInfo={description:``,displayName:`Radio`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Radio/index.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`string`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}var x,S,C;function w(){return(w=t((()=>{x=i(),i(),o(),l(),S=r(),C=(0,x.forwardRef)(function({value:e,label:t,name:n,onChange:r,disabled:i,readonly:o,invalid:s,children:l,"aria-orientation":u=`vertical`,...d},f){let p=a(`charcoal-radio-group`,d.className),m=(0,x.useCallback)(e=>{r(e)},[r]),h=(0,x.useMemo)(()=>({name:n,selected:e,disabled:i??!1,readonly:o??!1,invalid:s??!1,onChange:m}),[i,m,s,n,o,e]);return(0,S.jsx)(c.Provider,{value:h,children:(0,S.jsx)(`div`,{role:`radiogroup`,"aria-disabled":i,"aria-invalid":s,"aria-label":t,"aria-labelledby":d[`aria-labelledby`],"aria-orientation":u,className:p,ref:f,children:l})})});try{C.displayName=`RadioGroup`,C.__docgenInfo={description:``,displayName:`RadioGroup`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:`aria-label of RadioGroup`,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},name:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!0,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(next: Value) => void`}},disabled:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},readonly:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`readonly`,required:!1,tags:{},type:{name:`boolean | undefined`}},invalid:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`invalid`,required:!1,tags:{},type:{name:`boolean | undefined`}},ref:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`Ref<HTMLDivElement> | undefined`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`aria-labelledby`,required:!1,tags:{},type:{name:`string | undefined`}},"aria-orientation":{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/Radio/RadioGroup/index.tsx`,name:`TypeLiteral`}],description:``,name:`aria-orientation`,required:!1,tags:{},type:{name:`"horizontal" | "vertical" | undefined`}}},tags:{}}}catch{}})))()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{b(),w(),T=i(),E=r(),D={title:`react/Radio`,component:y,parameters:{layout:`centered`}},O=[`1`,`2`,`3`],k=e=>(0,E.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24},children:e.children}),A={render:function(e){let[t,n]=(0,T.useState)(O[0]);return(0,E.jsx)(k,{children:(0,E.jsx)(C,{name:`default_story`,label:`default story`,...e,value:t,onChange:n,children:O.map(e=>(0,E.jsxs)(y,{value:e,children:[`Value `,e]},e))})})}},j={render:function(){let[e,t]=(0,T.useState)(O[0]);return(0,E.jsx)(k,{children:(0,E.jsx)(C,{label:`disabled_stroy`,name:`disabled story`,value:e,onChange:t,disabled:!0,children:O.map(e=>(0,E.jsxs)(y,{value:e,disabled:!0,children:[`Value `,e]},e))})})}},M={render:function(){let[e,t]=(0,T.useState)(O[0]);return(0,E.jsx)(k,{children:(0,E.jsx)(C,{name:`partial_disabled_story`,label:`partial disabled story`,value:e,onChange:t,children:O.map(e=>(0,E.jsxs)(y,{value:e,disabled:e===`2`,children:[`Value `,e]},e))})})}},N={render:function(){let[e,t]=(0,T.useState)(O[0]);return(0,E.jsx)(k,{children:(0,E.jsx)(C,{name:`readonly_story`,label:`readonly story`,value:e,onChange:t,readonly:!0,children:O.map(e=>(0,E.jsxs)(y,{value:e,children:[`Value `,e]},e))})})}},P={render:function(){let[e,t]=(0,T.useState)(O[0]);return(0,E.jsx)(k,{children:(0,E.jsx)(C,{name:`invalid_story`,label:`invalid story`,value:e,onChange:t,invalid:!0,children:O.map(e=>(0,E.jsxs)(y,{value:e,children:[`Value `,e]},e))})})}},F={parameters:{tokenVersion:`v2`},render:function(){let[e,t]=(0,T.useState)(O[0]),[n,r]=(0,T.useState)(O[1]);return(0,E.jsxs)(k,{children:[(0,E.jsx)(C,{name:`token_v2_default_story`,label:`default`,value:e,onChange:t,children:O.map(e=>(0,E.jsxs)(y,{value:e,disabled:e===`3`,children:[`Value `,e]},e))}),(0,E.jsx)(C,{name:`token_v2_invalid_story`,label:`invalid`,value:n,onChange:r,invalid:!0,children:O.map(e=>(0,E.jsxs)(y,{value:e,children:[`Value `,e]},e))})]})}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<Option>(options[0]);
    return <LayoutDiv>
        <RadioGroup<Option> name="default_story" label="default story" {...args} value={value} onChange={setValue}>
          {options.map(option => <Radio key={option} value={option}>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<Option>(options[0]);
    return <LayoutDiv>
        <RadioGroup<Option> label="disabled_stroy" name="disabled story" value={value} onChange={setValue} disabled>
          {options.map(option => <Radio key={option} value={option} disabled>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<Option>(options[0]);
    return <LayoutDiv>
        <RadioGroup<Option> name={'partial_disabled_story'} label={'partial disabled story'} value={value} onChange={setValue}>
          {options.map(option => <Radio key={option} value={option} disabled={option === '2'}>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<Option>(options[0]);
    return <LayoutDiv>
        <RadioGroup<Option> name="readonly_story" label="readonly story" value={value} onChange={setValue} readonly>
          {options.map(option => <Radio key={option} value={option}>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<Option>(options[0]);
    return <LayoutDiv>
        <RadioGroup<Option> name="invalid_story" label="invalid story" value={value} onChange={setValue} invalid>
          {options.map(option => <Radio key={option} value={option}>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  render: function Render() {
    const [defaultValue, setDefaultValue] = useState<Option>(options[0]);
    const [invalidValue, setInvalidValue] = useState<Option>(options[1]);
    return <LayoutDiv>
        <RadioGroup<Option> name="token_v2_default_story" label="default" value={defaultValue} onChange={setDefaultValue}>
          {options.map(option => <Radio key={option} value={option} disabled={option === '3'}>
              Value {option}
            </Radio>)}
        </RadioGroup>
        <RadioGroup<Option> name="token_v2_invalid_story" label="invalid" value={invalidValue} onChange={setInvalidValue} invalid>
          {options.map(option => <Radio key={option} value={option}>
              Value {option}
            </Radio>)}
        </RadioGroup>
      </LayoutDiv>;
  }
}`,...F.parameters?.docs?.source}}}})))()}I();export{A as Default,j as Disabled,P as Invalid,M as PartialDisabled,N as Readonly,F as TokenV2,D as default};