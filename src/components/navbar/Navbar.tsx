function Navbar() {
  return (
    <nav className="w-full bg-indigo-900 py-4 text-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-8 text-lg sm:flex-row">
        <span className="font-bold">Blog Pessoal</span>

        <div className="flex gap-4">
          <a href="#" className="hover:underline">
            Home
          </a>
          <a href="#" className="hover:underline">
            Postagens
          </a>
          <a href="#" className="hover:underline">
            Temas
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
