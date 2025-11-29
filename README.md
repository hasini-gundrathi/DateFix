# DateFix 📅

**A clean and simple tool that converts any messy natural language date into standard formats instantly.**

-----

## ✨ Features

  - 🌐 **Universal date parsing** - Supports 100+ date format variations
  - 🗣️ **Natural language** - "tomorrow", "next Friday", "in 3 days", "end of month"
  - 📋 **8 standard formats** - ISO, European, US, Unix, RFC, and more
  - ⚡ **Instant conversion** - Parse and format in milliseconds
  - 💾 **Download results** - Export all formats as TXT
  - 🌙 **Dark mode** - Persistent theme preference
  - ♿ **Fully accessible** - WCAG AA compliant with ARIA support
  - 📱 **Mobile responsive** - Works seamlessly on all devices
  - 🔒 **Privacy first** - All processing happens in your browser

-----

## 🚀 Demo

Try typing any of these:

```
tomorrow
27/11/2025
Feb 2, 2025 at 3PM
next Friday
in two weeks
end of month
2025-11-29T14:05:00Z
```

Get instant results in 8 formats:

For example: Input `next Friday` $\rightarrow$ ISO Output `2025-12-05`

  - ISO (YYYY-MM-DD)
  - European (DD/MM/YYYY)
  - US (MM/DD/YYYY)
  - Full Month (November 29, 2025)
  - With Weekday (Saturday, November 29, 2025)
  - Unix Timestamp
  - RFC 5322
  - ISO 8601 Full

**Plus:** Day of year, week number, days from today, and age calculator\!

-----

## 📁 Project Structure

```
datefix/
├── index.html          # Main HTML structure
├── style.css           # Styling with CSS variables for theming
├── script.js           # Date parsing and formatting logic
└── README.md           # Project documentation
```

-----

## 🛠️ Tech Stack

  - **HTML5** - Semantic markup with accessibility features
  - **CSS3** - Modern styling with CSS variables and dark mode
  - **JavaScript (ES6+)** - Vanilla JS for date parsing and UI
  - **Browser Support** - Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
  - **Chrono.js** - Natural language date parsing library

-----

## ⚙️ Usage

### Run Locally

To run DateFix on your machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hasini-gundrathi/datefix.git
    cd datefix
    ```
2.  **Open the file:** Simply open the `index.html` file in your preferred web browser. All processing is done client-side in the browser.

### Access Online

You can access the live demo of DateFix here:
*[https://hasini-gundrathi.github.io/DateFix/](https://hasini-gundrathi.github.io/DateFix/)*

-----

## 📖 Supported Date Formats

### Numeric Formats

  - `27/11/2025`, `11/27/2025`, `2025/11/27`
  - `27-11-2025`, `2025-11-27`
  - `27.11.2025`, `2025.11.27`
  - `27 11 2025`

### Written Formats

  - `November 29, 2025`, `29 November 2025`
  - `Nov 29, 2025`, `29 Nov 2025`
  - Case insensitive

### Natural Language

  - `today`, `tomorrow`, `yesterday`
  - `next Friday`, `last Monday`
  - `in 3 days`, `5 days ago`
  - `in two weeks`, `end of month`
  - `quarter 3 2025`

### With Time

  - `2025-11-29 15:30`
  - `Feb 2, 2025 3:30 PM`
  - `Nov 29, 2025 at 10:15am`

### Timezone Aware

  - `2025-11-29T14:05:00Z` (UTC)
  - `Feb 2 2025 10:15 EST`
  - `2025-11-29T14:05:00+05:30`

-----

## 🤝 Contributing

Contributions are welcome\! Anyone is free to ask for a pull request. Feel free to:

1.  Fork the repository
2.  Create a feature branch
3.  Make your changes
4.  Submit a pull request

-----

## 📄 License

MIT License - Free to use for personal or commercial projects.

-----

## 🙏 Acknowledgments

  - Built with [Chrono.js](https://github.com/wanasit/chrono) for natural language parsing
  - Developed with assistance from Kiro AI
  - Inspired by the daily frustration of inconsistent date formats

-----

## 🏆 Submission

This project is submitted for the **AI for Bharat — AWS Builder Center Single Purpose Website Challenge**.

**Problem Solved:** Dates come in countless formats across different systems, regions, and contexts. DateFix eliminates the friction of manual date conversion by instantly parsing any date format and providing standardized outputs ready to use.

-----

**Made with ❤️ for developers, designers, and anyone who works with dates**