# Lendistry OpenFeature – React Microfrontend Demo

This repository demonstrates the separately maintained `@lendistry/openfeature` SDK in a Vite + React Module Federation application. It contains one host and two remotes. The SDK source is maintained in a different repository; this demo consumes the approved `0.1.4` package tarball.

## Applications and ports

| Application | Port | Role |
|---|---:|---|
| Mock feature-flag API | 9099 | Local API for `fetchFlags: true` and `useFeatureFlagApi()` |
| Host | 3000 | Initializes the SDK and loads the remotes |
| Dashboard remote | 3001 | Demonstrates OpenFeature hooks and the `FeatureFlag` component |
| Loan remote | 3002 | Demonstrates feature evaluation and an individual API evaluation |

## SDK scenarios demonstrated

1. Initialize with static flags using `fetchFlags: false`, including a `false` flag value.
2. Initialize with static flags using `fetchFlags: false`, including a `true` flag value. These use separate OpenFeature domains.
3. Initialize from the backend using `fetchFlags: true`. The SDK calls `evaluate-all`, registers the returned values in its in-memory provider, and the host evaluates those values through OpenFeature hooks.
4. Register a consumer-supplied custom OpenFeature provider.
5. Evaluate flags using the SDK's query hook `useFlag()` and typed hook `useBooleanFlagValue()`.
6. Conditionally render content in the Dashboard using the SDK's `FeatureFlag` component.
7. Call `useFeatureFlagApi()` in the Loan remote to make an individual Axios request. This is separate from provider initialization and does not update the in-memory provider.

## Prerequisites

- Node.js 22 or newer and npm
- The `lendistry-openfeature-0.1.4.tgz` file from the separate SDK repository

## Setup

From the root of this repository, copy the SDK tarball into `packages/`:

```bash
mkdir -p packages
cp ~/Documents/open-feature-flag-sdk-source/src/sdk/lendistry-openfeature-0.1.4.tgz packages/
```

The filename must be exactly `lendistry-openfeature-0.1.4.tgz`.

Install the workspace dependencies:

```bash
npm install
```

## Start the demo

Use separate Terminal tabs and keep all servers running.

### Terminal 1 – Mock API

```bash
npm run dev:api
```

The server listens on `http://localhost:9099`. Its local demo key is `dev-api-key`.

### Terminal 2 – Build remotes

```bash
npm run build:remotes
```

Build the remotes again after changing their source code.

### Terminal 3 – Dashboard remote

```bash
npm run serve:dashboard
```

### Terminal 4 – Loan remote

```bash
npm run serve:loan
```

### Terminal 5 – Host

```bash
npm run dev:host
```

Open `http://localhost:3000`.

## API configuration

The demo defaults to these local values:

- Base URL: `http://localhost:9099`
- API key: `dev-api-key`
- Subject ID: `microfrontend-demo-user`

For a different local environment, set these variables in `host-app/.env`:

```dotenv
VITE_FEATURE_FLAG_API_BASE_URL=http://localhost:9099
VITE_FEATURE_FLAG_API_KEY=dev-api-key
VITE_FEATURE_FLAG_SUBJECT_ID=microfrontend-demo-user
```

Do not put production API keys or real customer data in this demo repository.

## Mock API contract

- `GET /health`
- `POST /v1/flags/evaluate-all` → `{ "values": { ... } }`
- `POST /v1/flags/:flagKey/evaluate` → `{ "value": true | false | ... }`
- Authentication header: `X-API-Key: dev-api-key`
- The default key maps to namespace `ns-dev`; `other-api-key` maps to `ns-other`.

The mock server is for local demonstration only, not a production service.

## Module Federation

- The host loads `dashboard_remote` from port 3001 and `loan_remote` from port 3002.
- React, React DOM, and `@lendistry/openfeature` are shared with the same declared versions.
- The host owns initialization and supplies a domain-scoped OpenFeature provider.
- The remotes consume the shared SDK and client context.

If a Vite/Federation dependency-resolution error appears, confirm that the local tarball is installed and that all three Vite configs declare the shared versions consistently.
