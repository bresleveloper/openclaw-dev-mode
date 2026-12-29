import { t as DEFAULT_ACCOUNT_ID } from "../account-id-Dn0dJeta.js";
import { HA as ChannelSetupWizard, VA as ChannelSetupDmPolicy } from "../config-contracts-BcohV1Cu.js";
import { f as defineChannelSetupContract, m as ChannelSetupInput, p as ChannelSetupAdapter } from "../manifest-registry.types-BNm0oa0q.js";
import { L as setSetupChannelEnabled, g as createTopLevelChannelDmPolicy, n as defineTokenCredential, t as baseUrlTextInput, z as splitSetupEntries } from "../setup-credential-DHP17zoo.js";
import { t as formatDocsLink } from "../links-B-oECQ28.js";
import "../setup-B6i4YL_C.js";
type OptionalChannelSetupParams$1 = {
  channel: string;
  label: string;
  npmSpec?: string;
  docsPath?: string;
};
export declare function createOptionalChannelSetupAdapter(params: OptionalChannelSetupParams$1): ChannelSetupAdapter;
export declare function createOptionalChannelSetupWizard(params: OptionalChannelSetupParams$1): ChannelSetupWizard;
type OptionalChannelSetupParams = Parameters<typeof createOptionalChannelSetupAdapter>[0];
export type OptionalChannelSetupSurface = {
  setupAdapter: ChannelSetupAdapter;
  setupWizard: ChannelSetupWizard;
};
export declare function createOptionalChannelSetupSurface(params: OptionalChannelSetupParams): OptionalChannelSetupSurface;
export { type ChannelSetupAdapter, type ChannelSetupDmPolicy, type ChannelSetupInput, type ChannelSetupWizard, DEFAULT_ACCOUNT_ID, baseUrlTextInput, createTopLevelChannelDmPolicy, defineChannelSetupContract, defineTokenCredential, formatDocsLink, setSetupChannelEnabled, splitSetupEntries };