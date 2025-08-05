const CompSelector = ({ allComps, selected, setSelected }) => {
  const toggleComp = (comp) => {
    setSelected((prev) =>
      prev.includes(comp) ? prev.filter((c) => c !== comp) : [...prev, comp]
    );
  };

  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold mb-2">Filter by Comps</h2>
      <div className="flex flex-wrap gap-2">
        {allComps.map((comp) => (
          <button
            key={comp}
            onClick={() => toggleComp(comp)}
            className={`px-3 py-1 border rounded ${
              selected.includes(comp) ? 'bg-blue-500 text-white' : ''
            }`}
          >
            {comp}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CompSelector;
