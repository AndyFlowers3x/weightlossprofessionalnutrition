import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import SectionTitle from './SectionTitle'
import { FiUser, FiMail, FiTarget, FiCheckCircle } from 'react-icons/fi'

const OBJECTIVES = [
    'Bajar de peso',
    'Ganar músculo',
    'Mejorar digestión',
    'Aumentar energía',
    'Control de glucosa',
    'Alimentación saludable general',
]

const PERKS = [
    'Primera consulta gratuita',
    'Plan personalizado en 48 h',
    'Seguimiento semanal incluido',
    'Sin contratos ni compromisos',
]

export default function CTA() {
    const [done, setDone] = useState(false)
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    const onSubmit = async (data) => {
        await new Promise((r) => setTimeout(r, 1100))
        console.log('Lead:', data)
        setDone(true)
    }

    const inputStyle = (hasErr) => ({
        width: '100%',
        paddingLeft: '2.75rem',
        paddingRight: '1rem',
        paddingTop: '0.875rem',
        paddingBottom: '0.875rem',
        borderRadius: '0.75rem',
        border: `1.5px solid ${hasErr ? '#fca5a5' : '#e5e7eb'}`,
        outline: 'none',
        fontSize: '0.9rem',
        color: '#333',
        fontFamily: 'Inter, sans-serif',
        background: '#fff',
        transition: 'border-color 0.2s',
    })

    return (
        <section
            id="contacto"
            style={{
                padding: '5rem 1.5rem',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1b5e20 0%, #2E7D32 50%, #388E3C 100%)',
            }}
        >
            {/* Background blobs */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-20%', left: '-15%', width: 500, height: 500, background: 'rgba(255,255,255,0.05)', borderRadius: '50%', filter: 'blur(60px)' }} />
                <div style={{ position: 'absolute', bottom: '-15%', right: '-12%', width: 400, height: 400, background: 'rgba(255,255,255,0.04)', borderRadius: '50%', filter: 'blur(50px)' }} />
            </div>

            <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', justifyContent: 'center' }}>

                    {/* Left copy */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        style={{ flex: 1, minWidth: 280, color: '#fff' }}
                    >
                        <span style={{
                            display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                            textTransform: 'uppercase', padding: '0.4rem 1.1rem', borderRadius: '9999px', marginBottom: '1.25rem',
                            background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
                        }}>
                            Empieza hoy
                        </span>

                        <h2 className="font-poppins" style={{ fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                            Tu transformación<br />
                            <span style={{ color: '#A5D6A7' }}>comienza ahora</span>
                        </h2>

                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                            Completa el formulario y nuestro equipo te contactará en menos de 24 horas para
                            agendar tu primera consulta <strong style={{ color: '#fff' }}>sin costo</strong>.
                        </p>

                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                            {PERKS.map((p) => (
                                <li key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem' }}>
                                    <FiCheckCircle style={{ color: '#A5D6A7', fontSize: '1.1rem', flexShrink: 0 }} />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Right form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        style={{ flex: 1, minWidth: 300, maxWidth: 440 }}
                    >
                        {done ? (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{
                                    background: '#fff', borderRadius: '1.5rem',
                                    padding: '3rem 2rem', textAlign: 'center',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                                }}
                            >
                                <div style={{ fontSize: '4rem', marginBottom: '1.25rem' }}>🎉</div>
                                <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#2E7D32', marginBottom: '0.75rem' }}>
                                    ¡Recibimos tu solicitud!
                                </h3>
                                <p style={{ color: '#666', lineHeight: 1.7 }}>
                                    Te contactaremos en menos de 24 horas para agendar tu consulta gratuita. ¡Prepárate para transformar tu vida!
                                </p>
                            </motion.div>
                        ) : (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                style={{
                                    background: '#fff', borderRadius: '1.5rem',
                                    padding: '2.25rem', display: 'flex', flexDirection: 'column', gap: '1.25rem',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                                }}
                            >
                                <div>
                                    <h3 className="font-poppins" style={{ fontWeight: 700, fontSize: '1.25rem', color: '#1a1a1a', marginBottom: '0.25rem' }}>
                                        Solicitar consulta gratuita
                                    </h3>
                                    <p style={{ color: '#999', fontSize: '0.82rem' }}>Sin costo · Sin compromiso · En 24 h te respondemos</p>
                                </div>

                                {/* Name */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#444', marginBottom: '0.4rem' }}>
                                        Nombre completo
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <FiUser style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                                        <input
                                            id="form-name"
                                            type="text"
                                            placeholder="Tu nombre"
                                            aria-label="Nombre completo"
                                            style={inputStyle(errors.name)}
                                            {...register('name', { required: 'Por favor ingresa tu nombre' })}
                                        />
                                    </div>
                                    {errors.name && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.name.message}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#444', marginBottom: '0.4rem' }}>
                                        Correo electrónico
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <FiMail style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                                        <input
                                            id="form-email"
                                            type="email"
                                            placeholder="tucorreo@ejemplo.com"
                                            aria-label="Correo electrónico"
                                            style={inputStyle(errors.email)}
                                            {...register('email', {
                                                required: 'Por favor ingresa tu correo',
                                                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Ingresa un correo válido' },
                                            })}
                                        />
                                    </div>
                                    {errors.email && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.email.message}</p>}
                                </div>

                                {/* Objective */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#444', marginBottom: '0.4rem' }}>
                                        Objetivo nutricional
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <FiTarget style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                                        <select
                                            id="form-objective"
                                            aria-label="Objetivo nutricional"
                                            style={{ ...inputStyle(errors.objective), appearance: 'none', cursor: 'pointer' }}
                                            {...register('objective', { required: 'Selecciona tu objetivo' })}
                                        >
                                            <option value="">Selecciona tu objetivo principal</option>
                                            {OBJECTIVES.map((o) => <option key={o} value={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    {errors.objective && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.objective.message}</p>}
                                </div>

                                <button
                                    type="submit"
                                    id="form-submit"
                                    disabled={isSubmitting}
                                    className="btn-primary"
                                    style={{ width: '100%', padding: '1rem', fontSize: '0.95rem', justifyContent: 'center', marginTop: '0.25rem' }}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg style={{ animation: 'spin 1s linear infinite', width: 20, height: 20 }} viewBox="0 0 24 24" fill="none">
                                                <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
                                                <path d="M4 12a8 8 0 018-8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
                                            </svg>
                                            Enviando…
                                        </>
                                    ) : 'Quiero mi consulta gratuita →'}
                                </button>

                                <p style={{ textAlign: 'center', color: '#bbb', fontSize: '0.77rem' }}>
                                    🔒 Tus datos están protegidos. No compartimos información con terceros.
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </section>
    )
}
