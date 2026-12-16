import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConformanceRun = defineObject({
  apiName: "ConformanceRun",
  displayName: "Conformance Run",
  pluralDisplayName: "Conformance Runs",
  description: "A single invocation of the kura shard-store contract verification against a storage provider, producing a pass/fail verdict across all probe assertions.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    totalProbes: int(),
    passedProbes: int(),
    failedProbes: int(),
    verdict: str(),
    deploymentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProbeResult = defineObject({
  apiName: "ProbeResult",
  displayName: "Probe Result",
  pluralDisplayName: "Probe Results",
  description: "The outcome of a single probe assertion within a conformance run, capturing the specific kura protocol operation tested and whether it matched expected behavior.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    probeName: str(),
    passed: bool(),
    actualValue: str(),
    expectedValue: str(),
    latencyMs: dbl(),
    recordedAt: ts(),
    runId: str(),
    assertionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurabilityCheck = defineObject({
  apiName: "DurabilityCheck",
  displayName: "Durability Check",
  pluralDisplayName: "Durability Checks",
  description: "A scheduled canary durability verification that writes and re-reads a known shard to confirm the storage provider maintains data integrity over time.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    canaryShardKey: str(),
    writeSucceeded: bool(),
    readBackSucceeded: bool(),
    integrityDigest: str(),
    checkedAt: ts(),
    providerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProvider = defineObject({
  apiName: "StorageProvider",
  displayName: "Storage Provider",
  pluralDisplayName: "Storage Providers",
  description: "A registered storage backend (Cloudflare R2, Backblaze B2, etc.) against which kura shard-store conformance is executed.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    transportProtocol: str(),
    bucketName: str(),
    registeredAt: ts(),
    isActive: bool(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployed Cloudflare Worker instance that executes kura conformance probes against registered storage providers.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    workerName: str(),
    compatibilityDate: str(),
    cronSchedule: str(),
    deployedAt: ts(),
    isPromoted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractAssertion = defineObject({
  apiName: "ContractAssertion",
  displayName: "Contract Assertion",
  pluralDisplayName: "Contract Assertions",
  description: "A formal assertion in the kura shard-store contract specification, defining expected behavior for a specific protocol operation.",
  primaryKeyPropertyApiName: "assertionId",
  titlePropertyApiName: "assertionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assertionId: str(),
    assertionName: str(),
    protocolVersion: str(),
    isAsync: bool(),
    requiresAdvanced: bool(),
    documentedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunExecutedAgainstProvider = defineLink({
  apiName: "runExecutedAgainstProvider",
  one: {
    object: objConformanceRun,
    metadata: {
      apiName: "providers",
      displayName: "providers",
      pluralDisplayName: "providers",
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

export const linkProviderHostsDurabilityChecks = defineLink({
  apiName: "providerHostsDurabilityChecks",
  one: {
    object: objStorageProvider,
    metadata: {
      apiName: "durabilityChecks",
      displayName: "durabilityChecks",
      pluralDisplayName: "durabilityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDurabilityCheck,
    metadata: {
      apiName: "hostProvider",
      displayName: "hostProvider",
      pluralDisplayName: "hostProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkDeploymentExecutesRuns = defineLink({
  apiName: "deploymentExecutesRuns",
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
      apiName: "executingDeployment",
      displayName: "executingDeployment",
      pluralDisplayName: "executingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkAssertionCoversProbe = defineLink({
  apiName: "assertionCoversProbe",
  one: {
    object: objContractAssertion,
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
      apiName: "coveringAssertion",
      displayName: "coveringAssertion",
      pluralDisplayName: "coveringAssertion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assertionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kuraConformanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kuraConformanceGovernedRecords",
      displayName: "kuraConformanceGovernedRecords",
      pluralDisplayName: "kuraConformanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceRun,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kuraConformanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kuraConformanceDomainItems",
      displayName: "kuraConformanceDomainItems",
      pluralDisplayName: "kuraConformanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceRun,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateConformanceRun = defineCreateObjectAction({
  objectType: objConformanceRun,
  apiName: "initiate-conformance-run",
  displayName: "Initiate Conformance Run",
  description: "Creates a new conformance run targeting a registered storage provider, scheduling probe execution against the kura shard-store contract.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    totalProbes: reqInt(),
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
  description: "Records the result of a single probe assertion including pass/fail status, actual vs expected values, and latency measurement.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    probeName: reqStr(),
    passed: reqBool(),
    actualValue: reqStr(),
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
  description: "Triggers a canary write-and-read-back cycle against a storage provider to verify ongoing data integrity.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    canaryShardKey: reqStr(),
    writeSucceeded: reqBool(),
    readBackSucceeded: reqBool(),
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
  description: "Registers a new storage backend (R2, B2, etc.) for inclusion in the conformance testing matrix.",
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

export const actionPromoteWorkerDeployment = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "promote-worker-deployment",
  displayName: "Promote Worker Deployment",
  description: "Promotes a worker deployment to production status, enabling scheduled cron-based conformance execution.",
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
