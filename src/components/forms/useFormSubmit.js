import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export default function useFormSubmit(endpoint, successMessage) {
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: 'submitting', message: '' });

    try {
      const response = await fetch(`${API_URL}${endpoint}`, { method: 'POST', body: new FormData(form) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong. Please try again later.');
      }
      form.reset();
      setStatus({ state: 'success', message: successMessage });
      return true;
    } catch (error) {
      setStatus({ state: 'error', message: error.message || 'Network error. Please try again.' });
      return false;
    }
  };

  return { status, handleSubmit };
}
