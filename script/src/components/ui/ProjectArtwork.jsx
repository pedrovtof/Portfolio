/**
 * Bespoke Obsidian Studio architectural vector and schematic artwork shared
 * between project cards (compact variant) and the project detail modal when
 * no static screenshot asset is provided (large variant).
 *
 * @param {object} props - Component properties.
 * @param {'easyFinArchitecture' | 'seloFacilErp' | 'nievoAiAgents' | 'nievoSofiaSocial'} props.type - Artwork variant identifier.
 * @param {'compact' | 'large'} [props.variant='compact'] - Rendering scale for card headers or modal hero frames.
 * @returns {JSX.Element} Decorative project architectural visual.
 */
export function ProjectArtwork({ type, variant = 'compact' }) {
  const isLarge = variant === 'large';

  if (type === 'easyFinArchitecture') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex flex-col justify-between ${
          isLarge ? 'h-full p-6 sm:p-8 gap-6' : 'gap-2.5'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm">
          <span className="px-2 py-1 rounded bg-surface-container border border-hairline text-on-surface">
            React 19
          </span>
          <span className="text-primary">→</span>
          <span className="px-2 py-1 rounded bg-primary-container/15 border border-primary-container/40 text-primary">
            Kong + Redis
          </span>
          <span className="text-primary">→</span>
          <span className="px-2 py-1 rounded bg-surface-container border border-hairline text-on-surface">
            .NET 10 APIs
          </span>
        </div>

        <svg
          className={`w-full text-primary/60 ${isLarge ? 'h-28' : 'h-12'}`}
          fill="none"
          viewBox="0 0 320 64"
        >
          <path
            d="M4 50 L54 42 L104 46 L154 24 L204 30 L254 14 L316 18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
          />
          <circle cx="154" cy="24" fill="currentColor" r="3.5" />
          <circle cx="254" cy="14" fill="currentColor" r="3.5" />
          <line
            x1="4"
            y1="58"
            x2="316"
            y2="58"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeDasharray="4 4"
          />
        </svg>

        {isLarge ? (
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-label-sm text-on-surface-variant border-t border-hairline/70 pt-4">
            <span>PostgreSQL Primary/Replica • 26 Alembic Migrations</span>
            <span className="text-primary">ClickHouse OLAP • xUnit + WireMock</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (type === 'seloFacilErp') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex flex-col justify-between ${
          isLarge ? 'h-full p-6 sm:p-8 gap-6' : 'gap-3'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm">
          <span className="px-2.5 py-1 rounded bg-surface-container border border-hairline text-on-surface">
            Android / iOS
          </span>
          <span className="text-primary">⇄</span>
          <span className="px-2.5 py-1 rounded bg-primary-container/15 border border-primary-container/40 text-primary">
            Node.js / Express
          </span>
          <span className="text-primary">⇄</span>
          <span className="px-2.5 py-1 rounded bg-surface-container border border-hairline text-on-surface">
            ERP Sankhya
          </span>
        </div>

        {isLarge ? (
          <div className="grid grid-cols-3 gap-3 my-auto">
            <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
              <span className="font-mono text-label-sm text-primary">SYNC</span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                Real-time POS &amp; ERP
              </span>
            </div>
            <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
              <span className="font-mono text-label-sm text-primary">DATA</span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                MySQL • Docker • AWS
              </span>
            </div>
            <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
              <span className="font-mono text-label-sm text-primary">METRICS</span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                Grafana + Prometheus
              </span>
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3 font-mono text-label-sm text-on-surface-variant">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            <span>AWS • MySQL • Grafana &amp; Prometheus</span>
          </span>
          <span className="text-primary hidden sm:inline">selofacil.com</span>
        </div>
      </div>
    );
  }

  if (type === 'nievoAiAgents') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex flex-col justify-between ${
          isLarge ? 'h-full p-6 sm:p-8 gap-6' : 'gap-2.5'
        }`}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-label-sm">
          <span className="px-2.5 py-1 rounded bg-primary-container/15 border border-primary-container/40 text-primary">
            nievo-orchestrator
          </span>
          <span className="text-on-surface-variant">5 Agents • 28 Skills</span>
        </div>

        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 ${isLarge ? 'my-auto' : ''}`}>
          {['dotnet', 'front', 'docs', 'git'].map((agent) => (
            <div
              key={agent}
              className="rounded-md bg-surface-container border border-hairline px-2.5 py-2 flex flex-col gap-0.5 font-mono text-label-sm"
            >
              <span className="text-primary">{`@${agent}`}</span>
              {isLarge ? (
                <span className="text-on-surface-variant text-[11px]">specialist</span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 font-mono text-label-sm text-on-surface-variant border-t border-hairline/60 pt-2">
          <span>Docker MCP Gateway • Google Stitch MCP</span>
          {isLarge ? <span className="text-primary">Git Submodule • YAML</span> : null}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`w-full flex flex-col justify-between ${
        isLarge ? 'h-full p-6 sm:p-8 gap-6' : 'gap-2.5'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm">
        <span className="px-2.5 py-1 rounded bg-tertiary-container/15 border border-tertiary-container/40 text-tertiary">
          FastAPI Auth
        </span>
        <span className="text-on-surface-variant">→</span>
        <span className="px-2.5 py-1 rounded bg-surface-container border border-hairline text-on-surface">
          SQLAlchemy 2.0
        </span>
        <span className="text-on-surface-variant">→</span>
        <span className="px-2.5 py-1 rounded bg-surface-container border border-hairline text-primary">
          PostgreSQL
        </span>
      </div>

      {isLarge ? (
        <div className="grid grid-cols-3 gap-3 my-auto">
          <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
            <span className="font-mono text-label-sm text-tertiary">READERS</span>
            <span className="font-mono text-label-sm text-on-surface-variant">
              Progress &amp; Reviews
            </span>
          </div>
          <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
            <span className="font-mono text-label-sm text-primary">QUALITY</span>
            <span className="font-mono text-label-sm text-on-surface-variant">
              Alembic • bcrypt • pytest
            </span>
          </div>
          <div className="rounded-lg bg-surface-container/80 border border-hairline p-3.5 flex flex-col gap-1">
            <span className="font-mono text-label-sm text-primary">DESIGN</span>
            <span className="font-mono text-label-sm text-on-surface-variant">
              Midnight Nebula • MkDocs
            </span>
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2 font-mono text-label-sm text-on-surface-variant">
        <span>Reading Feed • Reviews • Ratings</span>
        {isLarge ? <span className="text-tertiary">Clean Architecture</span> : null}
      </div>
    </div>
  );
}
