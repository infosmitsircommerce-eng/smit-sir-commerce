// Do not silently interpret an unanswered field as zero.
export function validateCalculatorInputs(fields, values) {
  for (const field of fields) {
    const raw = values[field.key];
    if (raw == null || String(raw).trim() === '') {
      if (field.optional) continue;
      return `Enter a value for ${field.label} (use 0 if applicable).`;
    }
    if (!Number.isFinite(Number(raw))) return `Enter a valid number for ${field.label}.`;
  }
  return null;
}
