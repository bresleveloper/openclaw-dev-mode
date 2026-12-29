import { t as SchemaContract } from "./schema-contract-CVY-c1S7.js";
import { t as ControlUiLinkReaderDescriptorSchema } from "./control-ui-link-reader-oVZed6OP.js";
import { Static } from "typebox";
declare const LINK_READER_BADGE_TONES: readonly ["neutral", "positive", "negative", "attention", "accent"];
type ControlUiLinkReaderMetadata = ControlUiLinkReaderDescriptor["linkReader"];
type ControlUiLinkReaderDescriptor = SchemaContract<Static<typeof ControlUiLinkReaderDescriptorSchema>>;
type ControlUiLinkReaderPreviewParams = {
  url: string;
  agentId?: string;
  sessionKey?: string;
  refresh?: boolean;
};
type ControlUiLinkReaderDeferredSection = "checks" | "files" | "discussion";
type ControlUiLinkReaderSection = "overview" | ControlUiLinkReaderDeferredSection;
type ControlUiLinkReaderDetailParams = ControlUiLinkReaderPreviewParams & {
  section?: ControlUiLinkReaderSection;
};
type ControlUiLinkReaderPreview = {
  stale?: boolean;
  url: string;
  title: string;
  subtitle?: string;
  badge?: {
    label: string;
    tone: (typeof LINK_READER_BADGE_TONES)[number];
    timestamp?: string;
  };
  author?: string;
  authorUrl?: string;
  coAuthors?: Array<{
    name: string;
    imageUrl?: string;
  }>;
  coAuthorCount?: number;
  createdAt?: string;
  updatedAt?: string;
  metadata?: Array<{
    label: string;
    value: string;
    tone?: "positive" | "negative";
  }>;
  imageUrl?: string;
};
type ControlUiLinkReaderDocument = ControlUiLinkReaderPreview & {
  body: string;
  revision?: string;
  deferredSections?: ControlUiLinkReaderDeferredSection[];
  bodyTruncated?: boolean;
  partial?: boolean;
  checks?: {
    state: "success" | "failure" | "pending" | "neutral" | "unavailable";
    summary: string;
    total: number;
    items: Array<{
      name: string;
      state: "success" | "failure" | "pending" | "neutral";
      detail?: string;
      url?: string;
    }>;
    truncated?: boolean;
    url?: string;
    commit?: string;
  };
  comments?: Array<{
    id: string;
    url: string;
    author: string;
    createdAt?: string;
    body: string;
    bodyTruncated?: boolean;
    label?: string;
    context?: {
      path?: string;
      lineLabel?: string;
      label?: string;
      diff?: string;
      diffTruncated?: boolean;
      replyUrl?: string;
      replyLabel?: string;
    };
  }>;
  commentsTotal?: number;
  commentsTruncated?: boolean;
  files?: Array<{
    path: string;
    previousPath?: string;
    status?: string;
    additions: number;
    deletions: number;
    patch?: string;
    patchTruncated?: boolean;
  }>;
  filesTotal?: number;
  filesTruncated?: boolean;
  filesExpanded?: boolean;
};
export { ControlUiLinkReaderPreview as a, ControlUiLinkReaderMetadata as i, ControlUiLinkReaderDetailParams as n, ControlUiLinkReaderPreviewParams as o, ControlUiLinkReaderDocument as r, ControlUiLinkReaderDescriptor as t };