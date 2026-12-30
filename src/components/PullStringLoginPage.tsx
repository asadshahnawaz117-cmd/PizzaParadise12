import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Lightbulb, Mail, MapPin, Phone, Clock, User } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { CustomerProfile } from '../types/menu';
import { FoodImage } from './FoodImage';

interface PullStringLoginPageProps {
  customer: CustomerProfile | null;
  onSignIn: (payload: { name: string; email: string }) => void;
  onBack: () => void;
}

export function PullStringLoginPage({
  customer,
  onSignIn,
  onBack,
}: PullStringLoginPageProps) {
  const [lightOn, setLightOn] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [name, setName] = useState(customer?.name ?? '');
  const [email, setEmail] = useState(customer?.email ?? '');

  const handleToggleLight = () => {
    setIsPulling(true);
    setLightOn((prev) => !prev);
    window.setTimeout(() => setIsPulling(false), 540);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSignIn({
      name: name.trim(),
      email: email.trim(),
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-[#090704] px-4 py-8 text-white sm:px-6 lg:px-8 flex flex-col justify-between">
      {/* Ambient Radial Warm Spotlight Glow when Lamp is ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          lightOn ? 'opacity-100' : 'opacity-15'
        }`}
        style={{
          background:
            'radial-gradient(circle at 38% 35%, rgba(245, 184, 0, 0.22), transparent 56%)',
        }}
      />

      {/* Top Instruction Cue matching Video */}
      <div className="relative z-10 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F5B800]/80">
          {lightOn
            ? 'PULL THE STRING AGAIN TO TURN LIGHT OFF'
            : 'PULL THE STRING TO TOGGLE LOGIN'}
        </p>
      </div>

      {/* Main Split Lamp + Welcome Back Card */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12">
        {/* Left: Overhead Pull-String Lamp & Illuminated Brand Card */}
        <div
          className={`flex flex-col items-center transition-all duration-500 ${
            lightOn ? 'lg:col-span-6' : 'lg:col-span-12'
          }`}
        >
          {/* Lamp Shade + Pull String */}
          <div className="relative flex flex-col items-center">
            <div className="h-3 w-28 rounded-t-full bg-gradient-to-b from-[#3A3022] to-[#1D1710] border border-[#F5B800]/30" />
            <div
              className={`h-2 w-10 rounded-b-full transition-colors duration-300 ${
                lightOn
                  ? 'bg-[#FFF3C4] shadow-[0_0_28px_8px_rgba(245,184,0,0.85)]'
                  : 'bg-[#2A2218]'
              }`}
            />

            {/* Clickable Pull Cord & Golden Bead */}
            <button
              type="button"
              onClick={handleToggleLight}
              aria-label={lightOn ? 'Pull string to turn light off' : 'Pull string to turn light on'}
              className={`group relative z-30 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800] ${
                isPulling ? 'animate-lamp-pull' : ''
              }`}
            >
              <span className="block h-16 w-[2px] bg-gradient-to-b from-[#F5B800] to-[#FDE68A]" />
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FEF3C7] bg-[#F5B800] shadow-[0_0_16px_rgba(245,184,0,0.85)] transition-transform duration-200 group-hover:scale-125" />
            </button>
          </div>

          {/* Warm Cone Light Beam illuminating the Brand Card */}
          <div className="relative -mt-12 w-full max-w-[360px]">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 h-48 w-[420px] transition-all duration-500 ${
                lightOn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{
                background:
                  'conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(245, 184, 0, 0.34) 172deg, rgba(254, 240, 138, 0.42) 180deg, rgba(245, 184, 0, 0.34) 188deg, transparent 218deg)',
                filter: 'blur(4px)',
              }}
            />

            {/* Framed Brand Showcase Card */}
            <div
              className={`relative overflow-hidden rounded-2xl border p-5 text-center transition-all duration-500 ${
                lightOn
                  ? 'border-[#F5B800]/65 bg-[#1B140C] shadow-[0_24px_60px_-14px_rgba(245,184,0,0.42)]'
                  : 'border-white/10 bg-[#120E09]/80 opacity-50'
              }`}
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#F5B800]/75 bg-[#1B140C] shadow-lg">
                <img
                  src="/assets/aistudio/image_57402800.png"
                  alt="Pizza Paradise logo"
                  className="h-full w-full object-cover"
                />
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-wide text-[#F5B800]">
                {RESTAURANT_INFO.name}
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-300">
                FAISALABAD · FRESH &amp; DELICIOUS
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#F5B800]/25 aspect-[16/10]">
                <FoodImage
                  src="/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg"
                  alt="Pizza Paradise stone-baked pizza"
                  className={`h-full w-full object-cover transition-all duration-500 ${
                    lightOn ? 'brightness-105' : 'brightness-50'
                  }`}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleLight}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F5B800]/45 bg-[#1B150E] px-5 py-2 text-xs font-bold text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {lightOn ? 'Turn Light Off' : 'Pull String / Turn Light On'}
            </span>
          </button>
        </div>

        {/* Right: Welcome Back Login Card (Reveals smoothly when Lamp is Lit) */}
        {lightOn && (
          <div className="lg:col-span-6 animate-modal-in">
            <div className="mx-auto max-w-md rounded-2xl border border-[#F5B800]/35 bg-[#17120B]/95 p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="space-y-1 text-center">
                <h1 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white">
                  Welcome Back
                </h1>
                <p className="text-xs text-stone-300">
                  Sirf apna Name aur Email likh kar sign in karein
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B800]/30 bg-[#231B11] px-3.5 py-1.5 text-xs font-semibold text-[#F5B800] hover:bg-[#F5B800] hover:text-[#14100B] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Activity</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-stone-300">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/15 bg-[#0F0C08] py-3 pl-10 pr-4 text-sm text-white placeholder:text-stone-500 focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-stone-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#0F0C08] py-3 pl-10 pr-4 text-sm text-white placeholder:text-stone-500 focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] py-3 text-sm font-extrabold text-[#14100B] hover:bg-[#E0A800] transition-colors cursor-pointer"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Mini Contact Bar matching Video */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-xs text-stone-400">
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <Phone className="h-3.5 w-3.5 text-[#F5B800]" />
          {RESTAURANT_INFO.phone}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5 text-[#F5B800]" />
          {RESTAURANT_INFO.email}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-[#F5B800]" />
          {RESTAURANT_INFO.address}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#F5B800]" />
          {RESTAURANT_INFO.hours}
        </span>
      </div>
    </div>
  );
}
