import Link from 'next/link';

export default function TermsOfService() {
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

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '60px 24px' }}>

        <div style={{ marginBottom: 48 }}>
          <h1 style={{ color: '#fff', fontSize: 42, fontWeight: 800, marginBottom: 8 }}>Terms of Service</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 24 }}>Effective date: April 8, 2026 · VortexBiome Private Limited</p>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: 20 }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
              Please read these Terms of Service carefully before using Sakhi AI. By using the App, you agree to be bound by these Terms. These Terms constitute a legally binding agreement between you and VortexBiome Private Limited under the laws of India.
            </p>
          </div>
        </div>

        {[
          {
            title: '1. About Us and These Terms',
            content: `Sakhi AI is operated by VortexBiome Private Limited ("Company", "we", "us", "our"), a company incorporated in India under the Companies Act 2013.

Company details:
- CIN: U39000ML2025PTC014211
- DPIIT Recognition: DIPP244683
- Registered address: Mawlai Phudmuri, Shillong, Meghalaya 793008, India
- Contact: support@sakhiai.in

These Terms of Service ("Terms") govern your access to and use of the Sakhi AI mobile application ("App") and website (sakhiai.in). By downloading, installing, or using Sakhi AI, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.`
          },
          {
            title: '2. The Service We Provide',
            content: `Sakhi AI provides:

- AI-powered menstrual cycle tracking and prediction
- Advance period alerts via push notifications and SMS (72 hours, 24 hours, and 2 hours before predicted period)
- Menstrual health information and guidance
- A freemium subscription model with Free and Pro tiers

IMPORTANT MEDICAL DISCLAIMER: Sakhi AI is a wellness and productivity tool — not a medical device. Our predictions are estimates based on your personal cycle history and may not be 100% accurate. You must not:
- Use Sakhi AI as a contraceptive method or for family planning decisions
- Rely solely on the App for pregnancy prevention
- Use the App as a substitute for professional medical advice or diagnosis

Always consult a qualified healthcare professional for medical concerns. If you experience irregular cycles, severe pain, or unusual symptoms, seek medical attention promptly.`
          },
          {
            title: '3. Account Registration and Eligibility',
            content: `To use Sakhi AI, you must:

- Be at least 13 years of age
- Register using your valid Indian mobile phone number
- Verify your number via OTP (One-Time Password)
- Provide accurate and current information

By registering, you represent and warrant that:
- You meet the minimum age requirement
- All information you provide is accurate and truthful
- You will maintain the accuracy of your account information
- You are responsible for all activity under your account

One account is permitted per phone number. You may not create accounts on behalf of others without their consent.`
          },
          {
            title: '4. Free and Pro Subscription Plans',
            content: `FREE PLAN (No cost, forever):
Includes AI period prediction, push notifications, cycle history, Pad Radar, First Blood guide, and Cycle Twin.

PRO PLAN:
- Monthly: ₹29 per month
- Annual: ₹320 per year (save ₹28 vs monthly)

Pro features include: SMS backup alerts, Pain Clock, Stain Shield, Silent SOS, and Advanced AI accuracy.

PAYMENTS:
- All payments are processed securely by Razorpay
- Payments are in Indian Rupees (INR)
- Accepted methods: UPI, debit/credit cards, net banking, wallets
- By subscribing, you authorise us to charge your payment method

CANCELLATION AND REFUNDS:
- You may cancel your subscription at any time from the Profile screen
- Cancellation takes effect at the end of the current billing period
- We offer refunds within 7 days of purchase if the service has not been substantially used
- Refund requests must be submitted to support@sakhiai.in with your registered phone number and reason`
          },
          {
            title: '5. Acceptable Use Policy',
            content: `You agree to use Sakhi AI only for its intended purpose. You must NOT:

- Use the App for any unlawful purpose under Indian law
- Attempt to reverse engineer, decompile, or hack the App
- Share your account credentials with any other person
- Attempt to access, tamper with, or disrupt our servers or databases
- Use automated tools, bots, or scripts to access the App
- Impersonate any person or entity
- Upload or transmit any malicious code or viruses
- Attempt to access other users' data or accounts
- Use the App in any way that could harm, disable, or impair the service

Violation of this policy may result in immediate suspension or termination of your account without notice or refund.`
          },
          {
            title: '6. Intellectual Property Rights',
            content: `All intellectual property in Sakhi AI — including but not limited to the LSTM AI prediction engine, user interface design, source code, graphics, text, logos, and trademarks — is owned by or licensed to VortexBiome Private Limited and protected under Indian and international intellectual property laws.

You are granted a limited, non-exclusive, non-transferable, revocable licence to use the App for your personal, non-commercial use only.

You may NOT:
- Copy, reproduce, or redistribute any part of the App
- Create derivative works based on the App
- Use our name, logo, or trademarks without written permission
- Use the App for any commercial purpose without our consent`
          },
          {
            title: '7. Notifications and Communications',
            content: `By registering and using Sakhi AI, you consent to receive:

- OTP messages for account verification
- Period prediction alerts (72hr, 24hr, 2hr) via push notification and/or SMS
- Important account and service notifications

You may opt out of push notifications and SMS alerts at any time from the Profile screen. You cannot opt out of OTP messages as they are required for account security.

All notifications are sent with privacy in mind — lock screen notifications display only "Sakhi Reminder" and never reveal health-related information.`
          },
          {
            title: '8. Limitation of Liability',
            content: `To the maximum extent permitted under applicable Indian law, VortexBiome Private Limited and its directors, officers, employees, and agents shall NOT be liable for:

- Inaccurate or missed period predictions
- Missed, delayed, or undelivered notifications
- Any health, medical, or personal decisions made based on App data
- Pregnancy, whether intended or unintended
- Loss of data due to technical failures or device issues
- Any indirect, incidental, special, consequential, or punitive damages

Our total cumulative liability to you for any claim shall not exceed the total amount you have paid to us in the 12 months preceding the claim, or ₹500, whichever is greater.

These limitations apply regardless of the theory of liability (contract, tort, negligence, or otherwise) and even if we have been advised of the possibility of such damages.`
          },
          {
            title: '9. Indemnification',
            content: `You agree to indemnify, defend, and hold harmless VortexBiome Private Limited and its directors, officers, employees, and agents from and against any claims, liabilities, damages, losses, costs, and expenses (including reasonable legal fees) arising from:

- Your use of the App in violation of these Terms
- Your violation of any applicable law or regulation
- Your infringement of any third-party rights
- Any content you submit to the App`
          },
          {
            title: '10. Termination',
            content: `TERMINATION BY YOU:
You may terminate your account at any time by selecting "Delete My Account" in the Profile screen. This will immediately cancel your subscription and permanently delete all your data.

TERMINATION BY US:
We reserve the right to suspend or terminate your account immediately and without notice if you:
- Violate these Terms
- Engage in fraudulent or illegal activity
- Abuse the service or other users
- Fail to pay for a Pro subscription

Upon termination for any reason, your right to use the App ceases immediately. Sections covering intellectual property, limitation of liability, indemnification, and governing law survive termination.`
          },
          {
            title: '11. Governing Law and Dispute Resolution',
            content: `These Terms are governed by and construed in accordance with the laws of India, without regard to conflict of law principles.

DISPUTE RESOLUTION:
- First step: Contact support@sakhiai.in — we aim to resolve all disputes within 30 days
- If unresolved: disputes shall be referred to arbitration under the Arbitration and Conciliation Act 1996 (India)
- Seat of arbitration: Shillong, Meghalaya, India
- Language: English
- Courts of Shillong, Meghalaya shall have exclusive jurisdiction for any matter not subject to arbitration`
          },
          {
            title: '12. Changes to These Terms',
            content: `We may update these Terms from time to time. When we make material changes, we will:

- Display a prominent notice in the App before the changes take effect
- Update the "Effective date" at the top of this page

Your continued use of the App after the effective date of updated Terms constitutes your acceptance of the changes.

If you do not agree to the updated Terms, you must stop using the App and delete your account before the changes take effect.`
          },
          {
            title: '13. Contact Us',
            content: `For any questions, concerns, or complaints regarding these Terms:

VortexBiome Private Limited
Mawlai Phudmuri, Opposite Madanheh Main Gate
Mawlai, Shillong, East Khasi Hills
Meghalaya 793008, India

General: support@sakhiai.in
Privacy: privacy@sakhiai.in
Legal: legal@sakhiai.in

CIN: U39000ML2025PTC014211
DPIIT: DIPP244683
GST: 17AALCV2933M1ZS`
          },
        ].map((section, i) => (
          <div key={i} style={{ marginBottom: 44, paddingBottom: 44, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 16 }}>{section.title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.85, whiteSpace: 'pre-line', margin: 0 }}>{section.content}</p>
          </div>
        ))}

        <div style={{ backgroundColor: 'rgba(200,68,106,0.1)', borderRadius: 16, padding: 28, border: '1px solid rgba(200,68,106,0.2)', marginTop: 20, textAlign: 'center' }}>
          <p style={{ color: '#fff', fontWeight: 700, fontSize: 17, marginBottom: 8 }}>Need help or have a complaint?</p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 16 }}>We respond to all queries within 30 days as required by Indian law.</p>
          <a href="mailto:support@sakhiai.in" style={{ backgroundColor: '#C8446A', color: '#fff', padding: '12px 28px', borderRadius: 12, textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>
            Contact support@sakhiai.in
          </a>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '24px', textAlign: 'center', marginTop: 40 }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          © 2026 VortexBiome Pvt Ltd · CIN: U39000ML2025PTC014211 ·{' '}
          <Link href="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Home</Link> ·{' '}
          <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Privacy Policy</Link>
        </p>
      </footer>
    </main>
  );
}