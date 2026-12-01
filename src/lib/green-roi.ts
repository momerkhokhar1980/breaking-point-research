// Green HR estimator: every figure comes from the visitor's own inputs.

export type GreenRoiInput = {
  employees: number;
  /** Yearly paper & printing spend per employee. */
  paperPerEmployee: number;
  /** Yearly energy & utilities spend per employee. */
  energyPerEmployee: number;
  /** Expected reduction, in percent (0-100). */
  reductionPercent: number;
  /** Programme investment; 0 when not yet quoted. */
  investment: number;
};

export type GreenRoiResult = {
  annualSaving: number;
  /** null until an investment is entered. */
  paybackMonths: number | null;
  firstYearRoiPercent: number | null;
};

const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function estimateGreenRoi(input: GreenRoiInput): GreenRoiResult {
  const pct = Math.min(100, clean(input.reductionPercent)) / 100;
  const annualSaving =
    clean(input.employees) *
    (clean(input.paperPerEmployee) + clean(input.energyPerEmployee)) *
    pct;
  const investment = clean(input.investment);
  if (investment === 0 || annualSaving === 0) {
    return { annualSaving, paybackMonths: null, firstYearRoiPercent: null };
  }
  return {
    annualSaving,
    paybackMonths: investment / (annualSaving / 12),
    firstYearRoiPercent: ((annualSaving - investment) / investment) * 100,
  };
}
