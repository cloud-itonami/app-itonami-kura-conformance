import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDurabilityCanary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canaryShardKey: {
      displayName: 'CanaryShardKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    executionMode: {
      displayName: 'ExecutionMode';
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
    integrityDigest: {
      displayName: 'IntegrityDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    readBackSucceeded: {
      displayName: 'ReadBackSucceeded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    writeSucceeded: {
      displayName: 'WriteSucceeded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Triggers a canary write-and-read-back cycle against a storage provider to verify ongoing data integrity.
   */
  export interface Params {
    readonly canaryShardKey: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly readBackSucceeded: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writeSucceeded: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a canary write-and-read-back cycle against a storage provider to verify ongoing data integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDurabilityCanary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDurabilityCanary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a canary write-and-read-back cycle against a storage provider to verify ongoing data integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canaryShardKey
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [integrityDigest]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [providerId]
 * @param {ActionParam.PrimitiveType<"boolean">} readBackSucceeded
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} writeSucceeded
 */
export interface executeDurabilityCanary extends ActionDefinition<executeDurabilityCanary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDurabilityCanary';
    description: 'Triggers a canary write-and-read-back cycle against a storage provider to verify ongoing data integrity.';
    displayName: 'Execute Durability Canary';
    modifiedEntities: {
      DurabilityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDurabilityCanary.ParamsDefinition;
    rid: 'ri.action.execute-durability-canary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-durability-canary';

    signatures: executeDurabilityCanary.Signatures;
  };
  apiName: 'executeDurabilityCanary';
  type: 'action';
  unsanitizedApiName: 'execute-durability-canary';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDurabilityCanary: executeDurabilityCanary = {
  apiName: 'executeDurabilityCanary',
  type: 'action',
  unsanitizedApiName: 'execute-durability-canary',
  osdkMetadata: $osdkMetadata,
};
