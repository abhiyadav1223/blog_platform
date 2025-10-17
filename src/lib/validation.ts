export interface ValidationError {
  field: string;
  message: string;
}

export function validateEmail(email: string): ValidationError | null {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { field: 'email', message: 'Please enter a valid email address' };
  }
  return null;
}

export function validatePassword(password: string): ValidationError | null {
  if (password.length < 6) {
    return { field: 'password', message: 'Password must be at least 6 characters long' };
  }
  return null;
}

export function validateRequired(value: string, fieldName: string): ValidationError | null {
  if (!value || value.trim().length === 0) {
    return { field: fieldName, message: `${fieldName} is required` };
  }
  return null;
}

export function validateBlogPost(data: {
  title: string;
  content: string;
  excerpt: string;
}): ValidationError[] {
  const errors: ValidationError[] = [];

  const titleError = validateRequired(data.title, 'title');
  if (titleError) errors.push(titleError);

  const contentError = validateRequired(data.content, 'content');
  if (contentError) errors.push(contentError);

  const excerptError = validateRequired(data.excerpt, 'excerpt');
  if (excerptError) errors.push(excerptError);

  if (data.title && data.title.length > 100) {
    errors.push({ field: 'title', message: 'Title cannot exceed 100 characters' });
  }

  if (data.content && data.content.length < 5) {
    errors.push({ field: 'content', message: 'Content must be at least 5 characters' });
  }

  if (data.excerpt && data.excerpt.length > 200) {
    errors.push({ field: 'excerpt', message: 'Excerpt cannot exceed 200 characters' });
  }

  return errors;
}
