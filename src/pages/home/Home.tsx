import { useState } from 'react'

function Home() {
  const [mensagem, setMensagem] = useState('Bem-vinda ao Blog Pessoal!')

  function exibirMensagem() {
    setMensagem('Que tal compartilhar uma nova postagem hoje?')
  }

  return (
    <main className="grow bg-orange-50 text-slate-800">
      <section className="container mx-auto grid min-h-[calc(100vh-152px)] grid-cols-1 items-center gap-10 px-6 py-10 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl font-bold text-orange-900">Blog Pessoal</h1>

          <p className="text-xl leading-relaxed">
            Compartilhe suas ideias, leia novas histórias e acompanhe as
            postagens da comunidade.
          </p>

          <p className="border-l-4 border-orange-600 bg-white px-4 py-3 text-lg shadow-sm">
            {mensagem}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={exibirMensagem}
              className="rounded bg-orange-600 px-5 py-3 font-bold text-white transition-colors hover:bg-orange-700"
            >
              Nova postagem
            </button>

            <button
              type="button"
              onClick={() => setMensagem('As postagens aparecerão aqui em breve.')}
              className="rounded border-2 border-orange-600 px-5 py-3 font-bold text-orange-800 transition-colors hover:bg-orange-100"
            >
              Ver postagens
            </button>
          </div>
        </div>

        <img
          src="https://i.imgur.com/fyfri1v.png"
          alt="Pessoa lendo e escrevendo em um blog"
          className="mx-auto w-full max-w-md"
        />
      </section>
    </main>
  )
}

export default Home
