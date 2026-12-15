import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Send,
  Plus,
  Phone,
  Mail,
  MessageCircle,
  User,
  MessageSquare,
} from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "How do I submit a help request?",
    answer:
      "Fill out the form below with your name, email, and a short message describing what you need help with. Our team reviews every submission and gets back to you as soon as possible.",
  },
  {
    id: 2,
    question: "How long does it take to get a response?",
    answer:
      "We usually respond within 24 business hours. If your request is urgent, mention it in your message and we'll prioritize it.",
  },
  {
    id: 3,
    question: "Can I add more details after submitting my request?",
    answer:
      "Yes. Just reply to our confirmation email or reach out through chat referencing your original submission, and we'll add the details to your existing request.",
  },
  {
    id: 4,
    question: "Do you offer phone or chat support?",
    answer:
      "Yes — you can call, email, or start a chat with our support team directly using the contact options above.",
  },
  {
    id: 5,
    question: "Is the information I share kept confidential?",
    answer:
      "Yes. Anything you share with us is used only to resolve your request and is never shared with third parties.",
  },
  {
    id: 6,
    question: "What if I don't hear back within the expected time?",
    answer:
      "Reach out again through the call, email, or chat options above and our team will follow up with you right away.",
  },
];

const HelpForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitCliked, setsubmitCliked] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setsubmitCliked(true);
    if (!name || !email || !message) {
      toast.error("Please fill all required fields");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    // Phone validation (only numbers + 10 digits)
    const phoneRegex = /^[0-9]{10}$/;

    if (phone && !phoneRegex.test(phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }
    const enquiryData = {
      name,
      enquiryType: 1,
      enquiryTags: "",
      mailId: email,
      mobileNo: phone,
      address: "", // Address field removed from the form; kept as empty string to preserve the API contract
      enquiryRemarks: message,
      enquiryStatus: 1,
    };

    try {
      const response = await axios.post(
        `${window.APP_CONFIG.API_URL}/Master/SaveEnquiry`,
        enquiryData,
      );

      if (response.data?.code === 200) {
        toast.success(" Submitted successfully");

        setName("");
        setEmail("");
        setMessage("");
        setPhone("");
        setsubmitCliked(false);
      } else {
        toast.error(response.data?.message || "Failed to submit enquiry");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Server error. Try again.");
    }
  };
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <Header />

      <div className="relative mt-20 overflow-hidden bg-[#8b1511] pt-20 pb-28 md:pt-14 md:pb-24">
        {/* signature glyph */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-1/2 z-0 -translate-x-1/2 select-none text-[11rem] font-black leading-none text-white/[0.06] md:text-[16rem]"
        >
          ?
        </span>

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            Support
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Need Help?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80 md:text-lg">
            Tell us what's going on — our team usually sorts things out within a
            day.
          </p>
        </div>
      </div>

      <section className="relative bg-gradient-to-b from-gray-50 to-white pb-20">
        <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 md:-mt-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr] lg:items-start">
            <div className=" mt-10 rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(139,21,17,0.25)]">
              <h3 className="text-xl font-bold text-gray-900">Get in touch</h3>
              <p className="mt-1 text-sm text-gray-500">
                Pick whichever way works best for you.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href="tel:+919385811239"
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-teal hover:bg-teal/5"
                >
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                    <Phone size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Call us
                    </span>
                    <span className="block font-semibold text-gray-900">
                      +91 93858 11239
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:connect@taksfs.com"
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-teal hover:bg-teal/5"
                >
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                    <Mail size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Email us
                    </span>
                    <span className="block break-all font-semibold text-gray-900">
                      connect@taksfs.com
                    </span>
                  </span>
                </a>

                <a
                  href="https://wa.me/9385811239"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-teal hover:bg-teal/5"
                >
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                    <MessageCircle size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Chat with us
                    </span>
                    <span className="block font-semibold text-gray-900">
                      +91 93858 11239
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(139,21,17,0.25)] md:p-10"
            >
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Send us a message
                  </h3>
                  <p className="text-sm text-gray-500">
                    We'll get back to you within 24 hours
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={`w-full rounded-xl border py-3 pl-10 pr-4 transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40 ${
                        submitCliked && !name
                          ? "border-red-400"
                          : "border-gray-200"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="tel"
                      name="phone"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        setPhone(value);
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border py-3 pl-10 pr-4 transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40 ${
                        submitCliked && !email
                          ? "border-red-400"
                          : "border-gray-200"
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Type
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <select className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40">
                      <option>--Select--</option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What do you need help with?"
                    className={`w-full rounded-xl border px-4 py-3 transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40 ${
                      submitCliked && !message
                        ? "border-red-400"
                        : "border-gray-200"
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="ml-auto flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-10 py-3.5 font-semibold text-white transition hover:opacity-90 active:scale-[0.98] md:w-auto"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-3xl px-4">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b1511]">
              FAQ
            </span>
            <h3 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Got Questions?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-gray-500">
              Here's what people usually ask before reaching out. Don't see
              yours? Just send us a message above.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-teal/40 bg-teal/5"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className={`font-medium ${
                        isOpen ? "text-teal" : "text-gray-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-teal text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Plus size={14} />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden px-6 leading-relaxed text-gray-600 transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HelpForm;
