import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LetterByLetter } from "../../components/LetterByLetter";
import { MENU_DATA } from "../../data/menu";

const CARDS = Object.entries(MENU_DATA).map(([slug, c]) => ({
  slug,
  src: c.card,
  title: c.title,
  // Draw the name for photos without it baked in, and for text-only placeholder cards
  overlay: c.cardTitle ?? (c.card ? undefined : c.title),
  lightTop: c.lightCardTop,
}));

const MenuPage: React.FC = () => {
  return (
    <div className="menu-page pb-10">
      <div className="heading py-16">
        <h1 className="mb-5">
          <LetterByLetter lines={["Crafted to Be Shared"]} align="center" />
        </h1>

        <p className="base-text max-w-[300px] mx-auto text-center">
          A menu designed to surprise, inspire, and leave a lasting impression.
        </p>
      </div>

      <div className="mx-auto w-full px-6 md:px-[3vw]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CARDS.map(({ src, slug, title, overlay, lightTop }, index) => (
            <motion.div
              key={slug}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.15 }}
            >
              <Link
                to={`/menu/${slug}`}
                className="relative block hover:opacity-90 transition-opacity"
                style={{ containerType: "inline-size" }}
              >
                {src ? (
                  <img src={src} alt={title} className="w-full aspect-[434/653] object-cover" />
                ) : (
                  // Placeholder until the client sends a card image for this category
                  <div className="w-full aspect-[434/653] bg-[#32341d]" />
                )}
                {overlay && (
                  // Sized and placed to match the names baked into the other card images
                  <span
                    className="absolute"
                    style={{
                      color: "#ffffff",
                      top: "0",
                      left: "2.4cqw",
                      right: "2.4cqw",
                      fontFamily: "Moche, sans-serif",
                      fontWeight: 400,
                      fontSize: "11.2cqw",
                      lineHeight: "110%",
                      // Keeps the name readable over bright photos (e.g. the backlit spirits shelf)
                      textShadow: lightTop
                        ? "0 0 2px rgba(0,0,0,0.35), 0 1px 18px rgba(0,0,0,0.55)"
                        : "0 1px 14px rgba(0,0,0,0.45)",
                    }}
                  >
                    {overlay}
                  </span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
