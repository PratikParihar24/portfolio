import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Send, CheckCircle, Loader2 } from 'lucide-react'
import content from '../../data/content.json'

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const { contact } = content

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')

    const form = e.currentTarget
    const formData = new FormData(form)
    const accessKey = contact.formEndpoint?.trim() || "c4c1dfb0-022e-4bda-8077-a21d2fbb491c"

    formData.append("access_key", accessKey)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setStatus('success')
        form.reset()
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        console.error('Web3Forms error:', data)
        setStatus('idle')
        alert(data.message || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setStatus('idle')
      alert('Network error. Please try again or email directly.')
    }
  }

  return (
    <section id="contact" className="py-10 sm:py-12 max-w-3xl mx-auto px-4 sm:px-6">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-3xl md:text-4xl font-curvy tracking-wide text-center mb-8"
        style={{ 
          fontFamily: "'Caveat', cursive",
          color: 'var(--accent-color)',
          textShadow: '0 0 15px rgba(34, 197, 94, 0.15)'
        }}
      >
        Let's connect and build something together... ↓
      </motion.h2>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-5 sm:p-8"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative">
          <input 
            name="name"
            required type="text" placeholder="Name" 
            className="p-3 rounded-lg focus:outline-none transition-colors"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--text-main)' 
            }}
          />
          <input 
            name="email"
            required type="email" placeholder="Email" 
            className="p-3 rounded-lg focus:outline-none transition-colors"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--text-main)' 
            }}
          />
          <textarea 
            name="message"
            required placeholder="Message" rows={5} 
            className="p-3 rounded-lg focus:outline-none transition-colors"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--text-main)' 
            }}
          ></textarea>
          
          <motion.button 
            type="submit" 
            disabled={status !== 'idle'}
            whileHover={status === 'idle' ? { scale: 1.02 } : {}}
            whileTap={status === 'idle' ? { scale: 0.98 } : {}}
            className={`py-3 rounded-lg font-bold transition-all mt-4 flex items-center justify-center gap-2 ${
              status === 'success' 
                ? 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
                : 'bg-accent glow-effect hover:glow-hover text-[#09090B]'
            } disabled:opacity-80 disabled:cursor-not-allowed`}
          >
            {status === 'idle' && (
              <>
                <Send size={18} />
                <span>Send Message</span>
              </>
            )}
            {status === 'submitting' && (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Sending...</span>
              </>
            )}
            {status === 'success' && (
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                className="flex items-center gap-2"
              >
                <CheckCircle size={18} />
                <span>Sent Successfully!</span>
              </motion.div>
            )}
          </motion.button>
        </form>
      </motion.div>

      {/* Social Links */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8"
      >
        <a 
          href={contact.socialLinks.github}
          target="_blank" 
          rel="noreferrer"
          aria-label="GitHub Profile"
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg glass-panel"
        >
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="w-5 h-5" />
          <span className="font-medium text-sm" style={{ color: 'var(--text-main)' }}>GitHub</span>
          <ExternalLink size={14} style={{ color: 'var(--secondary-color)' }} />
        </a>
        <a 
          href={contact.socialLinks.linkedin}
          target="_blank" 
          rel="noreferrer"
          aria-label="LinkedIn Profile"
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg glass-panel"
        >
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" className="w-5 h-5" />
          <span className="font-medium text-sm" style={{ color: 'var(--text-main)' }}>LinkedIn</span>
          <ExternalLink size={14} style={{ color: 'var(--secondary-color)' }} />
        </a>
        <a 
          href={contact.socialLinks.leetcode}
          target="_blank" 
          rel="noreferrer"
          aria-label="LeetCode Profile"
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg glass-panel"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="#FFA116" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
          </svg>
          <span className="font-medium text-sm" style={{ color: 'var(--text-main)' }}>LeetCode</span>
          <ExternalLink size={14} style={{ color: 'var(--secondary-color)' }} />
        </a>
      </motion.div>
    </section>
  )
}
