const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const timeSlots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"];

export default function CalendarPage() {
  return (
    <section>
      <h2>Weekly Calendar</h2>
      <p className="calendar-intro">Static MVP view for planning week-at-a-glance.</p>

      <div className="calendar-grid" role="table" aria-label="Weekly calendar placeholder">
        <div className="calendar-row header" role="row">
          <div className="calendar-cell time" role="columnheader">
            Time
          </div>
          {days.map((day) => (
            <div key={day} className="calendar-cell" role="columnheader">
              {day}
            </div>
          ))}
        </div>

        {timeSlots.map((slot) => (
          <div key={slot} className="calendar-row" role="row">
            <div className="calendar-cell time" role="rowheader">
              {slot}
            </div>
            {days.map((day) => (
              <div key={`${day}-${slot}`} className="calendar-cell" role="cell">
                <span className="event-placeholder">—</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
