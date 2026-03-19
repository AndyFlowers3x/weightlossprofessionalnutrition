import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const STEPS = [
    { num: '01', icon: '📝', title: 'Evaluación inicial', desc: 'Completas un formulario y tienes una consulta 1:1 con tu nutricionista para conocer tus objetivos y estilo de vida.' },
    { num: '02', icon: '⚗️', title: 'Diseño de tu plan', desc: 'En 48 horas recibes tu plan nutricional: menús semanales, recetas, porciones y guía de compras personalizada.' },
    { num: '03', icon: '📅', title: 'Seguimiento semanal', desc: 'Cada semana revisamos tu progreso, ajustamos el plan y resolvemos tus dudas. Nunca estás solo en el proceso.' },
    { num: '04', icon: '🏆', title: '¡Resultados reales!', desc: 'Ves y sientes los cambios. Más energía, mejor peso, mejor salud — y hábitos que se mantienen para siempre.' },
]

export default function HowItWorks() {
    return (
        <section id="como-funciona" style={{ padding: '5rem 1.5rem', background: '#FAFAFA' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="El proceso"
                    title='<span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">4 pasos</span> hacia tu mejor versión'
                    subtitle="Un proceso claro, acompañado y efectivo. Sin complicaciones ni tecnicismos."
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', position: 'relative' }}>
                    {STEPS.map((s, i) => (
                        <motion.div
                            key={s.num}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                            {/* Icon circle */}
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                style={{ position: 'relative', marginBottom: '1.5rem' }}
                            >
                                <div
                                    className="gradient-green shadow-green"
                                    style={{
                                        width: 80, height: 80, borderRadius: '1.25rem',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '2rem',
                                    }}
                                >
                                    {s.icon}
                                </div>
                                <span
                                    className="font-poppins"
                                    style={{
                                        position: 'absolute', top: -10, right: -10,
                                        background: '#fff', color: '#2E7D32', fontWeight: 800,
                                        fontSize: '0.7rem', borderRadius: '9999px',
                                        width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)', border: '2px solid #c8e6c9',
                                    }}
                                >
                                    {i + 1}
                                </span>
                            </motion.div>

                            <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a', marginBottom: '0.75rem' }}>
                                {s.title}
                            </h3>
                            <p style={{ color: '#666', fontSize: '0.875rem', lineHeight: 1.7 }}>{s.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    style={{ textAlign: 'center', marginTop: '3.5rem' }}
                >
                    <button
                        onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-primary"
                        style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}
                    >
                        Empezar mi proceso ahora →
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
