import { useEffect, useState } from "react";
import { careersApi } from "../api/services";
import useApi from "../utils/useApi";
import CareerCard from "../components/CareerCard";
import { Alert, EmptyState, PageHeader, Spinner } from "../components/ui";

export default function Careers() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState("");

  // ძებნისას ყოველ ასოზე არ ვაგზავნით მოთხოვნას
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data, loading, error, reload } = useApi(
    () => careersApi.list({ q: debounced || undefined, category: category || undefined }),
    [debounced, category]
  );

  return (
    <div>
      <PageHeader title="პროფესიების კატალოგი" subtitle="გაეცანი ციფრულ პროფესიებს, მათ უნარებსა და პირველ ნაბიჯებს." />

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div>
          <label htmlFor="search" className="sr-only">ძებნა</label>
          <input id="search" className="input" placeholder="მოძებნე პროფესია..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div>
          <label htmlFor="category" className="sr-only">კატეგორია</label>
          <select id="category" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">ყველა კატეგორია</option>
            {(data?.categories || []).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <Spinner />}
      {error && <Alert onRetry={reload}>{error}</Alert>}
      {!loading && !error && data?.careers.length === 0 && (
        <EmptyState title="პროფესია ვერ მოიძებნა" text="სცადე სხვა საძიებო სიტყვა ან აირჩიე სხვა კატეგორია." />
      )}
      {!loading && !error && data?.careers.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.careers.map((c) => (
            <CareerCard key={c.slug} career={c} />
          ))}
        </div>
      )}
    </div>
  );
}
