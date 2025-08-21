// src/pages/Register.tsx
import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../utils/validationSchemas';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  signOut,
} from 'firebase/auth';
import { auth, database } from '../firebase';
import { ref, set } from 'firebase/database';
import { useNavigate, Link } from 'react-router-dom';

type FormValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Register: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: yupResolver(registerSchema) });

  const onSubmit = useCallback(
    async (data: FormValues) => {
      try {
        const { user } = await createUserWithEmailAndPassword(auth, data.email, data.password);
        await updateProfile(user, { displayName: data.username });
        await sendEmailVerification(user);

        await set(ref(database, `users/${user.uid}`), {
          username: data.username,
          email: data.email,
          createdAt: new Date().toISOString(),
          emailVerified: false,
        });

        // 🚪 Sign out so they are NOT treated as authenticated
        await signOut(auth);

        alert('Registration successful! Please verify your email, then log in.');
        navigate('/login', { replace: true });
      } catch (err: any) {
        console.error('Registration error:', err);
        alert(err?.message || 'Registration failed. Please try again.');
      }
    },
    [navigate]
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Username"
              {...register('username')}
              className="w-full p-2 border rounded"
              disabled={isSubmitting}
            />
            {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              {...register('email')}
              className="w-full p-2 border rounded"
              disabled={isSubmitting}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              {...register('password')}
              className="w-full p-2 border rounded"
              disabled={isSubmitting}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>

          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              {...register('confirmPassword')}
              className="w-full p-2 border rounded"
              disabled={isSubmitting}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded disabled:opacity-50"
          >
            {isSubmitting ? 'Registering…' : 'Register'}
          </button>
        </form>

        <p className="text-sm mt-4 text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
