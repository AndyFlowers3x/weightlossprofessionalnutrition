import { motion } from 'framer-motion'

/**
 * SectionTitle
 * @param {string}  badge    - small label above heading
 * @param {string}  title    - HTML string (can contain <span> for green highlight)
 * @param {string}  subtitle - plain text subtitle
 * @param {boolean} light    - if true, renders white text (for dark bg sections)
 * @param {boolean} center   - text-align center (default true)
 */
export default function SectionTitle({ badge, title, subtitle, light = false, center = true }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
                marginBottom: '3.5rem',
                textAlign: center ? 'center' : 'left',
            }}
        >
            {badge && (
                <span
                    style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        padding: '0.4rem 1.1rem',
                        borderRadius: '9999px',
                        marginBottom: '1rem',
                        ...(light
                            ? { background: 'rgba(255,255,255,0.18)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }
                            : { background: '#f1f8e9', color: '#2E7D32', border: '1px solid #c8e6c9' }),
                    }}
                >
                    {badge}
                </span>
            )}

            <h2
                className="font-poppins"
                style={{
                    fontWeight: 800,
                    fontSize: 'clamp(1.9rem, 4vw, 3rem)',
                    lineHeight: 1.18,
                    color: light ? '#ffffff' : '#1a1a1a',
                    marginBottom: subtitle ? '1rem' : 0,
                    letterSpacing: '-0.02em',
                }}
                dangerouslySetInnerHTML={{ __html: title }}
            />

            {subtitle && (
                <p
                    style={{
                        fontSize: '1.05rem',
                        color: light ? 'rgba(255,255,255,0.8)' : '#666666',
                        maxWidth: 580,
                        margin: center ? '0 auto' : 0,
                        lineHeight: 1.7,
                    }}
                >
                    {subtitle}
                </p>
            )}
        </motion.div>
    )
}
