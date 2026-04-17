import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 md:pt-[var(--px140)] md:pb-[var(--px140)]">
        <div className="container mx-auto max-w-[var(--px1130)]">
          
          <header className="mb-16 md:mb-[var(--px100)] text-center">
            <h1 className="sub-heading mb-6">Terms and Conditions</h1>
            <p className="pera max-w-[var(--px600)] mx-auto">
              Please read these terms and conditions carefully before using the Picco Advisory website.
            </p>
          </header>

          <div className="space-y-12 md:space-y-[var(--px80)]">
            
            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">1. Agreement to the Terms</h2>
              <p className="pera">
                You accept these terms and conditions and agree to be bound by them by using the Picco Advisory website. You are not permitted to use our website if you disagree with any of these terms.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">2. Providers</h2>
              <p className="pera">
                Details regarding the financial advising services offered by Picco Advisory are available on the website. The website's descriptions and content are offered purely for informative reasons and do not represent an offer or guarantee of any particular outcome. All services are governed by the precise conditions stated in each client agreement, which will take precedence over any disagreements.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">3. Use of Content</h2>
              <p className="pera">
                International copyright laws safeguard all content on this website, including text, graphics, logos, pictures, and software, which is the property of Picco Advisory or its content providers. Any unauthorized use, duplication, alteration, dissemination, or republication of the content in any form is strictly forbidden without Picco Advisory's prior written consent.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">4. Statement of Privacy</h2>
              <p className="pera">
                Additionally, our Privacy Policy, which describes how we gather, use, and safeguard your personal information, governs your use of this website. You agree to the data practices outlined in our privacy policy by using the website.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">5. Notice of Intent</h2>
              <p className="pera">
                This website's content is intended solely for general informational purposes; it is not intended to be financial advice. Picco Advisory makes every effort to ensure that the material is correct and up to date, but we make no guarantees or representations about the content's applicability, correctness, completeness, or reliability. You bear full responsibility for any reliance you may have on such material.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">6. Liability Limitations</h2>
              <p className="pera">
                You shall not hold Picco Advisory, its affiliates, or any of their officers, directors, employees, or agents accountable for any direct, indirect, incidental, consequential, or punitive damages resulting from your use of this website or from your access to it. This covers, without being limited to, any data loss, profit loss, or interruption of business.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">7. Outside Sources</h2>
              <p className="pera">
                Links to external websites that are not under Picco Advisory's control or maintenance may be found on the website. These links are provided for your convenience, and the presence of any link does not imply approval of the website. It is entirely at your own responsibility to access these external sites; Picco Advisory is not liable for their correctness or content.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">8. Term Modification</h2>
              <p className="pera">
                Without giving prior notice, Picco Advisory retains the right to change these terms and conditions at any moment. Any modifications will take effect as soon as they are published on the website. You agree to the amended terms and conditions by continuing to use the website after such changes have been made.
              </p>
            </section>

            <section>
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">9. The Governing Law</h2>
              <p className="pera">
                Without taking into account its conflict of law provisions, these terms and conditions shall be interpreted and regulated by the laws of the jurisdiction in which Picco Advisory is based. The courts in that country shall have exclusive jurisdiction over any disputes arising out of or relating to these agreements.
              </p>
            </section>

            <section className="bg-[#f5f5f7] p-8 md:p-[var(--px60)] rounded-3xl">
              <h2 className="third-heading !text-xl md:!text-[length:var(--px30)] mb-4 md:mb-6">10. Contact Details</h2>
              <p className="pera mb-6">
                Please email us if you have any questions, issues, or notices about our terms and conditions.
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
              You confirm that you have read, comprehended, and agree to be bound by these terms and conditions by using the Picco Advisory website.
            </p>

          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
