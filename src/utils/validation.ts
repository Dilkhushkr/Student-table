import { StudentFormData, FormErrors } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStudentForm(data: StudentFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (data.name.trim().length > 60) {
    errors.name = 'Name must be under 60 characters.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.age.trim()) {
    errors.age = 'Age is required.';
  } else {
    const age = parseInt(data.age, 10);
    if (isNaN(age)) {
      errors.age = 'Age must be a number.';
    } else if (age < 5 || age > 100) {
      errors.age = 'Age must be between 5 and 100.';
    }
  }

  return errors;
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}
