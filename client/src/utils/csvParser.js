/**
 * Parse CSV data with pipe delimiter
 * Wahapedia uses | as delimiter instead of comma
 */
export function parseCSV(csvText) {
  const lines = csvText.trim().split('\n');
  if (lines.length === 0) return [];

  // First line is headers
  const headers = lines[0].split('|').map(h => h.trim()).filter(h => h);

  // Parse remaining lines
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    const values = line.split('|');
    const row = {};

    headers.forEach((header, index) => {
      row[header] = values[index] ? values[index].trim() : '';
    });

    data.push(row);
  }

  return data;
}

/**
 * Load a CSV file from the data directory
 */
export async function loadCSVFile(filename) {
  try {
    const response = await fetch(`/data/${filename}`);
    if (!response.ok) {
      throw new Error(`Failed to load ${filename}: ${response.statusText}`);
    }
    const text = await response.text();
    return parseCSV(text);
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
    return [];
  }
}

/**
 * Load all data files
 */
export async function loadAllData() {
  const [
    factions,
    datasheets,
    datasheets_abilities,
    datasheets_models,
    datasheets_wargear,
    datasheets_keywords,
    abilities,
    wargear,
    stratagems,
    enhancements,
    detachments
  ] = await Promise.all([
    loadCSVFile('Factions.csv'),
    loadCSVFile('Datasheets.csv'),
    loadCSVFile('Datasheets_abilities.csv'),
    loadCSVFile('Datasheets_models.csv'),
    loadCSVFile('Datasheets_wargear.csv'),
    loadCSVFile('Datasheets_keywords.csv'),
    loadCSVFile('Abilities.csv'),
    loadCSVFile('Wargear.csv'),
    loadCSVFile('Stratagems.csv'),
    loadCSVFile('Enhancements.csv'),
    loadCSVFile('Detachments.csv')
  ]);

  return {
    factions,
    datasheets,
    datasheets_abilities,
    datasheets_models,
    datasheets_wargear,
    datasheets_keywords,
    abilities,
    wargear,
    stratagems,
    enhancements,
    detachments
  };
}

/**
 * Create lookup maps for faster access
 */
export function createLookupMaps(data) {
  const factionsMap = new Map(data.factions.map(f => [f.id, f]));
  const datasheetsMap = new Map(data.datasheets.map(d => [d.id, d]));
  const abilitiesMap = new Map(data.abilities.map(a => [a.id, a]));
  const wargearMap = new Map(data.wargear.map(w => [w.id, w]));

  // Group related data by datasheet ID
  const datasheetAbilities = new Map();
  data.datasheets_abilities.forEach(ability => {
    if (!datasheetAbilities.has(ability.datasheet_id)) {
      datasheetAbilities.set(ability.datasheet_id, []);
    }
    datasheetAbilities.get(ability.datasheet_id).push(ability);
  });

  const datasheetModels = new Map();
  data.datasheets_models.forEach(model => {
    if (!datasheetModels.has(model.datasheet_id)) {
      datasheetModels.set(model.datasheet_id, []);
    }
    datasheetModels.get(model.datasheet_id).push(model);
  });

  const datasheetWargear = new Map();
  data.datasheets_wargear.forEach(wg => {
    if (!datasheetWargear.has(wg.datasheet_id)) {
      datasheetWargear.set(wg.datasheet_id, []);
    }
    datasheetWargear.get(wg.datasheet_id).push(wg);
  });

  const datasheetKeywords = new Map();
  data.datasheets_keywords.forEach(kw => {
    if (!datasheetKeywords.has(kw.datasheet_id)) {
      datasheetKeywords.set(kw.datasheet_id, []);
    }
    datasheetKeywords.get(kw.datasheet_id).push(kw);
  });

  return {
    factionsMap,
    datasheetsMap,
    abilitiesMap,
    wargearMap,
    datasheetAbilities,
    datasheetModels,
    datasheetWargear,
    datasheetKeywords
  };
}
