import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

/* Floating decorative blob */
function Blob({ w, h, top, left, right, bottom, delay }) {
    return (
        <motion.div
            animate={{ y: [0, -24, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 8 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
            style={{
                position: 'absolute', width: w, height: h,
                top, left, right, bottom,
                background: 'rgba(255,255,255,0.07)',
                filter: 'blur(48px)',
                borderRadius: '50%',
                pointerEvents: 'none',
            }}
        />
    )
}

/* Floating food emoji */
function FloatingEmoji({ emoji, style, delay }) {
    return (
        <motion.span
            animate={{ y: [0, -16, 0], rotate: [0, 8, -4, 0] }}
            transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
            style={{
                position: 'absolute',
                fontSize: '2.5rem',
                pointerEvents: 'none',
                userSelect: 'none',
                filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))',
                ...style,
            }}
            className="hidden md:block"
        >
            {emoji}
        </motion.span>
    )
}

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.16 } } }
const fadeUp = {
    hidden: { opacity: 0, y: 48 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
}

const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

const STATS = [
    { value: '+500', label: 'Clientes satisfechos' },
    { value: '+1200 kg', label: 'Perdidos en total' },
    { value: '95%', label: 'Tasa de éxito' },
    { value: '9+', label: 'Años de experiencia' },
]

export default function Hero() {
    return (
        <section
            id="inicio"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                paddingTop: '80px',
                background: 'linear-gradient(135deg, #1b5e20 0%, #2E7D32 40%, #388E3C 75%, #43A047 100%)',
            }}
        >
            {/* Background blobs */}
            <Blob w={500} h={500} top="-10%" left="-10%" delay={0} />
            <Blob w={380} h={380} bottom="-5%" right="-8%" delay={2} />
            <Blob w={220} h={220} top="40%" left="55%" delay={1} />

            {/* Floating emojis */}
            <FloatingEmoji emoji="🥦" style={{ top: '18%', left: '5%' }} delay={0} />
            <FloatingEmoji emoji="🍎" style={{ top: '25%', right: '6%' }} delay={0.8} />
            <FloatingEmoji emoji="🥑" style={{ bottom: '20%', left: '8%' }} delay={1.6} />
            <FloatingEmoji emoji="🍋" style={{ bottom: '14%', right: '10%' }} delay={0.4} />
            <FloatingEmoji emoji="🌿" style={{ top: '60%', left: '4%' }} delay={1.2} />
            <FloatingEmoji emoji="🫐" style={{ top: '12%', right: '20%' }} delay={2.2} />

            {/* Content */}
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '4rem 1.5rem', position: 'relative', zIndex: 10, width: '100%' }}>
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    style={{ textAlign: 'center', maxWidth: 860, margin: '0 auto' }}
                >
                    {/* Badge */}
                    <motion.div variants={fadeUp}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            background: 'rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255,255,255,0.25)',
                            borderRadius: '9999px',
                            padding: '0.5rem 1.25rem',
                            color: '#ffffff',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            marginBottom: '1.5rem',
                        }}>
                            🌱 La mejor forma de comezar tu dia
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeUp}
                        className="font-poppins"
                        style={{
                            fontWeight: 900,
                            fontSize: 'clamp(2.25rem, 6vw, 4.25rem)',
                            lineHeight: 1.12,
                            color: '#ffffff',
                            marginBottom: '1.5rem',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Transforma tu salud con un{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #A5D6A7 0%, #ffffff 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            plan nutricional
                        </span>{' '}
                        personalizado
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeUp}
                        style={{
                            color: 'rgba(255,255,255,0.88)',
                            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                            lineHeight: 1.7,
                            maxWidth: 620,
                            margin: '0 auto 2.5rem',
                        }}
                    >
                        Diseñamos planes de alimentación únicos para cada persona.
                        Sin dietas genéricas, sin restricciones extremas — solo resultados reales y sostenibles.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeUp}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}
                    >
                        <button
                            onClick={() => scrollTo('#contacto')}
                            className="btn-primary"
                            id="hero-cta-main"
                            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
                        >
                            Quiero mi plan gratis <FiArrowRight />
                        </button>
                        <button
                            onClick={() => scrollTo('#como-funciona')}
                            className="btn-ghost"
                            id="hero-cta-learn"
                            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
                        >
                            ¿Cómo funciona?
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        variants={fadeUp}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                            gap: '1rem',
                            marginTop: '4rem',
                        }}
                    >
                        {STATS.map((s) => (
                            <div
                                key={s.label}
                                style={{
                                    background: 'rgba(255,255,255,0.12)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '1rem',
                                    padding: '1.25rem 1rem',
                                    textAlign: 'center',
                                }}
                            >
                                <div
                                    className="font-poppins"
                                    style={{ fontWeight: 800, fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: '#ffffff', marginBottom: 4 }}
                                >
                                    {s.value}
                                </div>
                                <div style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.8rem' }}>{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Wave divider */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
                <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 90 }}>
                    <path d="M0,45 C360,90 1080,0 1440,45 L1440,90 L0,90 Z" fill="#ffffff" />
                </svg>
            </div>
        </section>
    )
}
