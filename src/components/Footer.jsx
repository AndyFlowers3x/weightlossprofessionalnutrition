import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'
import { GiLeafSwirl } from 'react-icons/gi'
import { motion } from 'framer-motion'

const QUICK = [
    { label: 'Inicio', id: '#inicio' },
    { label: 'Beneficios', id: '#beneficios' },
    { label: 'Cómo funciona', id: '#como-funciona' },
    { label: 'Testimonios', id: '#testimonios' },
    { label: 'Nutricionista', id: '#nutricionista' },
    { label: 'Resultados', id: '#resultados' },
]

const SOCIAL = [
    { Icon: FiInstagram, href: 'https://www.instagram.com/weightlosspronutrition', label: 'Instagram' },
    { Icon: FiFacebook, href: 'https://www.facebook.com/share/18QNkc6i2o/', label: 'Facebook' },
    { Icon: FiTwitter, href: '#', label: 'Twitter' },
]

const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
    return (
        <footer
            role="contentinfo"
            style={{ background: '#111111', color: '#fff', padding: '4rem 1.5rem 2rem' }}
        >
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>

                    {/* Brand */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <button
                            onClick={() => scrollTo('#inicio')}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '1rem' }}
                            aria-label="NutriPlan inicio"
                        >
                            <div
                                className="gradient-green shadow-green"
                                style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <GiLeafSwirl style={{ color: '#fff', fontSize: 20 }} />
                            </div>
                            <span className="font-poppins" style={{ fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>
                                Nutri<span style={{ color: '#4CAF50' }}>Plan</span>
                            </span>
                        </button>

                        <p style={{ color: '#888', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 360, marginBottom: '1.5rem' }}>
                            Planes nutricionales personalizados y acompañamiento profesional para transformar
                            tu salud de manera sostenible. Ciencia + cuidado + resultados.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <a href="mailto:info@weightlossnutrition.com"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#888', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.color = '#4CAF50'}
                                onMouseLeave={e => e.currentTarget.style.color = '#888'}
                            >
                                <FiMail style={{ color: '#4CAF50', flexShrink: 0 }} />
                                info@weightlossnutrition.com
                            </a>
                            <a href="https://wa.me/19039190203"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#888', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.color = '#4CAF50'}
                                onMouseLeave={e => e.currentTarget.style.color = '#888'}
                            >
                                <FiPhone style={{ color: '#4CAF50', flexShrink: 0 }} />
                                (903) 919-0203
                            </a>
                        </div>
                    </div>

                    {/* Nav */}
                    <div>
                        <h4 className="font-poppins" style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fff', marginBottom: '1.25rem' }}>
                            Navegación
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {QUICK.map((l) => (
                                <li key={l.id}>
                                    <button
                                        onClick={() => scrollTo(l.id)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.875rem', transition: 'color 0.2s', fontFamily: 'Inter, sans-serif' }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#888'}
                                    >
                                        {l.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social + Legal */}
                    <div>
                        <h4 className="font-poppins" style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fff', marginBottom: '1.25rem' }}>
                            Síguenos
                        </h4>
                        <div style={{ display: 'flex', gap: '0.625rem', marginBottom: '2rem' }}>
                            {SOCIAL.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    style={{
                                        width: 40, height: 40,
                                        background: '#222', borderRadius: '0.75rem',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#888', textDecoration: 'none', transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#2E7D32'; e.currentTarget.style.color = '#fff' }}
                                    onMouseLeave={e => { e.currentTarget.style.background = '#222'; e.currentTarget.style.color = '#888' }}
                                >
                                    <s.Icon size={17} />
                                </a>
                            ))}
                        </div>

                        <h4 className="font-poppins" style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fff', marginBottom: '1rem' }}>
                            Legal
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {['Política de privacidad', 'Aviso legal', 'Términos de uso'].map((t) => (
                                <li key={t}>
                                    <a href="#" style={{ color: '#888', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s' }}
                                        onMouseEnter={e => e.target.style.color = '#fff'}
                                        onMouseLeave={e => e.target.style.color = '#888'}
                                    >
                                        {t}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{ borderTop: '1px solid #222', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <p style={{ color: '#666', fontSize: '0.82rem' }}>
                        © 2026 NutriPlan — Weightloss Professional Nutrition. Todos los derechos reservados.
                    </p>
                    <p style={{ color: '#666', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Hecho con <span style={{ color: '#ef4444' }}>❤</span> para tu bienestar
                    </p>
                </div>
            </div>
        </footer>
    )
}
