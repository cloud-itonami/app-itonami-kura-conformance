import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConformanceRun } from './ConformanceRun.js';
import type { ContractAssertion } from './ContractAssertion.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProbeResult {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'executionMode'
    | 'failureMessage'
    | 'governanceStatus'
    | 'latencyMs'
    | 'passed'
    | 'probeResultId'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assertion: ContractAssertion.ObjectSet;
    readonly run: $SingleLinkAccessor<ConformanceRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FailureMessage'
     */
    readonly failureMessage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LatencyMs'
     */
    readonly latencyMs: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeResultId'
     */
    readonly probeResultId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProbeResult, ProbeResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProbeResult.Props = keyof ProbeResult.Props,
  > = $Osdk.Instance<ProbeResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProbeResult.Props = keyof ProbeResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProbeResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProbeResult';
  primaryKeyApiName: 'probeResultId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProbeResult.ObjectSet;
    props: ProbeResult.Props;
    linksType: ProbeResult.Links;
    strictProps: ProbeResult.StrictProps;
    requiredProps: 'probeResultId';
    apiName: 'ProbeResult';
    description: 'The outcome of evaluating a single contract assertion against a specific storage provider during a conformance run.';
    displayName: 'Probe Result';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assertion: $ObjectMetadata.Link<ContractAssertion, true>;
      run: $ObjectMetadata.Link<ConformanceRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'probeResultId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FailureMessage'
       */
      failureMessage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LatencyMs'
       */
      latencyMs: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeResultId'
       */
      probeResultId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProbeResult';
    status: 'ACTIVE';
    titleProperty: 'probeResultId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProbeResult = {
  type: 'object',
  apiName: 'ProbeResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'probeResultId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProbeResult',
  },
} satisfies ProbeResult & { internalDoNotUseMetadata: { rid: string } } as ProbeResult;
