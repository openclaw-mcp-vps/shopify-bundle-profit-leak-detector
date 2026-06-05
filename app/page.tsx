export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          For Shopify stores doing $10k+/mo
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Find hidden profit leaks<br />
          <span className="text-[#58a6ff]">in your product bundles</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stop guessing which bundles are killing your margins. Our analyzer scans your Shopify sales data, flags unprofitable combinations, and tells you exactly what to reprice or cut.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start for $19/mo — Cancel anytime
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Works with 100+ SKU stores.</p>

        {/* Social proof strip */}
        <div className="mt-12 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <div className="text-2xl font-bold text-white">$4,200</div>
            <div className="text-xs text-[#8b949e] mt-1">avg. monthly savings found</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">340+</div>
            <div className="text-xs text-[#8b949e] mt-1">stores analyzed</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">18%</div>
            <div className="text-xs text-[#8b949e] mt-1">avg. margin improvement</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="border border-[#30363d] rounded-2xl bg-[#161b22] p-8 text-center">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stop bundle profit leaks</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Connect unlimited Shopify stores",
              "Automated bundle margin analysis",
              "Pricing optimization suggestions",
              "Weekly profit leak reports via email",
              "Flag products dragging down bundles",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#3fb950] font-bold mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started — $19/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How does it connect to my Shopify store?</h3>
            <p className="text-[#8b949e] text-sm">After signup you install a lightweight Shopify app that grants read-only access to your orders and products. No write permissions are ever requested — your store data stays safe.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">What counts as a "bundle" in the analysis?</h3>
            <p className="text-[#8b949e] text-sm">Any order containing two or more SKUs sold together — whether via a dedicated bundle product, a discount code, or a manual multi-item order — is analyzed for combined margin performance.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to enter my product costs manually?</h3>
            <p className="text-[#8b949e] text-sm">We pull cost-of-goods data directly from your Shopify product variants if you have it set. You can also bulk-import a CSV or enter costs manually for any SKU — it takes about 5 minutes to get fully set up.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Bundle Profit Leak Detector · Built for Shopify merchants
      </footer>
    </main>
  );
}
