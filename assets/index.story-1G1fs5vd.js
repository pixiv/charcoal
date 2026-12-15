import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as n,R as r,St as i,W as a,wt as o}from"./iframe-WFF7BvO2.js";import{n as s,t as c}from"./useClassNames-BYIXb5xn.js";import{n as l,t as u}from"./Icon-B30PjseZ.js";var d,f;function p(){return(p=t((()=>{d=i(),f=(0,d.createContext)({name:void 0,selected:[],disabled:!1,readonly:!1,invalid:!1,onChange(){throw Error("Cannot find `onChange()` handler. Perhaps you forgot to wrap it with `<MultiSelectGroup />` ?")}})})))()}function m({className:e,style:t,name:n,label:r,selected:i,onChange:a,disabled:o=!1,readonly:s=!1,invalid:c=!1,children:l}){let u=(0,h.useCallback)(e=>{let t=i.indexOf(e.value);e.selected?t<0&&a([...i,e.value]):t>=0&&a([...i.slice(0,t),...i.slice(t+1)])},[a,i]);return(0,_.jsx)(f.Provider,{value:{name:n,selected:Array.from(new Set(i)),disabled:o,readonly:s,invalid:c,onChange:u},children:(0,_.jsx)(`div`,{className:e,style:t,"aria-label":r,"data-testid":`SelectGroup`,children:l})})}var h,g,_,v,y;function b(){return(b=t((()=>{h=i(),i(),g=e(a(),1),p(),l(),c(),_=r(),v=(0,h.forwardRef)(function({value:e,disabled:t=!1,onChange:n,variant:r=`default`,className:i,children:a},o){let{name:c,selected:l,disabled:d,readonly:p,invalid:m,onChange:v}=(0,h.useContext)(f);(0,g.default)(c!==void 0,`"name" is not Provided for <MultiSelect>. Perhaps you forgot to wrap with <MultiSelectGroup> ?`);let y=l.includes(e),b=t||d||p,x=(0,h.useCallback)(t=>{t.currentTarget instanceof HTMLInputElement&&(n&&n({value:e,selected:t.currentTarget.checked}),v({value:e,selected:t.currentTarget.checked}))},[n,v,e]),S=s(`charcoal-multi-select`,i);return(0,_.jsxs)(`label`,{"aria-disabled":b,className:S,children:[(0,_.jsx)(`input`,{className:`charcoal-multi-select-input`,name:c,value:e,type:`checkbox`,checked:y,disabled:b,onChange:x,"data-overlay":r===`overlay`,"aria-invalid":m,ref:o}),(0,_.jsx)(`div`,{className:`charcoal-multi-select-overlay`,"data-overlay":r===`overlay`,"aria-invalid":m,"aria-hidden":!0,children:(0,_.jsx)(u,{name:`24/Check`,fixedSize:16})}),!!a&&(0,_.jsx)(`div`,{className:`charcoal-multi-select-label`,children:a})]})}),y=(0,h.memo)(v)})))()}var x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{n(),x=i(),b(),S=r(),o(),{action:C}=__STORYBOOK_MODULE_ACTIONS__,w=e=>(0,S.jsx)(m,{style:{display:`grid`,gridTemplateColumns:`1fr`,gap:`8px`},...e}),T={title:`react/MultiSelect`,component:y,argTypes:{variant:{control:{type:`inline-radio`,options:[`default`,`overlay`]}}},args:{variant:`default`}},E={render:function(e){return(0,S.jsx)(w,{name:`name`,label:`label`,onChange:C(`click`),selected:[`選択肢1`,`選択肢3`],children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,x.createElement)(y,{...e,value:t,key:t},t))})}},D={render:function(e){return(0,S.jsx)(w,{name:`name`,label:`label`,onChange:C(`click`),selected:[],invalid:!0,children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,x.createElement)(y,{...e,value:t,key:t},t))})}},O={render:function(e){return(0,S.jsx)(w,{name:`name`,label:`label`,onChange:C(`click`),selected:[],children:[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`].map(t=>(0,x.createElement)(y,{...e,value:t,key:t},t))})},args:{variant:`overlay`}},k={parameters:{tokenVersion:`v2`},render:function(){let e=[`選択肢1`,`選択肢2`,`選択肢3`,`選択肢4`];return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,S.jsx)(w,{name:`token-v2-default`,label:`default`,onChange:C(`click`),selected:[`選択肢1`,`選択肢3`],children:e.map(e=>(0,S.jsx)(y,{value:e,children:e},e))}),(0,S.jsx)(w,{name:`token-v2-invalid`,label:`invalid`,onChange:C(`click`),selected:[],invalid:!0,children:e.map(e=>(0,S.jsx)(y,{value:e,children:e},e))}),(0,S.jsx)(w,{name:`token-v2-overlay`,label:`overlay`,onChange:C(`click`),selected:[`選択肢2`],children:e.map(e=>(0,S.jsx)(y,{variant:`overlay`,value:e,children:e},e))})]})}},A={render:function(e){let[t,n]=(0,x.useState)([]);return(0,S.jsx)(w,{name:``,label:``,onChange:n,selected:t,children:[1,2,3,4].map(t=>(0,x.createElement)(y,{...e,value:`選択肢${t}`,key:t},`選択肢`,t))})}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4']
    return (
      <StyledMultiSelectGroup
        name="name"
        label="label"
        onChange={action('click')}
        selected={['選択肢1', '選択肢3']}
      >
        {options.map((option) => (
          <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>
        ))}
      </StyledMultiSelectGroup>
    )
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4']
    return (
      <StyledMultiSelectGroup
        name="name"
        label="label"
        onChange={action('click')}
        selected={[]}
        invalid
      >
        {options.map((option) => (
          <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>
        ))}
      </StyledMultiSelectGroup>
    )
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4']
    return (
      <StyledMultiSelectGroup
        name="name"
        label="label"
        onChange={action('click')}
        selected={[]}
      >
        {options.map((option) => (
          <MultiSelect {...args} value={option} key={option}>
            {option}
          </MultiSelect>
        ))}
      </StyledMultiSelectGroup>
    )
  },
  args: {
    variant: 'overlay',
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: function Render() {
    const options = ['選択肢1', '選択肢2', '選択肢3', '選択肢4']
    return (
      <div style={{ display: 'grid', gap: 24 }}>
        <StyledMultiSelectGroup
          name="token-v2-default"
          label="default"
          onChange={action('click')}
          selected={['選択肢1', '選択肢3']}
        >
          {options.map((option) => (
            <MultiSelect value={option} key={option}>
              {option}
            </MultiSelect>
          ))}
        </StyledMultiSelectGroup>
        <StyledMultiSelectGroup
          name="token-v2-invalid"
          label="invalid"
          onChange={action('click')}
          selected={[]}
          invalid
        >
          {options.map((option) => (
            <MultiSelect value={option} key={option}>
              {option}
            </MultiSelect>
          ))}
        </StyledMultiSelectGroup>
        <StyledMultiSelectGroup
          name="token-v2-overlay"
          label="overlay"
          onChange={action('click')}
          selected={['選択肢2']}
        >
          {options.map((option) => (
            <MultiSelect variant="overlay" value={option} key={option}>
              {option}
            </MultiSelect>
          ))}
        </StyledMultiSelectGroup>
      </div>
    )
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selected, setSelected] = useState<string[]>([])

    return (
      <StyledMultiSelectGroup
        name=""
        label=""
        onChange={setSelected}
        selected={selected}
      >
        {[1, 2, 3, 4].map((idx) => (
          <MultiSelect {...args} value={\`選択肢\${idx}\`} key={idx}>
            選択肢{idx}
          </MultiSelect>
        ))}
      </StyledMultiSelectGroup>
    )
  },
}`,...A.parameters?.docs?.source}}}})))()}j();export{E as Basic,D as Invalid,O as Overlay,A as Playground,k as TokenV2,T as default};