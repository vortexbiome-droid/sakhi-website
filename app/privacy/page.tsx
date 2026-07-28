import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <main style={{ backgroundColor: '#1A0D13', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>

      {/* Nav */}
      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(200,68,106,0.2)' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#C8446A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>S</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Sakhi AI</span>
        </Link>
        <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14 }}>← Back to Home</Link>
      </nav>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px' }}>
        <h1 style={{ color: '#fff', fontSize: 40, fontWeight: 800, marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 24 }}>Last updated: June 2026</p>
        <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: 20, marginBottom: 48 }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Sakhi AI is operated by ENRENT PVT LTD. We take your privacy seriously. This policy explains what data we collect, how we use it, and your rights.
          </p>
        </div>

        {[
          {
            title: '1. What data we collect',
            intro: 'We collect only the minimum data needed to provide period predictions:',
            list: [
              'Your mobile phone number (for login only)',
              'Your name and age (for personalisation)',
              'Period start and end dates and times (for AI prediction)',
              'Pain ratings and flow ratings (Pro users only, optional)',
              'Emergency contact phone numbers (Silent SOS, Pro users only)',
            ],
            outro: 'We do NOT collect location data, photos, contacts list, or any other personal information.',
          },
          {
            title: '2. How we use your data',
            list: [
              'To predict your next period date and time using AI',
              'To send you advance alerts via push notification and SMS',
              'To improve prediction accuracy over time',
            ],
            outro: 'We never sell your data. We never share your data with advertisers.',
          },
          {
            title: '3. Data storage',
            outro: "All data is stored on servers in Singapore (Supabase). Your data never leaves Asia. We comply with India's Digital Personal Data Protection Act 2023 (DPDP Act).",
          },
          {
            title: '4. Data retention',
            outro: 'Your data is retained as long as your account is active. You can delete your account and all associated data at any time from the Profile screen in the app.',
          },
          {
            title: '5. Third party services',
            list: [
              'Supabase (database) — Singapore',
              'Razorpay (payments) — India',
              'MSG91 (SMS) — India',
              'Firebase (push notifications) — Google',
            ],
          },
          {
            title: "6. Children's privacy",
            outro: 'Sakhi AI includes a First Blood Mode for girls aged 10 and above experiencing their first period. We do not knowingly collect data from children under 10. If you are under 18, please use the app with parental awareness.',
          },
          {
            title: '7. Your rights',
            list: [
              'Access your data: contact us at privacy@sakhiai.in',
              'Delete your data: use the Delete Account option in Profile screen',
              'Correct your data: edit from Profile screen',
            ],
          },
        ].map((section, i) => (
          <div key={i} style={{ marginBottom: 40, paddingBottom: 40, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{section.title}</h2>
            {section.intro && (
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.8, marginBottom: 12 }}>{section.intro}</p>
            )}
            {section.list && (
              <ul style={{ margin: '0 0 12px', paddingLeft: 20 }}>
                {section.list.map((item, j) => (
                  <li key={j} style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.8 }}>{item}</li>
                ))}
              </ul>
            )}
            {section.outro && (
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.8, margin: 0 }}>{section.outro}</p>
            )}
          </div>
        ))}

        <div style={{ backgroundColor: 'rgba(200,68,106,0.1)', borderRadius: 16, padding: 28, border: '1px solid rgba(200,68,106,0.2)', textAlign: 'center' }}>
          <p style={{ color: '#fff', fontWeight: 700, fontSize: 17, marginBottom: 8 }}>8. Contact us</p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            ENRENT PVT LTD — for any privacy concerns, we respond within 72 hours.
          </p>
          <a href="mailto:privacy@sakhiai.in" style={{ backgroundColor: '#C8446A', color: '#fff', padding: '12px 28px', borderRadius: 12, textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>
            Contact privacy@sakhiai.in
          </a>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '24px', textAlign: 'center', marginTop: 40 }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          © 2026 ENRENT PVT LTD ·{' '}
          <Link href="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Home</Link> ·{' '}
          <Link href="/terms" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Terms of Service</Link>
        </p>
      </footer>
    </main>
  );
}
