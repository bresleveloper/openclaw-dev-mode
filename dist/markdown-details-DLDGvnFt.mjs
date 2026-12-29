import{r as isInsideCode}from"./code-ranges-yrg-vHKn.mjs";import"./code-regions-BZsRzP7l.mjs";import{n as findMarkdownCodeRegions}from"./reasoning-tags-La9ZViz3.mjs";
//!src/infra/outbound/markdown-details.ts
const MAX_DETAILS_RENDER_DEPTH=32;const DETAILS_TAG_RE=/<\s*(\/?)\s*(details|summary)(?=\s|>)[^>]*>/gi;function isEscapedMarkdownCharacter(e,t){let n=0;for(let r=t-1;r>=0&&e.charAt(r)===`\\`;r-=1)n+=1;return n%2===1}function appendNode(e,t){const n=e.at(-1);if(typeof n===`string`&&typeof t===`string`){e[e.length-1]=n+t;return}e.push(t)}function trimMarkdownBlankLines(e){const t=e.replace(/^(?:[ \t]*\r?\n)+/,``);let n=t.length;for(let e=n;e>0;){while(t[e-1]===` `||t[e-1]===`	`)e-=1;if(t[e-1]!==`
`)break;e-=1;if(t[e-1]===`\r`)e-=1;n=e}return t.slice(0,n)}function resolveMarkdownContainerLayout(e){const t=e.slice(e.lastIndexOf(`
`)+1);if(/^[ \t]+$/.test(t))return{blankPrefix:``,continuationPrefix:t};const n=/^[ \t]{0,3}(?:>\s?)+/.exec(t)?.[0]??``;const r=t.slice(n.length);const i=/^ {0,3}(?:[-+*]|\d{1,9}[.)])[ \t]+$/.exec(r)?.[0];if(i||n&&!r)return{blankPrefix:n.trimEnd(),continuationPrefix:n+(i?` `.repeat(i.length):``)};return null}function renderInMarkdownContainer(e,t){return e.split(`
`).map((e,n)=>n===0?e:e?t.continuationPrefix+e:t.blankPrefix).join(`
`)}function stripMarkdownContainerLayout(e,t){return e.split(`
`).map(e=>e===t.blankPrefix?``:e.startsWith(t.continuationPrefix)?e.slice(t.continuationPrefix.length):e).join(`
`)}function collectDetailsText(e){let t=``;const n=e.toReversed();while(n.length>0){const e=n.pop();if(typeof e===`string`)t+=e;else if(e)n.push(...e.children.toReversed())}return t}function renderDetailsNodes(e,t=0){if(t>MAX_DETAILS_RENDER_DEPTH)return collectDetailsText(e);let n=``;for(const[r,i]of e.entries()){if(typeof i===`string`){n+=i;continue}if(i.type===`summary`){n+=renderDetailsNodes(i.children,t+1);continue}const a=i.children.find(e=>typeof e!==`string`&&e.type===`summary`);const o=i.children.filter(e=>e!==a);const s=resolveMarkdownContainerLayout(n);const c=renderDetailsNodes(o,t+1);const l=trimMarkdownBlankLines(s?stripMarkdownContainerLayout(c,s):c);const u=`**${(a?renderDetailsNodes(a.children,t+1).trim():`Details`)||`Details`}**`;const d=l?`${u}\n\n${l}`:u;if(s)n+=renderInMarkdownContainer(d,s);else{if(n&&!n.endsWith(`

`))n+=n.endsWith(`
`)?`
`:`

`;n+=d}const f=e[r+1];if(f!==void 0&&f!==``&&(typeof f!==`string`||!f.startsWith(`

`)))n+=typeof f===`string`&&f.startsWith(`
`)?`
`:`

`}return n}function flattenMarkdownDetails(e){if(!/<\s*\/?\s*(?:details|summary)(?=\s|>)/i.test(e))return e;const t=[];const n=[];const r=findMarkdownCodeRegions(e);let i=0;for(const a of e.matchAll(DETAILS_TAG_RE)){const o=a.index;if(isEscapedMarkdownCharacter(e,o)||isInsideCode(o,r))continue;const s=n.at(-1)?.children??t;appendNode(s,e.slice(i,o));i=o+a[0].length;const c=a[2]?.toLowerCase()===`summary`?`summary`:`details`;if(a[1]){if(c===`details`&&n.at(-1)?.type===`summary`&&n.at(-2)?.type===`details`)n.pop();if(n.at(-1)?.type===c)n.pop();continue}const l={type:c,children:[]};appendNode(s,l);n.push(l)}appendNode(n.at(-1)?.children??t,e.slice(i));return renderDetailsNodes(t)}export{flattenMarkdownDetails as t};