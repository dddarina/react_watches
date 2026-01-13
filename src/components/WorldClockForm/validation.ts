interface FormErrors {
  city?: string;
  timezone?: string;
}

interface FormValues {
  city: string;
  timezoneOffset: string;
}

export const validateForm = ({ city, timezoneOffset }: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (!city.trim()) errors.city = 'Название города обязательно';
  
  if (!timezoneOffset.trim()) {
    errors.timezone = 'Часовой пояс обязателен';
  } else {
    const offset = parseFloat(timezoneOffset);
    if (isNaN(offset) || offset < -12 || offset > 14) {
      errors.timezone = 'Часовой пояс должен быть от -12 до 14';
    }
  }

  return errors;
};

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};