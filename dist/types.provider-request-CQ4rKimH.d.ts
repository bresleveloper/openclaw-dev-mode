import { p as ModelsConfigSchema } from "./zod-schema.core-CMG-17UA.js";
import { z } from "zod";
type ModelProvidersInput = NonNullable<NonNullable<z.input<typeof ModelsConfigSchema>>["providers"]>;
type ConfiguredModelProviderRequest = NonNullable<ModelProvidersInput[string]["request"]>;
type ConfiguredProviderRequest = Omit<ConfiguredModelProviderRequest, "allowPrivateNetwork">;
export { ConfiguredProviderRequest as n, ConfiguredModelProviderRequest as t };