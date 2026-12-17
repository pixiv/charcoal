import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,St as n}from"./iframe-DSPMA6BE.js";import{a as r,i,o as a,r as o,t as s}from"./useId-CMHsJHv2.js";import{A as c,C as l,T as u,_ as d,j as f,v as p}from"./useGlobalListeners-CUunmEVm.js";import{n as m,t as h}from"./useFocusWithin-C4mljQN1.js";import{n as g,t as _}from"./filterDOMProps-DMcAJrB6.js";import{l as v,n as y,o as b,t as x}from"./useKeyboard-4K1c5qmi.js";import{a as S,n as C,r as ee,t as w}from"./useEffectEvent-Dn6yLDHo.js";import{a as T,n as E,o as D,t as te}from"./I18nProvider-BwTQRTPB.js";import{n as O,t as k}from"./useLabels-cX1g1YnE.js";import{n as A,t as ne}from"./usePress-DKxhAkt0.js";import{n as re,t as ie}from"./useControlledState-D1UUJPeY.js";import{n as ae,t as oe}from"./useClassNames-Cdad5npd.js";var j;function M(){return(M=e((()=>{j=new WeakMap})))()}function se(e,t,n){let r=w(e=>{n&&!e.defaultPrevented&&n(t)});(0,ce.useEffect)(()=>{let t=e?.current?.form;return t?.addEventListener(`reset`,r),()=>{t?.removeEventListener(`reset`,r)}},[e])}var ce;function le(){return(le=e((()=>{C(),ce=n()})))()}function ue(e,t,n){let{validationBehavior:i,focus:a}=e;r(()=>{if(i===`native`&&n?.current&&`setCustomValidity`in n.current&&!n.current.disabled){let e=t.realtimeValidation.isInvalid?t.realtimeValidation.validationErrors.join(` `)||`Invalid value.`:``;n.current.setCustomValidity(e),n.current.hasAttribute(`title`)||(n.current.title=``),t.realtimeValidation.isInvalid||t.updateValidation(fe(n.current))}});let o=(0,N.useRef)(!1),s=w(()=>{o.current||t.resetValidation()}),c=w(e=>{t.displayValidation.isInvalid||t.commitValidation();let r=n?.current?.form;!e.defaultPrevented&&n&&r&&pe(r)===n.current&&(a?a():n.current?.focus(),b(`keyboard`)),e.preventDefault()}),l=w(()=>{t.commitValidation()});(0,N.useEffect)(()=>{let e=n?.current;if(!e)return;let t=e.form,r=t?.reset;return t&&(t.reset=()=>{o.current=!window.event||window.event.type===`message`&&d(window.event)instanceof MessagePort,r?.call(t),o.current=!1}),e.addEventListener(`invalid`,c),e.addEventListener(`change`,l),t?.addEventListener(`reset`,s),()=>{e.removeEventListener(`invalid`,c),e.removeEventListener(`change`,l),t?.removeEventListener(`reset`,s),t&&(t.reset=r)}},[n,i])}function de(e){let t=e.validity;return{badInput:t.badInput,customError:t.customError,patternMismatch:t.patternMismatch,rangeOverflow:t.rangeOverflow,rangeUnderflow:t.rangeUnderflow,stepMismatch:t.stepMismatch,tooLong:t.tooLong,tooShort:t.tooShort,typeMismatch:t.typeMismatch,valueMissing:t.valueMissing,valid:t.valid}}function fe(e){return{isInvalid:!e.validity.valid,validationDetails:de(e),validationErrors:e.validationMessage?[e.validationMessage]:[]}}function pe(e){for(let t=0;t<e.elements.length;t++){let n=e.elements[t];if(n.validity?.valid===!1)return n}return null}var N;function me(){return(me=e((()=>{p(),v(),C(),a(),N=n()})))()}function he(e=!0){let[t,n]=(0,P.useState)(e),i=(0,P.useRef)(!1),a=(0,P.useCallback)(e=>{i.current=!0,n(!!e)},[]);return r(()=>{i.current||n(!1)},[]),[a,t]}function ge(e=!0){let t=o(),[n,r]=he(e);return{id:r?t:void 0,ref:n}}var P;function _e(){return(_e=e((()=>{i(),a(),P=n()})))()}function ve(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o,onPressStart:s,onPressEnd:l,onPressChange:u,onPress:d,onPressUp:f,onClick:p}=e,m=e.isDisabled||t.isDisabled,h=t.selectedValue===r,g=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:v,isPressed:y}=ne({onPressStart:s,onPressEnd:l,onPressChange:u,onPress:d,onPressUp:f,onClick:p,isDisabled:m}),{pressProps:b,isPressed:x}=ne({onPressStart:s,onPressEnd:l,onPressChange:u,onPressUp:f,onClick:p,isDisabled:m,onPress(e){d?.(e),t.setSelectedValue(r),n.current?.focus()}}),{focusableProps:S}=ee(c(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),C=c(v,S),w=_(e,{labelable:!0}),T=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(T=0):t.selectedValue===r&&(T=0),m&&(T=void 0);let{name:E,form:D,descriptionId:te,errorMessageId:O,validationBehavior:k}=j.get(t);se(n,t.defaultSelectedValue,t.setSelectedValue),ue({validationBehavior:k},t,n);let A=ge();return{labelProps:c(b,(0,ye.useMemo)(()=>({onClick:e=>e.preventDefault(),onMouseDown:e=>e.preventDefault()}),[])),inputProps:c(w,{...C,type:`radio`,name:E,form:D,tabIndex:T,disabled:m,required:t.isRequired&&k===`native`,checked:h,value:r,onChange:g,"aria-describedby":[e[`aria-describedby`],A.id,t.isInvalid?O:null,te].filter(Boolean).join(` `)||void 0}),descriptionProps:A,isDisabled:m,isSelected:h,isPressed:y||x}}var ye;function be(){return(be=e((()=>{g(),f(),M(),S(),le(),me(),A(),_e(),ye=n()})))()}function xe(e){let{id:t,label:n,"aria-labelledby":r,"aria-label":i,labelElementType:a=`label`}=e;t=o(t);let s=o(),c={};n&&(r=r?`${s} ${r}`:s,c={id:s,htmlFor:a===`label`?t:void 0});let l=k({id:t,"aria-label":i,"aria-labelledby":r});return{labelProps:c,fieldProps:l}}function Se(){return(Se=e((()=>{i(),O()})))()}function Ce(e){let{description:t,errorMessage:n,isInvalid:r,validationState:i}=e,{labelProps:a,fieldProps:o}=xe(e),l=s([!!t,!!n,r,i]),u=s([!!t,!!n,r,i]);return o=c(o,{"aria-describedby":[l,u,e[`aria-describedby`]].filter(Boolean).join(` `)||void 0}),{labelProps:a,fieldProps:o,descriptionProps:{id:l},errorMessageProps:{id:u}}}function we(){return(we=e((()=>{Se(),f(),i()})))()}function Te(e,t){let{name:n,form:r,isReadOnly:i,isRequired:a,isDisabled:s,orientation:u=`vertical`,validationBehavior:f=`aria`}=e,{direction:p}=te(),{isInvalid:m,validationErrors:g,validationDetails:v}=t.displayValidation,{labelProps:y,fieldProps:b,descriptionProps:S,errorMessageProps:C}=Ce({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||g}),ee=_(e,{labelable:!0}),{focusWithinProps:w}=h({onBlurWithin(n){e.onBlur?.(n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange});function E(e,n){let r=T(n.currentTarget,{from:d(n),accept:e=>e instanceof l(e).HTMLInputElement&&e.type===`radio`}),i;return e===`next`?(i=r.nextNode(),i||=(r.currentNode=n.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=n.currentTarget,r.lastChild())),i?(i.focus(),t.setSelectedValue(i.value),!0):!1}let{keyboardProps:D}=x({shortcuts:{ArrowRight:e=>E(p===`rtl`&&u!==`vertical`?`prev`:`next`,e),ArrowLeft:e=>E(p===`rtl`&&u!==`vertical`?`next`:`prev`,e),ArrowDown:e=>E(`next`,e),ArrowUp:e=>E(`prev`,e)},allowRepeats:!0}),O=o(n);return j.set(t,{name:O,form:r,descriptionId:S.id,errorMessageId:C.id,validationBehavior:f}),{radioGroupProps:c(ee,{role:`radiogroup`,...D,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":i||void 0,"aria-required":a||void 0,"aria-disabled":s||void 0,"aria-orientation":u,...b,...w}),labelProps:y,descriptionProps:S,errorMessageProps:C,isInvalid:m,validationErrors:g,validationDetails:v}}function Ee(){return(Ee=e((()=>{g(),p(),D(),u(),f(),M(),we(),m(),i(),y(),E()})))()}function De(e){if(e.__reactAriaFormValidationState){let{realtimeValidation:t,displayValidation:n,updateValidation:r,resetValidation:i,commitValidation:a}=e[Me];return{realtimeValidation:t,displayValidation:n,updateValidation:r,resetValidation:i,commitValidation:a}}return Oe(e)}function Oe(e){let{isInvalid:t,validationState:n,name:r,value:i,builtinValidation:a,validate:o,validationBehavior:s=`aria`}=e;n&&(t||=n===`invalid`);let c=t===void 0?null:{isInvalid:t,validationErrors:[],validationDetails:z},l=(0,L.useMemo)(()=>!o||i==null?null:Ae(ke(o,i)),[o,i]);a?.validationDetails.valid&&(a=void 0);let u=(0,L.useContext)(je),d=(0,L.useMemo)(()=>r?Array.isArray(r)?r.flatMap(e=>F(u[e])):F(u[r]):[],[u,r]),[f,p]=(0,L.useState)(u),[m,h]=(0,L.useState)(!1);u!==f&&(p(u),h(!1));let g=(0,L.useMemo)(()=>Ae(m?[]:d),[m,d]),_=(0,L.useRef)(B),[v,y]=(0,L.useState)(B),b=(0,L.useRef)(B),x=()=>{if(!S)return;C(!1);let e=l||a||_.current;I(e,b.current)||(b.current=e,y(e))},[S,C]=(0,L.useState)(!1);return(0,L.useEffect)(x),{realtimeValidation:c||g||l||a||B,displayValidation:s===`native`?c||g||v:c||g||l||a||v,updateValidation(e){s===`aria`&&!I(v,e)?y(e):_.current=e},resetValidation(){let e=B;I(e,b.current)||(b.current=e,y(e)),s===`native`&&C(!1),h(!0)},commitValidation(){s===`native`&&C(!0),h(!0)}}}function F(e){return e?Array.isArray(e)?e:[e]:[]}function ke(e,t){if(typeof e==`function`){let n=e(t);if(n&&typeof n!=`boolean`)return F(n)}return[]}function Ae(e){return e.length?{isInvalid:!0,validationErrors:e,validationDetails:z}:null}function I(e,t){return e===t||!!e&&!!t&&e.isInvalid===t.isInvalid&&e.validationErrors.length===t.validationErrors.length&&e.validationErrors.every((e,n)=>e===t.validationErrors[n])&&Object.entries(e.validationDetails).every(([e,n])=>t.validationDetails[e]===n)}var L,R,z,B,je,Me;function Ne(){return(Ne=e((()=>{L=n(),R={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valueMissing:!1,valid:!0},z={...R,customError:!0,valid:!1},B={isInvalid:!1,validationDetails:R,validationErrors:[]},je=(0,L.createContext)({}),Me=`__reactAriaFormValidationState`})))()}function Pe(e){let t=(0,V.useMemo)(()=>e.name||`radio-group-${Fe}-${++Ie}`,[e.name]),[n,r]=ie(e.value,e.defaultValue??null,e.onChange),[i]=(0,V.useState)(n),[a,o]=(0,V.useState)(null),s=De({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),s.commitValidation())},l=s.displayValidation.isInvalid;return{...s,name:t,selectedValue:n,defaultSelectedValue:e.value===void 0?e.defaultValue??null:i,setSelectedValue:c,lastFocusedValue:a,setLastFocusedValue:o,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var V,Fe,Ie;function Le(){return(Le=e((()=>{Ne(),re(),V=n(),Fe=Math.round(Math.random()*1e10),Ie=0})))()}var H,Re,U,ze,Be;function Ve(){return(Ve=e((()=>{H=n(),n(),Re=t(),U=(0,H.createContext)(null),ze=({value:e,children:t})=>(0,Re.jsx)(U.Provider,{value:e,children:t}),Be=()=>{let e=(0,H.useContext)(U);if(e===null)throw Error("`<RadioProvider>` is not likely mounted.");return e}})))()}var W,G,He,Ue,We;function Ge(){return(Ge=e((()=>{W=n(),n(),Ve(),oe(),be(),Ee(),Le(),G=t(),He=(0,W.forwardRef)(function(e,t){let n=ae(`charcoal-segmented-control`,e.className),r=(0,W.useMemo)(()=>({...e,isDisabled:e.disabled,isReadOnly:e.readonly,isRequired:e.required,"aria-label":e.name}),[e]),i=Pe(r),{radioGroupProps:a}=Te(r,i),o=(0,W.useMemo)(()=>e.data.map(e=>typeof e==`string`?{value:e,label:e}:e),[e.data]);return(0,G.jsx)(`div`,{ref:t,...a,className:n,"data-uniform-segment-width":e.uniformSegmentWidth,"data-full-width":e.fullWidth,children:(0,G.jsx)(ze,{value:i,children:o.map(t=>(0,G.jsx)(We,{value:t.value,disabled:t.disabled,uniformSegmentWidth:e.uniformSegmentWidth,children:t.label},t.value))})})}),Ue=(0,W.memo)(He),We=e=>{let t=Be(),n=(0,W.useRef)(null),{inputProps:r,isDisabled:i,isSelected:a}=ve((0,W.useMemo)(()=>({value:e.value,isDisabled:e.disabled,children:e.children}),[e]),t,n);return(0,G.jsxs)(`label`,{className:`charcoal-segmented-control-radio__label`,"aria-disabled":i||t.isReadOnly,"data-checked":a,"data-uniform-segment-width":e.uniformSegmentWidth,"data-full-width":e.fullWidth,children:[(0,G.jsx)(`input`,{className:`charcoal-segmented-control-radio__input`,...r,ref:n}),e.children]})}})))()}var Ke,K,q,J,Y,X,Z,Q,$;function qe(){return(qe=e((()=>{Ge(),Ke={title:`react/SegmentedControl`,component:Ue},K={args:{name:`test`,data:[`option1`,`option2`,`option3`],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},q={args:{name:`test`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`},{label:`選択肢4`,value:`option4`,disabled:!0}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},J={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},Y={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},X={args:{name:`test`,data:[{label:`選`,value:`option1`},{label:`択`,value:`option2`},{label:`肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},Z={args:{name:`test`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!0}},Q={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!0}},$={parameters:{tokenVersion:`v2`},args:{name:`token-v2`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`},{label:`Disabled`,value:`option4`,disabled:!0}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: ['option1', 'option2', 'option3'],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false,
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: '選択肢1', value: 'option1' },
      { label: '選択肢2', value: 'option2' },
      { label: '選択肢3', value: 'option3' },
      { label: '選択肢4', value: 'option4', disabled: true },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false,
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: 'なが〜〜い選択肢', value: 'option1' },
      { label: '選', value: 'option2' },
      { label: '選択肢', value: 'option3' },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false,
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: 'なが〜〜い選択肢', value: 'option1' },
      { label: '選', value: 'option2' },
      { label: '選択肢', value: 'option3' },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false,
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: '選', value: 'option1' },
      { label: '択', value: 'option2' },
      { label: '肢', value: 'option3' },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false,
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: '選択肢1', value: 'option1' },
      { label: '選択肢2', value: 'option2' },
      { label: '選択肢3', value: 'option3' },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: true,
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [
      { label: 'なが〜〜い選択肢', value: 'option1' },
      { label: '選', value: 'option2' },
      { label: '選択肢', value: 'option3' },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: true,
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2',
  },
  args: {
    name: 'token-v2',
    data: [
      { label: '選択肢1', value: 'option1' },
      { label: '選択肢2', value: 'option2' },
      { label: '選択肢3', value: 'option3' },
      { label: 'Disabled', value: 'option4', disabled: true },
    ],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false,
  },
}`,...$.parameters?.docs?.source}}}})))()}qe();export{Z as FullWidthSegments,q as ObjectSegments,J as RandomLengthSegments,K as StringSegments,$ as TokenV2,Q as UniformWidthAndFullWidthSegments,Y as UniformWidthSegments,X as UniformWidthSegmentsWhenShortLabel,Ke as default};