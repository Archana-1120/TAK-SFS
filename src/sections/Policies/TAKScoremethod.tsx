import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function TAKScoreMethod() {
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
            TAK Score Methodology Policy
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
                The <span className="font-bold">TAK Score</span> is a
                proprietary compliance evaluation framework developed by{" "}
                <span className="font-bold">TAK SFS Private Limited</span> as
                part of the{" "}
                <span className="font-bold">
                  TAK Assure digital compliance platform.
                </span>{" "}
                The purpose of TAK Score is to provide food businesses with a
                simplified and transparent indicator of their regulatory
                compliance readiness and documentation reliability.
              </p>
              <p className="mb-3 text-sm">
                Food businesses are required to maintain multiple regulatory
                records, licenses, certificates, and operational documentation
                under food safety regulations such as those issued by the{" "}
                <span className="font-bold">
                  Food Safety and Standards Authority of India (FSSAI).
                </span>{" "}
                In practice, managing these requirements can be complex and
                fragmented, which may lead to missed renewals, incomplete
                documentation, or lack of inspection preparedness.
              </p>
              <p className="mb-3 text-sm">
                TAK Score aims to address this challenge by transforming
                regulatory documentation and compliance practices into a
                <span className="font-bold">
                  structured, measurable compliance reputation score{" "}
                </span>
                that helps businesses understand their compliance standing and
                identify areas that require improvement.
              </p>
              <p className="mb-4 text-sm">
                The TAK Score is intended to promote{" "}
                <span className="font-bold">
                  transparency, discipline, and proactive compliance management
                </span>{" "}
                within the food industry.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Purpose of TAK Score
              </h2>
              <p className="text-sm mb-3">
                The primary purpose of TAK Score is to provide businesses with a
                <span className="font-bold">
                  compliance readiness indicator
                </span>{" "}
                based on available documentation and observed compliance
                behavior within the TAK Assure platform.
              </p>
              <p className="text-sm mb-3">
                The score is designed to help businesses:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Monitor their regulatory documentation status</li>
                <li>Track compliance discipline over time</li>
                <li>Identify compliance gaps before inspections</li>
                <li>Demonstrate reliability to business partners</li>
                <li>Improve internal food safety management practices</li>
                <li>
                  Strengthen trust among buyers, distributors, and institutional
                  clients
                </li>
              </ul>
              <p className="text-sm mb-4">
                The TAK Score does not replace regulatory inspections or legal
                compliance obligations. Instead, it functions as an{" "}
                <span className="font-bold">
                  analytical tool for internal compliance awareness and industry
                  transparency.
                </span>
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Nature of the TAK Score
              </h2>
              <p className="text-sm mb-3">
                TAK Score represents a{" "}
                <span className="font-bold">
                  numerical compliance reliability indicator,{" "}
                </span>{" "}
                typically expressed as a percentage or rating scale that
                reflects the status and consistency of regulatory documentation
                and compliance activities maintained within the TAK Assure
                platform.
              </p>

              <p className="text-sm mb-3">
                The score is generated using a combination of{" "}
                <span className="font-bold">
                  automated data analysis and expert review parameters.
                </span>{" "}
                The score may change over time depending on the user’s
                compliance behavior, document validity, renewal timelines, and
                updates made to the system.
              </p>
              <p className="text-sm mb-4">
                TAK Score is dynamic and may increase or decrease as new
                information becomes available.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Key Evaluation Factors
              </h2>
              <p className="mb-4 text-sm">
                The TAK Score is determined using several evaluation parameters
                related to regulatory compliance practices. These factors may
                include, but are not limited to, the following elements.
              </p>{" "}
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4.1 Valid Regulatory Licenses
              </h2>{" "}
              <p className="mb-3 text-sm">
                The platform evaluates whether required licenses such as{" "}
                <span className="font-bold">
                  FSSAI registrations or licenses
                </span>{" "}
                are present, valid, and not expired. Businesses that maintain
                valid regulatory licenses receive higher compliance reliability
                indicators.
              </p>{" "}
              <p className="mb-4 text-sm">
                Expired or missing licenses may negatively impact the score.
              </p>{" "}
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4.2 Document Completeness
              </h2>{" "}
              <p className="mb-3 text-sm">
                Food safety compliance requires maintaining multiple supporting
                documents. The TAK Score considers whether essential documents
                have been uploaded and maintained within the TAK Safe system.
                These may include laboratory reports, pest control agreements,
                vendor approvals, training certificates, calibration records,
                and medical fitness documentation.
              </p>{" "}
              <p className="mb-4 text-sm">
                Businesses maintaining complete documentation sets are more
                likely to achieve higher scores.
              </p>{" "}
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4.4 Compliance Consistency
              </h2>{" "}
              <p className="mb-3 text-sm">
                Compliance is not only determined by documentation but also by
                the consistency with which businesses maintain regulatory
                practices. TAK Assure may analyze patterns such as timely
                document updates, adherence to compliance reminders, and
                consistent record maintenance.
              </p>{" "}
              <p className="mb-4 text-sm">
                Regular updates and disciplined compliance practices contribute
                positively to the score.
              </p>{" "}
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4.5 Audit and Inspection Readiness Indicators
              </h2>{" "}
              <p className="mb-3 text-sm">
                Businesses that maintain documentation in an organized and
                inspection-ready manner are considered more compliant. TAK
                Assure may analyze document structure, completeness, and
                readiness indicators when calculating the score.
              </p>{" "}
              <p className="mb-4 text-sm">
                Audit readiness is a key factor in determining compliance
                reliability.
              </p>{" "}
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4.6 Issue Resolution and Corrective Actions
              </h2>{" "}
              <p className="mb-3 text-sm">
                When compliance issues are identified during expert review or
                internal assessments, the responsiveness of the business in
                addressing those issues may influence the TAK Score. Prompt
                corrective actions and compliance improvements may positively
                affect the score over time.
              </p>{" "}
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. Data Sources Used in TAK Score Calculation
              </h2>
              <p className="mb-3 text-sm">
                The TAK Score is generated based on information available within
                the TAK Assure platform. The primary sources of information may
                include:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Documents uploaded by the user</li>
                <li>Compliance metadata extracted from uploaded documents</li>
                <li>Expiry dates and renewal timelines</li>
                <li>Platform activity related to compliance management</li>
                <li>Expert review feedback where applicable</li>
                <li>
                  Self-assessment tools and digital checklists available in the
                  platform
                </li>
              </ul>

              <p className="mb-4 text-sm">
                The accuracy of the TAK Score depends on the accuracy and
                completeness of the information provided by the user.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Score Updates and Recalculation
              </h2>
              <p className="mb-3 text-sm">
                TAK Score is not static and may change as new compliance
                information becomes available. Score updates may occur under the
                following conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Upload of new compliance documents</li>
                <li>Expiry or renewal of licenses or certificates</li>
                <li>Completion of expert document review</li>
                <li>Correction of previously identified compliance gaps</li>
                <li>Updates to regulatory documentation within the platform</li>
              </ul>

              <p className="mb-4 text-sm">
                Periodic recalculation ensures that the score reflects the most
                current compliance status of the business.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Transparency and Limitations
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS aims to maintain transparency in how the TAK Score is
                calculated. However, certain proprietary elements of the scoring
                algorithm may remain confidential to prevent misuse,
                manipulation, or gaming of the scoring system.
              </p>
              <p className="mb-3 text-sm">
                Users should understand that TAK Score is a{" "}
                <span className="font-bold">guidance and evaluation tool,</span>{" "}
                not an official regulatory certification.
              </p>
              <p className="mb-4 text-sm">
                The score does not guarantee regulatory approval, inspection
                success, or compliance with all applicable legal requirements.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. User Responsibility
              </h2>
              <p className="mb-3 text-sm">
                Users are responsible for ensuring that all information and
                documents uploaded to the platform are accurate, authentic, and
                up to date. The TAK Score is generated based on the information
                available within the system and cannot account for compliance
                practices that are not documented or recorded within the
                platform.
              </p>
              <p className="mb-4 text-sm">
                Businesses should continue to follow official regulatory
                requirements and maintain proper internal compliance systems
                independent of the platform.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Non-Regulatory Status
              </h2>
              <p className="mb-3 text-sm">
                The TAK Score system is an independent compliance analysis
                framework developed by TAK SFS Private Limited. It is not
                affiliated with, endorsed by, or operated under the authority of
                the Food Safety and Standards Authority of India (FSSAI) or any
                other government regulatory body.
              </p>

              <p className="mb-4 text-sm">
                Regulatory authorities may conduct inspections and enforcement
                activities independently of the TAK Score system.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Improvements to the Methodology
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS may periodically improve the TAK Score methodology to
                enhance accuracy, fairness, and effectiveness. Updates may be
                introduced to incorporate regulatory developments, industry best
                practices, or improvements in data analysis techniques.
              </p>

              <p className="mb-4 text-sm">
                Any significant changes to the methodology may be reflected in
                updates to this policy.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Acceptance of the Policy
              </h2>
              <p className="mb-3 text-sm">
                By using the TAK Assure platform and accessing the TAK Score
                feature, users acknowledge that they understand the methodology
                and limitations of the scoring system as described in this
                policy.
              </p>

              <p className="mb-4 text-sm">
                Users agree that the TAK Score is a compliance awareness tool
                intended to support better documentation and regulatory
                discipline.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Contact Information
              </h2>
              <p className="mb-3 text-sm">
                For inquiries related to the TAK Score methodology or compliance
                policies, please contact:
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

export default TAKScoreMethod;
