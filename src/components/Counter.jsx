import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Counter.css';

function Counter() {
    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);
    const [totalChanges, setTotalChanges] = useState(0);
    const [history, setHistory] = useState([]);

    const displayRef = useRef(null);
    const buttonsRef = useRef(null);
    const titleRef = useRef(null);
    const statsRef = useRef(null);
    const stepRef = useRef(null);

    useEffect(() => {
        const els = [titleRef.current, displayRef.current, stepRef.current, buttonsRef.current, statsRef.current];
        gsap.set(els, { opacity: 0, y: 20 });
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.4 })
            .to(displayRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.1')
            .to(stepRef.current, { opacity: 1, y: 0, duration: 0.35 }, '-=0.2')
            .to(buttonsRef.current, { opacity: 1, y: 0, duration: 0.35 }, '-=0.2')
            .to(statsRef.current, { opacity: 1, y: 0, duration: 0.35 }, '-=0.2');
    }, []);

    const punchNumber = () => {
        gsap.fromTo(displayRef.current,
            { scale: 1.18 },
            { scale: 1, duration: 0.4, ease: 'back.out(2)', overwrite: true }
        );
    };

    const addHistory = (action) => {
        setHistory((prev) => [action, ...prev].slice(0, 4));
    };

    const increment = () => {
        setCount((p) => p + step);
        setTotalChanges((p) => p + 1);
        addHistory(`+${step}`);
        punchNumber();
    };

    const decrement = () => {
        setCount((p) => p - step);
        setTotalChanges((p) => p + 1);
        addHistory(`-${step}`);
        punchNumber();
    };

    const reset = () => {
        setCount(0);
        setTotalChanges((p) => p + 1);
        addHistory('reset');
        gsap.fromTo(displayRef.current,
            { scale: 0.8, rotate: -5 },
            { scale: 1, rotate: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)', overwrite: true }
        );
    };

    const pressBtn = (e) => {
        gsap.fromTo(e.currentTarget,
            { scale: 0.93 },
            { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: true }
        );
    };

    return (
        <div className="counter-card">

            {/* Header */}
            <div className="counter-header" ref={titleRef}>
                <div>
                    <p className="counter-label">COUNTER</p>
                    <p className="counter-desc">Click to increment or decrement</p>
                </div>
                <div className={`counter-badge ${count > 0 ? 'badge-pos' : count < 0 ? 'badge-neg' : 'badge-zero'}`}>
                    {count > 0 ? '↑ Positive' : count < 0 ? '↓ Negative' : '  Neutral'}
                </div>
            </div>

            {/* Big number */}
            <div
                className={`counter-display ${count > 0 ? 'positive' : count < 0 ? 'negative' : ''}`}
                ref={displayRef}
            >
                {count}
            </div>

            {/* Step selector */}
            <div className="step-row" ref={stepRef}>
                <span className="step-label">Step</span>
                {[1, 5, 10].map((s) => (
                    <button
                        key={s}
                        className={`step-btn ${step === s ? 'step-active' : ''}`}
                        onClick={() => setStep(s)}
                    >
                        ×{s}
                    </button>
                ))}
            </div>

            {/* Buttons */}
            <div className="counter-buttons" ref={buttonsRef}>
                <button className="btn btn-decrement" onClick={(e) => { pressBtn(e); decrement(); }}>− Decrement</button>
                <button className="btn btn-reset" onClick={(e) => { pressBtn(e); reset(); }}>↺ Reset</button>
                <button className="btn btn-increment" onClick={(e) => { pressBtn(e); increment(); }}>+ Increment</button>
            </div>

            {/* Stats */}
            <div className="counter-stats" ref={statsRef}>
                <div className="stat-item">
                    <span className="stat-value">{totalChanges}</span>
                    <span className="stat-label">Total Changes</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                    <span className="stat-value">{Math.abs(count)}</span>
                    <span className="stat-label">Abs Value</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item history-item">
                    <span className="stat-label">Recent</span>
                    <div className="history-tags">
                        {history.length === 0
                            ? <span className="history-empty">—</span>
                            : history.map((h, i) => (
                                <span key={i} className={`history-tag ${h === 'reset' ? 'tag-reset' : h.startsWith('+') ? 'tag-pos' : 'tag-neg'}`}>
                                    {h}
                                </span>
                            ))
                        }
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Counter;
