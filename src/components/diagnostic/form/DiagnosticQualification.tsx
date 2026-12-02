import { abroadOptions, platformOptions, revenueOptions, type Qualification } from "./form-options";

function QualificationOptions({
  name,
  label,
  options,
  value,
  onChange,
  threeColumns = false,
  stretchLast = false,
}: {
  name: keyof Qualification;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (name: keyof Qualification, value: string) => void;
  threeColumns?: boolean;
  stretchLast?: boolean;
}) {
  return (
    <fieldset className="form-question">
      <legend>{label}</legend>
      <div className={`grid gap-2 ${threeColumns ? "grid-cols-3" : "grid-cols-2"}`}>
        {options.map((option, index) => (
          <label
            className={`form-option relative cursor-pointer ${stretchLast && index === options.length - 1 ? "col-span-full" : ""}`}
            key={option.value}
          >
            <input
              className="pointer-events-none absolute opacity-0"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(event) => onChange(name, event.currentTarget.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function DiagnosticQualification({
  fields,
  onChange,
}: {
  fields: Qualification;
  onChange: (name: keyof Qualification, value: string) => void;
}) {
  return (
    <>
      <QualificationOptions name="revenue" label="Quanto a sua operação fatura por mês?" options={revenueOptions} value={fields.revenue} onChange={onChange} stretchLast />
      <QualificationOptions name="platform" label="Onde você vende hoje?" options={platformOptions} value={fields.platform} onChange={onChange} threeColumns />
      <QualificationOptions name="abroad" label="Você já vende para fora do Brasil?" options={abroadOptions} value={fields.abroad} onChange={onChange} threeColumns />
    </>
  );
}
