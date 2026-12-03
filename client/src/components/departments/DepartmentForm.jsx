import { useState } from "react";
import FormField from "../ui/FormField";
import { btnPrimary, btnSecondary, inputClass } from "../ui/styles";

export default function DepartmentForm({ department, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: department?.name || "",
    description: department?.description || "",
  });
  const [errors, setErrors] = useState({ messages: [], fields: {} });
  const [submitting, setSubmitting] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await onSubmit(form);
    if (result) setErrors(result);
    setSubmitting(false);
  };

  const banner = errors.messages.filter((m) => !Object.values(errors.fields).includes(m));

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {banner.length > 0 && (
        <ul className="list-inside list-disc rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {banner.map((m, i) => <li key={i}>{m}</li>)}
        </ul>
      )}

      <FormField label="Department name" error={errors.fields.name}>
        <input name="name" value={form.name} onChange={change} placeholder="Engineering" className={inputClass(!!errors.fields.name)} />
      </FormField>

      <FormField label="Description (optional)" error={errors.fields.description}>
        <textarea
          name="description"
          rows={3}
          value={form.description}
          onChange={change}
          placeholder="What does this team do?"
          className={inputClass(!!errors.fields.description)}
        />
      </FormField>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className={btnSecondary}>Cancel</button>
        <button type="submit" disabled={submitting} className={btnPrimary}>
          {submitting ? "Saving..." : department ? "Save changes" : "Add department"}
        </button>
      </div>
    </form>
  );
}