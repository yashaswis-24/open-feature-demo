
import type { Provider } from "@lendistry/openfeature";
import type { JsonValue } from "@openfeature/web-sdk";

export function createCustomDemoProvider(
  flags: Record<string, JsonValue>
): Provider {
  const resolveValue = <T extends JsonValue>(
    flagKey: string,
    defaultValue: T
  ): T => {
    const configuredValue = flags[flagKey];

    return (
      configuredValue === undefined
        ? defaultValue
        : configuredValue
    ) as T;
  };

  return {
    metadata: {
      name: "Lendistry Microfrontend Demo Provider",
    },

    runsOn: "client",

    resolveBooleanEvaluation(flagKey, defaultValue) {
      return {
        value: resolveValue(flagKey, defaultValue),
      };
    },

    resolveStringEvaluation(flagKey, defaultValue) {
      return {
        value: resolveValue(flagKey, defaultValue),
      };
    },

    resolveNumberEvaluation(flagKey, defaultValue) {
      return {
        value: resolveValue(flagKey, defaultValue),
      };
    },

    resolveObjectEvaluation<T extends JsonValue>(
      flagKey: string,
      defaultValue: T
    ) {
      return {
        value: resolveValue(flagKey, defaultValue),
      };
    },
  };
}
