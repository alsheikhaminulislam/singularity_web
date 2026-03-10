import React from "react";

const FAQ = () => {
  const faqs = [
    { q: "Is Colorant safe to use?", a: "Yes. We implement strict security and privacy measures." },
    { q: "Does it affect FPS?", a: "Our solution is built for ultra-low latency and minimal usage." },
    { q: "How do I get support?", a: "Join our Discord or contact us via the dashboard." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">FAQ</h1>
      <div className="join join-vertical w-full">
        {faqs.map((f, i) => (
          <div className="collapse collapse-arrow join-item border border-base-300/40" key={i}>
            <input type="radio" name="faq" defaultChecked={i===0} />
            <div className="collapse-title text-lg font-medium">{f.q}</div>
            <div className="collapse-content text-base-content/70">
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
