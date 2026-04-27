'use client';

import { handleLogin } from '@/lib/action';
import Link from 'next/link';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form action={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-900">Login Kicau Mania</h2>
        
        <div className="mb-4">
          <input 
            name="email" 
            type="email" 
            placeholder="Email" 
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
            required 
          />
        </div>

        <div className="mb-6 relative">
          <input 
            name="password" 
            type={showPassword ? "text" : "password"} 
            placeholder="Password" 
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
            required 
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 text-gray-500 hover:text-blue-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700 transition">
          Masuk
        </button>
        
        <p className="text-center mt-4 text-sm">
          Belum punya akun? <Link href="/auth/signup" className="text-blue-600 hover:underline">Daftar di sini</Link>
        </p>
      </form>
    </div>
  );
}