export function CalendarUnavailableButton({
  label,
  statusId,
  message,
}: {
  label: string;
  statusId: string;
  message: string;
}) {
  return (
    <div className="layout-stack">
      <button type="button" disabled aria-describedby={statusId}>
        {label}
      </button>
      <p id={statusId} role="status">
        {message}
      </p>
    </div>
  );
}
