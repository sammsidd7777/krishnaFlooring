import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Link } from "react-router";
import { productsData } from "../../data/productData";
import { CarpetImageViewer, type ViewerImage } from "../components/CarpetImageViewer";
import { CarpetImageGallery } from "../components/CarpetImageGallery";
import { HeroSlider } from "../components/HeroSlider";
import { collectionsHeroConfig } from "../../config/heroSliderConfigs";

export function CollectionsPage() {
  const collections = productsData;
  const viewerImages: ViewerImage[] = collections.flatMap((collection) =>
    (collection.images || []).map((src) => ({
      src,
      title: collection.name,
      category: collection.category,
      description: collection.description,
      priceRange: collection.priceRange,
      features: collection.features,
    })),
  );

  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <div className="legacy-page">
      <HeroSlider config={collectionsHeroConfig} />

      {/* COLLECTION LIST */}
      <section className="py-20 bg-[#0D0D0D]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-20 space-y-24">
          {collections.map((collection, index) => {
            const images = collection.images || [];

            return (
              <motion.article
                key={collection.id}
                id={`collection-${collection.id}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${index % 2 ? "md:grid-flow-dense" : ""}`}
              >
                {/* IMAGE */}
                <div className={`relative group ${index % 2 ? "md:col-start-2" : ""}`}>
                  <CarpetImageGallery
                    key={collection.id}
                    images={images}
                    productName={collection.name}
                    onOpen={(selectedImageIndex) => {
                      const offset = collections
                        .slice(0, index)
                        .reduce((total, item) => total + (item.images?.length || 0), 0);
                      setViewerIndex(offset + selectedImageIndex);
                    }}
                  />

                  {/* Border */}
                  <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#D4AF37]/20 rounded-2xl -z-10"></div>
                </div>

                {/* CONTENT */}
                <div className={index % 2 ? "md:col-start-1 md:row-start-1" : ""}>
                  {/* CATEGORY */}
                  <span className="text-xs tracking-widest text-[#D4AF37] uppercase">
                    {collection.category}
                  </span>

                  <h2
                    className="text-[32px] md:text-[48px] mb-5 text-white font-semibold"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    {collection.name}
                  </h2>

                  <p className="text-[#BFBFBF] mb-6 leading-relaxed">
                    {collection.description}
                  </p>

                  {/* FEATURES */}
                  {collection.features?.length > 0 && (
                    <div className="mb-6 space-y-2">
                      {collection.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Check className="w-4 h-4 text-[#D4AF37]" />
                          <span className="text-[#BFBFBF] text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                 

                  {/* BUTTONS */}
    <div className="flex gap-4 flex-wrap">

  {/* Request Samples */}
  <button
    onClick={() => {
      const phone = "919319106111";

      const message = encodeURIComponent(
        `Hi, I'm interested in ${collection.name}.
I would like to request samples. Please share details.`
      );

      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    }}
    className="group bg-[#D4AF37] text-black px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
  >
    <span className="flex items-center gap-2">
      Request Samples
      <span className="opacity-70 group-hover:translate-x-1 transition">→</span>
    </span>
  </button>

  {/* Get Best Price */}
  <button
    onClick={() => {
      const phone = "919319106111";

      const message = encodeURIComponent(
        `Hi, I'm interested in ${collection.name}.
Please share the best price and available offers.`
      );

      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    }}
    className="group border border-[#D4AF37] text-[#D4AF37] px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:scale-105"
  >
    <span className="flex items-center gap-2">
      Get Best Price
      <span className="opacity-70 group-hover:translate-x-1 transition">→</span>
    </span>
  </button>

  {collection.category === "Carpet" && (
    <Link
      to={`/visualize?carpet=${collection.id}`}
      className="group border border-[#D4AF37] text-[#D4AF37] px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:scale-105 inline-flex items-center"
    >
      <span className="flex items-center gap-2">
        Try in Your Room
        <span className="opacity-70 group-hover:translate-x-1 transition">→</span>
      </span>
    </Link>
  )}

</div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A] text-center">
        <h2 className="text-[36px] md:text-[48px] text-white mb-4">
          Customize My Flooring
        </h2>

        <p className="text-[#BFBFBF] mb-8">
          Our experts will guide you to the perfect flooring solution.
        </p>

        <Link
          to="/contact"
          className="bg-[#D4AF37] text-black px-10 py-4 rounded-lg font-medium hover:scale-105 hover:shadow-lg transition"
        >
          Contact Us
        </Link>
      </section>
      {viewerIndex !== null && (
        <CarpetImageViewer
          images={viewerImages}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </div>
  );
}