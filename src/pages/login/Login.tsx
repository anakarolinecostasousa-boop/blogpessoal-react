import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="grid min-h-[80vh] grid-cols-1 text-slate-900 lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center gap-8 px-6 py-12">
        <form className="flex w-full max-w-lg flex-col gap-4">
          <h2 className="text-center text-5xl font-bold">Entrar</h2>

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

          <button
            type="button"
            className="rounded bg-indigo-400 py-2 text-xl font-bold text-white hover:bg-indigo-900"
          >
            Entrar
          </button>

          <p className="text-center text-lg">
            Ainda nÃ£o tem uma conta?{' '}
            <Link to="/cadastro" className="font-bold text-indigo-800 hover:underline">
              Cadastre-se
            </Link>
          </p>
        </form>
      </div>

      <div className="hidden bg-[url('https://i.imgur.com/ZZFAmzo.jpg')] bg-cover bg-center bg-no-repeat lg:block" />
    </div>
  )
}

export default Login
