import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import AnimatedCard from './AnimatedCard'
import { FiCheckCircle } from 'react-icons/fi'

const SOLUTIONS = [
    {
        icon: '🧬', title: 'Evaluación nutricional',
        desc: 'Analizamos tu metabolismo, historial de salud, alergias y objetivos para entenderte desde adentro.',
        points: ['Análisis metabólico', 'Historia clínica', 'Alergias e intolerancias'],
    },
    {
        icon: '📋', title: 'Plan 100% personalizado',
        desc: 'Diseñamos un menú adaptado a TI — tu estilo de vida, preferencias y metas concretas.',
        points: ['Menús semanales', 'Recetas adaptadas', 'Macros y porciones'],
    },
    {
        icon: '📊', title: 'Seguimiento continuo',
        desc: 'Te acompañamos semana a semana ajustando el plan según tu progreso real.',
        points: ['Chequeos semanales', 'Ajustes dinámicos', 'Soporte directo'],
    },
    {
        icon: '🏆', title: 'Resultados sostenibles',
        desc: 'No solo perdemos peso — construimos hábitos de por vida para mantener tus logros.',
        points: ['Educación nutricional', 'Hábitos duraderos', 'Mantenimiento del peso'],
    },
]

export default function SolutionSection() {
    return (
        <section id="solucion" style={{ padding: '5rem 1.5rem', background: '#fff' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="Nuestra solución"
                    title='Un enfoque <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">científico y humano</span>'
                    subtitle="No creemos en fórmulas mágicas. Creemos en planes reales diseñados por expertos para personas reales."
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem' }}>
                    {SOLUTIONS.map((s, i) => (
                        <AnimatedCard key={s.title} delay={i * 0.12} style={{ padding: '2rem', display: 'flex', gap: '1.25rem' }}>
                            <div style={{ flexShrink: 0 }}>
                                <div
                                    className="gradient-green shadow-green"
                                    style={{ width: 52, height: 52, borderRadius: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}
                                >
                                    {s.icon}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a', marginBottom: '0.5rem' }}>
                                    {s.title}
                                </h3>
                                <p style={{ color: '#666', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '1rem' }}>{s.desc}</p>
                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                    {s.points.map((pt) => (
                                        <li key={pt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#444' }}>
                                            <FiCheckCircle style={{ color: '#4CAF50', flexShrink: 0 }} />
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </AnimatedCard>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    style={{
                        marginTop: '3.5rem',
                        background: 'linear-gradient(135deg, #f1f8e9 0%, #dcedc8 100%)',
                        borderRadius: '1.5rem',
                        padding: '2.5rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1.5rem',
                    }}
                >
                    <div>
                        <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.4rem', color: '#1b5e20', marginBottom: '0.4rem' }}>
                            ¿Listo para empezar tu transformación?
                        </h3>
                        <p style={{ color: '#2E7D32', fontSize: '0.9rem' }}>Primera consulta sin costo · Sin compromiso · Solo resultados</p>
                    </div>
                    <button
                        onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-primary"
                    >
                        Comenzar ahora →
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
