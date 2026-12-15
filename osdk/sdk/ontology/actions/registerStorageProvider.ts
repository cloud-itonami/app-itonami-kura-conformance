import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStorageProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bucketName: {
      displayName: 'BucketName';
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
    durabilityCheckId: {
      displayName: 'DurabilityCheckId';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerName: {
      displayName: 'ProviderName';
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
    transportProtocol: {
      displayName: 'TransportProtocol';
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
  };

  /**
   * Add a new storage provider (R2 or B2) to the conformance testing roster.
   */
  export interface Params {
    readonly bucketName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durabilityCheckId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transportProtocol: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new storage provider (R2 or B2) to the conformance testing roster.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStorageProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStorageProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new storage provider (R2 or B2) to the conformance testing roster.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bucketName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [durabilityCheckId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} transportProtocol
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStorageProvider extends ActionDefinition<registerStorageProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStorageProvider';
    description: 'Add a new storage provider (R2 or B2) to the conformance testing roster.';
    displayName: 'Register Storage Provider';
    modifiedEntities: {
      StorageProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStorageProvider.ParamsDefinition;
    rid: 'ri.action.register-storage-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-storage-provider';

    signatures: registerStorageProvider.Signatures;
  };
  apiName: 'registerStorageProvider';
  type: 'action';
  unsanitizedApiName: 'register-storage-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStorageProvider: registerStorageProvider = {
  apiName: 'registerStorageProvider',
  type: 'action',
  unsanitizedApiName: 'register-storage-provider',
  osdkMetadata: $osdkMetadata,
};
