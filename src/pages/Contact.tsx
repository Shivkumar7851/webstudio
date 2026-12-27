
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";
import PageHero from "../components/PageHero";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const templateParams = {
        name: form.name,
        email: form.email,
        phone: form.phone || "Not Provided",
        service: form.service,
        budget: form.budget || "Not Specified",
        message: form.message,
        reply_to: form.email,
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      });

    } catch (error) {
      console.error("Email sending failed:", error);
      setError("Failed to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "shivkumarsuth@gmail.com",
      description: "Send us an email anytime.",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 78519 65084",
      description: "Mon–Sat, 9 AM – 6 PM",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Taranagar, Rajasthan, India",
      description: "Serving clients worldwide.",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Monday – Saturday",
      description: "9:00 AM – 6:00 PM",
    },
  ];

  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Let's Build Something"
        highlight="Amazing Together"
        description="Have a project in mind? Tell us about your requirements and let's create something great for your business."
      />

      <section className="px-5 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Details */}
          <div>
            <p className="font-bold text-violet-600">CONTACT INFORMATION</p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-950">
              We'd Love to Hear From You
            </h2>

            <p className="mt-4 leading-relaxed text-slate-600">
              Whether you have a new project, need a website redesign or just
              want to ask a question, our team is ready to help.
            </p>

            <div className="mt-9 space-y-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex items-start gap-4">
                  <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                    <info.icon size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {info.title}
                    </h3>
                    <p className="mt-1 font-semibold text-violet-600">
                      {info.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {info.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 p-6 text-white">
              <MessageCircle size={30} />
              <h3 className="mt-4 text-xl font-bold">
                Let's Discuss Your Project
              </h3>
              <p className="mt-2 text-sm text-violet-100">
                Have a quick question? Get in touch with our team.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-9">
            <h2 className="text-2xl font-extrabold text-slate-950">
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Fill out the form and tell us about your project.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-emerald-50 p-8 text-center">
                <div className="text-4xl text-emerald-600">✓</div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Message Submitted!
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  This is a frontend demo. Connect the form to your backend to
                  actually receive inquiries.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      service: "",
                      budget: "",
                      message: "",
                    });
                  }}
                  className="mt-5 font-bold text-violet-600"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Service Required *
                    </label>
                    <select
                      required
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
                    >
                      <option value="">Select Service</option>
                      <option>Business Website</option>
                      <option>E-commerce Website</option>
                      <option>WordPress Development</option>
                      <option>Website Redesign</option>
                      <option>Website Maintenance</option>
                      <option>Landing Page</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Estimated Budget
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
                  >
                    <option value="">Select Budget</option>
                    <option>Below ₹10,000</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>Above ₹1,00,000</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Project Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}

                  {!loading && <Send size={18} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
