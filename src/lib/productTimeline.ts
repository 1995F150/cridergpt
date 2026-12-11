import history from "@/data/cridergptTimeline.json";

export interface ProductMilestone {
  id: string;
  date: string;
  title: string;
  category: string;
  status: string;
  description: string;
  progress: string;
  note?: string;
  link?: string;
  linkLabel?: string;
}

export const productMilestones: ProductMilestone[] = history.milestones;
export const timelineReviewedOn = history.reviewedOn;
export const investmentReports = history.investmentReports;

export function investmentMoney(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}

export function milestoneYears(items: ProductMilestone[]): string[] {
  return [...new Set(items.map((item) => item.date.slice(0, 4)))].sort();
}

export function selectMilestones(items: ProductMilestone[], year: string, category: string): ProductMilestone[] {
  return items.filter((item) => (year === "All" || item.date.startsWith(year)) && (category === "All" || item.category === category))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function milestoneDate(value: string): string {
  const monthOnly = value.length === 7;
  return new Intl.DateTimeFormat("en-US", { month: "long", ...(monthOnly ? {} : { day: "numeric" }), year: "numeric", timeZone: "UTC" })
    .format(new Date(`${value}${monthOnly ? "-01" : ""}T12:00:00Z`));
}