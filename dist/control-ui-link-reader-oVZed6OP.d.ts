import { Type } from "typebox";
declare const ControlUiLinkReaderDescriptorSchema: Type.TObject<{
  pluginId: Type.TString;
  id: Type.TString;
  label: Type.TString;
  icon: Type.TOptional<Type.TString>;
  linkReader: Type.TObject<{
    hosts: Type.TArray<Type.TString>;
    pathPattern: Type.TString;
    detailMethod: Type.TString;
    previewMethod: Type.TOptional<Type.TString>;
    imageMethod: Type.TOptional<Type.TString>;
    sessionScoped: Type.TOptional<Type.TBoolean>;
    progressive: Type.TOptional<Type.TBoolean>;
  }>;
}>;
export { ControlUiLinkReaderDescriptorSchema as t };