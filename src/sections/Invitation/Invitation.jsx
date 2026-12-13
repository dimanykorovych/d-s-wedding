import { motion } from "framer-motion";

import "./Invitation.scss";

const Invitation = () => {
  return (
    <section id="thanks" className="invitation section">
      <div className="invitation__container container">
        <motion.div
          className="invitation__card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <span className="ornament-band invitation__band invitation__band--top" aria-hidden="true" />
          <span className="ornament-band invitation__band invitation__band--bottom" aria-hidden="true" />

          <h2 className="invitation__title">Дякуємо</h2>

          <div className="invitation__text">
            <p>Дорогі наші гості, ви зробили цей день незабутнім</p>
            <p>Дякуємо за кожну посмішку, теплі слова, танці та обійми</p>
            <p>Для нас велике щастя, що ви були поруч, коли почалася наша родина</p>
          </div>

          <p className="invitation__sign">З любов'ю, Дмитро та Світлана</p>

          <div className="invitation__divider" aria-hidden="true" />

          <div className="invitation__date">
            <div className="invitation__date-side">
              <span className="invitation__date-line" />
              <span className="invitation__date-label">Вересень</span>
            </div>
            <div className="invitation__date-num">19</div>
            <div className="invitation__date-side">
              <span className="invitation__date-line" />
              <span className="invitation__date-label">Субота</span>
            </div>
          </div>
          <div className="invitation__year">2026</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Invitation;
