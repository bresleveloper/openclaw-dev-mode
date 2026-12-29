import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{Fjt as t,Vjt as n}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{vO as r,yO as i}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{a,n as o}from"./worker-chunk-N37HpZe55nEy9uC_UIyGT1.mjs";import s from"node:os";import c from"node:path";import l from"node:fs/promises";function buildScheduledTaskXml(e){let n=r(e.taskDescription),i=!(!e.taskUser||e.interactive),a=r(i?t():e.launchPath),o=i?`\n      <Arguments>${r(`/d /s /c ""${e.launchPath}""`)}</Arguments>\n      <WorkingDirectory>${r(c.dirname(e.launchPath))}</WorkingDirectory>`:``,s=e.taskUser?`\n      <UserId>${r(e.taskUser)}</UserId>\n      <LogonType>${i?`S4U`:`InteractiveToken`}</LogonType>`:`
      <GroupId>S-1-5-32-545</GroupId>`,l=e.interactive?7:4,u=e.taskUser?`\n      <UserId>${r(e.taskUser)}</UserId>`:``;return`<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.2" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <RegistrationInfo>
    <Description>${n}</Description>
  </RegistrationInfo>
  <Triggers>${i?`
    <BootTrigger><Enabled>true</Enabled></BootTrigger>`:``}
    <LogonTrigger>
      <Enabled>true</Enabled>${u}
    </LogonTrigger>
  </Triggers>
  <Principals>
    <Principal id="Author">${s}
      <RunLevel>LeastPrivilege</RunLevel>
    </Principal>
  </Principals>
  <Settings>
    <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
    <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
    <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
    <AllowHardTerminate>true</AllowHardTerminate>
    <StartWhenAvailable>false</StartWhenAvailable>
    <RunOnlyIfNetworkAvailable>false</RunOnlyIfNetworkAvailable>
    <IdleSettings>
      <StopOnIdleEnd>false</StopOnIdleEnd>
      <RestartOnIdle>false</RestartOnIdle>
    </IdleSettings>
    <AllowStartOnDemand>true</AllowStartOnDemand>
    <Enabled>true</Enabled>
    <Hidden>false</Hidden>
    <RunOnlyIfIdle>false</RunOnlyIfIdle>
    <WakeToRun>false</WakeToRun>
    <ExecutionTimeLimit>PT0S</ExecutionTimeLimit>
    <RestartOnFailure>
      <Interval>PT1M</Interval>
      <Count>3</Count>
    </RestartOnFailure>
    <Priority>${l}</Priority>
  </Settings>
  <Actions Context="Author">
    <Exec>
      <Command>${a}</Command>${o}
    </Exec>
  </Actions>
</Task>`}async function writeTaskXmlTempFile(e){let t=await l.mkdtemp(c.join(s.tmpdir(),`openclaw-task-xml-`)),n=c.join(t,`task.xml`),r=Buffer.from([255,254]),i=Buffer.from(e,`utf16le`);return await a({filePath:n,contents:Buffer.concat([r,i]),mode:384}),n}var u=e((()=>{n(),i(),o()}));export{u as n,writeTaskXmlTempFile as r,buildScheduledTaskXml as t};