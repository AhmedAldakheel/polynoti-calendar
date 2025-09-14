import React, { useState, useEffect } from 'react';
import './App.css';
import calendarData from './calendar_with_arabic.json';

// Translations
const translations = {
  ar: {
    appTitle: 'Polynoti',
    appSubtitle: 'تقويم جامعة بوليتكنيك',
    search: 'بحث',
    nextEvent: 'الحدث القادم',
    calendar: 'التقويم',
    upcomingEvents: 'الأحداث القادمة',
    events: 'الأحداث',
    noEvents: 'لا توجد أحداث في هذا اليوم',
    searchPlaceholder: 'ابحث عن حدث...',
    searchTitle: 'البحث في الأحداث',
    noResults: 'لا توجد نتائج',
    startSearch: 'ابدأ بالبحث عن حدث',
    holiday: 'عطلة رسمية',
    academic: 'حدث أكاديمي',
    assessment: 'تقييم',
    today: 'اليوم',
    tomorrow: 'غداً',
    days: 'أيام',
    weeks: 'أسابيع',
    months: 'أشهر',
    close: 'إغلاق',
    settings: 'الإعدادات',
    language: 'اللغة',
    theme: 'المظهر',
    notifications: 'الإشعارات',
    about: 'حول التطبيق',
    version: 'الإصدار',
    developer: 'المطور',
    officialWebsite: 'الموقع الرسمي',
    studentProject: 'مشروع طالب'
  },
  en: {
    appTitle: 'PolyNoti',
    appSubtitle: 'Polytechnic University Calendar',
    search: 'Search',
    nextEvent: 'Next Event',
    calendar: 'Calendar',
    upcomingEvents: 'Upcoming Events',
    events: 'Events',
    noEvents: 'No events on this day',
    searchPlaceholder: 'Search for an event...',
    searchTitle: 'Search Events',
    noResults: 'No results found',
    startSearch: 'Start searching for an event',
    holiday: 'Public Holiday',
    academic: 'Academic Event',
    assessment: 'Assessment',
    today: 'Today',
    tomorrow: 'Tomorrow',
    days: 'days',
    weeks: 'weeks',
    months: 'months',
    close: 'Close',
    settings: 'Settings',
    language: 'Language',
    theme: 'Theme',
    notifications: 'Notifications',
    about: 'About App',
    version: 'Version',
    developer: 'Developer',
    officialWebsite: 'Official Website',
    studentProject: 'Student Project'
  }
};

// Bahrain Polytechnic University colors extracted from logo
const colors = {
  primary: '#1B4F72',      // Dark blue from logo
  secondary: '#2E86AB',    // Medium blue
  accent: '#F39C12',       // Golden orange
  success: '#27AE60',      // Green
  warning: '#F39C12',      // Orange
  danger: '#E74C3C',       // Red
  light: '#F8F9FA',        // Very light gray
  dark: '#2C3E50',         // Dark gray
  white: '#FFFFFF',
  gray: '#7F8C8D',         // Medium gray
  navy: '#1B4F72',         // Navy blue
  sky: '#85C1E9'           // Sky blue
};

// Convert JSON data to appropriate format
const processCalendarData = (data: any[]) => {
  const events: { [key: string]: any[] } = {};
  
  data.forEach(item => {
    const key = `${item.year}-${item.month}`;
    if (!events[key]) {
      events[key] = [];
    }
    
    // Clean text and remove numbers and short words
    const cleanEvent = item.event
      .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, '') // Remove weekdays
      .replace(/\d+/g, '') // Remove numbers
      .replace(/\*+/g, '') // Remove asterisks
      .trim();
    
    if (cleanEvent && cleanEvent.length > 2) {
      events[key].push({
        day: item.day,
        event: cleanEvent,
        type: getEventType(cleanEvent),
        month: item.month,
        year: item.year
      });
    }
  });
  
  return events;
};

// Determine event type
const getEventType = (event: string): string => {
  const holidayKeywords = [
    'holiday', 'eid', 'ramadan', 'national', 'day', 'birth', 'ascension',
    'prophet', 'ashoora', 'arafa', 'hijri', 'labour', 'compensation'
  ];
  const academicKeywords = [
    'class', 'semester', 'commence', 'faculty', 'return', 'campus',
    'withdraw', 'refund', 'mid-sem', 'break', 'academic', 'preparation'
  ];
  const assessmentKeywords = [
    'exam', 'assessment', 'appeal', 'result', 'meeting', 'bpsc',
    'repeat', 'marking', 'entering', 'released', 'ends', 'starts'
  ];
  
  const lowerEvent = event.toLowerCase();
  
  if (holidayKeywords.some(keyword => lowerEvent.includes(keyword))) {
    return 'holiday';
  } else if (academicKeywords.some(keyword => lowerEvent.includes(keyword))) {
    return 'academic';
  } else if (assessmentKeywords.some(keyword => lowerEvent.includes(keyword))) {
    return 'assessment';
  } else {
    return 'academic'; // Default for undefined events
  }
};

const months = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const englishMonths = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Month mapping from Arabic to English
const monthMapping: { [key: string]: number } = {
  'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3, 'مايو': 4, 'يونيو': 5,
  'يوليو': 6, 'أغسطس': 7, 'سبتمبر': 8, 'أكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11
};

const daysOfWeekAr = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const daysOfWeekEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Function to get days of week based on language
const getDaysOfWeek = (lang: 'ar' | 'en') => {
  return lang === 'ar' ? daysOfWeekAr : daysOfWeekEn;
};

// Function to get month name based on language
const getMonthName = (monthIndex: number, lang: 'ar' | 'en') => {
  return lang === 'ar' ? months[monthIndex] : englishMonths[monthIndex];
};

// Function to get month index from Arabic month name
const getMonthIndexFromArabic = (arabicMonthName: string): number => {
  return monthMapping[arabicMonthName] ?? 0;
};

interface Event {
  day: number;
  event: string;
  type: string;
  month?: string;
  year?: number;
  daysUntil?: number;
  monthIndex?: number;
}

function App() {
  // Use current month and year
  const now = new Date();
  const bahrainTime = new Date(now.getTime() + (3 * 60 * 60 * 1000)); // Bahrain time
  const [currentMonth, setCurrentMonth] = useState(bahrainTime.getMonth());
  const [currentYear, setCurrentYear] = useState(bahrainTime.getFullYear());
  const [selectedDate, setSelectedDate] = useState(bahrainTime.getDate());
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  // const [nextEvent, setNextEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState<{ [key: string]: Event[] }>({});
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [activeTab, setActiveTab] = useState<'calendar' | 'upcoming' | 'settings' | 'search'>('calendar');
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  // const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const processedEvents = processCalendarData(calendarData);
    setEvents(processedEvents);
    // calculateNextEvent(processedEvents);
    calculateUpcomingEvents(processedEvents, language);
  }, []);

  // Recalculate upcoming events when language changes
  useEffect(() => {
    if (Object.keys(events).length > 0) {
      calculateUpcomingEvents(events, language);
    }
  }, [language]);

  const calculateUpcomingEvents = (eventsData: { [key: string]: Event[] }, currentLanguage: 'ar' | 'en' = language) => {
    // Use Bahrain time (UTC+3)
    const now = new Date();
    const bahrainTime = new Date(now.getTime() + (3 * 60 * 60 * 1000)); // Add 3 hours for Bahrain
    const today = new Date(bahrainTime.getFullYear(), bahrainTime.getMonth(), bahrainTime.getDate());
    
    const allEvents: (Event & { date: Date; year: number; month: string; monthIndex: number; daysUntil: number })[] = [];
    
    Object.keys(eventsData).forEach(key => {
      const [year, monthName] = key.split('-');
      const monthIndex = getMonthIndexFromArabic(monthName);
      eventsData[key].forEach(event => {
        const eventDate = new Date(parseInt(year), monthIndex, event.day);
        eventDate.setHours(0, 0, 0, 0);
        
        // Search for upcoming events only (after or on current day)
        // and ignore very distant events (more than a year)
        const daysDiff = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        if (eventDate >= today && daysDiff <= 365) {
          allEvents.push({
            ...event,
            date: eventDate,
            year: parseInt(year),
            month: getMonthName(monthIndex, currentLanguage), // Use current language for display
            monthIndex: monthIndex,
            daysUntil: daysDiff
          });
        }
      });
    });

    allEvents.sort((a, b) => a.date.getTime() - b.date.getTime());
    setUpcomingEvents(allEvents.slice(0, 10)); // First 10 events
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const getEventsForDate = (day: number, month: number, year: number): Event[] => {
    // Convert month index to Arabic month name for JSON lookup
    const arabicMonthName = months[month];
    const key = `${year}-${arabicMonthName}`;
    return events[key]?.filter(event => event.day === day) || [];
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'holiday': return colors.danger;
      case 'academic': return colors.primary;
      case 'assessment': return colors.warning;
      default: return colors.gray;
    }
  };

  // const calculateNextEvent = (eventsData: { [key: string]: Event[] }) => {
  //   // استخدام توقيت البحرين (UTC+3)
  //   const now = new Date();
  //   const bahrainTime = new Date(now.getTime() + (3 * 60 * 60 * 1000)); // إضافة 3 ساعات للبحرين
  //   const today = new Date(bahrainTime.getFullYear(), bahrainTime.getMonth(), bahrainTime.getDate());
    
  //   const allEvents: (Event & { date: Date; year: number; month: string })[] = [];
    
  //   Object.keys(eventsData).forEach(key => {
  //     const [year, monthName] = key.split('-');
  //     const monthIndex = months.indexOf(monthName);
  //     eventsData[key].forEach(event => {
  //       const eventDate = new Date(parseInt(year), monthIndex, event.day);
  //       eventDate.setHours(0, 0, 0, 0);
        
  //       // البحث في الأحداث القادمة فقط (بعد اليوم الحالي أو اليوم نفسه)
  //       // وتجاهل الأحداث البعيدة جداً (أكثر من سنة)
  //       const daysDiff = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  //       if (eventDate >= today && daysDiff <= 365) {
  //         allEvents.push({
  //           ...event,
  //           date: eventDate,
  //           year: parseInt(year),
  //           month: monthName
  //         });
  //       }
  //     });
  //   });

  //   // ترتيب الأحداث حسب التاريخ (الأقرب أولاً)
  //   allEvents.sort((a, b) => a.date.getTime() - b.date.getTime());
    
  //   if (allEvents.length > 0) {
  //     const next = allEvents[0];
  //     const daysUntil = Math.ceil((next.date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  //     setNextEvent({ ...next, daysUntil: daysUntil } as any);
  //   } else {
  //     // إذا لم توجد أحداث قادمة، لا تعرض الحدث القادم
  //     setNextEvent(null);
  //   }
  // };

  const searchEvents = (query: string) => {
    if (!query.trim()) {
      setFilteredEvents([]);
      return;
    }

    const allEvents: Event[] = [];
    Object.values(events).forEach(monthEvents => {
      allEvents.push(...monthEvents);
    });

    const filtered = allEvents.filter(event => {
      const searchText = getEventText(event).toLowerCase();
      return searchText.includes(query.toLowerCase());
    });
    setFilteredEvents(filtered);
  };

  const t = (key: keyof typeof translations.ar) => translations[language][key];

  // Function to get event text based on language
  const getEventText = (event: any) => {
    if (language === 'ar') {
      return event['event-ar'] || event.event;
    } else {
      return event.event;
    }
  };

  const getDaysUntilText = (days: number) => {
    if (days === 0) return t('today');
    if (days === 1) return t('tomorrow');
    if (days <= 7) return `${days} ${t('days')}`;
    if (days <= 30) return `${Math.ceil(days / 7)} ${t('weeks')}`;
    return `${Math.ceil(days / 30)} ${t('months')}`;
  };

  const getEventTypeText = (type: string) => {
    switch (type) {
      case 'holiday': return t('holiday');
      case 'academic': return t('academic');
      case 'assessment': return t('assessment');
      default: return type;
    }
  };


  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Add empty days at the beginning of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="day-container" />);
    }

    // Add month days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(day, currentMonth, currentYear);
      const isSelected = day === selectedDate;
      const isToday = day === new Date().getDate() && 
                     currentMonth === new Date().getMonth() && 
                     currentYear === new Date().getFullYear();

      days.push(
        <div
          key={day}
          className={`day-container ${isSelected ? 'selected-day' : ''} ${isToday ? 'today' : ''}`}
          onClick={() => setSelectedDate(day)}
        >
          <span className="day-text">{day}</span>
          {dayEvents.length > 0 && (
            <div className="event-indicator">
              <div 
                className="event-dot"
                style={{ backgroundColor: getEventColor(dayEvents[0].type) }}
              />
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  const renderSelectedDateEvents = () => {
    const dayEvents = getEventsForDate(selectedDate, currentMonth, currentYear);
    
    if (dayEvents.length === 0) {
      return (
        <div className="no-events-container">
          <i className="fas fa-calendar-alt"></i>
          <p>{t('noEvents')}</p>
        </div>
      );
    }

    return (
      <div className="events-list">
        {dayEvents.map((event, index) => (
          <div key={index} className="event-card">
            <div 
              className="event-type-indicator"
              style={{ backgroundColor: getEventColor(event.type) }}
            />
            <div className="event-content">
              <h4 className="event-title">{getEventText(event)}</h4>
              <p className="event-type">
                {getEventTypeText(event.type)}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const navigateMonth = (direction: number) => {
    if (direction === -1) {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  return (
    <div className={`app ${language === 'en' ? 'ltr' : 'rtl'}`}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="header-title">{t('appTitle')}</h1>
        </div>
      </header>


      {/* Desktop Navigation */}
      <div className="desktop-nav">
        <button 
          className={`desktop-nav-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          <i className="fas fa-calendar-alt"></i>
          {t('calendar')}
        </button>
        <button 
          className={`desktop-nav-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          <i className="fas fa-clock"></i>
          {t('upcomingEvents')}
        </button>
        <button 
          className={`desktop-nav-btn ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          <i className="fas fa-search"></i>
          {t('search')}
        </button>
        <button 
          className={`desktop-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <i className="fas fa-cog"></i>
          {t('settings')}
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {activeTab === 'calendar' ? (
          <div className="calendar-section">
            {/* Calendar Navigation */}
            <div className="calendar-header">
              <button className="nav-btn" onClick={() => navigateMonth(-1)}>
                <i className={`fas fa-chevron-${language === 'ar' ? 'right' : 'left'}`}></i>
              </button>
              <h2 className="month-year">
                {getMonthName(currentMonth, language)} {currentYear}
              </h2>
              <button className="nav-btn" onClick={() => navigateMonth(1)}>
                <i className={`fas fa-chevron-${language === 'ar' ? 'left' : 'right'}`}></i>
              </button>
            </div>

            {/* Days of Week */}
            <div className="days-of-week">
              {getDaysOfWeek(language).map((day) => (
                <div key={day} className="day-name">{day}</div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
              {renderCalendar()}
            </div>

            {/* Events Section */}
            <div className="events-section">
              <h3 className="events-title">
                {t('events')} {selectedDate} {getMonthName(currentMonth, language)}
              </h3>
              {renderSelectedDateEvents()}
            </div>
          </div>
        ) : activeTab === 'upcoming' ? (
          <div className="sidebar-section">
            {/* Upcoming Events */}
            <div className="upcoming-events-section">
              <h3 className="upcoming-events-title">{t('upcomingEvents')}</h3>
              <div className="upcoming-events-list">
                {upcomingEvents.length === 0 ? (
                  <div className="no-events-container">
                    <i className="fas fa-calendar-alt"></i>
                    <p>{t('noEvents')}</p>
                  </div>
                ) : (
                  upcomingEvents.map((event, index) => (
                    <div key={index} className="upcoming-event-card">
                      <div 
                        className="upcoming-event-type-indicator"
                        style={{ backgroundColor: getEventColor(event.type) }}
                      />
                      <div className="upcoming-event-content">
                        <h4 className="upcoming-event-title">{getEventText(event)}</h4>
                        <p className="upcoming-event-date">
                          {event.day} {getMonthName(event.monthIndex || 0, language)} {event.year}
                        </p>
                        <div className="upcoming-event-details">
                          <p className="upcoming-event-type">
                            {getEventTypeText(event.type)}
                          </p>
                          <p className="upcoming-event-days">
                            {getDaysUntilText(event.daysUntil || 0)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : activeTab === 'search' ? (
          <div className="sidebar-section">
            {/* Search Page */}
            <div className="search-section">
              <h3 className="search-title">{t('searchTitle')}</h3>
              <div className="search-input-container">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    searchEvents(e.target.value);
                  }}
                />
              </div>
              <div className="search-results">
                {filteredEvents.length === 0 ? (
                  <div className="no-search-results">
                    <i className="fas fa-search"></i>
                    <p>{searchQuery ? t('noResults') : t('startSearch')}</p>
                  </div>
                ) : (
                  filteredEvents.map((event, index) => (
                    <div key={index} className="search-result-card">
                      <div 
                        className="search-event-type-indicator"
                        style={{ backgroundColor: getEventColor(event.type) }}
                      />
                      <div className="search-event-content">
                        <h4 className="search-event-title">{getEventText(event)}</h4>
                        <p className="search-event-type">
                          {getEventTypeText(event.type)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="sidebar-section">
            {/* Settings */}
            <div className="settings-section">
              <h3 className="settings-title">{t('settings')}</h3>
              <div className="settings-container">
                <div className="setting-item">
                  <div className="setting-label">
                    <i className="fas fa-language"></i>
                    <span>{t('language')}</span>
                  </div>
                  <div className="setting-control">
                    <button 
                      className="lang-toggle-btn"
                      onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                    >
                      {language === 'ar' ? 'Arabic' : 'English'}
                    </button>
                  </div>
                </div>


                <div className="setting-item">
                  <div className="setting-label">
                    <i className="fas fa-bell"></i>
                    <span>{t('notifications')}</span>
                  </div>
                  <div className="setting-control">
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item">
                  <div className="setting-label">
                    <i className="fas fa-info-circle"></i>
                    <span>{t('about')}</span>
                  </div>
                  <div className="setting-control">
                    <span className="version-text">v1.0.0</span>
                  </div>
                </div>
              </div>
              
              {/* App Details */}
              <div className="app-details">
                <div className="app-detail-item">
                  <i className="fas fa-calendar-check"></i>
                  <span>{language === 'ar' ? 'جميع المواعيد مأخوذة من التقويم الرسمي للجامعة' : 'All dates are taken from the official university calendar'}</span>
                </div>
                <div className="app-detail-item">
                  <i className="fas fa-graduation-cap"></i>
                  <span>{language === 'ar' ? 'تم إنشاء هذا الموقع من قبل طالب في الجامعة ليساعد الطلبة على تسهيل الوصول للتقويم' : 'This website was created by a student at the university to help students easily access the calendar'}</span>
                </div>
                <div className="app-detail-item">
                  <i className="fas fa-university"></i>
                  <a href="https://polytechnic.bh" target="_blank" rel="noopener noreferrer" className="official-link">
                    {t('officialWebsite')}: polytechnic.bh
                  </a>
                </div>
                <div className="app-detail-item">
                  <i className="fas fa-code"></i>
                  <span>Developed by <strong>Audome Technology</strong></span>
                </div>
                <div className="app-detail-item">
                  <i className="fas fa-globe"></i>
                  <span>www.audome.io</span>
                </div>
                <div className="app-detail-item">
                  <i className="fab fa-whatsapp"></i>
                  <span>WhatsApp: 37374888</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button 
          className={`nav-tab ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
          title={t('calendar')}
        >
          <i className="fas fa-calendar-alt"></i>
        </button>
        <button 
          className={`nav-tab ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
          title={t('upcomingEvents')}
        >
          <i className="fas fa-clock"></i>
        </button>
        <button 
          className={`nav-tab ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
          title={t('search')}
        >
          <i className="fas fa-search"></i>
        </button>
        <button 
          className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
          title={t('settings')}
        >
          <i className="fas fa-cog"></i>
        </button>
      </div>

    </div>
  );
}

export default App;