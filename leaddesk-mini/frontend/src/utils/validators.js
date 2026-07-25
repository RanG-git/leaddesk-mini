export const budgetOptions = ['<$1k', '$1k-$5k', '$5k-$10k', '$10k+'];

export const leadFormRules = {
  name: {
    required: 'Name is required',
    maxLength: { value: 100, message: 'Name is too long' },
  },
  email: {
    required: 'Email is required',
    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Please provide a valid email' },
  },
  budget: {
    required: 'Please select a budget range',
  },
  message: {
    required: 'Message is required',
    minLength: { value: 10, message: 'Message must be at least 10 characters' },
    maxLength: { value: 1000, message: 'Message cannot exceed 1000 characters' },
  },
};
