import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { name: '', registerNumber: '', email: '', phone: '', department: 'BCA', year: '1', status: 'Active' };
const departments = ['BCA', 'BBA', 'B.Com', 'BA', 'B.Sc', 'Other'];

export default function StudentForm({ student, onClose, onSave, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  useEffect(() => { setForm(student ? { ...student, year: String(student.year) } : empty); }, [student]);
  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter at least 2 characters.';
    if (!form.registerNumber.trim()) next.registerNumber = 'Register number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.';
    if (form.phone && !/^[0-9+()\-\s]{7,20}$/.test(form.phone)) next.phone = 'Enter a valid phone number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = e => { e.preventDefault(); if (validate()) onSave({ ...form, year: Number(form.year) }); };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-head"><div><p className="eyebrow">STUDENT RECORD</p><h2 id="form-title">{student ? 'Edit student' : 'Add new student'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20}/></button></div>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          <label className="field full">Full name *<input name="name" value={form.name} onChange={change} placeholder="e.g. Ananya Rao" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
          <label className="field">Register number *<input name="registerNumber" value={form.registerNumber} onChange={change} placeholder="e.g. BCA2026001" />{errors.registerNumber && <small className="field-error">{errors.registerNumber}</small>}</label>
          <label className="field">Email address *<input name="email" type="email" value={form.email} onChange={change} placeholder="student@example.com" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
          <label className="field">Phone number<input name="phone" value={form.phone} onChange={change} placeholder="Optional" />{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
          <label className="field">Department<select name="department" value={form.department} onChange={change}>{departments.map(d => <option key={d}>{d}</option>)}</select></label>
          <label className="field">Year of study<select name="year" value={form.year} onChange={change}>{[1,2,3,4,5,6].map(y => <option key={y} value={y}>Year {y}</option>)}</select></label>
          <label className="field">Status<select name="status" value={form.status} onChange={change}><option>Active</option><option>Inactive</option></select></label>
        </div>
        <div className="modal-actions"><button type="button" className="btn btn-light" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : student ? 'Save changes' : 'Add student'}</button></div>
      </form>
    </section>
  </div>;
}
