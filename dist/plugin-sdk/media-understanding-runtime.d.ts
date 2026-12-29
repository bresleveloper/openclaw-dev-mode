import { _M as MsgContext, ao as MediaExecutionContext, cg as DescribeImageFileParams, dg as ExtractStructuredWithModelParams, fg as RunMediaUnderstandingFileParams, io as MediaRequestOverrides, lg as DescribeImageFileWithModelParams, oo as transcribeFirstAudio, pg as TranscribeAudioFileParams, ro as buildMediaUnderstandingRegistry, ug as DescribeVideoFileParams } from "../config-contracts-BcohV1Cu.js";
import { Z as RunMediaUnderstandingFileResult, et as StructuredExtractionResult, r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import "../types-DL8oiY2y.js";
export declare function formatAudioTranscriptForAgent(transcript: string): string;
declare function sendTranscriptEcho(params: {
  ctx: MsgContext;
  cfg: OpenClawConfig;
  transcript: string;
  format?: string;
  logSuccess?: boolean;
  failureLogPrefix?: string;
}): Promise<void>;
export declare function runMediaUnderstandingFile(params: RunMediaUnderstandingFileParams, execution?: MediaExecutionContext): Promise<RunMediaUnderstandingFileResult>;
type FileExecutionContext = MediaExecutionContext & {
  providerRegistry?: ReturnType<typeof buildMediaUnderstandingRegistry>;
};
export declare function describeImageFile(params: DescribeImageFileParams & Pick<MediaRequestOverrides, "resolveModelRequest">, execution?: MediaExecutionContext): Promise<RunMediaUnderstandingFileResult>;
export declare function describeImageFileWithModel(params: DescribeImageFileWithModelParams): Promise<{
  model?: string;
  text: string;
}>;
export declare function extractStructuredWithModel(params: ExtractStructuredWithModelParams): Promise<StructuredExtractionResult>;
export declare function describeVideoFile(params: DescribeVideoFileParams & Pick<MediaRequestOverrides, "resolveModelRequest">, execution?: MediaExecutionContext): Promise<RunMediaUnderstandingFileResult>;
export declare function createAudioInputBudgetReader(readConfig: () => OpenClawConfig): () => {
  enabled: false;
} | {
  enabled: true;
  maxBytes: number;
};
type AudioFileRequest = TranscribeAudioFileParams & Pick<MediaRequestOverrides, "resolveModelBearerToken" | "resolveModelRequest">;
export declare function transcribeAudioFile(params: AudioFileRequest, execution?: FileExecutionContext): Promise<RunMediaUnderstandingFileResult>;
type TranscribeFirstAudio = typeof transcribeFirstAudio;
type SendTranscriptEcho = typeof sendTranscriptEcho;
export declare function createChannelPreflightAudio<TAudio>(params: {
  channel: string;
  isAudio: (value: TAudio) => boolean;
  deferTranscriptEcho?: boolean;
  transcribeFirstAudio?: TranscribeFirstAudio;
  sendTranscriptEcho?: SendTranscriptEcho;
}): {
  isAudio: (value: TAudio) => boolean;
  suppress: (cfg: OpenClawConfig) => OpenClawConfig;
  format: (transcript: string, formatTemplate: string) => string;
  resolve(resolveParams: {
    request: Parameters<TranscribeFirstAudio>[0];
    abortSignal?: AbortSignal;
  }): Promise<string | undefined>;
  send(sendParams: {
    transcript: string;
    cfg: OpenClawConfig;
    accountId: string;
    originatingTo: string;
    messageThreadId?: string;
  }): Promise<void>;
};
export type { ExtractStructuredWithModelParams, RunMediaUnderstandingFileParams, RunMediaUnderstandingFileResult };