import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const MatchHistory = ({ userId }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch matches for the logged-in user
  const fetchMatches = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('user_id', userId)
      .order('inserted_at', { ascending: false });

    if (error) {
      console.error('Error fetching match history:', error);
    } else {
      setMatches(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userId) fetchMatches();
  }, [userId]);

  if (loading) return <p>Loading match history...</p>;
  if (!matches.length) return <p>No matches recorded yet.</p>;

  // ✅ Group matches by date
  const groupedMatches = matches.reduce((groups, match) => {
    const date = new Date(match.inserted_at).toLocaleDateString();
    if (!groups[date]) groups[date] = [];
    groups[date].push(match);
    return groups;
  }, {});

  return (
    <div className="p-4 border rounded mt-6">
      <h2 className="text-lg font-bold mb-4">Match History</h2>

      {Object.entries(groupedMatches).map(([date, dayMatches]) => (
        <div key={date} className="mb-6">
          {/* ✅ Date header */}
          <h3 className="text-md font-semibold mb-3 text-gray-700">{date}</h3>

          {/* ✅ Match cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dayMatches.map((match, index) => (
              <div
                key={match.id}
                className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                {/* Match header */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-gray-500">Match #{index + 1}</span>
                  <span className="text-sm font-semibold bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                    Placement: {match.placement}
                  </span>
                </div>

                {/* Selected comps */}
                <div className="flex flex-wrap gap-1">
                  {match.comps?.length > 0 ? (
                    match.comps.map((comp, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium border border-blue-300"
                      >
                        {comp}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-xs">No comps selected</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MatchHistory;




