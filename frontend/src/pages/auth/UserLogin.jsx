import AuthPage from '../../components/AuthPage.jsx'

const UserLogin = () => (
  <AuthPage
    type="login"
    role="user"
    eyebrow="FoodReel · User"
    title="Welcome back"
    subtitle="Pick up where you left off and explore new dishes in seconds."
    brandHeadline="Your next favorite meal is one swipe away."
    brandCopy="Browse bite-sized food reels from kitchens near you and order in a couple of taps."
    fields={[
      { label: 'Email address', type: 'email', placeholder: 'name@example.com' },
      { label: 'Password', type: 'password', placeholder: 'Enter your password' }
    ]}
    buttonLabel="Log in as User"
    footerText="New here?"
    footerLinkTo="/user/register"
    footerLinkText="Create account"
    showForgotPassword
  />
)

export default UserLogin
