import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function PrivacyPolicy() {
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
            Privacy Policy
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
                “us”) is committed to protecting the privacy, confidentiality,
                and security of the information entrusted to us by users of our
                website and the TAK Assure mobile application. This Privacy
                Policy explains how we collect, process, store, use, and protect
                personal information and business information obtained from
                users when they access the TAK SFS website, use the TAK Assure
                mobile application, interact with our compliance services, or
                communicate with our team.
              </p>
              <p className="mb-3 text-sm">
                TAK Assure is a digital compliance management platform designed
                specifically for the Indian food industry to assist businesses
                in organizing regulatory documentation, managing food safety
                compliance, tracking license validity, maintaining audit
                readiness, and improving trust through the TAK Score system.
                Because our services involve the handling of regulatory and
                business documentation, we recognize the importance of
                maintaining strong privacy protections.
              </p>
              <p className="mb-3 text-sm">
                This Privacy Policy is designed to comply with applicable Indian
                laws including the Information Technology Act, 2000, the
                Information Technology (Reasonable Security Practices and
                Procedures and Sensitive Personal Data or Information) Rules,
                2011, and the Digital Personal Data Protection Act, 2023. By
                using our website, services, or mobile application, you
                acknowledge that you have read, understood, and agreed to the
                practices described in this Privacy Policy.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Scope of this Policy
              </h2>
              <p className="text-sm mb-3">
                This Privacy Policy applies to all users who interact with TAK
                SFS through any of the following channels:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>The TAK SFS official website</li>
                <li>The TAK Assure mobile application</li>
                <li>
                  Compliance and consultancy services offered through TAK SFS
                </li>
                <li>
                  Communication through email, phone, or digital platforms
                </li>
                <li>
                  Document uploads and storage through the TAK Safe digital
                  vault
                </li>
                <li>TAK Score evaluation and compliance monitoring features</li>
              </ul>
              <p className="text-sm mb-4">
                This policy applies to both individual users and organizations
                using TAK Assure to manage food safety documentation and
                regulatory compliance.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Information We Collect
              </h2>
              <p className="text-sm mb-3">
                In order to provide compliance services effectively, we may
                collect different types of information from users. This
                information may include personal details, business information,
                compliance documents, and technical data generated through the
                use of our services.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3.1 Personal Information
              </h2>
              <p className="mb-3 text-sm">
                When users register or communicate with TAK SFS, we may collect
                personal information such as the user’s name, phone number,
                email address, job designation, and login credentials. This
                information allows us to create user accounts, provide support
                services, and communicate important updates regarding compliance
                obligations, services, or platform functionality.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3.2 Business and Regulatory Information
              </h2>
              <p className="mb-3 text-sm">
                Since TAK Assure is a compliance management platform designed
                for food businesses, we may collect details related to the
                user’s organization. These may include the business name,
                address, location, nature of food business, FSSAI license
                details, regulatory registration numbers, and operational
                information related to food safety compliance.
              </p>
              <p className="mt-4 text-sm">
                This information enables the platform to generate relevant
                compliance checklists, identify applicable regulations, and
                assist businesses in maintaining documentation in accordance
                with food safety standards.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3.3 Documents Uploaded by Users
              </h2>
              <p className="mb-3 text-sm">
                Users may upload documents into the TAK Safe digital vault for
                the purpose of regulatory compliance management. These documents
                may include but are not limited to FSSAI licenses, water test
                reports, food laboratory reports, pest control agreements,
                vendor approval documents, employee medical certificates,
                training certificates, calibration reports, audit reports, and
                other food safety related documentation.
              </p>
              <p className="mb-4 text-sm">
                These documents remain the property of the user or organization
                that uploads them. TAK SFS processes and stores them only to
                provide document organization, compliance monitoring, expiry
                alerts, and expert review services.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3.4 Technical and Usage Information
              </h2>
              <p className="mb-4 text-sm">
                When users interact with our website or mobile application,
                certain technical information may automatically be collected.
                This may include device type, operating system, IP address,
                browser type, access time, and general usage behaviour within
                the application. This information helps us understand how users
                interact with our platform so that we can improve performance,
                security, and usability
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Purpose of Data Collection
              </h2>
              <p className="mb-3 text-sm">
                The information collected through the TAK SFS website and TAK
                Assure application is used primarily to deliver compliance
                management services to food businesses. Specifically, the data
                may be used to create and manage user accounts, provide digital
                storage for compliance documents, generate expiry reminders for
                regulatory documents, support audit preparation, and enable
                expert review of uploaded documentation.
              </p>
              <p className="mb-3 text-sm">
                Data may also be used to calculate the TAK Score, which reflects
                the compliance consistency and documentation status of a
                business. Additionally, the information helps us provide
                consultancy services, communicate important regulatory alerts,
                and improve the overall functionality and reliability of the
                platform.
              </p>
              <p className="mb-4 text-sm">
                We may also use the information to analyze platform performance,
                enhance user experience, prevent fraudulent activities, and
                comply with applicable legal obligations.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. TAK Score and Data Processing
              </h2>
              <p className="mb-3 text-sm">
                TAK Score is a proprietary evaluation framework developed by TAK
                SFS to help food businesses demonstrate their compliance
                reliability. The score is generated using various parameters
                including document validity, consistency of compliance
                practices, audit records, renewal timelines, and overall
                regulatory readiness.
              </p>
              <p className="mb-4 text-sm">
                The TAK Score is intended to provide a general indication of
                compliance performance. It does not represent certification,
                government approval, or regulatory endorsement. The score is
                generated through automated analysis combined with expert review
                where applicable. Users should understand that regulatory
                authorities such as the Food Safety and Standards Authority of
                India (FSSAI) conduct independent inspections and enforcement
                activities that are separate from the TAK Score system.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Data Storage and Security
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS implements reasonable and industry-standard security
                measures to protect user information against unauthorized
                access, misuse, alteration, or disclosure. Documents uploaded
                through TAK Assure are stored within the TAK Safe digital vault,
                which uses secure cloud infrastructure and access control
                mechanisms.
              </p>
              <p className="mb-3 text-sm">
                Security safeguards may include encrypted storage systems,
                restricted access permissions, authentication protocols, and
                monitoring systems designed to detect unauthorized activity.
                Access to stored information is limited to authorized personnel
                who require such access for operational or support purposes.
              </p>
              <p className="mb-4 text-sm">
                While we strive to maintain high security standards, users
                should recognize that no electronic storage system or internet
                transmission is entirely secure. Users are responsible for
                safeguarding their login credentials and ensuring that account
                access is not shared with unauthorized individuals.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Sharing and Disclosure of Information
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS does not sell personal or business data to third
                parties. However, certain information may be shared under
                limited circumstances necessary to deliver services or comply
                with legal obligations.
              </p>
              <p className="mb-3 text-sm">
                Information may be shared with trusted service providers who
                assist with cloud hosting, payment processing, analytics,
                communication services, and IT infrastructure. These service
                providers are required to maintain appropriate confidentiality
                and security protections.
              </p>
              <p className="mb-3 text-sm">
                When users request services such as laboratory testing,
                certification, training, or consultancy through the TAK Assure
                platform, relevant information may be shared with the selected
                service provider to facilitate the requested service.
              </p>
              <p className="mb-4 text-sm">
                Information may also be disclosed if required by law, regulatory
                authorities, or court orders, or when necessary to protect the
                legal rights and safety of TAK SFS, its users, or the public.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Cookies and Website Technologies
              </h2>
              <p className="mb-3 text-sm">
                The TAK SFS website may use cookies and similar technologies to
                enhance user experience, analyze website traffic, and improve
                functionality. Cookies allow the website to recognize returning
                users, maintain session information, and understand how users
                navigate through the platform.
              </p>

              <p className="mb-4 text-sm">
                Users may choose to disable cookies through their browser
                settings. However, doing so may affect the functionality of
                certain website features.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Data Retention
              </h2>
              <p className="mb-3 text-sm">
                User information and documents are retained for as long as
                necessary to provide services through the TAK Assure platform or
                to comply with legal and regulatory requirements. Users may
                request deletion of their personal information by contacting the
                company, subject to applicable compliance obligations and
                legitimate business requirements.
              </p>

              <p className="mb-4 text-sm">
                If a user account becomes inactive for an extended period, TAK
                SFS may archive or remove stored data according to internal data
                management policies.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. User Rights
              </h2>
              <p className="mb-3 text-sm">
                In accordance with applicable data protection laws, users may
                have the right to access their personal information, request
                corrections to inaccurate data, request deletion of personal
                data, or withdraw consent for certain data processing
                activities.
              </p>

              <p className="mb-4 text-sm">
                Users may exercise these rights by submitting a request to TAK
                SFS through the contact information provided below. Requests
                will be reviewed and addressed within a reasonable timeframe in
                accordance with legal requirements.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Third-Party Websites and Links
              </h2>
              <p className="mb-3 text-sm">
                The TAK SFS website or application may contain links to
                third-party websites including government portals, certification
                bodies, laboratories, or service providers. These websites
                operate independently and may have their own privacy policies.
                TAK SFS is not responsible for the privacy practices or content
                of third-party websites.
              </p>

              <p className="mb-4 text-sm">
                Users are encouraged to review the privacy policies of any
                external website they access.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                12. Children’s Privacy
              </h2>
              <p className="mb-4 text-sm">
                The services offered by TAK SFS and the TAK Assure platform are
                intended for businesses and professionals operating within the
                food industry. Our services are not directed toward individuals
                under the age of eighteen. We do not knowingly collect personal
                information from minors.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                13. Updates to this Privacy Policy
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS may revise this Privacy Policy from time to time to
                reflect changes in legal requirements, technological
                developments, or service improvements. Updated versions will be
                published on the website and mobile application with the revised
                effective date.
              </p>
              <p className="mb-4 text-sm">
                Continued use of the platform after such updates constitutes
                acceptance of the revised policy.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                14. Grievance Officer
              </h2>
              <p className="mb-3 text-sm">
                In accordance with the Information Technology Act, 2000 and
                applicable rules, users may contact the designated Grievance
                Officer for privacy-related concerns.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Grievance Officer</li>
                <li>TAK SFS Private Limited</li>
                <li>Email: connect@taksfs.com</li>
                <li>Phone: +91 9385811239</li>
                <li>Location: Tamil Nadu, India</li>
              </ul>
              <p className="mb-4 text-sm">
                Complaints will be acknowledged and addressed within a
                reasonable period in accordance with applicable regulations.
              </p>
            </section>{" "}
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                15. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For any questions, requests, or concerns regarding this Privacy
                Policy or the handling of personal data, users may contact:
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

export default PrivacyPolicy;
