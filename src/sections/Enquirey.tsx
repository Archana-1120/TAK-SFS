import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import axios from "axios";
import { toast } from "react-toastify";
import { Send } from "lucide-react";

const Enquiry = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [submitCliked, setsubmitCliked] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setsubmitCliked(true);
    if (!name || !email || !address || !message) {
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
      address,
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
        setAddress("");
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
      <div className="relative py-14 overflow-hidden bg-[#8b1511] mt-20">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

        {/* Title Content */}
        <div className="relative text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Talk to Our Compliance Experts
          </h2>
        </div>
      </div>
      <section className="py-10 bg-gradient-to-b from-gray-50 to-white ">
        <div className="max-w-6xl mx-auto px-4 ">
          {/* PAGE TITLE */}

          {/* MAIN GRID */}
          <div className="sss">
            {/* LEFT INFO SECTION */}

            {/* FULL WIDTH CENTER FORM */}
            <form
              onSubmit={handleSubmit}
              className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl border p-8 space-y-6"
            >
              <h3 className="text-2xl font-semibold text-center mb-6">
                Send Enquiry
              </h3>
              {/* GRID FORM */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal ${
                      submitCliked && !name
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal ${
                      submitCliked && !email
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ""); // only numbers
                      setPhone(value);
                    }}
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal"
                  />
                </div>
                {/* Address — full width */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Address
                  </label>
                  <textarea
                    name="address"
                    rows={1}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal ${
                      submitCliked && !address
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {/* Message — full width */}
                <div className="md:col-span-2 lg:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal ${
                      submitCliked && !message
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>{" "}
                {/* Submit Button */}
              </div>{" "}
              <div className="justify-end flex p-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-teal text-white px-10 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Send <Send size={18} />
                </button>
              </div>
              {/* Submit */}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Enquiry;
