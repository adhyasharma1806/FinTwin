import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';

type AuthMode = 'signin' | 'signup';

interface AuthModalProps {
  open: boolean;
  mode: AuthMode;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onToggleMode: () => void;
}

export default function AuthModal({ open, mode, onClose, onSuccess, onToggleMode }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      let result;

      if (mode === 'signin') {
        result = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });
      } else {
        result = await supabase.auth.signUp({
          email: email.trim(),
          password
        });
      }

      if (result.error) {
        setError(result.error.message);
      } else {
        if (mode === 'signin') {
          onSuccess(`Signed in as ${email}`);
        } else {
          onSuccess('Sign-up successful! Check your email to confirm your account.');
        }
        onClose();
      }
    } catch (e) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md bg-gray-900/95 border border-gray-700 rounded-2xl shadow-xl p-6 relative">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
          onClick={onClose}
          type="button"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <h2 className="text-2xl font-bold text-white mb-1">
          {mode === 'signin' ? 'Sign In' : 'Create Account'}
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          {mode === 'signin'
            ? 'Access your financial projections.'
            : 'Start planning with a FinTwin account.'}
        </p>

        {error && <p className="text-red-300 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-gray-300 text-sm">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:outline-none focus:border-teal-400"
              required
            />
          </label>

          <label className="block text-gray-300 text-sm">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:outline-none focus:border-teal-400"
              required
            />
          </label>

          {mode === 'signup' && (
            <label className="block text-gray-300 text-sm">
              Confirm Password
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:outline-none focus:border-teal-400"
                required
              />
            </label>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-semibold transition-all hover:scale-[1.01] disabled:opacity-60"
          >
            {isLoading ? 'Working...' : mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-5">
          {mode === 'signin' ? 'New to FinTwin?' : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => {
              setError('');
              setEmail('');
              setPassword('');
              setConfirmPassword('');
              onToggleMode();
            }}
            className="text-teal-400 hover:text-teal-300 font-semibold"
            onMouseDown={(e) => e.preventDefault()}
          >
            {mode === 'signin' ? 'Create account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
