import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { GiLeafSwirl } from 'react-icons/gi'

const NAV_LINKS = [
    { label: 'Inicio', id: '#inicio' },
    { label: 'Beneficios', id: '#beneficios' },
    { label: 'Cómo funciona', id: '#como-funciona' },
    { label: 'Testimonios', id: '#testimonios' },
    { label: 'Nutricionista', id: '#nutricionista' },
    { label: 'Contacto', id: '#contacto' },
]

const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    const navBg = scrolled ? 'rgba(255,255,255,0.97)' : 'transparent'
    const shadow = scrolled ? '0 2px 20px rgba(46,125,50,0.12)' : 'none'
    const textCls = scrolled ? '#333333' : '#ffffff'
    const bdrCls = scrolled ? '1px solid rgba(165,214,167,0.3)' : '1px solid transparent'

    return (
        <>
            {/* ── Main nav bar ── */}
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
                    background: navBg, boxShadow: shadow, borderBottom: bdrCls,
                    backdropFilter: scrolled ? 'blur(12px)' : 'none',
                    transition: 'all 0.35s ease',
                }}
            >
                <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

                        {/* Logo */}
                        <button
                            onClick={() => scrollTo('#inicio')}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
                            aria-label="Ir al inicio"
                        >
                            <div
                                className="gradient-green shadow-green"
                                style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <GiLeafSwirl style={{ color: '#fff', fontSize: 20 }} />
                            </div>
                            <span
                                className="font-poppins"
                                style={{ fontWeight: 700, fontSize: '1.2rem', color: textCls, transition: 'color 0.3s' }}
                            >
                                Nutri<span style={{ color: scrolled ? '#4CAF50' : '#A5D6A7' }}>Plan</span>
                            </span>
                        </button>

                        {/* Desktop links */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }} className="hidden md:flex">
                            {NAV_LINKS.map((l) => (
                                <button
                                    key={l.id}
                                    onClick={() => scrollTo(l.id)}
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        color: textCls, fontWeight: 500, fontSize: '0.875rem',
                                        transition: 'color 0.2s', fontFamily: 'Inter, sans-serif',
                                    }}
                                    onMouseEnter={(e) => (e.target.style.color = '#4CAF50')}
                                    onMouseLeave={(e) => (e.target.style.color = textCls)}
                                >
                                    {l.label}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollTo('#contacto')}
                                className="btn-primary"
                                style={{ padding: '0.6rem 1.4rem', fontSize: '0.875rem', borderRadius: '0.75rem' }}
                            >
                                Comenzar →
                            </button>
                        </div>

                        {/* Hamburger */}
                        <button
                            className="md:hidden"
                            onClick={() => setOpen(!open)}
                            style={{
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: textCls, padding: '0.5rem',
                            }}
                            aria-label="Menú"
                        >
                            {open ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        key="drawer"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22 }}
                        style={{
                            position: 'fixed', top: 68, left: 0, right: 0, zIndex: 49,
                            background: 'rgba(255,255,255,0.98)',
                            backdropFilter: 'blur(12px)',
                            borderBottom: '1px solid rgba(165,214,167,0.3)',
                            padding: '1.5rem',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                        }}
                    >
                        {NAV_LINKS.map((l) => (
                            <button
                                key={l.id}
                                onClick={() => { scrollTo(l.id); setOpen(false) }}
                                style={{
                                    display: 'block', width: '100%', textAlign: 'left',
                                    padding: '0.875rem 0', background: 'none', border: 'none', cursor: 'pointer',
                                    borderBottom: '1px solid #f0f0f0', color: '#333', fontWeight: 500,
                                    fontFamily: 'Inter, sans-serif', fontSize: '0.95rem',
                                }}
                            >
                                {l.label}
                            </button>
                        ))}
                        <button
                            onClick={() => { scrollTo('#contacto'); setOpen(false) }}
                            className="btn-primary"
                            style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}
                        >
                            Comenzar ahora →
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
