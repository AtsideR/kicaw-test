import { handleSignup } from '@/lib/action';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form action={handleSignup} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Daftar Kicau Mania</h2>
        <input name="username" type="text" placeholder="Username" className="w-full p-2 border rounded mb-4" required />
        <input name="email" type="email" placeholder="Email" className="w-full p-2 border rounded mb-4" required />
        <input name="password" type="password" placeholder="Password" className="w-full p-2 border rounded mb-6" required />
        <button className="w-full bg-green-600 text-white p-2 rounded">Daftar</button>
        <p className="text-center mt-4">
          Sudah punya akun? <Link href="/auth/login" className="text-green-600 hover:underline">Masuk di sini</Link>
        </p>
      </form>
    </div>
  );
}