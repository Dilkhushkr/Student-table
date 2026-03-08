import { useState, useEffect } from 'react';
import { Student, StudentFormData, FormErrors } from '../types';
import { validateStudentForm, hasErrors } from '../utils/validation';

interface StudentFormProps {
  onSubmit: (data: StudentFormData) => Promise<void>;
  onCancel: () => void;
  editingStudent?: Student | null;
  loading: boolean;
}

const EMPTY_FORM: StudentFormData = { name: '', email: '', age: '' };

export default function StudentForm({
  onSubmit,
  onCancel,
  editingStudent,
  loading,
}: StudentFormProps) {
  const [form, setForm] = useState<StudentFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        email: editingStudent.email,
        age: String(editingStudent.age),
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setTouched({});
  }, [editingStudent]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      setErrors(validateStudentForm(updated));
    }
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateStudentForm(form));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched = { name: true, email: true, age: true };
    setTouched(allTouched);
    const errs = validateStudentForm(form);
    setErrors(errs);
    if (hasErrors(errs)) return;
    await onSubmit(form);
    setForm(EMPTY_FORM);
    setTouched({});
    setErrors({});
  }

  const isEditing = !!editingStudent;

  return (
    <div className="form-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="form-modal">
        <div className="form-header">
          <div className="form-title-row">
            <span className="form-label-tag">{isEditing ? 'EDIT' : 'NEW'}</span>
            <h2 className="form-title">{isEditing ? 'Edit Student' : 'Add Student'}</h2>
          </div>
          <button className="close-btn" onClick={onCancel} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`field-input ${errors.name && touched.name ? 'input-error' : ''}`}
              placeholder="e.g. Arjun Sharma"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {errors.name && touched.name && (
              <span className="error-msg">⚠ {errors.name}</span>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`field-input ${errors.email && touched.email ? 'input-error' : ''}`}
              placeholder="e.g. arjun@example.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {errors.email && touched.email && (
              <span className="error-msg">⚠ {errors.email}</span>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="age">
              Age
            </label>
            <input
              id="age"
              name="age"
              type="number"
              className={`field-input field-input--narrow ${errors.age && touched.age ? 'input-error' : ''}`}
              placeholder="e.g. 21"
              value={form.age}
              onChange={handleChange}
              onBlur={handleBlur}
              min={5}
              max={100}
            />
            {errors.age && touched.age && (
              <span className="error-msg">⚠ {errors.age}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? (
                <span className="btn-loading">
                  <span className="spinner" />
                  {isEditing ? 'Saving…' : 'Adding…'}
                </span>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Add Student'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
