import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Send, Mail, MapPin } from "lucide-react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personal } from "@/data/personal";

const Contact = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ct-animate",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const resp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify(form),
        }
      );
      if (resp.ok) {
        setSent(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            to="/"
            className="ct-animate inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <div className="grid md:grid-cols-5 gap-16">
            {/* Left info */}
            <div className="md:col-span-2">
              <h1 className="ct-animate text-4xl md:text-5xl font-light tracking-tighter mb-6">
                Let's talk.
              </h1>
              <p className="ct-animate text-muted-foreground font-light leading-relaxed mb-10">
                Have a project in mind? Want to automate your business with AI? Drop me a message and I'll get back within 24 hours.
              </p>

              <div className="space-y-4">
                <div className="ct-animate flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${personal.email}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline">
                    {personal.email}
                  </a>
                </div>
                <div className="ct-animate flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{personal.location}</span>
                </div>
              </div>

              <div className="ct-animate mt-10 flex items-center gap-4">
                {Object.entries(personal.social).map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors capitalize link-underline"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>

            {/* Right form */}
            <div className="md:col-span-3">
              {sent ? (
                <div className="ct-animate flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Send className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="text-xl font-light tracking-tight mb-2">Message sent!</h3>
                  <p className="text-sm text-muted-foreground">I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="ct-animate">
                    <label className="text-xs text-muted-foreground mb-2 block">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="ct-animate">
                    <label className="text-xs text-muted-foreground mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="ct-animate">
                    <label className="text-xs text-muted-foreground mb-2 block">Subject</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-foreground transition-colors"
                      placeholder="Project inquiry"
                    />
                  </div>
                  <div className="ct-animate">
                    <label className="text-xs text-muted-foreground mb-2 block">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-foreground transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="ct-animate px-8 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
