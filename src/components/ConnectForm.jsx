import { useId, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconCheck } from './Icons.jsx';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  college: '',
  interest: 'updates',
  message: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'fullName') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
  }
  if (name === 'college' && !trimmed) {
    return 'Please enter your college or organization.';
  }
  if (name === 'interest' && !trimmed) {
    return 'Please choose how you would like to connect.';
  }
  if (name === 'message') {
    if (!trimmed) return 'Please share a brief message.';
    if (trimmed.length < 10) return 'Please write at least 10 characters.';
  }
  return '';
}

export function ConnectForm() {
  const formId = useId();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fieldRefs = useRef({});

  const selectedInterest =
    eventConfig.connectForm.interests.find((i) => i.value === values.interest) ??
    eventConfig.connectForm.interests[0];

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    if (!value && !errors[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const fields = ['fullName', 'email', 'college', 'interest', 'message'];
    const nextErrors = {};
    for (const field of fields) {
      const msg = validateField(field, values[field]);
      if (msg) nextErrors[field] = msg;
    }

    setErrors(nextErrors);
    const firstKey = fields.find((f) => nextErrors[f]);
    if (firstKey) {
      fieldRefs.current[firstKey]?.focus();
      return;
    }

    setSubmitted(true);
  }

  return (
    <section id="connect" className="section section--glow-right" aria-labelledby="connect-heading">
      <div className="container register-layout">
        <div className="register-aside section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">08</span>
          <span className="section-eyebrow">What Comes Next</span>
          <h2 id="connect-heading" className="section-title">
            Stay in the loop or <em>nominate a speaker</em>
          </h2>
          <p className="section-lead">
            Sankalp 2026 has concluded, and planning is underway for the next edition. Share your
            interest, recommend a remarkable voice, or reach out to collaborate.
          </p>
          <p className="footer-text">
            <strong>Venue:</strong> {eventConfig.venue.name},{' '}
            {eventConfig.venue.addressLines.join(', ')}.
          </p>
        </div>

        <div className="register-form-card reveal">
          {submitted ? (
            <div className="form-success" role="status" aria-live="polite">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--ted-red-bright)',
                  fontWeight: 700,
                }}
              >
                <IconCheck size={20} />
                <span>Submission received</span>
              </div>
              <h3 className="form-success__title">Thank you, {values.fullName}!</h3>
              <p className="bento-body">
                We have noted your message regarding{' '}
                <strong>{selectedInterest.label.toLowerCase()}</strong> from{' '}
                <strong>{values.college}</strong>. We look forward to building the next chapter of
                TEDxKKWIEER together.
              </p>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                style={{ justifySelf: 'start' }}
                onClick={() => {
                  setValues(INITIAL_VALUES);
                  setSubmitted(false);
                }}
              >
                Send another response
              </button>
            </div>
          ) : (
            <form
              className="register-form"
              aria-labelledby="connect-heading"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-row-two">
                <div className="field">
                  <label htmlFor={`${formId}-name`}>
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => (fieldRefs.current.fullName = el)}
                    id={`${formId}-name`}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.fullName ? 'true' : undefined}
                    aria-describedby={errors.fullName ? `${formId}-name-err` : undefined}
                    placeholder="Your full name"
                  />
                  {errors.fullName && (
                    <span id={`${formId}-name-err`} className="field-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={`${formId}-email`}>
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => (fieldRefs.current.email = el)}
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                    placeholder="you@college.edu"
                  />
                  {errors.email && (
                    <span id={`${formId}-email-err`} className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row-two">
                <div className="field">
                  <label htmlFor={`${formId}-college`}>
                    College / Organization <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => (fieldRefs.current.college = el)}
                    id={`${formId}-college`}
                    name="college"
                    type="text"
                    autoComplete="organization"
                    required
                    value={values.college}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.college ? 'true' : undefined}
                    aria-describedby={errors.college ? `${formId}-college-err` : undefined}
                    placeholder="KKWIEER, Nashik"
                  />
                  {errors.college && (
                    <span id={`${formId}-college-err`} className="field-error" role="alert">
                      {errors.college}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={`${formId}-interest`}>
                    I&apos;d like to <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={(el) => (fieldRefs.current.interest = el)}
                    id={`${formId}-interest`}
                    name="interest"
                    required
                    value={values.interest}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.interest ? 'true' : undefined}
                    aria-describedby={errors.interest ? `${formId}-interest-err` : undefined}
                  >
                    {eventConfig.connectForm.interests.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <span id={`${formId}-interest-err`} className="field-error" role="alert">
                      {errors.interest}
                    </span>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor={`${formId}-message`}>
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={(el) => (fieldRefs.current.message = el)}
                  id={`${formId}-message`}
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={
                    errors.message ? `${formId}-message-err` : `${formId}-message-hint`
                  }
                  placeholder={selectedInterest.messageHint}
                />
                {errors.message ? (
                  <span id={`${formId}-message-err`} className="field-error" role="alert">
                    {errors.message}
                  </span>
                ) : (
                  <span id={`${formId}-message-hint`} className="stat-note">
                    {selectedInterest.messageHint}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
