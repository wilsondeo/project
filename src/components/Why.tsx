const Why = () => {
  const features = [
    {
      iconUrl:
        "https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Icon-1.png",
      title: "OBJECTIVES",
      description:
        "We partner with our clients to drive their business goals to success! “Partnering growth” is not just a phrase for us; it’s our motto. Our organization is built on a strong foundation that respects both individual and organizational values.",
    },
    {
      iconUrl:
        "https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Icon-2.png",
      title: "MISSION",
      description:
        "We’re geared up to be the pioneers in adding value to every service offering in our portfolio. Collaboration will be the driving force for propelling us toward our goals, fuelled by unwavering integrity and top-notch service to our clients, customers, learners, and vendors.",
    },
  ];

  return (
    <section
      className="py-4 bg-real-estate-light"
      style={{
        backgroundImage:
          "url('https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Bg-2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Content side */}
        <div className="container mx-auto px-4 lg:pl-48 lg:pr-12 order-2 lg:order-1 space-y-12">
          {features.map((feature, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-16 h-20 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    src={feature.iconUrl}
                    alt={feature.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-real-estate-dark">
                  {feature.title}
                </h3>
              </div>
              <p className="text-real-estate-neutral leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Image side (edge-to-edge, no gaps) */}
        <div className="relative order-1 lg:order-2 w-full h-full">
          <img
            src="https://hexalearn.com/wp-content/uploads/2025/08/Img-3.png"
            alt="Modern luxury interior design"
            className="w-full h-full object-cover rounded-l-2xl shadow-[var(--shadow-card)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-real-estate-dark/20 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Why;
