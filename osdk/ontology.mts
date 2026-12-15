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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7123 under ADR-2608130100 and ADR-0093.",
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

export const objPlasteringCrew = defineObject({
  apiName: "PlasteringCrew",
  displayName: "Plastering Crew",
  pluralDisplayName: "Plastering Crews",
  description: "A registered plastering crew entity that performs site finishing work under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    certificationLevel: str(),
    activeSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobSite = defineObject({
  apiName: "JobSite",
  displayName: "Job Site",
  pluralDisplayName: "Job Sites",
  description: "A physical plastering work location tracked by the scheduling robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteAddress: str(),
    plasterAreaSquareMeters: dbl(),
    estimatedCompletionDate: ts(),
    siteStatus: str(),
    governorApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A material procurement record for plaster, binders, and finishing supplies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantityKilograms: dbl(),
    orderedAt: ts(),
    isDelivered: bool(),
    supplierCode: str(),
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
  description: "An immutable audit record of a governor gate decision within the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    isHardInvariant: bool(),
    rationale: str(),
    actorNodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlasteringTask = defineObject({
  apiName: "PlasteringTask",
  displayName: "Plastering Task",
  pluralDisplayName: "Plastering Tasks",
  description: "A discrete unit of plastering work assigned to a crew at a job site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    startedAt: ts(),
    isCompleted: bool(),
    priorityRank: int(),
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
  description: "An append-only ledger record capturing state transitions in the plasterer actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transitionNode: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToSite = defineLink({
  apiName: "crewAssignedToSite",
  one: {
    object: objPlasteringCrew,
    metadata: {
      apiName: "assignedSites",
      displayName: "assignedSites",
      pluralDisplayName: "assignedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskBelongsToSite = defineLink({
  apiName: "taskBelongsToSite",
  one: {
    object: objPlasteringTask,
    metadata: {
      apiName: "siteTasks",
      displayName: "siteTasks",
      pluralDisplayName: "siteTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderedForSite = defineLink({
  apiName: "supplyOrderedForSite",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "siteSupplies",
      displayName: "siteSupplies",
      pluralDisplayName: "siteSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewedTask = defineLink({
  apiName: "governorReviewedTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedTasks",
      displayName: "reviewedTasks",
      pluralDisplayName: "reviewedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlasteringTask,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decisionLedgerEntries",
      displayName: "decisionLedgerEntries",
      pluralDisplayName: "decisionLedgerEntries",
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
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPlasteringCrew = defineCreateObjectAction({
  objectType: objPlasteringCrew,
  apiName: "register-plastering-crew",
  displayName: "Register Plastering Crew",
  description: "Creates a new plastering crew record with initial certification and member data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    memberCount: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePlasteringTask = defineCreateObjectAction({
  objectType: objPlasteringTask,
  apiName: "schedule-plastering-task",
  displayName: "Schedule Plastering Task",
  description: "Creates and assigns a new plastering task to a job site with priority ranking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Places a new material procurement order linked to a job site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantityKilograms: reqDbl(),
    orderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Records a governor gate outcome (ok, escalate, hold, reject) for a task or site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    isHardInvariant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable state-transition record to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transitionNode: reqStr(),
    recordedAt: reqTs(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
