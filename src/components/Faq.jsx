import { eventConfig } from '../data/event.js';
import { IconChevronDown } from './Icons.jsx';

export function Faq() {
  return (
    <section id="faq" className="section section--subtle" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div className="section-header section-header--numbered faq-aside reveal" style={{ marginBlockEnd: 0 }}>
          <span className="section-number" aria-hidden="true">09</span>
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-heading" className="section-title">
            Common <em>questions</em>
          </h2>
          <p className="section-lead">
            Everything you need to know about the event, passes, and talk recordings.
          </p>
          <p className="footer-text" style={{ marginBlockStart: '0.5rem' }}>
            Still have a question? Jump to the{' '}
            <a
              href="#contact"
              style={{
                color: 'var(--ted-red-bright)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              contact details
            </a>{' '}
            below.
          </p>
        </div>

        {/* Native exclusive accordion using matching `name` attribute */}
        <div className="faq-list reveal">
          {eventConfig.faqs.map((item, idx) => (
            <details
              key={item.id}
              className="faq-item"
              name="tedx-faq"
              open={idx === 0}
            >
              <summary className="faq-summary">
                <IconChevronDown size={18} className="faq-chevron" />
                <span>{item.question}</span>
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
