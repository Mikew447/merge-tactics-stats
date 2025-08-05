import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Home = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Merge Tactics Companion App</h1>
      <p className="text-gray-600 mb-6">
        Build your dream team and track your matches with comp stats.
      </p>

      {user ? (
        <>
          <p className="mb-4">Welcome, <strong>{user.email}</strong></p>
          <div className="flex flex-col gap-4 max-w-xs mx-auto">
            <Link
              to="/builder"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Go to Team Builder
            </Link>
            <Link
              to="/tracker"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Go to Match Tracker
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <Link
          to="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Sign In to Continue
        </Link>
      )}
    </div>
  );
};

export default Home;
