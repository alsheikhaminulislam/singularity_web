import React from "react";

const testimonials = [
  {
    quote:
      "Support team is goated fr. Had an issue with my setup, DM’d them and they fixed it within minutes. Hardware is rock solid, results speak for themselves.",
    author: "Kudo Shinichi",
    date: "Nov 2024",
  },
  {
    quote:
      "My aim has never been better since using Colorant. The technology is so advanced yet so simple to use. Worth every penny!",
    author: "브이펀치",
    date: "Feb 2025",
  },
  {
    quote:
      "Teammates always ask how I improved so quickly. Colorant’s dual-PC solution runs flawlessly in the background while I dominate every match.",
    author: "Brainless",
    date: "Jan 2025",
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold">The Colorant Experience</h2>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
          Feedback from our growing discord community of passionate gamers
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {testimonials.map((t, idx) => (
          <blockquote key={idx} className="card bg-base-200/40 border border-base-300/40 p-6 rounded-2xl h-full">
            <p className="italic text-base-content/80">“{t.quote}”</p>
            <div className="mt-6 text-sm text-base-content/60">
              <div className="font-semibold">{t.author}</div>
              <div>{t.date}</div>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
