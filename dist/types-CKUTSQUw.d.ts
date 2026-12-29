import { n as SkillLibrarySelection, t as SkillLibraryFile } from "./skill-library-zsd_zrOm.js";
type SourceScope = "user" | "project" | "temporary";
type SourceOrigin = "package" | "top-level";
interface PathMetadata {
  source: string;
  scope: SourceScope;
  origin: SourceOrigin;
  baseDir?: string;
}
interface SourceInfo extends PathMetadata {
  path: string;
}
type SkillResourceRootIdentity = {
  realPath: string;
  dev: string;
  ino: string;
};
interface Skill {
  name: string;
  displayName?: string;
  description: string;
  locationNote?: string;
  readContent?: string;
  contentHash?: string;
  resourceRootIdentity?: SkillResourceRootIdentity | {
    error: string;
  };
  filePath: string;
  baseDir: string;
  discoveryRoot?: {
    path: string;
    worktree: boolean;
  };
  fileHost?: "gateway" | "workspace";
  /** @deprecated Ignored; retained for API compatibility until the next Plugin SDK major. */
  promptVersion?: string;
  sourceInfo: SourceInfo;
  disableModelInvocation: boolean;
  source: string;
}
type SkillInstallSpec = {
  id?: string;
  kind: "brew" | "node" | "go" | "uv" | "download";
  label?: string;
  bins?: string[];
  os?: string[];
  formula?: string;
  package?: string;
  module?: string;
  url?: string;
  sha256?: string;
  archive?: string;
  extract?: boolean;
  stripComponents?: number;
  targetDir?: string;
};
type OpenClawSkillMetadata = {
  always?: boolean;
  skillKey?: string;
  primaryEnv?: string;
  emoji?: string;
  homepage?: string;
  os?: string[];
  requires?: {
    bins?: string[];
    anyBins?: string[];
    env?: string[];
    config?: string[];
  };
  install?: SkillInstallSpec[];
};
type SkillInvocationPolicy = {
  userInvocable: boolean;
  disableModelInvocation: boolean;
};
type SkillCommandDispatchSpec = {
  kind: "tool";
  toolName: string;
  argMode?: "raw";
};
type SkillTelemetrySource = "bundled" | "unknown" | "workspace";
type SkillUsagePath = {
  readPath: string;
  sourceReadPath?: string;
  sourceFilePath?: string;
  skillFile: string;
  skillName: string;
  skillSource: SkillTelemetrySource;
};
type ExplicitSkillSelection = {
  name: string;
  path: string;
};
type SkillCommandSpec = {
  name: string;
  displayName?: string;
  skillFile?: string;
  skillName: string;
  description: string;
  modelVisible?: boolean;
  skillSource?: SkillTelemetrySource;
  librarySlug?: string;
  descriptionLocalizations?: Record<string, string>;
  dispatch?: SkillCommandDispatchSpec;
  promptTemplate?: string;
  bundleFormat?: "claude" | "cursor";
  sourceFilePath?: string;
};
type SkillsInstallPreferences = {
  preferBrew: boolean;
  nodeManager: "npm" | "pnpm" | "yarn" | "bun";
};
type ParsedSkillFrontmatter = Record<string, string>;
type SkillExposure = {
  includeInRuntimeRegistry: boolean;
  includeInAvailableSkillsPrompt: boolean;
  userInvocable: boolean;
};
type SkillEntry = {
  skill: Skill;
  frontmatter: ParsedSkillFrontmatter;
  metadata?: OpenClawSkillMetadata;
  invocation?: SkillInvocationPolicy;
  exposure?: SkillExposure;
  syncSourceDir?: string;
  syncDirName?: string;
  disableCommandDispatch?: boolean;
  librarySlug?: string;
};
type SkillEligibilityContext = {
  nodeSkills?: {
    canExec: boolean;
    node?: string;
  };
  remote?: {
    platforms: string[];
    hasBin: (bin: string) => boolean;
    hasAnyBin: (bins: string[]) => boolean;
    note?: string;
  };
};
type SkillSnapshot = {
  librarySelections?: SkillLibrarySelection[];
  prompt: string;
  skills: Array<{
    name: string;
    source?: Pick<Skill, "filePath" | "fileHost">;
    gatewayFilePath?: string;
    skillKey?: string;
    primaryEnv?: string;
    requiredEnv?: string[];
  }>;
  skillFilter?: string[];
  skillOverrides?: Record<string, boolean>;
  nodeSkillsEligibility?: SkillEligibilityContext["nodeSkills"];
  resolvedSkills?: Skill[];
  discoverySkills?: Skill[];
  skillRoots?: {
    agentWorkspaceDir: string;
    executionWorkspaceDir: string;
  };
  version?: number;
  promptFormatVersion?: number;
};
type SkillResourceSourceReader = {
  readInstructions: (filePath: string, options: {
    signal?: AbortSignal;
  }) => Promise<string>;
  resolveExplicitSkill: (selection: ExplicitSkillSelection) => Promise<Skill | null>;
  readSkillFiles: (skill: Skill, options: {
    allowMissingRoot: boolean;
  }) => Promise<SkillLibraryFile[] | null>;
};
export { SkillInstallSpec as a, SkillTelemetrySource as c, Skill as d, PathMetadata as f, SkillEntry as i, SkillUsagePath as l, SkillCommandSpec as n, SkillResourceSourceReader as o, SourceInfo as p, SkillEligibilityContext as r, SkillSnapshot as s, ExplicitSkillSelection as t, SkillsInstallPreferences as u };