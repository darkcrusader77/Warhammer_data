# Warhammer 40K Data Browser

A data downloader and React-based browser for Warhammer 40,000 10th Edition datasheets from Wahapedia.

## Features

- **Data Downloader**: Fetches all CSV data exports from Wahapedia
- **React Browser**: Search and browse datasheets, abilities, stratagems, and more
- **Offline Access**: All data is stored locally for fast, offline browsing

## Getting Started

### 1. Download the Data

First, download all the CSV files from Wahapedia:

```bash
npm run download
```

This will create a `data/` directory with all the CSV files.

### 2. Install Client Dependencies

```bash
cd client
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

Or from the root directory:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
.
├── downloader.js          # Node.js script to download CSV data
├── data/                  # Downloaded CSV files (created after running downloader)
├── client/                # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── utils/        # Utility functions (CSV parsing, etc.)
│   │   ├── App.jsx       # Main application component
│   │   └── main.jsx      # Application entry point
│   └── package.json
├── package.json
└── README.md
```

## Data Files

The downloader fetches the following CSV files:

- `Factions.csv` - Faction information
- `Datasheets.csv` - Unit datasheets
- `Datasheets_abilities.csv` - Unit abilities
- `Datasheets_models.csv` - Model statistics
- `Datasheets_wargear.csv` - Wargear options
- `Stratagems.csv` - Stratagems by faction
- `Enhancements.csv` - Character enhancements
- `Detachments.csv` - Army detachments
- And more...

## CSV Format

Wahapedia CSV files use pipe (`|`) as the delimiter instead of commas.

## Credits

Data provided by [Wahapedia](https://wahapedia.ru/) - an excellent resource for Warhammer 40,000 rules and datasheets.

## License

MIT License - This project is a tool for browsing publicly available data. All Warhammer 40,000 content is property of Games Workshop.
