import { Link } from 'react-router-dom'

const AuthPage = ({
  role = 'user',
  type = 'login',
  eyebrow,
  title,
  subtitle,
  brandHeadline,
  brandCopy,
  fields = [],
  buttonLabel,
  footerText,
  footerLinkTo,
  footerLinkText,
  showTerms = false,
  showForgotPassword = false,
  socialText = 'Continue with Google'
}) => {
  const isRegister = type === 'register'
  const switchPath = role === 'user' ? `/food-partner/${type}` : `/user/${type}`

  return (
    <div className="auth-shell">
      <aside className="auth-brand">
        <div className="auth-logo">
          <span className="auth-logo-mark">🍽️</span>
          FoodReel
        </div>

        <div className="auth-brand-copy">
          <h2>{brandHeadline}</h2>
          <p>{brandCopy}</p>
        </div>

        <div className="auth-brand-foot">© {new Date().getFullYear()} FoodReel. All rights reserved.</div>
      </aside>

      <main className="auth-panel">
        <div className="auth-form-wrap">
          <div className="auth-top-row">
            <div className="auth-logo-compact d-lg-none">
              <span className="auth-logo-mark">🍽️</span>
              FoodReel
            </div>

            <div className="role-switch ms-auto">
              <Link to={role === 'user' ? `/user/${type}` : `/user/${type}`} className={role === 'user' ? 'active' : ''}>
                User
              </Link>
              <Link to={switchPath} className={role === 'food-partner' ? 'active' : ''}>
                Partner
              </Link>
            </div>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">{eyebrow}</span>
            <h1 className="auth-title">{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
          </div>

          <form className="auth-form">
            {fields.map((field, index) => (
              <div className="form-field" key={`${field.label}-${index}`}>
                <label className="form-label">{field.label}</label>
                <input type={field.type || 'text'} className="form-control" placeholder={field.placeholder || ''} />
              </div>
            ))}

            <div className="auth-options-row">
              {isRegister ? (
                showTerms ? (
                  <label className="auth-check">
                    <input type="checkbox" className="form-check-input" />
                    I agree to the Terms &amp; Privacy Policy
                  </label>
                ) : null
              ) : (
                <>
                  <label className="auth-check">
                    <input type="checkbox" className="form-check-input" />
                    Remember me
                  </label>
                  {showForgotPassword ? (
                    <Link to="#" className="auth-forgot">
                      Forgot password?
                    </Link>
                  ) : null}
                </>
              )}
            </div>

            <button type="button" className="btn btn-primary auth-submit">
              {buttonLabel}
            </button>
          </form>

          <div className="auth-divider">or continue with</div>

          <button type="button" className="auth-social">
            <span aria-hidden="true">G</span>
            {socialText}
          </button>

          <div className="auth-footer">
            <span>{footerText}</span>{' '}
            <Link to={footerLinkTo} className="auth-link">
              {footerLinkText}
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AuthPage
