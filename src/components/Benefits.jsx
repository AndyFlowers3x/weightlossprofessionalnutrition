import SectionTitle from './SectionTitle'
import AnimatedCard from './AnimatedCard'
import { motion } from 'framer-motion'

const BENEFITS = [
    { icon: '🎯', title: 'Plan 100% personalizado', desc: 'Diseñado para tu metabolismo, objetivos y preferencias alimenticias.', gradient: 'linear-gradient(135deg,#2E7D32,#4CAF50)' },
    { icon: '⚡', title: 'Más energía en días', desc: 'Los primeros cambios en energía se sienten en los primeros 7–14 días.', gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
    { icon: '📉', title: 'Control real del peso', desc: 'Aprenderás a manejar tu peso de forma sostenible, sin efecto rebote.', gradient: 'linear-gradient(135deg,#3b82f6,#06b6d4)' },
    { icon: '🥗', title: 'Hábitos saludables', desc: 'Relación positiva con la comida que durará toda la vida.', gradient: 'linear-gradient(135deg,#10b981,#34d399)' },
    { icon: '🧘', title: 'Bienestar integral', desc: 'Mejor sueño, menos inflamación, más concentración y mejor humor.', gradient: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
    { icon: '💬', title: 'Acompañamiento experto', desc: 'Tu nutricionista disponible para resolver dudas y ajustar tu plan.', gradient: 'linear-gradient(135deg,#14b8a6,#4CAF50)' },
]

export default function Benefits() {
    return (
        <section id="beneficios" style={{ padding: '5rem 1.5rem', background: '#fff' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="¿Por qué elegirnos?"
                    title='Beneficios que <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">realmente importan</span>'
                    subtitle="No prometemos milagros. Prometemos un proceso serio con resultados reales y verificables."
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    {BENEFITS.map((b, i) => (
                        <AnimatedCard
                            key={b.title}
                            delay={i * 0.08}
                            style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Hover tint stripe */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, width: 4, height: '100%',
                                background: b.gradient, borderRadius: '1.25rem 0 0 1.25rem',
                            }} />

                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.15 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                style={{
                                    width: 54, height: 54, borderRadius: '0.875rem',
                                    background: b.gradient,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.5rem', marginBottom: '1.25rem',
                                    boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                                }}
                            >
                                {b.icon}
                            </motion.div>

                            <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.05rem', color: '#1a1a1a', marginBottom: '0.6rem' }}>
                                {b.title}
                            </h3>
                            <p style={{ color: '#666', fontSize: '0.875rem', lineHeight: 1.65 }}>{b.desc}</p>
                        </AnimatedCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
