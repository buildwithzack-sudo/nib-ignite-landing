import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Clock, ChevronDown, Trophy, Award, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 sm:pb-24">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Top Badges: Highlight Cash Prize & Deadline */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6 max-w-full"
          >
            {/* Highlighted 50,000 Cash Prize Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-primary/20 to-secondary/20 border-2 border-amber-400/60 text-foreground text-xs sm:text-sm font-bold shadow-lg shadow-amber-500/10 backdrop-blur-md">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0 animate-bounce" />
              <span>
                Grand Cash Prize: <strong className="text-amber-400 font-extrabold text-sm sm:text-base">₹50,000</strong>
              </span>
            </div>

            {/* Deadline Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs sm:text-sm font-semibold shadow-sm">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>
                Registration Last Date: <strong className="text-foreground">17th Dec 2026</strong>
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 sm:mb-6"
          >
            <span className="text-gradient">National Innovators Battle</span>
            <span className="text-3xl sm:text-5xl md:text-6xl text-foreground mt-2 block font-extrabold">2026</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto font-light leading-relaxed px-2"
          >
            A National Platform for Future Innovators in Technology and Robotics
          </motion.p>

          {/* Grand Finale & Robo Rugby Overview Cards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl mx-auto mb-8 sm:mb-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 text-left"
          >
            {/* Grand Finale Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-card/80 backdrop-blur-md border border-secondary/30 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary font-bold text-xs tracking-wider uppercase">
                    Grand Finale • Physical
                  </span>
                  <span className="text-xs text-amber-500 font-semibold">Last Date: 17th Dec</span>
                </div>
                <h4 className="font-bold text-foreground text-base mb-1">Future Innovators & AI</h4>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/15 border border-secondary/25 text-secondary text-xs font-semibold my-1.5">
                  <span className="text-muted-foreground font-normal">Theme:</span>
                  <span className="font-bold text-foreground">Society Welfare</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-bold text-foreground">Lucknow</span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1">
                  Complete registration by <strong className="text-foreground">17th December</strong> to showcase your physical working project at the Grand Finale in <strong className="text-foreground">Lucknow on 20th Dec</strong>.
                </p>

                {/* Judgement Criteria Link */}
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("judgement-criteria");
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-secondary/80 transition-colors group cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span className="underline underline-offset-4 decoration-secondary/40 group-hover:decoration-secondary">
                    View Judgement Criteria (100 Marks)
                  </span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <div className="pt-3 mt-3 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground font-medium">
                  Fee: <strong className="text-foreground font-semibold">₹1,500</strong>
                </span>
                <Button
                  size="sm"
                  className="w-full sm:w-auto h-8 text-xs font-semibold glow-primary cursor-pointer"
                  onClick={() => navigate('/registration?track=finale')}
                >
                  Register Now
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </div>

            {/* Robo Rugby Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-card/80 backdrop-blur-md border border-amber-500/30 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs tracking-wider uppercase">
                    Arena Combat • Physical
                  </span>
                  <span className="text-xs text-amber-500 font-semibold">Last Date: 17th Dec</span>
                </div>
                <h4 className="font-bold text-foreground text-base mb-1">Robo Rugby Finale</h4>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/25 text-amber-400 text-xs font-semibold my-1.5">
                  <span className="text-muted-foreground font-normal">Class:</span>
                  <span className="font-bold text-foreground">7th–12th</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-bold text-foreground">Lucknow</span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1">
                  Build your wired or wireless combat bot to official specifications and compete in the <strong className="text-foreground">Lucknow Arena on 20th Dec</strong>.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground font-medium">
                  Fee: <strong className="text-foreground font-semibold">₹1,500</strong>
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full sm:w-auto h-8 text-xs font-semibold border-amber-500/50 text-amber-400 hover:bg-amber-500/15 hover:text-amber-300 cursor-pointer"
                  onClick={() => navigate('/registration?track=roborugby')}
                >
                  Register for Rugby
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Event Details */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-6 mb-8 sm:mb-12 text-muted-foreground text-sm sm:text-base"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
              <span className="font-medium">Form Last Date: <span className="text-foreground font-semibold">17th Dec 2026</span></span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full" />
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-medium">Grand Finale: <span className="text-foreground font-semibold">20th Dec 2026</span></span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full" />
            <a
              href="https://maps.app.goo.gl/sdi198VzokeorB7j8?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-secondary transition-colors group"
            >
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-secondary shrink-0" />
              <span className="font-medium underline underline-offset-4 decoration-secondary/40 group-hover:decoration-secondary">
                ABV Scientific Convention Center, Lucknow
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-secondary/70 group-hover:text-secondary shrink-0" />
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 relative z-10 w-full max-w-sm sm:max-w-none mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 text-base sm:text-lg px-8 sm:px-10 glow-primary group font-semibold cursor-pointer"
                onClick={() => {
                  document.getElementById('rewards')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 sm:h-14 text-base sm:text-lg px-8 sm:px-10 border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold cursor-pointer"
                onClick={() => navigate('/registration')}
              >
                Register Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Ultra-minimal floating chevron indicator pinned at the very bottom edge */}
      <motion.button
        type="button"
        aria-label="Scroll down to Prizes & Rewards section"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer group p-2 focus:outline-none"
        onClick={() => {
          document.getElementById('rewards')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground/60 group-hover:text-primary transition-colors" />
        </motion.div>
      </motion.button>
    </section>
  );
};
