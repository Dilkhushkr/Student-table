export interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
  createdAt: string;
}

export interface StudentFormData {
  name: string;
  email: string;
  age: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
}
