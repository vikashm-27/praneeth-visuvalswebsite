interface ContactButtonProps {
  className?: string
  text?: string
}

const ContactButton = ({ className = '', text = 'Start a Project' }: ContactButtonProps) => {
  return (
    <a
      href="#contact"
      className={`inline-block rounded-full px-8 py-3.5 sm:px-10 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#140806] transition-all duration-300 hover:scale-105 shadow-xl cursor-pointer ${className}`}
      style={{
        background: 'linear-gradient(135deg, #FFF0EC 0%, #F5D2C7 50%, #E2A995 100%)',
        boxShadow: '0 8px 25px rgba(226, 169, 149, 0.35)',
        border: '1px solid rgba(255, 255, 255, 0.7)',
      }}
    >
      {text}
    </a>
  )
}

export default ContactButton
