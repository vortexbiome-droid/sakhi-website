import Link from 'next/link';

export default function TermsOfService() {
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
        <h1 style={{ color: '#fff', fontSize: 40, fontWeight: 800, marginBottom: 8 }}>Terms of Service</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 48 }}>Last updated: April 8, 2026</p>

        {[
          {
            title: '1. Acceptance of Terms',
            content: `By downloading, installing, or using the Sakhi AI application ("App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the App.

These Terms constitute a legally binding agreement between you and VortexBiome Private Limited ("Company", "we", "us", "our"), a company incorporated in India (CIN: U39000ML2025PTC014211).`
          },
          {
            title: '2. Description of Service',
            content: `Sakhi AI is an AI-powered menstrual health application that:

- Tracks and predicts menstrual cycles using machine learning
- Sends advance notifications via push notifications and SMS
- Provides menstrual health information and guidance
- Offers a freemium subscription model (Free and Pro tiers)

Sakhi AI is a wellness tool and is NOT a medical device. It should not be used as a substitute for professional medical advice, diagnosis, or treatment.`
          },
          {
            title: '3. Eligibility',
            content: `You must be at least 13 years of age to use Sakhi AI. By using the App, you represent and warrant that you meet this age requirement.

If you are under 18, you should review these Terms with a parent or guardian.`
          },
          {
            title: '4. Account Registration',
            content: `To use Sakhi AI, you must register using your mobile phone number. You are responsible for:

- Providing accurate and current information
- Maintaining the confidentiality of your account
- All activities that occur under your account
- Notifying us immediately of any unauthorised use

We reserve the right to terminate accounts that violate these Terms.`
          },
          {
            title: '5. Subscription and Payments',
            content: `Sakhi AI offers the following subscription plans:

- Free Plan: Basic features at no cost
- Pro Monthly: ₹29 per month
- Pro Annual: ₹320 per year

Payments are processed securely through Razorpay. By subscribing, you authorise us to charge your selected payment method.

Subscriptions auto-renew unless cancelled. You may cancel at any time from your Profile screen. Refunds are handled on a case-by-case basis — contact support@sakhiai.in within 7 days of purchase.`
          },
          {
            title: '6. Medical Disclaimer',
            content: `IMPORTANT: Sakhi AI is NOT a medical device and does NOT provide medical advice.

- Period predictions are estimates based on historical data and may not be 100% accurate
- Do not rely solely on Sakhi AI for contraception or family planning decisions
- Consult a qualified healthcare professional for medical concerns
- Irregular cycles may indicate health conditions requiring medical attention

The Company is not liable for any health decisions made based on information provided by the App.`
          },
          {
            title: '7. Acceptable Use',
            content: `You agree NOT to:

- Use the App for any unlawful purpose
- Attempt to reverse engineer or hack the App
- Share your account credentials with others
- Use the App to harass or harm others
- Attempt to access other users' data
- Use automated tools to access the App

Violation of these terms may result in immediate account termination.`
          },
          {
            title: '8. Intellectual Property',
            content: `All content, features, and functionality of Sakhi AI — including but not limited to the AI models, user interface, graphics, and text — are owned by VortexBiome Private Limited and are protected by Indian and international intellectual property laws.

You may not copy, modify, distribute, or create derivative works without our express written permission.`
          },
          {
            title: '9. Limitation of Liability',
            content: `To the maximum extent permitted by applicable law, VortexBiome Private Limited shall not be liable for:

- Inaccurate period predictions
- Missed or delayed notifications
- Any health decisions made based on App data
- Loss of data due to technical failures
- Any indirect, incidental, or consequential damages

Our total liability to you shall not exceed the amount you paid for the App in the 12 months preceding the claim.`
          },
          {
            title: '10. Termination',
            content: `We reserve the right to terminate or suspend your account at any time for violation of these Terms.

You may delete your account at any time from the Profile screen. Upon deletion, all your data will be permanently removed within 30 days.`
          },
          {
            title: '11. Governing Law',
            content: `These Terms are governed by the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Shillong, Meghalaya, India.`
          },
          {
            title: '12. Changes to Terms',
            content: `We may update these Terms from time to time. We will notify you of significant changes through the App. Continued use of the App after changes constitutes acceptance of the updated Terms.`
          },
          {
            title: '13. Contact Us',
            content: `For questions about these Terms, please contact us:

VortexBiome Private Limited
Mawlai Phudmuri, Shillong, Meghalaya 793008
Email: support@sakhiai.in
CIN: U39000ML2025PTC014211
DPIIT: DIPP244683`
          },
        ].map((section, i) => (
          <div key={i} style={{ marginBottom: 40 }}>
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{section.title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.8, whiteSpace: 'pre-line', margin: 0 }}>{section.content}</p>
          </div>
        ))}
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '24px', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>© 2026 VortexBiome Pvt Ltd · <Link href="/" style={{ color: 'rgba(255,255,255,0.3)' }}>Home</Link> · <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)' }}>Privacy Policy</Link></p>
      </footer>
    </main>
  );
}