import { useEffect, useRef, useState } from 'react';
import { content } from '../content/content';
import { MetaTag } from '../components/ui';
import '../styles/contact.css';

type CopyState = 'idle' | 'copied' | 'error';

export default function ContactPage() {
  const { contact, identity } = content;
  const email = identity.email;
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2400);
  };

  // Editorial three-line heading, rendered as stacked display lines.
  const headingLines = contact.heading.split('\n');

  const feedback =
    copyState === 'copied'
      ? contact.copyLabels.copied
      : copyState === 'error'
        ? contact.copyLabels.error
        : '';

  return (
    <div className="contact-page">
      <div className="section-wrap contact-frame">
        <header className="contact-frame__head" data-reveal>
          <div className="contact-frame__meta">
            <MetaTag>{contact.index}</MetaTag>
            <MetaTag>{contact.eyebrow}</MetaTag>
          </div>
          <h1 className="contact-frame__title display-heading">
            {headingLines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </h1>
        </header>

        <div className="contact-frame__grid">
          <section className="contact-direct" aria-label="Direct email contact" data-reveal>
            <p className="contact-direct__label"><MetaTag>Email</MetaTag></p>

            <a className="contact-direct__email" href={`mailto:${email}`}>
              {email}
            </a>

            <div className="contact-direct__actions">
              <button
                type="button"
                className="contact-copy"
                data-state={copyState}
                onClick={copyEmail}
                aria-label={`${contact.copyLabels.copy}: ${email}`}
              >
                <span aria-hidden="true">⧉</span>
                {copyState === 'copied' ? contact.copyLabels.copied : contact.copyLabels.copy}
              </button>
              <span
                className="contact-copy__status"
                data-state={copyState}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </span>
            </div>

            <div className="contact-direct__meta">
              <MetaTag>{identity.location}</MetaTag>
              <p>{contact.note}</p>
            </div>
          </section>

          <section className="contact-channels" aria-label="Contact channels" data-reveal>
            <p className="contact-channels__label"><MetaTag>Channels</MetaTag></p>
            <ul className="contact-channels__list">
              {contact.channels.map((channel) => {
                const external = /^https?:\/\//i.test(channel.href);
                return (
                  <li className="contact-channel" key={channel.label}>
                    <a
                      href={channel.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className="contact-channel__label">{channel.label}</span>
                      <span className="contact-channel__value">{channel.value ?? channel.href}</span>
                      <span className="contact-channel__arrow" aria-hidden="true">
                        {external ? '↗' : '→'}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
