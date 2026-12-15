import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-WFF7BvO2.js";import{n as r,t as i}from"./Clickable-gVk9EI9T.js";import{n as a,t as o}from"./TextField-CqLSWqYV.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{r(),a(),s=n(),c=t(),l={title:`react/TextField`,component:o,parameters:{layout:`centered`}},u={args:{showLabel:!1,assistiveText:``,disabled:!1,required:!1,invalid:!1,readOnly:!1,label:`Label`,requiredText:`*必須`,subLabel:(0,c.jsx)(i,{children:`Text Link`}),placeholder:`TextField`},render(e){return(0,c.jsx)(o,{...e})}},d={render(){return(0,c.jsx)(o,{showLabel:!0,label:`Label`})}},f={render(){return(0,c.jsx)(o,{label:`Label`,placeholder:`Placeholder`})}},p={render(){return(0,c.jsx)(o,{label:`Label`,showLabel:!0,required:!0,requiredText:`*必須`})}},m={render(){return(0,c.jsx)(o,{label:`Label`,showLabel:!0,optionalText:`任意`})}},h={render(){return(0,c.jsx)(o,{label:`Label`,assistiveText:`説明が入ります`})}},g={render(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,c.jsx)(o,{label:`通常`,assistiveText:(0,c.jsxs)(c.Fragment,{children:[`パスワードは8文字以上で入力してください。`,(0,c.jsx)(i,{component:`a`,href:`https://www.pixiv.net/`,children:`パスワードの要件を確認する`})]})}),(0,c.jsx)(o,{label:`Invalid`,invalid:!0,assistiveText:(0,c.jsxs)(c.Fragment,{children:[`メールアドレスの形式が正しくありません。`,(0,c.jsx)(i,{component:`a`,href:`https://www.pixiv.net/`,children:`メールアドレスの入力規則を確認する`})]})}),(0,c.jsx)(o,{label:`Disabled`,disabled:!0,assistiveText:(0,c.jsxs)(c.Fragment,{children:[`この項目は現在変更できません。`,(0,c.jsx)(i,{component:`a`,href:`https://www.pixiv.net/`,children:`アカウント設定の変更方法を確認する`})]})}),(0,c.jsx)(o,{label:`長文と横overflow`,assistiveText:(0,c.jsxs)(c.Fragment,{children:[`長文の折り返しと横方向のoverflowを確認できます。 長文の折り返しと横方向のoverflowを確認できます。 長文の折り返しと横方向のoverflowを確認できます。`,(0,c.jsx)(i,{component:`a`,href:`https://pixiv.net`,children:`パスワード再設定の詳細ガイドを確認する`})]})})]})}},_={render(){return(0,c.jsx)(o,{label:`Label`,subLabel:(0,c.jsx)(i,{children:`Text Link`})})}},v={render(){return(0,c.jsx)(o,{label:`Label`,showCount:!0,maxLength:100})}},y={render(){return(0,c.jsx)(o,{label:`Label`,disabled:!0})}},b={render(){return(0,c.jsx)(o,{label:`Label`,invalid:!0,assistiveText:`エラーメッセージ`})}},x={parameters:{tokenVersion:`v2`},render(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,c.jsx)(o,{label:`Label`,showLabel:!0,required:!0,requiredText:`*必須`,subLabel:(0,c.jsx)(i,{children:`Text Link`}),placeholder:`Placeholder`,assistiveText:`説明が入ります`,showCount:!0,maxLength:100}),(0,c.jsx)(o,{label:`Invalid`,invalid:!0,placeholder:`Placeholder`,assistiveText:`エラーメッセージ`}),(0,c.jsx)(o,{label:`Disabled`,disabled:!0,value:`Disabled value`})]})}},S={render(){return(0,c.jsx)(o,{label:`Label`,readOnly:!0,value:`読み取り専用`})}},C={render(){return(0,c.jsx)(o,{label:`Label`,prefix:`/home/john/`,suffix:`.png`})}},w={render(){return(0,c.jsx)(o,{label:`Label`,prefix:(0,c.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,color:`var(--charcoal-text3)`},children:(0,c.jsx)(`pixiv-icon`,{name:`16/Search`})})})}},T={render:function(e){let[t,n]=(0,s.useState)(0);return(0,c.jsx)(o,{...e,type:`number`,value:t.toString(),onChange:e=>n(parseInt(e)),onWheel:e=>{e.currentTarget.blur(),e.stopPropagation()}})}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    assistiveText: '',
    disabled: false,
    required: false,
    invalid: false,
    readOnly: false,
    label: 'Label',
    requiredText: '*必須',
    subLabel: <Clickable>Text Link</Clickable>,
    placeholder: 'TextField',
  },
  render(args) {
    return <TextField {...args} />
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField showLabel label="Label" />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" placeholder="Placeholder" />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" showLabel required requiredText="*必須" />
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" showLabel optionalText="任意" />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" assistiveText="説明が入ります" />
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render() {
    return (
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <TextField
          label="通常"
          assistiveText={
            <>
              パスワードは8文字以上で入力してください。
              <Clickable component="a" href="https://www.pixiv.net/">
                パスワードの要件を確認する
              </Clickable>
            </>
          }
        />
        <TextField
          label="Invalid"
          invalid
          assistiveText={
            <>
              メールアドレスの形式が正しくありません。
              <Clickable component="a" href="https://www.pixiv.net/">
                メールアドレスの入力規則を確認する
              </Clickable>
            </>
          }
        />
        <TextField
          label="Disabled"
          disabled
          assistiveText={
            <>
              この項目は現在変更できません。
              <Clickable component="a" href="https://www.pixiv.net/">
                アカウント設定の変更方法を確認する
              </Clickable>
            </>
          }
        />
        <TextField
          label="長文と横overflow"
          assistiveText={
            <>
              長文の折り返しと横方向のoverflowを確認できます。
              長文の折り返しと横方向のoverflowを確認できます。
              長文の折り返しと横方向のoverflowを確認できます。
              <Clickable component="a" href="https://pixiv.net">
                パスワード再設定の詳細ガイドを確認する
              </Clickable>
            </>
          }
        />
      </div>
    )
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render() {
    return (
      <TextField label="Label" subLabel={<Clickable>Text Link</Clickable>} />
    )
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" showCount maxLength={100} />
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" disabled />
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" invalid assistiveText="エラーメッセージ" />
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render() {
    return (
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <TextField
          label="Label"
          showLabel
          required
          requiredText="*必須"
          subLabel={<Clickable>Text Link</Clickable>}
          placeholder="Placeholder"
          assistiveText="説明が入ります"
          showCount
          maxLength={100}
        />
        <TextField
          label="Invalid"
          invalid
          placeholder="Placeholder"
          assistiveText="エラーメッセージ"
        />
        <TextField label="Disabled" disabled value="Disabled value" />
      </div>
    )
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" readOnly value="読み取り専用" />
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextField label="Label" prefix="/home/john/" suffix=".png" />
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render() {
    return (
      <TextField
        label="Label"
        prefix={
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              color: 'var(--charcoal-text3)',
            }}
          >
            <pixiv-icon name="16/Search" />
          </div>
        }
      />
    )
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [count, setCount] = useState(0)
    return (
      <TextField
        {...args}
        type="number"
        value={count.toString()}
        onChange={(value) => setCount(parseInt(value))}
        onWheel={(e) => {
          e.currentTarget.blur()
          e.stopPropagation()
        }}
      />
    )
  },
}`,...T.parameters?.docs?.source}}}})))()}E();export{C as Affix,h as AssistiveText,g as AssistiveTextWithLink,u as Default,y as Disabled,b as Invalid,d as Label,T as Number,m as OptionalText,f as Placeholder,w as Prefix,S as ReadOnly,p as RequiredText,v as ShowCount,_ as SubLabel,x as TokenV2,l as default};