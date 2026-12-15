import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateScreening {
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
    residentAlias: {
      displayName: 'ResidentAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteCode: {
      displayName: 'SiteCode';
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
    vitalsDiastolic: {
      displayName: 'VitalsDiastolic';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    vitalsRestingHeartRate: {
      displayName: 'VitalsRestingHeartRate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    vitalsSystolic: {
      displayName: 'VitalsSystolic';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Create a new resident screening record and dispatch the outreach robot to perform vitals capture at the designated community site.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly residentAlias: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vitalsDiastolic?: ActionParam.PrimitiveType<'integer'> | null;

    readonly vitalsRestingHeartRate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly vitalsSystolic?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new resident screening record and dispatch the outreach robot to perform vitals capture at the designated community site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new resident screening record and dispatch the outreach robot to perform vitals capture at the designated community site.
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
 * @param {ActionParam.PrimitiveType<"string">} residentAlias
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"string">} siteCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [vitalsDiastolic]
 * @param {ActionParam.PrimitiveType<"integer">} [vitalsRestingHeartRate]
 * @param {ActionParam.PrimitiveType<"integer">} [vitalsSystolic]
 */
export interface initiateScreening extends ActionDefinition<initiateScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateScreening';
    description: 'Create a new resident screening record and dispatch the outreach robot to perform vitals capture at the designated community site.';
    displayName: 'Initiate Screening';
    modifiedEntities: {
      ResidentScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateScreening.ParamsDefinition;
    rid: 'ri.action.initiate-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-screening';

    signatures: initiateScreening.Signatures;
  };
  apiName: 'initiateScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateScreening: initiateScreening = {
  apiName: 'initiateScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-screening',
  osdkMetadata: $osdkMetadata,
};
