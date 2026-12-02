const attempts = [
  { label: "Adquirente A", status: "Recusado", statusClass: "status-declined" },
  { label: "Nova tentativa · rota B", status: "Processando", statusClass: "status-pending", rowClass: "multitry-retry" },
  { label: "Adquirente B", status: "Aprovado", statusClass: "status-approved", rowClass: "multitry-approved" },
];

export function DiagnosticMultitryDemo() {
  return (
    <div className="multitry-demo grid gap-2.5">
      {attempts.map(({ label, status, statusClass, rowClass }) => (
        <p className={`multitry-row ${rowClass ?? ""}`} key={label}>
          <i />{label}<span className={statusClass}>{status}</span>
        </p>
      ))}
    </div>
  );
}
