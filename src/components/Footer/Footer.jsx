import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__names">
          Дмитро <span className="amp footer__amp">&amp;</span> Світлана
        </p>
        <p className="footer__date">19 · 09 · 2026</p>
        <p className="footer__thanks">
          Дякуємо, що розділили з нами цей особливий день
        </p>
        <p className="footer__sign">З любов'ю</p>
      </div>
    </footer>
  );
};

export default Footer;
