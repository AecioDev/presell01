import Image from "next/image";
import Link from "next/link";

export default function ProNailPresell() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      {/* --- HEADER --- */}
      <header className="bg-white border-b border-slate-200 py-4 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-4xl flex justify-between items-center">
          <span className="font-bold text-xl text-teal-700 tracking-tight flex items-center gap-2">
            🌿 HealthyFeet Daily
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest hidden md:block">
            Wellness & Science
          </span>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-3xl py-8 md:py-12">
        {/* --- META INFO --- */}
        <div className="flex items-center space-x-3 text-sm text-slate-500 mb-6">
          <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded font-semibold text-xs uppercase">
            Foot Care
          </span>
          <span>•</span>
          <span>Updated: November 2024</span>
        </div>

        {/* --- HEADLINE --- */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
          Why Traditional Creams Fail: The New "Micro-Mist" Ritual That Is
          Changing How We Treat Damaged Nails
        </h1>

        {/* --- HERO IMAGE --- */}
        <div className="w-full h-64 md:h-[400px] bg-slate-200 rounded-xl mb-10 relative overflow-hidden shadow-md group">
          <a
            href="https://pronailcomplex24.com/text.php#aff=aemiranda"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full h-full cursor-pointer" // cursor-pointer mostra a mãozinha
          >
            <Image
              src="/spa-foot-mist-ritual.png"
              alt="Healthy feet ritual"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Opcional: Um aviso sutil de "Click to learn more" pode aparecer no hover, mas só o link já basta */}
          </a>
        </div>

        {/* --- ARTICLE CONTENT --- */}
        <article className="prose prose-lg max-w-none text-slate-700 leading-relaxed">
          <p>
            If you have ever tried to restore the health of your toenails with
            drugstore creams, oils, or home recipes without success,{" "}
            <strong>it’s likely not your fault.</strong>
          </p>
          <p>
            The uncomfortable truth is that most topical treatments{" "}
            <strong>never reach where they need to go.</strong> The human nail
            is designed to be a tough, impenetrable barrier.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            The Science Behind The "Micro-Mist"
          </h2>
          <p>
            Recently, a new approach has gained massive attention. Instead of
            thick pastes, scientists developed an ultra-light formula delivered
            as a <strong>Spray (Micro-Mist)</strong>.
          </p>

          {/* --- REFERÊNCIAS CIENTÍFICAS (ESTILO TEXTO) --- */}
          <div className="my-6 p-5 bg-slate-100 rounded-lg border-l-4 border-slate-400 text-sm text-slate-600">
            <p className="font-bold text-slate-800 mb-2 uppercase text-xs tracking-wide">
              BASED ON RESEARCH FROM:
            </p>
            <p>
              Studies cited by <strong>Mayo Clinic</strong>,{" "}
              <strong>
                JCAD (Journal of Clinical and Aesthetic Dermatology)
              </strong>
              , and <strong>Frontiers Science News</strong> indicate that
              micro-particle delivery systems significantly increase antifungal
              penetration compared to traditional topical applications.
            </p>
          </div>

          <p>
            This novel delivery system breaks down potent essential oils into
            microscopic particles, allowing ingredients to penetrate deep into
            the nail bed immediately after a shower.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">
            Introducing: ProNail Complex
          </h2>
          <p>
            Currently, the leading product utilizing this technology is{" "}
            <a
              href="https://pronailcomplex24.com/text.php#aff=aemiranda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 font-bold hover:underline hover:text-teal-800"
            >
              ProNail Complex
            </a>
            . It combines a proprietary blend of oils and vitamins specifically
            designed to support healthy nails and skin.
          </p>
        </article>

        {/* --- CTA SECTION (SIMPLIFICADA & DIRETA) --- */}
        <div className="mt-12 p-8 bg-slate-900 rounded-2xl text-center shadow-xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Check Availability & Discounts
            </h2>

            <p className="text-slate-300 mb-8 max-w-lg mx-auto text-lg">
              The manufacturer offers a{" "}
              <strong>60-day money-back guarantee</strong>, so you can try the
              "Micro-Mist" ritual completely risk-free.
            </p>

            {/* BOTÃO PRINCIPAL - LIMPO E CLARO */}
            <a
              href="https://pronailcomplex24.com/text.php#aff=aemiranda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full md:w-auto bg-green-600 hover:bg-green-500 text-white font-bold text-xl py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-lg border-b-4 border-green-800"
            >
              VIEW OFFICIAL WEBSITE &gt;
            </a>

            <div className="mt-6 flex justify-center gap-4 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1">🔒 SSL Secure</span>
              <span className="flex items-center gap-1">
                ✅ Official Partner
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-100 py-12 mt-12 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 mb-8">
            <Link href="#" className="hover:text-teal-600">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-teal-600">
              Terms of Use
            </Link>
            <Link href="#" className="hover:text-teal-600">
              Disclaimer
            </Link>
          </div>
          <div className="max-w-3xl mx-auto text-xs text-slate-400 leading-relaxed space-y-4">
            <p>
              This site is not a part of the Google website or Google Inc.
              Additionally, This site is NOT endorsed by Google in any way.
            </p>
            <p>Copyright © 2024 HealthyFeet Daily. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
