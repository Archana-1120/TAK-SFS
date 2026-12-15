import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function AppTermsandCondition() {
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
            TAK Assure Mobile App – Terms and Conditions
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
            {" "}
            <h1 className="text-xl sm:text-xl font-bold  ">
              TAK Assure Mobile App – Terms and Conditions (User Agreement
              Before Registration)
            </h1>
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
                Welcome to <span className="font-bold">TAK Assure,</span> a
                digital food safety compliance management platform developed and
                operated by{" "}
                <span className="font-bold">TAK SFS Private Limited</span> (“TAK
                SFS”, “Company”, “we”, “our”, or “us”).
              </p>
              <p className="mb-3 text-sm">
                These Terms and Conditions (“Terms”) govern the use of the{" "}
                <span className="font-bold">
                  TAK Assure mobile application,
                </span>{" "}
                its features, services, and all related digital systems operated
                by TAK SFS.
              </p>
              <p className="mb-3 text-sm">
                TAK Assure is designed to assist food businesses in organizing
                regulatory documentation, tracking compliance requirements,
                maintaining audit readiness, and accessing professional guidance
                related to food safety regulations.
              </p>
              <p className="mb-3 text-sm">
                Before creating an account or using the TAK Assure mobile
                application, users must read and accept these Terms and
                Conditions. By registering, accessing, or using the application,
                you agree to be legally bound by this agreement, the Privacy
                Policy, and all related platform policies.
              </p>
              <p className="mb-3 text-sm">
                If you do not agree with these Terms, you must not register or
                use the application.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Definitions
              </h2>
              <p className="text-sm mb-3">For the purpose of these Terms :</p>
              <p className="text-sm mb-3">
                <span className="font-bold">“Company”</span> refers to TAK SFS
                Private Limited.
              </p>
              <p className="text-sm mb-3">
                <span className="font-bold">“Platform”</span> refers to the TAK
                Assure mobile application and associated digital systems.
              </p>
              <p className="text-sm mb-3">
                <span className="font-bold">“User”</span> refers to any
                individual or organization registering on the TAK Assure
                platform.
              </p>
              <p className="text-sm mb-3">
                <span className="font-bold">
                  “Food Business Operator (FBO)”
                </span>{" "}
                refers to businesses operating within the food sector using the
                platform to manage compliance documentation.
              </p>
              <p className="text-sm mb-3">
                <span className="font-bold">“TAK Safe”</span> refers to the
                secure digital document storage system available within the
                application.
              </p>
              <p className="text-sm mb-3">
                <span className="font-bold">“TAK Score”</span> refers to the
                proprietary compliance readiness indicator generated by the
                platform based on uploaded documentation and compliance
                patterns.
              </p>
              <p className="text-sm mb-4">
                <span className="font-bold">“Services”</span> refer to digital
                compliance management tools, consultancy support, document
                storage, compliance tracking, training resources, and related
                services offered through the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Eligibility for Registration
              </h2>
              <p className="text-sm mb-3">
                To register and use the TAK Assure application, users must:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Be at least 18 years of age</li>
                <li>
                  Be legally authorized to represent the business or
                  organization registering on the platform
                </li>
                <li>
                  Provide accurate and complete information during account
                  registration
                </li>
              </ul>
              <p className="text-sm mb-4">
                Users are responsible for ensuring that the details provided
                during registration are accurate and updated whenever necessary.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Nature of the Platform
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure is a{" "}
                <span className="font-bold">
                  compliance management and documentation support platform{" "}
                </span>
                designed to assist businesses in organizing food safety
                compliance records.
              </p>
              <p className="mb-3 text-sm">
                The platform provides tools including:
              </p>{" "}
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Secure document storage through TAK Safe</li>
                <li>Compliance dashboards</li>
                <li>Document expiry alerts</li>
                <li>Expert document review</li>
                <li>Compliance tracking tools</li>
                <li>Training and consultancy support</li>
                <li>TAK Score compliance insights</li>
              </ul>
              <p className="mb-4 text-sm">
                These tools are intended to support businesses in managing
                compliance activities but do not replace regulatory inspections,
                legal obligations, or statutory approvals.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. Regulatory Non-Affiliation
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure and TAK SFS Private Limited operate as an
                <span className="font-bold">
                  {" "}
                  independent technology and consultancy service provider.
                </span>
              </p>
              <p className="mb-3 text-sm">
                The company is{" "}
                <span className="font-bold">
                  not affiliated with, endorsed by, operated by, or officially
                  connected to any government authority,
                </span>{" "}
                including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Food Safety and Standards Authority of India (FSSAI)</li>
                <li>Ministry of Health and Family Welfare</li>
                <li>Government of India</li>
                <li>State Food Safety Departments</li>
              </ul>
              <p className="mb-4 text-sm">
                All regulatory approvals, licensing decisions, inspections, and
                enforcement actions are conducted exclusively by the relevant
                government authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. User Responsibilities
              </h2>
              <p className="mb-3 text-sm">
                Users are responsible for ensuring that all information and
                documents uploaded to the platform are accurate, authentic, and
                legally valid.
              </p>
              <p className="mb-3 text-sm">Users agree not to:</p>{" "}
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Upload fraudulent, misleading, or illegal documents</li>
                <li>Misrepresent regulatory approvals or certifications</li>
                <li>Use the platform for unlawful purposes</li>
                <li>
                  Attempt unauthorized access to the platform or other user
                  accounts
                </li>
                <li>Disrupt platform functionality or security systems</li>
              </ul>
              <p className="mb-4 text-sm">
                Users are responsible for maintaining the confidentiality of
                their login credentials. Any activity performed through a
                registered account will be considered the responsibility of the
                account holder.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Document Storage (TAK Safe)
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure provides a secure digital document storage feature
                known as TAK Safe, which allows users to upload, store, and
                organize compliance-related documents required for food safety
                operations and regulatory inspections.
              </p>
              <p className="mb-3 text-sm">
                The platform enables businesses to maintain important compliance
                records in a centralized digital location for easy access,
                monitoring, and audit readiness.
              </p>
              <p className="mb-3 text-sm">
                Documents that may be stored within TAK Safe include, but are
                not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>FSSAI licenses and registrations</li>
                <li>Laboratory test reports (food and water)</li>
                <li>Pest control agreements and service records</li>
                <li>Approved vendor or supplier records</li>
                <li>Employee training certificates (including FoSTaC)</li>
                <li>Calibration reports for monitoring instruments</li>
                <li>Employee medical fitness certificates</li>
                <li>Internal and external audit reports</li>
                <li>
                  Standard operating procedures (SOPs) and compliance records
                </li>
                <li>Product specifications and labeling documents</li>
                <li>
                  Any other regulatory or operational documents required for
                  food safety compliance
                </li>
              </ul>
              <p className="mb-4 text-sm">
                All documents uploaded to TAK Safe remain the property of the
                user or the organization that uploads them. TAK SFS Private
                Limited provides digital storage and document management
                services through the platform but does not claim ownership of
                any documents stored by users. These documents are stored solely
                for the purpose of compliance management and platform
                functionality.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Document Verification and Expert Review
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure may provide document review and compliance guidance
                based on uploaded information. Such reviews are performed to
                assist businesses in identifying potential compliance gaps.
              </p>

              <p className="mb-4 text-sm">
                However, TAK SFS does{" "}
                <span className="font-bold">
                  not independently guarantee the authenticity, legal validity,
                  or regulatory acceptance of documents uploaded by users.
                </span>{" "}
                Users remain responsible for ensuring the accuracy and validity
                of all documents submitted.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. TAK Score System
              </h2>
              <p className="mb-3 text-sm">
                The TAK Assure platform may generate a{" "}
                <span className="font-bold">TAK Score,</span> which is a
                proprietary indicator reflecting compliance readiness based on
                documentation, compliance discipline, renewal timelines, and
                related factors.
              </p>
              <p className="mb-3 text-sm">
                TAK Score is intended to provide businesses with an internal
                compliance awareness tool and a general indication of
                documentation reliability.
              </p>
              <p className="mb-4 text-sm">
                TAK Score does{" "}
                <span className="font-bold">
                  not constitute certification, regulatory approval, or
                  government endorsement
                </span>
                . Inspection outcomes and regulatory compliance decisions remain
                solely within the authority of government agencies.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Data Storage and Retention
              </h2>
              <p className="mb-3 text-sm">
                User information and uploaded documents may be stored securely
                within the platform while the user account remains active.
              </p>
              <p className="mb-3 text-sm">
                Data may be retained to support compliance management services,
                system functionality, and operational security. Users may
                request deletion of their account and associated data through
                official support channels.
              </p>
              <p className="mb-4 text-sm">
                Certain information may be retained for limited periods where
                necessary to comply with legal obligations, resolve disputes, or
                maintain platform security.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Privacy and Data Protection
              </h2>
              <p className="mb-3 text-sm">
                User data is processed in accordance with the TAK Assure{" "}
                <span className="font-bold">Privacy Policy </span>and applicable
                data protection laws including the{" "}
                <span className="font-bold">
                  Digital Personal Data Protection Act 2023.
                </span>
              </p>

              <p className="mb-4 text-sm">
                The platform implements reasonable security measures to protect
                stored information, including secure cloud infrastructure and
                access control mechanisms.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                12. Payments and Paid Services
              </h2>
              <p className="mb-3 text-sm">
                Certain services available through the platform may be offered
                on a paid basis. These may include consultancy services,
                licensing assistance, audits, training programs, and other
                professional support services.
              </p>
              <p className="mb-3 text-sm">
                Users agree to pay applicable fees before receiving such
                services. Payments may be processed through authorized payment
                gateways.
              </p>
              <p className="mb-4 text-sm">
                Refunds or cancellations will be governed by the{" "}
                <span className="font-bold">
                  Refund and Cancellation Policy{" "}
                </span>
                published on the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                13. Third-Party Services
              </h2>
              <p className="mb-3 text-sm">
                The platform may connect users with third-party service
                providers such as laboratories, consultants, trainers,
                certification bodies, or regulatory service providers.
              </p>
              <p className="mb-3 text-sm">
                These services operate independently. TAK SFS does not control
                or guarantee the performance, accuracy, or outcomes of
                third-party services.
              </p>
              <p className="mb-4 text-sm">
                Users are encouraged to conduct their own due diligence before
                engaging with external service providers.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                14. Intellectual Property Rights
              </h2>
              <p className="mb-3 text-sm">
                All platform content including the TAK Assure brand, software
                architecture, user interface design, algorithms, compliance
                systems, TAK Safe infrastructure, and TAK Score methodology are
                the intellectual property of TAK SFS Private Limited.
              </p>
              <p className="mb-4 text-sm">
                Users may not copy, distribute, reverse engineer, or
                commercially exploit any part of the platform without written
                permission from the company.
              </p>{" "}
            </section>{" "}
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                15. Limitation of Liability
              </h2>
              <p className="mb-3 text-sm">
                To the maximum extent permitted by law, TAK SFS Private Limited
                shall not be liable for any direct or indirect losses arising
                from the use of the TAK Assure platform.
              </p>{" "}
              <p className="mb-3 text-sm">
                This includes losses related to regulatory penalties, inspection
                outcomes, business interruptions, delayed approvals, or
                compliance failures.
              </p>
              <p className="mb-4 text-sm">
                The platform is intended as a compliance management tool and
                does not replace professional legal advice or government
                regulatory processes.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                16. Suspension or Termination of Accounts
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS reserves the right to suspend or terminate user accounts
                in cases including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Violation of these Terms and Conditions</li>
                <li>Uploading fraudulent or illegal documents</li>
                <li>Misuse of the platform</li>
                <li>Attempted security breaches</li>
                <li>Activities that harm the integrity of the platform</li>
              </ul>
              <p className="mb-4 text-sm">
                Users may also request account termination by contacting the
                company through official support channels.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                17. Updates to Terms
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS may update these Terms and Conditions periodically to
                reflect legal updates, service improvements, or platform
                changes.
              </p>

              <p className="mb-4 text-sm">
                Updated versions will be published within the application or on
                the official website. Continued use of the platform after
                updates indicates acceptance of the revised Terms.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                18. Governing Law and Jurisdiction
              </h2>
              <p className="mb-3 text-sm">
                These Terms shall be governed by the laws of India
              </p>

              <p className="mb-4 text-sm">
                Any disputes arising from the use of the TAK Assure platform
                shall be subject to the jurisdiction of the competent courts in
                <span className="font-bold"> Tamil Nadu, India.</span>
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                19. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For any questions regarding these Terms and Conditions, users
                may contact:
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

export default AppTermsandCondition;
