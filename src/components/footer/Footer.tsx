import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react'

function Footer() {
  const data = new Date().getFullYear()

  return (
    <footer className="bg-indigo-900 py-4 text-white">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2">
        <p className="text-xl font-bold">Blog Pessoal</p>
        <p className="text-lg">Acesse nossas redes sociais</p>

        <div className="flex gap-2">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <InstagramLogoIcon size={48} weight="bold" />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <LinkedinLogoIcon size={48} weight="bold" />
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            <FacebookLogoIcon size={48} weight="bold" />
          </a>
        </div>

        <p>Blog Pessoal | Copyright: {data}</p>
      </div>
    </footer>
  )
}

export default Footer
