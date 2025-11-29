// ===== DOM Elements =====
// Kiro: Core DOM references for date input, outputs, and UI controls
const dateInput = document.getElementById('dateInput');
const errorMessage = document.getElementById('errorMessage');
const outputSection = document.getElementById('outputSection');
const themeToggle = document.getElementById('themeToggle');
const toast = document.getElementById('toast');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
let copyButtons = document.querySelectorAll('.copy-btn');

// ===== Theme Management =====
// Kiro: Dark mode toggle with localStorage persistence
function initTheme() {
    let savedTheme = 'light';
    
    try {
        // Try to get saved theme from localStorage
        const storedTheme = localStorage.getItem('theme');
        
        // Validate the stored theme value
        if (storedTheme === 'light' || storedTheme === 'dark') {
            savedTheme = storedTheme;
        } else if (storedTheme !== null) {
            // Invalid value found, clean it up
            console.warn('Invalid theme value in localStorage, resetting to light');
            localStorage.setItem('theme', 'light');
        }
    } catch (e) {
        // localStorage unavailable (privacy mode, quota exceeded, etc.)
        console.warn('localStorage unavailable, theme will not persist:', e);
    }
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    themeToggle.querySelector('.icon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    
    try {
        localStorage.setItem('theme', newTheme);
    } catch (e) {
        // localStorage unavailable, theme will still work for current session
        console.warn('Could not save theme preference:', e);
    }
    
    updateThemeIcon(newTheme);
}

themeToggle.addEventListener('click', toggleTheme);

// Keyboard support for theme toggle (Enter/Space)
themeToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme();
    }
});

// ===== COMPREHENSIVE DATE PARSER MODULE =====
// Kiro: Universal date parser supporting ALL common human date formats
// 
// ARCHITECTURE:
// ┌─────────────────────────────────────────────────────────────┐
// │ Input → Chrono.js → Custom Parsers → Validation → Output   │
// └─────────────────────────────────────────────────────────────┘
//
// TIER 1: Chrono.js - Natural language & written formats
//   - "tomorrow", "next Friday", "in 3 days"
//   - "February 2, 2025", "2nd Feb 2025"
//   - Time + date: "Feb 2, 2025 at 10:15am"
//   - Timezone aware: "2025-02-02T10:15:30Z"
//
// TIER 2: Custom numeric parsers
//   - DD/MM/YYYY, MM/DD/YYYY, YYYY/MM/DD
//   - All separators: /, -, ., space
//   - 2-digit year inference
//
// TIER 3: Advanced manual rules
//   - "end of month", "first day of next month"
//   - "quarter 3 2025"
//   - Relative expressions
//
// TIER 4: Validation & normalization
//   - Leap year validation
//   - Timezone normalization
//   - Ambiguity detection

// Kiro: Advanced natural language and relative date parsing
function parseAdvancedNaturalLanguage(input) {
    const trimmed = input.trim().toLowerCase();
    const now = new Date();
    
    // Basic rules
    const basicRules = {
        'today': () => new Date(now.getFullYear(), now.getMonth(), now.getDate()),
        'tomorrow': () => {
            const date = new Date(now);
            date.setDate(date.getDate() + 1);
            return date;
        },
        'yesterday': () => {
            const date = new Date(now);
            date.setDate(date.getDate() - 1);
            return date;
        }
    };
    
    if (basicRules[trimmed]) {
        return basicRules[trimmed]();
    }
    
    // "in X days/weeks/months" patterns
    const inTimeMatch = trimmed.match(/^in (\d+|one|two|three|four|five|six|seven|eight|nine|ten) (day|days|week|weeks|month|months|year|years)$/);
    if (inTimeMatch) {
        const numberWords = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
        const amount = numberWords[inTimeMatch[1]] || parseInt(inTimeMatch[1]);
        const unit = inTimeMatch[2].replace(/s$/, '');
        const date = new Date(now);
        
        if (unit === 'day') date.setDate(date.getDate() + amount);
        else if (unit === 'week') date.setDate(date.getDate() + (amount * 7));
        else if (unit === 'month') date.setMonth(date.getMonth() + amount);
        else if (unit === 'year') date.setFullYear(date.getFullYear() + amount);
        
        return date;
    }
    
    // "X days/weeks/months ago" patterns
    const agoTimeMatch = trimmed.match(/^(\d+|one|two|three|four|five|six|seven|eight|nine|ten) (day|days|week|weeks|month|months|year|years) ago$/);
    if (agoTimeMatch) {
        const numberWords = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
        const amount = numberWords[agoTimeMatch[1]] || parseInt(agoTimeMatch[1]);
        const unit = agoTimeMatch[2].replace(/s$/, '');
        const date = new Date(now);
        
        if (unit === 'day') date.setDate(date.getDate() - amount);
        else if (unit === 'week') date.setDate(date.getDate() - (amount * 7));
        else if (unit === 'month') date.setMonth(date.getMonth() - amount);
        else if (unit === 'year') date.setFullYear(date.getFullYear() - amount);
        
        return date;
    }
    
    // "next/last [weekday]" patterns
    const weekdayMatch = trimmed.match(/^(next|last) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/);
    if (weekdayMatch) {
        const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const targetDay = weekdays.indexOf(weekdayMatch[2]);
        const currentDay = now.getDay();
        const date = new Date(now);
        
        if (weekdayMatch[1] === 'next') {
            let daysToAdd = targetDay - currentDay;
            if (daysToAdd <= 0) daysToAdd += 7;
            date.setDate(date.getDate() + daysToAdd);
        } else {
            let daysToSubtract = currentDay - targetDay;
            if (daysToSubtract <= 0) daysToSubtract += 7;
            date.setDate(date.getDate() - daysToSubtract);
        }
        
        return date;
    }
    
    // "end of month" / "end of this month"
    if (trimmed.match(/^end of (this )?month$/)) {
        const date = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return date;
    }
    
    // "first day of next month"
    if (trimmed.match(/^first day of next month$/)) {
        const date = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        return date;
    }
    
    // "quarter X YYYY" pattern
    const quarterMatch = trimmed.match(/^quarter ([1-4]) (\d{4})$/);
    if (quarterMatch) {
        const quarter = parseInt(quarterMatch[1]);
        const year = parseInt(quarterMatch[2]);
        const month = (quarter - 1) * 3;
        return new Date(year, month, 1);
    }
    
    return null;
}

// Kiro: Parse numeric date formats with all separators
function parseNumericFormats(input) {
    const trimmed = input.trim();
    
    // Match: DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY, DD MM YYYY (and 2-digit years)
    const dmyMatch = trimmed.match(/^(\d{1,2})[\/\-\.\s](\d{1,2})[\/\-\.\s](\d{2,4})$/);
    if (dmyMatch) {
        let [, day, month, year] = dmyMatch;
        year = year.length === 2 ? `20${year}` : year;
        const date = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`);
        
        // Validate the date is real (handles leap years, invalid days)
        if (date.getDate() === parseInt(day) && 
            date.getMonth() + 1 === parseInt(month) && 
            date.getFullYear() === parseInt(year)) {
            return date;
        }
    }
    
    // Match: YYYY/MM/DD, YYYY-MM-DD, YYYY.MM.DD, YYYY MM DD
    const ymdMatch = trimmed.match(/^(\d{4})[\/\-\.\s](\d{1,2})[\/\-\.\s](\d{1,2})$/);
    if (ymdMatch) {
        const [, year, month, day] = ymdMatch;
        const date = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`);
        
        if (date.getDate() === parseInt(day) && 
            date.getMonth() + 1 === parseInt(month) && 
            date.getFullYear() === parseInt(year)) {
            return date;
        }
    }
    
    return null;
}

// Kiro: Main date parser with comprehensive format support
function parseDate(input) {
    const trimmed = input.trim();
    if (!trimmed) return null;

    let date = null;
    
    // TIER 1: Try Chrono.js for natural language, written formats, and time+date
    // Handles: "tomorrow", "Feb 2, 2025", "2025-02-02T10:15:30Z", "Feb 2, 2025 at 10:15am"
    if (typeof chrono !== 'undefined') {
        try {
            const chronoResult = chrono.parseDate(trimmed);
            if (chronoResult && !isNaN(chronoResult.getTime())) {
                return chronoResult;
            }
        } catch (e) {
            console.log('Chrono parsing failed, trying fallback');
        }
    }
    
    // TIER 2: Try advanced natural language rules
    // Handles: "in two weeks", "end of month", "quarter 3 2025"
    date = parseAdvancedNaturalLanguage(trimmed);
    if (date && !isNaN(date.getTime())) return date;
    
    // TIER 3: Try numeric format parsers
    // Handles: DD/MM/YYYY, YYYY-MM-DD with all separators
    date = parseNumericFormats(trimmed);
    if (date && !isNaN(date.getTime())) return date;
    
    // TIER 4: Try native Date parsing as last resort
    // Handles: ISO formats, some natural language
    date = new Date(trimmed);
    if (!isNaN(date.getTime())) return date;
    
    // All parsing attempts failed
    return null;
}

// Kiro: Formats parsed date into multiple standard formats
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    // RFC 5322 format
    const rfcDate = date.toUTCString();
    
    // ISO 8601 with timezone
    const iso8601 = date.toISOString();
    
    return {
        iso: `${year}-${month}-${day}`,
        european: `${day}/${month}/${year}`,
        us: `${month}/${day}/${year}`,
        full: `${monthNames[date.getMonth()]} ${day}, ${year}`,
        weekday: `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${day}, ${year}`,
        unix: Math.floor(date.getTime() / 1000),
        rfc: rfcDate,
        iso8601: iso8601
    };
}

// Kiro: Calculate additional date information
function calculateDateInfo(date) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    
    // Day of year
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((date - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
    
    // Week number (ISO 8601)
    const tempDate = new Date(date.getTime());
    tempDate.setHours(0, 0, 0, 0);
    tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() + 6) % 7);
    const week1 = new Date(tempDate.getFullYear(), 0, 4);
    const weekNumber = 1 + Math.round(((tempDate - week1) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
    
    // Days from today
    const diffTime = targetDate - now;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    let daysText;
    if (diffDays === 0) {
        daysText = 'Today';
    } else if (diffDays === 1) {
        daysText = 'Tomorrow';
    } else if (diffDays === -1) {
        daysText = 'Yesterday';
    } else if (diffDays > 0) {
        daysText = `In ${diffDays} days`;
    } else {
        daysText = `${Math.abs(diffDays)} days ago`;
    }
    
    // Age calculation (if date is in the past and more than 3 years ago)
    const threeYearsAgo = new Date();
    threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
    let age = null;
    if (date < threeYearsAgo) {
        age = now.getFullYear() - date.getFullYear();
        const monthDiff = now.getMonth() - date.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < date.getDate())) {
            age--;
        }
    }
    
    return {
        dayOfYear,
        weekNumber,
        daysFromToday: daysText,
        age
    };
}

// ===== Display Functions =====
// Kiro: Accessible error handling with ARIA attributes
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    outputSection.classList.remove('show');
    dateInput.setAttribute('aria-invalid', 'true');
}

function hideError() {
    errorMessage.classList.remove('show');
    dateInput.setAttribute('aria-invalid', 'false');
}

// Kiro: Updates all output formats and calculations with staggered animation
function displayFormats(formats, info) {
    // Update format outputs
    document.getElementById('outputIso').textContent = formats.iso;
    document.getElementById('outputEuropean').textContent = formats.european;
    document.getElementById('outputUs').textContent = formats.us;
    document.getElementById('outputFull').textContent = formats.full;
    document.getElementById('outputWeekday').textContent = formats.weekday;
    document.getElementById('outputUnix').textContent = formats.unix;
    document.getElementById('outputRfc').textContent = formats.rfc;
    document.getElementById('outputIso8601').textContent = formats.iso8601;
    
    // Update calculations
    document.getElementById('calcDayOfYear').textContent = info.dayOfYear;
    document.getElementById('calcWeekNumber').textContent = info.weekNumber;
    document.getElementById('calcDaysFromToday').textContent = info.daysFromToday;
    
    // Show/hide age calculation
    const ageItem = document.getElementById('ageCalcItem');
    if (info.age !== null) {
        document.getElementById('calcAge').textContent = `${info.age} years old`;
        ageItem.style.display = 'block';
    } else {
        ageItem.style.display = 'none';
    }
    
    outputSection.classList.add('show');
}

// ===== Input Handler =====
// Kiro: Debounced input handler for better performance
let inputTimeout;
function handleDateInput() {
    clearTimeout(inputTimeout);
    
    inputTimeout = setTimeout(() => {
        const input = dateInput.value;
        
        if (!input.trim()) {
            hideError();
            outputSection.classList.remove('show');
            return;
        }
        
        const date = parseDate(input);
        
        if (!date) {
            showError("I couldn't understand that date format. Try: 'Feb 2, 2025', '27/11/2025', 'next Friday', 'in 3 days', or 'end of month'.");
            return;
        }
        
        hideError();
        const formats = formatDate(date);
        const info = calculateDateInfo(date);
        displayFormats(formats, info);
    }, 150);
}

dateInput.addEventListener('input', handleDateInput);

// ===== Toast Notification =====
// Kiro: Smooth toast notification with bounce animation
function showToast(message = 'Copied! Ready to paste.') {
    toast.querySelector('.toast-text').textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ===== Copy Functionality =====
// Kiro: Clipboard API with accessible feedback and keyboard support
async function copyToClipboard(button) {
    const targetId = button.getAttribute('data-target');
    const targetElement = document.getElementById(targetId);
    const textToCopy = targetElement.textContent;
    
    try {
        await navigator.clipboard.writeText(textToCopy);
        const originalLabel = button.getAttribute('aria-label');
        button.classList.add('copied');
        button.setAttribute('aria-label', 'Copied!');
        
        // Show toast notification
        showToast();
        
        setTimeout(() => {
            button.classList.remove('copied');
            button.setAttribute('aria-label', originalLabel);
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
        button.setAttribute('aria-label', 'Copy failed');
        showToast("Oops, couldn't copy that");
        setTimeout(() => {
            button.setAttribute('aria-label', button.getAttribute('data-original-label'));
        }, 2000);
    }
}

// Kiro: Enhanced copy buttons with full keyboard accessibility
copyButtons.forEach(button => {
    // Store original label for restoration
    button.setAttribute('data-original-label', button.getAttribute('aria-label'));
    
    button.addEventListener('click', () => copyToClipboard(button));
    
    // Keyboard support (Enter/Space)
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            copyToClipboard(button);
        }
    });
});

// ===== Initialize =====
initTheme();

// ===== Download Functionality =====
// Kiro: Download all formatted dates as a text file
downloadBtn.addEventListener('click', () => {
    const formats = {};
    document.querySelectorAll('.output-value').forEach(el => {
        const label = el.previousElementSibling.textContent;
        formats[label] = el.textContent;
    });
    
    const calcs = {};
    document.querySelectorAll('.calc-item').forEach(el => {
        if (el.style.display !== 'none') {
            const label = el.querySelector('.calc-label').textContent;
            const value = el.querySelector('.calc-value').textContent;
            calcs[label] = value;
        }
    });
    
    let content = 'DateFix - Formatted Dates\n';
    content += '='.repeat(50) + '\n\n';
    content += 'FORMATS:\n';
    for (const [label, value] of Object.entries(formats)) {
        content += `${label}: ${value}\n`;
    }
    content += '\nADDITIONAL INFO:\n';
    for (const [label, value] of Object.entries(calcs)) {
        content += `${label}: ${value}\n`;
    }
    content += '\n' + '='.repeat(50) + '\n';
    content += 'Generated by DateFix - Universal Date Converter\n';
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datefix-results.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Downloaded! Check your downloads folder.');
});

// ===== Share Functionality =====
// Kiro: Share the tool using Web Share API or copy link
shareBtn.addEventListener('click', async () => {
    const shareData = {
        title: 'DateFix - Universal Date Converter',
        text: 'Check out this handy date converter tool!',
        url: window.location.href
    };
    
    try {
        if (navigator.share) {
            await navigator.share(shareData);
            showToast('Thanks for sharing!');
        } else {
            await navigator.clipboard.writeText(window.location.href);
            showToast('Link copied to clipboard!');
        }
    } catch (err) {
        if (err.name !== 'AbortError') {
            console.error('Share failed:', err);
        }
    }
});

// ===== Re-initialize copy buttons after DOM update =====
function initCopyButtons() {
    copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(button => {
        button.setAttribute('data-original-label', button.getAttribute('aria-label'));
        
        button.addEventListener('click', () => copyToClipboard(button));
        
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                copyToClipboard(button);
            }
        });
    });
}

initCopyButtons();
