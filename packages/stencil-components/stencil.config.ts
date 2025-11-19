import { Config } from "@stencil/core";
import { reactOutputTarget } from "@stencil/react-output-target";

export const config: Config = {
  namespace: "stencil-components",
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
    },
    {
      type: "dist-custom-elements",
      customElementsExportBehavior: "auto-define-custom-elements",
      externalRuntime: false,
    },
    reactOutputTarget({
      componentCorePackage: "stencil-components",
      proxiesFile: "../stencil-react/src/components/stencil-generated/index.ts",
    }),
    {
      type: "www",
      serviceWorker: null,
    },
  ],
  devServer: {
    port: 3002,
    reloadStrategy: "pageReload",
  },
  testing: {
    browserHeadless: "new",
  },
};
