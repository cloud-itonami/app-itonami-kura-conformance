import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kura-conformance under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConformanceRun = defineObject({
  apiName: "ConformanceRun",
  displayName: "Conformance Run",
  pluralDisplayName: "Conformance Runs",
  description: "A single execution of the kura shard-store contract verification against a storage provider, producing a pass/fail result per assertion.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    totalAssertions: int(),
    passedAssertions: int(),
    failedAssertions: int(),
    isHealthy: bool(),
    deploymentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProvider = defineObject({
  apiName: "StorageProvider",
  displayName: "Storage Provider",
  pluralDisplayName: "Storage Providers",
  description: "A backing object-storage service (e.g. Cloudflare R2, Backblaze B2) against which the kura shard-store contract is verified.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    transportProtocol: str(),
    bucketName: str(),
    isActive: bool(),
    runId: str(),
    durabilityCheckId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractAssertion = defineObject({
  apiName: "ContractAssertion",
  displayName: "Contract Assertion",
  pluralDisplayName: "Contract Assertions",
  description: "A single assertion from the kura shard-store contract specification, verifying a specific protocol behavior such as read-after-write durability or list completeness.",
  primaryKeyPropertyApiName: "assertionId",
  titlePropertyApiName: "assertionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assertionId: str(),
    assertionName: str(),
    assertionCategory: str(),
    isAsync: bool(),
    usesAdvanced: bool(),
    probeResultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProbeResult = defineObject({
  apiName: "ProbeResult",
  displayName: "Probe Result",
  pluralDisplayName: "Probe Results",
  description: "The outcome of evaluating a single contract assertion against a specific storage provider during a conformance run.",
  primaryKeyPropertyApiName: "probeResultId",
  titlePropertyApiName: "probeResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeResultId: str(),
    passed: bool(),
    failureMessage: str(),
    latencyMs: dbl(),
    evaluatedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployed Cloudflare Worker instance that executes the kura conformance harness on a scheduled basis.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    workerName: str(),
    compatibilityDate: str(),
    cronSchedule: str(),
    isLive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurabilityCheck = defineObject({
  apiName: "DurabilityCheck",
  displayName: "Durability Check",
  pluralDisplayName: "Durability Checks",
  description: "A scheduled canary write-and-read cycle that verifies data persists correctly across the storage provider's durability guarantees.",
  primaryKeyPropertyApiName: "durabilityCheckId",
  titlePropertyApiName: "durabilityCheckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    durabilityCheckId: str(),
    shardKey: str(),
    writeSucceeded: bool(),
    readSucceeded: bool(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunExecutedAgainstProvider = defineLink({
  apiName: "runExecutedAgainstProvider",
  one: {
    object: objConformanceRun,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProvider,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunContainsProbeResults = defineLink({
  apiName: "runContainsProbeResults",
  one: {
    object: objConformanceRun,
    metadata: {
      apiName: "probeResults",
      displayName: "probeResults",
      pluralDisplayName: "probeResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeResult,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkProbeResultEvaluatesAssertion = defineLink({
  apiName: "probeResultEvaluatesAssertion",
  one: {
    object: objProbeResult,
    metadata: {
      apiName: "assertion",
      displayName: "assertion",
      pluralDisplayName: "assertion",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractAssertion,
    metadata: {
      apiName: "probeResults",
      displayName: "probeResults",
      pluralDisplayName: "probeResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "probeResultId",
});

export const linkWorkerDeploymentSchedulesRuns = defineLink({
  apiName: "workerDeploymentSchedulesRuns",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceRun,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkDurabilityCheckTargetsProvider = defineLink({
  apiName: "durabilityCheckTargetsProvider",
  one: {
    object: objDurabilityCheck,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProvider,
    metadata: {
      apiName: "durabilityChecks",
      displayName: "durabilityChecks",
      pluralDisplayName: "durabilityChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "durabilityCheckId",
});

export const actionInitiateConformanceRun = defineCreateObjectAction({
  objectType: objConformanceRun,
  apiName: "initiate-conformance-run",
  displayName: "Initiate Conformance Run",
  description: "Start a new conformance run against the specified storage provider, evaluating all contract assertions.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    totalAssertions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProbeOutcome = defineCreateObjectAction({
  objectType: objProbeResult,
  apiName: "record-probe-outcome",
  displayName: "Record Probe Outcome",
  description: "Record the pass/fail result and latency for a single contract assertion evaluation.",
  status: "active",
  parameterConfiguration: {
    probeResultId: reqStr(),
    passed: reqBool(),
    failureMessage: reqStr(),
    latencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStorageProvider = defineCreateObjectAction({
  objectType: objStorageProvider,
  apiName: "register-storage-provider",
  displayName: "Register Storage Provider",
  description: "Add a new storage provider (R2 or B2) to the conformance testing roster.",
  status: "active",
  parameterConfiguration: {
    providerId: reqStr(),
    providerName: reqStr(),
    transportProtocol: reqStr(),
    bucketName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDurabilityCanary = defineCreateObjectAction({
  objectType: objDurabilityCheck,
  apiName: "execute-durability-canary",
  displayName: "Execute Durability Canary",
  description: "Perform a scheduled canary write-and-read cycle against the target storage provider.",
  status: "active",
  parameterConfiguration: {
    durabilityCheckId: reqStr(),
    shardKey: reqStr(),
    writeSucceeded: reqBool(),
    readSucceeded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWorkerDeployment = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "promote-worker-deployment",
  displayName: "Promote Worker Deployment",
  description: "Mark a worker deployment as live and enable its cron schedule for conformance runs.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    workerName: reqStr(),
    compatibilityDate: reqStr(),
    cronSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
