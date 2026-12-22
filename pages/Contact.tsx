import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import './interior.css';

const email = 'contactus@edgevix.com';
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const formEnabled = [serviceId, templateId, publicKey].every(
  (value) => value && !/^your_/i.test(value)
);

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const sending = status === 'sending';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const address = String(data.get('email')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !message) {
      const field = form.elements.namedItem(!name ? 'name' : 'message') as HTMLInputElement | HTMLTextAreaElement;
      field.value = '';
      field.reportValidity();
      return;
    }

    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, {
        name,
        email: address,
        message,
        user_name: name,
        user_email: address,
        from_name: name,
        from_email: address,
        reply_to: address,
      }, { publicKey });
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      className="inner-form"
      aria-label="Project inquiry"
      onSubmit={handleSubmit}
      onChange={() => setStatus('idle')}
    >
      <label>
        Name
        <input type="text" name="name" autoComplete="name" required disabled={sending} />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required disabled={sending} />
      </label>
      <label>
        How can we help?
        <textarea name="message" rows={5} required disabled={sending}
          placeholder="Tell us a little about your project." />
      </label>
      <p className="inner-note">We use EmailJS to deliver your message so our team can reply.</p>
      <div className="inner-actions">
        <button className="button button-primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
          <ArrowRight size={19} aria-hidden="true" />
        </button>
        <a className="inner-quiet" href="/privacy/">Privacy policy</a>
      </div>
      <div role="status" aria-live="polite">
        {status === 'success' && <p>Thanks for getting in touch. Your message has been sent.</p>}
        {status === 'error' && (
          <p>We couldn’t send your message. Try again or email <a href={`mailto:${email}`}>{email}</a>.</p>
        )}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <div className="wrap inner-page inner-contact">
      <section>
        <p className="eyebrow">Contact</p>
        <h1>Get in <span>touch.</span></h1>
        <p className="inner-lead">
          Tell us what you’d like to build, who will use it, and where you need help.
        </p>
        <address className="inner-address">
          <a href={`mailto:${email}`}>
            <Mail size={21} aria-hidden="true" />{email}
          </a>
          <div className="inner-location">
            <MapPin size={21} aria-hidden="true" />
            <div>
              <span className="inner-location-label">Contact Address</span>
              <strong>Edgevix Technology Limited</strong><br />
              Room D33, 10/F, 52 Hung To Road<br />
              Kwun Tong, Kowloon, Hong Kong
            </div>
          </div>
        </address>
        {formEnabled && (
          <a className="inner-link" href="/support/">
            Get product support <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </section>
      {formEnabled ? <ContactForm /> : (
        <section className="inner-mailto">
          <h2>Need product support?</h2>
          <p>If you’re using one of our apps, include the product name and a short description of the issue.</p>
          <a className="button button-primary" href="/support/">
            Get product support <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
      )}
    </div>
  );
}
