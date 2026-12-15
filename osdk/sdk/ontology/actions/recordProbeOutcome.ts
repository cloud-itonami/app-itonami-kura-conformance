import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProbeOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    failureMessage: {
      displayName: 'FailureMessage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    probeResultId: {
      displayName: 'ProbeResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record the pass/fail result and latency for a single contract assertion evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failureMessage: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyMs: ActionParam.PrimitiveType<'double'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly probeResultId: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the pass/fail result and latency for a single contract assertion evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProbeOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProbeOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the pass/fail result and latency for a single contract assertion evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} failureMessage
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} latencyMs
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} probeResultId
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProbeOutcome extends ActionDefinition<recordProbeOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProbeOutcome';
    description: 'Record the pass/fail result and latency for a single contract assertion evaluation.';
    displayName: 'Record Probe Outcome';
    modifiedEntities: {
      ProbeResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProbeOutcome.ParamsDefinition;
    rid: 'ri.action.record-probe-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-probe-outcome';

    signatures: recordProbeOutcome.Signatures;
  };
  apiName: 'recordProbeOutcome';
  type: 'action';
  unsanitizedApiName: 'record-probe-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProbeOutcome: recordProbeOutcome = {
  apiName: 'recordProbeOutcome',
  type: 'action',
  unsanitizedApiName: 'record-probe-outcome',
  osdkMetadata: $osdkMetadata,
};
