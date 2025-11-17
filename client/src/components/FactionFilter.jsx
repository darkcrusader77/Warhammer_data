import './FactionFilter.css';

function FactionFilter({ factions, selectedFaction, onChange }) {
  return (
    <div className="faction-filter">
      <label htmlFor="faction-select">Faction:</label>
      <select
        id="faction-select"
        value={selectedFaction}
        onChange={(e) => onChange(e.target.value)}
        className="faction-select"
      >
        <option value="">All Factions</option>
        {factions.map((faction) => (
          <option key={faction.id} value={faction.id}>
            {faction.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FactionFilter;
