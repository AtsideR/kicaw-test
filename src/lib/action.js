'use server'
import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addBird(formData) {
  const rawData = {
    name: formData.get('name'),
    species: formData.get('species'),
    price: parseFloat(formData.get('price')),
    stock: parseInt(formData.get('stock')),
    image_url: formData.get('image_url'),
  };

  await supabase.from('birds').insert([rawData]);
  revalidatePath('/admin/birds');
}

export async function buyBird(birdId, userId) {
  await supabase.from('transactions').insert([{ 
    user_id: userId, 
    bird_id: birdId,
    status: 'Pending' 
  }]);
  revalidatePath('/profile');
}

export async function handleLogin(formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  redirect('/user');
}

export async function handleSignup(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const username = formData.get('username');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  // Insert profile
  await supabase.from('profiles').insert([{ 
    id: data.user.id, 
    username, 
    role: 'user' 
  }]);

  redirect('/auth/login');
}

export async function updateProfile(formData) {
  const userId = formData.get('userId');
  const username = formData.get('username');
  const avatar_url = formData.get('avatar_url');

  await supabase.from('profiles').update({ 
    username, 
    avatar_url: avatar_url || null 
  }).eq('id', userId);

  revalidatePath('/profile');
}