import React from "react";

const plansDual = [
  {
    name: "Weekly",
    price: "$4.99",
    note: "Perfect for short-term or trial usage",
    cta: "7-DAY ACCESS",
  },
  {
    name: "Monthly",
    price: "$14.99",
    note: "Our most popular plan for enthusiasts",
    cta: "30-DAY ACCESS",
    popular: true,
  },
  {
    name: "Lifetime",
    price: "$40.99",
    note: "Best value for long-term users",
    cta: "UNLIMITED ACCESS",
  },
];



const Card = ({ plan }) => (
  <div className="relative card bg-base-200/40 border border-base-300/40 rounded-2xl p-6 overflow-hidden">
    {plan.popular && (
      <div className="badge badge-primary absolute left-1/2 -translate-x-1/2 -top-0">
        Popular
      </div>
    )}
    <h4 className="text-base-content/70">{plan.name}</h4>
    <div className="mt-1 text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-pink-400">
      {plan.price}
    </div>
    <p className="mt-2 text-sm text-base-content/70 min-h-10">{plan.note}</p>
    <button className="btn btn-outline mt-6 w-full">{plan.cta}</button>
  </div>
);

const Pricing = () => {
  const plans = plansDual;

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-pink-400">
          Colorant Pricing
        </h1>
        <p className="text-base-content/70 mt-2 max-w-2xl mx-auto">
          Choose the right Colorant solution for your needs with our flexible pricing options.
        </p>

      </header>

      <section className="mt-10">
        <div className="relative card bg-base-200/40 border border-base-300/40 rounded-3xl p-8">
          
          <div className="grid md:grid-cols-3 gap-4 mt-16">
            {plans.map((p, i) => (
              <Card key={i} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="card bg-base-200/40 border border-base-300/40 rounded-2xl p-8 text-center">
          <h3 className="text-xl md:text-2xl font-extrabold">
            Not sure which option is <span className="text-primary">right for you</span>?
          </h3>
          <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
            Join our active Discord community for personalized recommendations, community support, and to connect with other Colorant users.
          </p>
          <a href="#" className="btn btn-primary mt-6">Join our Discord</a>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
