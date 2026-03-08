import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  loading: boolean;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function SkeletonRow() {
  return (
    <tr className="skeleton-row">
      <td><div className="skeleton skeleton--name" /></td>
      <td><div className="skeleton skeleton--email" /></td>
      <td><div className="skeleton skeleton--age" /></td>
      <td><div className="skeleton skeleton--actions" /></td>
    </tr>
  );
}

export default function StudentTable({ students, loading, onEdit, onDelete }: StudentTableProps) {
  if (loading) {
    return (
      <div className="table-wrapper">
        <table className="students-table">
          <thead>
            <TableHead />
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="table-wrapper">
        <table className="students-table">
          <thead>
            <TableHead />
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="empty-state">
                <div className="empty-icon">◎</div>
                <p className="empty-title">No students found</p>
                <p className="empty-sub">Try adjusting your search or add a new student.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="students-table">
        <thead>
          <TableHead />
        </thead>
        <tbody>
          {students.map((student, idx) => (
            <tr
              key={student.id}
              className="table-row"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <td className="td-name">
                <div className="avatar-cell">
                  <span className="avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <div className="student-name">{student.name}</div>
                    <div className="student-enrolled">Since {student.createdAt}</div>
                  </div>
                </div>
              </td>
              <td className="td-email">
                <span className="email-pill">{student.email}</span>
              </td>
              <td className="td-age">
                <span className="age-badge">{student.age}</span>
              </td>
              <td className="td-actions">
                <button
                  className="action-btn action-btn--edit"
                  onClick={() => onEdit(student)}
                  aria-label={`Edit ${student.name}`}
                >
                  Edit
                </button>
                <button
                  className="action-btn action-btn--delete"
                  onClick={() => onDelete(student)}
                  aria-label={`Delete ${student.name}`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableHead() {
  return (
    <tr>
      <th className="th-name">Student</th>
      <th className="th-email">Email</th>
      <th className="th-age">Age</th>
      <th className="th-actions">Actions</th>
    </tr>
  );
}
