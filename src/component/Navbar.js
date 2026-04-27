'use client';

import { createClientComponent } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const supabase = createClientComponent();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        setProfile(profile);
      }
    };
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase.from('profiles').select('*').eq('id', session.user.id).single().then(({ data }) => setProfile(data));
      } else {
        setProfile(null);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">Kicau Mania</Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link href="/user" className="hover:underline">Katalog</Link>
              <Link href="/profile" className="hover:underline">Profil</Link>
              {profile?.role === 'admin' && (
                <>
                  <Link href="/admin/birds" className="hover:underline">Kelola Burung</Link>
                  <Link href="/admin/orders" className="hover:underline">Pesanan</Link>
                </>
              )}
              <div className="flex items-center space-x-2">
                <img
                  src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${profile?.username}&background=random`}
                  alt="Avatar"
                  className="w-8 h-8 rounded-full"
                />
                <span>{profile?.username}</span>
                <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
              </div>
            </>
          ) : (
            <Link href="/auth/login" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-200">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}