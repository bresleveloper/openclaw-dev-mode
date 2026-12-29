import{n as hasMachineOutputOption}from"./machine-output-argv--rkVN6yQ.mjs";import{r as resolveCliParentCommandPath}from"./parent-command-path-BsGa0jes.mjs";
//!src/cli/skills-output-mode.ts
function isSkillsMachineOutput(e,t){return resolveCliParentCommandPath(e,`skills`)?.[1]===`verify`&&!hasMachineOutputOption(e,`--card`,t)}export{isSkillsMachineOutput as t};