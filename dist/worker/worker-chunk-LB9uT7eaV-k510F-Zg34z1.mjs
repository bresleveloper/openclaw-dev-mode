import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{flt as t,mlt as n,xlt as r}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";function isEscapedMarkdownCharacter(e,t){let n=0;for(let r=t-1;r>=0&&e.charAt(r)===`\\`;--r)n+=1;return n%2==1}function appendNode(e,t){let n=e.at(-1);typeof n==`string`&&typeof t==`string`?e[e.length-1]=n+t:e.push(t)}function trimMarkdownBlankLines(e){let t=e.replace(/^(?:[ \t]*\r?\n)+/,``),n=t.length;for(let e=n;e>0;){for(;t[e-1]===` `||t[e-1]===`	`;)--e;if(t[e-1]!==`
`)break;--e,t[e-1]===`\r`&&--e,n=e}return t.slice(0,n)}function resolveMarkdownContainerLayout(e){let t=e.slice(e.lastIndexOf(`
`)+1);if(/^[ \t]+$/.test(t))return{blankPrefix:``,continuationPrefix:t};let n=/^[ \t]{0,3}(?:>\s?)+/.exec(t)?.[0]??``,r=t.slice(n.length),i=/^ {0,3}(?:[-+*]|\d{1,9}[.)])[ \t]+$/.exec(r)?.[0];return i||n&&!r?{blankPrefix:n.trimEnd(),continuationPrefix:n+(i?` `.repeat(i.length):``)}:null}function renderInMarkdownContainer(e,t){return e.split(`
`).map((e,n)=>n===0?e:e?t.continuationPrefix+e:t.blankPrefix).join(`
`)}function stripMarkdownContainerLayout(e,t){return e.split(`
`).map(e=>e===t.blankPrefix?``:e.startsWith(t.continuationPrefix)?e.slice(t.continuationPrefix.length):e).join(`
`)}function collectDetailsText(e){let t=``,n=e.toReversed();for(;n.length>0;){let e=n.pop();typeof e==`string`?t+=e:e&&n.push(...e.children.toReversed())}return t}function renderDetailsNodes(e,t=0){if(t>i)return collectDetailsText(e);let n=``;for(let[r,i]of e.entries()){if(typeof i==`string`){n+=i;continue}if(i.type===`summary`){n+=renderDetailsNodes(i.children,t+1);continue}let a=i.children.find(e=>typeof e!=`string`&&e.type===`summary`),o=i.children.filter(e=>e!==a),s=resolveMarkdownContainerLayout(n),c=renderDetailsNodes(o,t+1),l=trimMarkdownBlankLines(s?stripMarkdownContainerLayout(c,s):c),u=`**${(a?renderDetailsNodes(a.children,t+1).trim():`Details`)||`Details`}**`,d=l?`${u}\n\n${l}`:u;s?n+=renderInMarkdownContainer(d,s):(n&&!n.endsWith(`

`)&&(n+=n.endsWith(`
`)?`
`:`

`),n+=d);let f=e[r+1];f===void 0||f===``||typeof f==`string`&&f.startsWith(`

`)||(n+=typeof f==`string`&&f.startsWith(`
`)?`
`:`

`)}return n}function flattenMarkdownDetails(e){if(!/<\s*\/?\s*(?:details|summary)(?=\s|>)/i.test(e))return e;let t=[],i=[],o=r(e),s=0;for(let r of e.matchAll(a)){let a=r.index;if(isEscapedMarkdownCharacter(e,a)||n(a,o))continue;let c=i.at(-1)?.children??t;appendNode(c,e.slice(s,a)),s=a+r[0].length;let l=r[2]?.toLowerCase()===`summary`?`summary`:`details`;if(r[1]){l===`details`&&i.at(-1)?.type===`summary`&&i.at(-2)?.type===`details`&&i.pop(),i.at(-1)?.type===l&&i.pop();continue}let u={type:l,children:[]};appendNode(c,u),i.push(u)}return appendNode(i.at(-1)?.children??t,e.slice(s)),renderDetailsNodes(t)}var i,a,o=e((()=>{t(),i=32,a=/<\s*(\/?)\s*(details|summary)(?=\s|>)[^>]*>/gi}));export{o as n,flattenMarkdownDetails as t};