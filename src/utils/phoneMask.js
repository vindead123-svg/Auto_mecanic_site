export function applyPhoneMask(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (!digits) return ''
  let r = '+7'
  if (digits.length > 1) r += ` (${digits.slice(1, 4)}`
  if (digits.length > 4) r += `) ${digits.slice(4, 7)}`
  if (digits.length > 7) r += `-${digits.slice(7, 9)}`
  if (digits.length > 9) r += `-${digits.slice(9, 11)}`
  return r
}

export function isPhoneComplete(value) {
  return value.replace(/\D/g, '').length === 11
}
