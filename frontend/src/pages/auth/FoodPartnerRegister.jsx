import AuthPage from '../../components/AuthPage.jsx'

const FoodPartnerRegister = () => (
  <AuthPage
    type="register"
    role="food-partner"
    eyebrow="FoodReel · Partner"
    title="Open your partner account"
    subtitle="Showcase your kitchen, reach more guests, and manage your presence effortlessly."
    brandHeadline="Put your kitchen in front of hungry guests."
    brandCopy="Share short food reels, manage your menu, and grow your orders from one simple dashboard."
    fields={[
    //   { label: 'Full name', type: 'text', placeholder: 'Owner name' },
      { label: 'Restaurant name', type: 'text', placeholder: 'Your kitchen name' },
    //   { label: 'Cuisine type', type: 'text', placeholder: 'Italian, Burgers, Vegan' },.
      { label: 'Phone number', type: 'tel', placeholder: '(555) 123-4567' },
      { label: 'Email address', type: 'email', placeholder: 'partner@example.com' },
      { label: 'Password', type: 'password', placeholder: 'Enter a secure password' },
      { label: 'Address', type: 'text', placeholder: 'Street, city, zip code' },
    //   { label: 'Opening hours', type: 'text', placeholder: 'Mon-Sun · 10AM - 10PM' }
    ]}
    buttonLabel="Create Partner account"
    footerText="Already have an account?"
    footerLinkTo="/food-partner/login"
    footerLinkText="Sign in"
    showTerms
  />
)

export default FoodPartnerRegister
