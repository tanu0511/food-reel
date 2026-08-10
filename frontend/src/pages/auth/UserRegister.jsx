import AuthPage from '../../components/AuthPage.jsx'

const UserRegister = () => (
  <AuthPage
    type="register"
    role="user"
    eyebrow="FoodReel · User"
    title="Create your account"
    subtitle="Join FoodReel to discover simple favorites and save time on every order."
    brandHeadline="Your next favorite meal is one swipe away."
    brandCopy="Browse bite-sized food reels from kitchens near you and order in a couple of taps."
    fields={[
      { label: 'Full name', type: 'text', placeholder: 'Your name' },
      { label: 'Phone number', type: 'tel', placeholder: '(555) 123-4567' },
      { label: 'Email address', type: 'email', placeholder: 'name@example.com' },
      { label: 'Password', type: 'password', placeholder: 'Enter a secure password' }
    ]}
    buttonLabel="Create User account"
    footerText="Already have an account?"
    footerLinkTo="/user/login"
    footerLinkText="Sign in"
    showTerms
  />
)

export default UserRegister
