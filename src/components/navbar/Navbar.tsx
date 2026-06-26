import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="w-full bg-indigo-900 py-4 text-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-8 text-lg sm:flex-row">
        <Link to="/home" className="text-2xl font-bold hover:underline">
          Blog Pessoal
        </Link>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/home" className="hover:underline">
            Home
          </Link>
          <Link to="/login" className="hover:underline">
            Login
          </Link>
          <Link to="/cadastro" className="hover:underline">
            Cadastro
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
