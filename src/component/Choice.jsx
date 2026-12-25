export default function Choice({ active, onClick, children }) {
  return (
    <button
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm cursor-pointer transition-colors ${active ? 'border-[#910aff] bg-[#910aff] text-white' : 'border-white/30 bg-black/60 text-gray-300 hover:border-white hover:text-white'}`}
    >
      {children}
    </button>
  )
}
