import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    followUpDate: {
      displayName: 'FollowUpDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    referralTimestamp: {
      displayName: 'ReferralTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralUrgency: {
      displayName: 'ReferralUrgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetProgram: {
      displayName: 'TargetProgram';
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
   * Generate a referral case from a screening result, routing the resident to an appropriate care program based on risk flags and urgency.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly referralStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly referralTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralUrgency: ActionParam.PrimitiveType<'string'>;

    readonly targetProgram: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a referral case from a screening result, routing the resident to an appropriate care program based on risk flags and urgency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a referral case from a screening result, routing the resident to an appropriate care program based on risk flags and urgency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [followUpDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproval]
 * @param {ActionParam.PrimitiveType<"string">} [referralStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} referralTimestamp
 * @param {ActionParam.PrimitiveType<"string">} referralUrgency
 * @param {ActionParam.PrimitiveType<"string">} targetProgram
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createReferral extends ActionDefinition<createReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createReferral';
    description: 'Generate a referral case from a screening result, routing the resident to an appropriate care program based on risk flags and urgency.';
    displayName: 'Create Referral';
    modifiedEntities: {
      ReferralCase: {
        created: true;
        modified: false;
      };
    };
    parameters: createReferral.ParamsDefinition;
    rid: 'ri.action.create-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-referral';

    signatures: createReferral.Signatures;
  };
  apiName: 'createReferral';
  type: 'action';
  unsanitizedApiName: 'create-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const createReferral: createReferral = {
  apiName: 'createReferral',
  type: 'action',
  unsanitizedApiName: 'create-referral',
  osdkMetadata: $osdkMetadata,
};
