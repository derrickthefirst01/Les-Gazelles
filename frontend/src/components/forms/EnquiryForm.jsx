import { useId, useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { enquiryApi } from '../../lib/api';
import Button from '../ui/Button';

const EMPTY = {
  parentName: '',
  phone: '',
  email: '',
  studentName: '',
  level: '',
  message: '',
};

const PHONE_PATTERN = /^[+0-9()\s-]{7,30}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryForm({ type = 'admission', tone = 'light' }) {
  const formId = useId();
  const isAdmission = type === 'admission';
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setServerError('');
  };

  const validate = () => {
    const next = {};
    if (values.parentName.trim().length < 2) next.parentName = 'Please enter your full name.';
    if (!PHONE_PATTERN.test(values.phone.trim())) {
      next.phone = 'Please enter a valid telephone number.';
    }
    if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address, or leave it empty.';
    }
    if (isAdmission && values.studentName.trim().length < 2) {
      next.studentName = 'Please enter the child’s name.';
    }
    if (isAdmission && !values.level) {
      next.level = 'Please choose a level.';
    }
    if (!isAdmission && !values.message.trim()) {
      next.message = 'Please add a short message.';
    }
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const data = await enquiryApi.create({
        type,
        parentName: values.parentName,
        phone: values.phone,
        email: values.email,
        studentName: isAdmission ? values.studentName : '',
        level: isAdmission ? values.level : '',
        message: values.message,
      });
      setSuccess(data?.message || 'Your enquiry has been received.');
      setValues(EMPTY);
    } catch (requestError) {
      setServerError(requestError.message || 'The enquiry could not be sent. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-[28px] border border-navy/15 bg-cream p-8 sm:p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white">
          <CheckCircle2 size={26} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl text-navy">Thank you — your enquiry is in.</h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-ink/60">{success}</p>
        {isAdmission ? (
          <p className="mt-3 text-[11px] leading-5 text-ink/40">
            An enquiry starts a conversation with the school. It does not confirm a place.
          </p>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="mt-6"
          onClick={() => setSuccess('')}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const dark = tone === 'dark';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="field-label">
            {isAdmission ? 'Parent or guardian name' : 'Your name'}
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={values.parentName}
            onChange={update('parentName')}
            className="field"
            placeholder="Full name"
            aria-invalid={Boolean(errors.parentName)}
          />
          {errors.parentName ? <p className="mt-1.5 text-[11px] text-red-600">{errors.parentName}</p> : null}
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="field-label">
            Phone number
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            value={values.phone}
            onChange={update('phone')}
            className="field"
            placeholder="+250 7…"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className="mt-1.5 text-[11px] text-red-600">{errors.phone}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-email`} className="field-label">
          Email <span className="font-medium normal-case tracking-normal text-ink/35">(optional)</span>
        </label>
        <input
          id={`${formId}-email`}
          type="email"
          autoComplete="email"
          maxLength={160}
          value={values.email}
          onChange={update('email')}
          className="field"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <p className="mt-1.5 text-[11px] text-red-600">{errors.email}</p> : null}
      </div>

      {isAdmission ? (
        <>
          <div>
            <label htmlFor={`${formId}-student`} className="field-label">
              Child’s name
            </label>
            <input
              id={`${formId}-student`}
              type="text"
              required
              maxLength={120}
              value={values.studentName}
              onChange={update('studentName')}
              className="field"
              placeholder="Child’s full name"
              aria-invalid={Boolean(errors.studentName)}
            />
            {errors.studentName ? (
              <p className="mt-1.5 text-[11px] text-red-600">{errors.studentName}</p>
            ) : null}
          </div>

          <fieldset>
            <legend className="field-label">Education level</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {['Pre-Primary', 'Primary'].map((level) => (
                <label
                  key={level}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                    values.level === level
                      ? 'border-navy bg-navy/[0.03] font-semibold text-navy'
                      : 'border-navy/15 bg-white text-ink/60 hover:border-navy/30'
                  }`}
                >
                  <span>
                    {level}
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.08em] text-ink/35">
                      {level === 'Pre-Primary' ? 'PPR' : 'PR'}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name={`${formId}-level`}
                    value={level}
                    checked={values.level === level}
                    onChange={update('level')}
                    className="h-4 w-4 accent-[#0A0A0A]"
                  />
                </label>
              ))}
            </div>
            {errors.level ? <p className="mt-1.5 text-[11px] text-red-600">{errors.level}</p> : null}
          </fieldset>
        </>
      ) : null}

      <div>
        <label htmlFor={`${formId}-message`} className="field-label">
          Message{' '}
          {isAdmission ? (
            <span className="font-medium normal-case tracking-normal text-ink/35">(optional)</span>
          ) : null}
        </label>
        <textarea
          id={`${formId}-message`}
          rows={4}
          maxLength={2000}
          required={!isAdmission}
          value={values.message}
          onChange={update('message')}
          className={`field resize-none ${dark ? 'bg-white' : ''}`}
          placeholder={
            isAdmission
              ? 'Anything you would like the school to know, or a question about your child.'
              : 'How can the school help?'
          }
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className="mt-1.5 text-[11px] text-red-600">{errors.message}</p> : null}
      </div>

      {serverError ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send size={14} aria-hidden="true" />
            {isAdmission ? 'Send admission enquiry' : 'Send message'}
          </>
        )}
      </Button>

      <p className="text-[10px] leading-5 text-ink/40">
        {isAdmission
          ? 'This is an enquiry, not a confirmation of admission. The school will contact you to discuss the next step.'
          : 'Your message is sent to the school office. Please call or use WhatsApp if you need an urgent reply.'}
      </p>
    </form>
  );
}
