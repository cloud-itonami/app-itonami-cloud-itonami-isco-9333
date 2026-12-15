export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9333" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-933-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freighthandlingisco9333" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9333" as const;
export const ONTOLOGY_DISPLAY_NAME = "Freight Handling Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9333 freight handling operations, modeling pallet intake, weight reconciliation, dock assignment, and governor-gated loading decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freight-handling-isco-9333-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FreightManifest": "manifestId",
  "PalletUnit": "palletId",
  "DockAssignment": "assignmentId",
  "GovernorDecision": "decisionId",
  "HandlingActor": "actorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-freight-manifest": {
    "objectType": "FreightManifest",
    "primaryKey": "manifestId"
  },
  "reconcile-pallet-weight": {
    "objectType": "PalletUnit",
    "primaryKey": "palletId"
  },
  "assign-dock-to-pallet": {
    "objectType": "DockAssignment",
    "primaryKey": "assignmentId"
  },
  "govern-pallet-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "approve-loading-operation": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
