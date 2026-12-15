import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function TermsandCondition() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-24">
        <div className="relative w-full py-8 overflow-hidden bg-gradient-to-r from-teal-500 via-teal-600 to-coral-500">
          <h1 className="relative z-10 text-4xl sm:text-5xl font-bold text-white text-center">
            Terms and Conditions
          </h1>

          {/* Decorative shapes */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-12 -right-12 w-56 h-56 bg-white/10 rounded-full" />

          <div className="absolute top-2 left-1/3 w-3 h-3 bg-white/30 rounded-full" />
          <div className="absolute bottom-2 right-1/4 w-2 h-2 bg-white/30 rounded-full" />
        </div>

        <main className="max-w-4xl mx-auto px-6 py-6 sm:px-8 lg:px-12 mt-8">
          {/* Breadcrumbs */}

          {/* Title Section – Full Width */}

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <ul className="space-y-3 text-sm">
              <li className="font-bold">TAK SFS Private Limited</li>
              <li>
                Website:
                <a
                  href="https://www.taksfs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal"
                >
                  <span className="font-bold">www.taksfs.com</span>
                </a>
              </li>
              <li>
                Product:
                <span className="font-bold">
                  TAK Assure – Digital Food Safety Compliance Platform
                </span>
              </li>
              <li>
                Last Updated:
                <span className="font-bold">10 March 2026</span>
              </li>
            </ul>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                1. Introduction
              </h2>
              <p className="mb-3 text-sm">
                These Terms and Conditions (“Terms”) govern the access and use
                of the website operated by TAK SFS Private Limited and the TAK
                Assure mobile application (collectively referred to as the
                “Platform”). By accessing, browsing, registering, or using the
                services provided through the TAK Assure platform, you (“User”,
                “Business”, or “Customer”) agree to be legally bound by these
                Terms.
              </p>
              <p className="mb-3 text-sm">
                TAK Assure is a digital compliance management platform developed
                by TAK SFS Private Limited to assist food businesses in
                organizing regulatory documentation, tracking compliance
                obligations, maintaining audit readiness, and receiving expert
                guidance related to food safety regulations in India.
              </p>
              <p className="mb-4 text-sm">
                These Terms apply to all users including food businesses,
                consultants, service providers, visitors to the website, and any
                individuals accessing the platform or its services. If you do
                not agree with these Terms, you should discontinue use of the
                website and the TAK Assure application immediately.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Definitions
              </h2>
              <p className="text-sm mb-3">
                For the purpose of these Terms and Conditions:
              </p>
              <p className="text-sm mb-3">
                “Company” refers to TAK SFS Private Limited.
              </p>
              <p className="text-sm mb-3">
                “Platform” refers to the TAK Assure mobile application, the TAK
                SFS website, and any digital systems operated by the company.
              </p>
              <p className="text-sm mb-3">
                “User” refers to any individual, organization, or business
                entity accessing or using the platform.
              </p>
              <p className="text-sm mb-3">
                “TAK Safe” refers to the secure digital document storage system
                within the TAK Assure platform.
              </p>
              <p className="text-sm mb-3">
                “TAK Score” refers to the compliance reliability score generated
                by the platform based on uploaded documentation, regulatory
                compliance patterns, and expert review mechanisms.
              </p>
              <p className="text-sm mb-4">
                “Services” refers to compliance tracking, document storage,
                consultancy, regulatory guidance, training, audit support, and
                other services provided through the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Acceptance of Terms
              </h2>
              <p className="text-sm mb-3">
                By creating an account, uploading documents, or using the TAK
                Assure platform, users confirm that they have read, understood,
                and agreed to comply with these Terms and Conditions as well as
                the Privacy Policy.
              </p>
              <p className="text-sm mb-3">
                Users further confirm that they are legally authorized to
                represent the business or organization for which the account is
                created.
              </p>
              <p className="text-sm mb-4">
                TAK SFS reserves the right to update or modify these Terms at
                any time. Continued use of the platform after such updates
                constitutes acceptance of the revised Terms.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Platform Services
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure provides digital tools designed to assist food
                businesses with regulatory compliance management. Services
                available on the platform may include document storage,
                compliance tracking, automated expiry alerts, compliance
                dashboards, expert review of documentation, consultancy
                services, and digital training resources.
              </p>
              <p className="mb-3 text-sm">
                The platform also provides the TAK Score system, which offers an
                analytical indication of a business’s compliance readiness based
                on available documentation and observed compliance patterns.
              </p>
              <p className="mb-4 text-sm">
                The services provided through the platform are intended to
                support businesses in organizing compliance activities but do
                not replace regulatory inspections, government approvals, or
                statutory obligations imposed by authorities such as the Food
                Safety and Standards Authority of India (FSSAI).
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. User Responsibilities
              </h2>
              <p className="mb-3 text-sm">
                Users are responsible for ensuring that all information and
                documents uploaded to the platform are accurate, valid, and
                legally obtained. Users must ensure that the documents they
                upload belong to their organization or that they have proper
                authorization to upload them.
              </p>
              <p className="mb-3 text-sm">
                Users agree not to upload false, misleading, illegal, or
                fraudulent information. The company reserves the right to
                suspend accounts if misuse or fraudulent activity is detected.
              </p>
              <p className="mb-3 text-sm">
                {" "}
                Users are responsible for maintaining the confidentiality of
                their login credentials and for restricting access to their
                account. Any activity conducted through the user account will be
                considered the responsibility of the account holder.
              </p>

              <p className="mb-4 text-sm">
                Users must also comply with all applicable laws, regulations,
                and regulatory requirements related to food safety and business
                operations.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Document Storage and TAK Safe
              </h2>
              <p className="mb-3 text-sm">
                The TAK Safe feature allows users to store and organize
                compliance documents digitally. Documents uploaded into the
                platform remain the property of the user or the organization
                that uploads them.
              </p>
              <p className="mb-3 text-sm">
                TAK SFS provides secure storage infrastructure and
                organizational tools but does not assume ownership or legal
                responsibility for the accuracy, authenticity, or regulatory
                validity of documents uploaded by users.
              </p>
              <p className="mb-4 text-sm">
                Users are responsible for maintaining backups of critical
                regulatory documents where required.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. TAK Score Disclaimer
              </h2>
              <p className="mb-3 text-sm">
                TAK Score is a proprietary analytical tool designed to reflect
                the compliance readiness and documentation status of a business.
                The score is generated using factors such as document validity,
                compliance consistency, renewal timelines, audit readiness
                indicators, and expert review assessments.
              </p>
              <p className="mb-3 text-sm">
                TAK Score is provided for informational and trust-building
                purposes only. It does not represent certification, legal
                approval, regulatory endorsement, or official inspection
                results.
              </p>
              <p className="mb-3 text-sm">
                Regulatory authorities including the Food Safety and Standards
                Authority of India (FSSAI) conduct independent inspections and
                enforcement actions that are separate from the TAK Score system.
              </p>
              <p className="mb-4 text-sm">
                TAK SFS shall not be held liable for regulatory penalties,
                inspection outcomes, or business decisions made solely on the
                basis of TAK Score.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Expert Review and Consultancy Services
              </h2>
              <p className="mb-3 text-sm">
                The platform may offer expert review services and consultancy
                support related to food safety compliance. Such guidance is
                provided based on available documentation and regulatory
                understanding at the time of review.
              </p>

              <p className="mb-4 text-sm">
                While the company strives to provide accurate guidance,
                compliance responsibility ultimately remains with the user and
                their organization. Users must ensure that their operations
                comply with applicable laws, regulations, and regulatory updates
                issued by competent authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Payments and Service Charges
              </h2>
              <p className="mb-3 text-sm">
                Certain services offered through the platform may be provided on
                a paid basis, including consultancy services, training sessions,
                licensing assistance, audit support, or specialized compliance
                services.
              </p>
              <p className="mb-3 text-sm">
                All fees, charges, and payment terms will be communicated
                clearly before the service is provided. Payment processing may
                be facilitated through authorized payment gateway providers.
              </p>
              <p className="mb-4 text-sm">
                Users agree to pay all applicable fees associated with the
                services they request through the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Intellectual Property Rights
              </h2>
              <p className="mb-3 text-sm">
                All content available on the TAK SFS website and the TAK Assure
                platform, including but not limited to logos, branding, software
                architecture, text, graphics, user interface designs,
                algorithms, and compliance systems, are the intellectual
                property of TAK SFS Private Limited unless otherwise stated.
              </p>
              <p className="mb-3 text-sm">
                Users may not copy, reproduce, distribute, modify, reverse
                engineer, or commercially exploit any part of the platform
                without prior written permission from the company.
              </p>
              <p className="mb-4 text-sm">
                The TAK Assure brand name, TAK Safe, and TAK Score systems are
                proprietary assets of TAK SFS Private Limited.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Platform Availability
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS strives to maintain reliable and continuous access to
                the platform. However, the company does not guarantee
                uninterrupted availability due to factors such as system
                maintenance, technical issues, software updates, or
                circumstances beyond reasonable control.
              </p>

              <p className="mb-4 text-sm">
                The company reserves the right to modify, suspend, or
                discontinue any part of the platform temporarily or permanently.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                12. Limitation of Liability
              </h2>
              <p className="mb-3 text-sm">
                To the maximum extent permitted by law, TAK SFS Private Limited
                shall not be liable for any direct, indirect, incidental,
                consequential, or financial damages resulting from the use or
                inability to use the platform.
              </p>
              <p className="mb-3 text-sm">
                This includes but is not limited to losses related to regulatory
                penalties, inspection outcomes, business interruptions, lost
                revenue, or compliance failures.
              </p>
              <p className="mb-4 text-sm">
                The platform is designed to assist businesses with compliance
                management but does not replace legal advice, government
                approvals, or regulatory inspections.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                13. Account Suspension or Termination
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS reserves the right to suspend or terminate user accounts
                under the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Violation of these Terms and Conditions</li>
                <li>Uploading fraudulent or illegal documents</li>
                <li>Misuse of the platform</li>
                <li>Attempted unauthorized access or security breach</li>
                <li>
                  LActivities that harm the integrity or reputation of the
                  platform
                </li>
              </ul>
              <p className="mb-4 text-sm">
                Users may also request account termination by contacting the
                company through the provided contact channels.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                14. Third-Party Services
              </h2>
              <p className="mb-3 text-sm">
                The platform may connect users with third-party service
                providers such as laboratories, training providers,
                certification bodies, consultants, or regulatory service
                providers.
              </p>
              <p className="mb-3 text-sm">
                These services are operated independently, and TAK SFS does not
                assume responsibility for the performance, quality, or
                contractual obligations of such third-party providers.
              </p>{" "}
              <p className="mb-4 text-sm">
                Users are encouraged to conduct independent due diligence before
                engaging with third-party services.
              </p>
            </section>{" "}
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                15. Governing Law and Jurisdiction
              </h2>
              <p className="mb-3 text-sm">
                These Terms and Conditions shall be governed by and interpreted
                in accordance with the laws of India.
              </p>
              <p className="mb-4 text-sm">
                Any disputes arising from the use of the TAK Assure platform or
                related services shall be subject to the jurisdiction of
                competent courts located in Tamil Nadu, India.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                16. Updates to Terms and Conditions
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS Private Limited reserves the right to update these Terms
                and Conditions at any time. Updates may be made to reflect legal
                requirements, service improvements, or platform changes.
              </p>
              <p className="mb-4 text-sm">
                Revised Terms will be published on the website and within the
                mobile application. Continued use of the platform after such
                updates will be considered acceptance of the revised Terms.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                17. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For questions regarding these Terms and Conditions, users may
                contact:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li className="font-bold">TAK SFS Private Limited</li>
                <li>Email: connect@taksfs.com</li>
                <li>Phone: +91 9385811239</li>
                <li>Location: Tamil Nadu, India</li>
              </ul>
            </section>{" "}
            <div className="my-8 border-t border-gray-300"></div>
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-700">
              <div>
                © {new Date().getFullYear()} TAK SFS Private Limited. All rights
                reserved.
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default TermsandCondition;
