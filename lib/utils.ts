import { approvalRules, purchaseOrders, rfqQuotes, vendorScorecards } from "@/lib/data";
import { InternalRequest, PurchaseOrder, QuoteComparison, ShipmentRecord, VendorScorecard } from "@/lib/types";

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const formatCompactCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 1,
  }).format(value);

export function getApprovalPath(request: InternalRequest) {
  const baseRule = approvalRules.find((rule) => {
    if (rule.condition) return false;
    const minOk = rule.min === undefined || request.estimatedAmount >= rule.min;
    const maxOk = rule.max === undefined || request.estimatedAmount < rule.max;
    return minOk && maxOk;
  });

  const items = [...(baseRule?.approvers ?? [])];
  if (request.customMachined) items.push("Technical drawing approval mandatory");
  if (request.singleSource) items.push("Written justification mandatory");
  return items;
}

export function getRfqScore(quote: QuoteComparison) {
  const priceScore = Math.max(0, 100 - (quote.quotedPrice - 140000) / 1200);
  const leadScore = Math.max(0, 100 - (quote.leadTimeDays - 20) * 3.2);
  const complianceScore = quote.technicalCompliance;
  const riskScore = 100 - quote.shippingImportRisk * 18;
  const weighted = priceScore * 0.3 + leadScore * 0.2 + complianceScore * 0.35 + riskScore * 0.15;
  return Math.round(weighted);
}

export function getBestQuote(quotes = rfqQuotes) {
  return [...quotes].sort((a, b) => getRfqScore(b) - getRfqScore(a))[0];
}

function businessDaysBetween(start: string, end: string) {
  const current = new Date(start);
  const target = new Date(end);
  let businessDays = 0;
  while (current < target) {
    current.setDate(current.getDate() + 1);
    const day = current.getDay();
    if (day !== 0 && day !== 6) businessDays += 1;
  }
  return businessDays;
}

export function getPoAlerts(po: PurchaseOrder, today = "2026-05-25") {
  const alerts: string[] = [];
  if (po.status === "Issued" && businessDaysBetween(po.issuedDate, today) >= 2) {
    alerts.push("PO not acknowledged within 2 business days of issue");
  }
  if (["Issued", "Acknowledged", "In Production"].includes(po.status) && businessDaysBetween(today, po.expectedShipDate) <= 5) {
    alerts.push("Ship date is within 5 days and status is not Shipped");
  }
  if (!["Delivered", "Inspected", "Accepted/Rejected"].includes(po.status) && new Date(po.expectedDeliveryDate) < new Date(today)) {
    alerts.push("Delivery date missed");
  }
  if (po.amountInr > po.budgetAmount * 1.1) {
    alerts.push("Budget overrun greater than 10%");
  }
  if (po.criticalPath && ["Issued", "Acknowledged", "In Production", "Shipped"].includes(po.status)) {
    alerts.push("Critical-path component delayed");
  }
  if (po.insuranceRequired && po.category === "photonics") {
    alerts.push("High-value optics shipment requires insurance");
  }
  return alerts;
}

export function getShipmentAlerts(shipment: ShipmentRecord, today = "2026-05-25") {
  const alerts: string[] = [];
  if (shipment.highValueOpticsFlag && !shipment.insuranceRequired) {
    alerts.push("High-value optics shipment requires insurance");
  }
  if (shipment.customsStatus.toLowerCase().includes("pending") && businessDaysBetween(shipment.expectedClearanceDate, today) > 3) {
    alerts.push("Customs clearance pending more than 3 business days");
  }
  if (Object.values(shipment.documentsReceived).some((item) => !item)) {
    alerts.push("Shipment document set incomplete");
  }
  return alerts;
}

const scoreWeights = {
  onTimeDelivery: 20,
  qualityAcceptance: 25,
  technicalCompliance: 20,
  responsiveness: 10,
  costCompetitiveness: 10,
  documentationCompleteness: 10,
  escalationRecovery: 5,
} as const;

export function getVendorScore(scorecard: VendorScorecard) {
  const metrics = scorecard.metrics;
  return Math.round(
    (metrics.onTimeDelivery / 5) * scoreWeights.onTimeDelivery +
      (metrics.qualityAcceptance / 5) * scoreWeights.qualityAcceptance +
      (metrics.technicalCompliance / 5) * scoreWeights.technicalCompliance +
      (metrics.responsiveness / 5) * scoreWeights.responsiveness +
      (metrics.costCompetitiveness / 5) * scoreWeights.costCompetitiveness +
      (metrics.documentationCompleteness / 5) * scoreWeights.documentationCompleteness +
      (metrics.escalationRecovery / 5) * scoreWeights.escalationRecovery,
  );
}

export function getVendorTriggers(scorecard: VendorScorecard) {
  const score = getVendorScore(scorecard);
  const triggers: string[] = [];
  if (score < 70) triggers.push("Vendor review required");
  if (score < 60) triggers.push("Freeze new POs unless founder override");
  if (scorecard.rejectedOrdersLast10 >= 2) triggers.push("Quality review");
  if (scorecard.lateCriticalDeliveries >= 2) triggers.push("Backup vendor required");
  if (scorecard.missingDocumentationOrders >= 3) triggers.push("Payment hold until corrected");
  return triggers;
}

export function getDashboardMetrics() {
  const activeOrders = purchaseOrders.length;
  const criticalOrders = purchaseOrders.filter((po) => po.priority === "Critical").length;
  const overdueAlerts = purchaseOrders.flatMap((po) => getPoAlerts(po)).length;
  const vendorReviewCount = vendorScorecards.filter((scorecard) => getVendorTriggers(scorecard).length > 0).length;
  return { activeOrders, criticalOrders, overdueAlerts, vendorReviewCount };
}
