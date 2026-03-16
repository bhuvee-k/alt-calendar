export default function Calendar({ inputDate }) {
  const date = new Date(inputDate);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const month = date.getMonth();
  const year = date.getFullYear();
  const today = date.getDate();
  
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  
  const calendarDays = [];
  
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push(daysInPrevMonth - i);
  }
  
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }
  
  const remainingDays = 42 - calendarDays.length;
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push(i);
  }
  
  return (
    <div className="calendar-container">
      {/* Month and Year Header */}
      <div className="calendar-header">
        {monthNames[month]} {year}
      </div>
      
      {/* Day Names */}
      <div className="calendar-day-names">
        {dayNames.map((day, index) => (
          <div key={index} className="calendar-day-name">
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar Grid */}
      <div className="calendar-grid">
        {calendarDays.slice(0, daysInMonth + firstDayOfMonth).map((day, index) => {
          const isCurrentMonth = index >= firstDayOfMonth;
          const isToday = isCurrentMonth && day === today;
          
          return (
            <div 
              key={index} 
              className={`calendar-day ${!isCurrentMonth ? 'prev-month' : ''} ${isToday ? 'today' : ''}`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
