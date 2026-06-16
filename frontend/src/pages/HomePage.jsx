import { MessageCircleIcon, UsersIcon, ShieldCheckIcon } from "lucide-react";
import { Link } from "react-router-dom";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";

function HomePage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-20 relative z-10">

      {/* HERO */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
          <MessageCircleIcon size={18} />
          Real-Time Messaging
        </div>

        <h1 className="mt-8 text-6xl font-bold text-slate-100">
          Connect With
          <span className="block bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
            Everyone Instantly
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-400">
          Chat securely, share moments, and stay connected with friends
          anytime and anywhere.
        </p>

        <div className="mt-10 flex justify-center gap-4">
            
          <Link
            to="/login"
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <button className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition text-white font-medium">
                Start Chatting
            </button>
          </Link>
 
          <Link
            to="/about"
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <button className="px-6 py-3 rounded-xl border border-slate-700 hover:border-cyan-500 transition text-slate-300">
                Learn More
            </button>
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mt-24">
        <BorderAnimatedContainer>
            <div className="p-6 rounded-4xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
                <MessageCircleIcon className="text-cyan-400 mb-4" size={32} />
                <h3 className="text-xl font-semibold text-slate-100">
                Instant Messaging
                </h3>
                <p className="mt-2 text-slate-400">
                Send and receive messages in real time with lightning-fast delivery.
                </p>
            </div>
        </BorderAnimatedContainer>
        
        <BorderAnimatedContainer>
            <div className="p-6 rounded-4xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <UsersIcon className="text-pink-400 mb-4" size={32} />
            <h3 className="text-xl font-semibold text-slate-100">
                Community Rooms
            </h3>
            <p className="mt-2 text-slate-400">
                Join public groups and connect with people sharing your interests.
            </p>
            </div>
        </BorderAnimatedContainer>

        <BorderAnimatedContainer>
            <div className="p-6 rounded-4xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <ShieldCheckIcon className="text-green-400 mb-4" size={32} />
            <h3 className="text-xl font-semibold text-slate-100">
                Secure & Private
            </h3>
            <p className="mt-2 text-slate-400">
                Your conversations stay protected with secure authentication.
            </p>
            </div>
        </BorderAnimatedContainer>

      </div>
    </div>
  );
}

export default HomePage;