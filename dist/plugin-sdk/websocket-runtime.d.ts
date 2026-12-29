import { a as WebSocketServer, i as RawData, n as Data, o as createWebSocketStream, t as ClientOptions } from "../websocket-CiKwk27s.js";
import { Duplex } from "node:stream";
import { Socket } from "node:net";
type OneTimeTicketStore<T> = ReturnType<typeof createOneTimeTicketStore<T>>;
export declare function createOneTimeTicketStore<T>(opts: {
  ttlMs: number;
  now?: () => number;
  onExpire?: (payload: T, token: string) => void;
}): {
  mint(payload: T, options?: {
    ttlMs?: number;
    nowMs?: number;
    revokeSignal?: AbortSignal;
  }): {
    token: string;
    expiresAtMs: number;
  };
  consume(token: string, nowMs?: number, accept?: (payload: T) => boolean): T | undefined;
  delete(token: string): boolean;
  clear(): void;
  readonly size: number;
};
type WebSocketKeepaliveSocket = {
  readonly readyState: number;
  readonly bufferedAmount: number;
  ping(data?: undefined, mask?: undefined, callback?: (error?: Error) => void): void;
  on(event: "pong", listener: () => void): unknown;
  off(event: "pong" | "close", listener: () => void): unknown;
  once(event: "close", listener: () => void): unknown;
  terminate(): void;
};
type ControlUiKeepaliveSocket = Omit<WebSocketKeepaliveSocket, "ping" | "on" | "off"> & {
  ping: (data?: Buffer, mask?: undefined, callback?: (error?: Error) => void) => void;
  on: (event: "pong" | "ping" | "message", listener: (data?: Buffer) => void) => unknown;
  off: (event: "pong" | "ping" | "message" | "close", listener: (data?: Buffer) => void) => unknown;
};
type PingWrite = {
  pingWriteState: "pending" | "completed" | "failed";
};
type WebSocketHeartbeatDiagnostics = PingWrite & {
  lastPongAgeMs: number | undefined;
  lastInboundAgeMs?: number;
  bufferedBytes: number;
};
type MissedPongHandler = (diagnostics: WebSocketHeartbeatDiagnostics) => void;
type KeepaliveTransport = Pick<Socket, "setTimeout" | "on" | "off" | "timeout">;
export declare function startWebSocketKeepalive(socket: ControlUiKeepaliveSocket, onMissedPong: MissedPongHandler | undefined, transport: KeepaliveTransport | undefined, options: {
  controlUiOperator?: boolean;
}): () => void;
export declare function startWebSocketKeepalive(socket: WebSocketKeepaliveSocket, onMissedPong?: MissedPongHandler, transport?: KeepaliveTransport, options?: {
  controlUiOperator?: false;
}): () => void;
type WebSocketUpgradeRejection = {
  status: 400 | 401 | 403 | 404 | 426 | 429 | 502 | 503 | 504;
  reason?: string;
  body?: {
    contentType: string;
    text: string;
  };
  headers?: Record<string, string>;
};
export declare function rejectWebSocketUpgrade(socket: Pick<Duplex, "end" | "destroy">, params: WebSocketUpgradeRejection): void;
export declare const WebSocket: typeof import("ws").WebSocket;
export type WebSocket = import("ws").WebSocket;
export { type ClientOptions, type Data, type OneTimeTicketStore, type RawData, type WebSocketHeartbeatDiagnostics, type WebSocketKeepaliveSocket, WebSocketServer, type WebSocketUpgradeRejection, createWebSocketStream };