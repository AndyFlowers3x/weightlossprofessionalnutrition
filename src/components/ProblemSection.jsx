import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import AnimatedCard from './AnimatedCard'

const PROBLEMS = [
    {
        icon: './assets/index/img1.png',
        title: 'Falta de energía',
        desc: 'Te sientes agotado todo el día. La mala nutrición drena tu vitalidad sin que lo notes.'
    },
    {
        icon: '../assets/index/img2.png',
        title: 'Aumento de peso',
        desc: 'El peso no para de subir aunque hagas dieta. Sin un plan personalizado el cuerpo no responde.'
    },
    {
        icon: '../assets/index/img3.png',
        title: 'Dietas que no funcionan',
        desc: 'Probaste mil dietas y ninguna dio resultado. Las genéricas ignoran tu metabolismo único.'
    },
    {
        icon: '../assets/index/img4.png',
        title: 'Mala alimentación',
        desc: 'Sabes que deberías comer mejor pero la información confusa hace todo más difícil.'
    }
];
export default function ProblemSection() {
    return (
        <section id="problemas" style={{ padding: '5rem 1.5rem', background: '#FAFAFA' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <SectionTitle
                    badge="¿Te identificas?"
                    title='¿Estás luchando con <span style="background:linear-gradient(135deg,#2E7D32,#4CAF50);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">estos problemas</span>?'
                    subtitle="Millones de personas enfrentan estos obstáculos cada día. Tú no estás solo — y tienen solución."
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem' }}>
                    {PROBLEMS.map((p, i) => (
                        <AnimatedCard key={p.title} delay={i * 0.1} style={{ padding: '2rem', textAlign: 'center' }}>
                            <motion.div
                                whileHover={{ scale: 1.2, rotate: 8 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                style={{ fontSize: '3rem', marginBottom: '1.25rem' }}
                            >
                                {p.icon}
                            </motion.div>
                            <h3
                                className="font-poppins"
                                style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a', marginBottom: '0.75rem' }}
                            >
                                {p.title}
                            </h3>
                            <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.65 }}>{p.desc}</p>
                        </AnimatedCard>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}
                >
                    <div style={{
                        display: 'inline-flex', alignItems: 'flex-start', gap: '0.75rem',
                        background: '#fff5f5', border: '1px solid #fecaca',
                        borderRadius: '1rem', padding: '1rem 1.5rem',
                        color: '#dc2626', fontSize: '0.875rem', fontWeight: 500,
                        maxWidth: 580, lineHeight: 1.6,
                    }}>
                        ⚠️ Si no atiendes tu nutrición ahora, estos problemas solo empeorarán. La buena noticia: tienen solución.
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
