import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const MatchForm = ({ onMatchSubmitted }) => {
  const [userId, setUserId] = useState(null);
  const [selectedComps, setSelectedComps] = useState([]);
  const [placement, setPlacement] = useState('');
  const [loading, setLoading] = useState(true);
  const [allComps, setAllComps] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  // ✅ Get current user
  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error) {
        console.error("Auth error:", error);
        setErrorMsg("Authentication error. Please log in.");
        return;
      }
      if (!user) {
        setErrorMsg("You must be logged in to save matches.");
      } else {
        setUserId(user.id);
      }
    };
    fetchUser();
  }, []);

  // ✅ Fetch all comp names
  useEffect(() => {
    const fetchComps = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("comps").select("name");
      console.log("Fetched comps:", data, error);

      if (error) {
        setErrorMsg("Failed to load comps.");
        setLoading(false);
        return;
      }

      if (data && data.length > 0) {
        setAllComps(data.map((c) => c.name));
      } else {
        setErrorMsg("No comps found. Please add comps in Supabase.");
      }
      setLoading(false);
    };
    fetchComps();
  }, []);

  // ✅ Toggle selection
  const toggleComp = (compName) => {
    setSelectedComps((prev) =>
      prev.includes(compName)
        ? prev.filter((c) => c !== compName)
        : [...prev, compName]
    );
  };

  // ✅ Submit match
  const handleSubmit = async () => {
    setErrorMsg("");

    if (!userId) {
      setErrorMsg("You must be logged in to submit a match.");
      return;
    }
    if (!placement || selectedComps.length === 0) {
      setErrorMsg("Please select at least one comp and enter placement.");
      return;
    }

    const { error } = await supabase.from("matches").insert([
      {
        user_id: userId,
        comps: selectedComps,
        placement: parseInt(placement),
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error);
      setErrorMsg(`Error saving match: ${error.message}`);
    } else {
      alert("✅ Match saved successfully!");
      setSelectedComps([]);
      setPlacement("");
      if (onMatchSubmitted) onMatchSubmitted();
    }
  };

  return (
    <div className="p-4 border rounded mb-6">
      <h2 className="text-xl font-semibold mb-3">Log Your Match</h2>

      {/* Error / Loading Messages */}
      {loading && <p>Loading comps...</p>}
      {errorMsg && !loading && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Comp Buttons */}
      {!loading && allComps.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {allComps.map((comp) => (
            <button
              key={comp}
              type="button"
              onClick={() => toggleComp(comp)}
              className={`px-3 py-1 rounded border transition-colors duration-200
                ${
                  selectedComps.includes(comp)
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-100 hover:bg-blue-100 border-gray-300"
                }`}
            >
              {comp}
            </button>
          ))}
        </div>
      )}

      {/* Selected Comps */}
      {selectedComps.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-1">Selected Comps:</h3>
          <div className="flex flex-wrap gap-1">
            {selectedComps.map((comp, i) => (
              <span
                key={i}
                className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs border border-green-300"
              >
                {comp}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Placement input */}
      <input
        type="number"
        min="1"
        max="8"
        value={placement}
        onChange={(e) => setPlacement(e.target.value)}
        className="border p-2 rounded w-full mb-4"
        placeholder="Enter your placement (1-8)"
      />

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
      >
        Submit Match
      </button>
    </div>
  );
};

export default MatchForm;




