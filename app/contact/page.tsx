import Link from 'next/link';

export default function ContactPage() {
  return (
    <main style={{ backgroundColor: '#1A0D13', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>

      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(200,68,106,0.2)' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#C8446A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>S</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Sakhi AI</span>
        </Link>
        <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14 }}>← Back to Home</Link>
      </nav>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '60px 24px' }}>
        <h1 style={{ color: '#fff', fontSize: 40, fontWeight: 800, marginBottom: 8 }}>Contact Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginBottom: 48 }}>We respond to all queries within 30 days as required by Indian law.</p>

        {/* Contact Cards */}
        <div style={{ display: 'grid', gap: 16, marginBottom: 48 }}>
          {[
            { label: 'All Enquiries', email: 'support@sakhiai.in', desc: 'App issues, account help, billing, privacy, legal, partnerships — all queries' },
          ].map((c, i) => (
            <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: '#fff', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{c.label}</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>{c.desc}</p>
              </div>
              <a href={`mailto:${c.email}`} style={{ backgroundColor: '#C8446A', color: '#fff', padding: '10px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', marginLeft: 16 }}>
                {c.email}
              </a>
            </div>
          ))}
        </div>

        {/* Office Address */}
        <div style={{ backgroundColor: 'rgba(200,68,106,0.1)', borderRadius: 16, padding: 24, border: '1px solid rgba(200,68,106,0.2)', marginBottom: 32 }}>
          <p style={{ color: '#C8446A', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Registered Office</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.8, margin: 0 }}>
            VortexBiome Private Limited<br />
            Mawlai Phudmuri, Opposite Madanheh Main Gate<br />
            Mawlai, Shillong, East Khasi Hills<br />
            Meghalaya 793008, India<br /><br />
            CIN: U39000ML2025PTC014211<br />
            DPIIT: DIPP244683<br />
            GST: 17AALCV2933M1ZS
          </p>
        </div>

        {/* Response time note */}
        <div style={{ backgroundColor: 'rgba(29,158,117,0.1)', borderRadius: 14, padding: 20, border: '1px solid rgba(29,158,117,0.2)' }}>
          <p style={{ color: '#1D9E75', fontWeight: 600, marginBottom: 6 }}>Response Times</p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            General support: Within 3 business days<br />
            Privacy requests (DPDP Act): Within 30 days as required by law<br />
            Legal notices: Within 15 business days
          </p>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '24px', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          © 2026 VortexBiome Pvt Ltd ·{' '}
          <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Privacy</Link> ·{' '}
          <Link href="/terms" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Terms</Link>
        </p>
      </footer>
    </main>
  );
}