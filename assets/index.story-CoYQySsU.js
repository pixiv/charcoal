import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-WFF7BvO2.js";import{n as r,t as i}from"./Checkbox-mHgPXGa_.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),a=n(),o=t(),s={title:`react/Checkbox`,component:i,parameters:{layout:`centered`}},c={argTypes:{checked:{type:`boolean`},children:{type:`string`},disabled:{type:`boolean`},invalid:{type:`boolean`},readOnly:{type:`boolean`}},render:function(e){let[t,n]=(0,a.useState)(e.checked),r=(0,a.useCallback)(e=>{n(e)},[]);return(0,o.jsx)(i,{...e,checked:e.checked??t,onChange:r})}},l={render:()=>(0,o.jsx)(i,{children:`Checkbox`})},u={render:()=>(0,o.jsx)(i,{checked:!0,children:`Checked`})},d={render:()=>(0,o.jsx)(i,{disabled:!0,children:`Disabled`})},f={render:()=>(0,o.jsx)(i,{checked:!0,name:`labelled`,readOnly:!0,children:`ReadOnly`})},p={render:()=>(0,o.jsx)(i,{name:`labelled`,invalid:!0,children:`Invalid`})},m={parameters:{tokenVersion:`v2`},render:()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,o.jsx)(i,{children:`Default`}),(0,o.jsx)(i,{checked:!0,children:`Checked`}),(0,o.jsx)(i,{invalid:!0,children:`Invalid`}),(0,o.jsx)(i,{checked:!0,disabled:!0,children:`Disabled`})]})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  argTypes: {
    checked: { type: 'boolean' },
    children: { type: 'string' },
    disabled: { type: 'boolean' },
    invalid: { type: 'boolean' },
    readOnly: { type: 'boolean' },
  },
  render: function Render(props) {
    const [checked, setChecked] = useState(props.checked)
    const handleChange = useCallback((isSelected: boolean) => {
      setChecked(isSelected)
    }, [])

    return (
      <Checkbox
        {...props}
        checked={props.checked ?? checked}
        onChange={handleChange}
      />
    )
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Checkbox>Checkbox</Checkbox>
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Checkbox checked>Checked</Checkbox>
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Checkbox disabled>Disabled</Checkbox>
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <Checkbox checked name="labelled" readOnly>
        ReadOnly
      </Checkbox>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <Checkbox name="labelled" invalid>
        Invalid
      </Checkbox>
    )
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: () => {
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <Checkbox>Default</Checkbox>
        <Checkbox checked>Checked</Checkbox>
        <Checkbox invalid>Invalid</Checkbox>
        <Checkbox checked disabled>
          Disabled
        </Checkbox>
      </div>
    )
  },
}`,...m.parameters?.docs?.source}}}})))()}h();export{u as Checked,c as Default,d as Disabled,p as Invalid,l as Label,f as ReadOnly,m as TokenV2,s as default};