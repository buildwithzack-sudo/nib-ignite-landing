import { motion } from "framer-motion";
import { CheckCircle, Calendar, MapPin, Home, FileText, Download, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import consentFormPdf from "@/assets/documents/ConsentForm2026.pdf";
import generalRulesPdf from "@/assets/documents/NIB_General_Rules_Regulations.pdf";
import roboRugbyGuidelinesPdf from "@/assets/documents/NIB_RoboRugby_Guidelines.pdf";

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
              className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-8"
            >
              <CheckCircle className="w-12 h-12 text-primary" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Registration <span className="text-gradient">Successful!</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Thank you for registering for National Innovators Battle 2026.
              Your registration has been submitted successfully and we'll contact you soon.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-12 mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Event Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-6 bg-muted/30 rounded-xl">
                <Calendar className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Key Dates</h3>
                  <p className="text-sm text-muted-foreground">Registration Last Date: <strong className="text-amber-500">17th Dec 2026</strong></p>
                  <p className="text-sm text-muted-foreground">Grand Finale: <strong className="text-primary">20th Dec 2026</strong></p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-muted/30 rounded-xl">
                <MapPin className="w-8 h-8 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Finale Venue</h3>
                  <p className="text-foreground font-medium text-sm sm:text-base">Atal Bihari Vajpayee Scientific Convention Center</p>
                  <p className="text-muted-foreground text-xs mb-2">Mahatma Gandhi Marg, KGMU, Lucknow, UP 226003</p>
                  <a
                    href="https://maps.app.goo.gl/sdi198VzokeorB7j8?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
              <h3 className="font-semibold text-lg mb-2 text-primary">What's Next?</h3>
              <ul className="text-muted-foreground space-y-2 text-sm leading-relaxed">
                <li>• <strong>Grand Finale (Lucknow):</strong> Prepare your physical working project / combat bot and report at <a href="https://maps.app.goo.gl/sdi198VzokeorB7j8?g_st=aw" target="_blank" rel="noopener noreferrer" className="text-secondary font-semibold underline underline-offset-2 hover:text-secondary/80">Atal Bihari Vajpayee Scientific Convention Center, Lucknow</a> on <strong>20th December 2026</strong>.</li>
                <li>• <strong>Participant Consent Form:</strong> All teams traveling to Lucknow must carry a printed and signed copy of the <a href={consentFormPdf} download="NIB_ConsentForm_2026.pdf" className="text-secondary font-bold underline underline-offset-2 hover:text-secondary/80">Official Consent Form (Download PDF)</a>.</li>
                <li>• <strong>Event Guidelines:</strong> Review the official <a href={generalRulesPdf} download="NIB_General_Rules_and_Regulations.pdf" className="text-primary font-bold underline underline-offset-2 hover:text-primary/80">Future Innovators Rules</a> or <a href={roboRugbyGuidelinesPdf} download="NIB_RoboRugby_Guidelines.pdf" className="text-amber-400 font-bold underline underline-offset-2 hover:text-amber-300">Robo Rugby Guidelines</a> for full competition specifications.</li>
                <li>• Reporting schedules and check-in guidelines will be sent via email.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="text-lg px-8 py-6 glow-primary group font-semibold"
                onClick={() => navigate('/')}
              >
                <Home className="mr-2 w-5 h-5" />
                Back to Home
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold"
                onClick={() => navigate('/#events')}
              >
                Explore Events
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ThankYou;