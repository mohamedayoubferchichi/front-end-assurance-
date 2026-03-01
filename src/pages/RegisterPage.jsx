import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Créer un compte</h1>
        <p>Inscrivez-vous pour déclarer un sinistre en ligne.</p>
        <form className="auth-form">
          <label>
            Nom
            <input type="text" name="nom" placeholder="Votre nom" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="votre@email.com" />
          </label>
          <label>
            Mot de passe
            <input type="password" name="password" placeholder="********" />
          </label>
          <label>
            CIN
            <input type="text" name="cin" placeholder="Votre CIN" />
          </label>
          <label>
            Numéro de contrat
            <input type="text" name="numeroContrat" placeholder="Votre numéro de contrat" />
          </label>
          <button type="button" className="primary auth-submit">
            Créer un compte
          </button>
        </form>
        <p className="auth-switch">
          Vous avez déjà un compte ? <Link to="/se-connecter">Se connecter</Link>
        </p>
      </section>
    </main>
  )
}
