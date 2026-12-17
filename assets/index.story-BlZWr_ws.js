import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,R as r,St as i}from"./iframe-DSPMA6BE.js";import{a,c as o,d as s,f as c,i as l,l as u,n as d,o as f,r as p,s as m,t as h,u as g}from"./ModalPlumbing-CIOxyBFe.js";import{n as _,t as v}from"./useControlledState-D1UUJPeY.js";import{n as y,t as b}from"./Button-m6nIHE0A.js";import{n as x,t as S}from"./Checkbox-C5DtqDOX.js";import{n as C,t as w}from"./TextField-Dl85OXLN.js";function T(e){let{children:t}=e,n=(0,k.useContext)(A),[r,i]=(0,k.useState)(0),a=(0,k.useMemo)(()=>({parent:n,modalCount:r,addModal(){i(e=>e+1),n&&n.addModal()},removeModal(){i(e=>e-1),n&&n.removeModal()}}),[n,r]);return k.createElement(A.Provider,{value:a},t)}function E(){let e=(0,k.useContext)(A);return{modalProviderProps:{"aria-hidden":e&&e.modalCount>0?!0:void 0}}}function D(e){let{modalProviderProps:t}=E();return k.createElement(`div`,{"data-overlay-container":!0,...e,...t})}function O(e){return k.createElement(T,null,k.createElement(D,e))}var k,A;function j(){return(j=t((()=>{k=e(i(),1),n(),A=k.createContext(null)})))()}function M(e){let[t,n]=v(e.isOpen,e.defaultOpen||!1,e.onOpenChange),[r,i]=(0,N.useState)(null);return{isOpen:t,setOpen:n,open:(0,N.useCallback)(()=>{n(!0)},[n]),close:(0,N.useCallback)(()=>{n(!1)},[n]),toggle:(0,N.useCallback)(()=>{n(!t)},[n,t]),point:r,setPoint:i}}var N;function P(){return(P=t((()=>{_(),N=i()})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=t((()=>{o(),P(),y(),a(),C(),c(),x(),g(),j(),F=r(),I=!1,L={title:`react/Modal`,component:m,args:{title:`react/Title`},argTypes:{size:{options:[`S`,`M`,`L`],control:{type:`inline-radio`},defaultValue:`M`},bottomSheet:{options:[`full`,`true`,`false`],mapping:{full:`full`,true:!0,false:!1},control:{type:`inline-radio`},defaultValue:!1},scroll:{options:[`outside`,`inside`],control:{type:`inline-radio`},defaultValue:`outside`}},render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsx)(R,{...e,isDismissable:!0,isOpen:t.isOpen,onClose:()=>t.close()})]})}},R=e=>(0,F.jsxs)(m,{...e,children:[(0,F.jsx)(l,{}),(0,F.jsxs)(d,{children:[(0,F.jsxs)(z,{children:[(0,F.jsx)(B,{children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod placeat tenetur, necessitatibus laudantium cumque exercitationem provident. Quaerat iure enim, eveniet dolores earum odio quo possimus fugiat aspernatur, numquam, commodi repellat.`}),(0,F.jsx)(h,{children:(0,F.jsx)(w,{showLabel:!0,label:`Name`,placeholder:`Nagisa`})}),(0,F.jsx)(h,{children:(0,F.jsx)(w,{autoFocus:!0,showLabel:!0,label:`Country`,placeholder:`Tokyo`})}),(0,F.jsx)(h,{children:(0,F.jsxs)(s,{onChange:()=>null,value:`10`,showLabel:!0,label:`Fruits`,placeholder:`Apple`,children:[(0,F.jsx)(u,{value:`10`,children:`Apple`}),(0,F.jsx)(u,{value:`20`,children:`Banana`}),(0,F.jsx)(u,{value:`30`,children:`Orange`})]})})]}),(0,F.jsxs)(p,{children:[(0,F.jsx)(b,{variant:`Primary`,onClick:()=>e.onClose(),fullWidth:!0,children:`Apply`}),(0,F.jsx)(b,{onClick:()=>e.onClose(),fullWidth:!0,children:`Cancel`})]})]})]}),z=e=>(0,F.jsx)(`div`,{style:{display:`grid`,gap:24},...e}),B=e=>(0,F.jsx)(`div`,{style:{fontSize:14,lineHeight:`22px`,padding:`0 16px`,color:`var(--charcoal-text2)`},...e}),V={},H={parameters:{tokenVersion:`v2`},render:function(e){let t=M({defaultOpen:!0});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsx)(R,{...e,isDismissable:!0,isOpen:t.isOpen,onClose:()=>t.close()})]})}},U={args:{bottomSheet:`full`},render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsxs)(m,{...e,isDismissable:!0,isOpen:t.isOpen,onClose:()=>t.close(),children:[(0,F.jsx)(l,{}),(0,F.jsxs)(d,{children:[(0,F.jsxs)(z,{children:[(0,F.jsx)(B,{children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod placeat tenetur, necessitatibus laudantium cumque exercitationem provident. Quaerat iure enim, eveniet dolores earum odio quo possimus fugiat aspernatur, numquam, commodi repellat.`}),(0,F.jsx)(h,{children:(0,F.jsx)(w,{showLabel:!0,label:`Name`,placeholder:`Nagisa`})}),(0,F.jsx)(h,{children:(0,F.jsx)(w,{showLabel:!0,label:`Country`,placeholder:`Tokyo`})})]}),(0,F.jsxs)(p,{children:[(0,F.jsx)(b,{variant:`Primary`,onClick:()=>t.close(),fullWidth:!0,children:`Apply`}),(0,F.jsx)(b,{onClick:()=>t.close(),fullWidth:!0,children:`Cancel`})]})]})]})]})}},W={render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsxs)(m,{...e,isOpen:t.isOpen,onClose:()=>t.close(),bottomSheet:!0,isDismissable:!0,children:[(0,F.jsx)(l,{}),(0,F.jsxs)(d,{children:[(0,F.jsx)(z,{children:(0,F.jsx)(B,{children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod placeat tenetur, necessitatibus laudantium cumque exercitationem provident. Quaerat iure enim, eveniet dolores earum odio quo possimus fugiat aspernatur, numquam, commodi repellat.`})}),(0,F.jsxs)(p,{children:[(0,F.jsx)(S,{checked:!0,children:`test checkbox`}),(0,F.jsx)(b,{variant:`Danger`,onClick:()=>t.close(),fullWidth:!0,children:`削除する`}),(0,F.jsx)(f,{children:`キャンセル`})]})]})]})]})}},G={render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsxs)(m,{...e,isOpen:t.isOpen,onClose:()=>t.close(),children:[(0,F.jsx)(l,{}),(0,F.jsxs)(d,{children:[(0,F.jsx)(z,{children:(0,F.jsx)(B,{children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod placeat tenetur, necessitatibus laudantium cumque exercitationem provident. Quaerat iure enim, eveniet dolores earum odio quo possimus fugiat aspernatur, numquam, commodi repellat.`})}),(0,F.jsx)(p,{children:(0,F.jsx)(b,{variant:`Primary`,onClick:()=>t.close(),fullWidth:!0,children:`OK`})})]})]})]})}},K={render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(`div`,{style:{height:1024},children:(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`})}),(0,F.jsx)(R,{...e,isDismissable:!0,isOpen:t.isOpen,onClose:()=>t.close()})]})}},q={args:{scroll:`inside`},render:function(e){let t=M({defaultOpen:I});return(0,F.jsxs)(O,{children:[(0,F.jsx)(b,{onClick:()=>t.open(),children:`Open Modal`}),(0,F.jsxs)(m,{...e,isDismissable:!0,isOpen:t.isOpen,onClose:()=>t.close(),children:[(0,F.jsx)(l,{}),(0,F.jsx)(d,{children:(0,F.jsx)(z,{children:Array.from({length:12},(e,t)=>(0,F.jsxs)(B,{children:[t+1,`. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod placeat tenetur, necessitatibus laudantium cumque exercitationem provident. Quaerat iure enim, eveniet dolores earum odio quo possimus fugiat aspernatur, numquam, commodi repellat.`]},t))})}),(0,F.jsxs)(p,{children:[(0,F.jsx)(b,{variant:`Primary`,onClick:()=>t.close(),fullWidth:!0,children:`Apply`}),(0,F.jsx)(f,{children:`Cancel`})]})]})]})}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen: true })
    return (
      <OverlayProvider>
        <Button onClick={() => state.open()}>Open Modal</Button>
        <M
          {...args}
          isDismissable
          isOpen={state.isOpen}
          onClose={() => state.close()}
        />
      </OverlayProvider>
    )
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    bottomSheet: 'full',
  },
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen })
    return (
      // Application must be wrapped in an OverlayProvider so that it can be
      // hidden from screen readers when a modal opens.
      <OverlayProvider>
        <Button onClick={() => state.open()}>Open Modal</Button>
        <Modal
          {...args}
          isDismissable
          isOpen={state.isOpen}
          onClose={() => state.close()}
        >
          <ModalHeader />
          <ModalBody>
            <ModalVStack>
              <StyledModalText>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod
                placeat tenetur, necessitatibus laudantium cumque exercitationem
                provident. Quaerat iure enim, eveniet dolores earum odio quo
                possimus fugiat aspernatur, numquam, commodi repellat.
              </StyledModalText>
              <ModalAlign>
                <TextField showLabel label="Name" placeholder="Nagisa" />
              </ModalAlign>
              <ModalAlign>
                <TextField showLabel label="Country" placeholder="Tokyo" />
              </ModalAlign>
            </ModalVStack>
            <ModalButtons>
              <Button variant="Primary" onClick={() => state.close()} fullWidth>
                Apply
              </Button>
              <Button onClick={() => state.close()} fullWidth>
                Cancel
              </Button>
            </ModalButtons>
          </ModalBody>
        </Modal>
      </OverlayProvider>
    )
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen })
    return (
      // Application must be wrapped in an OverlayProvider so that it can be
      // hidden from screen readers when a modal opens.
      <OverlayProvider>
        <Button onClick={() => state.open()}>Open Modal</Button>
        <Modal
          {...args}
          isOpen={state.isOpen}
          onClose={() => state.close()}
          bottomSheet
          isDismissable
        >
          <ModalHeader />
          <ModalBody>
            <ModalVStack>
              <StyledModalText>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod
                placeat tenetur, necessitatibus laudantium cumque exercitationem
                provident. Quaerat iure enim, eveniet dolores earum odio quo
                possimus fugiat aspernatur, numquam, commodi repellat.
              </StyledModalText>
            </ModalVStack>
            <ModalButtons>
              <Checkbox checked>test checkbox</Checkbox>
              <Button variant="Danger" onClick={() => state.close()} fullWidth>
                削除する
              </Button>
              <ModalDismissButton>キャンセル</ModalDismissButton>
            </ModalButtons>
          </ModalBody>
        </Modal>
      </OverlayProvider>
    )
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen })
    return (
      <OverlayProvider>
        <Button onClick={() => state.open()}>Open Modal</Button>

        <Modal {...args} isOpen={state.isOpen} onClose={() => state.close()}>
          <ModalHeader />
          <ModalBody>
            <ModalVStack>
              <StyledModalText>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod
                placeat tenetur, necessitatibus laudantium cumque exercitationem
                provident. Quaerat iure enim, eveniet dolores earum odio quo
                possimus fugiat aspernatur, numquam, commodi repellat.
              </StyledModalText>
            </ModalVStack>
            <ModalButtons>
              <Button variant="Primary" onClick={() => state.close()} fullWidth>
                OK
              </Button>
            </ModalButtons>
          </ModalBody>
        </Modal>
      </OverlayProvider>
    )
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen })
    return (
      <OverlayProvider>
        <div
          style={{
            height: 1024,
          }}
        >
          <Button onClick={() => state.open()}>Open Modal</Button>
        </div>
        <M
          {...args}
          isDismissable
          isOpen={state.isOpen}
          onClose={() => state.close()}
        />
      </OverlayProvider>
    )
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    scroll: 'inside',
  },
  render: function Render(args) {
    const state = useOverlayTriggerState({ defaultOpen })
    return (
      <OverlayProvider>
        <Button onClick={() => state.open()}>Open Modal</Button>
        <Modal
          {...args}
          isDismissable
          isOpen={state.isOpen}
          onClose={() => state.close()}
        >
          <ModalHeader />
          <ModalBody>
            <ModalVStack>
              {Array.from({ length: 12 }, (_, i) => (
                <StyledModalText key={i}>
                  {i + 1}. Lorem ipsum dolor sit amet consectetur adipisicing
                  elit. Quod placeat tenetur, necessitatibus laudantium cumque
                  exercitationem provident. Quaerat iure enim, eveniet dolores
                  earum odio quo possimus fugiat aspernatur, numquam, commodi
                  repellat.
                </StyledModalText>
              ))}
            </ModalVStack>
          </ModalBody>
          <ModalButtons>
            <Button variant="Primary" onClick={() => state.close()} fullWidth>
              Apply
            </Button>
            <ModalDismissButton>Cancel</ModalDismissButton>
          </ModalButtons>
        </Modal>
      </OverlayProvider>
    )
  },
}`,...q.parameters?.docs?.source}}}})))()}J();export{K as BackgroundScroll,W as BottomSheet,V as Default,U as FullBottomSheet,G as NotDismmissableStory,q as ScrollInside,H as TokenV2,L as default};