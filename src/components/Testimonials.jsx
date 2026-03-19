import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const TESTIMONIALS = [
    {
        name: 'María González', role: 'Mamá de 2 hijos · 35 años', avatar: '👩',
        rating: 5,
        comment: 'En 3 meses perdí 12 kg sin pasar hambre. Lo mejor es que aprendí a comer bien para siempre. El seguimiento semanal marca la diferencia, nunca me sentí sola.',
        lost: '12 kg', weeks: '12 semanas',
    },
    {
        name: 'Carlos Ramírez', role: 'Ejecutivo · 42 años', avatar: '👨‍💼',
        rating: 5,
        comment: 'Tenía resistencia a la insulina y colesterol alto. Con el plan mis análisis mejoraron en 2 meses. Me siento con más energía que a los 30.',
        lost: '8 kg', weeks: '8 semanas',
    },
    {
        name: 'Ana Martínez', role: 'Corredora amateur · 28 años', avatar: '🏃‍♀️',
        rating: 5,
        comment: 'Quería mejorar mi rendimiento deportivo. El plan fue perfecto — bajé grasa, gané músculo y mis tiempos en carrera mejoraron significativamente.',
        lost: '6 kg grasa', weeks: '10 semanas',
    },
    {
        name: 'Roberto Silva', role: 'Maestro · 50 años', avatar: '👨‍🏫',
        rating: 5,
        comment: 'Llevaba años intentando bajar de peso. Con el plan adaptado a mi rutina por fin lo logré. 15 kg menos y me siento increíble.',
        lost: '15 kg', weeks: '16 semanas',
    },
    {
        name: 'Laura Pérez', role: 'Estudiante · 23 años', avatar: '👩‍🎓',
        rating: 5,
        comment: 'Tenía muchos problemas digestivos y no sabía que eran por mi alimentación. El plan me ayudó a identificar mis intolerancias.',
        lost: '5 kg', weeks: '6 semanas',
    },
]

function Stars({ n }) {
    return (
        <div style={{ display: 'flex', gap: 2 }}>
            {Array.from({ length: n }).map((_, i) => (
                <span key={i} style={{ color: '#f59e0b', fontSize: '0.9rem' }}>★</span>
            ))}
        </div>
    )
}

export default function Testimonials() {
    return (
        <section id="testimonios" style={{ padding: '5rem 1.5rem', background: '#FAFAFA' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="Testimonios"
                    title='Lo que dicen nuestros <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">clientes</span>'
                    subtitle="Historias reales de personas que transformaron su salud con nuestro programa personalizado."
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Swiper
                        modules={[Autoplay, Pagination, A11y]}
                        spaceBetween={24}
                        slidesPerView={1}
                        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                        autoplay={{ delay: 4500, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        style={{ paddingBottom: '3rem' }}
                    >
                        {TESTIMONIALS.map((t) => (
                            <SwiperSlide key={t.name}>
                                <div style={{
                                    background: '#fff',
                                    borderRadius: '1.25rem',
                                    border: '1px solid rgba(165,214,167,0.25)',
                                    boxShadow: '0 4px 24px rgba(46,125,50,0.08)',
                                    padding: '1.75rem',
                                    minHeight: 300,
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}>
                                    {/* Header */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1rem' }}>
                                        <div
                                            className="gradient-green shadow-green"
                                            style={{ width: 48, height: 48, borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}
                                        >
                                            {t.avatar}
                                        </div>
                                        <div>
                                            <div className="font-poppins" style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>{t.name}</div>
                                            <div style={{ fontSize: '0.78rem', color: '#999' }}>{t.role}</div>
                                        </div>
                                    </div>

                                    <Stars n={t.rating} />

                                    <p style={{ color: '#555', fontSize: '0.88rem', lineHeight: 1.7, marginTop: '1rem', flex: 1, fontStyle: 'italic' }}>
                                        "{t.comment}"
                                    </p>

                                    {/* Result tags */}
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                                        <span style={{ background: '#f1f8e9', color: '#2E7D32', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.75rem', borderRadius: '9999px', border: '1px solid #c8e6c9' }}>
                                            📉 {t.lost}
                                        </span>
                                        <span style={{ background: '#eff6ff', color: '#1d4ed8', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.75rem', borderRadius: '9999px', border: '1px solid #bfdbfe' }}>
                                            ⏱ {t.weeks}
                                        </span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
        </section>
    )
}
