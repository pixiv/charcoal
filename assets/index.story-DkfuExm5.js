import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,Tt as n}from"./iframe-CVVWw53t.js";import{a as r,i,o as a,r as o,t as s}from"./useId-Bq_F-vmX.js";import{T as c,b as l,g as u,h as d,w as f,x as p}from"./useGlobalListeners-CI-C506c.js";import{n as m,t as h}from"./useFocusWithin-BC5M1Fh2.js";import{n as g,t as _}from"./filterDOMProps-kjR8yXvu.js";import{a as v,n as y}from"./useFocusVisible-MBve_4zy.js";import{i as b,n as x,r as S,t as C}from"./usePress-CKjgSnkA.js";import{a as ee,n as w,o as T,t as E}from"./I18nProvider-CnK0CedB.js";import{i as D,r as O}from"./getNonce-ccFBmJiy.js";import{n as te,t as ne}from"./useLabels-BaO-fsa4.js";import{n as k,t as re}from"./useControlledState-A2rcngOO.js";import{n as ie,t as ae}from"./useClassNames-Cweohtbj.js";var A;function j(){return(j=e((()=>{A=new WeakMap})))()}function oe(e,t,n){let r=O(e=>{n&&!e.defaultPrevented&&n(t)});(0,se.useEffect)(()=>{let t=e?.current?.form;return t?.addEventListener(`reset`,r),()=>{t?.removeEventListener(`reset`,r)}},[e])}var se;function ce(){return(ce=e((()=>{D(),se=n()})))()}function le(e,t,n){let{validationBehavior:i,focus:a}=e;r(()=>{if(i===`native`&&n?.current&&!n.current.disabled){let e=t.realtimeValidation.isInvalid?t.realtimeValidation.validationErrors.join(` `)||`Invalid value.`:``;n.current.setCustomValidity(e),n.current.hasAttribute(`title`)||(n.current.title=``),t.realtimeValidation.isInvalid||t.updateValidation(de(n.current))}});let o=(0,M.useRef)(!1),s=O(()=>{o.current||t.resetValidation()}),c=O(e=>{t.displayValidation.isInvalid||t.commitValidation();let r=n?.current?.form;!e.defaultPrevented&&n&&r&&fe(r)===n.current&&(a?a():n.current?.focus(),y(`keyboard`)),e.preventDefault()}),l=O(()=>{t.commitValidation()});(0,M.useEffect)(()=>{let e=n?.current;if(!e)return;let t=e.form,r=t?.reset;return t&&(t.reset=()=>{o.current=!window.event||window.event.type===`message`&&d(window.event)instanceof MessagePort,r?.call(t),o.current=!1}),e.addEventListener(`invalid`,c),e.addEventListener(`change`,l),t?.addEventListener(`reset`,s),()=>{e.removeEventListener(`invalid`,c),e.removeEventListener(`change`,l),t?.removeEventListener(`reset`,s),t&&(t.reset=r)}},[n,i])}function ue(e){let t=e.validity;return{badInput:t.badInput,customError:t.customError,patternMismatch:t.patternMismatch,rangeOverflow:t.rangeOverflow,rangeUnderflow:t.rangeUnderflow,stepMismatch:t.stepMismatch,tooLong:t.tooLong,tooShort:t.tooShort,typeMismatch:t.typeMismatch,valueMissing:t.valueMissing,valid:t.valid}}function de(e){return{isInvalid:!e.validity.valid,validationDetails:ue(e),validationErrors:e.validationMessage?[e.validationMessage]:[]}}function fe(e){for(let t=0;t<e.elements.length;t++){let n=e.elements[t];if(n.validity?.valid===!1)return n}return null}var M;function pe(){return(pe=e((()=>{u(),v(),D(),a(),M=n()})))()}function me(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o,onPressStart:s,onPressEnd:c,onPressChange:l,onPress:u,onPressUp:d,onClick:p}=e,m=e.isDisabled||t.isDisabled,h=t.selectedValue===r,g=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:v,isPressed:y}=C({onPressStart:s,onPressEnd:c,onPressChange:l,onPress:u,onPressUp:d,onClick:p,isDisabled:m}),{pressProps:b,isPressed:x}=C({onPressStart:s,onPressEnd:c,onPressChange:l,onPressUp:d,onClick:p,isDisabled:m,onPress(e){u?.(e),t.setSelectedValue(r),n.current?.focus()}}),{focusableProps:ee}=S(f(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),w=f(v,ee),T=_(e,{labelable:!0}),E=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(E=0):t.selectedValue===r&&(E=0),m&&(E=void 0);let{name:D,form:O,descriptionId:te,errorMessageId:ne,validationBehavior:k}=A.get(t);return oe(n,t.defaultSelectedValue,t.setSelectedValue),le({validationBehavior:k},t,n),{labelProps:f(b,(0,he.useMemo)(()=>({onClick:e=>e.preventDefault(),onMouseDown:e=>e.preventDefault()}),[])),inputProps:f(T,{...w,type:`radio`,name:D,form:O,tabIndex:E,disabled:m,required:t.isRequired&&k===`native`,checked:h,value:r,onChange:g,"aria-describedby":[e[`aria-describedby`],t.isInvalid?ne:null,te].filter(Boolean).join(` `)||void 0}),isDisabled:m,isSelected:h,isPressed:y||x}}var he;function ge(){return(ge=e((()=>{g(),c(),j(),b(),ce(),pe(),x(),he=n()})))()}function _e(e){let{id:t,label:n,"aria-labelledby":r,"aria-label":i,labelElementType:a=`label`}=e;t=o(t);let s=o(),c={};n&&(r=r?`${s} ${r}`:s,c={id:s,htmlFor:a===`label`?t:void 0});let l=ne({id:t,"aria-label":i,"aria-labelledby":r});return{labelProps:c,fieldProps:l}}function ve(){return(ve=e((()=>{i(),te()})))()}function ye(e){let{description:t,errorMessage:n,isInvalid:r,validationState:i}=e,{labelProps:a,fieldProps:o}=_e(e),c=s([!!t,!!n,r,i]),l=s([!!t,!!n,r,i]);return o=f(o,{"aria-describedby":[c,l,e[`aria-describedby`]].filter(Boolean).join(` `)||void 0}),{labelProps:a,fieldProps:o,descriptionProps:{id:c},errorMessageProps:{id:l}}}function be(){return(be=e((()=>{ve(),c(),i()})))()}function xe(e,t){let{name:n,form:r,isReadOnly:i,isRequired:a,isDisabled:s,orientation:c=`vertical`,validationBehavior:u=`aria`}=e,{direction:p}=E(),{isInvalid:m,validationErrors:g,validationDetails:v}=t.displayValidation,{labelProps:y,fieldProps:b,descriptionProps:x,errorMessageProps:S}=ye({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||g}),C=_(e,{labelable:!0}),{focusWithinProps:w}=h({onBlurWithin(n){e.onBlur?.(n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),T=e=>{let n;switch(e.key){case`ArrowRight`:n=p===`rtl`&&c!==`vertical`?`prev`:`next`;break;case`ArrowLeft`:n=p===`rtl`&&c!==`vertical`?`next`:`prev`;break;case`ArrowDown`:n=`next`;break;case`ArrowUp`:n=`prev`;break;default:return}e.preventDefault();let r=ee(e.currentTarget,{from:d(e),accept:e=>e instanceof l(e).HTMLInputElement&&e.type===`radio`}),i;n===`next`?(i=r.nextNode(),i||=(r.currentNode=e.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=e.currentTarget,r.lastChild())),i&&(i.focus(),t.setSelectedValue(i.value))},D=o(n);return A.set(t,{name:D,form:r,descriptionId:x.id,errorMessageId:S.id,validationBehavior:u}),{radioGroupProps:f(C,{role:`radiogroup`,onKeyDown:T,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":i||void 0,"aria-required":a||void 0,"aria-disabled":s||void 0,"aria-orientation":c,...b,...w}),labelProps:y,descriptionProps:x,errorMessageProps:S,isInvalid:m,validationErrors:g,validationDetails:v}}function Se(){return(Se=e((()=>{g(),u(),T(),p(),c(),j(),be(),m(),i(),w()})))()}function Ce(e){if(e.__reactAriaFormValidationState){let{realtimeValidation:t,displayValidation:n,updateValidation:r,resetValidation:i,commitValidation:a}=e[Oe];return{realtimeValidation:t,displayValidation:n,updateValidation:r,resetValidation:i,commitValidation:a}}return we(e)}function we(e){let{isInvalid:t,validationState:n,name:r,value:i,builtinValidation:a,validate:o,validationBehavior:s=`aria`}=e;n&&(t||=n===`invalid`);let c=t===void 0?null:{isInvalid:t,validationErrors:[],validationDetails:L},l=(0,F.useMemo)(()=>!o||i==null?null:Ee(Te(o,i)),[o,i]);a?.validationDetails.valid&&(a=void 0);let u=(0,F.useContext)(De),d=(0,F.useMemo)(()=>r?Array.isArray(r)?r.flatMap(e=>N(u[e])):N(u[r]):[],[u,r]),[f,p]=(0,F.useState)(u),[m,h]=(0,F.useState)(!1);u!==f&&(p(u),h(!1));let g=(0,F.useMemo)(()=>Ee(m?[]:d),[m,d]),_=(0,F.useRef)(R),[v,y]=(0,F.useState)(R),b=(0,F.useRef)(R),x=()=>{if(!S)return;C(!1);let e=l||a||_.current;P(e,b.current)||(b.current=e,y(e))},[S,C]=(0,F.useState)(!1);return(0,F.useEffect)(x),{realtimeValidation:c||g||l||a||R,displayValidation:s===`native`?c||g||v:c||g||l||a||v,updateValidation(e){s===`aria`&&!P(v,e)?y(e):_.current=e},resetValidation(){let e=R;P(e,b.current)||(b.current=e,y(e)),s===`native`&&C(!1),h(!0)},commitValidation(){s===`native`&&C(!0),h(!0)}}}function N(e){return e?Array.isArray(e)?e:[e]:[]}function Te(e,t){if(typeof e==`function`){let n=e(t);if(n&&typeof n!=`boolean`)return N(n)}return[]}function Ee(e){return e.length?{isInvalid:!0,validationErrors:e,validationDetails:L}:null}function P(e,t){return e===t||!!e&&!!t&&e.isInvalid===t.isInvalid&&e.validationErrors.length===t.validationErrors.length&&e.validationErrors.every((e,n)=>e===t.validationErrors[n])&&Object.entries(e.validationDetails).every(([e,n])=>t.validationDetails[e]===n)}var F,I,L,R,De,Oe;function ke(){return(ke=e((()=>{F=n(),I={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valueMissing:!1,valid:!0},L={...I,customError:!0,valid:!1},R={isInvalid:!1,validationDetails:I,validationErrors:[]},De=(0,F.createContext)({}),Oe=`__reactAriaFormValidationState`})))()}function Ae(e){let t=(0,z.useMemo)(()=>e.name||`radio-group-${je}-${++Me}`,[e.name]),[n,r]=re(e.value,e.defaultValue??null,e.onChange),[i]=(0,z.useState)(n),[a,o]=(0,z.useState)(null),s=Ce({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),s.commitValidation())},l=s.displayValidation.isInvalid;return{...s,name:t,selectedValue:n,defaultSelectedValue:e.value===void 0?e.defaultValue??null:i,setSelectedValue:c,lastFocusedValue:a,setLastFocusedValue:o,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var z,je,Me;function Ne(){return(Ne=e((()=>{ke(),k(),z=n(),je=Math.round(Math.random()*1e10),Me=0})))()}var B,Pe,V,H,Fe;function Ie(){return(Ie=e((()=>{B=n(),n(),Pe=t(),V=(0,B.createContext)(null),H=({value:e,children:t})=>(0,Pe.jsx)(V.Provider,{value:e,children:t}),Fe=()=>{let e=(0,B.useContext)(V);if(e===null)throw Error("`<RadioProvider>` is not likely mounted.");return e};try{H.displayName=`RadioProvider`,H.__docgenInfo={description:``,displayName:`RadioProvider`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/SegmentedControl/RadioGroupContext.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/RadioGroupContext.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`RadioGroupState`}}},tags:{}}}catch{}})))()}var U,W,G,Le,Re;function ze(){return(ze=e((()=>{U=n(),n(),Ie(),ae(),ge(),Se(),Ne(),W=t(),G=(0,U.forwardRef)(function(e,t){let n=ie(`charcoal-segmented-control`,e.className),r=(0,U.useMemo)(()=>({...e,isDisabled:e.disabled,isReadOnly:e.readonly,isRequired:e.required,"aria-label":e.name}),[e]),i=Ae(r),{radioGroupProps:a}=xe(r,i),o=(0,U.useMemo)(()=>e.data.map(e=>typeof e==`string`?{value:e,label:e}:e),[e.data]);return(0,W.jsx)(`div`,{ref:t,...a,className:n,"data-uniform-segment-width":e.uniformSegmentWidth,"data-full-width":e.fullWidth,children:(0,W.jsx)(H,{value:i,children:o.map(t=>(0,W.jsx)(Re,{value:t.value,disabled:t.disabled,uniformSegmentWidth:e.uniformSegmentWidth,children:t.label},t.value))})})}),Le=(0,U.memo)(G),Re=e=>{let t=Fe(),n=(0,U.useRef)(null),{inputProps:r,isDisabled:i,isSelected:a}=me((0,U.useMemo)(()=>({value:e.value,isDisabled:e.disabled,children:e.children}),[e]),t,n);return(0,W.jsxs)(`label`,{className:`charcoal-segmented-control-radio__label`,"aria-disabled":i||t.isReadOnly,"data-checked":a,"data-uniform-segment-width":e.uniformSegmentWidth,"data-full-width":e.fullWidth,children:[(0,W.jsx)(`input`,{className:`charcoal-segmented-control-radio__input`,...r,ref:n}),e.children]})};try{G.displayName=`SegmentedControl`,G.__docgenInfo={description:``,displayName:`SegmentedControl`,filePath:`/home/runner/work/charcoal/charcoal/packages/react/src/components/SegmentedControl/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!1,tags:{},type:{name:`string | undefined`}},name:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},disabled:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},readonly:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`readonly`,required:!1,tags:{},type:{name:`boolean | undefined`}},required:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`required`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},uniformSegmentWidth:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`uniformSegmentWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},fullWidth:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},value:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},defaultValue:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`defaultValue`,required:!1,tags:{},type:{name:`string | undefined`}},data:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`data`,required:!0,tags:{},type:{name:`string[] | SegmentedControlItem[]`}},onChange:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react/src/components/SegmentedControl/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((value: string) => void) | undefined`}},css:{defaultValue:null,declarations:[{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`}],description:``,name:`css`,parent:{fileName:`charcoal/packages/react-sandbox/src/type.d.ts`,name:`Attributes`},required:!1,tags:{},type:{name:`CSSProp<DefaultTheme> | ThemeProp<DefaultTheme> | undefined`}}},tags:{}}}catch{}})))()}var Be,K,q,J,Y,X,Z,Q,$;function Ve(){return(Ve=e((()=>{ze(),Be={title:`react/SegmentedControl`,component:Le},K={args:{name:`test`,data:[`option1`,`option2`,`option3`],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},q={args:{name:`test`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`},{label:`選択肢4`,value:`option4`,disabled:!0}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},J={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!1}},Y={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},X={args:{name:`test`,data:[{label:`選`,value:`option1`},{label:`択`,value:`option2`},{label:`肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},Z={args:{name:`test`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!1,fullWidth:!0}},Q={args:{name:`test`,data:[{label:`なが〜〜い選択肢`,value:`option1`},{label:`選`,value:`option2`},{label:`選択肢`,value:`option3`}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!0}},$={parameters:{tokenVersion:`v2`},args:{name:`token-v2`,data:[{label:`選択肢1`,value:`option1`},{label:`選択肢2`,value:`option2`},{label:`選択肢3`,value:`option3`},{label:`Disabled`,value:`option4`,disabled:!0}],disabled:!1,readonly:!1,required:!1,uniformSegmentWidth:!0,fullWidth:!1}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: ['option1', 'option2', 'option3'],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: '選択肢1',
      value: 'option1'
    }, {
      label: '選択肢2',
      value: 'option2'
    }, {
      label: '選択肢3',
      value: 'option3'
    }, {
      label: '選択肢4',
      value: 'option4',
      disabled: true
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: 'なが〜〜い選択肢',
      value: 'option1'
    }, {
      label: '選',
      value: 'option2'
    }, {
      label: '選択肢',
      value: 'option3'
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: false
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: 'なが〜〜い選択肢',
      value: 'option1'
    }, {
      label: '選',
      value: 'option2'
    }, {
      label: '選択肢',
      value: 'option3'
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: '選',
      value: 'option1'
    }, {
      label: '択',
      value: 'option2'
    }, {
      label: '肢',
      value: 'option3'
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: '選択肢1',
      value: 'option1'
    }, {
      label: '選択肢2',
      value: 'option2'
    }, {
      label: '選択肢3',
      value: 'option3'
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: false,
    fullWidth: true
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'test',
    data: [{
      label: 'なが〜〜い選択肢',
      value: 'option1'
    }, {
      label: '選',
      value: 'option2'
    }, {
      label: '選択肢',
      value: 'option3'
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: true
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    tokenVersion: 'v2'
  },
  args: {
    name: 'token-v2',
    data: [{
      label: '選択肢1',
      value: 'option1'
    }, {
      label: '選択肢2',
      value: 'option2'
    }, {
      label: '選択肢3',
      value: 'option3'
    }, {
      label: 'Disabled',
      value: 'option4',
      disabled: true
    }],
    disabled: false,
    readonly: false,
    required: false,
    uniformSegmentWidth: true,
    fullWidth: false
  }
}`,...$.parameters?.docs?.source}}}})))()}Ve();export{Z as FullWidthSegments,q as ObjectSegments,J as RandomLengthSegments,K as StringSegments,$ as TokenV2,Q as UniformWidthAndFullWidthSegments,Y as UniformWidthSegments,X as UniformWidthSegmentsWhenShortLabel,Be as default};