import{n as e}from"./rolldown-runtime-BWaJ3C7D.js";function t(e){return`\\u{${e.codePointAt(0)?.toString(16).toUpperCase()??`FFFD`}}`}function n(e){return e.replace(i,e=>e===`
`?`
`:Array.from({length:e.length},(t,n)=>`\\u${e.charCodeAt(n).toString(16).padStart(4,`0`)}`).join(``))}function r(e){return e.replace(/\\/g,`\\\\`).replace(i,e=>e===`
`?`
`:t(e))}var i;function a(){return(a=e((()=>{i=/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\u115F\u1160\u3164\uFFA0]/gu})))()}export{r as n,a as r,n as t};
//# sourceMappingURL=exec-approval-text-sanitize-BWGOvaSv.js.map