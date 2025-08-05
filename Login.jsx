import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);

  // ✅ Check for existing session
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser(data.user);
        navigate('/'); // redirect if already logged in
      }
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        navigate('/');
      }
    });
  }, [navigate]);

  // ✅ Email/Password login
  const handleEmailLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
  };

  // ✅ Email/Password sign-up
  const handleSignUp = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) alert(error.message);
    else alert('Sign up successful! Check your email for confirmation.');
  };

  // ✅ Google login
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google' });
  };

  return (
    <div className="p-8 max-w-md mx-auto text-center">
      <h1 className="text-2xl font-bold mb-6">Login to Merge Tactics</h1>

      {/* Google Sign-In */}
      <button
        onClick={handleGoogleLogin}
        className="bg-red-500 text-white px-4 py-2 rounded w-full mb-4"
      >
        Sign in with Google
      </button>

      <hr className="my-4" />

      {/* Email & Password Login */}
      <input
        type="email"
        placeholder="Email"
        className="border p-2 rounded w-full mb-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 rounded w-full mb-4"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleEmailLogin}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-2"
      >
        Login
      </button>

      <button
        onClick={handleSignUp}
        className="bg-gray-500 text-white px-4 py-2 rounded w-full"
      >
        Sign Up
      </button>
    </div>
  );
};

export default Login;
