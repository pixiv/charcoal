import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,Tt as n}from"./iframe-CVVWw53t.js";import{n as r,t as i}from"./Clickable-CAZJfrNq.js";import{n as a,t as o}from"./TextArea-BU2zwnJY.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{r(),a(),s=n(),c=t(),{action:l}=__STORYBOOK_MODULE_ACTIONS__,u={title:`react/TextArea`,component:o,parameters:{layout:`centered`}},d={args:{showLabel:!1,label:`Label`,requiredText:`*必須`,assistiveText:``,disabled:!1,required:!1,invalid:!1,readOnly:!1,subLabel:(0,c.jsx)(i,{onClick:l(`label-click`),children:`Text Link`}),placeholder:`Text Area`},render(e){return(0,c.jsx)(o,{...e})}},f={render(){return(0,c.jsx)(o,{showLabel:!0,label:`Label`})}},p={render(){return(0,c.jsx)(o,{placeholder:`Placeholder`,label:`Label`})}},m={render(){return(0,c.jsx)(o,{required:!0,label:`Label`,requiredText:`*必須`})}},h={render(){return(0,c.jsx)(o,{label:`Label`,assistiveText:`説明が入ります`})}},g={render:function(){return(0,c.jsx)(o,{showLabel:!0,label:`Label`,subLabel:(0,c.jsx)(i,{children:`Text Link`})})}},_={render(){return(0,c.jsx)(o,{showCount:!0,maxLength:100,label:`Label`})}},v={render(){return(0,c.jsx)(o,{disabled:!0,label:`Label`})}},y={render(){return(0,c.jsx)(o,{label:`Label`,invalid:!0,assistiveText:`エラーメッセージ`})}},b={parameters:{tokenVersion:`v2`},render(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,c.jsx)(o,{label:`Label`,showLabel:!0,required:!0,requiredText:`*必須`,subLabel:(0,c.jsx)(i,{children:`Text Link`}),placeholder:`Placeholder`,assistiveText:`説明が入ります`,showCount:!0,maxLength:100}),(0,c.jsx)(o,{label:`Invalid`,invalid:!0,placeholder:`Placeholder`,assistiveText:`エラーメッセージ`}),(0,c.jsx)(o,{label:`Disabled`,disabled:!0,value:`Disabled value`})]})}},x={render(){return(0,c.jsx)(o,{label:`Label`,readOnly:!0,value:`読み取り専用`})}},S={render:function(){return(0,c.jsx)(o,{label:`Label`,defaultValue:`テスト用テキスト`,showCount:!0})}},C={render:function(){return(0,c.jsx)(o,{autoHeight:!0,label:`Label`})}},w={render:function(){return(0,c.jsx)(o,{rows:3,autoHeight:!0,label:`label`})}},T={render:function(){return(0,c.jsx)(o,{rows:3,autoHeight:!0,label:`label`,showCount:!0,defaultValue:`デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容`})}},E={render:function(){return(0,c.jsx)(o,{maxRows:6,label:`label`,showCount:!0})}},D={render:function(){return(0,c.jsx)(o,{rows:3,maxRows:6,label:`label`,showCount:!0})}},O={render:function(){return(0,c.jsx)(o,{rows:3,maxRows:6,label:`label`,showCount:!0,defaultValue:`デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容
デフォルトの入力内容`})}},k={render:function(){let[e,t]=(0,s.useState)(``),n=(0,s.useCallback)(()=>{t(`test
test
test
test
test
test
test
test
test
test
test`)},[]);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`button`,{onClick:()=>{n()},children:`insert value`}),(0,c.jsx)(o,{rows:1,autoHeight:!0,label:`label`,value:e,showCount:!0})]})}},A={render:function(){let e=(0,s.useRef)(null),t=(0,s.useCallback)(()=>{e.current?.setValue(`test
test
test
test
test
test
test
test
test
test
test`)},[]);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`button`,{onClick:()=>{t()},children:`insert value`}),(0,c.jsx)(o,{rows:1,label:`label`,showCount:!0,autoHeight:!0,imperativeRef:e})]})}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
    placeholder: 'Text Area'
  },
  render(args) {
    return <TextArea {...args} />;
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea showLabel label="Label" />;
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea placeholder="Placeholder" label="Label" />;
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea required label="Label" requiredText="*必須" />;
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" assistiveText="説明が入ります" />;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea showLabel label="Label" subLabel={<Clickable>Text Link</Clickable>} />;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea showCount maxLength={100} label="Label" />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea disabled label="Label" />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" invalid assistiveText="エラーメッセージ" />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  render() {
    return <div style={{
      display: 'grid',
      gap: 24,
      width: 320
    }}>
        <TextArea label="Label" showLabel required requiredText="*必須" subLabel={<Clickable>Text Link</Clickable>} placeholder="Placeholder" assistiveText="説明が入ります" showCount maxLength={100} />
        <TextArea label="Invalid" invalid placeholder="Placeholder" assistiveText="エラーメッセージ" />
        <TextArea label="Disabled" disabled value="Disabled value" />
      </div>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render() {
    return <TextArea label="Label" readOnly value="読み取り専用" />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea label="Label" defaultValue={'テスト用テキスト'} showCount />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea autoHeight label="Label" />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} autoHeight label="label" />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} autoHeight label="label" showCount defaultValue={'デフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容'} />;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea maxRows={6} label="label" showCount />;
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} maxRows={6} label="label" showCount />;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <TextArea rows={3} maxRows={6} label="label" showCount defaultValue={'デフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容\\nデフォルトの入力内容'} />;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const handleClick = useCallback(() => {
      setValue('test\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest');
    }, []);
    return <>
        <button onClick={() => {
        handleClick();
      }}>
          insert value
        </button>
        <TextArea rows={1} autoHeight label="label" value={value} showCount />
      </>;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const imperativeRef = useRef<TextAreaImperativeHandle>(null);
    const handleClick = useCallback(() => {
      imperativeRef.current?.setValue('test\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest\\ntest');
    }, []);
    return <>
        <button onClick={() => {
        handleClick();
      }}>
          insert value
        </button>
        <TextArea rows={1} label="label" showCount autoHeight imperativeRef={imperativeRef} />
      </>;
  }
}`,...A.parameters?.docs?.source}}}})))()}j();export{h as AssistiveText,C as AutoHeight,T as AutoHeightAndDefaultValue,w as AutoHeightAndRows,d as Default,S as DefaultValue,v as Disabled,y as Invalid,f as Label,k as MaxRowWorkingChangingValue,A as MaxRowWorkingChangingValueInRef,E as MaxRows,D as MaxRowsAndRows,O as MaxRowsOverInitialRow,p as Placeholder,x as ReadOnly,m as Required,_ as ShowCount,g as SubLabel,b as TokenV2,u as default};