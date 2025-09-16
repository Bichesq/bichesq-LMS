const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001/api';

export const api = {
  getCourses: () => fetch(`${API_BASE}/courses`).then(r => r.json()),
  getCourse: (id: string) => fetch(`${API_BASE}/courses/${id}`).then(r => r.json()),
  enroll: (id: string, token: string) => fetch(`${API_BASE}/courses/${id}/enroll`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
  }).then(r => r.json()),
  updateProgress: (lessonId: string, lastPosition: number, completed: boolean, token: string) => fetch(`${API_BASE}/progress`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ lessonId, lastPosition, completed }),
  }).then(r => r.json()),
  getProgress: (lessonId: string, token: string) => fetch(`${API_BASE}/progress/lesson/${lessonId}`, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` },
  }).then(r => r.json()),
};