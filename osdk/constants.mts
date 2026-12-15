export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3253" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-325-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityhealthoutreach" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3253" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Health Outreach Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 3253 Community Health Workers: screening, referral, and follow-up operations governed by a Community Health Governor with robotics safety constraints." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-health-outreach-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentScreening": "entityId",
  "ReferralCase": "entityId",
  "CommunitySite": "entityId",
  "CareAccessGap": "entityId",
  "GovernorDecision": "entityId",
  "OutreachOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-screening": {
    "objectType": "ResidentScreening",
    "primaryKey": "entityId"
  },
  "create-referral": {
    "objectType": "ReferralCase",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "identify-access-gap": {
    "objectType": "CareAccessGap",
    "primaryKey": "entityId"
  },
  "launch-outreach-operation": {
    "objectType": "OutreachOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
