import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import ContactMe from './pages/ContactMe';
import NotFound from './pages/NotFound';
import BioContent from './components/BioContent';
import ContactForm from './components/ContactForm';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <Navbar />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <>
              <Home />
              <BioContent />
            </>
          } />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/contact" element={
            <>
              <ContactMe />
              <ContactForm />
            </>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}
