import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import CompSelector from '../components/CompSelector';
import TeamBuilder from '../components/TeamBuilder';

const Builder = () => {
  const [units, setUnits] = useState([]);
  const [selectedComps, setSelectedComps] = useState([]);
  const [filteredUnits, setFilteredUnits] = useState([]);
  const [allComps, setAllComps] = useState([]);

  // ✅ Fetch all units from Supabase
  useEffect(() => {
    const fetchUnits = async () => {
      const { data, error } = await supabase.from('units').select('*');
      if (error) {
        console.error('Error fetching units:', error);
      } else {
        setUnits(data || []);

        // ✅ Extract unique comps
        const compSet = new Set();
        data.forEach((unit) => unit.comps.forEach((comp) => compSet.add(comp)));
        setAllComps([...compSet]);
      }
    };
    fetchUnits();
  }, []);

  // ✅ Filter units based on selected comps
  useEffect(() => {
    if (selectedComps.length === 0) {
      setFilteredUnits(units);
    } else {
      setFilteredUnits(
        units.filter((unit) =>
          selectedComps.every((comp) => unit.comps.includes(comp))
        )
      );
    }
  }, [selectedComps, units]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Team Builder</h1>

      {/* ✅ Filter Section */}
      <CompSelector
        allComps={allComps}
        selected={selectedComps}
        setSelected={setSelectedComps}
      />

      {/* ✅ Filtered Units List */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Filtered Units</h2>
        {filteredUnits.length === 0 ? (
          <p>No units found for selected comps.</p>
        ) : (
          <ul className="list-disc pl-5">
            {filteredUnits.map((unit) => (
              <li key={unit.id}>
                {unit.name} ({unit.comps.join(', ')})
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ✅ Team Builder with all units */}
      <TeamBuilder allUnits={units} />
    </div>
  );
};

export default Builder;

