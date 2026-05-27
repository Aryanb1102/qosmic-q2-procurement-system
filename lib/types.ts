export type RequestStage =
  | "Draft"
  | "Technical Review"
  | "RFQ"
  | "Vendor Selection"
  | "Approved"
  | "PO Ready";

export type PoStage =
  | "Issued"
  | "Acknowledged"
  | "In Production"
  | "Shipped"
  | "In Transit"
  | "Delivered"
  | "Inspected"
  | "Accepted/Rejected";

export type VendorStatus = "Preferred" | "Backup" | "Trial";

export type ApprovalRule = {
  label: string;
  min?: number;
  max?: number;
  approvers: string[];
  condition?: string;
};

export type InternalRequest = {
  id: string;
  partDescription: string;
  quantity: number;
  specs: string;
  requiredBy: string;
  budgetCode: string;
  designDocumentLink: string;
  requestType: "New" | "Reorder";
  subsystem: string;
  requester: string;
  technicalOwner: string;
  estimatedAmount: number;
  customMachined: boolean;
  catalogComponent: boolean;
  singleSource: boolean;
  justification: string;
  requiredAttachments: string[];
  lifecycle: RequestStage;
};

export type Vendor = {
  company: string;
  countryRegion: string;
  contacts: string[];
  capabilities: string[];
  relevantCategories: string[];
  pastPerformance: string;
  paymentTerms: string;
  leadTimeRange: string;
  moq: string;
  exportImportConstraints: string;
  status: VendorStatus;
};

export type QuoteComparison = {
  vendor: string;
  quotedPrice: number;
  leadTimeDays: number;
  technicalCompliance: number;
  moq: string;
  paymentTerms: string;
  warrantySupport: string;
  shippingImportRisk: number;
  quoteValidity: string;
  riskNotes: string;
};

export type PurchaseOrder = {
  poNumber: string;
  itemName: string;
  category: string;
  requester: string;
  technicalOwner: string;
  vendor: string;
  country: string;
  amountInr: number;
  budgetCode: string;
  status: PoStage;
  priority: "Critical" | "High" | "Medium";
  expectedShipDate: string;
  expectedDeliveryDate: string;
  approvalPath: string;
  riskFlag: string;
  inspectionStatus: string;
  nextAction: string;
  issuedDate: string;
  budgetAmount: number;
  criticalPath: boolean;
  insuranceRequired: boolean;
};

export type ShipmentRecord = {
  poNumber: string;
  itemName: string;
  countryOfOrigin: string;
  hsCode: string;
  invoiceValue: number;
  estimatedImportDuty: number;
  freightForwarder: string;
  awbTrackingNumber: string;
  customsBroker: string;
  customsStatus: string;
  insuranceRequired: boolean;
  insuredValue: number;
  highValueOpticsFlag: boolean;
  expectedClearanceDate: string;
  actualClearanceDate?: string;
  expectedDeliveryDate: string;
  documentsReceived: {
    invoice: boolean;
    packingList: boolean;
    coo: boolean;
    insurance: boolean;
    datasheetOrCoc: boolean;
  };
};

export type InspectionChecklistItem = {
  label: string;
  status: "Ready" | "Attention" | "Blocked";
};

export type NcrCase = {
  title: string;
  issueSummary: string;
  resolutionOptions: string[];
};

export type VendorScorecard = {
  vendor: string;
  completedOrders: number;
  rejectedOrdersLast10: number;
  lateCriticalDeliveries: number;
  missingDocumentationOrders: number;
  metrics: {
    onTimeDelivery: number;
    qualityAcceptance: number;
    technicalCompliance: number;
    responsiveness: number;
    costCompetitiveness: number;
    documentationCompleteness: number;
    escalationRecovery: number;
  };
};

export type AutomationMapRow = {
  processStep: string;
  aiCanAutomate: string;
  humanJudgment: string;
};

export type EmailTemplate = {
  title: string;
  subject: string;
  body: string;
};

export type CostLine = {
  layer: string;
  stack: string;
  monthlyCost: string;
  note: string;
};
