import{j as e}from"./jsx-runtime-BTJTZTIL.js";import{c as i}from"./index-CXM-PPQz.js";import{r as j}from"./index-CJ_LmFaV.js";import{c as m,a as h,b as f,s as t}from"./styles.module-CcABn2YF.js";import{c as s,t as l}from"./helpers-Dpd5xKz4.js";import{B as p}from"./ButtonFilled-Cb3AwSNl.js";import"./index-ChsGqxH_.js";import"./_commonjsHelpers-D6-XlEtG.js";import"./index-D8ciwPN-.js";import"./index-BRq5TIsn.js";import"./index-Chjiymov.js";import"./index-JZGyZbA2.js";import"./index-DHAmGKAZ.js";import"./ProgressBar-CNltTGkY.js";import"./componentPropsProcessors-UJEZy8aQ.js";import"./index-Dn6vuaYJ.js";import"./index-CAfvFIBF.js";import"./index-DbF-M2Rm.js";import"./TruncateString-DTsrXeIA.js";import"./lodash-DyrGR4_s.js";import"./useIsomorphicLayoutEffect-BAXQmlEq.js";import"./isBrowser-C2N6XvuH.js";import"./Tooltip-CIQH_kjM.js";import"./PopoverPrivate-BddReH9N.js";import"./Link-CZXcPsEZ.js";import"./index-DreyRvUE.js";import"./LocaleProvider-7fZm_0X9.js";import"./List-B3MfJkeM.js";import"./index-B7wZyJkK.js";import"./hooks-BWTWE4lQ.js";import"./useValueControl-CNLw7ht-.js";import"./Checkbox-DihP0hbw.js";import"./constants-BObEONKm.js";import"./TogglePrivate-D_Ey2AsU.js";import"./index-w0WAZL2A.js";import"./index-Y3TRpJ-L.js";import"./Switch-04sXLTbn.js";import"./Dropdown-bbIOHqkY.js";import"./index-C3mvkShn.js";import"./index-CXJdfWGn.js";import"./index-BB1mDhz0.js";import"./IconPredefined-BFl5DzK0.js";import"./Typography-D9qYgyu5.js";import"./ButtonTonal-BEVecaNu.js";import"./utils-BJLbhfqE.js";import"./Counter-B1ZrBHB5.js";import"./Sun-BMXO82GS.js";import"./constants-BAH7I9kc.js";import"./Divider-Damo9_Fl.js";import"./Scroll-Dm8myf0Z.js";import"./Spinner-kGs9Wy83.js";import"./ButtonFunction-ChtoUtPG.js";import"./useButtonNavigation-Cs0_Bb-S.js";import"./useClearButton-BEL2fHk4.js";import"./constants-9uwKbtvo.js";import"./InputPrivate-Ci1U8RCe.js";const v={Neutral:"neutral",Success:"success",Error:"error",Warning:"warning"},Ce={title:"Components/Toaster/Toast UserAction",component:s},r=i(t.cell,t.headerCell),N=Object.values(v);function k({...x}){const{appearance:u="neutral",...a}=x;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:t.wrapper,children:[e.jsx(p,{label:"Open toast controlled","data-test-id":"toast-trigger",onClick:()=>l.userAction[u](a)}),e.jsx(p,{label:"Dismiss Toasters","data-test-id":"dismiss-toast",onClick:()=>l.userAction.dismiss()})]}),e.jsxs("div",{className:t.table,style:{gridTemplateColumns:"repeat(3, 1fr)"},children:[e.jsx("div",{className:r,style:{gridRow:"1/3"}}),e.jsx("div",{className:r,style:{gridColumn:"2/4"},children:"Appearance"}),e.jsx("div",{className:r,children:"Label Only"}),e.jsx("div",{className:r,children:"With icon"}),N.map(o=>e.jsxs(j.Fragment,{children:[e.jsx("div",{className:r,children:o}),e.jsx("div",{className:i(t.cell),children:e.jsx(s,{...a,appearance:o,"data-test-id":"",link:void 0,loading:!1})}),e.jsx("div",{className:i(t.cell),children:e.jsx(s,{...a,appearance:o,"data-test-id":"",loading:!1})})]},o)),e.jsx("div",{className:r,children:"Loading"}),e.jsx("div",{className:i(t.cell),children:e.jsx(s,{...a,"data-test-id":"",link:void 0,loading:!0})}),e.jsx("div",{className:i(t.cell),children:e.jsx(s,{...a,"data-test-id":"",loading:!0})})]})]})}const n={render:k,args:{appearance:"neutral",loading:!1,label:"Label",link:{text:"Link text",href:"#"}},parameters:{readme:{sidebar:[`Latest version: ${m.version}`,h,f]},packageName:m.name,design:{name:"Figma",type:"figma",url:"https://www.figma.com/file/jtGxAPvFJOMir7V0eQFukN/Snack-UI-Kit-1.1.0?node-id=41%3A197658&mode=design"}}};var c,d,g;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: Template,
  args: {
    appearance: 'neutral',
    loading: false,
    label: 'Label',
    link: {
      text: 'Link text',
      href: '#'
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
      url: 'https://www.figma.com/file/jtGxAPvFJOMir7V0eQFukN/Snack-UI-Kit-1.1.0?node-id=41%3A197658&mode=design'
    }
  }
}`,...(g=(d=n.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{Ce as default,n as toastUserAction};
