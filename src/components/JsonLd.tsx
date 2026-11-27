// Dane strukturalne schema.org. Znak "<" jest zamieniany, by tresc nie mogla zamknac znacznika <script>.
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
