type JsonSchemaObject = Record<string, unknown>;
type JsonSchemaValue = JsonSchemaObject | boolean;
type TypeBoxValidationError = {
  keyword?: string;
  instancePath?: string;
  schemaPath?: string;
  params?: Record<string, unknown>;
  message?: string;
};
type JsonSchemaRefinement = {
  check: (value: unknown) => boolean;
  error: (value: unknown) => string;
};
type JsonSchemaValidator = {
  readonly schema: JsonSchemaValue;
  check: (value: unknown) => boolean;
  errors: (value: unknown) => TypeBoxValidationError[];
};
type JsonSchemaValidatorProvider = {
  getValidator(schema: JsonSchemaValue): JsonSchemaValidator;
};
export declare function createJsonSchemaValidatorProvider(options: {
  dialect: "draft7" | "2020-12";
  formats: ReadonlyMap<string, JsonSchemaRefinement>;
  validateSchema?: boolean;
  duplicateIds?: "reuse" | "reject";
}): JsonSchemaValidatorProvider;
export type { JsonSchemaValidatorProvider };