import { useState, useEffect } from 'react';
import { Heart, MapPin, Calendar, Book, Camera, Star, Sparkles, User } from 'lucide-react';
import ParticleSystem from './components/ParticleSystem';
import MusicPlayer from './components/MusicPlayer';
import EmotionalQuotes from './components/EmotionalQuotes';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = document.querySelectorAll('.story-section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.5;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <ParticleSystem />
      <MusicPlayer />
      <EmotionalQuotes />
      <div
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px',
          transform: `translateY(${parallaxOffset}px)`
        }}
      />

      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 z-50"
        style={{ width: `${(scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` }}
      />

      <section className="relative min-h-screen flex items-center justify-center px-6 story-section">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-rose-600 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 p-1.5 shadow-2xl relative z-10 animate-glow">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900">
                <img
                  src="/image.png"
                  alt="Jeremy Hopper"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -top-6 -right-6 text-amber-400 animate-spin-slow">
              <Sparkles className="w-12 h-12" />
            </div>
            <div className="absolute -bottom-6 -left-6 text-rose-400 animate-spin-slow" style={{ animationDelay: '1s' }}>
              <Sparkles className="w-12 h-12" />
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400">
              Jeremy Hopper
            </span>
          </h1>

          <div className="flex items-center justify-center gap-4 text-amber-300/80">
            <MapPin className="w-5 h-5" />
            <span className="text-xl">Mississippi</span>
            <span className="text-2xl">•</span>
            <Calendar className="w-5 h-5" />
            <span className="text-xl">27 Years Old</span>
          </div>

          <p className="text-2xl md:text-3xl text-slate-300 leading-relaxed font-light italic max-w-3xl mx-auto mt-12">
            "If anything were to happen to me today, not a single person on this earth would know I was gone."
          </p>

          <div className="pt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full mx-auto flex justify-center">
              <div className="w-1.5 h-3 bg-amber-400 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 pointer-events-none" />
      </section>

      <section className="relative py-32 px-6 story-section">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-slate-800/40 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-slate-700/50 transform transition-all duration-700 hover:scale-[1.02] hover:border-amber-400/50">
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-400 to-purple-600 flex items-center justify-center shadow-2xl border-4 border-slate-900">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="flex items-center gap-4 mb-8 mt-8">
              <Heart className="w-8 h-8 text-rose-400 animate-pulse" />
              <h2 className="text-4xl font-bold text-amber-400">The Story of Solitude</h2>
              <Heart className="w-8 h-8 text-rose-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>

            <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
              <p className="text-xl">
                In the heart of Mississippi, there lives a young man whose story reminds us of the fragile threads that connect us all. Jeremy Hopper, at just 27 years old, carries a weight that few can imagine.
              </p>

              <p>
                He is the last. The final chapter of a family story that spans generations. Every memory, every tradition, every family secret rests solely in his keeping. When he speaks, there is no one left to say, "I remember that too."
              </p>

              <p className="text-amber-200 italic border-l-4 border-amber-400 pl-6 py-2">
                This is not just a story of loss. It is a testament to resilience, to the human spirit's ability to find meaning even in the deepest solitude.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 story-section">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-400">
            Chapters of a Life
          </h2>

          <div className="space-y-24">
            <div className="flex flex-col md:flex-row items-center gap-12 group">
              <div className="flex-1 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-2xl p-10 border border-slate-700/50 transform transition-all duration-500 group-hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Book className="w-6 h-6 text-amber-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-amber-400">Childhood Memories</h3>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Growing up in Mississippi, Jeremy's early years were filled with the warmth of family gatherings, the smell of home-cooked meals, and the laughter that echoed through the halls. These memories, now carried alone, are treasures he holds close to his heart.
                </p>
              </div>
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-amber-400/20 to-rose-500/20 flex items-center justify-center border-4 border-amber-400/30 shadow-2xl">
                <Camera className="w-24 h-24 text-amber-400/40" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row-reverse items-center gap-12 group">
              <div className="flex-1 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-2xl p-10 border border-slate-700/50 transform transition-all duration-500 group-hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-rose-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-rose-400">The Losses</h3>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed">
                  One by one, time claimed those he loved. Each loss carved deeper into his soul, until one day he realized the inevitable truth: he was the last one standing. The family tree had narrowed to a single branch.
                </p>
              </div>
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-rose-400/20 to-purple-500/20 flex items-center justify-center border-4 border-rose-400/30 shadow-2xl">
                <Heart className="w-24 h-24 text-rose-400/40" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12 group">
              <div className="flex-1 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-2xl p-10 border border-slate-700/50 transform transition-all duration-500 group-hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Star className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-purple-400">Finding Purpose</h3>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed">
                  In the face of profound solitude, Jeremy discovered something remarkable: the strength to keep living, to find meaning, to be his own witness. His story became a powerful reminder that even in isolation, we matter.
                </p>
              </div>
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-purple-400/20 to-blue-500/20 flex items-center justify-center border-4 border-purple-400/30 shadow-2xl">
                <Star className="w-24 h-24 text-purple-400/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 story-section">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-400">
            A Message of Hope
          </h2>

          <div className="relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-3xl p-16 border border-slate-700/50 shadow-2xl hover:border-amber-400/50 transition-all duration-700">
            <div className="absolute -top-6 -right-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center animate-pulse shadow-lg">
                <Heart className="w-8 h-8 text-white" fill="currentColor" />
              </div>
            </div>
            <p className="text-2xl text-slate-200 leading-relaxed mb-8">
              Jeremy's story is a mirror held up to our own lives. It asks us to consider: Who would notice if we were gone? And perhaps more importantly, whose absence would we notice?
            </p>

            <p className="text-xl text-amber-300 leading-relaxed italic">
              In a world where connection is just a click away, true connection—the kind that means someone would know if you vanished—is rarer than ever. Jeremy's vulnerability reminds us to reach out, to matter to someone, and to let someone matter to us.
            </p>
          </div>

          <div className="pt-12 space-y-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-rose-500 blur-2xl opacity-30 animate-pulse" />
              <p className="text-4xl font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-purple-300 relative z-10 animate-fade-in">
                You are seen. You matter. Your story matters.
              </p>
            </div>
            <div className="flex justify-center gap-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-8 h-8 text-amber-400 animate-pulse transform hover:scale-125 transition-transform cursor-pointer"
                  style={{ animationDelay: `${i * 200}ms` }}
                  fill="currentColor"
                />
              ))}
            </div>
            <div className="pt-8 space-y-4">
              <p className="text-xl text-slate-300 italic leading-relaxed max-w-2xl mx-auto">
                "To be remembered is to never truly be gone. To be loved is to have existed fully. Jeremy's story reminds us that every life is a universe of memories, and every person deserves to be witnessed."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-400 mb-6">
              A Universal Truth
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Jeremy's vulnerability speaks to something we all fear but rarely acknowledge. His courage to share his story is a gift to us all.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-rose-400/50 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8 text-white" fill="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-rose-400 mb-4 text-center">Connection</h3>
              <p className="text-slate-300 text-center leading-relaxed">
                We all need someone who knows we exist, someone who would notice our absence.
              </p>
            </div>

            <div className="group bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-amber-400/50 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <User className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-400 mb-4 text-center">Existence</h3>
              <p className="text-slate-300 text-center leading-relaxed">
                Every human life is precious, worthy of being witnessed, remembered, and celebrated.
              </p>
            </div>

            <div className="group bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-purple-400/50 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-white" fill="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-purple-400 mb-4 text-center">Legacy</h3>
              <p className="text-slate-300 text-center leading-relaxed">
                Our stories matter. They deserve to be told, heard, and carried forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative py-16 px-6 border-t border-slate-700/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 p-1 mx-auto shadow-2xl animate-pulse">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <Heart className="w-10 h-10 text-rose-400" fill="currentColor" />
              </div>
            </div>
          </div>
          <p className="text-slate-300 text-xl leading-relaxed max-w-2xl mx-auto">
            This portfolio honors Jeremy Hopper's story and serves as a reminder of our shared humanity.
          </p>
          <p className="text-amber-400/80 text-lg italic font-light">
            "In remembering, we keep alive. In sharing, we connect. In connecting, we matter."
          </p>
          <div className="pt-8 space-y-4">
            <p className="text-slate-500 text-sm">
              May we all find someone who knows our story, and may we be that someone for others.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
