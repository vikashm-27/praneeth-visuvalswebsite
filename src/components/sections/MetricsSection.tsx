import FadeIn from '../ui/FadeIn'

const metrics = [
  { value: '8+', label: 'Years Crafting Stories' },
  { value: '250+', label: 'Projects Delivered' },
  { value: '40+', label: 'Brands Collaborated' },
  { value: '12', label: 'Countries Shot In' },
]

const MetricsSection = () => {
  return (
    <section className="bg-[#0A0403] relative z-20 px-5 sm:px-8 md:px-12 py-10 sm:py-16 border-y border-[#D48E7C]/15">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, i) => (
          <FadeIn key={metric.label} delay={i * 0.1} y={20}>
            <div className="p-6 sm:p-8 rounded-3xl bg-[#160806]/60 border border-[#D48E7C]/20 backdrop-blur-xl text-center group hover:border-[#D48E7C]/50 hover:bg-[#200B08]/80 transition-all duration-300 shadow-xl">
              <p className="text-4xl sm:text-5xl md:text-6xl font-black gold-gradient-text tracking-tight font-kanit group-hover:scale-105 transition-transform duration-300">
                {metric.value}
              </p>
              <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#CBBBB6]/80 font-medium">
                {metric.label}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export default MetricsSection
