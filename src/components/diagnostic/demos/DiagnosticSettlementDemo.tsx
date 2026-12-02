const days = [
  { label: "Seg", activity: "Venda", className: "is-active" },
  { label: "Ter" },
  { label: "Qua" },
  { label: "Qui", activity: "Saque", className: "settlement-highlight" },
  { label: "Sex" },
];

export function DiagnosticSettlementDemo() {
  return (
    <>
      <div className="settlement-week flex gap-[7px]">
        {days.map(({ label, activity, className }) => (
          <span key={label} className={className}>{label}{activity && <i>{activity}</i>}</span>
        ))}
      </div>
      <div className="settlement-currencies flex gap-1.5">
        {["USD", "EUR", "BRL"].map((currency) => <span key={currency}>{currency}</span>)}
      </div>
    </>
  );
}
