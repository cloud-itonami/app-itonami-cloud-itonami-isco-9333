import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFreightManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedDocks: {
      displayName: 'AssignedDocks';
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
    declaredWeightKg: {
      displayName: 'DeclaredWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    manifestId: {
      displayName: 'ManifestId';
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
    weightToleranceKg: {
      displayName: 'WeightToleranceKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Registers a new freight manifest with declared weight, tolerance band, and assigned dock set.
   */
  export interface Params {
    readonly assignedDocks: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightToleranceKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new freight manifest with declared weight, tolerance band, and assigned dock set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFreightManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFreightManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new freight manifest with declared weight, tolerance band, and assigned dock set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedDocks
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} declaredWeightKg
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightToleranceKg
 */
export interface registerFreightManifest extends ActionDefinition<registerFreightManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFreightManifest';
    description: 'Registers a new freight manifest with declared weight, tolerance band, and assigned dock set.';
    displayName: 'Register Freight Manifest';
    modifiedEntities: {
      FreightManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFreightManifest.ParamsDefinition;
    rid: 'ri.action.register-freight-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-freight-manifest';

    signatures: registerFreightManifest.Signatures;
  };
  apiName: 'registerFreightManifest';
  type: 'action';
  unsanitizedApiName: 'register-freight-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFreightManifest: registerFreightManifest = {
  apiName: 'registerFreightManifest',
  type: 'action',
  unsanitizedApiName: 'register-freight-manifest',
  osdkMetadata: $osdkMetadata,
};
