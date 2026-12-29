const nameCharacter = /[\p{L}\p{M} '’ʼ\-‐‑]/u;
const completeName = /^\p{L}[\p{L}\p{M}]*(?:[ '’ʼ\-‐‑]\p{L}[\p{L}\p{M}]*)*$/u;
const emailPart = "[\\p{L}\\p{M}\\p{N}!#$%&'*+/=?^_`{|}~\\-]+";
const domainLabel = '[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]*[\\p{L}\\p{M}\\p{N}])?';
const emailAddress = new RegExp(`^${emailPart}(?:\\.${emailPart})*@${domainLabel}(?:\\.${domainLabel})+$`, 'u');

export function filterFieldInput(value, kind) {
  switch (kind) {
    case 'name':
      return Array.from(value, character => /\p{Zs}/u.test(character) ? ' ' : character)
        .filter(character => nameCharacter.test(character))
        .join('').trimStart().replace(/ +/g, ' ');
    case 'email':
      return value.replace(/\s/gu, '');
    case 'indian-mobile':
      return value.replace(/[^0-9]/g, '').slice(0, 10);
    case 'phone':
    case 'contact-phone':
      return value.replace(/[^\d+ ().-]/g, '').replace(/(?!^)\+/g, '');
    default:
      return value;
  }
}

export function fieldError(control) {
  if (!control.willValidate) return '';
  const { value, type, required, checked, validity } = control;
  const kind = control.dataset.validation;
  const trimmed = value.trim();

  if (validity.badInput) return 'Enter a valid value.';
  if (required && type === 'checkbox' && !checked) return 'Check this box to continue.';
  if (validity.valueMissing || (required && !trimmed)) {
    return type.startsWith('select') || type === 'radio'
      ? 'Select an option.' : 'Complete this field.';
  }
  if (!trimmed) return '';

  if (kind === 'name' && !completeName.test(value)) {
    return 'Enter a name using letters, with spaces, apostrophes or hyphens between parts.';
  }
  if (kind === 'email' && !emailAddress.test(value)) return 'Enter a valid email address.';
  if (kind === 'indian-mobile' && !/^[6-9][0-9]{9}$/.test(value)) {
    return 'Enter a 10-digit Indian mobile number beginning with 6, 7, 8 or 9.';
  }
  if (kind === 'phone' || kind === 'contact-phone') {
    const digits = trimmed.replace(/\D/g, '');
    const minimum = kind === 'contact-phone' ? 7 : 1;
    if (!/^\+?[\d ().-]+$/.test(trimmed) || digits.length < minimum || digits.length > 15) {
      return kind === 'contact-phone'
        ? 'Enter a phone number with 7 to 15 digits.'
        : 'Enter a phone number with up to 15 digits.';
    }
  }
  if (validity.typeMismatch) {
    return type === 'url' ? 'Enter a complete website URL, including https://.' : 'Enter a valid value.';
  }
  if (validity.patternMismatch || validity.rangeOverflow || validity.rangeUnderflow ||
      validity.stepMismatch || validity.tooLong || validity.tooShort || validity.customError) {
    return control.validationMessage;
  }
  return '';
}
