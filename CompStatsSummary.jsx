const CompStatsSummary = ({ matches }) => {
  const stats = {};

  matches.forEach(({ comps, placement }) => {
    comps.forEach((comp) => {
      if (!stats[comp]) {
        stats[comp] = { count: 0, totalPlacement: 0 };
      }
      stats[comp].count += 1;
      stats[comp].totalPlacement += placement;
    });
  });

  const sorted = Object.entries(stats).sort((a, b) => b[1].count - a[1].count);

  return (
    <div className="p-4 border rounded mt-4">
      <h2 className="text-lg font-bold mb-2">Comp Stats Summary</h2>
      <table className="w-full border text-sm">
        <thead>
          <tr>
            <th className="border p-1 text-left">Comp</th>
            <th className="border p-1 text-center">Times Used</th>
            <th className="border p-1 text-center">Avg. Placement</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(([comp, { count, totalPlacement }]) => (
            <tr key={comp}>
              <td className="border p-1">{comp}</td>
              <td className="border p-1 text-center">{count}</td>
              <td className="border p-1 text-center">
                {(totalPlacement / count).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompStatsSummary;
