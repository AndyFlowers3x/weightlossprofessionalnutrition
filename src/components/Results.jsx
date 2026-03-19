import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionTitle from './SectionTitle'

const STATS = [
    { value: 500, suffix: '+', label: 'Clientes satisfechos', icon: '👥', grad: 'linear-gradient(135deg,#2E7D32,#4CAF50)' },
    { value: 1200, suffix: ' kg', label: 'Perdidos en total', icon: '📉', grad: 'linear-gradient(135deg,#3b82f6,#06b6d4)' },
    { value: 95, suffix: '%', label: 'Tasa de éxito', icon: '🏆', grad: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
    { value: 9, suffix: '+', label: 'Años de experiencia', icon: '⭐', grad: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
]

const BARS = [
    { label: 'Pérdida de peso', pct: 88 },
    { label: 'Mejora de energía', pct: 94 },
    { label: 'Hábitos saludables', pct: 91 },
    { label: 'Satisfacción general', pct: 97 },
]

function CountUp({ to, suffix }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })

    useEffect(() => {
        if (!inView) return
        let cur = 0
        const step = Math.ceil(to / (1800 / 16))
        const timer = setInterval(() => {
            cur = Math.min(cur + step, to)
            setCount(cur)
            if (cur >= to) clearInterval(timer)
        }, 16)
        return () => clearInterval(timer)
    }, [inView, to])

    return (
        <span ref={ref} className="font-poppins" style={{ fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 2.8rem)' }}>
            {count.toLocaleString()}{suffix}
        </span>
    )
}

export default function Results() {
    return (
        <section id="resultados" style={{ padding: '5rem 1.5rem', background: '#FAFAFA' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="Resultados"
                    title='Números que <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">hablan por sí solos</span>'
                    subtitle="Cada número representa una vida transformada. Datos reales de nuestros clientes."
                />

                {/* Stat cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '4rem' }}>
                    {STATS.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: i * 0.1 }}
                            whileHover={{ y: -5, boxShadow: '0 14px 40px rgba(46,125,50,0.18)' }}
                            style={{
                                background: '#fff', borderRadius: '1.25rem',
                                border: '1px solid rgba(165,214,167,0.25)',
                                boxShadow: '0 4px 24px rgba(46,125,50,0.08)',
                                padding: '2rem 1.5rem', textAlign: 'center',
                                transition: 'box-shadow 0.3s',
                            }}
                        >
                            <div style={{
                                width: 54, height: 54, borderRadius: '0.875rem',
                                background: s.grad, display: 'flex', alignItems: 'center',
                                justifyContent: 'center', fontSize: '1.5rem',
                                margin: '0 auto 1rem', boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                            }}>
                                {s.icon}
                            </div>
                            <div style={{
                                background: s.grad,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>
                                <CountUp to={s.value} suffix={s.suffix} />
                            </div>
                            <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '0.4rem' }}>{s.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Progress bars */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: 900, margin: '0 auto' }}>
                    {BARS.map((b, i) => (
                        <motion.div
                            key={b.label}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: i * 0.12 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#444', fontWeight: 500, fontSize: '0.9rem' }}>{b.label}</span>
                                <span style={{ color: '#2E7D32', fontWeight: 700, fontSize: '0.9rem' }}>{b.pct}%</span>
                            </div>
                            <div style={{ height: 12, background: '#e8f5e9', borderRadius: '9999px', overflow: 'hidden' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${b.pct}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.3, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                                    style={{ height: '100%', background: 'linear-gradient(135deg, #2E7D32, #4CAF50)', borderRadius: '9999px' }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
