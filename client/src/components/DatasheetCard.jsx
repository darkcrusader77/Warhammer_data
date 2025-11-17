import { useState } from 'react';
import './DatasheetCard.css';

function DatasheetCard({ datasheet, faction, abilities, models, wargear, keywords, lookupMaps }) {
  const [expanded, setExpanded] = useState(false);

  const factionName = faction?.name || 'Unknown';

  return (
    <div className="datasheet-card">
      <div className="datasheet-header" onClick={() => setExpanded(!expanded)}>
        <div className="datasheet-title">
          <h3>{datasheet.name}</h3>
          <span className="faction-badge">{factionName}</span>
        </div>
        <button className="expand-btn">{expanded ? '−' : '+'}</button>
      </div>

      {expanded && (
        <div className="datasheet-content">
          {/* Models Section */}
          {models && models.length > 0 && (
            <div className="section">
              <h4>Models</h4>
              <div className="models-table">
                <table>
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>M</th>
                      <th>T</th>
                      <th>SV</th>
                      <th>W</th>
                      <th>LD</th>
                      <th>OC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((model, idx) => (
                      <tr key={idx}>
                        <td>{model.name || model.line}</td>
                        <td>{model.M}</td>
                        <td>{model.T}</td>
                        <td>{model.SV}</td>
                        <td>{model.W}</td>
                        <td>{model.LD}</td>
                        <td>{model.OC}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Abilities Section */}
          {abilities && abilities.length > 0 && (
            <div className="section">
              <h4>Abilities</h4>
              <div className="abilities-list">
                {abilities.map((ability, idx) => (
                  <div key={idx} className="ability-item">
                    <strong>{ability.name}:</strong> {ability.description}
                    {ability.type && <span className="ability-type"> [{ability.type}]</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wargear Section */}
          {wargear && wargear.length > 0 && (
            <div className="section">
              <h4>Wargear</h4>
              <div className="wargear-list">
                {wargear.map((wg, idx) => {
                  const wargearDetails = lookupMaps.wargearMap.get(wg.wargear_id);
                  return (
                    <div key={idx} className="wargear-item">
                      {wargearDetails?.name || wg.line}
                      {wargearDetails && (
                        <div className="wargear-stats">
                          {wargearDetails.Range && <span>Range: {wargearDetails.Range}</span>}
                          {wargearDetails.A && <span>A: {wargearDetails.A}</span>}
                          {wargearDetails.BS && <span>BS/WS: {wargearDetails.BS}</span>}
                          {wargearDetails.S && <span>S: {wargearDetails.S}</span>}
                          {wargearDetails.AP && <span>AP: {wargearDetails.AP}</span>}
                          {wargearDetails.D && <span>D: {wargearDetails.D}</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Keywords Section */}
          {keywords && keywords.length > 0 && (
            <div className="section">
              <h4>Keywords</h4>
              <div className="keywords">
                {keywords.map((kw, idx) => (
                  <span key={idx} className="keyword-badge">
                    {kw.keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Points */}
          {datasheet.points && (
            <div className="section">
              <h4>Points</h4>
              <p>{datasheet.points}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DatasheetCard;
