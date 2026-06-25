import type { SortState } from "../types.js";

interface Props {
  sort: SortState;
  onChange: (sort: SortState) => void;
}

// A single dropdown that maps to the API's ?sort= and ?order= query params.
export default function SortControl({ sort, onChange }: Props) {
  const value = `${sort.field}:${sort.order}`;

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const [field, order] = e.target.value.split(":") as [
      SortState["field"],
      SortState["order"]
    ];
    onChange({ field, order });
  }

  return (
    <label className="sort">
      Sort by:{" "}
      <select value={value} onChange={handleChange}>
        <option value="name:asc">Name (A–Z)</option>
        <option value="name:desc">Name (Z–A)</option>
        <option value="price:asc">Price (low → high)</option>
        <option value="price:desc">Price (high → low)</option>
      </select>
    </label>
  );
}
