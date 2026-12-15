import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function DataRetention() {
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
            Data Retention, Deletion & Regulatory Non-Affiliation Policy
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
                TAK SFS Private Limited (“TAK SFS”, “Company”, “we”, “our”, or
                “us”) is committed to responsible management of user data and
                transparent communication regarding the nature of services
                provided through the{" "}
                <span className="font-bold">TAK Assure platform.</span>
              </p>
              <p className="mb-3 text-sm">
                This policy combines two important areas of compliance:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>
                  How data and documents stored within TAK Assure are retained
                  and deleted
                </li>
                <li>
                  Clarification that TAK Assure operates independently and is
                  <span className="font-bold">
                    not affiliated with any government regulatory authority
                  </span>
                </li>
              </ul>
              <p className="mb-3 text-sm">
                TAK Assure is designed to help food businesses organize
                compliance documentation, track regulatory requirements, and
                maintain audit readiness through a secure digital platform.
                While the system supports regulatory compliance management, it
                does not replace government regulatory functions.
              </p>
              <p className="mb-4 text-sm">
                This policy is intended to support compliance with applicable
                Indian laws including the Information Technology Act 2000,
                <span className="font-bold">
                  Information Technology Rules 2011, and the Digital Personal
                  Data Protection Act 2023 (DPDP Act).
                </span>
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Categories of Data Retained
              </h2>
              <p className="text-sm mb-3">
                The TAK Assure platform may retain different categories of
                information necessary to provide compliance management services.
              </p>
              <p className="text-sm mb-3">
                Personal information may include the user’s name, phone number,
                email address, designation, and login credentials. Business
                information may include the business name, address, nature of
                business, and regulatory license details.
              </p>
              <p className="text-sm mb-3">
                Users may also upload compliance-related documentation such as
                licenses, laboratory reports, pest control agreements, vendor
                approvals, employee training certificates, medical fitness
                certificates, calibration reports, and audit documentation.
                These documents may be stored within the
                <span className="font-bold">TAK Safe digital vault </span>
                to help businesses maintain organized compliance records.
              </p>
              <p className="text-sm mb-4">
                In addition, the platform may collect technical information such
                as system logs, security monitoring data, and platform activity
                records necessary for maintaining platform functionality and
                security.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Purpose of Data Retention
              </h2>
              <p className="text-sm mb-3">
                Data stored within TAK Assure is retained primarily to support
                the compliance management services offered by the platform. This
                includes enabling users to organize regulatory documentation,
                track license validity, receive expiry alerts, and maintain
                inspection readiness.
              </p>
              <p className="text-sm mb-3">
                Retention of documentation may also help businesses maintain
                historical compliance records, which may be useful for internal
                audits, regulatory preparation, and operational continuity.
              </p>
              <p className="text-sm mb-3">
                Data may also be retained where necessary to maintain system
                security, resolve disputes, enforce platform policies, or comply
                with legal obligations.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Data Retention Period
              </h2>
              <p className="mb-3 text-sm">
                User data and documents are generally retained for as long as
                the user maintains an active account on the TAK Assure platform.
                Documents stored in the TAK Safe digital vault will remain
                accessible while the account remains active.
              </p>
              <p className="mb-4 text-sm">
                If a user account becomes inactive or is closed, certain
                information may be retained for a limited duration for
                operational, security, or legal purposes. Such retention may be
                necessary to ensure system integrity, prevent fraudulent
                activity, or comply with applicable legal requirements.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. User-Initiated Data Deletion
              </h2>
              <p className="mb-3 text-sm">
                Users may request deletion of their personal information and
                account data in accordance with applicable data protection laws.
                Deletion requests may be submitted through official support
                channels such as email or platform support.
              </p>
              <p className="mb-3 text-sm">
                Upon receiving a verified deletion request, TAK SFS will
                initiate the deletion process within a reasonable timeframe.
                Certain information may be retained where required by law, for
                dispute resolution, or for legitimate security purposes.
              </p>
              <p className="mb-4 text-sm">
                Where the platform allows, users may also remove individual
                documents directly from their account.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Backup Systems and Security Logs
              </h2>
              <p className="mb-3 text-sm">
                To maintain reliability and protect against data loss, TAK SFS
                may maintain encrypted system backups and operational logs.
                These records are used for system recovery, cybersecurity
                monitoring, and technical troubleshooting.
              </p>
              <p className="mb-4 text-sm">
                Backup data and system logs are retained only for limited
                operational durations and are not used for commercial purposes.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Data Security Measures
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS implements reasonable technical and organizational
                safeguards to protect user data and compliance documents stored
                within the platform. Security measures may include encrypted
                storage infrastructure, controlled access permissions,
                authentication protocols, and monitoring systems designed to
                detect unauthorized access.
              </p>

              <p className="mb-4 text-sm">
                Access to stored data is restricted to authorized personnel who
                require such access to maintain or support the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Regulatory Non-Affiliation Statement
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS Private Limited and the TAK Assure platform operate as
                <span className="font-bold">
                  {" "}
                  independent technology and compliance consultancy services.
                  The company is not affiliated with, endorsed by, operated by,
                  or officially connected to any government authority.
                </span>
              </p>
              <p className="mb-3 text-sm">
                This includes but is not limited to:
              </p>{" "}
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Food Safety and Standards Authority of India (FSSAI)</li>
                <li>Ministry of Health and Family Welfare</li>
                <li>Government of India</li>
                <li>State Food Safety Departments</li>
                <li>Any licensing or regulatory authority</li>
              </ul>
              <p className="mb-4 text-sm">
                All regulatory authorities maintain independent processes for
                licensing, inspections, approvals, and enforcement.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Nature of Services Provided
              </h2>
              <p className="mb-3 text-sm">
                TAK Assure provides digital tools and professional support
                services intended to help businesses manage regulatory
                documentation and compliance activities. These services may
                include document storage, compliance monitoring, expiry alerts,
                expert guidance, audit preparation support, and training
                resources.
              </p>

              <p className="mb-4 text-sm">
                These services are designed to assist businesses in organizing
                compliance efforts but do not constitute government services or
                regulatory approvals.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Regulatory Decisions and Authority
              </h2>
              <p className="mb-3 text-sm">
                All decisions related to licensing, registration, inspection
                outcomes, approvals, suspensions, or regulatory enforcement are
                made solely by the relevant government authorities.
              </p>
              <p className="mb-3 text-sm">
                TAK SFS does not have authority to grant licenses, issue
                regulatory approvals, conduct official inspections, or certify
                regulatory compliance on behalf of any government body.
              </p>
              <p className="mb-4 text-sm">
                Businesses must complete official regulatory processes directly
                with the appropriate authorities.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Use of Regulatory References
              </h2>
              <p className="mb-3 text-sm">
                References to regulatory standards, food safety requirements, or
                government authorities within the TAK Assure platform are
                provided strictly for informational and guidance purposes.
              </p>

              <p className="mb-4 text-sm">
                Such references are intended to help users understand compliance
                requirements and organize documentation. These references should
                not be interpreted as official government communication or
                endorsement.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                12. User Responsibility
              </h2>
              <p className="mb-3 text-sm">
                Businesses using the TAK Assure platform remain fully
                responsible for complying with all applicable laws and
                regulations governing their operations. The platform provides
                tools to assist compliance management but does not replace
                internal compliance systems, regulatory obligations, or official
                inspections.
              </p>
              <p className="mb-4 text-sm">
                Users are responsible for ensuring that documents uploaded to
                the platform are accurate, authentic, and legally valid.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                13. Updates to this Policy
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS Private Limited may update this policy periodically to
                reflect legal requirements, technological changes, or updates to
                platform services. Revised versions will be published on the
                official website and within the TAK Assure platform.
              </p>
              <p className="mb-4 text-sm">
                Continued use of the platform after such updates indicates
                acceptance of the updated policy.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                14. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For questions regarding this policy or requests related to data
                retention or deletion, please contact:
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

export default DataRetention;
