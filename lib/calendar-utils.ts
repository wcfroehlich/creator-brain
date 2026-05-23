export function getDaysInMonth(
    year: number,
    month: number
  ) {
    return new Date(year, month + 1, 0).getDate();
  }
  
  export function getFirstDayOfMonth(
    year: number,
    month: number
  ) {
    return new Date(year, month, 1).getDay();
  }
  
  export function generateCalendarDays(
    year: number,
    month: number
  ) {
    const daysInMonth = getDaysInMonth(year, month);
  
    const firstDay =
      getFirstDayOfMonth(year, month);
  
    const calendarDays = [];
  
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(null);
    }
  
    for (let day = 1; day <= daysInMonth; day++) {
      calendarDays.push(day);
    }
  
    return calendarDays;
  }