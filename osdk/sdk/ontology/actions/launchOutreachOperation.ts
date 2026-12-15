import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchOutreachOperation {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorOversight: {
      displayName: 'GovernorOversight';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationName: {
      displayName: 'OperationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationTimestamp: {
      displayName: 'OperationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotAssignment: {
      displayName: 'RobotAssignment';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Plan and initiate a new outreach operation, assigning a robot and scheduling visits to target community sites.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorOversight?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationName: ActionParam.PrimitiveType<'string'>;

    readonly operationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotAssignment?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Plan and initiate a new outreach operation, assigning a robot and scheduling visits to target community sites.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchOutreachOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchOutreachOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Plan and initiate a new outreach operation, assigning a robot and scheduling visits to target community sites.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorOversight]
 * @param {ActionParam.PrimitiveType<"string">} operationName
 * @param {ActionParam.PrimitiveType<"timestamp">} operationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [robotAssignment]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchOutreachOperation extends ActionDefinition<launchOutreachOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchOutreachOperation';
    description: 'Plan and initiate a new outreach operation, assigning a robot and scheduling visits to target community sites.';
    displayName: 'Launch Outreach Operation';
    modifiedEntities: {
      OutreachOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: launchOutreachOperation.ParamsDefinition;
    rid: 'ri.action.launch-outreach-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-outreach-operation';

    signatures: launchOutreachOperation.Signatures;
  };
  apiName: 'launchOutreachOperation';
  type: 'action';
  unsanitizedApiName: 'launch-outreach-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchOutreachOperation: launchOutreachOperation = {
  apiName: 'launchOutreachOperation',
  type: 'action',
  unsanitizedApiName: 'launch-outreach-operation',
  osdkMetadata: $osdkMetadata,
};
