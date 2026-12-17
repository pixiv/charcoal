import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,R as n,wt as r}from"./iframe-CUOxtXLD.js";import{i,n as a,r as o,t as s}from"./MenuItem-DfsGhFtC.js";import{n as c,t as l}from"./MenuItemGroup-DNDqnB8C.js";function u(e,t=0){return[...Array(e)].map((e,n)=>{let r=n+t;return(0,d.jsxs)(s,{value:r.toString(),children:[`Menu `,r]},r)})}var d,f,p,m,h,g;function _(){return(_=e((()=>{t(),i(),a(),c(),d=n(),r(),{action:f}=__STORYBOOK_MODULE_ACTIONS__,p={title:`react/internals/MenuList`,component:o},m={render:()=>(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(o,{onChange:f(`onChange`),children:u(10)})})},h={render:()=>(0,d.jsx)(d.Fragment,{children:(0,d.jsxs)(o,{onChange:f(`onChange`),children:[(0,d.jsx)(s,{value:`1`,children:`MenuItem`}),(0,d.jsx)(s,{value:`2`,disabled:!0,children:`Disabled MenuItem`})]})})},g={render:()=>(0,d.jsxs)(o,{onChange:f(`onChange`),value:`1`,children:[(0,d.jsx)(l,{text:`Section1`,children:u(5)}),(0,d.jsx)(l,{text:`Section2`,children:u(5,5)})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <>
        <MenuList onChange={action('onChange')}>{makeList(10)}</MenuList>
      </>
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <>
        <MenuList onChange={action('onChange')}>
          <MenuItem value="1">MenuItem</MenuItem>
          <MenuItem value="2" disabled>
            Disabled MenuItem
          </MenuItem>
        </MenuList>
      </>
    )
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <MenuList onChange={action('onChange')} value="1">
        <MenuItemGroup text="Section1">{makeList(5)}</MenuItemGroup>
        <MenuItemGroup text="Section2">{makeList(5, 5)}</MenuItemGroup>
      </MenuList>
    )
  },
}`,...g.parameters?.docs?.source}}}})))()}_();export{m as Basic,h as Disabled,g as Group,p as default};