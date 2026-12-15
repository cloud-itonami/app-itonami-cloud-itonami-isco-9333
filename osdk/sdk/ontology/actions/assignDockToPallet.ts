import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignDockToPallet {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assignmentId: {
      displayName: 'AssignmentId';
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
    dockIdentifier: {
      displayName: 'DockIdentifier';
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
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    palletId: {
      displayName: 'PalletId';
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
  };

  /**
   * Proposes a dock assignment for a pallet and validates membership against the manifest's assigned-docks set.
   */
  export interface Params {
    readonly assignedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dockIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized: ActionParam.PrimitiveType<'boolean'>;

    readonly palletId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a dock assignment for a pallet and validates membership against the manifest's assigned-docks set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignDockToPallet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignDockToPallet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a dock assignment for a pallet and validates membership against the manifest's assigned-docks set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignedAt
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dockIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAuthorized
 * @param {ActionParam.PrimitiveType<"string">} [palletId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignDockToPallet extends ActionDefinition<assignDockToPallet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignDockToPallet';
    description: "Proposes a dock assignment for a pallet and validates membership against the manifest's assigned-docks set.";
    displayName: 'Assign Dock to Pallet';
    modifiedEntities: {
      DockAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignDockToPallet.ParamsDefinition;
    rid: 'ri.action.assign-dock-to-pallet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-dock-to-pallet';

    signatures: assignDockToPallet.Signatures;
  };
  apiName: 'assignDockToPallet';
  type: 'action';
  unsanitizedApiName: 'assign-dock-to-pallet';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignDockToPallet: assignDockToPallet = {
  apiName: 'assignDockToPallet',
  type: 'action',
  unsanitizedApiName: 'assign-dock-to-pallet',
  osdkMetadata: $osdkMetadata,
};
