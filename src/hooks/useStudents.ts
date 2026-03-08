import { useState, useCallback } from 'react';
import { Student, StudentFormData } from '../types';
import { initialStudents } from '../data/students';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [loading, setLoading] = useState(false);

  // Simulate async loading
  const withLoading = useCallback(async (fn: () => void) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 600));
    fn();
    setLoading(false);
  }, []);

  const addStudent = useCallback(
    async (data: StudentFormData) => {
      await withLoading(() => {
        const newStudent: Student = {
          id: generateId(),
          name: data.name.trim(),
          email: data.email.trim().toLowerCase(),
          age: parseInt(data.age, 10),
          createdAt: getTodayDate(),
        };
        setStudents((prev) => [newStudent, ...prev]);
      });
    },
    [withLoading]
  );

  const updateStudent = useCallback(
    async (id: string, data: StudentFormData) => {
      await withLoading(() => {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === id
              ? {
                  ...s,
                  name: data.name.trim(),
                  email: data.email.trim().toLowerCase(),
                  age: parseInt(data.age, 10),
                }
              : s
          )
        );
      });
    },
    [withLoading]
  );

  const deleteStudent = useCallback(
    async (id: string) => {
      await withLoading(() => {
        setStudents((prev) => prev.filter((s) => s.id !== id));
      });
    },
    [withLoading]
  );

  return { students, loading, addStudent, updateStudent, deleteStudent };
}
