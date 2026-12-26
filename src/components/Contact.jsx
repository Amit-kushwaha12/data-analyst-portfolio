import React, { useRef, useState } from 'react';
import { Mail, Copy, Check, MapPin, Github, Linkedin, Send, X, CheckCircle2 } from 'lucide-react';
import { profile } from '../data';

// Browser-based composition works without a configured desktop mail application.
export const emailHref = (subject = '', body = '') =>
  'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
export const gmailHref = (subject = '', body = '') =>
  'https://mail.google.com/mail/?' + new URLSearchParams({view:'cm', fs:'1', to:profile.email, su:subject, body});
export const outlookHref = (subject = '', body = '') =>
  'https://outlook.office.com/mail/deeplink/compose?' + new URLSearchParams({to:profile.email, subject, body});

async function copyText(value) {
  try { await navigator.clipboard.writeText(value); return true; } catch {}
  try {
    const field = document.createElement('textarea');
    field.value = value;
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    // Inside a modal, the fallback needs to be in the active dialog.
    (document.querySelector('dialog[open]') || document.body).appendChild(field);
    field.focus();
    field.select();
    const result = document.execCommand('copy');
    field.remove();
    return result;
  } catch { return false; }
}

export function SocialLinks({ compact = false }) {
  return <div className={compact ? 'social-links compact' : 'social-links'}>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19}/>{!compact && 'LinkedIn'}</a>
    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19}/>{!compact && 'GitHub'}</a>
  </div>;
}

function CopyButton({ value, label }) {
  const [status, setStatus] = useState('');
  return <div className="copy-wrap">
    <button type="button" className="button secondary" onClick={async () => setStatus(await copyText(value) ? 'Copied to clipboard' : 'Please select and copy the text manually.')}>
      {status === 'Copied to clipboard' ? <Check size={17}/> : <Copy size={17}/>}
      {status === 'Copied to clipboard' ? 'Copied' : label}
    </button>
    <span role="status" className="status-text">{status === 'Copied to clipboard' ? '' : status}</span>
  </div>;
}

function EmailOptions({ subject = 'Data Analyst opportunity', body = '' }) {
  return <div className="email-options">
    <a className="button primary" href={gmailHref(subject,body)} target="_blank" rel="noopener noreferrer"><Mail size={17}/> Open Gmail</a>
    <a className="button secondary" href={outlookHref(subject,body)} target="_blank" rel="noopener noreferrer">Outlook</a>
    <a className="button secondary" href={emailHref(subject,body)}>Email app</a>
  </div>;
}

export function ContactDialog({ dialogRef }) {
  function close() { dialogRef.current?.close(); }
  return <dialog ref={dialogRef} className="contact-dialog" aria-labelledby="contact-dialog-title" onClick={e => { if(e.target === dialogRef.current) close(); }}>
    <div className="dialog-content">
      <button type="button" className="icon-button close-dialog" aria-label="Close contact panel" onClick={close}><X size={22}/></button>
      <div className="section-icon"><Mail size={25}/></div>
      <h2 id="contact-dialog-title">Contact Amit</h2>
      <p className="muted">For interviews, Data Analyst openings and professional inquiries.</p>
      <div className="email-address"><span>Email address</span><strong>{profile.email}</strong></div>
      <CopyButton value={profile.email} label="Copy email address"/>
      <EmailOptions/>
      <p className="help-text">Your email service opens with Amit as the recipient. Review and send the message there.</p>
      <div className="dialog-footer"><SocialLinks/></div>
    </div>
  </dialog>;
}

export function ContactSection() {
  const [draft, setDraft] = useState(null);
  const draftRef = useRef(null);
  function prepare(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraft({
      subject: String(data.get('subject')).trim(),
      body: 'Hi Amit,\n\n' + String(data.get('message')).trim() + '\n\nRegards,\n' + String(data.get('name')).trim() + '\n' + String(data.get('email')).trim(),
    });
    requestAnimationFrame(() => draftRef.current?.scrollIntoView({ block:'nearest', behavior:'instant' }));
  }
  return <section id="contact" className="section contact-section">
    <div className="container">
      <header className="section-header"><div><div className="eyebrow">Contact</div><h2>Let's discuss your next Data Analyst hire.</h2><p>Open to entry-level data analytics and business intelligence opportunities.</p></div></header>
      <div className="contact-grid">
        <div className="contact-info panel">
          <div className="contact-info-item"><div className="section-icon"><Mail size={21}/></div><div><label>Email</label><strong>{profile.email}</strong></div></div>
          <CopyButton value={profile.email} label="Copy email address"/>
          <div className="contact-info-item location"><div className="section-icon"><MapPin size={21}/></div><div><label>Location</label><strong>{profile.location}</strong></div></div>
          <EmailOptions/>
          <SocialLinks/>
          <p className="help-text">You can use Gmail, Outlook, or your preferred email app.</p>
        </div>
        <div className="contact-form panel">
          <h3>Recruiter inquiry</h3>
          <form onSubmit={prepare}>
            <div className="form-row">
              <label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required/></label>
              <label>Work email<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required/></label>
            </div>
            <label>Subject<input name="subject" placeholder="Data Analyst opportunity" required/></label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me about the role..." required/></label>
            <button type="submit" className="button primary"><Send size={17}/> Prepare email</button>
            <p className="help-text">Prepares a draft for review; it won't send until you send it from your email service.</p>
          </form>
          {draft && <div className="draft-panel" ref={draftRef}>
            <h4><CheckCircle2 size={18}/> Your draft is ready</h4>
            <p className="help-text">No message has been sent yet.</p>
            <p className="draft-subject"><strong>Subject:</strong> {draft.subject}</p>
            <pre>{draft.body}</pre>
            <EmailOptions subject={draft.subject} body={draft.body}/>
            <CopyButton value={'To: '+profile.email+'\nSubject: '+draft.subject+'\n\n'+draft.body} label="Copy complete draft"/>
          </div>}
        </div>
      </div>
    </div>
  </section>;
}
