export type WatchOption = {
  service: string;
  /** assinatura, aluguel, compra ou grátis */
  kind?: "assinatura" | "aluguel" | "compra" | "grátis";
  url?: string;
};

type Props = {
  title: string;
  options: WatchOption[];
  /** Data da checagem (YYYY-MM-DD). Catálogos mudam, então mostre quando foi conferido. */
  checkedAt?: string;
};

export function WhereToWatch({ title, options, checkedAt }: Props) {
  return (
    <section className="where-to-watch" aria-label={`Onde assistir ${title}`}>
      <h2 className="where-to-watch__title">Onde assistir {title}</h2>
      <ul>
        {options.map((o) => (
          <li key={`${o.service}-${o.kind ?? ""}`}>
            {o.url ? (
              <a href={o.url} target="_blank" rel="noopener noreferrer">
                {o.service}
              </a>
            ) : (
              <strong>{o.service}</strong>
            )}
            {o.kind && <span className="where-to-watch__kind"> ({o.kind})</span>}
          </li>
        ))}
      </ul>
      {checkedAt && <p className="where-to-watch__checked">Disponibilidade conferida em {checkedAt}.</p>}
    </section>
  );
}
