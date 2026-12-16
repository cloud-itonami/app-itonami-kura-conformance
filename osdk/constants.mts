export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-conformance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-conformance-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuraconformance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraConformance" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Shard-Store Conformance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governing kura shard-store contract verification against real Cloudflare R2 and Backblaze B2 storage providers, tracking conformance runs, probe outcomes, durability checks, worker deploy" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kuraConformanceToRepositoryAnchor",
    "fromObject": "ConformanceRun",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kuraConformanceToCanonicalParent",
    "fromObject": "ConformanceRun",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "ProbeResult": "probeId",
  "DurabilityCheck": "checkId",
  "StorageProvider": "providerId",
  "WorkerDeployment": "deploymentId",
  "ContractAssertion": "assertionId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-conformance-run": {
    "objectType": "ConformanceRun",
    "primaryKey": "runId"
  },
  "record-probe-outcome": {
    "objectType": "ProbeResult",
    "primaryKey": "probeId"
  },
  "execute-durability-canary": {
    "objectType": "DurabilityCheck",
    "primaryKey": "checkId"
  },
  "register-storage-provider": {
    "objectType": "StorageProvider",
    "primaryKey": "providerId"
  },
  "promote-worker-deployment": {
    "objectType": "WorkerDeployment",
    "primaryKey": "deploymentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
