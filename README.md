# Valley Medicare Group
Static, responsive site for Jess Rambaran / Valley Medicare Group, LLC. GitHub Pages publishes the main branch from the repository root.

## Pages
- index.html — branded home and Medicare coverage overview
- contact.html — embedded Jotform agency intake and support contact
- privacy-policy.html — information collection, privacy and mobile consent
- sms-terms.html — SMS terms and conditions
- help.html — help and opt-out support

## Intake and SMS registration
The agency's Jotform is https://form.jotform.com/263631121397152. It retains four optional, initially unchecked communication and policy checkboxes. Form submission and SMS consent must be distinct: the agency must record affirmative SMS selection and not text someone solely because a form was submitted or call consent was selected. Confirm the Jotform consent copy matches the published policies, the actual registered use case, and applicable Medicare/insurance marketing requirements before submitting to RingCentral. The policies describe account notifications, customer care, and permitted marketing messaging. The site includes optional consent, opt-out/help instructions, frequency and rates, mobile-data safeguards, and linked policies. See [RingCentral's SMS registration guidance](https://support.ringcentral.com/sms-registration.html). 

Business details and brand palette taken from the existing agency website, https://valleymedicaregroup.com/. The intake form is hosted by Jotform; verify the submission notification destination and consent records in the agency's Jotform account. No test submission has been sent and approval is not guaranteed.

## Cloudflare Pages deployment

The GitHub Pages preview can continue serving from the repository root. For production, connect **ToddRoeller/rambaran** to a new Cloudflare Pages project using these settings:

| Setting | Value |
| --- | --- |
| Production branch | main |
| Framework preset | None |
| Root directory | Repository root (leave blank) |
| Build command | `node build-cloudflare.mjs` |
| Build output directory | `dist` |
| Environment variables | None required |

The build produces only public website files, adds canonical URLs, uses Cloudflare's extensionless routes, generates sitemap and robots.txt, adds a branded 404 page and baseline security headers. It does not change the existing GitHub Pages preview URLs. Deploy to the generated pages.dev hostname first and check the five pages and embedded Jotform.

### Domain cutover

1. Confirm `valleymedicaregroup.win` is registered and active as a Cloudflare DNS zone in the same account as the Pages project. Preserve any existing mail-related records; do not touch valleymedicaregroup.com.
2. In the Pages project, choose Custom domains → Set up a custom domain → valleymedicaregroup.win. Follow the DNS confirmation and wait for the domain and TLS certificate to become active. Add www.valleymedicaregroup.win only if desired, and redirect it to the apex via a Cloudflare redirect rule.
3. Check HTTPS and the production URLs below. Cloudflare also redirects .html paths to their extensionless equivalents.
   - https://valleymedicaregroup.win/
   - https://valleymedicaregroup.win/contact
   - https://valleymedicaregroup.win/privacy-policy
   - https://valleymedicaregroup.win/sms-terms
   - https://valleymedicaregroup.win/help
4. **After** production HTTPS is live, edit the Jotform introductory consent paragraph links to the production privacy policy and SMS terms URLs above. Verify that both links open correctly, that all four checkboxes remain optional and initially unchecked, and that the two communication methods remain separate. If Jotform domain restrictions are configured, authorize the new domain.
5. Confirm an authorized test submission reaches the correct agency recipient and records unchecked/checked consent correctly, using synthetic test data and no outbound SMS or calls. Verify the agency's handling of opt-outs, SMS consent records, and marketing restrictions before registering.
6. Submit the final production domain and working opt-in URLs to RingCentral only after verification. Keep the GitHub preview available until the cutover is confirmed.

Official Cloudflare instructions: [Static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Headers](https://developers.cloudflare.com/pages/configuration/headers/).
