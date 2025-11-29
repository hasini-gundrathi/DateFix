# DateFix Roadmap

## v1.1 - PWA & Offline Support
- Add service worker for offline functionality
- Create manifest.json for installability
- Cache Chrono.js and assets locally
- Add "Add to Home Screen" prompt

## v1.2 - Export Features
- ICS export (generate .ics calendar files)
- JSON export (all formats as structured data)
- CSV export (for spreadsheet import)
- Markdown export (formatted for docs)

## v1.3 - Enhanced Parsing
- Compact format support (YYYYMMDD)
- Date range parsing ("Nov 1-5, 2025", "next week")
- Ambiguity detection with user prompt (03/04/25 - which format?)
- Custom format strings (user-defined output patterns)

## v2.0 - Browser Extension
- Chrome/Firefox extension
- Right-click context menu: "Convert date"
- Popup interface for quick conversion
- Auto-detect dates on page

## v2.1 - Date Math
- Calculate: "45 days after Feb 2, 2025"
- Business days calculator (excluding weekends/holidays)
- Age calculator improvements (months, days precision)
- Duration between two dates

## v2.2 - Batch Processing
- Parse multiple dates at once (textarea input)
- Bulk export to CSV/JSON
- Date list validation

## v3.0 - API & Integration
- REST API endpoint for programmatic access
- Webhook support for automation
- Calendar integration (Google Calendar, Outlook)
- Zapier/Make.com integration

## v3.1 - Localization
- Multi-language date parsing (French, Spanish, German, etc.)
- Localized output formats
- Regional date preferences
- Timezone conversion UI

## Future Ideas
- Recurring date generator ("every 2nd Tuesday")
- Holiday calculator (next US holiday, etc.)
- Fiscal year/quarter calculator
- Moon phase calculator
- Historical date converter (Julian calendar, etc.)
