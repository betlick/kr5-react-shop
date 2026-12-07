import { useEffect, useState } from 'react';
import { validateOrderForm } from '../utils/formValidation';
import { readStorage, writeStorage } from '../utils/storage';

const DRAFT_KEY = 'kr5-react-shop-order-draft';
const emptyDraft = { name: '', email: '', phone: '', comment: '' };
const emptyForm = { ...emptyDraft, consent: false };
const idle = { status: 'idle' };

function toDraft(values) {
  return Object.fromEntries(
    Object.keys(emptyDraft).map((field) => [
      field,
      typeof values?.[field] === 'string' ? values[field] : ''
    ])
  );
}

function readDraft() {
  return { ...toDraft(readStorage(DRAFT_KEY)), consent: false };
}

export function useOrderForm() {
  const [values, setValues] = useState(readDraft);
  const [submission, setSubmission] = useState(idle);
  const isPending = submission.status === 'pending';
  const errors = submission.status === 'invalid' ? validateOrderForm(values) : {};

  useEffect(() => {
    const draft = toDraft(values);
    writeStorage(DRAFT_KEY, Object.values(draft).some(Boolean) ? draft : null);
  }, [values]);

  useEffect(() => {
    if (submission.status !== 'pending') return undefined;

    const timer = window.setTimeout(() => {
      setValues(emptyForm);
      setSubmission({ status: 'success', message: submission.message });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [submission]);

  function clearSuccess() {
    setSubmission((previous) => previous.status === 'success' ? idle : previous);
  }

  function updateField(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }));
    clearSuccess();
  }

  function submit(message) {
    if (isPending) return;

    if (Object.keys(validateOrderForm(values)).length > 0) {
      setSubmission({ status: 'invalid' });
      return;
    }

    setSubmission({ status: 'pending', message });
  }

  function clearDraft() {
    setValues(emptyForm);
    setSubmission(idle);
  }

  return {
    values,
    errors,
    isPending,
    successMessage: submission.status === 'success' ? submission.message : '',
    updateField,
    clearSuccess,
    submit,
    clearDraft
  };
}
