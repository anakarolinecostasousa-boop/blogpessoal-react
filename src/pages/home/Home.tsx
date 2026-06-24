import { useState } from 'react'

function Home() {
  const [mensagem, setMensagem] = useState('Bem-vinda ao Blog Pessoal!')

  function exibirMensagem() {
    setMensagem('Que tal compartilhar uma nova postagem hoje?')
  }

  return (
    <>
      <main
        style={{
          minHeight: '100vh',
          backgroundColor: '#f5f5f5',
          fontFamily: 'Arial, Helvetica, sans-serif',
          color: '#1f2937',
        }}
      >
        <section
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '48px',
            minHeight: '100vh',
            padding: '32px',
            flexWrap: 'wrap',
            backgroundColor: '#fff7ed',
          }}
        >
          <div
            style={{
              width: 'min(100%, 560px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: '48px',
                lineHeight: 1.1,
                color: '#7c2d12',
              }}
            >
              Blog Pessoal
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: '22px',
                lineHeight: 1.5,
              }}
            >
              Compartilhe suas ideias, leia novas histórias e acompanhe as
              postagens da comunidade.
            </p>

            <p
              style={{
                margin: 0,
                padding: '16px 20px',
                borderLeft: '5px solid #ea580c',
                backgroundColor: '#ffffff',
                fontSize: '18px',
              }}
            >
              {mensagem}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={exibirMensagem}
                style={{
                  border: 'none',
                  borderRadius: '8px',
                  padding: '14px 22px',
                  backgroundColor: '#ea580c',
                  color: '#ffffff',
                  fontSize: '16px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Nova postagem
              </button>

              <button
                type="button"
                onClick={() => setMensagem('As postagens aparecerão aqui em breve.')}
                style={{
                  border: '2px solid #ea580c',
                  borderRadius: '8px',
                  padding: '12px 20px',
                  backgroundColor: 'transparent',
                  color: '#9a3412',
                  fontSize: '16px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Ver postagens
              </button>
            </div>
          </div>

          <img
            src="https://i.imgur.com/fyfri1v.png"
            alt="Pessoa lendo e escrevendo em um blog"
            style={{
              width: 'min(100%, 420px)',
              height: 'auto',
            }}
          />
        </section>
      </main>
    </>
  )
}

export default Home
