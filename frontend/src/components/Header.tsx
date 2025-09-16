'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { user, role, signOut } = useAuth();

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">LMS</Link>
        <nav className="flex items-center space-x-4">
          {user ? (
            <>
              <Link href={`/dashboard/${role}`} className="hover:underline">Dashboard</Link>
              <button onClick={signOut} className="hover:underline">Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Login</Link>
              <Link href="/register" className="hover:underline">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}