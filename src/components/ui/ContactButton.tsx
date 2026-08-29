interface ContactButtonProps {
  className?: string
  text?: string
}

const ContactButton = ({ className = '', text = 'Start a Project' }: ContactButtonProps) => {
  return (
    <a
      href="#contact"
      className={`inline-block rounded-full px-8 py-3.5 sm:px-10 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-xl cursor-pointer theme-btn ${className}`}
    >
      {text}
    </a>
  )
}

export default ContactButton
