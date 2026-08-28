interface LiveProjectButtonProps {
  href?: string
  className?: string
}

const LiveProjectButton = ({ href = '#', className = '' }: LiveProjectButtonProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-block rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base text-[#D7E2EA] font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors ${className}`}
    >
      View Project
    </a>
  )
}

export default LiveProjectButton
