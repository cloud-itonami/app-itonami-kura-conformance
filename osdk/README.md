<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kura-conformance — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-conformance-v1`
- **Display Name**: Kura Shard-Store Conformance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuraConformanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuraConformanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConformanceRun` (PK: `runId`) — A single invocation of the kura shard-store contract verification against a storage provider, producing a pass/fail verdict across all probe assertions.
- `ProbeResult` (PK: `probeId`) — The outcome of a single probe assertion within a conformance run, capturing the specific kura protocol operation tested and whether it matched expected behavior.
- `DurabilityCheck` (PK: `checkId`) — A scheduled canary durability verification that writes and re-reads a known shard to confirm the storage provider maintains data integrity over time.
- `StorageProvider` (PK: `providerId`) — A registered storage backend (Cloudflare R2, Backblaze B2, etc.) against which kura shard-store conformance is executed.
- `WorkerDeployment` (PK: `deploymentId`) — A deployed Cloudflare Worker instance that executes kura conformance probes against registered storage providers.
- `ContractAssertion` (PK: `assertionId`) — A formal assertion in the kura shard-store contract specification, defining expected behavior for a specific protocol operation.
