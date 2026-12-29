//!src/infra/git-commit-ref.ts
const FULL_GIT_COMMIT_PATTERN=/^[0-9a-f]{40}$/i;function isImmutableGitCommitRef(e){return FULL_GIT_COMMIT_PATTERN.test(e??``)}export{isImmutableGitCommitRef as t};