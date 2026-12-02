import React from "react";
import { createRoot } from "react-dom/client";
import {
  FeatureFlagProvider,
  initializeFeatureFlags,
  setEvaluationContext,
} from "@lendistry/openfeature";
import App from "./App";
import { FEATURE_FLAG_DOMAIN } from "./config";
import {
  CUSTOM_PROVIDER_DOMAIN,
  STATIC_FALSE_DOMAIN,
  STATIC_TRUE_DOMAIN,
  createDemoCustomProvider,
} from "./InitializationScenarios";
import "./styles.css";

async function bootstrap() {
  // Main host domain: static flags for the host and its two remotes.
  await initializeFeatureFlags({
    domain: FEATURE_FLAG_DOMAIN,
    fetchFlags: false,
    initialFlags: {
      "new-dashboard": true,
      "enable-payment": false,
      "show-reports": true,
      "loan-application-flow-v2": true,
    },
  });

  // Scenario 1: initialize with a false value.
  await initializeFeatureFlags({
    domain: STATIC_FALSE_DOMAIN,
    fetchFlags: false,
    initialFlags: { "demo-flag": false },
  });

  // Scenario 2: initialize with a true value.
  await initializeFeatureFlags({
    domain: STATIC_TRUE_DOMAIN,
    fetchFlags: false,
    initialFlags: { "demo-flag": true },
  });

  // Scenario 3: register a consumer-supplied custom provider.
  await initializeFeatureFlags({
    domain: CUSTOM_PROVIDER_DOMAIN,
    provider: createDemoCustomProvider(),
  });

  await setEvaluationContext(
    {
      subjectId: "microfrontend-demo-user",
      application: "host-app",
      environment: "local",
    },
    FEATURE_FLAG_DOMAIN,
  );

  createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <FeatureFlagProvider domain={FEATURE_FLAG_DOMAIN}>
        <App />
      </FeatureFlagProvider>
    </React.StrictMode>,
  );
}

bootstrap().catch((error) => {
  console.error("Unable to initialize the OpenFeature demo", error);
  document.getElementById("root")!.textContent = String(error);
});
