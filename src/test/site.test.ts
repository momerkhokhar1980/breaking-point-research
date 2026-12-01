import { describe, expect, it } from "vitest";

import { estimateGreenRoi } from "@/lib/green-roi";
import { buildMailto, inquiryBrief } from "@/lib/site";

describe("email inquiries", () => {
  it("go to info@hrocentra.com with oyk@hrocentra.com on CC", () => {
    const link = buildMailto({ subject: "Hello", body: "Line 1\nLine 2" });
    expect(link.startsWith("mailto:info@hrocentra.com?cc=oyk%40hrocentra.com&")).toBe(true);
    expect(link).toContain("subject=Hello");
    expect(link).toContain("body=Line%201%0ALine%202");
  });

  it("pre-fill the exact course title and the page it came from", () => {
    const brief = inquiryBrief({
      page: "Training Catalog",
      request: "Request Custom Scope & Pricing",
      topic: "Emotional Intelligence",
    });
    expect(brief.subject).toContain("Emotional Intelligence");
    expect(brief.body).toContain("I would like to discuss: Emotional Intelligence");
    expect(brief.body).toContain("Training Catalog page");
  });
});

describe("Green HR estimator", () => {
  it("multiplies headcount, yearly spend and the expected reduction", () => {
    const r = estimateGreenRoi({
      employees: 200,
      paperPerEmployee: 5000,
      energyPerEmployee: 25000,
      reductionPercent: 10,
      investment: 300000,
    });
    expect(r.annualSaving).toBe(600000);
    expect(r.paybackMonths).toBe(6);
    expect(r.firstYearRoiPercent).toBe(100);
  });

  it("shows no payback until an investment is entered", () => {
    const r = estimateGreenRoi({
      employees: 50,
      paperPerEmployee: 1000,
      energyPerEmployee: 0,
      reductionPercent: 20,
      investment: 0,
    });
    expect(r.annualSaving).toBe(10000);
    expect(r.paybackMonths).toBeNull();
  });
});
