export default function DesignSystem() {
  return (
    <>
      <style>{`
        .ds-page {
          background: var(--color-page-bg);
          min-height: 100vh;
          padding: var(--space-2xl);
        }
        .ds-container {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-2xl);
        }
        .ds-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ds-back {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-primary);
          text-decoration: none;
          letter-spacing: -0.15px;
        }
        .ds-back:hover { opacity: 0.75; }
        .ds-page-title {
          font-size: 32px;
          font-weight: 500;
          color: var(--color-text);
          letter-spacing: -0.5px;
        }
        .ds-page-subtitle {
          font-size: 16px;
          font-weight: 400;
          color: var(--color-muted);
          margin-top: var(--space-xs);
          letter-spacing: -0.3px;
        }
        .ds-section {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          padding: var(--space-2xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }
        .ds-section-title {
          font-size: 24px;
          font-weight: 500;
          color: var(--color-text);
          letter-spacing: -0.4px;
          padding-bottom: var(--space-lg);
          border-bottom: 1px solid var(--color-border);
        }
        .ds-group-label {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-muted);
          text-transform: uppercase;
          letter-spacing: 0.3px;
          margin-bottom: var(--space-sm);
        }
        /* Color swatches */
        .ds-swatches {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
        }
        .ds-swatch {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          width: 160px;
        }
        .ds-swatch-block {
          height: 72px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
        }
        .ds-swatch-name {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text);
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        .ds-swatch-value {
          font-size: 11px;
          font-weight: 400;
          color: var(--color-muted);
          font-family: 'SF Mono', 'Fira Code', monospace;
          margin-top: 2px;
        }
        /* Typography */
        .ds-type-row {
          display: flex;
          align-items: baseline;
          gap: var(--space-xl);
          padding: var(--space-md) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .ds-type-row:last-child { border-bottom: none; }
        .ds-type-meta {
          width: 200px;
          flex-shrink: 0;
        }
        .ds-type-token {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text);
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        .ds-type-spec {
          font-size: 11px;
          color: var(--color-muted);
          margin-top: 2px;
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        /* Spacing */
        .ds-spacing-rows {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .ds-spacing-row {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
        }
        .ds-spacing-label {
          width: 120px;
          flex-shrink: 0;
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text);
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        .ds-spacing-bar {
          background: var(--color-primary);
          height: 20px;
          border-radius: var(--radius-sm);
          opacity: 0.7;
        }
        .ds-spacing-px {
          font-size: 12px;
          color: var(--color-muted);
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        /* Radii */
        .ds-radii-row {
          display: flex;
          gap: var(--space-2xl);
          flex-wrap: wrap;
        }
        .ds-radius-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-md);
        }
        .ds-radius-shape {
          width: 80px;
          height: 80px;
          background: var(--color-column-bg);
          border: 2px solid var(--color-border-strong);
        }
        .ds-radius-name {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text);
          font-family: 'SF Mono', 'Fira Code', monospace;
          text-align: center;
        }
        .ds-radius-value {
          font-size: 11px;
          color: var(--color-muted);
          font-family: 'SF Mono', 'Fira Code', monospace;
          text-align: center;
        }
        /* Shadows */
        .ds-shadows-row {
          display: flex;
          gap: var(--space-2xl);
          flex-wrap: wrap;
          padding: var(--space-lg) 0;
        }
        .ds-shadow-item {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .ds-shadow-box {
          width: 200px;
          height: 100px;
          background: var(--color-white);
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: var(--color-muted);
        }
        .ds-shadow-name {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text);
          font-family: 'SF Mono', 'Fira Code', monospace;
        }
        /* Components */
        .ds-component-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .ds-component-row {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          flex-wrap: wrap;
          padding: var(--space-md) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .ds-component-row:last-child { border-bottom: none; }
        .ds-component-label {
          width: 160px;
          flex-shrink: 0;
          font-size: 12px;
          font-weight: 500;
          color: var(--color-muted);
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        .ds-component-items {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
        .ds-card-demo {
          width: 288px;
        }
      `}</style>

      <div className="ds-page">
        <div className="ds-container">

          {/* Header */}
          <div className="ds-topbar">
            <a href="#/" className="ds-back">← Back to Board</a>
          </div>
          <div>
            <h1 className="ds-page-title">Design System</h1>
            <p className="ds-page-subtitle">Flowboard — tokens, typography, and components</p>
          </div>

          {/* Colors */}
          <section className="ds-section">
            <h2 className="ds-section-title">Colors</h2>

            <div>
              <p className="ds-group-label">Brand</p>
              <div className="ds-swatches">
                {[
                  { token: '--color-primary', value: '#0369a1', bg: '#0369a1' },
                  { token: '--color-primary-hover', value: '#075985', bg: '#075985' },
                  { token: '--color-accent', value: '#8a38f5', bg: '#8a38f5' },
                  { token: '--color-accent-hover', value: '#7c2ff0', bg: '#7c2ff0' },
                ].map(s => (
                  <div className="ds-swatch" key={s.token}>
                    <div className="ds-swatch-block" style={{ background: s.bg }} />
                    <div className="ds-swatch-name">{s.token}</div>
                    <div className="ds-swatch-value">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="ds-group-label">Feedback</p>
              <div className="ds-swatches">
                {[
                  { token: '--color-danger', value: '#d4183d', bg: '#d4183d' },
                  { token: '--color-danger-bg', value: '#fde3e8', bg: '#fde3e8' },
                  { token: '--color-notice-bg', value: '#e0f2fe', bg: '#e0f2fe' },
                ].map(s => (
                  <div className="ds-swatch" key={s.token}>
                    <div className="ds-swatch-block" style={{ background: s.bg }} />
                    <div className="ds-swatch-name">{s.token}</div>
                    <div className="ds-swatch-value">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="ds-group-label">Text & Borders</p>
              <div className="ds-swatches">
                {[
                  { token: '--color-text', value: '#0a0a0a', bg: '#0a0a0a' },
                  { token: '--color-muted', value: '#717182', bg: '#717182' },
                  { token: '--color-border', value: 'rgba(0,0,0,0.10)', bg: 'rgba(0,0,0,0.10)' },
                  { token: '--color-border-strong', value: '#8a8a99', bg: '#8a8a99' },
                ].map(s => (
                  <div className="ds-swatch" key={s.token}>
                    <div className="ds-swatch-block" style={{ background: s.bg }} />
                    <div className="ds-swatch-name">{s.token}</div>
                    <div className="ds-swatch-value">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="ds-group-label">Surfaces</p>
              <div className="ds-swatches">
                {[
                  { token: '--color-white', value: '#ffffff', bg: '#ffffff' },
                  { token: '--color-page-bg', value: '#f8f9fb', bg: '#f8f9fb' },
                  { token: '--color-column-bg', value: '#f3f4f6', bg: '#f3f4f6' },
                  { token: '--color-avatar-bg', value: '#6366f1', bg: '#6366f1' },
                ].map(s => (
                  <div className="ds-swatch" key={s.token}>
                    <div className="ds-swatch-block" style={{ background: s.bg }} />
                    <div className="ds-swatch-name">{s.token}</div>
                    <div className="ds-swatch-value">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="ds-group-label">Priority</p>
              <div className="ds-swatches">
                {[
                  { token: '--color-priority-high-bg', value: '#fee2e2', bg: '#fee2e2' },
                  { token: '--color-priority-high-text', value: '#991b1b', bg: '#991b1b' },
                  { token: '--color-priority-medium-bg', value: '#fef3c7', bg: '#fef3c7' },
                  { token: '--color-priority-medium-text', value: '#92400e', bg: '#92400e' },
                  { token: '--color-priority-low-bg', value: '#dcfce7', bg: '#dcfce7' },
                  { token: '--color-priority-low-text', value: '#166534', bg: '#166534' },
                ].map(s => (
                  <div className="ds-swatch" key={s.token}>
                    <div className="ds-swatch-block" style={{ background: s.bg }} />
                    <div className="ds-swatch-name">{s.token}</div>
                    <div className="ds-swatch-value">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Typography */}
          <section className="ds-section">
            <h2 className="ds-section-title">Typography</h2>
            <div>
              {[
                { token: 'Heading/3xl', spec: '32px · 500', style: { fontSize: '32px', fontWeight: 500, letterSpacing: '-0.5px' } },
                { token: 'Heading/2xl', spec: '24px · 500', style: { fontSize: '24px', fontWeight: 500, letterSpacing: '-0.4px' } },
                { token: 'Heading/xl', spec: '18px · 500', style: { fontSize: '18px', fontWeight: 500, letterSpacing: '-0.44px' } },
                { token: 'Body/base', spec: '16px · 400', style: { fontSize: '16px', fontWeight: 400, letterSpacing: '-0.3px' } },
                { token: 'Body/base Medium', spec: '16px · 500', style: { fontSize: '16px', fontWeight: 500, letterSpacing: '-0.3px' } },
                { token: 'Nav/base', spec: '16px · 400 · -0.3px', style: { fontSize: '16px', fontWeight: 400, letterSpacing: '-0.3px' } },
                { token: 'Body/sm', spec: '14px · 400', style: { fontSize: '14px', fontWeight: 400, letterSpacing: '-0.15px' } },
                { token: 'Label/sm', spec: '14px · 500', style: { fontSize: '14px', fontWeight: 500, letterSpacing: '-0.15px' } },
                { token: 'Card/Title', spec: '14px · 400 · -0.15px', style: { fontSize: '14px', fontWeight: 400, letterSpacing: '-0.15px' } },
                { token: 'Caption/xs', spec: '12px · 400', style: { fontSize: '12px', fontWeight: 400 } },
                { token: 'Label/xs Uppercase', spec: '12px · 500 · +0.3px · UPPER', style: { fontSize: '12px', fontWeight: 500, letterSpacing: '0.3px', textTransform: 'uppercase' as const } },
                { token: 'Badge/2xs', spec: '11px · 500', style: { fontSize: '11px', fontWeight: 500 } },
                { token: 'Avatar/3xs', spec: '10px · 500', style: { fontSize: '10px', fontWeight: 500 } },
              ].map(t => (
                <div className="ds-type-row" key={t.token}>
                  <div className="ds-type-meta">
                    <div className="ds-type-token">{t.token}</div>
                    <div className="ds-type-spec">{t.spec}</div>
                  </div>
                  <span style={{ color: 'var(--color-text)', ...t.style }}>
                    The quick brown fox jumps over the lazy dog
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Spacing */}
          <section className="ds-section">
            <h2 className="ds-section-title">Spacing</h2>
            <div className="ds-spacing-rows">
              {[
                { token: '--space-2xs', px: '2px', w: 2 },
                { token: '--space-xs',  px: '4px', w: 4 },
                { token: '--space-sm',  px: '8px', w: 8 },
                { token: '--space-md',  px: '12px', w: 12 },
                { token: '--space-lg',  px: '16px', w: 16 },
                { token: '--space-xl',  px: '24px', w: 24 },
                { token: '--space-2xl', px: '32px', w: 32 },
              ].map(s => (
                <div className="ds-spacing-row" key={s.token}>
                  <div className="ds-spacing-label">{s.token}</div>
                  <div className="ds-spacing-bar" style={{ width: s.w * 6 }} />
                  <div className="ds-spacing-px">{s.px}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Radii */}
          <section className="ds-section">
            <h2 className="ds-section-title">Border Radius</h2>
            <div className="ds-radii-row">
              {[
                { token: '--radius-sm', value: '8px', r: '8px' },
                { token: '--radius-md', value: '10px', r: '10px' },
                { token: '--radius-lg', value: '16px', r: '16px' },
                { token: '--radius-full', value: '9999px', r: '9999px' },
              ].map(r => (
                <div className="ds-radius-item" key={r.token}>
                  <div className="ds-radius-shape" style={{ borderRadius: r.r }} />
                  <div className="ds-radius-name">{r.token}</div>
                  <div className="ds-radius-value">{r.value}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Shadows */}
          <section className="ds-section">
            <h2 className="ds-section-title">Shadows</h2>
            <div className="ds-shadows-row">
              <div className="ds-shadow-item">
                <div className="ds-shadow-box" style={{ boxShadow: 'var(--shadow-card)' }}>
                  --shadow-card
                </div>
                <div className="ds-shadow-name">--shadow-card</div>
              </div>
              <div className="ds-shadow-item">
                <div className="ds-shadow-box" style={{ boxShadow: 'var(--shadow-modal)' }}>
                  --shadow-modal
                </div>
                <div className="ds-shadow-name">--shadow-modal</div>
              </div>
            </div>
          </section>

          {/* Components */}
          <section className="ds-section">
            <h2 className="ds-section-title">Components</h2>
            <div className="ds-component-group">

              <div className="ds-component-row">
                <div className="ds-component-label">Buttons</div>
                <div className="ds-component-items">
                  <button className="btn-primary">Save</button>
                  <button className="btn-ghost">Cancel</button>
                  <button className="btn-danger-text">Delete card</button>
                  <button className="btn-danger">Yes, delete</button>
                  <button className="btn-confirm-yes">Yes</button>
                  <button className="btn-confirm-no">No</button>
                </div>
              </div>

              <div className="ds-component-row">
                <div className="ds-component-label">Priority Badges</div>
                <div className="ds-component-items">
                  <span className="priority-badge priority-badge--high">High</span>
                  <span className="priority-badge priority-badge--medium">Medium</span>
                  <span className="priority-badge priority-badge--low">Low</span>
                </div>
              </div>

              <div className="ds-component-row">
                <div className="ds-component-label">Avatars</div>
                <div className="ds-component-items">
                  <span className="navbar-avatar">A</span>
                  <span className="avatar-chip">AK</span>
                </div>
              </div>

              <div className="ds-component-row">
                <div className="ds-component-label">Count Badge</div>
                <div className="ds-component-items">
                  <span className="column-count">3</span>
                </div>
              </div>

              <div className="ds-component-row">
                <div className="ds-component-label">Kanban Card</div>
                <div className="ds-component-items">
                  <div className="card ds-card-demo" style={{ cursor: 'default' }}>
                    <div className="card-title">Design landing page mockup</div>
                    <div className="card-meta">
                      <span className="priority-badge priority-badge--high">High</span>
                      <span className="card-assignee">
                        <span className="avatar-chip">AG</span>
                        Anaheet
                      </span>
                    </div>
                    <div className="card-due">📅 2026-11-28</div>
                  </div>
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </>
  )
}
