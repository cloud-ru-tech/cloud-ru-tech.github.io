import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BcdEFcws.js";import{t as r}from"./jsx-runtime-DKU1u6-r.js";import{t as i}from"./classnames-DDqKSqV6.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{a={display:`display`,headline:`headline`,title:`title`,label:`label`,body:`body`},o={s:`s`,m:`m`,l:`l`},s={regular:`regular`,thin:`thin`,mono:`mono`},c=a.body,l=o.m,u=s.regular})))()}var f,p;function m(){return(m=e((()=>{f=`_typography_1wwce_4`,p={typography:f}})))()}function h(e){switch(e){case a.display:case a.headline:return`h1`;case a.title:return`h2`;case a.label:return`span`;case a.body:default:return`p`}}var g,_,v,y;function b(){return(b=e((()=>{g=t(i(),1),_=n(),d(),m(),v=r(),y=(0,_.forwardRef)(({children:e,variant:t=c,size:n=l,weight:r=u,as:i,className:a,...o},s)=>{let d=i||h(t);return(0,v.jsx)(d,{ref:s,className:(0,g.default)(p.typography,a),"data-variant":t,"data-size":n,"data-weight":r,...o,children:e})}),y.displayName=`Typography`;try{y.displayName=`Typography`,y.__docgenInfo={description:`Typography компонент

Компонент типографики, использующий стили из`,displayName:`Typography`,filePath:`/builds/sbercloud-ui/tokens-design-system/variables/storybook/packages/typography/src/Typography.tsx`,methods:[],props:{"data-test-id":{defaultValue:null,declarations:[{fileName:`storybook/packages/utils/src/utils/componentPropsProcessors.ts`,name:`TypeLiteral`}],description:`Идентификатор для поиска элемента в автотестах.`,name:`data-test-id`,required:!0,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`},{fileName:`storybook/node_modules/.pnpm/@types+react@18.3.28/node_modules/@types/react/index.d.ts`,name:`DOMAttributes`}],description:`Дочерние элементы`,name:`children`,required:!1,tags:{},type:{name:`ReactNode`}},variant:{defaultValue:{value:`VARIANT.body`},declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`}],description:`Вариант типографики`,name:`variant`,required:!1,tags:{},type:{name:`enum`,raw:`TypographyVariant`,value:[{value:`"body"`},{value:`"label"`},{value:`"title"`},{value:`"display"`},{value:`"headline"`}]}},size:{defaultValue:{value:`SIZE.m`},declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`}],description:`Размер типографики`,name:`size`,required:!1,tags:{},type:{name:`enum`,raw:`TypographySize`,value:[{value:`"s"`},{value:`"m"`},{value:`"l"`}]}},weight:{defaultValue:{value:`WEIGHT.regular`},declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`}],description:`Начертание шрифта`,name:`weight`,required:!1,tags:{},type:{name:`enum`,raw:`TypographyWeight`,value:[{value:`"regular"`},{value:`"thin"`},{value:`"mono"`}]}},as:{defaultValue:null,declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`}],description:`HTML тег для рендеринга`,name:`as`,required:!1,tags:{},type:{name:`ElementType`}},className:{defaultValue:null,declarations:[{fileName:`storybook/packages/typography/src/Typography.tsx`,name:`TypeLiteral`},{fileName:`storybook/node_modules/.pnpm/@types+react@18.3.28/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`}],description:`CSS-класс`,name:`className`,required:!1,tags:{},type:{name:`string`}}},tags:{ds:`/figma-variables.
Поддерживает различные варианты (display, headline, title, label, body),
размеры (s, m, l) и начертания (regular, thin, mono).`,example:`\`\`\`tsx
// Базовое использование
<Typography>Текст</Typography>

// С вариантом и размером
<Typography variant="headline" size="l">
Заголовок
</Typography>

// С начертанием
<Typography variant="body" weight="thin">
Тонкий текст
</Typography>

// С кастомным тегом
<Typography as="h1" variant="display" size="l">
Главный заголовок
</Typography>
\`\`\``}}}catch{}})))()}export{u as a,s as c,c as i,d as l,b as n,o,l as r,a as s,y as t};
//# sourceMappingURL=Typography-CCROEP3G.js.map