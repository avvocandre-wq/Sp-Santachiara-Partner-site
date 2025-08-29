import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fade = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Layout({ children }) {
  return (
    <div className='min-h-screen bg-white text-slate-700 font-[Aptos]'>
      <header className='sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-100'>
        <nav className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between'>
          <div className='font-bold text-blue-700'>SP Santachiara & Partner Avvocati</div>
          <div className='hidden md:flex items-center gap-8 text-sm'>
            <Link to='/'>Home</Link>
            <Link to='/studio'>Lo Studio</Link>
            <Link to='/aree'>Aree</Link>
            <Link to='/contatti'>Contatti</Link>
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className='border-t border-slate-200 py-6 text-center text-sm text-slate-500'>
        © {new Date().getFullYear()} SP Santachiara & Partner Avvocati — P.IVA 00000000000
      </footer>
    </div>
  );
}

function HomePage() {
  return (
    <section className='py-20 px-6 max-w-4xl mx-auto'>
      <motion.div initial={fade.hidden} animate={fade.show}>
        <blockquote className='text-xl italic text-slate-600 border-l-4 border-blue-700 pl-4'>
          “Quando la navigazione si fa più pericolosa occorre cercare subito un porto…”<br/>
          <span className='text-sm'>– Seneca</span>
        </blockquote>
        <p className='mt-6 text-lg'>Ogni persona ha la sua storia da raccontare. Noi vi ascolteremo…</p>
      </motion.div>
    </section>
  );
}

function StudioPage() {
  return <section className='py-20 px-6 max-w-4xl mx-auto'><h1>Lo Studio</h1><p>Testo dello Studio…</p></section>;
}
function AreePage() {
  return <section className='py-20 px-6 max-w-4xl mx-auto'><h1>Aree di Specializzazione</h1><p>Elenco aree…</p></section>;
}
function ContattiPage() {
  return <section className='py-20 px-6 max-w-4xl mx-auto'><h1>Contatti</h1><p>Reggio Emilia, Viale Isonzo 72/2 – Tel. 0522/1714908 – studio@studiolegalesantachiara.it</p></section>;
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/studio' element={<StudioPage />} />
          <Route path='/aree' element={<AreePage />} />
          <Route path='/contatti' element={<ContattiPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
