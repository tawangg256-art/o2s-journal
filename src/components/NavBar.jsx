import { useState } from 'react'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b border-neutral-300 bg-[#f8f7f5]">
      <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-4">
        <a href="/" className="text-xl font-semibold text-neutral-900 md:text-2xl">
          O2Skrtt<span className="text-emerald-500">.</span>
        </a>

        {/* Desktop: ปุ่ม Log in / Sign up */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            className="rounded-full border border-neutral-900 px-6 py-2 font-medium text-neutral-900 transition hover:bg-neutral-100"
          >
            Log in
          </button>
          <button
            type="button"
            className="rounded-full bg-neutral-900 px-6 py-2 font-medium text-white transition hover:bg-neutral-700"
          >
            Sign up
          </button>
        </div>

        {/* Mobile: ปุ่มแฮมเบอร์เกอร์ */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 text-neutral-600 md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile: เมนูที่เปิดลงมา */}
      {isOpen && (
        <div className="flex flex-col gap-3 border-t border-neutral-300 px-4 py-4 md:hidden">
          <button
            type="button"
            className="rounded-full border border-neutral-900 px-6 py-2 font-medium text-neutral-900"
          >
            Log in
          </button>
          <button
            type="button"
            className="rounded-full bg-neutral-900 px-6 py-2 font-medium text-white"
          >
            Sign up
          </button>
        </div>
      )}
    </nav>
  )
}

export default NavBar
