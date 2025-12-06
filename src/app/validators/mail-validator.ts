import { AbstractControl, ValidationErrors } from '@angular/forms';

export function emailRegexValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (!value) return null;

  // Basic email pattern: any domain allowed
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const isValid = emailRegex.test(value);

  return isValid ? null : { invalidEmailFormat: true };
}
