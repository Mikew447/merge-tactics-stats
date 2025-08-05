import { useState } from 'react';

const TeamBuilder = ({ allUnits }) => {
  const [team, setTeam] = useState([]);

  const addUnit = (unit) => {
    if (team.find((u) => u.id === unit.id)) {
      alert(`${unit.name} is already in your team!`);
      return;
    }
    setTeam((prev) => [...prev, unit]);
  };

  const removeUnit = (unitId) => {
    setTeam((prev) => prev.filter((u) => u.id !== unitId));
  };

  // Calculate comp counts
  const compStats = team.reduce((acc, unit) => {
    unit.comps.forEach((comp) => {
      acc[comp] = (acc[comp] || 0) + 1;
    });
    return acc;
  }, {});

  return (
    <div className="p-4 border rounded mt-4">
      <h2 className="text-lg font-bold mb-3">Team Builder</h2>

      {/* Available units */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Available Units</h3>
        <div className="flex flex-wrap gap-2">
          {allUnits.map((unit) => (
            <button
              key={unit.id}
              onClick={() => addUnit(unit)}
              className="border rounded px-3 py-1 hover:bg-blue-50"
            >
              {unit.name} ({unit.comps.join(', ')})
            </button>
          ))}
        </div>
      </div>

      {/* Current team */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Your Team</h3>
        {team.length === 0 ? (
          <p>No units added yet.</p>
        ) : (
          <ul className="list-disc pl-5">
            {team.map((unit) => (
              <li key={unit.id} className="flex items-center justify-between">
                <span>
                  {unit.name} ({unit.comps.join(', ')})
                </span>
                <button
                  onClick={() => removeUnit(unit.id)}
                  className="text-red-500 ml-2"
                >
                  ❌ Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Comp synergy summary */}
      <div>
        <h3 className="font-semibold mb-2">Active Comps</h3>
        {Object.keys(compStats).length === 0 ? (
          <p>No comps active yet.</p>
        ) : (
          <ul className="list-disc pl-5">
            {Object.entries(compStats).map(([comp, count]) => (
              <li key={comp}>
                {comp}: <strong>{count}</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TeamBuilder;
