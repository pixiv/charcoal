import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-CUOxtXLD.js";import{n as r,t as i}from"./CheckboxInput-Dio90prd.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),a=n(),o=t(),s={title:`react/internals/CheckboxInput`,component:i,parameters:{layout:`centered`}},c={render:function(e){return(0,o.jsx)(i,{...e})}},l={render:function(){let[e,t]=(0,a.useState)(!0);return(0,o.jsx)(i,{checked:e,onChange:t})}},u={render:function(){let[e,t]=(0,a.useState)(!1);return(0,o.jsx)(i,{checked:e,onChange:t,disabled:!0})}},d={render:function(){let[e,t]=(0,a.useState)(!1);return(0,o.jsx)(i,{checked:e,onChange:t,invalid:!0})}},f={render:function(){let[e,t]=(0,a.useState)(!1);return(0,o.jsx)(`div`,{style:{padding:8,backgroundColor:`var(--charcoal-background2)`},children:(0,o.jsx)(i,{checked:e,onChange:t,rounded:!0})})}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <CheckboxInput {...args} />
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(true)
    return <CheckboxInput checked={checked} onChange={setChecked} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false)
    return <CheckboxInput checked={checked} onChange={setChecked} disabled />
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false)
    return <CheckboxInput checked={checked} onChange={setChecked} invalid />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false)
    return (
      <div
        style={{ padding: 8, backgroundColor: 'var(--charcoal-background2)' }}
      >
        <CheckboxInput checked={checked} onChange={setChecked} rounded />
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}})))()}p();export{l as Checked,c as Default,u as Disabled,d as Invalid,f as Rounded,s as default};