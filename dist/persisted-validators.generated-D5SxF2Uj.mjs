//!src/cron/persisted-validators.generated.js
/*!
TypeBox

The MIT License (MIT)

Copyright (c) 2017-2026 Haydn Paterson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
function CodePointCount(e){let t=0,n=0,r=0;for(;n<e.length;){let i=e.charCodeAt(n++)>>10;t+=+((r<<8|i)!==13879),r=i}return t}var isAutomationCheckList=(()=>{let e=[/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/u,/\S/u,/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/u],check_0=t=>Array.isArray(t)&&t.every((t,n)=>typeof t==`object`&&t!==null&&!Array.isArray(t)&&`id`in t&&`requestRepair`in t&&Object.getOwnPropertyNames(t).length===2&&typeof t.id==`string`&&e[0].test(t.id)&&typeof t.requestRepair==`string`&&(t.requestRepair.length<=500||t.requestRepair.length<=1e3&&CodePointCount(t.requestRepair)<=500)&&e[1].test(t.requestRepair)||typeof t==`object`&&t!==null&&!Array.isArray(t)&&`id`in t&&`verified`in t&&Object.getOwnPropertyNames(t).length===2&&typeof t.id==`string`&&e[2].test(t.id)&&typeof t.verified==`boolean`&&t.verified===!0)&&t.length<=32;return e=>check_0(e)})();var isAutomationResult=(()=>{let e=[/(^outcome$|^summary$)/u,/\S/u,/\S/u],check_0=t=>typeof t==`object`&&t!==null&&!Array.isArray(t)&&`outcome`in t&&Object.getOwnPropertyNames(t).every((t,n)=>e[0].test(t)||!1)&&typeof t.outcome==`string`&&t.outcome===`no_change`&&(t.summary===void 0||!(`summary`in t)||typeof t.summary==`string`&&(t.summary.length>=2||t.summary.length>=1&&CodePointCount(t.summary)>=1)&&(t.summary.length<=2e3||t.summary.length<=4e3&&CodePointCount(t.summary)<=2e3)&&e[1].test(t.summary))||typeof t==`object`&&t!==null&&!Array.isArray(t)&&`outcome`in t&&`summary`in t&&Object.getOwnPropertyNames(t).length===2&&(typeof t.outcome==`string`&&t.outcome===`progress`||typeof t.outcome==`string`&&t.outcome===`done`||typeof t.outcome==`string`&&t.outcome===`blocked`||typeof t.outcome==`string`&&t.outcome===`needs_attention`)&&typeof t.summary==`string`&&(t.summary.length>=2||t.summary.length>=1&&CodePointCount(t.summary)>=1)&&(t.summary.length<=2e3||t.summary.length<=4e3&&CodePointCount(t.summary)<=2e3)&&e[2].test(t.summary);return e=>check_0(e)})();var isAutomationLastMeaningfulResult=(()=>{let e=[/\S/u],check_0=t=>typeof t==`object`&&t!==null&&!Array.isArray(t)&&`outcome`in t&&`summary`in t&&`atMs`in t&&Object.getOwnPropertyNames(t).length===3&&(typeof t.outcome==`string`&&t.outcome===`progress`||typeof t.outcome==`string`&&t.outcome===`done`||typeof t.outcome==`string`&&t.outcome===`blocked`||typeof t.outcome==`string`&&t.outcome===`needs_attention`)&&typeof t.summary==`string`&&(t.summary.length>=2||t.summary.length>=1&&CodePointCount(t.summary)>=1)&&(t.summary.length<=2e3||t.summary.length<=4e3&&CodePointCount(t.summary)<=2e3)&&e[0].test(t.summary)&&Number.isInteger(t.atMs)&&(!(Number.isFinite(t.atMs)||typeof t.atMs==`bigint`)||t.atMs>=0&&t.atMs<=864e13);return e=>check_0(e)})();var isCronCyberAccessProgram=(()=>{let check_0=e=>typeof e==`string`&&e===`standard`||typeof e==`string`&&e===`daybreak_blue`||typeof e==`string`&&e===`daybreak_red`;return e=>check_0(e)})();export{isCronCyberAccessProgram as i,isAutomationLastMeaningfulResult as n,isAutomationResult as r,isAutomationCheckList as t};