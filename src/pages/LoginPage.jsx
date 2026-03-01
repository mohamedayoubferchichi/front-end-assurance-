import { Link } from 'react-router-dom'

export default function LoginPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Se connecter</h1>
        <p>Accédez à votre espace assuré pour suivre vos dossiers.</p>
        <form className="auth-form">
          <label>
            Email
            <input type="email" placeholder="votre@email.com" />
          </label>
          <label>
            Mot de passe
            <input type="password" placeholder="********" />
          </label>
          <button type="button" className="primary auth-submit">
            Se connecter
          </button>
        </form>
        <p className="auth-switch">
          Pas encore de compte ? <Link to="/creer-compte">Créer un compte</Link>
        </p>
      </section>
    </main>
  )
}
