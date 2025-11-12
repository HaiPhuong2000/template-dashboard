import { ZodError, ZodIssue } from 'zod';
import { FormInstance } from 'antd';

/**
 * Convert Zod errors to Ant Design form errors format
 */
export const zodToAntdErrors = (error: ZodError): Record<string, string[]> => {
  const errors: Record<string, string[]> = {};

  error.errors.forEach((issue: ZodIssue) => {
    const path = issue.path.join('.');
    if (!errors[path]) {
      errors[path] = [];
    }
    errors[path].push(issue.message);
  });

  return errors;
};

/**
 * Set form errors from Zod validation error
 */
export const setZodFormErrors = (
  form: FormInstance,
  error: ZodError
): void => {
  const errors = zodToAntdErrors(error);
  const fields = Object.keys(errors).map((name) => ({
    name: name.split('.'),
    errors: errors[name],
  }));

  form.setFields(fields);
};

