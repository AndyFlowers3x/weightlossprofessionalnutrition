import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { FiAward, FiBookOpen, FiUsers, FiStar } from 'react-icons/fi'

const CREDS = [
    { Icon: FiAward, label: 'Lic. en Nutrición y Dietética' },
    { Icon: FiBookOpen, label: 'Máster en Nutrición Clínica y Deportiva' },
    { Icon: FiStar, label: 'Certificada en Nutrición Integrativa' },
    { Icon: FiUsers, label: '+500 pacientes transformados' },
]

export default function NutritionistProfile() {
    return (
        <section id="nutricionista" style={{ padding: '5rem 1.5rem', background: '#fff' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                <SectionTitle
                    badge="Tu experta"
                    title='Conoce a tu <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">nutricionista</span>'
                    subtitle="Un equipo de profesionales con años de experiencia y cientos de transformaciones exitosas."
                />

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3.5rem', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        style={{ position: 'relative', flexShrink: 0 }}
                    >
                        <div style={{
                            width: 260, height: 320,
                            borderRadius: '2rem',
                            background: 'linear-gradient(135deg, #dcedc8 0%, #a5d6a7 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '6rem',
                            boxShadow: '0 20px 60px rgba(46,125,50,0.2)',
                            position: 'relative',
                        }}>
                            👩‍⚕️
                            {/* Decorative border offset */}
                            <div style={{
                                position: 'absolute', inset: 0, borderRadius: '2rem',
                                border: '3px solid #4CAF50', opacity: 0.4,
                                transform: 'translate(12px, 14px)', zIndex: -1,
                            }} />
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                                position: 'absolute', bottom: -18, right: -18,
                                background: '#fff',
                                borderRadius: '1rem',
                                padding: '0.75rem 1rem',
                                boxShadow: '0 6px 24px rgba(46,125,50,0.15)',
                                border: '1px solid #c8e6c9',
                            }}
                        >
                            <div className="font-poppins" style={{ fontWeight: 800, color: '#2E7D32', fontSize: '1.3rem' }}>9+ años</div>
                            <div style={{ color: '#888', fontSize: '0.75rem' }}>de experiencia</div>
                        </motion.div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        style={{ flex: 1, minWidth: 280 }}
                    >
                        <h3 className="font-poppins" style={{ fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a1a1a', marginBottom: '0.25rem' }}>
                            Dra. Valentina Cruz
                        </h3>
                        <p style={{ color: '#4CAF50', fontWeight: 600, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                            Nutricionista &amp; Dietista Clínica
                        </p>

                        <p style={{ color: '#555', lineHeight: 1.75, marginBottom: '1rem', fontSize: '0.95rem' }}>
                            Con más de 9 años de experiencia, la Dra. Cruz se especializa en diseñar planes
                            nutricionales que van más allá de las calorías. Su enfoque integral combina
                            ciencia, psicología alimentaria y compasión para lograr resultados duraderos.
                        </p>
                        <p style={{ color: '#555', lineHeight: 1.75, marginBottom: '2rem', fontSize: '0.95rem' }}>
                            Ha atendido a más de 500 pacientes con condiciones como obesidad, diabetes,
                            síndrome metabólico y trastornos digestivos, con resultados reconocidos en publicaciones clínicas.
                        </p>

                        {/* Credentials */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
                            {CREDS.map((c) => (
                                <div key={c.label} style={{
                                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                                    background: '#FAFAFA', borderRadius: '0.75rem', padding: '0.75rem',
                                }}>
                                    <div
                                        className="gradient-green"
                                        style={{ width: 36, height: 36, borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                                    >
                                        <c.Icon style={{ color: '#fff', fontSize: '0.9rem' }} />
                                    </div>
                                    <span style={{ fontSize: '0.82rem', color: '#444', fontWeight: 500 }}>{c.label}</span>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn-primary"
                        >
                            Agendar consulta →
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
