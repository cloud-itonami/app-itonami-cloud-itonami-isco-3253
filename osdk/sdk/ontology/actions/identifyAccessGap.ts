import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace identifyAccessGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedPopulationEstimate: {
      displayName: 'AffectedPopulationEstimate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    gapCategory: {
      displayName: 'GapCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gapDescription: {
      displayName: 'GapDescription';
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
    identifiedTimestamp: {
      displayName: 'IdentifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Log a newly identified healthcare access gap in a community, categorizing it and estimating affected population.
   */
  export interface Params {
    readonly affectedPopulationEstimate: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapCategory: ActionParam.PrimitiveType<'string'>;

    readonly gapDescription: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a newly identified healthcare access gap in a community, categorizing it and estimating affected population.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: identifyAccessGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<identifyAccessGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a newly identified healthcare access gap in a community, categorizing it and estimating affected population.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedPopulationEstimate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gapCategory
 * @param {ActionParam.PrimitiveType<"string">} gapDescription
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface identifyAccessGap extends ActionDefinition<identifyAccessGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'identifyAccessGap';
    description: 'Log a newly identified healthcare access gap in a community, categorizing it and estimating affected population.';
    displayName: 'Identify Access Gap';
    modifiedEntities: {
      CareAccessGap: {
        created: true;
        modified: false;
      };
    };
    parameters: identifyAccessGap.ParamsDefinition;
    rid: 'ri.action.identify-access-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'identify-access-gap';

    signatures: identifyAccessGap.Signatures;
  };
  apiName: 'identifyAccessGap';
  type: 'action';
  unsanitizedApiName: 'identify-access-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const identifyAccessGap: identifyAccessGap = {
  apiName: 'identifyAccessGap',
  type: 'action',
  unsanitizedApiName: 'identify-access-gap',
  osdkMetadata: $osdkMetadata,
};
