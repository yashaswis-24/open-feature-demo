import { useState } from "react";
import {
  FeatureFlagProvider,
  initializeFeatureFlags,
  useBooleanFlagValue,
  useFlag,
} from "@lendistry/openfeature";
import { createCustomDemoProvider } from "./providers/CustomDemoProvider";

export const STATIC_FALSE_DOMAIN = "demo-static-false";
export const STATIC_TRUE_DOMAIN = "demo-static-true";
export const CUSTOM_PROVIDER_DOMAIN = "demo-custom-provider";
export const API_INITIALIZATION_DOMAIN = "demo-api-initialization";

const API_OPTIONS = {
  baseUrl: import.meta.env.VITE_FEATURE_FLAG_API_BASE_URL || "http://localhost:9099",
  apiKey: import.meta.env.VITE_FEATURE_FLAG_API_KEY || "dev-api-key",
  subjectId: import.meta.env.VITE_FEATURE_FLAG_SUBJECT_ID || "microfrontend-demo-user",
};

function BooleanFlagResult({ flagKey, label }: { flagKey: string; label: string }) {
  const enabled = useBooleanFlagValue(flagKey, false);
  const queryEvaluation = useFlag(flagKey, false);
  return (
    <div className="flag-row">
      <span className={enabled ? "pill enabled" : "pill disabled"}>
        {label}: {String(enabled)}
      </span>
      <strong>{enabled ? "ENABLED" : "DISABLED"}</strong>
    </div>
  );
}

function ApiInitializedFlags() {
  return (
    <div className="scenario-results">
      <p className="muted-small">The flags below came from evaluate-all and are now evaluated through the registered OpenFeature provider.</p>
      <BooleanFlagResult flagKey="new-dashboard" label="new-dashboard" />
      <BooleanFlagResult flagKey="enable-payment" label="enable-payment" />
      <BooleanFlagResult flagKey="loan-application-flow-v2" label="loan-application-flow-v2" />
    </div>
  );
}

function ApiInitializationScenario() {
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function initializeFromApi() {
    setLoading(true);
    setError(null);
    setInitialized(false);
    try {
      await initializeFeatureFlags({
        domain: API_INITIALIZATION_DOMAIN,
        baseUrl: API_OPTIONS.baseUrl,
        apiKey: API_OPTIONS.apiKey,
        subjectId: API_OPTIONS.subjectId,
        fetchFlags: true,
        context: { application: "host-app", environment: "local" },
      });
      setInitialized(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "API initialization failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="scenario-card">
      <h3>Initialize using backend API</h3>
      <p className="muted-small">Calls evaluate-all, creates the in-memory provider from the returned values, and registers it under a separate domain.</p>
      <p className="muted-small">Endpoint: <code>POST /v1/flags/evaluate-all</code></p>
      <button disabled={loading} onClick={initializeFromApi}>
        {loading ? "Fetching all flags…" : "Initialize from API (fetchFlags: true)"}
      </button>
      {error && <p className="api-error">Initialization failed: {error}</p>}
      {initialized && (
        <FeatureFlagProvider domain={API_INITIALIZATION_DOMAIN}>
          <ApiInitializedFlags />
        </FeatureFlagProvider>
      )}
    </article>
  );
}

function CustomProviderScenario() {
  return (
    <FeatureFlagProvider domain={CUSTOM_PROVIDER_DOMAIN}>
      <article className="scenario-card">
        <h3>Custom OpenFeature provider</h3>
        <BooleanFlagResult flagKey="custom-provider-feature" label="custom-provider-feature" />
        <p className="muted-small">Registered by the host using initializeFeatureFlags({"{ provider, domain }"}).</p>
      </article>
    </FeatureFlagProvider>
  );
}

function StaticInitializationScenarios() {
  return (
    <div className="scenario-grid">
      <FeatureFlagProvider domain={STATIC_FALSE_DOMAIN}>
        <article className="scenario-card">
          <h3>Initialize with false</h3>
          <BooleanFlagResult flagKey="demo-flag" label="demo-flag" />
        </article>
      </FeatureFlagProvider>
      <FeatureFlagProvider domain={STATIC_TRUE_DOMAIN}>
        <article className="scenario-card">
          <h3>Initialize with true</h3>
          <BooleanFlagResult flagKey="demo-flag" label="demo-flag" />
        </article>
      </FeatureFlagProvider>
    </div>
  );
}

export default function InitializationScenarios() {
  return (
    <section className="panel">
      <h2>SDK initialization scenarios</h2>
      <p className="muted">These examples use separate domains so each provider registration remains isolated from the host and remotes.</p>
      <StaticInitializationScenarios />
      <div className="scenario-grid">
        <CustomProviderScenario />
        <ApiInitializationScenario />
      </div>
    </section>
  );
}

// This provider is registered during host bootstrap, not from a remote.
export function createDemoCustomProvider() {
  return createCustomDemoProvider({
    "custom-provider-feature": true,
  });
}
