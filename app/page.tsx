import Link from 'next/link';
import ReferralBanner from './ReferralBanner';

export default function Home() {
  return (
    <main style={{ backgroundColor: '#1A0D13', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>

      <ReferralBanner />

      {/* Nav */}
      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(200,68,106,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#C8446A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>S</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Sakhi AI</span>
        </div>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14 }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14 }}>Terms</Link>
          <Link href="/contact" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14 }}>Contact</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '80px 24px 60px' }}>
        <div style={{ display: 'inline-block', backgroundColor: 'rgba(200,68,106,0.15)', border: '1px solid rgba(200,68,106,0.3)', borderRadius: 20, padding: '6px 16px', marginBottom: 24 }}>
          <span style={{ color: '#C8446A', fontSize: 13, fontWeight: 600 }}>Made in India · DPIIT Recognised Startup</span>
        </div>
        <h1 style={{ color: '#fff', fontSize: 52, fontWeight: 800, lineHeight: 1.1, maxWidth: 700, margin: '0 auto 20px' }}>
          India's First AI Period Tracker with SMS Alerts
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 18, lineHeight: 1.7, maxWidth: 560, margin: '0 auto 40px' }}>
          Sakhi AI predicts your period 72 hours in advance and sends alerts via Push + SMS — even on 2G. Works for every Indian woman.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <a href="https://play.google.com/store/apps/details?id=com.sakhiai.app"
            style={{ backgroundColor: '#C8446A', color: '#fff', padding: '22px 56px', borderRadius: 18, textDecoration: 'none', fontWeight: 800, fontSize: 22, display: 'inline-flex', alignItems: 'center', gap: 14, boxShadow: '0 12px 40px rgba(200,68,106,0.55)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.6 2.4c-.4.3-.6.8-.6 1.4v16.4c0 .6.2 1.1.6 1.4l.1.1L13 12.5v-.1L3.7 2.3l-.1.1z" fill="#fff" />
              <path d="M16.2 15.7l-3.2-3.2v-.1l3.2-3.2 3.7 2.1c1 .6 1 1.5 0 2.1l-3.7 2.1z" fill="#fff" fillOpacity=".8" />
              <path d="M16.2 15.7l-3.2-3.3-9.4 9.5c.4.4 1 .4 1.7.1l10.9-6.3z" fill="#fff" fillOpacity=".9" />
              <path d="M16.2 8.3L5.3 2c-.7-.4-1.3-.3-1.7.1l9.4 9.4 3.2-3.2z" fill="#fff" fillOpacity=".9" />
            </svg>
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.15 }}>
              <span style={{ fontSize: 12, fontWeight: 500, opacity: 0.85 }}>GET IT ON</span>
              <span>Google Play</span>
            </span>
          </a>
          <Link href="/contact"
            style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
            Contact Us →
          </Link>
        </div>
      </section>

      {/* Screenshots */}
      <section style={{ padding: '40px 24px 60px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 700, textAlign: 'center', marginBottom: 12 }}>See Sakhi AI in Action</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginBottom: 44, fontSize: 15 }}>A closer look at what's inside the app</p>
        <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 12 }}>
          {[
            { emoji: '🏠', title: 'Home Screen', gradient: 'linear-gradient(160deg, #2A1520 0%, #C8446A 130%)' },
            { emoji: '🗓️', title: 'Period Prediction', gradient: 'linear-gradient(160deg, #2A1520 0%, #E8608A 130%)' },
            { emoji: '🕐', title: 'Pain Clock', gradient: 'linear-gradient(160deg, #2A1520 0%, #8A4FC8 130%)' },
            { emoji: '🆘', title: 'Silent SOS', gradient: 'linear-gradient(160deg, #2A1520 0%, #D6394A 130%)' },
            { emoji: '🩸', title: 'Stain Shield', gradient: 'linear-gradient(160deg, #2A1520 0%, #B8305C 130%)' },
            { emoji: '🌱', title: 'First Blood Mode', gradient: 'linear-gradient(160deg, #2A1520 0%, #4FA87A 130%)' },
          ].map((s, i) => (
            <div key={i} style={{ flex: '0 0 180px', scrollSnapAlign: 'start' }}>
              <div style={{
                width: 180, height: 380, borderRadius: 28, background: s.gradient,
                border: '1px solid rgba(255,255,255,0.15)', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 16, boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
              }}>
                <span style={{ fontSize: 48 }}>{s.emoji}</span>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 15, textAlign: 'center', padding: '0 16px' }}>{s.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App Features */}
      <section style={{ padding: '20px 24px 60px', maxWidth: 1000, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 700, textAlign: 'center', marginBottom: 48 }}>Everything Sakhi AI Does For You</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {[
            { emoji: '🧠', title: 'AI Period Prediction', desc: 'Predicts exact time window not just date' },
            { emoji: '⏰', title: '3-Layer Alerts', desc: '72hr, 24hr, 2hr advance warnings' },
            { emoji: '🆘', title: 'Silent SOS', desc: 'Emergency alert to trusted contacts' },
            { emoji: '🕐', title: 'Pain Clock', desc: 'AI-mapped pain pattern predictions' },
            { emoji: '🩸', title: 'Stain Shield', desc: 'Heavy flow window prediction' },
            { emoji: '🌱', title: 'First Blood Mode', desc: 'For girls experiencing first period' },
          ].map((f, i) => (
            <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 24, border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.emoji}</div>
              <h3 style={{ color: '#fff', fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Sakhi AI */}
      <section style={{ padding: '60px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 700, textAlign: 'center', marginBottom: 48 }}>Why Sakhi AI?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {[
            { emoji: '🤖', title: 'LSTM AI Predictions', desc: 'Our AI learns your unique cycle pattern and gets more accurate every month. Up to 92% confidence after 4 cycles.' },
            { emoji: '📱', title: '72hr Advance Warning', desc: 'Get alerts 72 hours, 24 hours, and 2 hours before your period. Never get caught unprepared again.' },
            { emoji: '📡', title: 'Works on 2G + SMS', desc: 'Push notifications AND SMS backup. Works even without internet — for every Indian woman in every corner of India.' },
            { emoji: '🔒', title: 'Complete Privacy', desc: 'Only start and end time stored. No symptoms, no mood, no location. Your data stays in India (Mumbai servers).' },
            { emoji: '🌐', title: '5 Indian Languages', desc: 'English, Hindi, Tamil, Telugu, Bengali. Alerts delivered in your language.' },
            { emoji: '💰', title: 'Rs.29/month Only', desc: 'Premium features at Indian prices. 10x cheaper than global apps. Free tier available forever.' },
          ].map((f, i) => (
            <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 24, border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.emoji}</div>
              <h3 style={{ color: '#fff', fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '60px 24px', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Simple Pricing</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 40 }}>Start free. Upgrade when you need more.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.1)' }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Free</p>
            <p style={{ color: '#fff', fontSize: 36, fontWeight: 800, marginBottom: 4 }}>Rs.0</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 20 }}>Forever free</p>
            {['AI period prediction', 'Push notifications', 'Cycle history', 'Pad Radar', 'First Blood guide'].map((item, i) => (
              <p key={i} style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: '6px 0', textAlign: 'left' }}>✓ {item}</p>
            ))}
          </div>
          <div style={{ backgroundColor: 'rgba(200,68,106,0.15)', borderRadius: 20, padding: 28, border: '2px solid #C8446A' }}>
            <p style={{ color: '#C8446A', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Pro</p>
            <p style={{ color: '#fff', fontSize: 36, fontWeight: 800, marginBottom: 4 }}>Rs.29</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 20 }}>per month</p>
            {['Everything in Free', 'SMS backup alerts', 'Pain Clock', 'Stain Shield', 'Silent SOS'].map((item, i) => (
              <p key={i} style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, margin: '6px 0', textAlign: 'left' }}>✓ {item}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '32px 24px', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginBottom: 12 }}>
          VortexBiome Pvt Ltd · CIN: U39000ML2025PTC014211 · DPIIT: DIPP244683
        </p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginBottom: 16 }}>
          Mawlai Phudmuri, Shillong, Meghalaya 793008 · support@sakhiai.in
        </p>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
          <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>Terms of Service</Link>
          <Link href="/contact" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>Contact</Link>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12, marginTop: 16 }}>© 2026 VortexBiome Pvt Ltd. All rights reserved.</p>
      </footer>

    </main>
  );
}