import { useState, useEffect, useMemo } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import FactionFilter from './components/FactionFilter';
import DatasheetCard from './components/DatasheetCard';
import { loadAllData, createLookupMaps } from './utils/csvParser';

function App() {
  const [data, setData] = useState(null);
  const [lookupMaps, setLookupMaps] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFaction, setSelectedFaction] = useState('');
  const [activeTab, setActiveTab] = useState('datasheets');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const loadedData = await loadAllData();
        setData(loadedData);
        setLookupMaps(createLookupMaps(loadedData));
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter and search datasheets
  const filteredDatasheets = useMemo(() => {
    if (!data) return [];

    let filtered = data.datasheets;

    // Filter by faction
    if (selectedFaction) {
      filtered = filtered.filter(ds => ds.faction_id === selectedFaction);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(ds =>
        ds.name?.toLowerCase().includes(query) ||
        ds.role?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [data, selectedFaction, searchQuery]);

  // Filter stratagems
  const filteredStratagems = useMemo(() => {
    if (!data) return [];

    let filtered = data.stratagems;

    if (selectedFaction) {
      filtered = filtered.filter(s => s.faction_id === selectedFaction);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.name?.toLowerCase().includes(query) ||
        s.description?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [data, selectedFaction, searchQuery]);

  // Filter enhancements
  const filteredEnhancements = useMemo(() => {
    if (!data) return [];

    let filtered = data.enhancements;

    if (selectedFaction) {
      filtered = filtered.filter(e => e.faction_id === selectedFaction);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(e =>
        e.name?.toLowerCase().includes(query) ||
        e.description?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [data, selectedFaction, searchQuery]);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading Warhammer 40K data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Error Loading Data</h2>
          <p>{error}</p>
          <p>Make sure you've run the downloader first:</p>
          <code>npm run download</code>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Warhammer 40K Data Browser</h1>
        <p>10th Edition - Powered by Wahapedia</p>
      </header>

      <div className="controls">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={`Search ${activeTab}...`}
        />
        <FactionFilter
          factions={data.factions}
          selectedFaction={selectedFaction}
          onChange={setSelectedFaction}
        />
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'datasheets' ? 'active' : ''}`}
          onClick={() => setActiveTab('datasheets')}
        >
          Datasheets ({filteredDatasheets.length})
        </button>
        <button
          className={`tab ${activeTab === 'stratagems' ? 'active' : ''}`}
          onClick={() => setActiveTab('stratagems')}
        >
          Stratagems ({filteredStratagems.length})
        </button>
        <button
          className={`tab ${activeTab === 'enhancements' ? 'active' : ''}`}
          onClick={() => setActiveTab('enhancements')}
        >
          Enhancements ({filteredEnhancements.length})
        </button>
      </div>

      <main className="main-content">
        {activeTab === 'datasheets' && (
          <div className="datasheets-list">
            {filteredDatasheets.length === 0 ? (
              <p className="no-results">No datasheets found</p>
            ) : (
              filteredDatasheets.map((datasheet) => (
                <DatasheetCard
                  key={datasheet.id}
                  datasheet={datasheet}
                  faction={lookupMaps.factionsMap.get(datasheet.faction_id)}
                  abilities={lookupMaps.datasheetAbilities.get(datasheet.id) || []}
                  models={lookupMaps.datasheetModels.get(datasheet.id) || []}
                  wargear={lookupMaps.datasheetWargear.get(datasheet.id) || []}
                  keywords={lookupMaps.datasheetKeywords.get(datasheet.id) || []}
                  lookupMaps={lookupMaps}
                />
              ))
            )}
          </div>
        )}

        {activeTab === 'stratagems' && (
          <div className="stratagems-list">
            {filteredStratagems.length === 0 ? (
              <p className="no-results">No stratagems found</p>
            ) : (
              filteredStratagems.map((stratagem, idx) => (
                <div key={idx} className="stratagem-card">
                  <div className="stratagem-header">
                    <h3>{stratagem.name}</h3>
                    <span className="cost-badge">{stratagem.cp_cost} CP</span>
                  </div>
                  <div className="stratagem-meta">
                    <span className="faction-badge">
                      {lookupMaps.factionsMap.get(stratagem.faction_id)?.name || 'Unknown'}
                    </span>
                    {stratagem.type && <span className="type-badge">{stratagem.type}</span>}
                  </div>
                  <p className="stratagem-description">{stratagem.description}</p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'enhancements' && (
          <div className="enhancements-list">
            {filteredEnhancements.length === 0 ? (
              <p className="no-results">No enhancements found</p>
            ) : (
              filteredEnhancements.map((enhancement, idx) => (
                <div key={idx} className="enhancement-card">
                  <div className="enhancement-header">
                    <h3>{enhancement.name}</h3>
                    {enhancement.cost && <span className="cost-badge">{enhancement.cost} pts</span>}
                  </div>
                  <div className="enhancement-meta">
                    <span className="faction-badge">
                      {lookupMaps.factionsMap.get(enhancement.faction_id)?.name || 'Unknown'}
                    </span>
                    {enhancement.detachment && (
                      <span className="detachment-badge">{enhancement.detachment}</span>
                    )}
                  </div>
                  <p className="enhancement-description">{enhancement.description}</p>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Data provided by <a href="https://wahapedia.ru/" target="_blank" rel="noopener noreferrer">Wahapedia</a>
          {' '}- All Warhammer 40,000 content © Games Workshop
        </p>
      </footer>
    </div>
  );
}

export default App;
