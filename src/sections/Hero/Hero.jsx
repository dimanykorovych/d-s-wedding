import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import "./Hero.scss";

import heroBgAvif from "@assets/images/hero-bg.jpg?w=768;1280;1920&format=avif&quality=55&as=srcset";
import heroBgWebp from "@assets/images/hero-bg.jpg?w=768;1280;1920&format=webp&quality=80&as=srcset";
import heroBgJpg from "@assets/images/hero-bg.jpg?w=768;1280;1920&format=jpg&quality=85&as=srcset";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="hero">
      <picture>
        <source srcSet={heroBgAvif} type="image/avif" sizes="100vw" />
        <source srcSet={heroBgWebp} type="image/webp" sizes="100vw" />
        <img
          src={heroBgJpg}
          fetchPriority="high"
          sizes="100vw"
          aria-hidden="true"
          className="hero__bg"
          width={1920}
          height={1080}
          alt=""
        />
      </picture>

      <div className="hero__overlay"></div>

      <div className="hero__container container">
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Ми одружилися
        </motion.p>
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
        >
          <span className="hero__name">Дмитро</span>
          <span className="hero__amp amp amp--hero">&amp;</span>
          <span className="hero__name">Світлана</span>
        </motion.h1>

        <motion.span
          className="hero__ornament"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        <motion.p
          className="hero__date"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          19 · 09 · 2026
        </motion.p>
      </div>

      <motion.a
        href="#thanks"
        className="hero__more"
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <span className="hero__more-inner">
          Гортайте
          <ChevronDown size={18} strokeWidth={1.5} />
        </span>
      </motion.a>
    </section>
  );
};

export default Hero;
