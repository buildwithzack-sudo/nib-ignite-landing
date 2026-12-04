import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { indianStates, indianStatesAndCities } from "@/data/indiaData";
import { Check, ChevronsUpDown, Loader2, Upload, Swords, Sparkles, FileText, Download, ExternalLink, MapPin } from "lucide-react";
import paymentQR from "@/assets/vigyan-qr.png";
import consentFormPdf from "@/assets/documents/ConsentForm2026.pdf";
import generalRulesPdf from "@/assets/documents/NIB_General_Rules_Regulations.pdf";
import roboRugbyGuidelinesPdf from "@/assets/documents/NIB_RoboRugby_Guidelines.pdf";

export type TrackType = "finale" | "roborugby";

const formSchema = z.object({
  track: z.enum(["finale", "roborugby"]),
  category: z.enum(["Junior", "Senior"]).optional(),
  event: z.string().optional(),
  teamName: z.string().min(2, "Team name must be at least 2 characters").max(100, "Team name must be less than 100 characters"),
  state: z.string().min(1, "Please select a state"),
  city: z.string().min(1, "Please select a city"),
  schoolName: z.string().min(2, "School name must be at least 2 characters").max(200, "School name must be less than 200 characters"),
  schoolAddress: z.string().min(5, "School address must be at least 5 characters").max(500, "School address must be less than 500 characters"),
  class: z.string().min(1, "Please enter the class").max(50, "Class must be less than 50 characters"),
  teamLeaderName: z.string().min(2, "Team leader name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  member1: z.string().optional(),
  member2: z.string().optional(),
  member3: z.string().optional(),
  studentContact: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"),
  studentEmail: z.string().email("Please enter a valid email address").max(255, "Email must be less than 255 characters"),
  mentorName: z.string().optional(),
  mentorContact: z.string().optional(),
  mentorEmail: z.string().optional(),
  projectName: z.string().optional(),
  projectImage: z.instanceof(File).optional(),
  paymentScreenshot: z.instanceof(File, { message: "Please upload payment screenshot" }),
}).superRefine((data, ctx) => {
  // Track 1 (Grand Finale):
  if (data.track === "finale") {
    if (!data.category) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your category", path: ["category"] });
    }
    if (!data.event) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your event", path: ["event"] });
    }
    if (!data.projectName || data.projectName.trim().length < 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Project name is required", path: ["projectName"] });
    }
    // Mentor details required for Grand Finale:
    if (!data.mentorName || data.mentorName.trim().length < 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Mentor name is required for the Grand Finale", path: ["mentorName"] });
    }
    if (!data.mentorContact || !/^[6-9]\d{9}$/.test(data.mentorContact)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please enter a valid 10-digit mentor mobile number", path: ["mentorContact"] });
    }
    if (!data.mentorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.mentorEmail)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please enter a valid mentor email address", path: ["mentorEmail"] });
    }
  }

  // Track 2 (Robo Rugby):
  if (data.track === "roborugby") {
    if (!data.projectName || data.projectName.trim().length < 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Bot Name is required", path: ["projectName"] });
    }
  }
});

type FormValues = z.infer<typeof formSchema>;

const Registration = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const getInitialTrack = (): TrackType => {
    const t = searchParams.get("track")?.toLowerCase();
    if (t === "roborugby" || t === "robo-rugby" || t === "rugby") return "roborugby";
    return "finale";
  };

  const [activeTrack, setActiveTrack] = useState<TrackType>(getInitialTrack);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<string>("");
  const [cityOpen, setCityOpen] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [startTime] = useState(Date.now());

  const juniorEvents = ["Junior Future Innovators", "Junior AI Innovation Challenge"];
  const seniorEvents = ["Senior Future Innovators", "Senior AI Innovation Challenge"];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      track: getInitialTrack(),
      category: undefined,
      event: getInitialTrack() === "roborugby" ? "Robo Rugby" : "",
      teamName: "",
      state: "",
      city: "",
      schoolName: "",
      schoolAddress: "",
      class: "",
      teamLeaderName: "",
      member1: "",
      member2: "",
      member3: "",
      studentContact: "",
      studentEmail: "",
      mentorName: "",
      mentorContact: "",
      mentorEmail: "",
      projectName: "",
      projectImage: undefined,
      paymentScreenshot: undefined,
    },
  });

  // Keep state in sync with URL
  useEffect(() => {
    const t = searchParams.get("track")?.toLowerCase();
    if (t === "roborugby" || t === "robo-rugby" || t === "rugby") {
      setActiveTrack("roborugby");
      form.setValue("track", "roborugby");
      form.setValue("event", "Robo Rugby");
      setSelectedEvent("Robo Rugby");
    } else {
      setActiveTrack("finale");
      form.setValue("track", "finale");
    }
  }, [searchParams, form]);

  const switchTrack = (newTrack: TrackType) => {
    setActiveTrack(newTrack);
    setSearchParams({ track: newTrack });
    form.setValue("track", newTrack);
    form.clearErrors();

    if (newTrack === "roborugby") {
      form.setValue("category", "Senior");
      form.setValue("event", "Robo Rugby");
      setSelectedEvent("Robo Rugby");
      setSelectedCategory("Senior");
    } else {
      form.setValue("event", "");
      setSelectedEvent("");
      form.setValue("category", undefined);
      setSelectedCategory("");
      form.setValue("projectImage", undefined);
      form.clearErrors("projectImage");
    }
  };

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);

    try {
      const completionTime = Math.floor((Date.now() - startTime) / 1000);

      // Helper function to upload file to OpnForm Vapor storage
      const uploadFileToVapor = async (file: File) => {
        const signedUrlResponse = await fetch("https://api.opnform.com/vapor/signed-storage-url", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bucket: "",
            content_type: file.type || "application/octet-stream",
            expires: "",
            visibility: "",
            baseURL: null,
            headers: {},
          }),
        });

        if (!signedUrlResponse.ok) {
          throw new Error(`Failed to get upload URL for ${file.name}`);
        }

        const signedUrlData = await signedUrlResponse.json();

        // Upload file to the signed URL
        const uploadResponse = await fetch(signedUrlData.url, {
          method: "PUT",
          headers: signedUrlData.headers,
          body: file,
        });

        if (!uploadResponse.ok) {
          throw new Error(`Failed to upload ${file.name}`);
        }

        const fileExt = file.name.split(".").pop() || "png";
        return `${signedUrlData.key.split("/").pop()}_${signedUrlData.uuid}.${fileExt}`;
      };

      // Upload payment screenshot
      const uploadedPaymentFileName = await uploadFileToVapor(values.paymentScreenshot);

      // Upload project / bot image if provided (Robo Rugby optional bot photo)
      let uploadedProjectImageFileName: string | null = null;
      if (activeTrack === "roborugby" && values.projectImage) {
        uploadedProjectImageFileName = await uploadFileToVapor(values.projectImage);
      }

      // All submissions (Grand Finale & Robo Rugby) go to the Lucknow Grand Finale form
      const targetFormSlug = "nib-event-form-lucknow-e7ekq6";

      const payload: Record<string, any> = {
        // Category
        "2de6b1f2-003d-4909-8855-7e9b3c1aa986": activeTrack === "roborugby" ? "Class 7-12" : (values.category || "Senior"),
        // Event
        "8d9b254a-4d1b-4b7b-ada7-d073c3d9c167": activeTrack === "roborugby" ? "Robo Rugby" : (values.event || "NIB Event"),
        // State
        "eb804168-05c4-4c4d-ad59-485783e830d7": values.state,
        // City
        "62edff5e-2685-4a58-a137-5b426ca2b3c2": values.city,
        // School Name
        "2fc256eb-05d8-49fb-bb13-2177d241d4b1": values.schoolName,
        // School Address
        "69ed9453-40a9-49d7-891e-d86b3dab7730": values.schoolAddress || "",
        // Class
        "e8612548-3d85-4e8b-b60a-f6519e513b9b": values.class,
        // Team Name
        "c3ae7c8e-24cf-4433-a01a-250a99bc48f8": values.teamName,
        // Leader Name
        "a9feba9d-3823-4dd6-9596-cdaeed841506": values.teamLeaderName,
        // Member 1
        "23f5cd57-4610-4cda-b022-932c63518273": values.member1 || "",
        // Member 2
        "2f1e21bc-e155-4af4-9521-76c6936908c6": values.member2 || "",
        // Member 3 (OpnForm property: bbb48ed2-a4bd-417d-97f4-f95d755f52d7)
        "bbb48ed2-a4bd-417d-97f4-f95d755f52d7": values.member3 || "",
        // Team Leader Contact
        "2e78a470-aad4-4df9-9797-4cc7eeabcb03": values.studentContact,
        // Team Leader Email
        "1bd78277-bed5-4a7a-a3bc-6b11bc17fb40": values.studentEmail,
        // Mentor Name
        "c580ad48-1903-4098-a464-36ef0717905a": values.mentorName || "",
        // Mentor Contact
        "3d5c1c67-6282-4f89-9c26-43790e20ccab": values.mentorContact || "",
        // Mentor Email
        "3c981ea4-ed40-4b59-8a6e-34a35eca92ef": values.mentorEmail || "",
        // Project Name
        "7bad9a93-4c7a-424b-a577-2155be0f6996": values.projectName || (activeTrack === "roborugby" ? "Robo Rugby Bot" : ""),
        // Completion time
        "completion_time": completionTime,
      };

      // Payment screenshot
      if (uploadedPaymentFileName) {
        payload["ec1241a9-8ab4-4bcd-9724-97bdd8a0d8a8"] = [uploadedPaymentFileName];
      }

      // Image of project / bot (for Robo Rugby when uploaded)
      if (uploadedProjectImageFileName) {
        payload["6338385c-3465-49ae-893b-7e39e638eed6"] = [uploadedProjectImageFileName];
      }

      const response = await fetch(`https://api.opnform.com/forms/${targetFormSlug}/answer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast({
        title: "Registration Successful!",
        description: "Your registration has been submitted successfully. We'll contact you soon.",
      });

      form.reset();
      setSelectedState("");
      setSelectedCategory("");
      setCityOpen(false);
      setCitySearch("");

      navigate("/thank-you");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit registration. Please check your details and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    form.setValue("event", "");
    setSelectedEvent("");
  };

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    form.setValue("city", "");
    setCitySearch("");
  };

  const handleEventChange = (value: string) => {
    setSelectedEvent(value);
  };

  const getEventPrice = () => {
    return 1500;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-3 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4">
              Event <span className="text-gradient">Registration</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              {activeTrack === "finale" && "Grand Finale Registration for NIB 2026 (Lucknow)"}
              {activeTrack === "roborugby" && "Arena Finale Registration for Robo Rugby (Combat & Goals)"}
            </p>

            {/* Badges per Track */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto px-2">
              {activeTrack === "finale" && (
                <>
                  <span className="px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-500 text-xs sm:text-sm font-bold">
                    Form Filling Last Date: 17th Dec 2026
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs sm:text-sm font-bold">
                    Grand Finale: 20th Dec 2026 (Lucknow)
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs sm:text-sm font-semibold">
                    Finale Fee: ₹1,500
                  </span>
                </>
              )}

              {activeTrack === "roborugby" && (
                <>
                  <span className="px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-bold">
                    Form Filling Last Date: 17th Dec 2026
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs sm:text-sm font-semibold">
                    Grand Finale: 20th Dec 2026 (Lucknow)
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs sm:text-sm font-semibold">
                    Arena Fee: ₹1,500
                  </span>
                </>
              )}
            </div>

            {/* Confirmed Venue Link */}
            <div className="mt-3 flex justify-center px-2">
              <a
                href="https://maps.app.goo.gl/sdi198VzokeorB7j8?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-card border border-border hover:border-secondary/60 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors shadow-sm group"
              >
                <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>
                  Venue: <strong className="text-foreground">Atal Bihari Vajpayee Scientific Convention Center, Lucknow</strong>
                </span>
                <span className="text-secondary font-semibold inline-flex items-center gap-0.5 ml-1 group-hover:underline">
                  Map <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Track Switcher (Segmented Control) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
          >
            <button
              type="button"
              onClick={() => switchTrack("finale")}
              className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                activeTrack === "finale"
                  ? "border-secondary bg-secondary/10 shadow-lg shadow-secondary/15"
                  : "border-border hover:border-secondary/40 bg-card/60"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">Physical Event • Lucknow</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">₹1,500</span>
              </div>
              <div className="font-bold text-foreground text-base sm:text-lg">Grand Finale</div>
              <p className="text-xs text-muted-foreground mt-1">Future Innovators & AI • Last Date: 17th Dec • Finale: 20th Dec</p>
            </button>

            <button
              type="button"
              onClick={() => switchTrack("roborugby")}
              className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                activeTrack === "roborugby"
                  ? "border-amber-400 bg-amber-500/10 shadow-lg shadow-amber-500/15"
                  : "border-border hover:border-amber-400/40 bg-card/60"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Combat Arena • Lucknow</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">₹1,500</span>
              </div>
              <div className="font-bold text-foreground text-base sm:text-lg">Robo Rugby Combat</div>
              <p className="text-xs text-muted-foreground mt-1">Class 7–12 only • Pre-defined Combat Bot Specs</p>
            </button>
          </motion.div>

          {/* Official Documents & Guidelines (Consent Form + Track Guidelines in One Row) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* CARD 1: Official Participant Consent Form (Lucknow Grand Finale) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-card via-card/90 to-background border-2 border-secondary/40 shadow-lg flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-secondary/15 text-secondary border border-secondary/30 shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary border border-secondary/30 uppercase tracking-wide">
                      Lucknow Grand Finale
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/30 uppercase tracking-wide">
                    Mandatory
                  </span>
                </div>

                <h3 className="font-bold text-foreground text-base sm:text-lg mb-1.5">
                  Participant Consent Form 2026
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  Mandatory form to be filled and signed by parents/guardians and school authority for all students attending the Grand Finale at <strong className="text-foreground">Atal Bihari Vajpayee Scientific Convention Center, Lucknow on 20th Dec 2026</strong>.
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 pt-3 border-t border-border/60">
                <a
                  href={consentFormPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-9 border-border hover:bg-muted font-medium cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 mr-1" />
                    Preview Form
                  </Button>
                </a>
                <a
                  href={consentFormPdf}
                  download="NIB_ConsentForm_2026.pdf"
                  className="flex-1"
                >
                  <Button
                    type="button"
                    size="sm"
                    className="w-full text-xs h-9 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold shadow-sm cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 mr-1" />
                    Download Form
                  </Button>
                </a>
              </div>
            </div>

            {/* CARD 2: Either Robo Rugby Guidelines (for Robo Rugby track only) OR General Rules (for Grand Finale) */}
            {activeTrack === "roborugby" ? (
              /* ROBO RUGBY SELECTION ONLY: Robo Rugby Guidelines */
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-card via-card/90 to-background border-2 border-amber-500/50 shadow-lg shadow-amber-500/5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0">
                        <Swords className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wide">
                        Robo Rugby Guidelines
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      Combat Arena Specs
                    </span>
                  </div>

                  <h3 className="font-bold text-foreground text-base sm:text-lg mb-1.5">
                    Robo Rugby Rules & Bot Specifications
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    Complete bot engineering constraints (550×550×650mm, max 20kg), weapon specifications, arena gameplay, fouls, and match scoring rules.
                  </p>
                </div>

                <div className="relative z-10 flex items-center gap-2 pt-3 border-t border-border/60">
                  <a
                    href={roboRugbyGuidelinesPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full text-xs h-9 border-border hover:bg-muted font-medium cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-1" />
                      Preview Specs
                    </Button>
                  </a>
                  <a
                    href={roboRugbyGuidelinesPdf}
                    download="NIB_RoboRugby_Guidelines.pdf"
                    className="flex-1"
                  >
                    <Button
                      type="button"
                      size="sm"
                      className="w-full text-xs h-9 bg-amber-500 text-black hover:bg-amber-400 font-bold shadow-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Download Specs
                    </Button>
                  </a>
                </div>
              </div>
            ) : (
              /* GRAND FINALE: Future Innovators General Rules & Regulations */
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-card via-card/90 to-background border-2 border-primary/40 shadow-lg shadow-primary/5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-primary/15 text-primary border border-primary/30 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 uppercase tracking-wide">
                        Future Innovators
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      Junior & Senior
                    </span>
                  </div>

                  <h3 className="font-bold text-foreground text-base sm:text-lg mb-1.5">
                    General Rules & Regulations
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    Official rulebook, project evaluation standards, device policy, and code of conduct for all participating teams in the Grand Finale.
                  </p>
                </div>

                <div className="relative z-10 flex items-center gap-2 pt-3 border-t border-border/60">
                  <a
                    href={generalRulesPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full text-xs h-9 border-border hover:bg-muted font-medium cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-1" />
                      Preview Rules
                    </Button>
                  </a>
                  <a
                    href={generalRulesPdf}
                    download="NIB_General_Rules_and_Regulations.pdf"
                    className="flex-1"
                  >
                    <Button
                      type="button"
                      size="sm"
                      className="w-full text-xs h-9 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Download Rules
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-4 sm:p-8 md:p-12 shadow-xl"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                {/* CATEGORY & EVENT: For Grand Finale */}
                {activeTrack !== "roborugby" ? (
                  <>
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Category *</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={(value) => {
                                field.onChange(value);
                                handleCategoryChange(value);
                              }}
                              value={field.value}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg"
                            >
                              <Label
                                htmlFor="junior"
                                className={`flex items-center space-x-3 p-3.5 rounded-xl border transition-all cursor-pointer font-normal ${
                                  field.value === "Junior"
                                    ? "border-primary bg-primary/10 shadow-sm"
                                    : "border-border bg-card hover:bg-muted/40"
                                }`}
                              >
                                <RadioGroupItem value="Junior" id="junior" />
                                <div className="flex flex-col">
                                  <span className="font-semibold text-foreground text-sm">Junior</span>
                                  <span className="text-xs text-muted-foreground">Class 4th to 7th</span>
                                </div>
                              </Label>
                              <Label
                                htmlFor="senior"
                                className={`flex items-center space-x-3 p-3.5 rounded-xl border transition-all cursor-pointer font-normal ${
                                  field.value === "Senior"
                                    ? "border-primary bg-primary/10 shadow-sm"
                                    : "border-border bg-card hover:bg-muted/40"
                                }`}
                              >
                                <RadioGroupItem value="Senior" id="senior" />
                                <div className="flex flex-col">
                                  <span className="font-semibold text-foreground text-sm">Senior</span>
                                  <span className="text-xs text-muted-foreground">Class 8th to 12th</span>
                                </div>
                              </Label>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {selectedCategory && (
                      <FormField
                        control={form.control}
                        name="event"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Event *</FormLabel>
                            <Select
                              onValueChange={(value) => {
                                field.onChange(value);
                                handleEventChange(value);
                              }}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select an event" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {(selectedCategory === "Junior" ? juniorEvents : seniorEvents).map((event) => (
                                  <SelectItem key={event} value={event}>
                                    {event}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </>
                ) : (
                  /* ROBO RUGBY CATEGORY BADGE & CONSENT NOTICE */
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Swords className="w-4 h-4 text-amber-400" />
                          <span className="font-bold text-foreground text-sm">Event: Robo Rugby (Combat Arena)</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Eligibility: Class 7th to 12th • Direct Grand Finale entry in Lucknow
                        </p>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 uppercase">
                        Fixed Spec
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-secondary/10 border border-secondary/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
                      <div className="flex items-center gap-2 text-foreground font-medium">
                        <FileText className="w-4 h-4 text-secondary shrink-0" />
                        <span>All combat bot drivers must carry the signed <strong>Consent Form 2026</strong></span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={roboRugbyGuidelinesPdf}
                          download="NIB_RoboRugby_Guidelines.pdf"
                          className="inline-flex items-center gap-1 text-amber-400 hover:underline font-semibold"
                        >
                          <Download className="w-3 h-3" />
                          Bot Guidelines
                        </a>
                        <a
                          href={consentFormPdf}
                          download="NIB_ConsentForm_2026.pdf"
                          className="inline-flex items-center gap-1 text-secondary hover:underline font-bold"
                        >
                          <Download className="w-3 h-3" />
                          Consent Form
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* State Selection */}
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State *</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          handleStateChange(value);
                        }}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your state" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="max-h-[300px]">
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* City Selection */}
                {selectedState && (
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => {
                      const districtList = indianStatesAndCities[selectedState] || [];
                      const isCustomCity = field.value && !districtList.includes(field.value);

                      return (
                        <FormItem className="flex flex-col">
                          <FormLabel>City / District *</FormLabel>
                          <Popover open={cityOpen} onOpenChange={setCityOpen}>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  aria-expanded={cityOpen}
                                  className={`w-full justify-between font-normal ${
                                    !field.value ? "text-muted-foreground" : "text-foreground"
                                  }`}
                                >
                                  {field.value
                                    ? isCustomCity
                                      ? `${field.value} (Custom)`
                                      : field.value
                                    : "Select or search your district / city"}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                              <Command>
                                <CommandInput
                                  placeholder="Search district or type custom city..."
                                  value={citySearch}
                                  onValueChange={setCitySearch}
                                />
                                <CommandList className="max-h-[260px] overflow-y-auto">
                                  <CommandEmpty className="p-3 text-sm text-center">
                                    <p className="text-muted-foreground mb-2">
                                      No matching district found for "{citySearch}".
                                    </p>
                                    {citySearch.trim() && (
                                      <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        className="w-full text-xs font-semibold"
                                        onClick={() => {
                                          field.onChange(citySearch.trim());
                                          setCityOpen(false);
                                        }}
                                      >
                                        Use "{citySearch.trim()}" as custom city
                                      </Button>
                                    )}
                                  </CommandEmpty>

                                  {isCustomCity && (
                                    <CommandGroup heading="Custom Selection">
                                      <CommandItem
                                        value={field.value}
                                        onSelect={() => {
                                          setCityOpen(false);
                                        }}
                                      >
                                        <Check className="mr-2 h-4 w-4 opacity-100 text-primary" />
                                        <span>{field.value} (Custom)</span>
                                      </CommandItem>
                                    </CommandGroup>
                                  )}

                                  <CommandGroup heading={`Districts in ${selectedState}`}>
                                    {districtList.map((city) => (
                                      <CommandItem
                                        key={city}
                                        value={city}
                                        onSelect={() => {
                                          field.onChange(city);
                                          setCityOpen(false);
                                        }}
                                      >
                                        <Check
                                          className={`mr-2 h-4 w-4 ${
                                            field.value === city ? "opacity-100 text-primary" : "opacity-0"
                                          }`}
                                        />
                                        <span>{city}</span>
                                      </CommandItem>
                                    ))}
                                  </CommandGroup>

                                  {citySearch.trim() && !districtList.includes(citySearch.trim()) && (
                                    <div className="p-2 border-t border-border">
                                      <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="w-full text-xs"
                                        onClick={() => {
                                          field.onChange(citySearch.trim());
                                          setCityOpen(false);
                                        }}
                                      >
                                        + Use "{citySearch.trim()}" as custom city
                                      </Button>
                                    </div>
                                  )}
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormDescription className="text-xs text-muted-foreground">
                            Search your district, or type your town/city name if not in the list.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />
                )}

                {/* School Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="schoolName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>School Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter school name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="class"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {activeTrack === "roborugby" ? "Class (7th to 12th) *" : "Class *"}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder={
                              activeTrack === "roborugby"
                                ? "Enter class (Class 7 to 12)"
                                : "Enter class (e.g., V, VI, VII)"
                            }
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="schoolAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>School Address *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter complete school address"
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Team Information */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Team Information</h3>
                    {activeTrack === "roborugby" && (
                      <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                        Up to 4 Members (Leader + 3 Members)
                      </span>
                    )}
                  </div>

                  <FormField
                    control={form.control}
                    name="teamName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Team Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your team name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="teamLeaderName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Team Leader Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter team leader name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className={`grid grid-cols-1 ${activeTrack === "roborugby" ? "md:grid-cols-3" : "md:grid-cols-2"} gap-4`}>
                    <FormField
                      control={form.control}
                      name="member1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Member 1 (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Member 1 name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="member2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Member 2 (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Member 2 name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Member 3 (Available for Robo Rugby / expandable) */}
                    {activeTrack === "roborugby" && (
                      <FormField
                        control={form.control}
                        name="member3"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Member 3 (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Member 3 name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                </div>

                {/* Team Leader Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Team Leader Contact Information</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="studentContact"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team Leader Contact Number *</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="10-digit mobile number"
                              maxLength={10}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="studentEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team Leader Email *</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="leader@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* MENTOR INFORMATION: REQUIRED for Grand Finale */}
                {activeTrack === "finale" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 pt-2 border-t border-border/50"
                  >
                    <div>
                      <h3 className="text-lg font-semibold">Mentor Information *</h3>
                      <p className="text-xs text-muted-foreground">Required for all teams attending the Lucknow Grand Finale.</p>
                    </div>

                    <FormField
                      control={form.control}
                      name="mentorName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mentor Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter mentor name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="mentorContact"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mentor Contact Number *</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="10-digit mobile number"
                                maxLength={10}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="mentorEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mentor Email *</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="mentor@example.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </motion.div>
                )}

                {/* PROJECT / BOT INFORMATION */}
                <div className="space-y-4 pt-2 border-t border-border/50">
                  {/* Grand Finale Header & Judgement Criteria */}
                  {activeTrack === "finale" && (
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold">Physical Project Details for Grand Finale</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Confirm the working project you will present before national judges in Lucknow under the theme <strong className="text-foreground">"Society Welfare"</strong>.
                        </p>
                      </div>

                      {/* Judgement Criteria Breakdown for Grand Finale */}
                      <div className="p-4 rounded-xl bg-card border border-border/70 space-y-3">
                        <div className="flex items-center justify-between gap-2 border-b border-border/50 pb-2.5">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-secondary" />
                            <h4 className="text-sm font-bold text-foreground">Grand Finale Judgement Criteria</h4>
                          </div>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-secondary/15 text-secondary">
                            Total: 100 Marks
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Your physical working model, live demonstration, and presentation in Lucknow will be evaluated across these 7 parameters:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">1. Innovation & Originality</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">20 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">2. Social Impact & Public Welfare</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">20 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">3. Problem Identification & Understanding</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">15 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">4. Practicality & Feasibility</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">15 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">5. Technical Application & Understanding</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">10 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40">
                            <span className="text-foreground/90 font-medium">6. Creativity & Problem-Solving Approach</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">10 Marks</span>
                          </div>
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-background/70 border border-border/40 sm:col-span-2">
                            <span className="text-foreground/90 font-medium">7. Idea Explanation & Presentation</span>
                            <span className="font-bold text-secondary shrink-0 ml-2">10 Marks</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Robo Rugby: Bot Details Header */}
                  {activeTrack === "roborugby" && (
                    <div>
                      <h3 className="text-lg font-semibold">Robo Rugby Combat Bot Details</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Specify your bot's name for arena match schedules and referee inspection.
                      </p>
                    </div>
                  )}

                  {/* Project / Bot Name */}
                  <FormField
                    control={form.control}
                    name="projectName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {activeTrack === "roborugby" ? "Bot Name *" : "Project Name *"}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder={
                              activeTrack === "roborugby"
                                ? "Enter your bot name (e.g., TitaniumCrusher)"
                                : "Enter your project name"
                            }
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Image Upload: Optional for Robo Rugby, Omitted for Grand Finale */}
                  {activeTrack === "roborugby" && (
                    <FormField
                      control={form.control}
                      name="projectImage"
                      render={({ field: { value, onChange, ...field } }) => (
                        <FormItem>
                          <FormLabel>Photo of Combat Bot (Optional)</FormLabel>
                          <FormControl>
                            <div className="flex flex-col gap-2">
                              <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) onChange(file);
                                }}
                                {...field}
                                className="cursor-pointer"
                              />
                              {value && (
                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                  <Upload className="w-4 h-4 text-primary" />
                                  {value.name}
                                </p>
                              )}
                            </div>
                          </FormControl>
                          <FormDescription>
                            Upload a photo of your combat bot or CAD design if ready (Max 10MB).
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>

                {/* PAYMENT SECTION */}
                <div className="space-y-6 border border-border rounded-xl p-6 bg-muted/30">
                  <h3 className="text-lg font-semibold">Payment Information</h3>

                  <div className="flex flex-col items-center gap-4">
                    <div className="text-center space-y-1">
                      <p className="text-2xl font-bold text-primary">
                        {activeTrack === "finale" && `Grand Finale Registration Fee: ₹${getEventPrice()}`}
                        {activeTrack === "roborugby" && `Robo Rugby Finale Fee: ₹${getEventPrice()}`}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {activeTrack === "finale" && "(Physical Grand Finale Fee in Lucknow: ₹1,500 per team)"}
                        {activeTrack === "roborugby" && "(Entry Fee for Lucknow Combat Arena: ₹1,500 per team)"}
                      </p>

                      <p className="text-sm text-muted-foreground pt-1">
                        Scan the QR code below to make payment of ₹{getEventPrice()}
                      </p>
                    </div>

                    <div className="bg-background p-4 rounded-lg border border-border">
                      <img
                        src={paymentQR}
                        alt="Payment QR Code"
                        className="w-64 h-auto mx-auto"
                      />
                    </div>

                    <p className="text-sm text-center text-muted-foreground max-w-md">
                      After making the payment, please upload the payment screenshot below
                    </p>
                  </div>

                  <FormField
                    control={form.control}
                    name="paymentScreenshot"
                    render={({ field: { value, onChange, ...field } }) => (
                      <FormItem>
                        <FormLabel>Payment Screenshot *</FormLabel>
                        <FormControl>
                          <div className="flex flex-col gap-2">
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) onChange(file);
                              }}
                              {...field}
                              className="cursor-pointer"
                            />
                            {value && (
                              <p className="text-sm text-muted-foreground flex items-center gap-2">
                                <Upload className="w-4 h-4 text-primary" />
                                {value.name}
                              </p>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base font-semibold glow-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Registration...
                    </>
                  ) : (
                    activeTrack === "finale"
                      ? "Confirm Grand Finale Registration (₹1,500)"
                      : "Register for Robo Rugby (₹1,500)"
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Registration;
