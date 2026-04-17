import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 md:pt-[var(--px140)] md:pb-[var(--px140)]">
        <div className="container mx-auto max-w-[var(--px1130)]">
          
          <header className="mb-16 md:mb-[var(--px100)] text-center">
            <h1 className="sub-heading mb-6">Privacy Policy</h1>
            <p className="pera max-w-[var(--px600)] mx-auto">
              Your privacy is important to us. This policy details how we handle your personal information at Picco Advisory.
            </p>
          </header>

          <div className="space-y-12 md:space-y-[var(--px80)]">
            
            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">1. Introduction</h2>
              <p className="pera">
                Picco Advisory ("we," "us," "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="https://www.piccoadvisory.com" className="text-primary hover:underline">www.piccoadvisory.com</a>.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">2. Information We Collect</h2>
              <div className="space-y-6">
                <p className="pera">
                  We collect both personally identifiable information and non-personally identifiable information from you when you interact with our website.
                </p>
                <div>
                  <h3 className="third-heading mb-2 text-base">Personally Identifiable Information:</h3>
                  <p className="pera">
                    This includes, but is not limited to, your name, email address, phone number, and any other information you provide when you contact us or subscribe to our services.
                  </p>
                </div>
                <div>
                  <h3 className="third-heading mb-2 text-base">Non-Personally Identifiable Information:</h3>
                  <p className="pera">
                    This includes, but is not limited to, your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing our website.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">3. Use of Your Information</h2>
              <p className="pera mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-3 pera">
                <li>Provide, operate, and maintain our website and services.</li>
                <li>Improve, personalize, and expand our website and services.</li>
                <li>Understand and analyze how you use our website.</li>
                <li>Develop new products, services, features, and functionality.</li>
                <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
                <li>Process your transactions and manage your orders.</li>
                <li>Send you emails.</li>
                <li>Find and prevent fraud.</li>
              </ul>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">4. Disclosure of Your Information</h2>
              <p className="pera">
                We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential. We may also release information when it is appropriate to comply with the law, enforce our site policies, or protect ours or others' rights, property, or safety.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">5. Data Security</h2>
              <p className="pera">
                We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems and are required to keep the information confidential. However, no method of transmission over the internet, or method of electronic storage, is 100% secure, and we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">6. Cookies and Tracking Technologies</h2>
              <p className="pera">
                We use cookies and similar tracking technologies to track the activity on our website and hold certain information. Cookies are files with a small amount of data that may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">7. Third-Party Links</h2>
              <p className="pera">
                Occasionally, at our discretion, we may include or offer third-party products or services on our website. These third-party sites have separate and independent privacy policies. We therefore have no responsibility or liability for the content and activities of these linked sites.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">8. Children's Privacy</h2>
              <p className="pera">
                Our services are not directed to anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If we become aware that we have collected personal data from a child under 13 without verification of parental consent, we take steps to remove that information from our servers.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">9. Changes to This Privacy Policy</h2>
              <p className="pera">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </section>

            <section className="bg-[#f5f5f7] p-8 md:p-[var(--px60)] rounded-3xl">
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">10. Contact Us</h2>
              <p className="pera mb-6">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="third-heading !text-base">Picco Advisory LLP</span>
                  <span className="pera">DOOR NO: Second floor, Malabar Arcade, NH 66</span>
                  <span className="pera">Pantheerankavu, Kozhikkode - 673019</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-black/40 font-bold mb-1">Email</span>
                    <a href="mailto:info@piccoadvisory.com" className="text-primary hover:underline pera">info@piccoadvisory.com</a>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-black/40 font-bold mb-1">Phone</span>
                    <span className="pera">+91 8590375169 / +91 9447350011</span>
                  </div>
                </div>
              </div>
            </section>

            <p className="text-center text-xs text-black/40 mt-12 md:mt-24">
              By using our website, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
            </p>

          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
