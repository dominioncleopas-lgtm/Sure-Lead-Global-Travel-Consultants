import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useCreateConsultation } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft, Calendar as CalendarIcon, MapPin, GraduationCap, User } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(5, "Phone is required"),
  nationality: z.string().min(2, "Nationality is required").default(""),
  countryOfInterest: z.string().min(2, "Country is required"),
  intendedCourse: z.string().min(2, "Course is required"),
  preferredDate: z.string().min(2, "Date is required"),
  message: z.string().optional(),
});

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Study Interests", icon: GraduationCap },
  { id: 3, title: "Preferences", icon: MapPin },
  { id: 4, title: "Schedule", icon: CalendarIcon },
];

export function Consultation() {
  const { toast } = useToast();
  const createConsultation = useCreateConsultation();
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      nationality: "",
      countryOfInterest: "",
      intendedCourse: "",
      preferredDate: "",
      message: "",
    },
    mode: "onTouched",
  });

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (currentStep === 1) fieldsToValidate = ['fullName', 'email', 'phone', 'nationality'];
    if (currentStep === 2) fieldsToValidate = ['intendedCourse'];
    if (currentStep === 3) fieldsToValidate = ['countryOfInterest'];

    const isStepValid = await form.trigger(fieldsToValidate);
    if (isStepValid) {
      setCurrentStep(s => Math.min(s + 1, 4));
    }
  };

  const prevStep = () => setCurrentStep(s => Math.max(s - 1, 1));

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createConsultation.mutate({ data: values }, {
      onSuccess: () => {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="py-32 bg-gray-50 min-h-[80vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[2rem] shadow-xl border border-border text-center max-w-lg mx-auto relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 premium-gradient-bg"></div>
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-bold font-poppins text-gray-900 mb-4">Request Received!</h2>
          <p className="text-gray-600 mb-10 text-lg">
            Thank you for taking the first step. Our expert counselors will contact you shortly to confirm your consultation time.
          </p>
          <Button onClick={() => setIsSuccess(false)} variant="outline" className="rounded-full px-8 py-6 text-lg border-gray-200">
            Book Another Consultation
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-poppins mb-6">Book a Free Consultation</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Let's map out your journey. Fill out the form below and we'll match you with the right expert.</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full -z-10"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 premium-gradient-bg rounded-full -z-10 transition-all duration-500 ease-in-out"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            ></div>
            
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep >= step.id;
              const isCurrent = currentStep === step.id;
              
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-300 ${
                    isActive 
                      ? "bg-primary border-white text-white shadow-md" 
                      : "bg-gray-100 border-white text-gray-400"
                  } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}>
                    {isActive && !isCurrent ? <Check size={20} /> : <Icon size={20} />}
                  </div>
                  <span className={`text-sm font-medium mt-3 hidden md:block ${isActive ? "text-gray-900" : "text-gray-400"}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 relative overflow-hidden">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step 1: Personal Info */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-6">Tell us about yourself</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="+1 234 567 890" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="nationality"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Nationality</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. Nigerian" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Study Interests */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-6">What do you want to study?</h3>
                      <FormField
                        control={form.control}
                        name="intendedCourse"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Intended Course/Degree</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. MSc Data Science, BSc Economics" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  {/* Step 3: Preferences */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-6">Where do you want to go?</h3>
                      <FormField
                        control={form.control}
                        name="countryOfInterest"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Country of Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 bg-gray-50/50 border-gray-200">
                                  <SelectValue placeholder="Select a destination" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="UK">United Kingdom</SelectItem>
                                <SelectItem value="USA">United States</SelectItem>
                                <SelectItem value="Canada">Canada</SelectItem>
                                <SelectItem value="Australia">Australia</SelectItem>
                                <SelectItem value="Europe">Europe (Other)</SelectItem>
                                <SelectItem value="Asia">Asia</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  {/* Step 4: Schedule */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-6">When should we talk?</h3>
                      <FormField
                        control={form.control}
                        name="preferredDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Preferred Date & Time</FormLabel>
                            <FormControl>
                              <Input type="datetime-local" className="h-12 bg-gray-50/50 border-gray-200" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Additional Notes (Optional)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Tell us more about your specific situation or questions..." className="min-h-[120px] bg-gray-50/50 border-gray-200" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between pt-8 border-t border-gray-100 mt-8">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={prevStep} 
                  className={`rounded-full px-6 h-12 border-gray-200 ${currentStep === 1 ? "invisible" : ""}`}
                >
                  <ChevronLeft className="mr-2" size={18} /> Back
                </Button>
                
                {currentStep < 4 ? (
                  <Button 
                    type="button" 
                    onClick={nextStep} 
                    className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90"
                  >
                    Continue <ChevronRight className="ml-2" size={18} />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="rounded-full px-8 h-12 premium-gradient-bg border-0 hover:opacity-90 shadow-lg" 
                    disabled={createConsultation.isPending}
                  >
                    {createConsultation.isPending ? "Submitting..." : "Complete Booking"}
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
