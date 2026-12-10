import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,P as r,Tt as i}from"./iframe-CGFgCKH8.js";import{n as a,t as o}from"./useClassNames-Wttu-kPa.js";import{n as s,t as c}from"./Icon-D3Z6tLkK.js";var l,u;function d(){return(d=t((()=>{l=i(),u=(0,l.createContext)({name:void 0,selected:[],disabled:!1,readonly:!1,invalid:!1,onChange(){throw Error("Cannot find `onChange()` handler. Perhaps you forgot to wrap it with `<MultiSelectGroup />` ?")}})})))()}function f({className:e,style:t,name:n,label:r,selected:i,onChange:a,disabled:o=!1,readonly:s=!1,invalid:c=!1,children:l}){let d=(0,p.useCallback)(e=>{let t=i.indexOf(e.value);e.selected?t<0&&a([...i,e.value]):t>=0&&a([...i.slice(0,t),...i.slice(t+1)])},[a,i]);return(0,h.jsx)(u.Provider,{value:{name:n,selected:Array.from(new Set(i)),disabled:o,readonly:s,invalid:c,onChange:d},children:(0,h.jsx)(`div`,{className:e,style:t,"aria-label":r,"data-testid":`SelectGroup`,children:l})})}var p,m,h,g,_;function v(){return(v=t((()=>{p=i(),i(),m=e(n(),1),d(),s(),o(),h=r(),g=(0,p.forwardRef)(function({value:e,disabled:t=!1,onChange:n,variant:r=`default`,className:i,children:o},s){let{name:l,selected:d,disabled:f,readonly:g,invalid:_,onChange:v}=(0,p.useContext)(u);(0,m.default)(l!==void 0,`"name" is not Provided for <MultiSelect>. Perhaps you forgot to wrap with <MultiSelectGroup> ?`);let y=d.includes(e),b=t||f||g,x=(0,p.useCallback)(t=>{t.currentTarget instanceof HTMLInputElement&&(n&&n({value:e,selected:t.currentTarget.checked}),v({value:e,selected:t.currentTarget.checked}))},[n,v,e]),S=a(`charcoal-multi-select`,i);return(0,h.jsxs)(`label`,{"aria-disabled":b,className:S,children:[(0,h.jsx)(`input`,{className:`charcoal-multi-select-input`,name:l,value:e,type:`checkbox`,checked:y,disabled:b,onChange:x,"data-overlay":r===`overlay`,"aria-invalid":_,ref:s}),(0,h.jsx)(`div`,{className:`charcoal-multi-select-overlay`,"data-overlay":r===`overlay`,"aria-invalid":_,"aria-hidden":!0,children:(0,h.jsx)(c,{name:`24/Check`,fixedSize:16})}),!!o&&(0,h.jsx)(`div`,{className:`charcoal-multi-select-label`,children:o})]})}),_=(0,p.memo)(g);try{f.displayName=`MultiSelectGroup`,f.__docgenInfo={description:``,displayName:`MultiSelectGroup`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/MultiSelect/index.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}},name:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!0,tags:{},type:{name:`string`}},selected:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`selected`,required:!0,tags:{},type:{name:`string[]`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(selected: string[]) => void`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},readonly:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`readonly`,required:!1,tags:{},type:{name:`boolean | undefined`}},invalid:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`invalid`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}try{g.displayName=`MultiSelect`,g.__docgenInfo={description:``,displayName:`MultiSelect`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/MultiSelect/index.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`string`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},variant:{defaultValue:{value:`default`},declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"default" | "overlay" | undefined`}},className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((payload: { value: string; selected: boolean; }) => void) | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}var y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{y=i(),v(),b=r(),{action:x}=__STORYBOOK_MODULE_ACTIONS__,S=e=>(0,b.jsx)(f,{style:{display:`grid`,gridTemplateColumns:`1fr`,gap:`8px`},...e}),C={title:`react/MultiSelect`,component:_,argTypes:{variant:{control:{type:`inline-radio`,options:[`default`,`overlay`]}}},args:{variant:`default`}},w={render:function(e){return(0,b.jsx)(S,{name:`name`,label:`label`,onChange:x(`click`),selected:[`選択肢1`,`選択肢3`],children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,y.createElement)(_,{...e,value:t,key:t},t))})}},T={render:function(e){return(0,b.jsx)(S,{name:`name`,label:`label`,onChange:x(`click`),selected:[],invalid:!0,children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,y.createElement)(_,{...e,value:t,key:t},t))})}},E={render:function(e){return(0,b.jsx)(S,{name:`name`,label:`label`,onChange:x(`click`),selected:[],children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,y.createElement)(_,{...e,value:t,key:t},t))})},args:{variant:`overlay`}},D={parameters:{tokenVersion:`v2`},render:function(){let e=[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`];return(0,b.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,b.jsx)(S,{name:`token-v2-default`,label:`default`,onChange:x(`click`),selected:[`選択肢1`,`選択肢3`],children:e.map(e=>(0,b.jsx)(_,{value:e,children:e},e))}),(0,b.jsx)(S,{name:`token-v2-invalid`,label:`invalid`,onChange:x(`click`),selected:[],invalid:!0,children:e.map(e=>(0,b.jsx)(_,{value:e,children:e},e))}),(0,b.jsx)(S,{name:`token-v2-overlay`,label:`overlay`,onChange:x(`click`),selected:[`選択肢2`],children:e.map(e=>(0,b.jsx)(_,{variant:`overlay`,value:e,children:e},e))})]})}},O={render:function(e){let[t,n]=(0,y.useState)([]);return(0,b.jsx)(S,{name:``,label:``,onChange:n,selected:t,children:[1,2,3,4].map(t=>(0,y.createElement)(_,{...e,value:`選択肢${t}`,key:t},`選択肢`,t))})}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4'];
    return <StyledMultiSelectGroup name="name" label="label" onChange={action('click')} selected={['選択肢1', '選択肢3']}>
        {options.map(option => <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>)}
      </StyledMultiSelectGroup>;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4'];
    return <StyledMultiSelectGroup name="name" label="label" onChange={action('click')} selected={[]} invalid>
        {options.map(option => <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>)}
      </StyledMultiSelectGroup>;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4'];
    return <StyledMultiSelectGroup name="name" label="label" onChange={action('click')} selected={[]}>
        {options.map(option => <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>)}
      </StyledMultiSelectGroup>;
  },
  args: {
    variant: 'overlay'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  render: function Render() {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4'];
    return <div style={{
      display: 'grid',
      gap: 24
    }}>
        <StyledMultiSelectGroup name="token-v2-default" label="default" onChange={action('click')} selected={['選択肢1', '選択肢3']}>
          {options.map(option => <MultiSelect value={option} key={option}>
              {option}
            </MultiSelect>)}
        </StyledMultiSelectGroup>
        <StyledMultiSelectGroup name="token-v2-invalid" label="invalid" onChange={action('click')} selected={[]} invalid>
          {options.map(option => <MultiSelect value={option} key={option}>
              {option}
            </MultiSelect>)}
        </StyledMultiSelectGroup>
        <StyledMultiSelectGroup name="token-v2-overlay" label="overlay" onChange={action('click')} selected={['選択肢2']}>
          {options.map(option => <MultiSelect variant="overlay" value={option} key={option}>
              {option}
            </MultiSelect>)}
        </StyledMultiSelectGroup>
      </div>;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selected, setSelected] = useState<string[]>([]);
    return <StyledMultiSelectGroup name="" label="" onChange={setSelected} selected={selected}>
        {[1, 2, 3, 4].map(idx => <MultiSelect {...args} value={\`選択肢\${idx}\`} key={idx}>
            選択肢{idx}
          </MultiSelect>)}
      </StyledMultiSelectGroup>;
  }
}`,...O.parameters?.docs?.source}}}})))()}k();export{w as Basic,T as Invalid,E as Overlay,O as Playground,D as TokenV2,C as default};