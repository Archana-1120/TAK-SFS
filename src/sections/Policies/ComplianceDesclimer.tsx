import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function ComplianceDesclaimer() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-24">
        <div className="relative w-full py-8 overflow-hidden bg-gradient-to-r from-teal-500 via-teal-600 to-coral-500">
          <h1 className="relative z-10 text-3xl sm:text-4xl font-bold text-white text-center">
            Compliance Disclaimer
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
                1. Purpose of this Disclaimer
              </h2>
              <p className="mb-3 text-sm">
                This Compliance Disclaimer is intended to clarify the scope,
                limitations, and nature of the compliance support services
                provided by{" "}
                <span className="font-bold">TAK SFS Private Limited</span>{" "}
                through the{" "}
                <span className="font-bold">TAK Assure platform,</span>{" "}
                consultancy services, training programs, documentation support,
                and related professional services.
              </p>
              <p className="mb-3 text-sm">
                TAK Assure is designed as a{" "}
                <span className="font-bold">
                  digital compliance management and support platform
                </span>{" "}
                to assist food businesses in organizing regulatory
                documentation, tracking compliance requirements, receiving
                expert guidance, and maintaining readiness for inspections. The
                platform aims to simplify compliance processes and support
                businesses in managing regulatory responsibilities more
                efficiently.
              </p>
              <p className="mb-4 text-sm">
                However, users must understand that TAK Assure is{" "}
                <span className="font-bold">
                  not a regulatory authority, certification body, or government
                  agency,
                </span>
                and the services provided do not replace statutory approvals,
                inspections, or enforcement actions carried out by competent
                authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. No Regulatory Authority Status
              </h2>
              <p className="text-sm mb-3">
                TAK SFS Private Limited is an independent compliance consultancy
                and technology service provider. The company does{" "}
                <span className="font-bold">
                  not represent, act on behalf of, or operate under the
                  authority of any government regulatory body,
                </span>{" "}
                including but not limited to the{" "}
                <span className="font-bold">
                  Food Safety and Standards Authority of India (FSSAI).
                </span>
              </p>

              <p className="text-sm mb-4">
                Any services provided through TAK Assure—including compliance
                guidance, document review, audit readiness support, or
                training—are intended solely to assist businesses in
                understanding and managing regulatory obligations. Final
                decisions regarding licensing, approvals, inspections, and
                enforcement remain exclusively with the relevant regulatory
                authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. No Guarantee of Regulatory Approval
              </h2>
              <p className="text-sm mb-3">
                While TAK SFS strives to provide accurate guidance and
                professional support based on applicable regulations and
                industry practices, the company{" "}
                <span className="font-bold">
                  does not guarantee regulatory approval, license issuance, or
                  inspection outcomes.
                </span>
              </p>

              <p className="text-sm mb-3">
                Compliance outcomes may depend on multiple factors including
                operational conditions, documentation accuracy, regulatory
                interpretation, and inspection findings by competent
                authorities. Therefore, the use of TAK Assure services should
                not be interpreted as a guarantee that a business will receive
                regulatory approval or pass inspections conducted by government
                agencies.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. TAK Score Disclaimer
              </h2>
              <p className="mb-3 text-sm">
                The <span className="font-bold">TAK Score</span> is a
                proprietary compliance reliability indicator developed by TAK
                SFS to help businesses assess and demonstrate their
                documentation readiness and compliance discipline.
              </p>
              <p className="mb-3 text-sm">
                TAK Score is calculated using factors such as document validity,
                renewal timelines, compliance practices, audit observations, and
                expert reviews where applicable. The score is designed to
                provide a general indication of compliance preparedness.
              </p>

              <p className="mb-3 text-sm">
                TAK Score does{" "}
                <span className="font-bold">
                  not constitute certification, legal approval, regulatory
                  endorsement, or government recognition.
                </span>{" "}
                Regulatory authorities including FSSAI conduct independent
                inspections and enforcement activities that are not influenced
                by or associated with TAK Score.
              </p>

              <p className="mb-4 text-sm">
                Users should not rely solely on TAK Score when making regulatory
                or business decisions.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. Document Review and Expert Guidance
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure may provide document review services and expert
                guidance related to regulatory requirements and food safety
                compliance. Such reviews are conducted based on the documents
                submitted by users and the regulatory information available at
                the time of review.
              </p>
              <p className="mb-3 text-sm">
                TAK SFS does not independently verify the authenticity or legal
                validity of documents uploaded by users unless explicitly stated
                as part of a separate verification service. Users are solely
                responsible for ensuring that all documents submitted through
                the platform are genuine, valid, and compliant with applicable
                regulations.
              </p>
              <p className="mb-4 text-sm">
                The company shall not be responsible for errors, omissions, or
                inaccuracies contained in documents uploaded by users.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Responsibility of the Business Operator
              </h2>
              <p className="mb-3 text-sm">
                The ultimate responsibility for regulatory compliance rests with
                the{" "}
                <span className="font-bold">food business operator (FBO)</span>{" "}
                or organization using the TAK Assure platform. Businesses must
                ensure that their operations, facilities, documentation, and
                practices comply with all applicable food safety regulations,
                including but not limited to requirements issued by FSSAI and
                other competent authorities.
              </p>
              <p className="mb-4 text-sm">
                The platform provides tools and guidance to assist compliance
                management but does not replace internal compliance systems,
                professional legal advice, or statutory inspections.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Third-Party Services Disclaimer
              </h2>
              <p className="mb-3 text-sm">
                The TAK Assure platform may facilitate connections with
                third-party service providers such as food testing laboratories,
                certification bodies, training providers, consultants, or
                regulatory service partners.
              </p>

              <p className="mb-4 text-sm">
                These service providers operate independently, and TAK SFS does
                not control or guarantee the quality, performance, or outcomes
                of services provided by third parties. Users engaging with such
                service providers are encouraged to conduct their own evaluation
                and due diligence before proceeding with any services.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Limitation of Liability
              </h2>
              <p className="mb-3 text-sm">
                To the fullest extent permitted under applicable law, TAK SFS
                Private Limited shall not be liable for any direct, indirect,
                incidental, or consequential losses resulting from the use of
                the TAK Assure platform or related services.
              </p>
              <p className="mb-3 text-sm">
                This includes but is not limited to losses arising from
                regulatory penalties, inspection outcomes, business disruptions,
                delayed approvals, or financial impacts related to compliance
                issues.
              </p>{" "}
              <p className="mb-4 text-sm">
                The platform is designed as a{" "}
                <span className="font-bold">
                  support system to assist businesses in managing compliance
                  activities,
                </span>{" "}
                and users must exercise their own judgment and responsibility in
                regulatory matters.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Regulatory Changes
              </h2>
              <p className="mb-3 text-sm">
                Food safety regulations, government policies, and compliance
                requirements may change from time to time. While TAK SFS strives
                to keep the platform and guidance updated with current
                regulatory developments, the company does not guarantee that all
                information on the platform will always reflect the latest legal
                updates.
              </p>

              <p className="mb-4 text-sm">
                Users are encouraged to monitor official government
                notifications and regulatory announcements issued by relevant
                authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Acceptance of Disclaimer
              </h2>
              <p className="mb-3 text-sm">
                By using the TAK Assure platform, accessing services offered by
                TAK SFS, or relying on information provided through the
                platform, users acknowledge and accept the limitations described
                in this Compliance Disclaimer.
              </p>

              <p className="mb-4 text-sm">
                Users agree that the services provided are intended as
                professional assistance tools and that the responsibility for
                regulatory compliance remains with the user or their
                organization.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For questions regarding this Compliance Disclaimer or other
                legal policies, users may contact:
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

export default ComplianceDesclaimer;
