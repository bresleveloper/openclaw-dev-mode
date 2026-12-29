import{o as resolveGlobalSingleton}from"./global-singleton-DolL9xGt.mjs";
//!src/skills/skill-library-error.ts
const SkillLibraryError=resolveGlobalSingleton(Symbol.for(`openclaw.skillLibraryError`),()=>class extends Error{constructor(e,t,n,r){super(t,r);this.code=e;this.currentRevision=n;this.name=`SkillLibraryError`}});export{SkillLibraryError as t};