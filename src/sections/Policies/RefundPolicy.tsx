import { useEffect } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

function RefundPolicy() {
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
            Refund & Cancellation Policy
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
                This Refund and Cancellation Policy outlines the terms governing
                payments, service cancellations, and refund eligibility for
                services provided by
                <span className="font-bold">TAK SFS Private Limited </span>
                through the
                <span className="font-bold">
                  TAK Assure platform, website, and associated consultancy
                  services.
                </span>
              </p>
              <p className="mb-3 text-sm">
                TAK Assure is a digital compliance management platform designed
                to support food businesses in organizing regulatory
                documentation, managing food safety compliance requirements, and
                accessing professional consultancy services related to
                regulatory frameworks including FSSAI compliance
              </p>
              <p className="mb-3 text-sm">
                By purchasing services or subscribing to paid features offered
                by TAK SFS, users acknowledge and agree to the terms described
                in this Refund and Cancellation Policy.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                2. Scope of Services Covered
              </h2>
              <p className="text-sm mb-3">
                This policy applies to payments made for services offered
                through the TAK Assure platform or directly by TAK SFS,
                including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Compliance consultancy services</li>
                <li>FSSAI licensing and renewal assistance</li>
                <li>Food safety audit support</li>
                <li>Food and water laboratory testing coordination</li>
                <li>Training programs and certification workshops</li>
                <li>Documentation and labeling assistance</li>
                <li>Export–import compliance documentation support</li>
                <li>
                  Premium platform features or subscription plans (if
                  applicable)
                </li>
              </ul>
              <p className="text-sm mb-4">
                Different services may have different refund eligibility
                conditions based on the nature of the service.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                3. Service Cancellation by Users
              </h2>
              <p className="text-sm mb-3">
                Users may request cancellation of a service before the service
                process has commenced. Cancellation requests must be submitted
                through official communication channels such as email or
                platform support.
              </p>
              <p className="text-sm mb-3">
                If a cancellation request is received{" "}
                <span className="font-bold">
                  before the initiation of service,
                </span>{" "}
                the user may be eligible for a refund after deduction of
                applicable administrative charges.
              </p>
              <p className="text-sm mb-3">
                Once a service has been initiated, scheduled, or partially
                delivered, cancellation may not be possible or may be subject to
                partial refund conditions depending on the progress of the
                service.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                4. Non-Refundable Services
              </h2>
              <p className="mb-3 text-sm">
                Certain services provided by TAK SFS involve professional
                consultation, regulatory processing, or third-party service
                coordination. Such services may involve work that begins
                immediately after payment.
              </p>
              <p className="mb-3 text-sm">
                In such cases, payments may be{" "}
                <span className="font-bold">non-refundable </span>once the
                following activities have begun:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Preparation or submission of regulatory applications</li>
                <li>
                  Expert consultation sessions that have already taken place
                </li>
                <li>Scheduled training sessions that have been attended</li>
                <li>Audit services that have been conducted</li>
                <li>
                  Documentation preparation or regulatory review services
                  already performed
                </li>
                <li>
                  Payments made to third-party service providers such as
                  laboratories or certification bodies
                </li>
              </ul>
              <p className="mb-4 text-sm">
                In these cases, refunds may not be available because the service
                effort has already been initiated.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                5. Partial Refund Conditions
              </h2>
              <p className="mb-3 text-sm">
                Partial refunds may be considered in situations where:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>
                  The user cancels a service after initiation but before
                  completion
                </li>
                <li>
                  The service cannot be completed due to factors beyond the
                  control of the company
                </li>
                <li>Certain components of a bundled service remain unused</li>
              </ul>
              <p className="mb-3 text-sm">
                In such cases, TAK SFS may deduct reasonable charges for the
                work already performed, administrative costs, and any
                third-party expenses already incurred.
              </p>
              <p className="mb-4 text-sm">
                The final refund amount, if applicable, will be determined based
                on the stage of service completion.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                6. Platform Subscription Refunds
              </h2>
              <p className="mb-3 text-sm">
                If TAK Assure introduces subscription-based services or premium
                platform features, refunds for subscription plans may be
                considered only under limited circumstances such as:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Duplicate payment made due to technical error</li>
                <li>Incorrect billing caused by system malfunction</li>
                <li>
                  Unauthorized transaction reported within a reasonable time
                </li>
              </ul>
              <p className="mb-3 text-sm">
                Refund requests for subscriptions must be submitted within{" "}
                <span className="font-bold">
                  7 days of the transaction date.
                </span>{" "}
                After this period, subscription payments may not be refundable.
              </p>
              <p className="mb-4 text-sm">
                The final refund amount, if applicable, will be determined based
                on the stage of service completion.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                7. Failed Transactions
              </h2>
              <p className="mb-3 text-sm">
                If a payment transaction fails but the amount has been deducted
                from the user’s account, the user should contact their bank or
                payment provider first. In most cases, failed transactions are
                automatically reversed by the payment gateway or bank within a
                few business days.
              </p>
              <p className="mb-4 text-sm">
                If the issue persists, users may contact TAK SFS support with
                payment proof for further investigation.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                8. Refund Processing Timeline
              </h2>
              <p className="mb-3 text-sm">
                If a refund request is approved, the refund will be processed
                using the original payment method where possible.
              </p>
              <p className="mb-3 text-sm">
                Refund processing timelines may vary depending on payment
                gateways and financial institutions. Typically, approved refunds
                may take{" "}
                <span className="font-bold">7 to 14 business days</span> to
                reflect in the user’s account.
              </p>
              <p className="mb-4 text-sm">
                TAK SFS is not responsible for delays caused by banks or payment
                gateway providers.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                9. Cancellation or Rescheduling of Training Programs
              </h2>
              <p className="mb-3 text-sm">
                For training sessions, workshops, or certification programs:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>
                  Cancellations made{" "}
                  <span className="font-bold">
                    at least 48 hours before the scheduled training
                  </span>{" "}
                  may be eligible for rescheduling or partial refund.
                </li>
                <li>
                  Cancellations made{" "}
                  <span className="font-bold">
                    within 48 hours of the training session
                  </span>{" "}
                  may not be eligible for refunds.
                </li>
                <li>
                  If a participant fails to attend the training without prior
                  notice, the payment may be treated as non-refundable.
                </li>
              </ul>
              <p className="mb-4 text-sm">
                In certain cases, TAK SFS may allow the participant to attend a
                future training session subject to availability.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                10. Service Cancellation by TAK SFS
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS reserves the right to cancel or postpone services due to
                unforeseen circumstances including operational issues, expert
                availability, or external conditions beyond the company's
                control.
              </p>

              <p className="mb-3 text-sm">
                In such cases, users may be offered:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 mb-4 text-sm">
                <li>Rescheduling of the service</li>
                <li>Credit toward future services</li>
                <li>A full or partial refund depending on the situation</li>
              </ul>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                11. Fraudulent Transactions
              </h2>
              <p className="mb-3 text-sm">
                TAK SFS reserves the right to refuse or cancel services if a
                transaction is suspected to be fraudulent, unauthorized, or in
                violation of applicable laws.
              </p>

              <p className="mb-4 text-sm">
                In such cases, refunds may be withheld until proper verification
                is completed.
              </p>
            </section>
            <div className="my-8 border-t border-gray-300"></div>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">
                12. Contact for Refund Requests
              </h2>
              <p className="mb-3 text-sm">
                All refund or cancellation requests must be submitted through
                official communication channels.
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

export default RefundPolicy;
