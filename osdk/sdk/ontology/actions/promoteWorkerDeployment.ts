import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteWorkerDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compatibilityDate: {
      displayName: 'CompatibilityDate';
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
    cronSchedule: {
      displayName: 'CronSchedule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentId: {
      displayName: 'DeploymentId';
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
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a worker deployment as live and enable its cron schedule for conformance runs.
   */
  export interface Params {
    readonly compatibilityDate: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cronSchedule: ActionParam.PrimitiveType<'string'>;

    readonly deploymentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a worker deployment as live and enable its cron schedule for conformance runs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteWorkerDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteWorkerDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a worker deployment as live and enable its cron schedule for conformance runs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} compatibilityDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cronSchedule
 * @param {ActionParam.PrimitiveType<"string">} deploymentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface promoteWorkerDeployment extends ActionDefinition<promoteWorkerDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteWorkerDeployment';
    description: 'Mark a worker deployment as live and enable its cron schedule for conformance runs.';
    displayName: 'Promote Worker Deployment';
    modifiedEntities: {
      WorkerDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteWorkerDeployment.ParamsDefinition;
    rid: 'ri.action.promote-worker-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-worker-deployment';

    signatures: promoteWorkerDeployment.Signatures;
  };
  apiName: 'promoteWorkerDeployment';
  type: 'action';
  unsanitizedApiName: 'promote-worker-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteWorkerDeployment: promoteWorkerDeployment = {
  apiName: 'promoteWorkerDeployment',
  type: 'action',
  unsanitizedApiName: 'promote-worker-deployment',
  osdkMetadata: $osdkMetadata,
};
