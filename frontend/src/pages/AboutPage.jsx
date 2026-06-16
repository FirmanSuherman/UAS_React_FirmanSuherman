import {
    MessageCircleIcon,
    ShieldCheckIcon,
    UsersIcon,
    SparklesIcon,
  } from "lucide-react";
  
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
  
  function AboutPage() {
    return (
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
  
        {/* HERO */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
            <SparklesIcon size={18} />
            About FreeLife
          </div>
  
          <h1 className="mt-8 text-5xl md:text-6xl font-bold text-slate-100">
            Connecting People
            <span className="block bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Without Limits
            </span>
          </h1>
  
          <p className="mt-6 max-w-3xl mx-auto text-slate-400 text-lg">
            FreeLife is a modern messaging platform designed to help people
            communicate instantly, securely, and effortlessly across the world.
          </p>
        </div>
  
        {/* STORY */}
        <BorderAnimatedContainer>
            <div className="mt-0 p-8 rounded-2xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">
                Our Mission
            </h2>
    
            <p className="text-slate-400 leading-relaxed">
                We believe communication should be simple, fast, and accessible to
                everyone. FreeLife was created to provide a seamless messaging
                experience that keeps friends, families, and communities connected
                anytime and anywhere.
            </p>
            </div>
        </BorderAnimatedContainer>
  
        {/* FEATURES */}
        
        <div className="grid md:grid-cols-3 gap-6 mt-12">
        <BorderAnimatedContainer>
          <div className="p-6 rounded-2xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <MessageCircleIcon
              className="text-cyan-400 mb-4"
              size={34}
            />
  
            <h3 className="text-xl font-semibold text-slate-100">
              Real-Time Chat
            </h3>
  
            <p className="mt-2 text-slate-400">
              Send messages instantly with a smooth and responsive experience.
            </p>
          </div>
          </BorderAnimatedContainer>
          <BorderAnimatedContainer>
          <div className="p-6 rounded-2xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <UsersIcon
              className="text-pink-400 mb-4"
              size={34}
            />
  
            <h3 className="text-xl font-semibold text-slate-100">
              Strong Community
            </h3>
  
            <p className="mt-2 text-slate-400">
              Build relationships and engage with people who share your interests.
            </p>
          </div>
          </BorderAnimatedContainer>
          <BorderAnimatedContainer>
          <div className="p-6 rounded-2xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
            <ShieldCheckIcon
              className="text-green-400 mb-4"
              size={34}
            />
  
            <h3 className="text-xl font-semibold text-slate-100">
              Privacy First
            </h3>
  
            <p className="mt-2 text-slate-400">
              We prioritize security and privacy to keep your conversations safe.
            </p>
          </div>
          </BorderAnimatedContainer>
  
        </div>
  
        {/* TEAM */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-slate-100">
            Built for Everyone
          </h2>
  
          <p className="mt-4 max-w-2xl mx-auto text-slate-400">
            Whether you're chatting with friends, collaborating with a team,
            or building a community, FreeLife provides the tools you need
            to stay connected.
          </p>
        </div>
      </div>
    );
  }
  
  export default AboutPage;