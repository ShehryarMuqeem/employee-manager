export function ratingToBonusPercent(rating) {
  const map = {
    5: 0.2,
    4: 0.1,
    3: 0.05,
    2: 0.02,
    1: 0.0,
  };
  return map[rating] ?? 0;
}

export function computeBonusAmount(baseSalary, rating) {
  const percent = ratingToBonusPercent(rating);
  return Math.round(baseSalary * percent);
}

export function computeTotalSalary(baseSalary, rating) {
  return baseSalary + computeBonusAmount(baseSalary, rating);
}

export default {
  ratingToBonusPercent,
  computeBonusAmount,
  computeTotalSalary,
};
