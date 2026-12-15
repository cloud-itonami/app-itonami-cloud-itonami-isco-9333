import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcilePalletWeight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStage: {
      displayName: 'CurrentStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionId: {
      displayName: 'DecisionId';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    measuredWeightKg: {
      displayName: 'MeasuredWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    palletId: {
      displayName: 'PalletId';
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
   * Compares measured pallet weight against the manifest tolerance band and sets the isReconciled flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStage: ActionParam.PrimitiveType<'string'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly measuredWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly palletId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compares measured pallet weight against the manifest tolerance band and sets the isReconciled flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcilePalletWeight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcilePalletWeight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compares measured pallet weight against the manifest tolerance band and sets the isReconciled flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentStage
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReconciled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"double">} measuredWeightKg
 * @param {ActionParam.PrimitiveType<"string">} palletId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcilePalletWeight extends ActionDefinition<reconcilePalletWeight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcilePalletWeight';
    description: 'Compares measured pallet weight against the manifest tolerance band and sets the isReconciled flag.';
    displayName: 'Reconcile Pallet Weight';
    modifiedEntities: {
      PalletUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcilePalletWeight.ParamsDefinition;
    rid: 'ri.action.reconcile-pallet-weight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-pallet-weight';

    signatures: reconcilePalletWeight.Signatures;
  };
  apiName: 'reconcilePalletWeight';
  type: 'action';
  unsanitizedApiName: 'reconcile-pallet-weight';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcilePalletWeight: reconcilePalletWeight = {
  apiName: 'reconcilePalletWeight',
  type: 'action',
  unsanitizedApiName: 'reconcile-pallet-weight',
  osdkMetadata: $osdkMetadata,
};
