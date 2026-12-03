import{j as t}from"./jsx-runtime-BTJTZTIL.js";import{c as g}from"./index-CXM-PPQz.js";import{r as f}from"./index-CJ_LmFaV.js";import{c as a,a as k,b as C,s as e}from"./styles.module-CcABn2YF.js";import{T as h,t as m,a as T}from"./helpers-Dpd5xKz4.js";import{B as p}from"./ButtonFilled-Cb3AwSNl.js";import"./index-ChsGqxH_.js";import"./_commonjsHelpers-D6-XlEtG.js";import"./index-D8ciwPN-.js";import"./index-BRq5TIsn.js";import"./index-Chjiymov.js";import"./index-JZGyZbA2.js";import"./index-DHAmGKAZ.js";import"./ProgressBar-CNltTGkY.js";import"./componentPropsProcessors-UJEZy8aQ.js";import"./index-Dn6vuaYJ.js";import"./index-CAfvFIBF.js";import"./index-DbF-M2Rm.js";import"./TruncateString-DTsrXeIA.js";import"./lodash-DyrGR4_s.js";import"./useIsomorphicLayoutEffect-BAXQmlEq.js";import"./isBrowser-C2N6XvuH.js";import"./Tooltip-CIQH_kjM.js";import"./PopoverPrivate-BddReH9N.js";import"./Link-CZXcPsEZ.js";import"./index-DreyRvUE.js";import"./LocaleProvider-7fZm_0X9.js";import"./List-B3MfJkeM.js";import"./index-B7wZyJkK.js";import"./hooks-BWTWE4lQ.js";import"./useValueControl-CNLw7ht-.js";import"./Checkbox-DihP0hbw.js";import"./constants-BObEONKm.js";import"./TogglePrivate-D_Ey2AsU.js";import"./index-w0WAZL2A.js";import"./index-Y3TRpJ-L.js";import"./Switch-04sXLTbn.js";import"./Dropdown-bbIOHqkY.js";import"./index-C3mvkShn.js";import"./index-CXJdfWGn.js";import"./index-BB1mDhz0.js";import"./IconPredefined-BFl5DzK0.js";import"./Typography-D9qYgyu5.js";import"./ButtonTonal-BEVecaNu.js";import"./utils-BJLbhfqE.js";import"./Counter-B1ZrBHB5.js";import"./Sun-BMXO82GS.js";import"./constants-BAH7I9kc.js";import"./Divider-Damo9_Fl.js";import"./Scroll-Dm8myf0Z.js";import"./Spinner-kGs9Wy83.js";import"./ButtonFunction-ChtoUtPG.js";import"./useButtonNavigation-Cs0_Bb-S.js";import"./useClearButton-BEL2fHk4.js";import"./constants-9uwKbtvo.js";import"./InputPrivate-Ci1U8RCe.js";const Et={title:"Components/Toaster/Toast SystemEvent",component:h},i=g(e.cell,e.headerCell),j=Object.values(T),c=[{label:"Primary",onClick:()=>{}},{label:"Secondary",onClick:()=>{}}];function w({...v}){const{appearance:x="neutral",showAction:n,...s}=v;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:e.wrapper,children:[t.jsx(p,{label:"Open toast controlled","data-test-id":"toast-trigger",onClick:()=>m.systemEvent[x]({action:n?c:void 0,...s})}),t.jsx(p,{label:"Dismiss Toasters","data-test-id":"toast-dismiss",onClick:()=>m.systemEvent.dismiss()})]}),t.jsxs("div",{className:e.table,style:{"--columns":2},children:[t.jsx("div",{className:i}),t.jsx("div",{className:i,children:"Appearance"}),j.map(r=>t.jsxs(f.Fragment,{children:[t.jsx("div",{className:i,children:r}),t.jsx("div",{className:g(e.cell,e.toastContainer),children:t.jsx(h,{...s,appearance:r,className:e.systemEvent,"data-test-id":"",action:n?c:void 0})})]},r))]})]})}const o={render:w,args:{appearance:"neutral",title:"Title truncate two line",description:"Description truncate four line",progressBar:!0,closable:!0,link:{text:"Link text",href:"#"},onCloseClick:void 0,showAction:!0},argTypes:{showAction:{name:"[story] show action buttons"}},parameters:{readme:{sidebar:[`Latest version: ${a.version}`,k,C]},packageName:a.name,design:{name:"Figma",type:"figma",url:"https://www.figma.com/file/jtGxAPvFJOMir7V0eQFukN/Snack-UI-Kit-1.1.0?node-id=41%3A196736&mode=design"}}};var l,d,u;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: Template,
  args: {
    appearance: 'neutral',
    title: 'Title truncate two line',
    description: 'Description truncate four line',
    progressBar: true,
    closable: true,
    link: {
      text: 'Link text',
      href: '#'
    },
    onCloseClick: undefined,
    showAction: true
  },
  argTypes: {
    showAction: {
      name: '[story] show action buttons'
    }
  },
  parameters: {
    readme: {
      sidebar: [\`Latest version: \${componentPackage.version}\`, componentReadme, componentChangelog]
    },
    packageName: componentPackage.name,
    design: {
      name: 'Figma',
      type: 'figma',
      url: 'https://www.figma.com/file/jtGxAPvFJOMir7V0eQFukN/Snack-UI-Kit-1.1.0?node-id=41%3A196736&mode=design'
    }
  }
}`,...(u=(d=o.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{Et as default,o as toastSystemEvent};
