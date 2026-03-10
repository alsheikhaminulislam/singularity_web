import React from "react";

const HardwareCard = ({ title, subtitle, tags = [], tagLinks = [], cta, featured }) => (
  <div className={`relative card bg-base-200/40 border border-base-300/40 rounded-2xl p-5 ${featured ? 'ring-1 ring-fuchsia-500/30' : ''}`}>
    {featured && (
      <div className="badge badge-secondary absolute -top-3 right-4">Recommended</div>
    )}
    <div className="flex items-start gap-3">
      <div className="badge badge-outline">MCU</div>
      <div className="flex-1">
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-base-content/70">{subtitle}</div>
        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((t, i) => {
            const href = tagLinks[i];
            return href ? (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="badge badge-outline hover:badge-primary cursor-pointer">
                {t}
              </a>
            ) : (
              <span key={i} className="badge badge-ghost">{t}</span>
            );
          })}
        </div>
      </div>
      {cta && (
        <a href={cta} className="btn btn-sm btn-outline">View</a>
      )}
    </div>
  </div>
);

const Requirements = () => {

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-pink-400">System Requirements</h1>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">Everything you need to get started with Colorant using our Dual-PC System.</p>
      </header>

      <section className="mt-10">
        <div className="card bg-base-200/40 border border-base-300/40 rounded-3xl p-8"> 
          <div className="divider text-base-content/60">Required Hardware (Microcontrollers)</div>
          <p className="text-sm text-base-content/60 mb-3 text-center">Only one of these options is required.</p>
          <div className="space-y-4">
            {/* <HardwareCard
               title="Adafruit RP2040 USB A"
               subtitle="Recommended for its simplicity and user‑friendly setup."
               tags={["Adafruit RP2040", "USB-A"]}
               cta="https://www.adafruit.com"
               featured
             /> */}
            {/* <div className="text-center text-xs text-base-content/50 my-1">OR</div> */}
            <HardwareCard
              title="Arduino Leonardo with USB HOST SHIELD"
              subtitle="Provides maximum extensibility (using open-source libs)"
              tags={["Arduino Leonardo", "USB Host Shield"]}
              tagLinks={[
                "https://store.roboticsbd.com/development-boards/154-arduino-leonardo-r3-robotics-bangladesh.html?srsltid=AfmBOorPykJZmGlXTVFyNekjo3jP58_MjuUWrvllxCEsEdMojTQuieJP",
                "https://store.roboticsbd.com/robotics-parts/108-usb-host-shield-arduino-uno-mega-google-android-adk-bangladesh.html?srsltid=AfmBOooa1k7feMcrCY8HXGV8HR3ymaeKsD9UETcrYBogS40BbQzsTz6D"
              ]}
              cta="https://store.arduino.cc"
              featured
            />
          </div>

          <div className="divider text-base-content/60">Minimum PC Requirements</div>
          <ul className="menu bg-base-100/10 rounded-xl border border-base-300/40">
            <li className="border-b border-base-300/30 last:border-none"><span>4 core CPU or more</span></li>
            <li className="border-b border-base-300/30 last:border-none"><span>GTX 760 or later (or equivalent AMD/Navi)</span></li>
            <li className="border-b border-base-300/30 last:border-none"><span>8GB RAM or more</span></li>
            <li><span>Windows 10/11</span></li>
          </ul>

          <div className="divider text-base-content/60">Setup Notes</div>
          <div className="grid md:grid-cols-1 gap-4">
            <div className="card bg-base-100/10 border border-base-300/40 rounded-xl p-4">
              <div className="font-semibold">Detailed steps after purchase</div>
              <p className="text-sm text-base-content/70">Detailed setup instructions will be provided upon purchase.</p>
            </div>
            {/* <div className="card bg-base-100/10 border border-base-300/40 rounded-xl p-4">
              <div className="font-semibold">Recommended board</div>
              <p className="text-sm text-base-content/70">The Adafruit RP2040 is strongly recommended for its simplicity and user‑friendly setup.</p>
            </div> */}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="card bg-base-200/40 border border-base-300/40 rounded-2xl p-8 text-center">
          <h3 className="text-xl md:text-2xl font-extrabold">Need help choosing the <span className="text-primary">right setup</span>?</h3>
          <p className="text-base-content/70 max-w-2xl mx-auto mt-2">Join our active Discord community for personalized recommendations, community support, and to connect with other Colorant users.</p>
          <a href="#" className="btn btn-primary mt-6">Join our Discord</a>
        </div>
      </section>
    </div>
  );
};

export default Requirements;
