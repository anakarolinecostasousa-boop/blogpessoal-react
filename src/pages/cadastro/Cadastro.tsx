import { Link } from 'react-router-dom'

function Cadastro() {
  return (
    <div className="grid min-h-[80vh] grid-cols-1 text-slate-900 lg:grid-cols-2">
      <div className="hidden bg-[url('https://i.imgur.com/ZZFAmzo.jpg')] bg-cover bg-center bg-no-repeat lg:block" />

      <div className="flex flex-col items-center justify-center gap-8 px-6 py-12">
        <form className="flex w-full max-w-xl flex-col gap-4">
          <h2 className="text-center text-5xl font-bold">Cadastrar</h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="nome" className="text-xl">
              Nome
            </label>
            <input
              id="nome"
              type="text"
              placeholder="Nome"
              className="rounded border-2 border-slate-700 p-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="usuario" className="text-xl">
              UsuÃ¡rio
            </label>
            <input
              id="usuario"
              type="text"
              placeholder="UsuÃ¡rio"
              className="rounded border-2 border-slate-700 p-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="foto" className="text-xl">
              Foto
            </label>
            <input
              id="foto"
              type="text"
              placeholder="Link da foto"
              className="rounded border-2 border-slate-700 p-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="senha" className="text-xl">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              placeholder="Senha"
              className="rounded border-2 border-slate-700 p-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirmarSenha" className="text-xl">
              Confirmar senha
            </label>
            <input
              id="confirmarSenha"
              type="password"
              placeholder="Confirme sua senha"
              className="rounded border-2 border-slate-700 p-2"
            />
          </div>

          <div className="flex justify-around gap-4">
            <Link
              to="/login"
              className="w-1/2 rounded bg-red-400 py-2 text-center text-xl font-bold text-white hover:bg-red-700"
            >
              Cancelar
            </Link>

            <button
              type="button"
              className="w-1/2 rounded bg-indigo-400 py-2 text-xl font-bold text-white hover:bg-indigo-900"
            >
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Cadastro
