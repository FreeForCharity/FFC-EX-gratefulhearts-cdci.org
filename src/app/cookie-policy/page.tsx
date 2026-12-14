import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'December 14, 2026'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Last Updated: {LAST_UPDATED}</em>
          </p>

          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>What Are Cookies?</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Cookies are small text files that are placed on your device when you visit a website.
            They are widely used to make websites work more efficiently and provide information to
            website owners. Cookies can be &quot;persistent&quot; or &quot;session&quot; cookies.
            Persistent cookies remain on your device after you close your browser, while session
            cookies are deleted when you close your browser.
          </p>

          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Cookies</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Our website uses very few cookies. We use one cookie of our own, to remember your cookie
            choice. We do not run analytics, session recording, advertising or social media tracking
            tags on this site. Our donation form is provided by Donorbox, which sets its own cookies
            when you use it (see section 3.2).
          </p>

          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Types of Cookies We Use</strong>
              </h2>
            </li>
          </ol>

          {/* 3.1 Necessary Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>3.1 Necessary Cookies (Always Active)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This cookie stores your answer to our cookie notice so we do not ask you again on every
            page. It does not store any personally identifiable information.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                  <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                  <th className="text-left py-2 text-[#333]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-[#666]">cookie-consent</td>
                  <td className="py-2 pr-4 text-[#666]">Stores your cookie preferences</td>
                  <td className="py-2 text-[#666]">12 months</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3.2 Third-party cookies: Donorbox */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>3.2 Donation Form Cookies (Third Party)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Our Donate page embeds a donation form from Donorbox. The form loads only on that page.
            Donorbox, and the payment processors it uses to take your gift, set their own cookies
            inside the form to process the payment securely and prevent fraud. We do not control
            these cookies; they are covered by each provider&apos;s own policy.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Service</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Privacy Policy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">Donorbox</td>
                    <td className="py-2 pr-4 text-[#666]">Donation form</td>
                    <td className="py-2 text-[#666]">
                      <a
                        href="https://donorbox.org/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        donorbox.org/privacy
                      </a>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">Stripe</td>
                    <td className="py-2 pr-4 text-[#666]">Card payments inside the form</td>
                    <td className="py-2 text-[#666]">
                      <a
                        href="https://stripe.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        stripe.com/privacy
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">PayPal</td>
                    <td className="py-2 pr-4 text-[#666]">PayPal payments inside the form</td>
                    <td className="py-2 text-[#666]">
                      <a
                        href="https://www.paypal.com/us/legalhub/privacy-full"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        paypal.com privacy statement
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Links to our Facebook page are ordinary links. Facebook sets no cookies through our site
            unless you follow a link to facebook.com.
          </p>

          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How to Manage Cookies</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Most web browsers let you view, block and delete cookies in their settings, including
            blocking third-party cookies or deleting all cookies when you close the browser. If you
            block the cookies Donorbox and its payment processors need, the donation form may not
            work.
          </p>

          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Do Not Track and Global Privacy Control</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We do not sell or share your personal information for advertising, and this site runs no
            advertising or analytics tags, so there is nothing for a Do Not Track or Global Privacy
            Control signal to switch off on our pages.
          </p>

          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Updates to This Cookie Policy</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We may update this Cookie Policy from time to time to reflect changes in our practices
            or for other operational, legal, or regulatory reasons. Please review this policy
            periodically for changes.
          </p>

          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you have questions about our use of cookies, please contact us:
          </p>
          <ContactDetails />

          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>More Information</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            For more information about how we handle your personal data, please see our{' '}
            <Link href="/privacy-policy" className="text-blue-600 underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
