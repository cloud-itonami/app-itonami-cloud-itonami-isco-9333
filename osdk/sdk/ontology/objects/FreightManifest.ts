import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PalletUnit } from './PalletUnit.js';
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

export namespace FreightManifest {
  export type PropertyKeys =
    | 'assignedDocks'
    | 'createdAt'
    | 'declaredWeightKg'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightToleranceKg';

  export interface Links {
    readonly palletUnits: PalletUnit.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedDocks'
     */
    readonly assignedDocks: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredWeightKg'
     */
    readonly declaredWeightKg: $PropType['double'] | undefined;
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
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'];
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
     *   display name: 'WeightToleranceKg'
     */
    readonly weightToleranceKg: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FreightManifest, FreightManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FreightManifest.Props = keyof FreightManifest.Props,
  > = $Osdk.Instance<FreightManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FreightManifest.Props = keyof FreightManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FreightManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FreightManifest';
  primaryKeyApiName: 'manifestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FreightManifest.ObjectSet;
    props: FreightManifest.Props;
    linksType: FreightManifest.Links;
    strictProps: FreightManifest.StrictProps;
    requiredProps: 'manifestId';
    apiName: 'FreightManifest';
    description: 'A registered shipment manifest that declares expected weight and assigned docks for a freight handling operation.';
    displayName: 'Freight Manifest';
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
      palletUnits: $ObjectMetadata.Link<PalletUnit, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manifestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedDocks'
       */
      assignedDocks: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredWeightKg'
       */
      declaredWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'WeightToleranceKg'
       */
      weightToleranceKg: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FreightManifest';
    status: 'ACTIVE';
    titleProperty: 'manifestId';
    type: 'object';
    visibility: undefined;
  };
}

export const FreightManifest = {
  type: 'object',
  apiName: 'FreightManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manifestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FreightManifest',
  },
} satisfies FreightManifest & { internalDoNotUseMetadata: { rid: string } } as FreightManifest;
