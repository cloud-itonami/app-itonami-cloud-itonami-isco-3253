import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3253 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResidentScreening = defineObject({
  apiName: "ResidentScreening",
  displayName: "Resident Screening Record",
  pluralDisplayName: "Resident Screening Records",
  description: "A screening event performed by the outreach robot at a community site, capturing basic vitals and health intake data for a resident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentAlias: str(),
    screeningTimestamp: ts(),
    siteCode: str(),
    vitalsSystolic: int(),
    vitalsDiastolic: int(),
    vitalsRestingHeartRate: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralCase = defineObject({
  apiName: "ReferralCase",
  displayName: "Referral Case",
  pluralDisplayName: "Referral Cases",
  description: "A referral created from a screening result, routing the resident to an appropriate care provider or program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralTimestamp: ts(),
    targetProgram: str(),
    referralUrgency: str(),
    referralStatus: str(),
    followUpDate: ts(),
    governorApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunitySite = defineObject({
  apiName: "CommunitySite",
  displayName: "Community Site",
  pluralDisplayName: "Community Sites",
  description: "A physical location where outreach and screening activities are conducted by the robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    active: bool(),
    lastRobotVisit: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareAccessGap = defineObject({
  apiName: "CareAccessGap",
  displayName: "Care Access Gap",
  pluralDisplayName: "Care Access Gaps",
  description: "An identified gap in healthcare access for a community, tracked for follow-up and equity monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gapDescription: str(),
    gapCategory: str(),
    affectedPopulationEstimate: int(),
    severity: str(),
    identifiedTimestamp: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An approval or denial issued by the Community Health Governor for a safety-critical or high-risk action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    decisionRationale: str(),
    humanSignOff: bool(),
    actionType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutreachOperation = defineObject({
  apiName: "OutreachOperation",
  displayName: "Outreach Operation",
  pluralDisplayName: "Outreach Operations",
  description: "A planned or executed outreach operation combining screening, referral, and follow-up activities at a community site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationName: str(),
    operationTimestamp: ts(),
    status: str(),
    robotAssignment: str(),
    governorOversight: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScreeningToReferral = defineLink({
  apiName: "screeningToReferral",
  one: {
    object: objResidentScreening,
    metadata: {
      apiName: "referralCases",
      displayName: "referralCases",
      pluralDisplayName: "referralCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralCase,
    metadata: {
      apiName: "sourceScreening",
      displayName: "sourceScreening",
      pluralDisplayName: "sourceScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteToScreening = defineLink({
  apiName: "siteToScreening",
  one: {
    object: objCommunitySite,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentScreening,
    metadata: {
      apiName: "hostSite",
      displayName: "hostSite",
      pluralDisplayName: "hostSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationToSite = defineLink({
  apiName: "operationToSite",
  one: {
    object: objOutreachOperation,
    metadata: {
      apiName: "targetSites",
      displayName: "targetSites",
      pluralDisplayName: "targetSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunitySite,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGapToReferral = defineLink({
  apiName: "gapToReferral",
  one: {
    object: objCareAccessGap,
    metadata: {
      apiName: "relatedReferrals",
      displayName: "relatedReferrals",
      pluralDisplayName: "relatedReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralCase,
    metadata: {
      apiName: "addressedGap",
      displayName: "addressedGap",
      pluralDisplayName: "addressedGap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionToOperation = defineLink({
  apiName: "decisionToOperation",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedOperations",
      displayName: "governedOperations",
      pluralDisplayName: "governedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachOperation,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateScreening = defineCreateObjectAction({
  objectType: objResidentScreening,
  apiName: "initiate-screening",
  displayName: "Initiate Screening",
  description: "Create a new resident screening record and dispatch the outreach robot to perform vitals capture at the designated community site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residentAlias: reqStr(),
    screeningTimestamp: reqTs(),
    siteCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateReferral = defineCreateObjectAction({
  objectType: objReferralCase,
  apiName: "create-referral",
  displayName: "Create Referral",
  description: "Generate a referral case from a screening result, routing the resident to an appropriate care program based on risk flags and urgency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralTimestamp: reqTs(),
    targetProgram: reqStr(),
    referralUrgency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Record a governor approval for a safety-critical action, requiring human sign-off when operating near vulnerable residents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    decisionRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIdentifyAccessGap = defineCreateObjectAction({
  objectType: objCareAccessGap,
  apiName: "identify-access-gap",
  displayName: "Identify Access Gap",
  description: "Log a newly identified healthcare access gap in a community, categorizing it and estimating affected population.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gapDescription: reqStr(),
    gapCategory: reqStr(),
    affectedPopulationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchOutreachOperation = defineCreateObjectAction({
  objectType: objOutreachOperation,
  apiName: "launch-outreach-operation",
  displayName: "Launch Outreach Operation",
  description: "Plan and initiate a new outreach operation, assigning a robot and scheduling visits to target community sites.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationName: reqStr(),
    operationTimestamp: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
