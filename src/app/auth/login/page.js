import { handleLogin } from '@/lib/action';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form action={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login Kicau Mania</h2>
        <input name="email" type="email" placeholder="Email" className="w-full p-2 border rounded mb-4" required />
        <input name="password" type="password" placeholder="Password" className="w-full p-2 border rounded mb-6" required />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Masuk</button>
        <p className="text-center mt-4">
          Belum punya akun? <Link href="/auth/signup" className="text-blue-600 hover:underline">Daftar di sini</Link>
        </p>
      </form>
    </div>
  );
}