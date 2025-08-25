import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import Service from './components/service/Service';
import Testimonial from './components/testimonial/Testimonial';
import Trusted from './components/trusted/Trusted';


function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trusted />
        <Service />
        <Testimonial />
      </main>
      <Footer />
    </>
  );
}

export default App;
