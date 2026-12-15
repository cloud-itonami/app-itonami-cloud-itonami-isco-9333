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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9333 under ADR-2608130100 and ADR-0093.",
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

export const objFreightManifest = defineObject({
  apiName: "FreightManifest",
  displayName: "Freight Manifest",
  pluralDisplayName: "Freight Manifests",
  description: "A registered shipment manifest that declares expected weight and assigned docks for a freight handling operation.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    declaredWeightKg: dbl(),
    weightToleranceKg: dbl(),
    assignedDocks: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPalletUnit = defineObject({
  apiName: "PalletUnit",
  displayName: "Pallet Unit",
  pluralDisplayName: "Pallet Units",
  description: "A physical pallet unit tracked through the freight handling pipeline from intake to loading.",
  primaryKeyPropertyApiName: "palletId",
  titlePropertyApiName: "palletId",
  implementsInterfaces: interfaceMapping,
  properties: {
    palletId: str(),
    measuredWeightKg: dbl(),
    currentStage: str(),
    isReconciled: bool(),
    lastUpdated: ts(),
    manifestId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockAssignment = defineObject({
  apiName: "DockAssignment",
  displayName: "Dock Assignment",
  pluralDisplayName: "Dock Assignments",
  description: "A proposed or confirmed dock assignment linking a pallet to a specific loading bay.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    dockIdentifier: str(),
    isAuthorized: bool(),
    assignedAt: ts(),
    palletId: str(),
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
  description: "A decision record produced by the freight handling governor after evaluating reconciliation and membership invariants.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    requiresHumanApproval: bool(),
    decidedAt: ts(),
    actorId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHandlingActor = defineObject({
  apiName: "HandlingActor",
  displayName: "Handling Actor",
  pluralDisplayName: "Handling Actors",
  description: "An operator or automated actor registered to perform freight handling tasks under governor supervision.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    certificationLevel: int(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a state transition or decision in the freight handling pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManifestContainsPallet = defineLink({
  apiName: "manifestContainsPallet",
  one: {
    object: objFreightManifest,
    metadata: {
      apiName: "palletUnits",
      displayName: "palletUnits",
      pluralDisplayName: "palletUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPalletUnit,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkPalletAssignedToDock = defineLink({
  apiName: "palletAssignedToDock",
  one: {
    object: objPalletUnit,
    metadata: {
      apiName: "dockAssignments",
      displayName: "dockAssignments",
      pluralDisplayName: "dockAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDockAssignment,
    metadata: {
      apiName: "pallet",
      displayName: "pallet",
      pluralDisplayName: "pallet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "palletId",
});

export const linkGovernorDecidedOnPallet = defineLink({
  apiName: "governorDecidedOnPallet",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "palletUnits",
      displayName: "palletUnits",
      pluralDisplayName: "palletUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPalletUnit,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkActorExecutedDecision = defineLink({
  apiName: "actorExecutedDecision",
  one: {
    object: objHandlingActor,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterFreightManifest = defineCreateObjectAction({
  objectType: objFreightManifest,
  apiName: "register-freight-manifest",
  displayName: "Register Freight Manifest",
  description: "Registers a new freight manifest with declared weight, tolerance band, and assigned dock set.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    declaredWeightKg: reqDbl(),
    weightToleranceKg: reqDbl(),
    assignedDocks: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcilePalletWeight = defineCreateObjectAction({
  objectType: objPalletUnit,
  apiName: "reconcile-pallet-weight",
  displayName: "Reconcile Pallet Weight",
  description: "Compares measured pallet weight against the manifest tolerance band and sets the isReconciled flag.",
  status: "active",
  parameterConfiguration: {
    palletId: reqStr(),
    measuredWeightKg: reqDbl(),
    currentStage: reqStr(),
    isReconciled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignDockToPallet = defineCreateObjectAction({
  objectType: objDockAssignment,
  apiName: "assign-dock-to-pallet",
  displayName: "Assign Dock to Pallet",
  description: "Proposes a dock assignment for a pallet and validates membership against the manifest's assigned-docks set.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    dockIdentifier: reqStr(),
    isAuthorized: reqBool(),
    assignedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernPalletDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "govern-pallet-decision",
  displayName: "Govern Pallet Decision",
  description: "Evaluates reconciliation and dock membership invariants and produces a commit, hold, or reject decision.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveLoadingOperation = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-loading-operation",
  displayName: "Approve Loading Operation",
  description: "Records human approval for a governor decision that requires explicit authorization before robot dispatch.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable audit record to the ledger for any pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
