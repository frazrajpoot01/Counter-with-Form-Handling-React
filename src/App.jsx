import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Counter from './components/Counter';
import Form from './components/Form';
import './App.css';

function App() {
  const headerRef = useRef(null);
  const counterPanelRef = useRef(null);
  const formPanelRef = useRef(null);

  useEffect(() => {
    // Set initial state explicitly before animating
    gsap.set([headerRef.current, counterPanelRef.current, formPanelRef.current], {
      opacity: 0,
      y: 30,
    });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.6 } });
    tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.7 })
      .to(counterPanelRef.current, { opacity: 1, y: 0 }, '-=0.4')
      .to(formPanelRef.current, { opacity: 1, y: 0 }, '-=0.4');
  }, []);

  return (
    <div className="app">
      <header className="app-header" ref={headerRef}>
        <h1>Counter <span>&amp;</span> Form</h1>
      </header>

      <main className="app-main">
        <section className="panel" ref={counterPanelRef}>
          <Counter />
        </section>
        <section className="panel" ref={formPanelRef}>
          <Form />
        </section>
      </main>
    </div>
  );
}

export default App;
