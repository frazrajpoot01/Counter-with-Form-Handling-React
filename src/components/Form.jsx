import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Form.css';

const IconUser = () => (
    <svg className="input-icon" viewBox="0 0 20 20" fill="none">
        <path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" fill="currentColor" />
    </svg>
);

const IconMail = () => (
    <svg className="input-icon" viewBox="0 0 20 20" fill="none">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0 0 16 4H4a2 2 0 0 0-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.118z" fill="currentColor" />
    </svg>
);

const IconArrow = () => (
    <svg className="btn-icon" viewBox="0 0 20 20" fill="none">
        <path d="M10.293 3.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L14.586 11H3a1 1 0 1 1 0-2h11.586l-4.293-4.293a1 1 0 0 1 0-1.414z" fill="currentColor" />
    </svg>
);

const FEATURES = [
    { icon: '🔒', label: 'Private & Secure' },
    { icon: '⚡', label: 'Fast Response' },
    { icon: '✉️', label: 'No Spam, Ever' },
];

function Form() {
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [charCount, setCharCount] = useState(0);

    const headerRef = useRef(null);
    const featureRef = useRef(null);
    const dividerRef = useRef(null);
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const btnRef = useRef(null);
    const privacyRef = useRef(null);
    const bannerRef = useRef(null);
    const nameErrRef = useRef(null);
    const emailErrRef = useRef(null);

    useEffect(() => {
        const items = [
            headerRef.current, featureRef.current, dividerRef.current,
            nameRef.current, emailRef.current, btnRef.current, privacyRef.current,
        ];
        gsap.set(items, { opacity: 0, y: 18 });
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.42 } });
        tl.to(headerRef.current, { opacity: 1, y: 0 })
            .to(featureRef.current, { opacity: 1, y: 0 }, '-=0.2')
            .to(dividerRef.current, { opacity: 1, y: 0, duration: 0.3 }, '-=0.2')
            .to(nameRef.current, { opacity: 1, y: 0 }, '-=0.15')
            .to(emailRef.current, { opacity: 1, y: 0 }, '-=0.28')
            .to(btnRef.current, { opacity: 1, y: 0, ease: 'back.out(1.5)' }, '-=0.2')
            .to(privacyRef.current, { opacity: 1, y: 0, duration: 0.3 }, '-=0.1');
    }, []);

    useEffect(() => {
        if (errors.name && nameErrRef.current)
            gsap.fromTo(nameErrRef.current, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', overwrite: true });
        if (errors.email && emailErrRef.current)
            gsap.fromTo(emailErrRef.current, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', overwrite: true });
    }, [errors]);

    useEffect(() => {
        if (submitted && bannerRef.current)
            gsap.fromTo(bannerRef.current,
                { y: 14, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)', overwrite: true }
            );
    }, [submitted]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (name === 'name') setCharCount(value.length);
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
        if (submitted) setSubmitted(false);
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Full name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        gsap.fromTo(btnRef.current, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)', overwrite: true });
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            gsap.to(btnRef.current, {
                keyframes: [{ x: -8 }, { x: 8 }, { x: -5 }, { x: 5 }, { x: 0 }],
                duration: 0.4, ease: 'power2.inOut', overwrite: true,
            });
            setErrors(validationErrors);
            return;
        }
        setSubmitted(true);
        setFormData({ name: '', email: '' });
        setCharCount(0);
        setErrors({});
    };

    return (
        <div className="form-card">

            {/* Header — no icon badge */}
            <div className="form-header" ref={headerRef}>
                <p className="form-tag">✉ CONTACT</p>
                <h3 className="form-title">Get in Touch</h3>
                <p className="form-subtitle">Fill in your details and we'll get back to you within 24 hours.</p>
            </div>

            {/* Feature chips */}
            <div className="feature-row" ref={featureRef}>
                {FEATURES.map((f) => (
                    <div className="feature-chip" key={f.label}>
                        <span>{f.icon}</span>
                        <span>{f.label}</span>
                    </div>
                ))}
            </div>

            <div className="form-divider" ref={dividerRef} />

            <form onSubmit={handleSubmit} noValidate>

                {/* Name */}
                <div className={`form-group ${errors.name ? 'has-error' : ''}`} ref={nameRef}>
                    <div className="label-row">
                        <label htmlFor="name">Full Name</label>
                        <span className="char-count">{charCount}/50</span>
                    </div>
                    <div className="input-wrapper">
                        <IconUser />
                        <input id="name" type="text" name="name" placeholder="Enter your name"
                            maxLength={50} value={formData.name} onChange={handleChange} />
                    </div>
                    {errors.name && <span className="error-msg" ref={nameErrRef}><span className="error-dot">●</span> {errors.name}</span>}
                </div>

                {/* Email */}
                <div className={`form-group ${errors.email ? 'has-error' : ''}`} ref={emailRef}>
                    <label htmlFor="email">Email Address</label>
                    <div className="input-wrapper">
                        <IconMail />
                        <input id="email" type="email" name="email" placeholder="Enter your email"
                            value={formData.email} onChange={handleChange} />
                    </div>
                    {errors.email && <span className="error-msg" ref={emailErrRef}><span className="error-dot">●</span> {errors.email}</span>}
                </div>

                <button type="submit" className="btn-submit" ref={btnRef}>
                    <span>Send Message</span>
                    <IconArrow />
                </button>

            </form>

            {/* Privacy note */}
            <p className="privacy-note" ref={privacyRef}>
                🔒 Your information is private and never shared with third parties.
            </p>

            {/* Success */}
            {submitted && (
                <div className="submission-result" ref={bannerRef}>
                    <div className="check-icon">✓</div>
                    <div className="result-body">
                        <span className="result-title">Message Sent!</span>
                        <span className="result-sub">We'll get back to you within 24 hours.</span>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Form;
