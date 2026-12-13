import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Countdown from "./sections/Countdown/Countdown";
import Gallery from "./sections/Gallery/Gallery";
import Hero from "./sections/Hero/Hero";
import Invitation from "./sections/Invitation/Invitation";
import Social from "./sections/Social/Social";

/*
 * Режим «Дякуємо» (після весілля).
 * Секції запрошення — Schedule, Location, HowToGet — лишаються в src/sections
 * і можуть бути повернені сюди за потреби.
 */
function App() {
  return (
    <div className="page">
      <Header />
      <main className="page__main">
        <Hero />
        <Invitation />
        <Countdown />
        <Gallery />
        <Social />
      </main>
      <Footer />
    </div>
  );
}

export default App;
