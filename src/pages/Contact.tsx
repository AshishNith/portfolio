import { useState, type FormEvent } from "react";
import Page from "@/components/Page";
import { personal } from "@/data/personal";
import { Reveal } from "@/lib/motion";

const field =
  "mt-2 w-full rounded-[3px] border border-input bg-card px-4 py-3 text-[17px] placeholder:text-muted-foreground focus-visible:outline-offset-2";

const Contact = () => {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    const text = `Hi Ashish, I'm ${name}${business ? ` from ${business}` : ""}.\n\n${message}`;
    if (via === "email") {
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${personal.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };

  return (
    <Page>
      <div className="grid gap-x-12 gap-y-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Reveal as="h1" className="display">
            Let's talk.
          </Reveal>
          <p className="lede mt-8 max-w-[36ch] text-muted-foreground">
            The quickest way is a 30-minute call. Pick a time that suits you.
          </p>
          <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn mt-8">
            Book a call
          </a>
          <p className="mt-12">
            <a href={`mailto:${personal.email}`} className="sweep py-1 text-lg font-semibold">
              {personal.email}
            </a>
          </p>
        </div>
        <form onSubmit={send} className="space-y-6 md:col-span-6">
          <h2 className="title">Or write to me</h2>
          <label className="block font-semibold">
            Your name
            <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="block font-semibold">
            Business <span className="font-normal text-muted-foreground">(optional)</span>
            <input autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} className={field} />
          </label>
          <label className="block font-semibold">
            What takes up your team's time?
            <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="whatsapp" className="btn">
              Send on WhatsApp
            </button>
            <button type="submit" value="email" className="btn btn-quiet">
              Send by email
            </button>
          </div>
          <p className="text-[15px] text-muted-foreground">
            This opens WhatsApp or your email app with the message filled in, ready to send.
          </p>
        </form>
      </div>
    </Page>
  );
};

export default Contact;
