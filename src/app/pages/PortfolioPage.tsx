import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';
import { projectsData } from '../../data/projectsData';
import { HeroSlider } from '../components/HeroSlider';
import { projectsHeroConfig } from '../../config/heroSliderConfigs';

export function PortfolioPage() {
  return (
    <div className="legacy-page bg-[#0D0D0D] min-h-screen">
      <HeroSlider config={projectsHeroConfig} />

      {/* PROJECT GRID */}
      <section className="pb-20" id="projects-grid">
        <div className="max-w-[1200px] mx-auto px-6 md:px-20">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >

                {/* IMAGE GRID */}
                <div className="grid grid-cols-2 gap-3 h-[320px] md:h-[420px]">

                  {/* BIG IMAGE */}
                  <div className="col-span-1 row-span-2 overflow-hidden rounded-2xl relative">
                    <img
                      src={project.images[0]}
                      loading="lazy"
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
                  </div>

                  {/* SMALL TOP */}
                  <div className="overflow-hidden rounded-2xl relative">
                    <img
                      src={project.images[1]}
                      loading="lazy"
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
                  </div>

                  {/* SMALL BOTTOM */}
                  <div className="overflow-hidden rounded-2xl relative">
                    <img
                      src={project.images[2]}
                      loading="lazy"
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
                  </div>

                </div>

                {/* CONTENT */}
                <div className="mt-5">

                  <h3 className="text-[22px] md:text-[28px] text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-[#BFBFBF] text-sm mb-3">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-[#D4AF37]">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {project.year}
                    </span>
                  </div>

                </div>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}