import Link from 'next/link';

export function BreadcrumbTrail({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-offwhite">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="text-concrete transition-colors hover:text-acid">
                  {item.name}
                </Link>
              )}
              {!last && <span className="text-white/25" aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
