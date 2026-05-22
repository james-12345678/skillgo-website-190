import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight, ChevronDown } from "lucide-react";
import Footer from "@/components/Footer";
import { useState } from "react";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03) 0%, transparent 50%, rgba(251, 191, 36, 0.03) 100%)'}}>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Text Content */}
            <div className="space-y-8 sm:space-y-10">
              {/* Label */}
              <div>
                <p className="text-sm sm:text-base lg:text-lg font-semibold text-logo-blue tracking-wide uppercase">
                  The Global AI Talent Market
                </p>
              </div>

              {/* Headline */}
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-relaxed text-left">
                  The world's AI talent.
                  <br />
                  <span className="bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">
                    Verified by how they think.
                  </span>
                </h1>
              </div>

              {/* Subheadline */}
              <div>
                <p className="text-xs sm:text-sm text-foreground/80 leading-[2.5] text-left">
                  Skillgo.africa is the Global AI Talent Market where AI professionals showcase what they build — and prove the thinking behind it. No guesswork. No inflated CVs. Just verified talent, ready to work.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  asChild
                  size="md"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-6 py-3 text-sm font-bold shadow-lg"
                >
                  <Link to="/signin" className="flex items-center justify-center">
                    Join the Market
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  className="border-2 border-logo-gold text-logo-gold hover:bg-logo-gold/5 px-6 py-3 text-sm font-bold"
                >
                  Hire Verified AI Talent
                </Button>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="rounded-lg overflow-hidden shadow-lg h-full">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F160eaf87a82a4124827c24cd0a371ad1%2F4f45e12f46404593aaf2eba7f1532b62?format=webp&width=800&height=1200"
                alt="Global AI Talent Market Dashboard"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mx-auto max-w-5xl">
            {/* Who Is It For Section */}
            <div className="mb-16">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">Get involved</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    id: 'job-seekers',
                    label: 'Job seekers',
                    subtitle: 'Your thinking is your most valuable asset. Now you can prove it.',
                    content: null,
                    link: '/job-seekers',
                    color: 'logo-blue'
                  },
                  {
                    id: 'employers',
                    label: 'Employers',
                    subtitle: 'Reduce hiring time and budget, reduce bad-hire risk.',
                    content: null,
                    link: '/employers',
                    color: 'logo-gold'
                  },
                  {
                    id: 'investors',
                    label: 'Investors',
                    subtitle: 'Back the market that goes deeper than the portfolio.',
                    content: null,
                    link: '/investors',
                    color: 'logo-blue'
                  }
                ].map((item) => {
                  const isBlue = item.color === 'logo-blue';
                  const borderColor = isBlue ? 'border-logo-blue/30 hover:border-logo-blue/60' : 'border-logo-gold/30 hover:border-logo-gold/60';
                  const bgGradient = isBlue ? 'from-white via-logo-blue/2 to-white' : 'from-white via-logo-gold/2 to-white';
                  const iconColor = isBlue ? 'text-logo-blue' : 'text-logo-gold';
                  const textColor = isBlue ? 'text-logo-blue' : 'text-logo-gold';

                  return (
                    <div key={item.id} className={`rounded-lg bg-gradient-to-br ${bgGradient} border-2 ${borderColor} transition-all hover:shadow-lg`}>
                      {item.link ? (
                        <Link
                          to={item.link}
                          className="w-full p-4 flex items-start gap-3 text-left hover:bg-black/2 transition-colors"
                        >
                          <span className={`${iconColor} font-bold text-base mt-0.5 flex-shrink-0`}>✓</span>
                          <div className="flex-1 min-w-0">
                            <h3 className={`font-semibold ${textColor} text-sm sm:text-base`}>{item.label}:</h3>
                            <p className="text-foreground/80 text-xs sm:text-sm">{item.subtitle}</p>
                          </div>
                          <ArrowRight className={`h-4 w-4 ${iconColor} flex-shrink-0 mt-0.5`} />
                        </Link>
                      ) : (
                        <>
                          <button
                            onClick={() => setExpandedCard(expandedCard === item.id ? null : item.id)}
                            className="w-full p-4 flex items-start gap-3 text-left hover:bg-black/2 transition-colors"
                          >
                            <span className={`${iconColor} font-bold text-base mt-0.5 flex-shrink-0`}>✓</span>
                            <div className="flex-1 min-w-0">
                              <h3 className={`font-semibold ${textColor} text-sm sm:text-base`}>{item.label}:</h3>
                              <p className="text-foreground/80 text-xs sm:text-sm">{item.subtitle}</p>
                            </div>
                            <ArrowRight className={`h-4 w-4 ${iconColor} flex-shrink-0 mt-0.5 transition-transform duration-300`} />
                          </button>

                          {expandedCard === item.id && item.content && (
                            <div className={`px-4 pb-4 border-t border-${item.color}/20 text-foreground/80 text-xs sm:text-sm leading-relaxed`}>
                              {item.content}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-0 sm:py-8 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="w-full">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-12">
              See SkillGo in Action
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2Fe88bc0f123cc41588f2f0a69a0ab5c4d?format=webp&width=800&height=1200"
                  alt="Why Choose SkillGo - Key features display"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2F734db10b93e84855821da5f7cb8cc749?format=webp&width=800&height=1200"
                  alt="Team collaboration with Evolving CV and AI features"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              {user ? (
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
                >
                  <Link to="/forensic-app" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-logo-blue text-logo-blue hover:bg-logo-blue/5 px-8 py-6 text-base font-bold"
                >
                  <Link to="/signin" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
