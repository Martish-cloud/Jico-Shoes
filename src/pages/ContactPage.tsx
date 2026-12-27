import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { KineticText } from '../components/KineticText';
import { cn } from '../utils/format';

const FAQS = [
  {
    q: 'Are these prices and stock labels live inventory?',
    a: 'No. Every product listing, price, size array, and stock badge in this storefront is clearly marked sample data inspired by the two supplied JICO SHOES reference sheets. Replace them centrally inside src/data/products.ts when live inventory is ready.',
  },
  {
    q: 'Does checkout charge my card or place a real order?',
    a: 'No. The checkout route is a non-transactional demonstration only. It validates form fields and saves a local demo order confirmation in browser storage.',
  },
  {
    q: 'How do I add real product photography or 3D GLB shoe models?',
    a: 'Place product photos in public/images/ and update each entry’s images array in src/data/products.ts. The hero turntable stage is structured so a Three.js / model-viewer GLB component can replace the interactive studio preview image whenever a 3D asset is ready.',
  },
  {
    q: 'Where do I integrate the Header.design component?',
    a: 'Save the valid downloaded Header.design file verbatim as src/components/JicoShoes.tsx and follow the integration instructions in src/components/HeaderSlot.tsx.',
  },
];

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Demo inquiry captured locally (no email sent)', 'gold');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-cream min-h-screen">
      <section className="atelier-forest-stage text-cream border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <KineticText
            as="p"
            mode="typewriter"
            immediate
            staggerMs={26}
            text="JICO SHOES // CLIENT SERVICES"
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-champagne-light"
          />
          <KineticText
            as="h1"
            mode="chars"
            immediate
            staggerMs={22}
            text="Contact JICO SHOES"
            className="font-display text-5xl sm:text-6xl mt-2"
          />
          <p className="text-sm text-ivory/70 max-w-xl mt-3 leading-relaxed">
            Use this contact page structure for showroom directions, wholesale inquiries, and
            sizing assistance once your official contact details are supplied.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-7 bg-white border border-stonebg rounded-2xl p-6 sm:p-9 space-y-6">
          <div>
            <h2 className="font-display text-3xl text-obsidian">Send an Inquiry (Demo Form)</h2>
            <p className="text-xs text-charcoal/65 mt-1">
              Submissions display a local confirmation only — connect your email/CRM endpoint
              before launch.
            </p>
          </div>

          {submitted && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-xs text-emerald-950 flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Demo message received locally. No external email was dispatched.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                  Your Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                Topic
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
              >
                <option>General Inquiry</option>
                <option>Sizing &amp; Fit Guidance</option>
                <option>Bulk / Wholesale Inquiry</option>
                <option>Website Catalogue Update</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your note here..."
                className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-burgundy text-cream px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-dark transition-colors shadow-burgundy"
            >
              Send Demo Message
            </button>
          </form>
        </div>

        {/* Contact Placeholders & FAQ */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-burgundy text-cream rounded-2xl p-6 sm:p-7 space-y-5 border border-champagne/30 shadow-burgundy">
            <h2 className="font-display text-3xl text-champagne-light">Direct Channels</h2>
            <p className="text-xs text-ivory/55">
              Replace the placeholder details below in <code className="text-ivory/80">src/pages/ContactPage.tsx</code>.
            </p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-ivory font-medium">Flagship Showroom</p>
                  <p className="text-xs text-ivory/65">Address placeholder — update before launch</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-ivory font-medium">Client Care Email</p>
                  <p className="text-xs text-ivory/65">hello@jicoshoes.example (placeholder)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-ivory font-medium">Telephone</p>
                  <p className="text-xs text-ivory/65">+00 0000 000000 (placeholder)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-ivory font-medium">Hours</p>
                  <p className="text-xs text-ivory/65">Mon – Sat · Hours placeholder</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stonebg rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-2xl text-obsidian">Storefront FAQ</h3>
            <div className="divide-y divide-stonebg">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left text-xs font-semibold text-obsidian"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 shrink-0 text-champagne-dark transition-transform',
                        openFaq === idx && 'rotate-180',
                      )}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="text-xs text-charcoal/70 leading-relaxed mt-2">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
