import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-WFF7BvO2.js";import{n as r,t as i}from"./Switch-CCjJgo3E.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{a=n(),r(),o=t(),s={title:`react/Switch`,component:i,parameters:{layout:`centered`}},c={argTypes:{checked:{type:`boolean`},children:{type:`string`},disabled:{type:`boolean`}},render:function(e){let[t,n]=(0,a.useState)(!1);return(0,o.jsx)(`div`,{children:(0,o.jsx)(i,{...e,name:`name`,onChange:e=>{n(e)},checked:e.checked??t})})}},l={render:function(){let[e,t]=(0,a.useState)(!0);return(0,o.jsx)(`div`,{children:(0,o.jsx)(i,{name:`name`,label:`checked`,onChange:e=>{t(e)},checked:e})})}},u={render:function(){let[e,t]=(0,a.useState)(!1);return(0,o.jsx)(`div`,{children:(0,o.jsx)(i,{name:`label`,checked:e,onChange:t,children:`Label`})})}},d={render:function(){let[e,t]=(0,a.useState)(!1);return(0,o.jsx)(`div`,{children:(0,o.jsx)(i,{name:`disabled`,checked:e,onChange:t,disabled:!0,children:`Label`})})}},f={parameters:{tokenVersion:`v2`},render:function(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,o.jsx)(i,{name:`token-v2-default`,checked:e,onChange:t,children:`Label`}),(0,o.jsx)(i,{name:`token-v2-disabled`,checked:!0,disabled:!0,children:`Disabled`})]})}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  argTypes: {
    checked: { type: 'boolean' },
    children: { type: 'string' },
    disabled: { type: 'boolean' },
  },
  render: function Render(args) {
    const [checked, setChecked] = useState(false)
    return (
      <div>
        <Switch
          {...args}
          name="name"
          onChange={(v) => {
            setChecked(v)
          }}
          checked={args.checked ?? checked}
        />
      </div>
    )
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(true)
    return (
      <div>
        <Switch
          name="name"
          label="checked"
          onChange={(v) => {
            setChecked(v)
          }}
          checked={checked}
        />
      </div>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false)
    return (
      <div>
        <Switch name="label" checked={checked} onChange={setChecked}>
          Label
        </Switch>
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false)
    return (
      <div>
        <Switch
          name="disabled"
          checked={checked}
          onChange={setChecked}
          disabled
        >
          Label
        </Switch>
      </div>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: function Render() {
    const [checked, setChecked] = useState(true)
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <Switch name="token-v2-default" checked={checked} onChange={setChecked}>
          Label
        </Switch>
        <Switch name="token-v2-disabled" checked disabled>
          Disabled
        </Switch>
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}})))()}p();export{l as Checked,c as Default,d as Disabled,u as Label,f as TokenV2,s as default};