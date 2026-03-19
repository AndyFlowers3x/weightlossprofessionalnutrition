import { motion } from 'framer-motion'

export default function AnimatedCard({ children, delay = 0, className = '', style = {} }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay, ease: 'easeOut' }}
            whileHover={{ y: -6, boxShadow: '0 16px 44px rgba(46,125,50,0.18)' }}
            className={className}
            style={{
                background: '#fff',
                borderRadius: '1.25rem',
                border: '1px solid rgba(165,214,167,0.25)',
                boxShadow: '0 4px 24px rgba(46,125,50,0.08)',
                transition: 'box-shadow 0.3s ease',
                overflow: 'hidden',
                ...style,
            }}
        >
            {children}
        </motion.div>
    )
}
