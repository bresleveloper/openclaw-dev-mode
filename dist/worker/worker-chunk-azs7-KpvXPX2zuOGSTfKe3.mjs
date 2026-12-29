import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{t}from"./worker-chunk-QGmJXrRV7FTMKcT9Tb20Yu.mjs";import{o as n}from"./worker-chunk-K8A0L6NUqSQFbPVPopX8PJ.mjs";function buildAuthenticatedPresenceUser(e){if(!e.authenticatedUserProfile){let t=e.authenticatedUserId;return t&&(e.authenticatedUserIsTailscaleProvider||!t.includes(`@`))?{id:t}:void 0}return{id:e.authenticatedUserProfile.profileId,identity:{type:`profile`,id:e.authenticatedUserProfile.profileId},...e.authenticatedUserIsGuest===void 0?{}:{isGuest:e.authenticatedUserIsGuest},...e.authenticatedUserProfile.displayName?{name:e.authenticatedUserProfile.displayName}:{},avatarUrl:n(e.authenticatedUserProfile.profileId,e.authenticatedUserProfile.avatarRevision)}}var r=e((()=>{t()}));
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
function CodePointCount(e){let t=0,n=0,r=0;for(;n<e.length;){let i=e.charCodeAt(n++)>>10;t+=+((r<<8|i)!=13879),r=i}return t}var i,a=e((()=>{i=(()=>{let e=[/(^ip$|^status$|^city$|^region$|^country$|^countryCode$|^attribution$)/u],check_0=t=>typeof t==`object`&&!!t&&!Array.isArray(t)&&`results`in t&&Object.getOwnPropertyNames(t).length===1&&Array.isArray(t.results)&&t.results.every((t,n)=>typeof t==`object`&&!!t&&!Array.isArray(t)&&`ip`in t&&`status`in t&&Object.getOwnPropertyNames(t).every((t,n)=>e[0].test(t)||!1)&&typeof t.ip==`string`&&(typeof t.status==`string`&&t.status===`found`||typeof t.status==`string`&&t.status===`not-found`||typeof t.status==`string`&&t.status===`unavailable`)&&(t.city===void 0||!(`city`in t)||typeof t.city==`string`&&(t.city.length>=2||t.city.length>=1&&CodePointCount(t.city)>=1))&&(t.region===void 0||!(`region`in t)||typeof t.region==`string`&&(t.region.length>=2||t.region.length>=1&&CodePointCount(t.region)>=1))&&(t.country===void 0||!(`country`in t)||typeof t.country==`string`&&(t.country.length>=2||t.country.length>=1&&CodePointCount(t.country)>=1))&&(t.countryCode===void 0||!(`countryCode`in t)||typeof t.countryCode==`string`&&(t.countryCode.length>=2||t.countryCode.length>=1&&CodePointCount(t.countryCode)>=1))&&(t.attribution===void 0||!(`attribution`in t)||typeof t.attribution==`object`&&t.attribution!==null&&!Array.isArray(t.attribution)&&`text`in t.attribution&&`url`in t.attribution&&Object.getOwnPropertyNames(t.attribution).length===2&&typeof t.attribution.text==`string`&&(t.attribution.text.length>=2||t.attribution.text.length>=1&&CodePointCount(t.attribution.text)>=1)&&typeof t.attribution.url==`string`&&(t.attribution.url.length>=2||t.attribution.url.length>=1&&CodePointCount(t.attribution.url)>=1)))&&t.results.length<=200;return e=>check_0(e)})()}));export{r as i,i as n,buildAuthenticatedPresenceUser as r,a as t};