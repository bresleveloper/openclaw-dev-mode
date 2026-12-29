import { lt as StreamFunction, n as Api, ot as SimpleStreamOptions, ut as StreamOptions } from "./types-DBx6YwEE.mjs";
import "./index-CQ973RhE.mjs";
type ApiStreamFunction = StreamFunction;
type ApiStreamSimpleFunction = StreamFunction<Api, SimpleStreamOptions>;
interface ApiProvider<TApi extends Api = Api, TOptions extends StreamOptions = StreamOptions> {
  api: TApi;
  stream: StreamFunction<TApi, TOptions>;
  streamSimple: StreamFunction<TApi, SimpleStreamOptions>;
}
interface RegisteredApiProvider {
  api: Api;
  stream: ApiStreamFunction;
  streamSimple: ApiStreamSimpleFunction;
}
declare function createApiRegistry(): {
  registerApiProvider: <TApi extends Api, TOptions extends StreamOptions>(provider: ApiProvider<TApi, TOptions>, sourceId?: string) => void;
  getApiProvider: (api: Api) => RegisteredApiProvider | undefined;
  getApiProviders: () => RegisteredApiProvider[];
  unregisterApiProviders: (sourceId: string) => void;
  clearApiProviders: () => void;
};
type ApiRegistry = ReturnType<typeof createApiRegistry>;
export { RegisteredApiProvider as a, ApiStreamSimpleFunction as i, ApiRegistry as n, createApiRegistry as o, ApiStreamFunction as r, ApiProvider as t };