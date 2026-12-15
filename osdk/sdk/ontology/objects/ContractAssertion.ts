import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProbeResult } from './ProbeResult.js';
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

export namespace ContractAssertion {
  export type PropertyKeys =
    | 'assertionCategory'
    | 'assertionId'
    | 'assertionName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAsync'
    | 'probeResultId'
    | 'updatedAt'
    | 'usesAdvanced'
    | 'validationDigest';

  export interface Links {
    readonly probeResults: $SingleLinkAccessor<ProbeResult>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssertionCategory'
     */
    readonly assertionCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssertionId'
     */
    readonly assertionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssertionName'
     */
    readonly assertionName: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAsync'
     */
    readonly isAsync: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeResultId'
     */
    readonly probeResultId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UsesAdvanced'
     */
    readonly usesAdvanced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ContractAssertion, ContractAssertion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractAssertion.Props = keyof ContractAssertion.Props,
  > = $Osdk.Instance<ContractAssertion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractAssertion.Props = keyof ContractAssertion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContractAssertion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContractAssertion';
  primaryKeyApiName: 'assertionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContractAssertion.ObjectSet;
    props: ContractAssertion.Props;
    linksType: ContractAssertion.Links;
    strictProps: ContractAssertion.StrictProps;
    requiredProps: 'assertionId';
    apiName: 'ContractAssertion';
    description: 'A single assertion from the kura shard-store contract specification, verifying a specific protocol behavior such as read-after-write durability or list completeness.';
    displayName: 'Contract Assertion';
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
      probeResults: $ObjectMetadata.Link<ProbeResult, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assertionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssertionCategory'
       */
      assertionCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssertionId'
       */
      assertionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssertionName'
       */
      assertionName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAsync'
       */
      isAsync: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeResultId'
       */
      probeResultId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UsesAdvanced'
       */
      usesAdvanced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ContractAssertion';
    status: 'ACTIVE';
    titleProperty: 'assertionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContractAssertion = {
  type: 'object',
  apiName: 'ContractAssertion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assertionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContractAssertion',
  },
} satisfies ContractAssertion & { internalDoNotUseMetadata: { rid: string } } as ContractAssertion;
