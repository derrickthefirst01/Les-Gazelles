import { useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  FileText,
  Loader2,
  Pencil,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
  Users,
} from 'lucide-react';
import { applicationApi } from '../../lib/api';
import { SCHOOL } from '../../lib/site';
import Button from '../ui/Button';

const STEPS = [
  { id: 1, title: 'Student', icon: UserRound },
  { id: 2, title: 'Parent / guardian', icon: Users },
  { id: 3, title: 'Documents', icon: FileText },
  { id: 4, title: 'Review', icon: CheckCircle2 },
];

const CLASS_OPTIONS = ['Pre-Primary (PPR)', 'Primary (PR)'];
const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];
const PHONE_PATTERN = /^[+0-9()\s-]{7,30}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FILE_MB = 5;
const MAX_FILES = 5;
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

function academicYears() {
  const current = new Date().getFullYear();
  return [current - 1, current, current + 1, current + 2].map(
    (year) => `${year}-${year + 1}`
  );
}

const EMPTY = {
  studentFullName: '',
  dateOfBirth: '',
  gender: '',
  nationality: '',
  classApplyingFor: '',
  previousSchool: '',
  academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
  guardianFullName: '',
  relationship: '',
  phone: '',
  alternatePhone: '',
  email: '',
  address: '',
  specialInformation: '',
};

const FIELD_STEP = {
  studentFullName: 1,
  dateOfBirth: 1,
  gender: 1,
  nationality: 1,
  classApplyingFor: 1,
  previousSchool: 1,
  academicYear: 1,
  guardianFullName: 2,
  relationship: 2,
  phone: 2,
  alternatePhone: 2,
  email: 2,
  address: 2,
  consent: 3,
};

export default function ApplicationForm() {
  const formId = useId();
  const fileInputRef = useRef(null);
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(EMPTY);
  const [documents, setDocuments] = useState([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [fileError, setFileError] = useState('');
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const years = useMemo(academicYears, []);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const update = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setServerError('');
  };

  const validateStep = (targetStep = step) => {
    const next = {};

    if (targetStep === 1) {
      if (values.studentFullName.trim().length < 2) next.studentFullName = 'Please enter the student’s full name.';
      if (!values.dateOfBirth) next.dateOfBirth = 'Please provide the student’s date of birth.';
      else if (values.dateOfBirth > today) next.dateOfBirth = 'The date of birth cannot be in the future.';
      if (!values.gender) next.gender = 'Please select the student’s gender.';
      if (values.nationality.trim().length < 2) next.nationality = 'Please enter the student’s nationality.';
      if (!values.classApplyingFor) next.classApplyingFor = 'Please choose the class you are applying for.';
      if (!values.academicYear) next.academicYear = 'Please choose the academic year.';
    }

    if (targetStep === 2) {
      if (values.guardianFullName.trim().length < 2) next.guardianFullName = 'Please enter the parent or guardian’s full name.';
      if (values.relationship.trim().length < 2) next.relationship = 'Please tell us your relationship to the student.';
      if (!PHONE_PATTERN.test(values.phone.trim())) next.phone = 'Please enter a valid telephone number.';
      if (values.alternatePhone.trim() && !PHONE_PATTERN.test(values.alternatePhone.trim())) {
        next.alternatePhone = 'Please enter a valid alternative telephone number.';
      }
      if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
        next.email = 'Please enter a valid email address, or leave it empty.';
      }
      if (values.address.trim().length < 5) next.address = 'Please enter the residential address.';
    }

    if (targetStep === 3 && !consent) {
      next.consent = 'Please confirm that the school may use this information to review the application.';
    }

    return next;
  };

  const goNext = () => {
    setServerError('');
    const nextErrors = validateStep(step);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep((current) => Math.min(current + 1, 4));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setServerError('');
    setStep((current) => Math.max(current - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFiles = (event) => {
    setFileError('');
    const incoming = Array.from(event.target.files || []);
    event.target.value = '';
    if (incoming.length === 0) return;

    const next = [...documents];
    for (const file of incoming) {
      if (next.length >= MAX_FILES) {
        setFileError(`You can upload up to ${MAX_FILES} documents.`);
        break;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        setFileError('Documents must be PDF, JPG, PNG or WebP files.');
        continue;
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setFileError(`Each document must be smaller than ${MAX_FILE_MB}MB.`);
        continue;
      }
      const duplicate = next.some(
        (item) => item.name === file.name && item.size === file.size
      );
      if (!duplicate) next.push(file);
    }
    setDocuments(next);
  };

  const removeFile = (index) => {
    setDocuments((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setFileError('');
  };

  const jumpToStep = (targetStep) => {
    setStep(targetStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const allErrors = { ...validateStep(1), ...validateStep(2), ...validateStep(3) };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const firstField = Object.keys(allErrors)[0];
      setStep(FIELD_STEP[firstField] || 1);
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => formData.append(key, value));
      formData.append('consent', 'true');
      documents.forEach((file) => formData.append('documents', file));

      const data = await applicationApi.create(formData);
      setResult(data.application);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (requestError) {
      if (requestError.errors) {
        setErrors(requestError.errors);
        const firstField = Object.keys(requestError.errors)[0];
        setStep(FIELD_STEP[firstField] || 1);
      }
      setServerError(requestError.message || 'The application could not be submitted. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="overflow-hidden rounded-[32px] border border-growth/25 bg-white shadow-lift">
        <div className="bg-[linear-gradient(120deg,#0F355F_0%,#164E8A_60%,#27A875_100%)] px-7 py-9 text-white sm:px-10">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 ring-1 ring-white/30">
            <CheckCircle2 size={28} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.22em] text-gold-soft">
            Application received
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
            Thank you. Your application is with the school.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-white/65">
            The school will review the details you provided and contact you using the telephone
            number or email address on the application.
          </p>
        </div>

        <div className="px-7 py-8 sm:px-10">
          <div className="rounded-2xl border border-navy/10 bg-mist p-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink/40">
              Your application reference
            </p>
            <p className="mt-2 font-display text-3xl tracking-[0.06em] text-navy">
              {result.reference}
            </p>
            <p className="mt-2 text-[11px] leading-5 text-ink/50">
              Please keep this reference. Quote it when you contact the school about this
              application.
            </p>
          </div>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Student
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy">{result.studentName}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Class
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy">{result.classApplyingFor}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Academic year
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy">{result.academicYear}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Documents received
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy">{result.documentCount}</dd>
            </div>
          </dl>

          <div className="mt-7 rounded-2xl bg-cream p-5">
            <p className="text-[11px] leading-6 text-ink/60">
              A submitted application does not confirm a place. The school will review your
              application and explain the next step. You can call{' '}
              <a href={SCHOOL.phoneHref} className="font-semibold text-royal underline underline-offset-2">
                {SCHOOL.phoneDisplay}
              </a>{' '}
              or email{' '}
              <a href={`mailto:${SCHOOL.email}`} className="font-semibold text-royal underline underline-offset-2">
                {SCHOOL.email}
              </a>{' '}
              with your reference.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/" variant="navy">
              Return to homepage
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setValues(EMPTY);
                setDocuments([]);
                setConsent(false);
                setErrors({});
                setServerError('');
                setResult(null);
                setStep(1);
              }}
            >
              Start another application
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="overflow-hidden rounded-[32px] border border-navy/10 bg-white shadow-lift"
    >
      <div className="border-b border-navy/8 bg-mist px-5 py-5 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
            Step {step} of {STEPS.length}
          </p>
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
            {STEPS[step - 1].title}
          </p>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy/10">
          <span
            className="block h-full rounded-full bg-[linear-gradient(90deg,#2878B8_0%,#164E8A_55%,#27A875_100%)] transition-all duration-500"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>

        <ol className="mt-4 flex items-center justify-between gap-1">
          {STEPS.map((item) => {
            const Icon = item.icon;
            const complete = step > item.id;
            const active = step === item.id;
            return (
              <li key={item.id} className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-bold transition ${
                    active
                      ? 'bg-navy text-white shadow-soft'
                      : complete
                        ? 'bg-growth text-white'
                        : 'bg-white text-ink/35 ring-1 ring-navy/10'
                  }`}
                >
                  {complete ? <Check size={13} strokeWidth={3} /> : <Icon size={13} />}
                </span>
                <span
                  className={`hidden truncate text-[9px] font-bold uppercase tracking-[0.1em] sm:block ${
                    active ? 'text-navy' : complete ? 'text-growth' : 'text-ink/35'
                  }`}
                >
                  {item.title}
                </span>
                {item.id < STEPS.length ? (
                  <ChevronRight size={12} className="ml-auto hidden shrink-0 text-ink/20 sm:block" aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        {step === 1 ? (
          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Student information</h2>
            <p className="mt-2 text-[13px] leading-6 text-ink/55">
              Tell us about the child you are applying for.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-student-name`} className="field-label">
                  Student full name
                </label>
                <input
                  id={`${formId}-student-name`}
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  className="field"
                  value={values.studentFullName}
                  onChange={update('studentFullName')}
                  placeholder="Child’s full name"
                  aria-invalid={Boolean(errors.studentFullName)}
                />
                {errors.studentFullName ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.studentFullName}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-dob`} className="field-label">
                  Date of birth
                </label>
                <input
                  id={`${formId}-dob`}
                  type="date"
                  max={today}
                  className="field"
                  value={values.dateOfBirth}
                  onChange={update('dateOfBirth')}
                  aria-invalid={Boolean(errors.dateOfBirth)}
                />
                {errors.dateOfBirth ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.dateOfBirth}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-gender`} className="field-label">
                  Gender
                </label>
                <select
                  id={`${formId}-gender`}
                  className="field"
                  value={values.gender}
                  onChange={update('gender')}
                  aria-invalid={Boolean(errors.gender)}
                >
                  <option value="">Select gender</option>
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.gender ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.gender}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-nationality`} className="field-label">
                  Nationality
                </label>
                <input
                  id={`${formId}-nationality`}
                  type="text"
                  maxLength={80}
                  className="field"
                  value={values.nationality}
                  onChange={update('nationality')}
                  placeholder="e.g. Rwandan"
                  aria-invalid={Boolean(errors.nationality)}
                />
                {errors.nationality ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.nationality}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-class`} className="field-label">
                  Class applying for
                </label>
                <select
                  id={`${formId}-class`}
                  className="field"
                  value={values.classApplyingFor}
                  onChange={update('classApplyingFor')}
                  aria-invalid={Boolean(errors.classApplyingFor)}
                >
                  <option value="">Select a class</option>
                  {CLASS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.classApplyingFor ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.classApplyingFor}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-year`} className="field-label">
                  Academic year
                </label>
                <select
                  id={`${formId}-year`}
                  className="field"
                  value={values.academicYear}
                  onChange={update('academicYear')}
                  aria-invalid={Boolean(errors.academicYear)}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                {errors.academicYear ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.academicYear}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-previous`} className="field-label">
                  Previous school{' '}
                  <span className="font-medium normal-case tracking-normal text-ink/35">
                    (optional)
                  </span>
                </label>
                <input
                  id={`${formId}-previous`}
                  type="text"
                  maxLength={160}
                  className="field"
                  value={values.previousSchool}
                  onChange={update('previousSchool')}
                  placeholder="Name of the previous school, if any"
                />
              </div>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Parent or guardian</h2>
            <p className="mt-2 text-[13px] leading-6 text-ink/55">
              We will use these details to contact you about the application.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-guardian`} className="field-label">
                  Full name
                </label>
                <input
                  id={`${formId}-guardian`}
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  className="field"
                  value={values.guardianFullName}
                  onChange={update('guardianFullName')}
                  placeholder="Parent or guardian’s full name"
                  aria-invalid={Boolean(errors.guardianFullName)}
                />
                {errors.guardianFullName ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.guardianFullName}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-relationship`} className="field-label">
                  Relationship to student
                </label>
                <input
                  id={`${formId}-relationship`}
                  type="text"
                  maxLength={60}
                  className="field"
                  value={values.relationship}
                  onChange={update('relationship')}
                  placeholder="e.g. Mother, father, guardian"
                  aria-invalid={Boolean(errors.relationship)}
                />
                {errors.relationship ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.relationship}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-phone`} className="field-label">
                  Telephone number
                </label>
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  className="field"
                  value={values.phone}
                  onChange={update('phone')}
                  placeholder="+250 7…"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.phone}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor={`${formId}-alt-phone`} className="field-label">
                  Alternative number{' '}
                  <span className="font-medium normal-case tracking-normal text-ink/35">
                    (optional)
                  </span>
                </label>
                <input
                  id={`${formId}-alt-phone`}
                  type="tel"
                  maxLength={30}
                  className="field"
                  value={values.alternatePhone}
                  onChange={update('alternatePhone')}
                  placeholder="Another contact number"
                  aria-invalid={Boolean(errors.alternatePhone)}
                />
                {errors.alternatePhone ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.alternatePhone}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-email`} className="field-label">
                  Email address{' '}
                  <span className="font-medium normal-case tracking-normal text-ink/35">
                    (optional)
                  </span>
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  className="field"
                  value={values.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.email}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-address`} className="field-label">
                  Residential address
                </label>
                <textarea
                  id={`${formId}-address`}
                  rows={3}
                  maxLength={300}
                  className="field resize-none"
                  value={values.address}
                  onChange={update('address')}
                  placeholder="Village or sector, district, province"
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address ? (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.address}</p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Additional information</h2>
            <p className="mt-2 text-[13px] leading-6 text-ink/55">
              Share anything the school should know and attach supporting documents if you have them.
            </p>

            <div className="mt-6">
              <label htmlFor={`${formId}-notes`} className="field-label">
                Special information{' '}
                <span className="font-medium normal-case tracking-normal text-ink/35">
                  (optional)
                </span>
              </label>
              <textarea
                id={`${formId}-notes`}
                rows={5}
                maxLength={2000}
                className="field resize-none"
                value={values.specialInformation}
                onChange={update('specialInformation')}
                placeholder="Medical information, learning support needs, or anything else the school should know."
              />
            </div>

            <div className="mt-6">
              <p className="field-label">Supporting documents (optional)</p>
              <div className="rounded-2xl border border-dashed border-navy/20 bg-mist p-5">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
                      <Upload size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-navy">
                        Attach documents if available
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-ink/50">
                        PDF, JPG, PNG or WebP. Up to {MAX_FILES} files, {MAX_FILE_MB}MB each.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-navy transition hover:border-royal/40 hover:text-royal"
                  >
                    Choose files
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={handleFiles}
                    className="sr-only"
                  />
                </div>

                {documents.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {documents.map((file, index) => (
                      <li
                        key={`${file.name}-${file.size}-${index}`}
                        className="flex items-center gap-3 rounded-xl border border-navy/8 bg-white px-3.5 py-2.5"
                      >
                        <FileText size={15} className="shrink-0 text-royal" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] font-medium text-navy">
                            {file.name}
                          </span>
                          <span className="block text-[10px] text-ink/40">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/35 transition hover:bg-red-50 hover:text-red-600"
                          aria-label={`Remove ${file.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {fileError ? (
                  <p className="mt-3 text-[11px] text-red-600" role="alert">
                    {fileError}
                  </p>
                ) : null}
              </div>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-navy/10 bg-cream p-4">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  setErrors((current) => ({ ...current, consent: '' }));
                }}
                className="mt-0.5 h-4 w-4 accent-[#164E8A]"
                aria-invalid={Boolean(errors.consent)}
              />
              <span className="text-[12px] leading-6 text-ink/65">
                I confirm that the information provided is accurate and that Les Gazelles Nursery
                and Primary School may use it to review this application and contact me.
              </span>
            </label>
            {errors.consent ? (
              <p className="mt-1.5 text-[11px] text-red-600">{errors.consent}</p>
            ) : null}
          </div>
        ) : null}

        {step === 4 ? (
          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Review your application</h2>
            <p className="mt-2 text-[13px] leading-6 text-ink/55">
              Please check the details below before submitting. Use the edit buttons to make changes.
            </p>

            <div className="mt-6 space-y-4">
              <section className="rounded-2xl border border-navy/8 bg-mist p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
                    Student information
                  </h3>
                  <button
                    type="button"
                    onClick={() => jumpToStep(1)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-navy/50 transition hover:text-royal"
                  >
                    <Pencil size={12} aria-hidden="true" />
                    Edit
                  </button>
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Full name</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.studentFullName}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Date of birth</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.dateOfBirth}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Gender</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.gender}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Nationality</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.nationality}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Class</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.classApplyingFor}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Academic year</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.academicYear}</dd>
                  </div>
                  {values.previousSchool ? (
                    <div className="sm:col-span-2">
                      <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Previous school</dt>
                      <dd className="mt-0.5 font-semibold text-navy">{values.previousSchool}</dd>
                    </div>
                  ) : null}
                </dl>
              </section>

              <section className="rounded-2xl border border-navy/8 bg-mist p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
                    Parent or guardian
                  </h3>
                  <button
                    type="button"
                    onClick={() => jumpToStep(2)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-navy/50 transition hover:text-royal"
                  >
                    <Pencil size={12} aria-hidden="true" />
                    Edit
                  </button>
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Full name</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.guardianFullName}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Relationship</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.relationship}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Telephone</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Alternative</dt>
                    <dd className="mt-0.5 font-semibold text-navy">
                      {values.alternatePhone || 'Not provided'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Email</dt>
                    <dd className="mt-0.5 break-all font-semibold text-navy">
                      {values.email || 'Not provided'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[10px] uppercase tracking-[0.1em] text-ink/40">Address</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{values.address}</dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-2xl border border-navy/8 bg-mist p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
                    Additional information
                  </h3>
                  <button
                    type="button"
                    onClick={() => jumpToStep(3)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-navy/50 transition hover:text-royal"
                  >
                    <Pencil size={12} aria-hidden="true" />
                    Edit
                  </button>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink/65">
                  {values.specialInformation || 'No additional information provided.'}
                </p>
                <p className="mt-3 text-[11px] text-ink/45">
                  {documents.length === 0
                    ? 'No supporting documents attached.'
                    : `${documents.length} supporting ${documents.length === 1 ? 'document' : 'documents'} attached.`}
                </p>
              </section>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-growth/25 bg-growth-soft px-4 py-3.5">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-growth" aria-hidden="true" />
              <p className="text-[11px] leading-5 text-ink/60">
                Your application and documents are shared only with authorised school staff. A
                submitted application does not confirm a place.
              </p>
            </div>
          </div>
        ) : null}

        {serverError ? (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
          >
            {serverError}
          </p>
        ) : null}

        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-navy/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 1 ? (
            <Button type="button" variant="ghost" onClick={goBack}>
              <ArrowLeft size={14} aria-hidden="true" />
              Back
            </Button>
          ) : (
            <span className="hidden sm:block" />
          )}

          {step < 4 ? (
            <Button type="button" onClick={goNext} size="lg">
              Continue
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                  Submitting…
                </>
              ) : (
                <>
                  Submit application
                  <ArrowRight size={15} aria-hidden="true" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
