import { useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, BookOpen, GraduationCap, Plus, Search, Users, Pencil, Trash2, RefreshCw, Mail, Phone, ChevronDown } from 'lucide-react';
import { studentApi } from '../services/api';
import StudentForm from '../components/StudentForm';

const initials = name => name.split(' ').filter(Boolean).slice(0,2).map(part => part[0]).join('').toUpperCase();
const colors = ['#e7eafe', '#dff5ed', '#fff0df', '#fbe5ef', '#e5f2fb'];

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, departments: [] });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All Departments');
  const [status, setStatus] = useState('All Statuses');
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [list, summary] = await Promise.all([studentApi.list({ search, department, status }), studentApi.stats()]);
      setStudents(list.data); setStats(summary.data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, department, status]);
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [load]);
  const departmentCount = useMemo(() => stats.departments.length, [stats.departments]);

  const saveStudent = async payload => {
    setSaving(true); setError('');
    try {
      if (modal?.student) await studentApi.update(modal.student._id, payload); else await studentApi.create(payload);
      setModal(null); setNotice(modal?.student ? 'Student details updated.' : 'Student added successfully.'); await load();
      setTimeout(() => setNotice(''), 3000);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };
  const removeStudent = async student => {
    if (!window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) return;
    try { await studentApi.remove(student._id); setNotice('Student record deleted.'); await load(); setTimeout(() => setNotice(''), 3000); }
    catch (err) { setError(err.message); }
  };

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#top"><span className="brand-mark"><GraduationCap size={23}/></span><span>student<span className="brand-accent">hub</span><small>MANAGEMENT PORTAL</small></span></a>
      <div className="side-label">WORKSPACE</div>
      <a className="nav-item active" href="#dashboard"><Activity size={18}/> Dashboard</a>
      <a className="nav-item" href="#students"><Users size={18}/> Students</a>
      <div className="side-label side-label-lower">MANAGEMENT</div>
      <a className="nav-item" href="#students" onClick={() => { setDepartment('All Departments'); setStatus('All Statuses'); }}><BookOpen size={18}/> Departments</a>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><strong>Stay organised</strong><p>Keep student records clear, current and easy to find.</p></div><div className="profile"><div className="profile-avatar">SH</div><div><strong>Admin Portal</strong><small>StudentHub workspace</small></div></div></div>
    </aside>
    <main className="main-content" id="top">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div><div className="topbar-right"><span className="live-dot"></span><span>System overview</span><div className="top-avatar">A</div></div></header>
      <div className="page-wrap" id="dashboard">
        <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Student dashboard</h1><p className="subheading">A clear view of your student records and activity.</p></div><button className="btn btn-primary" onClick={() => setModal({ student: null })}><Plus size={17}/> Add student</button></div>
        {notice && <div className="notice success">{notice}</div>}
        {error && <div className="notice error">{error}<button onClick={() => setError('')}>Dismiss</button></div>}
        <section className="stats-grid" aria-label="Student statistics">
          <StatCard title="Total students" value={stats.total} note="All registered records" icon={<Users size={20}/>} tone="purple" />
          <StatCard title="Active students" value={stats.active} note="Currently active" icon={<Activity size={20}/>} tone="green" />
          <StatCard title="Inactive students" value={stats.inactive} note="Not currently active" icon={<BookOpen size={20}/>} tone="orange" />
          <StatCard title="Departments" value={departmentCount} note="With student records" icon={<GraduationCap size={20}/>} tone="blue" />
        </section>
        <section className="table-panel" id="students">
          <div className="panel-heading"><div><h2>Student directory</h2><p>View and manage student information.</p></div><button className="btn btn-light refresh-btn" onClick={load}><RefreshCw size={15}/> Refresh</button></div>
          <div className="filters"><div className="search-wrap"><Search size={17}/><input aria-label="Search students" placeholder="Search name, register no. or email..." value={search} onChange={e => setSearch(e.target.value)}/></div><label className="filter-select"><select value={department} onChange={e => setDepartment(e.target.value)}><option>All Departments</option>{['BCA','BBA','B.Com','BA','B.Sc','Other'].map(d => <option key={d}>{d}</option>)}</select><ChevronDown size={15}/></label><label className="filter-select"><select value={status} onChange={e => setStatus(e.target.value)}><option>All Statuses</option><option>Active</option><option>Inactive</option></select><ChevronDown size={15}/></label></div>
          <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>REGISTER NUMBER</th><th>DEPARTMENT</th><th>YEAR</th><th>STATUS</th><th className="actions-head">ACTIONS</th></tr></thead><tbody>
            {loading ? <tr><td colSpan="6" className="empty-state">Loading student records...</td></tr> : students.length === 0 ? <tr><td colSpan="6" className="empty-state"><div className="empty-icon"><Users size={23}/></div><strong>No students found</strong><span>{search || department !== 'All Departments' || status !== 'All Statuses' ? 'Try changing your search or filters.' : 'Add your first student to get started.'}</span></td></tr> : students.map((student, index) => <tr key={student._id}><td><div className="student-cell"><div className="student-avatar" style={{ background: colors[index % colors.length] }}>{initials(student.name)}</div><div><strong>{student.name}</strong><small><Mail size={12}/>{student.email}</small>{student.phone && <small><Phone size={12}/>{student.phone}</small>}</div></div></td><td><span className="reg-number">{student.registerNumber}</span></td><td><span className="department-pill">{student.department}</span></td><td>Year {student.year}</td><td><span className={`status-pill ${student.status.toLowerCase()}`}><i></i>{student.status}</span></td><td><div className="row-actions"><button className="icon-btn edit" title="Edit student" aria-label={`Edit ${student.name}`} onClick={() => setModal({ student })}><Pencil size={16}/></button><button className="icon-btn delete" title="Delete student" aria-label={`Delete ${student.name}`} onClick={() => removeStudent(student)}><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing <strong>{students.length}</strong> student{students.length === 1 ? '' : 's'}{search || department !== 'All Departments' || status !== 'All Statuses' ? ' matching filters' : ''}</span><span className="footer-note">StudentHub · Records management</span></div>
        </section>
        <footer className="page-footer">© {new Date().getFullYear()} StudentHub. Built for better student record management.</footer>
      </div>
    </main>
    {modal && <StudentForm student={modal.student} onClose={() => setModal(null)} onSave={saveStudent} saving={saving}/>}
  </div>;
}

function StatCard({ title, value, note, icon, tone }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{title}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></article>;
}
