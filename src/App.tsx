import { useState, useMemo } from 'react';
import { Student, StudentFormData } from './types';
import { useStudents } from './hooks/useStudents';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import ConfirmDialog from './components/ConfirmDialog';
import { exportToExcel } from './utils/export';
import './App.css';

type Modal = 'none' | 'add' | 'edit' | 'delete';

export default function App() {
  const { students, loading, addStudent, updateStudent, deleteStudent } = useStudents();

  const [modal, setModal] = useState<Modal>('none');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  // Filter students by search
  const filteredStudents = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        String(s.age).includes(q)
    );
  }, [students, search]);

  function showToast(msg: string, type: 'success' | 'error' = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function openAdd() {
    setSelectedStudent(null);
    setModal('add');
  }

  function openEdit(student: Student) {
    setSelectedStudent(student);
    setModal('edit');
  }

  function openDelete(student: Student) {
    setSelectedStudent(student);
    setModal('delete');
  }

  function closeModal() {
    setModal('none');
    setSelectedStudent(null);
  }

  async function handleAdd(data: StudentFormData) {
    await addStudent(data);
    closeModal();
    showToast(`${data.name} added successfully!`);
  }

  async function handleEdit(data: StudentFormData) {
    if (!selectedStudent) return;
    await updateStudent(selectedStudent.id, data);
    closeModal();
    showToast(`${data.name} updated successfully!`);
  }

  async function handleDelete() {
    if (!selectedStudent) return;
    const name = selectedStudent.name;
    await deleteStudent(selectedStudent.id);
    closeModal();
    showToast(`${name} removed.`);
  }

  function handleExport() {
    exportToExcel(filteredStudents, 'students');
    showToast(`Exported ${filteredStudents.length} student(s) to CSV.`);
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-mark">◈</span>
            <div>
              <h1 className="brand-name">StudentBase</h1>
              <p className="brand-sub">Student Management System</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-chip">
              <span className="stat-num">{students.length}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="app-main">
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by name, email or age…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear">
                ✕
              </button>
            )}
          </div>
          <div className="toolbar-actions">
            <button className="btn-export" onClick={handleExport} disabled={filteredStudents.length === 0}>
              ↓ Export CSV
            </button>
            <button className="btn-primary" onClick={openAdd}>
              + Add Student
            </button>
          </div>
        </div>

        {search && (
          <p className="search-result-count">
            Showing {filteredStudents.length} of {students.length} students
          </p>
        )}

        <StudentTable
          students={filteredStudents}
          loading={loading}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      </main>

      {/* Modals */}
      {(modal === 'add' || modal === 'edit') && (
        <StudentForm
          onSubmit={modal === 'add' ? handleAdd : handleEdit}
          onCancel={closeModal}
          editingStudent={modal === 'edit' ? selectedStudent : null}
          loading={loading}
        />
      )}

      {modal === 'delete' && selectedStudent && (
        <ConfirmDialog
          studentName={selectedStudent.name}
          onConfirm={handleDelete}
          onCancel={closeModal}
          loading={loading}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          {toast.type === 'success' ? '✓' : '!'} {toast.msg}
        </div>
      )}
    </div>
  );
}
