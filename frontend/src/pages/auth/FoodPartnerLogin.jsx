import AuthPage from '../../components/AuthPage.jsx'

const FoodPartnerLogin = () => (
  <AuthPage
    type="login"
    role="food-partner"
    eyebrow="FoodReel · Partner"
    title="Partner access"
    subtitle="Sign in to keep your menu, orders, and updates in one place."
    brandHeadline="Put your kitchen in front of hungry guests."
    brandCopy="Share short food reels, manage your menu, and grow your orders from one simple dashboard."
    fields={[
      { label: 'Email address', type: 'email', placeholder: 'partner@example.com' },
      { label: 'Password', type: 'password', placeholder: 'Enter your password' }
    ]}
    buttonLabel="Log in as Partner"
    footerText="New here?"
    footerLinkTo="/food-partner/register"
    footerLinkText="Create account"
    showForgotPassword
  />
)

export default FoodPartnerLogin
