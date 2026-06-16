
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
const guides = [
    {
      image: "/gambar1.png",
      title: "Step 1 - Welcome to FreeLife",
      description:
        'Welcome to FreeLife! Enjoy life with the people you care about most. You are currently on the Home page. To begin your journey, simply click the "Start Chatting" button.',
    },
    {
      image: "/gambar2.png",
      title: "Step 2 - Log In",
      description:
        'You are now on the Login page. If you already have an account, simply enter your login credentials. If you do not have an account yet, click the "Don\'t have an account? Sign Up" button.',
    },
    {
      image: "/gambar3.png",
      title: "Step 3 - Create an Account",
      description:
        "You are now on the Sign Up page. Fill out the registration form with your information to create your FreeLife account.",
    },
    {
      image: "/gambar4.png",
      title: "Step 4 - Email Verification",
      description:
        "Please wait a moment while we send a verification email to your inbox. The email contains a link that will redirect you back to the Login page after verification.",
    },
    {
      image: "/gambar5.png",
      title: "Step 5 - Sign In to Your Account",
      description:
        "Now that your account has been created, enter the same email address and password you used during registration to sign in.",
    },
    {
      image: "/gambar6.png",
      title: "Step 6 - Start Exploring",
      description:
        "Congratulations! You have successfully logged in to FreeLife. Start discovering new friends, reconnect with familiar faces, or perhaps meet someone truly special.",
    },
    {
      image: "/gambar7.png",
      title: "Step 7 - Enjoy Meaningful Connections",
      description:
        "Chat, share experiences, exchange stories, and enjoy memorable moments with your friends and loved ones through FreeLife.",
    },
    {
      image: "/gambar8.png",
      title: "Step 8 - Learn More About FreeLife",
      description:
        'Want to learn more about FreeLife? Click the "About" button in the header or the "Learn More" button on the Home page to explore our vision, mission, and features.',
    },
    {
      image: "/gambar9.png",
      title: "Step 9 - Need Help?",
      description:
        'If you are unsure how to use the app, click the "Guide" button in the header. This page will always help you understand FreeLife.',
    },
  ];
  
  function GuidePage() {
    return (
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
  
        {/* HERO */}
        <div className="text-center mb-16">
          <span className="px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
            FreeLife User Guide
          </span>
  
          <h1 className="mt-6 text-5xl font-bold text-slate-100">
            Learn How to Use
            <span className="block bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              FreeLife
            </span>
          </h1>
  
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Follow this step-by-step guide to understand how to use FreeLife and
            start your journey with confidence.
          </p>
        </div>
  
        {/* STEPS */}
        <div className="space-y-12">
          {guides.map((item, index) => (
            <BorderAnimatedContainer>
            <div
              key={index}
              className="
                rounded-2xl
                border border-slate-700
                bg-slate-800/40
                backdrop-blur-md
                overflow-hidden
                transition-all
                duration-300
                hover:border-cyan-500/50
                hover:-translate-y-1
              "
            >
              <div className="grid md:grid-cols-2 gap-8 p-8 items-center">
  
                {/* IMAGE */}
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full rounded-2xl border border-slate-700"
                  />
                </div>
  
                {/* TEXT */}
                <div>
                  <h2 className="text-3xl font-bold text-cyan-400 mb-4">
                    {item.title}
                  </h2>
  
                  <p className="text-slate-300 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
  
              </div>
            </div>
            </BorderAnimatedContainer>
          ))}
        </div>
  
        {/* CLOSING */}
        <div className="
          mt-20
          text-center
          rounded-3xl
          border border-slate-700
          bg-slate-800/40
          backdrop-blur-md
          p-10
        ">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">
            Enjoy Your Journey with FreeLife
          </h2>
  
          <p className="text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We hope this guide helps you get started with FreeLife. Every
            conversation is an opportunity to build meaningful connections,
            create unforgettable memories, and meet amazing people. Explore,
            chat, and enjoy everything FreeLife has to offer. Welcome to the
            community, and happy chatting!
          </p>
        </div>
  
      </div>
    );
  }
  
  export default GuidePage;