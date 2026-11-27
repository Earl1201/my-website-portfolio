import { useState, type ChangeEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';

// EmailJS IDs come from .env locally and from Vercel → Settings → Environment Variables in production.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** "Send a message" form on the home page; delivers to your inbox through EmailJS. */
const ContactForm = ({ fallbackEmail }: { fallbackEmail: string }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');

  const updateField = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error');
      setErrorText(`The form isn't set up yet. Email me directly at ${fallbackEmail}.`);
      return;
    }
    setStatus('sending');
    try {
      // Template variable names match the existing EmailJS template
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { from_name: form.name, from_email: form.email, message: form.message }, PUBLIC_KEY);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorText(`Message failed to send. You can reach me directly at ${fallbackEmail}.`);
    }
  };

  if (status === 'sent') {
    return (
      <div className="card mt-6" role="status">
        <div className="font-semibold">Message sent!</div>
        <p className="micro mt-1">Thanks for reaching out. I'll get back to you as soon as I can.</p>
        <button type="button" className="btn ghost mt-4" onClick={() => setStatus('idle')}>Send another</button>
      </div>
    );
  }

  return (
    <form className="card mt-6 space-y-3" onSubmit={sendMessage}>
      <div className="micro">Send a message</div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Name</span>
          <input className="field" name="name" placeholder="Your name" value={form.name} onChange={updateField} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input className="field" type="email" name="email" placeholder="Your email" value={form.email} onChange={updateField} required autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea className="field min-h-[120px] resize-y" name="message" placeholder="What would you like to talk about?" value={form.message} onChange={updateField} required />
      </label>
      {status === 'error' && <p className="micro" role="alert">{errorText}</p>}
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
};

export default ContactForm;
