export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-conformance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-conformance-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuraconformance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraConformance" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Shard-Store Conformance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for verifying the kura shard-store contract against real Cloudflare R2 and Backblaze B2 storage providers via scheduled worker probes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-conformance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConformanceRun": "runId",
  "StorageProvider": "providerId",
  "ContractAssertion": "assertionId",
  "ProbeResult": "probeResultId",
  "WorkerDeployment": "deploymentId",
  "DurabilityCheck": "durabilityCheckId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-conformance-run": {
    "objectType": "ConformanceRun",
    "primaryKey": "runId"
  },
  "record-probe-outcome": {
    "objectType": "ProbeResult",
    "primaryKey": "probeResultId"
  },
  "register-storage-provider": {
    "objectType": "StorageProvider",
    "primaryKey": "providerId"
  },
  "execute-durability-canary": {
    "objectType": "DurabilityCheck",
    "primaryKey": "durabilityCheckId"
  },
  "promote-worker-deployment": {
    "objectType": "WorkerDeployment",
    "primaryKey": "deploymentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
