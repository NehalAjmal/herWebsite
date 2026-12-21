import React from 'react';

// Renders PRIVACY or TERMS from ./legalContent.js (same text as the app).
const h2Style = { color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem', fontSize: '1.3rem' };
const h3Style = { color: 'var(--text-primary)', marginTop: '1rem', marginBottom: '0.5rem', fontSize: '1.05rem' };

function Rich({ text }) {
  return text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

function Block({ block }) {
  if (block.h) return <h3 style={h3Style}>{block.h}</h3>;
  if (block.list)
    return (
      <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
        {block.list.map((item) => (
          <li key={item} style={{ marginBottom: '0.5rem' }}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    );
  return (
    <p style={{ marginBottom: '1rem' }}>
      <Rich text={block.p} />
    </p>
  );
}

export default function LegalPage({ doc }) {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '8rem 2rem 4rem 2rem', textAlign: 'left', color: 'var(--text-primary)' }}>
      <div className="page-card" style={{ position: 'relative', padding: '3rem', borderRadius: '24px' }}>
        <h1 className="text-gradient" style={{ marginBottom: '0.5rem' }}>{doc.title}</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          <strong>Last updated: {doc.updated}</strong>
        </p>
        <div style={{ lineHeight: 1.8, fontSize: '1rem', color: 'var(--text-secondary)' }}>
          {doc.intro.map((p) => (
            <p key={p} style={{ marginBottom: '1.5rem' }}>
              <Rich text={p} />
            </p>
          ))}
          {doc.sections.map((section) => (
            <section key={section.title}>
              <h2 style={h2Style}>{section.title}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
