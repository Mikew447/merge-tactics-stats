import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const UnitList = () => {
  const [units, setUnits] = useState([]);

  useEffect(() => {
    const fetchUnits = async () => {
      const { data, error } = await supabase.from('units').select('*');
      if (error) console.error('Error loading units:', error);
      else setUnits(data);
    };
    fetchUnits();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      {units.map((unit) => (
        <div key={unit.id} className="p-2 border rounded">
          <p className="font-bold">{unit.name}</p>
          <p>{unit.comps.join(', ')}</p>
        </div>
      ))}
    </div>
  );
};

export default UnitList;
