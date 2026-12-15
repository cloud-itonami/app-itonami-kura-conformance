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
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durabilityCheckId: {
      displayName: 'DurabilityCheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    readSucceeded: {
      displayName: 'ReadSucceeded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    shardKey: {
      displayName: 'ShardKey';
      multiplicity: false;
      nullable: false;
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
   * Perform a scheduled canary write-and-read cycle against the target storage provider.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durabilityCheckId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly readSucceeded: ActionParam.PrimitiveType<'boolean'>;

    readonly shardKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writeSucceeded: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform a scheduled canary write-and-read cycle against the target storage provider.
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
 * Perform a scheduled canary write-and-read cycle against the target storage provider.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} durabilityCheckId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} readSucceeded
 * @param {ActionParam.PrimitiveType<"string">} shardKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} writeSucceeded
 */
export interface executeDurabilityCanary extends ActionDefinition<executeDurabilityCanary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDurabilityCanary';
    description: 'Perform a scheduled canary write-and-read cycle against the target storage provider.';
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
