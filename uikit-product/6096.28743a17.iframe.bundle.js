"use strict";(()=>{(self.webpackChunkuikit_product=self.webpackChunkuikit_product||[]).push([[6096],{"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/components/FieldDecorator/FieldDecorator.js"(g,f,e){e.d(f,{m:()=>te});var a=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-runtime.js"),u=e("./node_modules/.pnpm/classnames@2.5.1/node_modules/classnames/index.js"),i=e.n(u),l=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/index.js"),_=e("./node_modules/.pnpm/@snack-uikit+input-private@4.8.10_react@18.2.0/node_modules/@snack-uikit/input-private/dist/esm/constants.js"),n=e("./node_modules/.pnpm/@snack-uikit+utils@4.0.2_react@18.2.0/node_modules/@snack-uikit/utils/dist/esm/utils/componentPropsProcessors.js"),p=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/constants/allFields.js"),v=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/utils/getValidationState.js"),c=e("./node_modules/.pnpm/@snack-uikit+icons@0.27.8/node_modules/@snack-uikit/icons/dist/esm/components/interface-icons/checkFilled/index.js"),b=e("./node_modules/.pnpm/@snack-uikit+icons@0.27.8/node_modules/@snack-uikit/icons/dist/esm/components/interface-icons/crossFilled/index.js"),A=e("./node_modules/.pnpm/@snack-uikit+icons@0.27.8/node_modules/@snack-uikit/icons/dist/esm/components/interface-icons/alarmFilled/index.js"),z=e("./node_modules/.pnpm/@snack-uikit+icons@0.27.8/node_modules/@snack-uikit/icons/dist/esm/components/interface-icons/infoFilled/index.js"),P=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"),S=e.n(P),B=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleDomAPI.js"),D=e.n(B),F=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertBySelector.js"),T=e.n(F),V=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"),M=e.n(V),j=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertStyleElement.js"),G=e.n(j),N=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleTagTransform.js"),O=e.n(N),E=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/components/FieldDecorator/styles.module.css"),y={};y.styleTagTransform=O(),y.setAttributes=M(),y.insert=T().bind(null,"head"),y.domAPI=D(),y.insertStyleElement=G();var h=S()(E.A,y);const m=E.A&&E.A.locals?E.A.locals:void 0;function x(t){var r;let o,s;switch(t.validationState){case p.sv.Success:o=c.A,s=!0;break;case p.sv.Error:o=b.A,s=!0;break;case p.sv.Warning:o=A.A,s=!0;break;case p.sv.Default:default:o=z.A,s=!1;break}return((r=t.showHintIcon)!==null&&r!==void 0?r:s)?(0,a.jsx)(o,{size:16,"data-validation":t.validationState,className:m.hintIcon}):null}function k({length:t,hint:r,size:o,validationState:s=p.sv.Default,showHintIcon:d}){const w=!r&&t,I=t&&t.max&&t.current>t.max,U=(0,l.useMemo)(()=>x({validationState:s,showHintIcon:d}),[d,s]);return!r&&!t?null:(0,a.jsxs)("span",{className:m.footer,"data-reverse":w||void 0,"data-size":o,children:[r&&(0,a.jsxs)("span",{className:m.hintLayout,children:[U&&(0,a.jsx)("span",{className:m.hintIconContainer,"data-size":o,children:U}),(0,a.jsx)("span",{className:m.hint,"data-validation":s,"data-test-id":"field-decorator__hint",children:r})]}),t&&(0,a.jsxs)("span",{"data-test-id":"field-decorator__counter",className:m.counterLimit,children:[(0,a.jsx)("span",{"data-validation":s,"data-limit-exceeded":I||void 0,className:m.counterCurrentValue,"data-test-id":"field-decorator__counter-current-value",children:t.current}),(0,a.jsxs)("span",{"data-validation":s,"data-limit-exceeded":I||void 0,"data-test-id":"field-decorator__counter-limit-value",children:["/",t.max]})]})]})}var L=function(t,r){var o={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&r.indexOf(s)<0&&(o[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var d=0,s=Object.getOwnPropertySymbols(t);d<s.length;d++)r.indexOf(s[d])<0&&Object.prototype.propertyIsEnumerable.call(t,s[d])&&(o[s[d]]=t[s[d]]);return o};const X=l.forwardRef((t,r)=>{var{size:o=24}=t,s=L(t,["size"]);s.width=void 0,s.height=void 0;const d="-question-s";return typeof o=="number"&&(s.style||(s.style={}),s.style.width=o+"px",s.style.height=o+"px"),(0,a.jsx)("svg",Object.assign({ref:r,xmlns:"http://www.w3.org/2000/svg",width:24,height:24,fill:"currentColor",viewBox:"0 0 24 24","data-test-id":"icon"+d},s,{children:(0,a.jsx)("use",{href:"#snack-uikit-"+d.substring(1)})}))});var Q=function(t,r){var o={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&r.indexOf(s)<0&&(o[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var d=0,s=Object.getOwnPropertySymbols(t);d<s.length;d++)r.indexOf(s[d])<0&&Object.prototype.propertyIsEnumerable.call(t,s[d])&&(o[s[d]]=t[s[d]]);return o};const R=l.forwardRef((t,r)=>{var{size:o=24}=t,s=Q(t,["size"]);s.width=void 0,s.height=void 0;const d="-question-xs";return typeof o=="number"&&(s.style||(s.style={}),s.style.width=o+"px",s.style.height=o+"px"),(0,a.jsx)("svg",Object.assign({ref:r,xmlns:"http://www.w3.org/2000/svg",width:24,height:24,fill:"currentColor",viewBox:"0 0 24 24","data-test-id":"icon"+d},s,{children:(0,a.jsx)("use",{href:"#snack-uikit-"+d.substring(1)})}))});var W=function(t,r){var o={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&r.indexOf(s)<0&&(o[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var d=0,s=Object.getOwnPropertySymbols(t);d<s.length;d++)r.indexOf(s[d])<0&&Object.prototype.propertyIsEnumerable.call(t,s[d])&&(o[s[d]]=t[s[d]]);return o};const H=(0,l.forwardRef)((t,r)=>{var{size:o=24}=t,s=W(t,["size"]);return Number(o)>=20?(0,a.jsx)(X,Object.assign({ref:r,size:o},s)):(0,a.jsx)(R,Object.assign({ref:r,size:o},s))});var Y=e("./node_modules/.pnpm/@snack-uikit+tooltip@0.18.16_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/tooltip/dist/esm/components/Tooltip/Tooltip.js"),C=e("./node_modules/.pnpm/@snack-uikit+truncate-string@0.7.15_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/truncate-string/dist/esm/components/TruncateString.js");function ee({label:t="",labelTooltip:r,caption:o,labelFor:s,size:d,required:w=!1,labelTooltipPlacement:I="top"}){return(0,a.jsxs)("span",{className:m.header,"data-size":d,children:[t&&(0,a.jsxs)("span",{className:m.labelLayout,children:[(0,a.jsx)("label",{className:m.label,htmlFor:s,"data-test-id":"field-decorator__label",children:(0,a.jsx)(C.m,{text:t})}),w&&(0,a.jsx)("span",{className:m.required,"data-test-id":"field-decorator__required-sign",children:"*"}),r&&(0,a.jsx)(Y.m,{tip:r,placement:I,"data-test-id":"field-decorator__label-tooltip",triggerClassName:m.labelTooltipTrigger,children:(0,a.jsx)(H,{size:16,className:m.icon,"data-test-id":"field-decorator__label-tooltip-trigger"})})]}),o&&(0,a.jsx)("span",{className:m.caption,children:o})]})}var se=function(t,r){var o={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&r.indexOf(s)<0&&(o[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var d=0,s=Object.getOwnPropertySymbols(t);d<s.length;d++)r.indexOf(s[d])<0&&Object.prototype.propertyIsEnumerable.call(t,s[d])&&(o[s[d]]=t[s[d]]);return o};const te=(0,l.forwardRef)((t,r)=>{var{children:o,className:s,label:d,labelTooltip:w,required:I,labelFor:U,caption:ae,length:ne,hint:K,disabled:q,readonly:le,showHintIcon:re,labelTooltipPlacement:ce,size:oe=_.SK.S,error:de,validationState:_e=p.sv.Default}=t,ue=se(t,["children","className","label","labelTooltip","required","labelFor","caption","length","hint","disabled","readonly","showHintIcon","labelTooltipPlacement","size","error","validationState"]);const ie=!q&&!le,pe=(0,v.t)({validationState:_e,error:de});return(0,a.jsxs)("div",Object.assign({className:i()(m.decorator,s)},(0,n.z7)(ue),{"data-size":oe,ref:r,children:[d&&(0,a.jsx)(ee,{labelTooltipPlacement:ce,required:I,label:d,labelTooltip:w,labelFor:U,caption:ae,size:oe}),o,(0,a.jsx)(k,{length:ie?ne:void 0,hint:de||K,showHintIcon:re,size:oe,validationState:ie?pe:p.sv.Default})]}))})},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/constants/allFields.js"(g,f,e){e.d(f,{aJ:()=>u,sv:()=>a});const a={Default:"default",Error:"error",Warning:"warning",Success:"success"},u={SingleLine:"single-line-container",SingleLineButtonBefore:"single-line-container-button-before",SingleLineButtonAfter:"single-line-container-button-after",MultiLine:"multi-line-container"},i=null},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/helperComponents/FieldContainerPrivate/FieldContainerPrivate.js"(g,f,e){e.d(f,{V:()=>N});var a=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-runtime.js"),u=e("./node_modules/.pnpm/classnames@2.5.1/node_modules/classnames/index.js"),i=e.n(u),l=e("./node_modules/.pnpm/@snack-uikit+utils@4.0.2_react@18.2.0/node_modules/@snack-uikit/utils/dist/esm/utils/componentPropsProcessors.js"),_=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/constants/allFields.js"),n=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"),p=e.n(n),v=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleDomAPI.js"),c=e.n(v),b=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertBySelector.js"),A=e.n(b),z=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"),P=e.n(z),S=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertStyleElement.js"),B=e.n(S),D=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleTagTransform.js"),F=e.n(D),T=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/helperComponents/FieldContainerPrivate/styles.module.css"),V={};V.styleTagTransform=F(),V.setAttributes=P(),V.insert=A().bind(null,"head"),V.domAPI=c(),V.insertStyleElement=B();var M=p()(T.A,V);const j=T.A&&T.A.locals?T.A.locals:void 0;var G=function(O,E){var y={};for(var h in O)Object.prototype.hasOwnProperty.call(O,h)&&E.indexOf(h)<0&&(y[h]=O[h]);if(O!=null&&typeof Object.getOwnPropertySymbols=="function")for(var m=0,h=Object.getOwnPropertySymbols(O);m<h.length;m++)E.indexOf(h[m])<0&&Object.prototype.propertyIsEnumerable.call(O,h[m])&&(y[h[m]]=O[h[m]]);return y};function N(O){var{className:E,children:y,size:h,validationState:m,variant:x,disabled:k,readonly:L,focused:J,disableFocus:X,selectable:Q,style:$,prefix:R,postfix:W,inputRef:Z}=O,H=G(O,["className","children","size","validationState","variant","disabled","readonly","focused","disableFocus","selectable","style","prefix","postfix","inputRef"]);const Y=()=>{var C;k||(C=Z.current)===null||C===void 0||C.focus()};return(0,a.jsxs)("div",Object.assign({className:i()(E,j.container),style:$,"data-size":h,"data-validation":k||L?_.sv.Default:m,"data-variant":x,"data-disabled":k||void 0,"data-readonly":L||void 0,"data-focused":J||void 0,"data-disable-focus":X||void 0,"data-selectable":Q||void 0,"data-test-id":"field-container-private",onClick:Y,role:"textbox",tabIndex:-1},(0,l.z7)(H),{children:[R&&(0,a.jsx)("span",{className:j.prefix,"data-test-id":"field-container-private__prefix-icon",children:R}),y,W&&(0,a.jsx)("span",{className:j.postfix,children:W})]}))}},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/usePostfix.js"(g,f,e){e.d(f,{$:()=>_});var a=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-runtime.js"),u=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/index.js"),i=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/styles.module.css"),l=function(n,p){var v={};for(var c in n)Object.prototype.hasOwnProperty.call(n,c)&&p.indexOf(c)<0&&(v[c]=n[c]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var b=0,c=Object.getOwnPropertySymbols(n);b<c.length;b++)p.indexOf(c[b])<0&&Object.prototype.propertyIsEnumerable.call(n,c[b])&&(v[c[b]]=n[c[b]]);return v};function _({postfix:n,disabled:p}){return(0,u.useMemo)(()=>({id:"postfix",active:!1,show:!!n,render:v=>{var{key:c}=v,b=l(v,["key"]);return(0,a.jsx)("div",Object.assign({},b,{className:i.A.postfix,"data-test-id":"field-postfix","data-disabled":p||void 0,children:n}),c)}}),[p,n])}},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/usePrefix.js"(g,f,e){e.d(f,{M:()=>_});var a=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-runtime.js"),u=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/index.js"),i=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/styles.module.css"),l=function(n,p){var v={};for(var c in n)Object.prototype.hasOwnProperty.call(n,c)&&p.indexOf(c)<0&&(v[c]=n[c]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var b=0,c=Object.getOwnPropertySymbols(n);b<c.length;b++)p.indexOf(c[b])<0&&Object.prototype.propertyIsEnumerable.call(n,c[b])&&(v[c[b]]=n[c[b]]);return v};function _({prefix:n,disabled:p}){return(0,u.useMemo)(()=>({id:"prefix",active:!1,show:!!n,render:v=>{var{key:c}=v,b=l(v,["key"]);return(0,a.jsx)("div",Object.assign({},b,{"data-test-id":"field-prefix",className:i.A.prefix,"data-disabled":p||void 0,children:n}),c)}}),[p,n])}},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/useValueControl.js"(g,f,e){e.d(f,{I:()=>u});var a=e("./node_modules/.pnpm/uncontrollable@8.0.4_react@18.2.0/node_modules/uncontrollable/lib/esm/index.js");function u({value:i,onChange:l,defaultValue:_}){return(0,a.iC)(i,_,n=>{const p=typeof n=="function"?n(i):n;l==null||l(p)})}},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/utils/getValidationState.js"(g,f,e){e.d(f,{t:()=>u});var a=e("./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/constants/allFields.js");function u({validationState:i,error:l}){return l?a.sv.Error:i!=null?i:a.sv.Default}},"./node_modules/.pnpm/@snack-uikit+input-private@4.8.10_react@18.2.0/node_modules/@snack-uikit/input-private/dist/esm/components/InputPrivate/InputPrivate.js"(g,f,e){e.d(f,{K:()=>E});var a=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/jsx-runtime.js"),u=e("./node_modules/.pnpm/classnames@2.5.1/node_modules/classnames/index.js"),i=e.n(u),l=e("./node_modules/.pnpm/react@18.2.0/node_modules/react/index.js"),_=e("./node_modules/.pnpm/@snack-uikit+utils@4.0.2_react@18.2.0/node_modules/@snack-uikit/utils/dist/esm/utils/componentPropsProcessors.js");const n={Text:"text",Password:"password",Number:"number",Tel:"tel",Email:"email",Url:"url"},p={Text:"text",Decimal:"decimal",Numeric:"numeric",Tel:"tel",Search:"search",Email:"email",Url:"url",None:"none"};var v=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"),c=e.n(v),b=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleDomAPI.js"),A=e.n(b),z=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertBySelector.js"),P=e.n(z),S=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"),B=e.n(S),D=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertStyleElement.js"),F=e.n(D),T=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleTagTransform.js"),V=e.n(T),M=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+input-private@4.8.10_react@18.2.0/node_modules/@snack-uikit/input-private/dist/esm/components/InputPrivate/styles.module.css"),j={};j.styleTagTransform=V(),j.setAttributes=B(),j.insert=P().bind(null,"head"),j.domAPI=A(),j.insertStyleElement=F();var G=c()(M.A,j);const N=M.A&&M.A.locals?M.A.locals:void 0;var O=function(y,h){var m={};for(var x in y)Object.prototype.hasOwnProperty.call(y,x)&&h.indexOf(x)<0&&(m[x]=y[x]);if(y!=null&&typeof Object.getOwnPropertySymbols=="function")for(var k=0,x=Object.getOwnPropertySymbols(y);k<x.length;k++)h.indexOf(x[k])<0&&Object.prototype.propertyIsEnumerable.call(y,x[k])&&(m[x[k]]=y[x[k]]);return m};const E=(0,l.forwardRef)((y,h)=>{var{name:m,value:x="",onChange:k,placeholder:L,id:J,className:X,type:Q=n.Text,inputMode:$=p.Text,disabled:R=!1,readonly:W=!1,autoComplete:Z=!1,autoFocus:H=!1,maxLength:Y,min:C,max:ee,step:se,onFocus:te,onBlur:t,onKeyDown:r,onPaste:o,tabIndex:s=0,onClick:d,onMouseDown:w,spellCheck:I,pattern:U}=y,ae=O(y,["name","value","onChange","placeholder","id","className","type","inputMode","disabled","readonly","autoComplete","autoFocus","maxLength","min","max","step","onFocus","onBlur","onKeyDown","onPaste","tabIndex","onClick","onMouseDown","spellCheck","pattern"]);const ne=q=>{k==null||k(q.target.value,q)};let K;switch(Z){case!0:K="on";break;case!1:K="off";break;default:K=Z;break}return(0,a.jsx)("input",Object.assign({name:m,maxLength:Y,id:J,className:i()(X,N.inputPrivate),autoComplete:K,ref:h,value:x,onChange:ne,placeholder:L,type:Q,inputMode:$,disabled:R,readOnly:W,onFocus:te,onBlur:t,onKeyDown:r,onPaste:o,tabIndex:s,onClick:d,onMouseDown:w,min:C,max:ee,step:se,spellCheck:I,title:"",pattern:U,autoFocus:H},(0,_.z7)(ae)))})},"./node_modules/.pnpm/@snack-uikit+input-private@4.8.10_react@18.2.0/node_modules/@snack-uikit/input-private/dist/esm/constants.js"(g,f,e){e.d(f,{Ev:()=>u,SK:()=>a,Vp:()=>i,_h:()=>l});const a={S:"s",M:"m",L:"l"},u={Xs:16,S:24},i={S:"s",M:"m"},l={[a.S]:i.S,[a.M]:i.M,[a.L]:i.M}},"./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/components/FieldDecorator/styles.module.css"(g,f,e){e.d(f,{A:()=>n});var a=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/noSourceMaps.js"),u=e.n(a),i=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/api.js"),l=e.n(i),_=l()(u());_.push([g.id,`.decorator--aDMRB{
  display:flex;
  flex-direction:column;
  flex-grow:1;
  width:100%;
  min-width:0;
}
.decorator--aDMRB[data-size=s]{
  gap:var(--space-fields-decorator-single-gap, 4px);
}
.decorator--aDMRB[data-size=m]{
  gap:var(--space-fields-decorator-single-gap, 4px);
}
.decorator--aDMRB[data-size=l]{
  gap:var(--space-fields-decorator-single-gap, 4px);
}

.header--MQkxH{
  display:flex;
  gap:var(--dimension-050m, 4px);
  box-sizing:border-box;
  color:var(--sys-neutral-text-support, #6d707f);
}
.header--MQkxH[data-size=s]{
  font-family:var(--sans-label-m-font-family, SB Sans Interface);
  font-weight:var(--sans-label-m-font-weight, Semibold);
  line-height:var(--sans-label-m-line-height, 16px);
  font-size:var(--sans-label-m-font-size, 12px);
  letter-spacing:var(--sans-label-m-letter-spacing, 0px);
  paragraph-spacing:var(--sans-label-m-paragraph-spacing, 6.6px);
}
.header--MQkxH[data-size=s] .caption--ELS0s{
  font-family:var(--sans-body-s-font-family, SB Sans Interface);
  font-weight:var(--sans-body-s-font-weight, Regular);
  line-height:var(--sans-body-s-line-height, 16px);
  font-size:var(--sans-body-s-font-size, 12px);
  letter-spacing:var(--sans-body-s-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-s-paragraph-spacing, 6.6px);
  margin-left:auto;
  color:var(--sys-neutral-text-light, #8b8e9b);
}
.header--MQkxH[data-size=m]{
  font-family:var(--sans-label-l-font-family, SB Sans Interface);
  font-weight:var(--sans-label-l-font-weight, Semibold);
  line-height:var(--sans-label-l-line-height, 20px);
  font-size:var(--sans-label-l-font-size, 14px);
  letter-spacing:var(--sans-label-l-letter-spacing, 0px);
  paragraph-spacing:var(--sans-label-l-paragraph-spacing, 7.7px);
}
.header--MQkxH[data-size=m] .caption--ELS0s{
  font-family:var(--sans-body-m-font-family, SB Sans Interface);
  font-weight:var(--sans-body-m-font-weight, Regular);
  line-height:var(--sans-body-m-line-height, 20px);
  font-size:var(--sans-body-m-font-size, 14px);
  letter-spacing:var(--sans-body-m-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-m-paragraph-spacing, 7.7px);
  margin-left:auto;
  color:var(--sys-neutral-text-light, #8b8e9b);
}
.header--MQkxH[data-size=l]{
  font-family:var(--sans-label-l-font-family, SB Sans Interface);
  font-weight:var(--sans-label-l-font-weight, Semibold);
  line-height:var(--sans-label-l-line-height, 20px);
  font-size:var(--sans-label-l-font-size, 14px);
  letter-spacing:var(--sans-label-l-letter-spacing, 0px);
  paragraph-spacing:var(--sans-label-l-paragraph-spacing, 7.7px);
}
.header--MQkxH[data-size=l] .caption--ELS0s{
  font-family:var(--sans-body-m-font-family, SB Sans Interface);
  font-weight:var(--sans-body-m-font-weight, Regular);
  line-height:var(--sans-body-m-line-height, 20px);
  font-size:var(--sans-body-m-font-size, 14px);
  letter-spacing:var(--sans-body-m-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-m-paragraph-spacing, 7.7px);
  margin-left:auto;
  color:var(--sys-neutral-text-light, #8b8e9b);
}

.labelLayout--qwmTu{
  gap:var(--space-fields-label-gap, 2px);
  display:inline-flex;
  align-items:center;
  color:var(--sys-neutral-text-light, #8b8e9b);
}

.label--LpEel{
  display:grid;
  color:var(--sys-neutral-text-support, #6d707f);
}

.required--ysODm{
  color:var(--sys-neutral-text-support, #6d707f);
}

.footer--b09d7{
  gap:var(--space-fields-hint-container-gap, 16px);
  display:flex;
  justify-content:space-between;
  box-sizing:border-box;
}
.footer--b09d7[data-size=s]{
  font-family:var(--sans-body-s-font-family, SB Sans Interface);
  font-weight:var(--sans-body-s-font-weight, Regular);
  line-height:var(--sans-body-s-line-height, 16px);
  font-size:var(--sans-body-s-font-size, 12px);
  letter-spacing:var(--sans-body-s-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-s-paragraph-spacing, 6.6px);
}
.footer--b09d7[data-size=m]{
  font-family:var(--sans-body-m-font-family, SB Sans Interface);
  font-weight:var(--sans-body-m-font-weight, Regular);
  line-height:var(--sans-body-m-line-height, 20px);
  font-size:var(--sans-body-m-font-size, 14px);
  letter-spacing:var(--sans-body-m-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-m-paragraph-spacing, 7.7px);
}
.footer--b09d7[data-size=l]{
  font-family:var(--sans-body-m-font-family, SB Sans Interface);
  font-weight:var(--sans-body-m-font-weight, Regular);
  line-height:var(--sans-body-m-line-height, 20px);
  font-size:var(--sans-body-m-font-size, 14px);
  letter-spacing:var(--sans-body-m-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-m-paragraph-spacing, 7.7px);
}
.footer--b09d7[data-reverse]{
  justify-content:flex-end;
}

.hintLayout--ABjTF{
  gap:var(--space-fields-hint-gap, 2px);
  display:inline-flex;
  align-items:flex-start;
}

.hintIconContainer--rrhBy{
  display:flex;
  flex-shrink:0;
  align-items:center;
  justify-content:center;
}
.hintIconContainer--rrhBy[data-size=s]{
  width:var(--size-fields-hint-icon-container-s, 16px);
  height:var(--size-fields-hint-icon-container-s, 16px);
}
.hintIconContainer--rrhBy[data-size=m]{
  width:var(--size-fields-hint-icon-container-m, 20px);
  height:var(--size-fields-hint-icon-container-m, 20px);
}
.hintIconContainer--rrhBy[data-size=l]{
  width:var(--size-fields-hint-icon-container-m, 20px);
  height:var(--size-fields-hint-icon-container-m, 20px);
}

.hint--UgEVL{
  display:grid;
  flex-grow:1;
  word-break:break-word;
}
.hint--UgEVL[data-validation=default]{
  color:var(--sys-neutral-text-light, #8b8e9b);
}
.hint--UgEVL[data-validation=error]{
  color:var(--sys-red-text-main, #7a2d2d);
}
.hint--UgEVL[data-validation=warning]{
  color:var(--sys-yellow-text-main, #815f19);
}
.hint--UgEVL[data-validation=success]{
  color:var(--sys-green-text-main, #3d6035);
}

.icon--JM9Ui{
  flex-shrink:0;
  box-sizing:content-box;
  color:var(--sys-neutral-text-light, #8b8e9b);
}

.hintIcon--c7wTy{
  flex-shrink:0;
  box-sizing:content-box;
}
.hintIcon--c7wTy[data-validation=default]{
  color:var(--sys-neutral-accent-default, #787b8a);
}
.hintIcon--c7wTy[data-validation=error]{
  color:var(--sys-red-accent-default, #cb3f3e);
}
.hintIcon--c7wTy[data-validation=warning]{
  color:var(--sys-yellow-accent-default, #e2b134);
}
.hintIcon--c7wTy[data-validation=success]{
  color:var(--sys-green-accent-default, #57b762);
}

.counterLimit--xBIbK > span[data-validation=default]{
  color:var(--sys-neutral-text-light, #8b8e9b);
}
.counterLimit--xBIbK > span[data-limit-exceeded], .counterLimit--xBIbK > span[data-validation=error]{
  color:var(--sys-red-text-light, #e7756a);
}
.counterLimit--xBIbK > span[data-validation=warning]{
  color:var(--sys-yellow-text-light, #d3a736);
}
.counterLimit--xBIbK > span[data-validation=success]{
  color:var(--sys-green-text-light, #69b56f);
}

.counterCurrentValue--Yb698[data-limit-exceeded][data-validation=default]{
  color:var(--sys-neutral-text-main, #41424e);
}
.counterCurrentValue--Yb698[data-limit-exceeded][data-validation=error]{
  color:var(--sys-red-text-main, #7a2d2d);
}
.counterCurrentValue--Yb698[data-limit-exceeded][data-validation=warning]{
  color:var(--sys-yellow-text-main, #815f19);
}
.counterCurrentValue--Yb698[data-limit-exceeded][data-validation=success]{
  color:var(--sys-green-text-light, #69b56f);
}

.labelTooltipTrigger--Gq9ZP{
  cursor:pointer;
  display:flex;
  align-items:center;
  height:100%;
}`,""]),_.locals={decorator:"decorator--aDMRB",header:"header--MQkxH",caption:"caption--ELS0s",labelLayout:"labelLayout--qwmTu",label:"label--LpEel",required:"required--ysODm",footer:"footer--b09d7",hintLayout:"hintLayout--ABjTF",hintIconContainer:"hintIconContainer--rrhBy",hint:"hint--UgEVL",icon:"icon--JM9Ui",hintIcon:"hintIcon--c7wTy",counterLimit:"counterLimit--xBIbK",counterCurrentValue:"counterCurrentValue--Yb698",labelTooltipTrigger:"labelTooltipTrigger--Gq9ZP"};const n=_},"./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/helperComponents/FieldContainerPrivate/styles.module.css"(g,f,e){e.d(f,{A:()=>n});var a=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/noSourceMaps.js"),u=e.n(a),i=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/api.js"),l=e.n(i),_=l()(u());_.push([g.id,`.container--SOVVd[data-validation=default]{
  background-color:var(--sys-neutral-background1-level, #fdfdfd);
  border-color:var(--sys-neutral-decor-default, #dde0ea);
}
.container--SOVVd[data-validation=default]:hover{
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-primary-decor-hovered, #b3deca);
}
.container--SOVVd[data-validation=default]:not([data-readonly]):not([data-disable-focus]):focus-within:not([data-disabled]), .container--SOVVd[data-validation=default]:not([data-readonly]):not([data-disable-focus])[data-focused]:not([data-disabled]){
  outline-width:var(--border-state-focus-m-border-width, 3px);
  outline-style:var(--border-state-focus-m-border-style, solid);
  outline-color:var(--border-state-focus-m-border-color, );
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-primary-accent-default, #389f74);
  outline-color:var(--sys-primary-decor-activated, #99d7ba);
}
.container--SOVVd[data-validation=error]{
  background-color:var(--sys-red-background1-level, #fef6f3);
  border-color:var(--sys-red-decor-default, #fdd6cd);
}
.container--SOVVd[data-validation=error]:hover{
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-red-decor-hovered, #fac1b3);
}
.container--SOVVd[data-validation=error]:not([data-readonly]):not([data-disable-focus]):focus-within:not([data-disabled]), .container--SOVVd[data-validation=error]:not([data-readonly]):not([data-disable-focus])[data-focused]:not([data-disabled]){
  outline-width:var(--border-state-focus-m-border-width, 3px);
  outline-style:var(--border-state-focus-m-border-style, solid);
  outline-color:var(--border-state-focus-m-border-color, );
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-red-accent-default, #cb3f3e);
  outline-color:var(--sys-red-decor-activated, #fbab99);
}
.container--SOVVd[data-validation=warning]{
  background-color:var(--sys-yellow-background1-level, #fcfbef);
  border-color:var(--sys-yellow-decor-default, #f0dfb1);
}
.container--SOVVd[data-validation=warning]:hover{
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-yellow-decor-hovered, #ead49a);
}
.container--SOVVd[data-validation=warning]:not([data-readonly]):not([data-disable-focus]):focus-within:not([data-disabled]), .container--SOVVd[data-validation=warning]:not([data-readonly]):not([data-disable-focus])[data-focused]:not([data-disabled]){
  outline-width:var(--border-state-focus-m-border-width, 3px);
  outline-style:var(--border-state-focus-m-border-style, solid);
  outline-color:var(--border-state-focus-m-border-color, );
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-yellow-accent-default, #e2b134);
  outline-color:var(--sys-yellow-decor-activated, #e6c878);
}
.container--SOVVd[data-validation=success]{
  background-color:var(--sys-green-background1-level, #f6fdf3);
  border-color:var(--sys-green-decor-default, #d2ead0);
}
.container--SOVVd[data-validation=success]:hover{
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-green-decor-hovered, #c0e1ba);
}
.container--SOVVd[data-validation=success]:not([data-readonly]):not([data-disable-focus]):focus-within:not([data-disabled]), .container--SOVVd[data-validation=success]:not([data-readonly]):not([data-disable-focus])[data-focused]:not([data-disabled]){
  outline-width:var(--border-state-focus-m-border-width, 3px);
  outline-style:var(--border-state-focus-m-border-style, solid);
  outline-color:var(--border-state-focus-m-border-color, );
  background-color:var(--sys-neutral-background2-level, #ffffff);
  border-color:var(--sys-green-accent-default, #57b762);
  outline-color:var(--sys-green-decor-activated, #a8d1a2);
}
.container--SOVVd{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:space-between;
  box-sizing:border-box;
  border-style:solid;
}
.container--SOVVd[data-size=s]{
  border-radius:var(--radius-fields-s, 4px);
  border-width:var(--border-width-fields-single, 1px);
}
.container--SOVVd[data-size=s],
.container--SOVVd[data-size=s] input,
.container--SOVVd[data-size=s] select,
.container--SOVVd[data-size=s] textarea,
.container--SOVVd[data-size=s] span{
  font-family:var(--sans-body-s-font-family, SB Sans Interface);
  font-weight:var(--sans-body-s-font-weight, Regular);
  line-height:var(--sans-body-s-line-height, 16px);
  font-size:var(--sans-body-s-font-size, 12px);
  letter-spacing:var(--sans-body-s-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-s-paragraph-spacing, 6.6px);
}
.container--SOVVd[data-size=s][data-variant=single-line-container]{
  border-radius:var(--radius-fields-s, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-s-left, 7px);
  gap:var(--space-fields-single-line-container-s-gap, 4px);
  padding-right:var(--space-fields-single-line-container-s-right, 7px);
  height:var(--size-fields-s, 32px);
}
.container--SOVVd[data-size=s][data-variant=single-line-container-button-before]{
  border-radius:var(--radius-fields-s, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-s-button, 0px);
  gap:var(--space-fields-single-line-container-s-gap, 4px);
  padding-right:var(--space-fields-single-line-container-s-right, 7px);
  height:var(--size-fields-s, 32px);
}
.container--SOVVd[data-size=s][data-variant=single-line-container-button-after]{
  border-radius:var(--radius-fields-s, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-s-left, 7px);
  gap:var(--space-fields-single-line-container-s-gap, 4px);
  padding-right:var(--space-fields-single-line-container-s-button, 0px);
  height:var(--size-fields-s, 32px);
}
.container--SOVVd[data-size=s][data-variant=multi-line-container]{
  border-radius:var(--radius-fields-s, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-top:var(--space-fields-multi-line-container-s-top, 7px);
  padding-bottom:var(--space-fields-multi-line-container-s-bottom, 2px);
  padding-left:var(--space-fields-multi-line-container-s-left, 7px);
  padding-right:var(--space-fields-multi-line-container-s-right, 2px);
}
.container--SOVVd[data-size=m]{
  border-radius:var(--radius-fields-m, 4px);
  border-width:var(--border-width-fields-single, 1px);
}
.container--SOVVd[data-size=m],
.container--SOVVd[data-size=m] input,
.container--SOVVd[data-size=m] select,
.container--SOVVd[data-size=m] textarea,
.container--SOVVd[data-size=m] span{
  font-family:var(--sans-body-m-font-family, SB Sans Interface);
  font-weight:var(--sans-body-m-font-weight, Regular);
  line-height:var(--sans-body-m-line-height, 20px);
  font-size:var(--sans-body-m-font-size, 14px);
  letter-spacing:var(--sans-body-m-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-m-paragraph-spacing, 7.7px);
}
.container--SOVVd[data-size=m][data-variant=single-line-container]{
  border-radius:var(--radius-fields-m, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-m-left, 9px);
  gap:var(--space-fields-single-line-container-m-gap, 4px);
  padding-right:var(--space-fields-single-line-container-m-right, 9px);
  height:var(--size-fields-m, 40px);
}
.container--SOVVd[data-size=m][data-variant=single-line-container-button-before]{
  border-radius:var(--radius-fields-m, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-m-button, 0px);
  gap:var(--space-fields-single-line-container-m-gap, 4px);
  padding-right:var(--space-fields-single-line-container-m-right, 9px);
  height:var(--size-fields-m, 40px);
}
.container--SOVVd[data-size=m][data-variant=single-line-container-button-after]{
  border-radius:var(--radius-fields-m, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-m-left, 9px);
  gap:var(--space-fields-single-line-container-m-gap, 4px);
  padding-right:var(--space-fields-single-line-container-m-button, 0px);
  height:var(--size-fields-m, 40px);
}
.container--SOVVd[data-size=m][data-variant=multi-line-container]{
  border-radius:var(--radius-fields-m, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-top:var(--space-fields-multi-line-container-m-top, 9px);
  padding-bottom:var(--space-fields-multi-line-container-m-bottom, 2px);
  padding-left:var(--space-fields-multi-line-container-m-left, 9px);
  padding-right:var(--space-fields-multi-line-container-m-right, 2px);
}
.container--SOVVd[data-size=l]{
  border-radius:var(--radius-fields-l, 4px);
  border-width:var(--border-width-fields-single, 1px);
}
.container--SOVVd[data-size=l],
.container--SOVVd[data-size=l] input,
.container--SOVVd[data-size=l] select,
.container--SOVVd[data-size=l] textarea,
.container--SOVVd[data-size=l] span{
  font-family:var(--sans-body-l-font-family, SB Sans Interface);
  font-weight:var(--sans-body-l-font-weight, Regular);
  line-height:var(--sans-body-l-line-height, 24px);
  font-size:var(--sans-body-l-font-size, 16px);
  letter-spacing:var(--sans-body-l-letter-spacing, 0.1px);
  paragraph-spacing:var(--sans-body-l-paragraph-spacing, 8.8px);
}
.container--SOVVd[data-size=l][data-variant=single-line-container]{
  border-radius:var(--radius-fields-l, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-l-left, 11px);
  gap:var(--space-fields-single-line-container-l-gap, 8px);
  padding-right:var(--space-fields-single-line-container-l-right, 11px);
  height:var(--size-fields-l, 48px);
}
.container--SOVVd[data-size=l][data-variant=single-line-container-button-before]{
  border-radius:var(--radius-fields-l, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-l-button, 0px);
  gap:var(--space-fields-single-line-container-l-gap, 8px);
  padding-right:var(--space-fields-single-line-container-l-right, 11px);
  height:var(--size-fields-l, 48px);
}
.container--SOVVd[data-size=l][data-variant=single-line-container-button-after]{
  border-radius:var(--radius-fields-l, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-left:var(--space-fields-single-line-container-l-left, 11px);
  gap:var(--space-fields-single-line-container-l-gap, 8px);
  padding-right:var(--space-fields-single-line-container-l-button, 0px);
  height:var(--size-fields-l, 48px);
}
.container--SOVVd[data-size=l][data-variant=multi-line-container]{
  border-radius:var(--radius-fields-l, 4px);
  border-width:var(--border-width-fields-single, 1px);
  padding-top:var(--space-fields-multi-line-container-l-top, 11px);
  padding-bottom:var(--space-fields-multi-line-container-l-bottom, 2px);
  padding-left:var(--space-fields-multi-line-container-l-left, 11px);
  padding-right:var(--space-fields-multi-line-container-l-right, 2px);
}
.container--SOVVd[data-selectable],
.container--SOVVd[data-selectable] input,
.container--SOVVd[data-selectable] select,
.container--SOVVd[data-selectable] textarea,
.container--SOVVd[data-selectable] span{
  cursor:pointer;
}
.container--SOVVd[data-readonly],
.container--SOVVd[data-readonly] input,
.container--SOVVd[data-readonly] select,
.container--SOVVd[data-readonly] textarea,
.container--SOVVd[data-readonly] span{
  cursor:default;
}
.container--SOVVd[data-readonly], .container--SOVVd[data-readonly]:hover{
  background-color:var(--sys-neutral-decor-disabled, #e6e8ef);
  border-color:var(--sys-neutral-decor-disabled, #e6e8ef);
}
.container--SOVVd[data-readonly]:not([data-disable-focus]):focus-within, .container--SOVVd[data-readonly]:not([data-disable-focus])[data-focused]{
  outline-width:var(--border-state-focus-m-border-width, 3px);
  outline-style:var(--border-state-focus-m-border-style, solid);
  outline-color:var(--border-state-focus-m-border-color, );
  background-color:var(--sys-neutral-decor-disabled, #e6e8ef);
  border-color:var(--sys-neutral-decor-disabled, #e6e8ef);
  outline:none;
}
.container--SOVVd[data-disabled],
.container--SOVVd[data-disabled] input,
.container--SOVVd[data-disabled] select,
.container--SOVVd[data-disabled] textarea,
.container--SOVVd[data-disabled] span{
  cursor:not-allowed;
  background-color:var(--sys-neutral-background, #eeeff3);
}
.container--SOVVd[data-disabled], .container--SOVVd[data-disabled]:focus-within, .container--SOVVd[data-disabled][data-focused], .container--SOVVd[data-disabled]:hover{
  background-color:var(--sys-neutral-background, #eeeff3);
  border-color:var(--sys-neutral-decor-disabled, #e6e8ef);
  outline:none;
}

.prefix--yCzZI{
  color:var(--sys-neutral-text-disabled, #aaaebd);
}

[data-size=s] .prefix--yCzZI, [data-size=s] .postfix--g01Zk{
  display:inline-flex;
  flex-shrink:0;
  gap:var(--space-fields-single-line-container-s-gap, 4px);
  align-items:center;
}

[data-size=m] .prefix--yCzZI, [data-size=m] .postfix--g01Zk{
  display:inline-flex;
  flex-shrink:0;
  gap:var(--space-fields-single-line-container-m-gap, 4px);
  align-items:center;
}

[data-size=l] .prefix--yCzZI, [data-size=l] .postfix--g01Zk{
  display:inline-flex;
  flex-shrink:0;
  gap:var(--space-fields-single-line-container-l-gap, 8px);
  align-items:center;
}`,""]),_.locals={container:"container--SOVVd",prefix:"prefix--yCzZI",postfix:"postfix--g01Zk"};const n=_},"./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/styles.module.css"(g,f,e){e.d(f,{A:()=>n});var a=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/noSourceMaps.js"),u=e.n(a),i=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/api.js"),l=e.n(i),_=l()(u());_.push([g.id,`.prefix--AWR7t{
  color:var(--sys-neutral-text-support, #6d707f);
}
.prefix--AWR7t[data-disabled]{
  opacity:var(--opacity-a056, 0.56);
}

.postfix--wnxR6{
  color:var(--sys-neutral-text-support, #6d707f);
}
.postfix--wnxR6[data-disabled]{
  opacity:var(--opacity-a056, 0.56);
}`,""]),_.locals={prefix:"prefix--AWR7t",postfix:"postfix--wnxR6"};const n=_},"./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+input-private@4.8.10_react@18.2.0/node_modules/@snack-uikit/input-private/dist/esm/components/InputPrivate/styles.module.css"(g,f,e){e.d(f,{A:()=>n});var a=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/noSourceMaps.js"),u=e.n(a),i=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/runtime/api.js"),l=e.n(i),_=l()(u());_.push([g.id,`.inputPrivate--nLeX6{
  box-sizing:border-box;
  width:100%;
  max-width:100%;
  margin:0;
  padding:0;
  color:var(--sys-neutral-text-main, #41424e);
  text-overflow:ellipsis;
  background-color:transparent;
  border:none;
  border-radius:0;
  outline:0;
}
.inputPrivate--nLeX6::-moz-placeholder{
  color:var(--sys-neutral-text-disabled, #aaaebd);
}
.inputPrivate--nLeX6::placeholder{
  color:var(--sys-neutral-text-disabled, #aaaebd);
}
.inputPrivate--nLeX6:-moz-read-only{
  color:var(--sys-neutral-text-support, #6d707f);
}
.inputPrivate--nLeX6:read-only{
  color:var(--sys-neutral-text-support, #6d707f);
}
.inputPrivate--nLeX6:-moz-placeholder-shown{
  text-overflow:ellipsis;
}
.inputPrivate--nLeX6:placeholder-shown{
  text-overflow:ellipsis;
}
.inputPrivate--nLeX6[disabled]{
  color:var(--sys-neutral-text-disabled, #aaaebd);
}
.inputPrivate--nLeX6[type=number]{
  -moz-appearance:textfield;
}
.inputPrivate--nLeX6[type=number]::-webkit-outer-spin-button, .inputPrivate--nLeX6[type=number]::-webkit-inner-spin-button{
  margin:0;
  -webkit-appearance:none;
}`,""]),_.locals={inputPrivate:"inputPrivate--nLeX6"};const n=_},"./node_modules/.pnpm/merge-refs@1.3.0_@types+react@18.2.79/node_modules/merge-refs/dist/esm/index.js"(g,f,e){e.d(f,{A:()=>a});function a(){for(var u=[],i=0;i<arguments.length;i++)u[i]=arguments[i];var l=u.filter(Boolean);if(l.length<=1){var _=l[0];return _||null}return function(p){l.forEach(function(v){typeof v=="function"?v(p):v&&(v.current=p)})}}},"./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/styles.module.css"(g,f,e){e.d(f,{A:()=>D});var a=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"),u=e.n(a),i=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleDomAPI.js"),l=e.n(i),_=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertBySelector.js"),n=e.n(_),p=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"),v=e.n(p),c=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/insertStyleElement.js"),b=e.n(c),A=e("./node_modules/.pnpm/style-loader@3.3.4_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/style-loader/dist/runtime/styleTagTransform.js"),z=e.n(A),P=e("./node_modules/.pnpm/css-loader@6.11.0_webpack@5.107.1_esbuild@0.25.12_postcss@8.5.15_/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[13].use[1]!./node_modules/.pnpm/@snack-uikit+fields@0.57.4_@snack-uikit+locale@1.0.1_@types+react@18.2.79_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/@snack-uikit/fields/dist/esm/hooks/styles.module.css"),S={};S.styleTagTransform=z(),S.setAttributes=v(),S.insert=n().bind(null,"head"),S.domAPI=l(),S.insertStyleElement=b();var B=u()(P.A,S);const D=P.A&&P.A.locals?P.A.locals:void 0}}]);})();
