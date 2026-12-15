import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorageProvider } from './StorageProvider.js';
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

export namespace DurabilityCheck {
  export type PropertyKeys =
    | 'checkedAt'
    | 'createdAt'
    | 'durabilityCheckId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'readSucceeded'
    | 'shardKey'
    | 'updatedAt'
    | 'validationDigest'
    | 'writeSucceeded';

  export interface Links {
    readonly provider: StorageProvider.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurabilityCheckId'
     */
    readonly durabilityCheckId: $PropType['string'];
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
     *   display name: 'ReadSucceeded'
     */
    readonly readSucceeded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShardKey'
     */
    readonly shardKey: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WriteSucceeded'
     */
    readonly writeSucceeded: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DurabilityCheck, DurabilityCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DurabilityCheck.Props = keyof DurabilityCheck.Props,
  > = $Osdk.Instance<DurabilityCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DurabilityCheck.Props = keyof DurabilityCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DurabilityCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DurabilityCheck';
  primaryKeyApiName: 'durabilityCheckId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DurabilityCheck.ObjectSet;
    props: DurabilityCheck.Props;
    linksType: DurabilityCheck.Links;
    strictProps: DurabilityCheck.StrictProps;
    requiredProps: 'durabilityCheckId';
    apiName: 'DurabilityCheck';
    description: "A scheduled canary write-and-read cycle that verifies data persists correctly across the storage provider's durability guarantees.";
    displayName: 'Durability Check';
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
      provider: $ObjectMetadata.Link<StorageProvider, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'durabilityCheckId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurabilityCheckId'
       */
      durabilityCheckId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ReadSucceeded'
       */
      readSucceeded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShardKey'
       */
      shardKey: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WriteSucceeded'
       */
      writeSucceeded: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.DurabilityCheck';
    status: 'ACTIVE';
    titleProperty: 'durabilityCheckId';
    type: 'object';
    visibility: undefined;
  };
}

export const DurabilityCheck = {
  type: 'object',
  apiName: 'DurabilityCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'durabilityCheckId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DurabilityCheck',
  },
} satisfies DurabilityCheck & { internalDoNotUseMetadata: { rid: string } } as DurabilityCheck;
