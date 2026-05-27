import {
  ApprovalRule,
  AutomationMapRow,
  CostLine,
  EmailTemplate,
  InspectionChecklistItem,
  InternalRequest,
  NcrCase,
  PurchaseOrder,
  QuoteComparison,
  ShipmentRecord,
  Vendor,
  VendorScorecard,
} from "@/lib/types";

export const requestLifecycle = [
  "Draft",
  "Technical Review",
  "RFQ",
  "Vendor Selection",
  "Approved",
  "PO Ready",
] as const;

export const poLifecycle = [
  "Issued",
  "Acknowledged",
  "In Production",
  "Shipped",
  "In Transit",
  "Delivered",
  "Inspected",
  "Accepted/Rejected",
] as const;

export const approvalRules: ApprovalRule[] = [
  {
    label: "Under ₹25,000",
    max: 25000,
    approvers: ["Requester", "Ops review"],
  },
  {
    label: "₹25,000-₹1,00,000",
    min: 25000,
    max: 100000,
    approvers: ["Ops", "Technical owner approval"],
  },
  {
    label: "₹1,00,000-₹3,00,000",
    min: 100000,
    max: 300000,
    approvers: ["Founder approval required"],
  },
  {
    label: "Above ₹3,00,000",
    min: 300000,
    approvers: ["Founder", "Finance review", "Second vendor quote mandatory"],
  },
  {
    label: "Custom machining override",
    approvers: ["Technical drawing approval mandatory"],
    condition: "Custom-machined part",
  },
  {
    label: "Single-source override",
    approvers: ["Written justification mandatory"],
    condition: "Single-source vendor",
  },
];

export const internalRequest: InternalRequest = {
  id: "REQ-014",
  partDescription: "50 cm telescope mounting adapter, custom-machined aluminum bracket",
  quantity: 6,
  specs: "6061-T6 aluminum, hard anodized black, critical bores +/-0.02 mm, flatness on mating face, optical axis reference, Ra 1.6 um on alignment faces",
  requiredBy: "2026-07-20",
  budgetCode: "OPT-MECH-26Q3",
  designDocumentLink: "https://example.com/designs/telescope-adapter-rev-b",
  requestType: "New",
  subsystem: "Ground Station Structure",
  requester: "Aarav Menon",
  technicalOwner: "Nisha Rao",
  estimatedAmount: 185000,
  customMachined: true,
  catalogComponent: false,
  singleSource: false,
  justification: "Needed to mount evaluation telescope into the pointing stack before integration dry-run.",
  requiredAttachments: ["Drawing PDF", "STEP file", "Tolerance stack note", "Assembly interface screenshot"],
  lifecycle: "Technical Review",
};

export const machiningChecklist: InspectionChecklistItem[] = [
  { label: "drawing revision number included", status: "Ready" },
  { label: "material grade specified", status: "Ready" },
  { label: "surface finish specified", status: "Ready" },
  { label: "critical tolerances marked", status: "Ready" },
  { label: "datums defined", status: "Ready" },
  { label: "thread sizes and depths specified", status: "Ready" },
  { label: "coating/anodizing specified", status: "Ready" },
  { label: "flatness/perpendicularity requirements included", status: "Ready" },
  { label: "mounting hole pattern verified", status: "Ready" },
  { label: "optical axis/centerline marked if relevant", status: "Ready" },
  { label: "quantity and units clear", status: "Ready" },
  { label: "STEP/DXF/PDF attached", status: "Ready" },
  { label: "inspection dimensions identified", status: "Attention" },
  { label: "mating interfaces checked against assembly design", status: "Ready" },
];

export const vendors: Vendor[] = [
  {
    company: "Shenzhen Precise Motion",
    countryRegion: "China",
    contacts: ["lin@spmotion.example", "+86-755-555-0180"],
    capabilities: ["5-axis machining", "Anodizing", "Low-volume fixtures"],
    relevantCategories: ["machining", "optics mounts"],
    pastPerformance: "2 of last 3 jobs on-time; strong DFM feedback.",
    paymentTerms: "50% advance / 50% before dispatch",
    leadTimeRange: "3-5 weeks",
    moq: "1 lot",
    exportImportConstraints: "Requires detailed end-use note for optical assemblies.",
    status: "Preferred",
  },
  {
    company: "Munich OptoFab",
    countryRegion: "Europe",
    contacts: ["sales@optofab.example", "+49-89-555-021"],
    capabilities: ["Precision optical mounts", "Tight tolerance machining", "Metrology reports"],
    relevantCategories: ["optics", "machining", "photonics"],
    pastPerformance: "Excellent quality, slower paperwork turnaround.",
    paymentTerms: "Net 30 after dispatch",
    leadTimeRange: "5-7 weeks",
    moq: "2 units",
    exportImportConstraints: "Dual-use review can add 1 week.",
    status: "Preferred",
  },
  {
    company: "Bengaluru Servo Systems",
    countryRegion: "India",
    contacts: ["po@bss.example", "+91-80-4400-2000"],
    capabilities: ["FSM fixtures", "Encoder assemblies", "Rapid machining"],
    relevantCategories: ["FSMs", "encoders", "machining", "electronics"],
    pastPerformance: "Fast iterations, one NCR closed with rework.",
    paymentTerms: "30 days credit",
    leadTimeRange: "2-4 weeks",
    moq: "Prototype-friendly",
    exportImportConstraints: "No major constraints for domestic procurement.",
    status: "Preferred",
  },
  {
    company: "California Photonics Supply",
    countryRegion: "US",
    contacts: ["rfq@caps.example", "+1-408-555-2900"],
    capabilities: ["InGaAs detectors", "Photonics modules", "Support contracts"],
    relevantCategories: ["photonics", "optics", "electronics"],
    pastPerformance: "Reliable support, premium pricing.",
    paymentTerms: "100% upfront for evaluation units",
    leadTimeRange: "6-10 weeks",
    moq: "1",
    exportImportConstraints: "ECCN screening and export statement required.",
    status: "Backup",
  },
  {
    company: "Vadodara Catalog Controls",
    countryRegion: "India",
    contacts: ["inside@vcc.example", "+91-265-555-7111"],
    capabilities: ["Catalog optics hardware", "Breadboards", "Isolation parts"],
    relevantCategories: ["optics", "electronics", "catalog"],
    pastPerformance: "Consistent, good documentation.",
    paymentTerms: "Against invoice",
    leadTimeRange: "1-2 weeks",
    moq: "Standard pack",
    exportImportConstraints: "Domestic distributor; no import burden.",
    status: "Preferred",
  },
  {
    company: "Zurich Encoder Works",
    countryRegion: "Europe",
    contacts: ["team@zew.example", "+41-44-555-1991"],
    capabilities: ["High-resolution encoders", "Calibration certificates"],
    relevantCategories: ["encoders", "electronics"],
    pastPerformance: "Trial vendor, technically promising.",
    paymentTerms: "50% advance",
    leadTimeRange: "8-12 weeks",
    moq: "2 units",
    exportImportConstraints: "Certificate package needed for customs.",
    status: "Trial",
  },
];

export const rfqQuotes: QuoteComparison[] = [
  {
    vendor: "Bengaluru Servo Systems",
    quotedPrice: 172000,
    leadTimeDays: 24,
    technicalCompliance: 92,
    moq: "6 units",
    paymentTerms: "30 days credit",
    warrantySupport: "Rework support within 15 days",
    shippingImportRisk: 2,
    quoteValidity: "21 days",
    riskNotes: "Needs final gauge dimension callout before release.",
  },
  {
    vendor: "Shenzhen Precise Motion",
    quotedPrice: 146000,
    leadTimeDays: 31,
    technicalCompliance: 84,
    moq: "1 lot",
    paymentTerms: "50/50",
    warrantySupport: "Remake on dimensional NCR",
    shippingImportRisk: 4,
    quoteValidity: "14 days",
    riskNotes: "Import paperwork and customs variability could affect schedule.",
  },
  {
    vendor: "Munich OptoFab",
    quotedPrice: 208000,
    leadTimeDays: 28,
    technicalCompliance: 97,
    moq: "2 units",
    paymentTerms: "Net 30",
    warrantySupport: "Full metrology package and remake clause",
    shippingImportRisk: 3,
    quoteValidity: "30 days",
    riskNotes: "Price is above budget guardrail; strongest technical confidence.",
  },
];

export const purchaseOrders: PurchaseOrder[] = [
  {
    poNumber: "PO-001",
    itemName: "Fast Steering Mirror evaluation unit",
    category: "FSMs",
    requester: "Aarav Menon",
    technicalOwner: "Priya Singh",
    vendor: "Bengaluru Servo Systems",
    country: "India",
    amountInr: 98000,
    budgetCode: "ACS-FSM-26Q2",
    status: "Acknowledged",
    priority: "High",
    expectedShipDate: "2026-05-29",
    expectedDeliveryDate: "2026-06-03",
    approvalPath: "Ops + technical owner approval",
    riskFlag: "DFM feedback pending on connector strain relief",
    inspectionStatus: "Awaiting receipt",
    nextAction: "Confirm test connector pinout with vendor",
    issuedDate: "2026-05-22",
    budgetAmount: 90000,
    criticalPath: true,
    insuranceRequired: false,
  },
  {
    poNumber: "PO-002",
    itemName: "50cm telescope mounting adapter custom machining",
    category: "machining",
    requester: "Aarav Menon",
    technicalOwner: "Nisha Rao",
    vendor: "Bengaluru Servo Systems",
    country: "India",
    amountInr: 185000,
    budgetCode: "OPT-MECH-26Q3",
    status: "In Production",
    priority: "Critical",
    expectedShipDate: "2026-05-28",
    expectedDeliveryDate: "2026-06-02",
    approvalPath: "Founder approval required + drawing approval",
    riskFlag: "Critical-path adapter for integration dry-run",
    inspectionStatus: "Checklist prepared",
    nextAction: "Push for in-process photos before ship date",
    issuedDate: "2026-05-07",
    budgetAmount: 180000,
    criticalPath: true,
    insuranceRequired: false,
  },
  {
    poNumber: "PO-003",
    itemName: "InGaAs photodetector module",
    category: "photonics",
    requester: "Rhea Shah",
    technicalOwner: "Kabir Jain",
    vendor: "California Photonics Supply",
    country: "US",
    amountInr: 412000,
    budgetCode: "PHOT-DET-26Q2",
    status: "Shipped",
    priority: "Critical",
    expectedShipDate: "2026-05-18",
    expectedDeliveryDate: "2026-05-26",
    approvalPath: "Founder + finance review + second vendor quote mandatory",
    riskFlag: "High-value optics shipment requires insurance",
    inspectionStatus: "Pre-inspection criteria loaded",
    nextAction: "Track customs clearance and insurance documentation",
    issuedDate: "2026-05-02",
    budgetAmount: 360000,
    criticalPath: true,
    insuranceRequired: true,
  },
  {
    poNumber: "PO-004",
    itemName: "Optical breadboard and vibration isolation parts",
    category: "catalog",
    requester: "Neel Roy",
    technicalOwner: "Nisha Rao",
    vendor: "Vadodara Catalog Controls",
    country: "India",
    amountInr: 72000,
    budgetCode: "LAB-SETUP-26Q2",
    status: "Delivered",
    priority: "Medium",
    expectedShipDate: "2026-05-10",
    expectedDeliveryDate: "2026-05-17",
    approvalPath: "Ops + technical owner approval",
    riskFlag: "No major risk",
    inspectionStatus: "Breadboard flatness spot-check pending",
    nextAction: "Complete incoming inspection and close catalog receipt",
    issuedDate: "2026-05-01",
    budgetAmount: 75000,
    criticalPath: false,
    insuranceRequired: false,
  },
  {
    poNumber: "PO-005",
    itemName: "Tracking camera and lens assembly",
    category: "optics",
    requester: "Rhea Shah",
    technicalOwner: "Kabir Jain",
    vendor: "Munich OptoFab",
    country: "Europe",
    amountInr: 268000,
    budgetCode: "TRACK-CAM-26Q3",
    status: "Issued",
    priority: "High",
    expectedShipDate: "2026-06-01",
    expectedDeliveryDate: "2026-06-12",
    approvalPath: "Founder approval required",
    riskFlag: "Vendor acknowledgement outstanding",
    inspectionStatus: "Optical inspection plan prepared",
    nextAction: "Follow up for PO acknowledgement within 2 business days",
    issuedDate: "2026-05-21",
    budgetAmount: 255000,
    criticalPath: false,
    insuranceRequired: true,
  },
];

export const shipments: ShipmentRecord[] = [
  {
    poNumber: "PO-003",
    itemName: "InGaAs photodetector module",
    countryOfOrigin: "US",
    hsCode: "85414900",
    invoiceValue: 412000,
    estimatedImportDuty: 74200,
    freightForwarder: "SkyBridge Logistics",
    awbTrackingNumber: "AWB-IGAAS-22061",
    customsBroker: "Orbit Customs India",
    customsStatus: "Pending clearance review",
    insuranceRequired: true,
    insuredValue: 450000,
    highValueOpticsFlag: true,
    expectedClearanceDate: "2026-05-22",
    expectedDeliveryDate: "2026-05-26",
    documentsReceived: {
      invoice: true,
      packingList: true,
      coo: true,
      insurance: true,
      datasheetOrCoc: true,
    },
  },
  {
    poNumber: "PO-005",
    itemName: "Tracking camera and lens assembly",
    countryOfOrigin: "Germany",
    hsCode: "90029090",
    invoiceValue: 268000,
    estimatedImportDuty: 42880,
    freightForwarder: "BlueArc Freight",
    awbTrackingNumber: "AWB-CAM-61144",
    customsBroker: "StarPort Brokers",
    customsStatus: "Documents not received",
    insuranceRequired: true,
    insuredValue: 300000,
    highValueOpticsFlag: false,
    expectedClearanceDate: "2026-06-10",
    expectedDeliveryDate: "2026-06-12",
    documentsReceived: {
      invoice: false,
      packingList: false,
      coo: false,
      insurance: false,
      datasheetOrCoc: false,
    },
  },
];

export const customInspectionChecklist: InspectionChecklistItem[] = [
  { label: "drawing revision matches PO", status: "Ready" },
  { label: "material certificate received", status: "Attention" },
  { label: "critical dimensions checked", status: "Ready" },
  { label: "surface finish acceptable", status: "Attention" },
  { label: "flatness/perpendicularity checked where specified", status: "Ready" },
  { label: "thread/hole pattern verified", status: "Ready" },
  { label: "coating/anodizing verified", status: "Ready" },
  { label: "no visible damage", status: "Ready" },
  { label: "quantity matches PO", status: "Ready" },
  { label: "photos uploaded", status: "Blocked" },
  { label: "engineer sign-off completed", status: "Blocked" },
];

export const opticalInspectionChecklist: InspectionChecklistItem[] = [
  { label: "surface quality checked against PO/datasheet spec, e.g. scratch-dig where specified", status: "Ready" },
  { label: "wavefront error checked against provided interferometry report if applicable", status: "Attention" },
  { label: "coating reflectivity/transmission checked against coating report or datasheet", status: "Ready" },
  { label: "clear aperture verified", status: "Ready" },
  { label: "diameter/thickness/mechanical interface checked", status: "Ready" },
  { label: "wedge/parallelism checked if specified", status: "Attention" },
  { label: "coating type confirmed, e.g. AR/HR band", status: "Ready" },
  { label: "cleanliness/contamination checked", status: "Ready" },
  { label: "serial number and certificate of conformity recorded", status: "Attention" },
  { label: "coating witness sample/report recorded if applicable", status: "Attention" },
  { label: "packaging damage documented", status: "Ready" },
];

export const ncrCase: NcrCase = {
  title: "NCR-009 | Telescope mount adapter dimensional rejection",
  issueSummary:
    "Part rejected during incoming inspection against PO, drawing, and inspection record. No acceptance tolerance is invented; all checks are tied to purchase documents and supplier reports.",
  resolutionOptions: [
    "remake",
    "rework with engineering approval",
    "replacement shipment",
    "refund/credit note",
    "corrective action report",
  ],
};

export const vendorScorecards: VendorScorecard[] = [
  {
    vendor: "Bengaluru Servo Systems",
    completedOrders: 10,
    rejectedOrdersLast10: 1,
    lateCriticalDeliveries: 1,
    missingDocumentationOrders: 0,
    metrics: {
      onTimeDelivery: 4,
      qualityAcceptance: 4,
      technicalCompliance: 5,
      responsiveness: 5,
      costCompetitiveness: 4,
      documentationCompleteness: 4,
      escalationRecovery: 4,
    },
  },
  {
    vendor: "Munich OptoFab",
    completedOrders: 10,
    rejectedOrdersLast10: 0,
    lateCriticalDeliveries: 2,
    missingDocumentationOrders: 1,
    metrics: {
      onTimeDelivery: 3,
      qualityAcceptance: 5,
      technicalCompliance: 5,
      responsiveness: 3,
      costCompetitiveness: 2,
      documentationCompleteness: 4,
      escalationRecovery: 4,
    },
  },
  {
    vendor: "Shenzhen Precise Motion",
    completedOrders: 10,
    rejectedOrdersLast10: 2,
    lateCriticalDeliveries: 2,
    missingDocumentationOrders: 3,
    metrics: {
      onTimeDelivery: 2,
      qualityAcceptance: 2,
      technicalCompliance: 3,
      responsiveness: 3,
      costCompetitiveness: 5,
      documentationCompleteness: 2,
      escalationRecovery: 2,
    },
  },
];

export const templateEmails: EmailTemplate[] = [
  {
    title: "1. Initial RFQ",
    subject: "RFQ | Custom-machined aluminum optical mount | Rev B | Qty 6",
    body: `Hello [Vendor Name],

We are requesting a quotation for a custom-machined aluminum optical mount for our ground-station integration program.

Scope:
- Part: Custom-machined aluminum optical mount
- Drawing revision: Rev B
- Material: 6061-T6 aluminum
- Critical tolerances: alignment bores and mating faces per drawing
- Surface finish: Ra 1.6 um on specified faces, hard anodized black
- Quantity: 6 units
- Target lead time: ship within 4 weeks from PO release

Please include:
- Unit and lot pricing
- Lead time
- MOQ
- Payment terms
- Inspection expectations against the drawing and PO
- Any DFM feedback, especially on tolerances, datums, and anodizing sequence

Please confirm that STEP, DXF, and PDF drawing package is sufficient for quotation.

Regards,
[Your Name]`,
  },
  {
    title: "2. Follow-up after 5 business days of silence",
    subject: "Follow-up | RFQ pending response | Custom-machined optical mount",
    body: `Hello [Vendor Name],

Following up on the RFQ shared 5 business days ago for the custom-machined optical mount.

This item is tied to our integration schedule, so we need a response on:
- pricing
- lead time
- technical feasibility
- any DFM concerns

If you need any clarification on the drawing package or inspection expectations, please send the questions today so we can close them quickly.

Regards,
[Your Name]`,
  },
  {
    title: "3. Negotiation when quote is 30%+ above budget",
    subject: "Discussion on quote vs budget | Custom-machined optical mount",
    body: `Hello [Vendor Name],

Thank you for the quote. We value the technical quality and clarity of your response.

At the moment, the quoted price is more than 30% above our working budget for this lot. Before we decide next steps, please let us know:
- whether there is flexibility on pricing for this quantity
- whether any process, finish, or packaging assumptions are driving the cost up
- whether an alternate production approach can preserve drawing intent while reducing cost

If there are unavoidable cost drivers, please call them out clearly so we can review internally.

Regards,
[Your Name]`,
  },
];

export const criticalPathEmailSequence: EmailTemplate[] = [
  {
    title: "Routine confirmation after PO issue",
    subject: "PO confirmation | 6-week critical-path component",
    body: `Hello [Vendor Name],

Sharing a routine confirmation on the recently issued PO for the 6-week critical-path component.

Please confirm:
- PO receipt
- committed ship date
- any open technical or documentation questions

This component is tied to an upcoming integration milestone, so an early heads-up on any risk will help us react in time.

Regards,
[Your Name]`,
  },
  {
    title: "Firm reminder before committed ship date",
    subject: "Reminder | Ship date approaching | Critical-path component",
    body: `Hello [Vendor Name],

Your committed ship date for this critical-path component is approaching. Please confirm by return email:
- build status
- final ship date
- tracking release timing

If there is any risk to the committed date, please state it now along with the recovery plan.

Regards,
[Your Name]`,
  },
  {
    title: "Escalation after missed ship date",
    subject: "Escalation | Missed ship date | Immediate recovery plan required",
    body: `Hello [Vendor Name],

The committed ship date has been missed and we have not received shipment confirmation.

This delay affects an active critical path. We need today:
- revised ship date
- reason for delay
- recovery actions
- whether partial shipment is possible

Please treat this as urgent.

Regards,
[Your Name]`,
  },
  {
    title: "Founder-level escalation for demo-blocking delay",
    subject: "Founder escalation | Demo-blocking delay on critical component",
    body: `Hello [Vendor Name],

I am escalating this at founder level because the component delay is now blocking a planned demo milestone.

We need immediate executive attention on:
- confirmed shipment recovery date
- mitigation actions from your side
- whether replacement, priority build, or alternate logistics can shorten the delay

If this cannot be recovered, state that plainly so we can activate contingency options.

Regards,
[Founder Name]`,
  },
];

export const automationMap: AutomationMapRow[] = [
  {
    processStep: "Request intake",
    aiCanAutomate: "Extract structured request fields, detect missing specs, draft request summaries.",
    humanJudgment: "Confirm technical intent, decide if the request is complete enough to source.",
  },
  {
    processStep: "RFQ prep",
    aiCanAutomate: "Draft RFQs, highlight missing drawing details, summarize vendor clarifications.",
    humanJudgment: "Approve technical specs and decide if drawing package is vendor-ready.",
  },
  {
    processStep: "Quote comparison",
    aiCanAutomate: "Summarize quote differences and surface price, lead time, and compliance deltas.",
    humanJudgment: "Choose vendors and accept or reject technical and schedule risk.",
  },
  {
    processStep: "PO follow-up",
    aiCanAutomate: "Flag overdue acknowledgements, late ship dates, and draft follow-up emails.",
    humanJudgment: "Approve exceptions and escalate strategic supplier issues.",
  },
  {
    processStep: "Incoming inspection",
    aiCanAutomate: "Summarize inspection notes, prefill NCR drafts, and organize evidence.",
    humanJudgment: "Accept quality risk, decide rejection vs rework vs remake.",
  },
  {
    processStep: "Vendor review",
    aiCanAutomate: "Summarize vendor performance and generate scorecard commentary.",
    humanJudgment: "Handle strategic vendor relationships and freeze/override decisions.",
  },
];

export const costModel: CostLine[] = [
  {
    layer: "Prototype",
    stack: "GitHub Pages + static Next.js prototype",
    monthlyCost: "$0/month",
    note: "Assessment-only zero-cost demonstration.",
  },
  {
    layer: "Lean operating setup",
    stack: "Google Forms/Tally + Sheets/Airtable + Drive + Apps Script + Slack",
    monthlyCost: "$0-$50/month",
    note: "Possible at near-zero if workspace already exists.",
  },
  {
    layer: "Upper bound",
    stack: "Paid workspace upgrades only if needed",
    monthlyCost: "Under $200/month",
    note: "Keeps one non-developer operator productive without custom software.",
  },
];

export const recommendedOpsStack =
  "Google Form or Tally Form -> Google Sheet or Airtable -> Apps Script/Gmail automation -> Slack alerts -> Drive folders -> inspection records -> vendor scorecards";
