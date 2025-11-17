const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://wahapedia.ru/wh40k10ed/';
const DATA_DIR = path.join(__dirname, 'data');

// List of CSV files to download based on Wahapedia's data export
const CSV_FILES = [
  'Last_update.csv',
  'Factions.csv',
  'Source.csv',
  'Datasheets.csv',
  'Datasheets_abilities.csv',
  'Datasheets_damage.csv',
  'Datasheets_keywords.csv',
  'Datasheets_leader.csv',
  'Datasheets_ledby.csv',
  'Datasheets_models.csv',
  'Datasheets_options.csv',
  'Datasheets_stratagems.csv',
  'Datasheets_wargear.csv',
  'Abilities.csv',
  'Wargear.csv',
  'Wargear_list.csv',
  'Stratagems.csv',
  'Stratagems_phase.csv',
  'Enhancements.csv',
  'Detachments.csv',
  'Detachment_abilities.csv'
];

// Create data directory if it doesn't exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log(`Created directory: ${DATA_DIR}`);
}

function downloadFile(filename) {
  return new Promise((resolve, reject) => {
    const url = BASE_URL + filename;
    const outputPath = path.join(DATA_DIR, filename);

    console.log(`Downloading ${filename}...`);

    const protocol = url.startsWith('https') ? https : http;

    protocol.get(url, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(outputPath);
        response.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`✓ Downloaded ${filename}`);
          resolve(filename);
        });

        fileStream.on('error', (err) => {
          fs.unlink(outputPath, () => {});
          reject(err);
        });
      } else if (response.statusCode === 404) {
        console.log(`✗ File not found: ${filename}`);
        resolve(null); // Resolve with null instead of rejecting
      } else {
        reject(new Error(`Failed to download ${filename}: HTTP ${response.statusCode}`));
      }
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function downloadAll() {
  console.log('Starting Wahapedia data download...\n');

  const results = {
    success: [],
    failed: [],
    notFound: []
  };

  for (const file of CSV_FILES) {
    try {
      const result = await downloadFile(file);
      if (result) {
        results.success.push(file);
      } else {
        results.notFound.push(file);
      }
      // Small delay to be respectful to the server
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`✗ Error downloading ${file}: ${error.message}`);
      results.failed.push(file);
    }
  }

  console.log('\n=== Download Summary ===');
  console.log(`Successfully downloaded: ${results.success.length} files`);
  console.log(`Not found: ${results.notFound.length} files`);
  console.log(`Failed: ${results.failed.length} files`);

  if (results.notFound.length > 0) {
    console.log('\nFiles not found:', results.notFound.join(', '));
  }

  if (results.failed.length > 0) {
    console.log('\nFailed files:', results.failed.join(', '));
  }
}

// Run the downloader
downloadAll().catch(console.error);
