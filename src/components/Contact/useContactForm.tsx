import { useState } from 'react';
import { motion } from 'framer-motion';
import { motionPrefs } from '@/state/world';
import { sendContactMessage, isContactBackendConfigured, type ContactResult } from '@/services/contact';

export type FormState = 'IDLE' | 'SENDING' | 'SUCCESS' | 'ERROR';

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export function validate(values: { name: string; email: string; message: string }): Errors {
  const errors: Errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }
  return errors;
}

export function useContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<FormState>('IDLE');
  const [feedback, setFeedback] = useState('');

  const update = (field: keyof typeof values, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = async (): Promise<void> => {
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setState('SENDING');
    const result: ContactResult = await sendContactMessage(values);
    if (result.ok) {
      setState('SUCCESS');
      setFeedback('Transmission received. I will get back to you soon.');
      setValues({ name: '', email: '', message: '' });
    } else if (result.reason === 'not-configured') {
      setState('ERROR');
      setFeedback(
        'Contact form backend is not configured yet. Please use the email/social links above.'
      );
    } else {
      setState('ERROR');
      setFeedback('Transmission failed. Please try again or use the links above.');
    }
  };

  const reset = () => {
    setState('IDLE');
    setFeedback('');
  };

  return {
    values,
    errors,
    state,
    feedback,
    update,
    submit,
    reset,
    backendConfigured: isContactBackendConfigured(),
  };
}

export const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay }}
  >
    {children}
  </motion.div>
);
