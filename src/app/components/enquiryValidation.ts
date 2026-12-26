// Accept local and international numbers without rewriting the client's formatting.
export function validPhone(input: string) {
  const phone = input.trim();
  if (!/^\+?[\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return false;
  if (/^\+7/.test(phone) && digits.length !== 11) return false;
  if (/^\+0/.test(phone)) return false;
  return /^([^()]|\(\s*\d+(\s+\d+)*\s*\))+$/.test(phone);
}

export function firstInvalidStep(values: string[], emailValid: boolean, projectRequired: boolean) {
  if (!values[0].trim()) return 0;
  if (!validPhone(values[1]) || !emailValid) return 1;
  if (projectRequired && !values[2].trim()) return 2;
  return 3;
}
