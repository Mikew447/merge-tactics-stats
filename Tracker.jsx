import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import MatchForm from '../components/MatchForm';
import MatchHistory from '../components/MatchHistory';
import CompStatsSummary from '../components/CompStatsSummary';

const Tracker = () => {
  const [user, setUser] = useState(null);
  const [matches, setMatches] = useState([]);

  // ✅ Fetch logged-in user
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
  }, []);

  // ✅ Fetch match history
  const fetchMatches = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('user_id', user.id)
      .order('inserted_at', { ascending: false });
    if (error) console.error(error);
    else setMatches(data || []);
  };

  useEffect(() => {
    if (user) fetchMatches();
  }, [user]);

  if (!user) return <p className="p-4">Please log in to access match tracking.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Match Tracker</h1>
      
      <MatchForm userId={user.id} onMatchSubmitted={fetchMatches} />
      <MatchHistory userId={user.id} />
      <CompStatsSummary matches={matches} />
    </div>
  );
};

export default Tracker;
