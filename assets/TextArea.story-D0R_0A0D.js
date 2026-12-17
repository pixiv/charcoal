import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,R as n,St as r,wt as i}from"./iframe-DSPMA6BE.js";import{n as a,t as o}from"./Clickable-B8QNu7kM.js";import{n as s,t as c}from"./TextArea-Ddy_wJbS.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),a(),s(),l=r(),u=n(),i(),{action:d}=__STORYBOOK_MODULE_ACTIONS__,f={title:`react/TextArea`,component:c,parameters:{layout:`centered`}},p={args:{showLabel:!1,label:`Label`,requiredText:`*必須`,assistiveText:``,disabled:!1,required:!1,invalid:!1,readOnly:!1,subLabel:(0,u.jsx)(o,{onClick:d(`label-click`),children:`Text Link`}),placeholder:`Text Area`},render(e){return(0,u.jsx)(c,{...e})}},m={render(){return(0,u.jsx)(c,{showLabel:!0,label:`Label`})}},h={render(){return(0,u.jsx)(c,{placeholder:`Placeholder`,label:`Label`})}},g={render(){return(0,u.jsx)(c,{required:!0,label:`Label`,requiredText:`*必須`})}},_={render(){return(0,u.jsx)(c,{label:`Label`,assistiveText:`説明が入ります`})}},v={render:function(){return(0,u.jsx)(c,{showLabel:!0,label:`Label`,subLabel:(0,u.jsx)(o,{children:`Text Link`})})}},y={render(){return(0,u.jsx)(c,{showCount:!0,maxLength:100,label:`Label`})}},b={render(){return(0,u.jsx)(c,{disabled:!0,label:`Label`})}},x={render(){return(0,u.jsx)(c,{label:`Label`,invalid:!0,assistiveText:`エラーメッセージ`})}},S={parameters:{tokenVersion:`v2`},render(){return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,u.jsx)(c,{label:`Label`,showLabel:!0,required:!0,requiredText:`*必須`,subLabel:(0,u.jsx)(o,{children:`Text Link`}),placeholder:`Placeholder`,assistiveText:`説明が入ります`,showCount:!0,maxLength:100}),(0,u.jsx)(c,{label:`Invalid`,invalid:!0,placeholder:`Placeholder`,assistiveText:`エラーメッセージ`}),(0,u.jsx)(c,{label:`Disabled`,disabled:!0,value:`Disabled value`})]})}},C={render(){return(0,u.jsx)(c,{label:`Label`,readOnly:!0,value:`読み取り専用`})}},w={render:function(){return(0,u.jsx)(c,{label:`Label`,defaultValue:`テスト用テキスト`,showCount:!0})}},T={render:function(){return(0,u.jsx)(c,{autoHeight:!0,label:`Label`})}},E={render:function(){return(0,u.jsx)(c,{rows:3,autoHeight:!0,label:`label`})}},D={render:function(){return(0,u.jsx)(c,{rows:3,autoHeight:!0,label:`label`,showCount:!0,defaultValue:`デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容`})}},O={render:function(){return(0,u.jsx)(c,{maxRows:6,label:`label`,showCount:!0})}},k={render:function(){return(0,u.jsx)(c,{rows:3,maxRows:6,label:`label`,showCount:!0})}},A={render:function(){return(0,u.jsx)(c,{rows:3,maxRows:6,label:`label`,showCount:!0,defaultValue:`デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容`})}},j={render:function(){let[e,t]=(0,l.useState)(``),n=(0,l.useCallback)(()=>{t(`test
test
test
test
test
test
test
test
test
test
test`)},[]);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`button`,{onClick:()=>{n()},children:`insert value`}),(0,u.jsx)(c,{rows:1,autoHeight:!0,label:`label`,value:e,showCount:!0})]})}},M={render:function(){let e=(0,l.useRef)(null),t=(0,l.useCallback)(()=>{e.current?.setValue(`test
test
test
test
test
test
test
test
test
test
test`)},[]);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`button`,{onClick:()=>{t()},children:`insert value`}),(0,u.jsx)(c,{rows:1,label:`label`,showCount:!0,autoHeight:!0,imperativeRef:e})]})}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    label: 'Label',
    requiredText: '*必須',
    assistiveText: '',
    disabled: false,
    required: false,
    invalid: false,
    readOnly: false,
    subLabel: <Clickable onClick={action('label-click')}>Text Link</Clickable>,
    placeholder: 'Text Area',
  },
  render(args) {
    return <TextArea {...args} />
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea showLabel label="Label" />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea placeholder="Placeholder" label="Label" />
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea required label="Label" requiredText="*必須" />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" assistiveText="説明が入ります" />
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return (
      <TextArea
        showLabel
        label="Label"
        subLabel={<Clickable>Text Link</Clickable>}
      />
    )
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea showCount maxLength={100} label="Label" />
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea disabled label="Label" />
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" invalid assistiveText="エラーメッセージ" />
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render() {
    return (
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <TextArea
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
        <TextArea
          label="Invalid"
          invalid
          placeholder="Placeholder"
          assistiveText="エラーメッセージ"
        />
        <TextArea label="Disabled" disabled value="Disabled value" />
      </div>
    )
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" readOnly value="読み取り専用" />
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return (
      <TextArea label="Label" defaultValue={'テスト用テキスト'} showCount />
    )
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea autoHeight label="Label" />
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} autoHeight label="label" />
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return (
      <TextArea
        rows={3}
        autoHeight
        label="label"
        showCount
        defaultValue={
          'デフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容'
        }
      />
    )
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea maxRows={6} label="label" showCount />
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} maxRows={6} label="label" showCount />
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return (
      <TextArea
        rows={3}
        maxRows={6}
        label="label"
        showCount
        defaultValue={
          'デフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容'
        }
      />
    )
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('')
    const handleClick = useCallback(() => {
      setValue(
        'test\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest',
      )
    }, [])
    return (
      <>
        <button
          onClick={() => {
            handleClick()
          }}
        >
          insert value
        </button>
        <TextArea rows={1} autoHeight label="label" value={value} showCount />
      </>
    )
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const imperativeRef = useRef<TextAreaImperativeHandle>(null)
    const handleClick = useCallback(() => {
      imperativeRef.current?.setValue(
        'test\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest',
      )
    }, [])
    return (
      <>
        <button
          onClick={() => {
            handleClick()
          }}
        >
          insert value
        </button>
        <TextArea
          rows={1}
          label="label"
          showCount
          autoHeight
          imperativeRef={imperativeRef}
        />
      </>
    )
  },
}`,...M.parameters?.docs?.source}}}})))()}N();export{_ as AssistiveText,T as AutoHeight,D as AutoHeightAndDefaultValue,E as AutoHeightAndRows,p as Default,w as DefaultValue,b as Disabled,x as Invalid,m as Label,j as MaxRowWorkingChangingValue,M as MaxRowWorkingChangingValueInRef,O as MaxRows,k as MaxRowsAndRows,A as MaxRowsOverInitialRow,h as Placeholder,C as ReadOnly,g as Required,y as ShowCount,v as SubLabel,S as TokenV2,f as default};