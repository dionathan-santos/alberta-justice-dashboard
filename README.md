# Alberta Crime & Justice Intelligence Dashboard

## Overview

This dashboard presents a decade of Alberta crime and court data in a single, self-contained HTML file requiring no server or build process. It is intended for policy analysts, justice researchers, and government staff who need a quick, evidence-based overview of Alberta's crime severity trends, incident rates, and court processing performance.

## Data Sources

| Dataset | Source | Table |
|---|---|---|
| Crime Severity Index (CSI) by province, 2014–2023 | Statistics Canada | [Table 35-10-0026-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510002601) |
| Incident-based crime statistics — rate per 100,000 population, Alberta, 2014–2023 | Statistics Canada | [Table 35-10-0177-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510017701) |
| Alberta Court of Justice Criminal Lead Time by region, 2020-21 to 2022-23 | Alberta Justice | [Public's Right to Know Report 2022/23](https://open.alberta.ca/dataset/b569d90f-b07e-4b77-824d-2a02d760966f) |

All data is public domain.

## Running Locally

No installation required. Open `index.html` directly in any modern browser:

```
open index.html
```

Or serve it with any static file server if you prefer:

```
python3 -m http.server 8000
```

Then navigate to `http://localhost:8000`.

## Updating the Data

### Crime Severity Index (Section 1)

1. Visit Statistics Canada Table 35-10-0026-01.
2. Filter: `GEO` = Alberta / British Columbia / Ontario / Canada; `Statistics` = Crime Severity Index.
3. Export CSV and extract the `REF_DATE` and `VALUE` columns for 2014 onward.
4. Update the `csiData` arrays in `js/charts.js`.

### Violent & Property Crime Rates (Section 2)

1. Visit Statistics Canada Table 35-10-0177-01.
2. Filter: `GEO` = Alberta; `Violations` = Total violent / Total property; `Statistics` = Rate per 100,000 population.
3. Export CSV and extract `REF_DATE` and `VALUE`.
4. Update the `crimeRateData` arrays in `js/charts.js`.

### Court Lead Time (Section 3)

1. Download the latest Public's Right to Know Report PDF from the Alberta Justice open data portal.
2. Locate Table 7 (Alberta Court of Justice Criminal Lead Time).
3. Update the `leadTimeData` object in `js/charts.js` with the new fiscal year column.

## Project Structure

```
alberta-justice-dashboard/
├── index.html          Main dashboard page
├── css/
│   └── style.css       Dark government-style stylesheet
├── js/
│   └── charts.js       Chart.js chart definitions and embedded data
├── data/               Directory for source CSV files (not committed)
└── README.md
```
