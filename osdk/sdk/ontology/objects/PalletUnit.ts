import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FreightManifest } from './FreightManifest.js';
import type { DockAssignment } from './DockAssignment.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace PalletUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentStage'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReconciled'
    | 'lastUpdated'
    | 'manifestId'
    | 'measuredWeightKg'
    | 'palletId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dockAssignments: DockAssignment.ObjectSet;
    readonly governorDecision: $SingleLinkAccessor<GovernorDecision>;
    readonly manifest: $SingleLinkAccessor<FreightManifest>;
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
     *   display name: 'CurrentStage'
     */
    readonly currentStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'IsReconciled'
     */
    readonly isReconciled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredWeightKg'
     */
    readonly measuredWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PalletId'
     */
    readonly palletId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PalletUnit, PalletUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PalletUnit.Props = keyof PalletUnit.Props,
  > = $Osdk.Instance<PalletUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PalletUnit.Props = keyof PalletUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PalletUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PalletUnit';
  primaryKeyApiName: 'palletId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PalletUnit.ObjectSet;
    props: PalletUnit.Props;
    linksType: PalletUnit.Links;
    strictProps: PalletUnit.StrictProps;
    requiredProps: 'palletId';
    apiName: 'PalletUnit';
    description: 'A physical pallet unit tracked through the freight handling pipeline from intake to loading.';
    displayName: 'Pallet Unit';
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
      dockAssignments: $ObjectMetadata.Link<DockAssignment, true>;
      governorDecision: $ObjectMetadata.Link<GovernorDecision, false>;
      manifest: $ObjectMetadata.Link<FreightManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'palletId';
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
       *   display name: 'CurrentStage'
       */
      currentStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsReconciled'
       */
      isReconciled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredWeightKg'
       */
      measuredWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PalletId'
       */
      palletId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PalletUnit';
    status: 'ACTIVE';
    titleProperty: 'palletId';
    type: 'object';
    visibility: undefined;
  };
}

export const PalletUnit = {
  type: 'object',
  apiName: 'PalletUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'palletId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PalletUnit',
  },
} satisfies PalletUnit & { internalDoNotUseMetadata: { rid: string } } as PalletUnit;
