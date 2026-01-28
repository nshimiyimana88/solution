import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Code, 
  Smartphone, 
  Megaphone, 
  Share2, 
  Palette, 
  Award, 
  Search, 
  CheckCircle2, 
  Users, 
  Zap,
  MapPin,
  Mail,
  Phone,
  Rocket,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";
import yegoLogo from "@/assets/yego-logo.jpeg";

function FloatingShape({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay }}
      className={className}
    />
  );
}

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/40 rounded-full animate-float-slow"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom, responsive websites built with modern technologies to drive your business growth.",
      color: "from-violet-500/10 to-violet-500/20",
      iconColor: "text-violet-600"
    },
    {
      icon: Smartphone,
      title: "Website Maintenance",
      description: "Keep your site secure, fast, and up-to-date with our comprehensive maintenance packages.",
      color: "from-emerald-500/10 to-emerald-500/20",
      iconColor: "text-emerald-600"
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Strategic campaigns that increase your visibility and convert visitors into loyal customers.",
      color: "from-amber-500/10 to-amber-500/20",
      iconColor: "text-amber-600"
    },
    {
      icon: Share2,
      title: "Social Media",
      description: "Engaging content management to build your brand community across all major platforms.",
      color: "from-rose-500/10 to-rose-500/20",
      iconColor: "text-rose-600"
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Stunning visual assets that capture your brand essence and communicate your message clearly.",
      color: "from-cyan-500/10 to-cyan-500/20",
      iconColor: "text-cyan-600"
    },
    {
      icon: Award,
      title: "Branding",
      description: "Complete identity design services to make your business memorable and trustworthy.",
      color: "from-indigo-500/10 to-indigo-500/20",
      iconColor: "text-indigo-600"
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your search rankings and drive organic traffic with data-driven SEO strategies.",
      color: "from-fuchsia-500/10 to-fuchsia-500/20",
      iconColor: "text-fuchsia-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover scale-105"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/70 to-slate-100" />
          {/* Blue gradient accent overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-transparent to-emerald-600/20 mix-blend-overlay" />
        </div>
        
        {/* Animated Floating Elements over video */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating geometric shapes */}
          <FloatingShape 
            className="absolute top-32 left-[10%] w-20 h-20 border-2 border-white/10 rounded-2xl rotate-12 animate-float"
            delay={0.2}
          />
          <FloatingShape 
            className="absolute top-48 right-[15%] w-16 h-16 bg-gradient-to-br from-primary/30 to-indigo-500/30 rounded-full animate-float-reverse"
            delay={0.4}
          />
          <FloatingShape 
            className="absolute bottom-32 left-[20%] w-12 h-12 border-2 border-primary/30 rounded-lg rotate-45 animate-float-slow"
            delay={0.6}
          />
          <FloatingShape 
            className="absolute top-64 left-[5%] w-8 h-8 bg-primary/30 rounded-full animate-pulse-glow"
            delay={0.3}
          />
          <FloatingShape 
            className="absolute bottom-48 right-[10%] w-24 h-24 border border-white/10 rounded-full animate-spin-slow"
            delay={0.5}
          />
          <FloatingShape 
            className="absolute top-40 right-[30%] w-6 h-6 bg-white/10 rotate-45 animate-float"
            delay={0.7}
          />
        </div>
        
        <ParticleField />
        
        <div className="container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-8"
              >
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-white/90">Available for new projects</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-6xl lg:text-8xl font-black font-display text-white leading-[1.05] mb-8 tracking-tighter"
              >
                Scale Your Brand with <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-emerald-400 to-amber-400 animate-gradient pb-2">Digital Excellence</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg lg:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                Yego Solution transforms businesses through innovative web development, marketing strategies, and world-class design.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <ScrollLink to="contact" smooth={true} offset={-100} duration={500}>
                  <Button size="lg" className="rounded-full px-8 h-14 text-lg bg-gradient-to-r from-violet-600 to-emerald-600 hover:from-violet-700 hover:to-emerald-700 shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/40 transition-all w-full sm:w-auto group" data-testid="button-get-started">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </ScrollLink>
                <ScrollLink to="services" smooth={true} offset={-100} duration={500}>
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-white/10 backdrop-blur-md hover:bg-white/20 border-white/30 text-white hover:text-violet-400 hover:border-violet-400 transition-all w-full sm:w-auto" data-testid="button-view-services">
                    View Services
                  </Button>
                </ScrollLink>
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section - Enhanced Expertise Showcase */}
      <section id="services" className="section-padding bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden py-32">
        {/* Enhanced Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-violet-500/10 via-transparent to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-emerald-500/10 via-transparent to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-radial from-amber-500/10 via-transparent to-transparent rounded-full blur-3xl" />
          
          {/* Animated grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        <div className="container-padding relative z-10">
          {/* Section Header with enhanced styling */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-emerald-500/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 border border-violet-200/50"
            >
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
              <span className="bg-gradient-to-r from-violet-600 to-emerald-600 bg-clip-text text-transparent">What We Offer</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black mb-8 tracking-tight"
            >
              <span className="text-slate-900">Our </span>
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">Expertise</span>
                <motion.div 
                  className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
              </span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              Mastering the digital landscape with specialized skills and innovative strategies tailored for your business growth.
            </motion.p>
          </motion.div>
          
          {/* Enhanced Services Grid with Bento-style layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
            {/* Featured Service - Web Development (Large Card) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="lg:col-span-5 lg:row-span-2 group"
            >
              <div className="h-full p-8 lg:p-10 rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 text-white relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/30 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10 h-full flex flex-col">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 border border-white/30"
                  >
                    <Code className="w-10 h-10" />
                  </motion.div>
                  
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4">Web Development</h3>
                  <p className="text-white/80 text-lg leading-relaxed mb-8 flex-grow">
                    Custom, responsive websites built with cutting-edge technologies. From e-commerce platforms to complex web applications, we bring your vision to life.
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'Node.js', 'TypeScript'].map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Website Maintenance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-4 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-white border border-slate-200/80 relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-300 hover:scale-[1.02]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-[100px] -mr-4 -mt-4" />
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30"
                  >
                    <Smartphone className="w-7 h-7" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Website Maintenance</h3>
                  <p className="text-slate-600 leading-relaxed">Keep your site secure, fast, and up-to-date with our comprehensive packages.</p>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[2rem]" />
              </div>
            </motion.div>

            {/* Digital Marketing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-3 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:scale-[1.02]">
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30"
                  >
                    <Megaphone className="w-7 h-7" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">Digital Marketing</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">Strategic campaigns that convert visitors into customers.</p>
                </div>
              </div>
            </motion.div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200/50 relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-rose-500/10 hover:scale-[1.02]">
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-rose-500/30"
                  >
                    <Share2 className="w-7 h-7" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">Social Media</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">Build your brand community across all platforms.</p>
                </div>
              </div>
            </motion.div>

            {/* Graphic Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="lg:col-span-4 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-white border border-slate-200/80 relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:border-cyan-300 hover:scale-[1.02]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-[100px] -mr-4 -mt-4" />
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30"
                  >
                    <Palette className="w-7 h-7" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-cyan-600 transition-colors">Graphic Design</h3>
                  <p className="text-slate-600 leading-relaxed">Stunning visual assets that capture your brand essence and communicate clearly.</p>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[2rem]" />
              </div>
            </motion.div>

            {/* Branding - Highlighted Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-5 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/10" />
                <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
                
                <div className="relative z-10 flex items-start gap-6">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30"
                  >
                    <Award className="w-8 h-8" />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Branding</h3>
                    <p className="text-white/70 leading-relaxed">Complete identity design services to make your business memorable and trustworthy. Logo design, brand guidelines, and more.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* SEO Optimization */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="lg:col-span-7 group"
            >
              <div className="h-full p-8 rounded-[2rem] bg-gradient-to-r from-fuchsia-50 via-violet-50 to-indigo-50 border border-fuchsia-200/50 relative overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-fuchsia-500/10 hover:scale-[1.02]">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-fuchsia-500/10 via-violet-500/5 to-transparent rounded-bl-[100px]" />
                
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-fuchsia-500/30"
                  >
                    <Search className="w-8 h-8" />
                  </motion.div>
                  
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-fuchsia-600 transition-colors">SEO Optimization</h3>
                    <p className="text-slate-600 leading-relaxed">Improve your search rankings and drive organic traffic with data-driven SEO strategies that deliver measurable results.</p>
                  </div>
                  
                  <div className="hidden md:flex flex-wrap gap-2 max-w-[180px]">
                    {['Analytics', 'Keywords', 'Backlinks'].map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white/80 rounded-full text-xs font-medium text-fuchsia-600 border border-fuchsia-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[2rem]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50/50" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        
        <div className="container-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-50 text-violet-600 rounded-full text-sm font-semibold mb-6 border border-violet-100"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
                Our Story
              </motion.div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight text-slate-900">
                We Craft <span className="text-violet-600">Digital Experiences</span> That Matter
              </h2>
              <p className="text-slate-600 text-xl leading-relaxed mb-8">
                Based in the heart of Kigali, Yego Solution blends local market insight with global technical excellence to push your business forward.
              </p>
              
              <div className="grid grid-cols-2 gap-10 mb-10">
                <div className="relative">
                  <div className="text-5xl font-bold text-slate-900 mb-2">5+</div>
                  <div className="text-slate-500 font-medium">Years of Innovation</div>
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-violet-600/20 rounded-full" />
                </div>
                <div className="relative">
                  <div className="text-5xl font-bold text-slate-900 mb-2">100+</div>
                  <div className="text-slate-500 font-medium">Global Projects</div>
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-600/20 rounded-full" />
                </div>
              </div>

              <ScrollLink to="contact" smooth={true} offset={-100} duration={500}>
                <Button variant="outline" size="lg" className="rounded-full group border-slate-200 hover:border-violet-600 hover:text-violet-600">
                  Work With Us
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </ScrollLink>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80" 
                  alt="Modern Office" 
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                  <p className="text-white font-medium italic">"Empowering the next generation of digital leaders in Rwanda and beyond."</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-100 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced Section */}
      <section id="why-us" className="section-padding bg-gradient-to-b from-white via-slate-50 to-slate-100 relative overflow-hidden py-32">
        {/* Enhanced Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-emerald-500/10 via-transparent to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-violet-500/10 via-transparent to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-amber-500/5 via-transparent to-transparent rounded-full blur-3xl" />
          
          {/* Decorative shapes */}
          <div className="absolute top-20 left-10 w-20 h-20 border-2 border-emerald-200/30 rounded-2xl rotate-12 animate-float" />
          <div className="absolute bottom-20 right-10 w-16 h-16 border-2 border-violet-200/30 rounded-full animate-float-reverse" />
          <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-amber-300/20 rounded-lg rotate-45 animate-pulse" />
        </div>
        
        <div className="container-padding relative z-10">
          {/* Enhanced Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 border border-emerald-200/50"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">The Yego Advantage</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black mb-8 tracking-tight text-slate-900"
            >
              Why Partner{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">With Us?</span>
                <motion.div 
                  className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
              </span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              We don't just build websites; we build engines for growth that combine technical precision with creative flair.
            </motion.p>
          </motion.div>

          {/* Enhanced Feature Cards */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Quality First - Featured Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative h-full bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 p-10 rounded-[2.5rem] text-white overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/30">
                {/* Background pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 border border-white/30 shadow-lg"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold mb-4">Quality First</h3>
                  <p className="text-white/80 text-lg leading-relaxed mb-6">
                    Every line of code and pixel of design is crafted with meticulous attention to detail.
                  </p>
                  
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <div className="w-8 h-px bg-white/40" />
                    <span>Premium Standards</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Client-Centric */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative h-full bg-white p-10 rounded-[2.5rem] border border-slate-200/80 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-300">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-emerald-500/10 via-teal-500/5 to-transparent rounded-bl-[100px] -mr-8 -mt-8" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-500/5 to-transparent rounded-tr-[80px]" />
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mb-8 shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-shadow"
                  >
                    <Users className="w-10 h-10" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-slate-900 group-hover:text-emerald-600 transition-colors">Client-Centric</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    Your goals are our goals. We work as an extension of your team to ensure success.
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                          {['A', 'B', 'C', '+'][i]}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-slate-500">Trusted by 100+ clients</span>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[2.5rem]" />
              </div>
            </motion.div>

            {/* Agile Delivery */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative h-full bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-10 rounded-[2.5rem] border border-amber-200/50 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/20 hover:border-amber-400">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-400/20 to-transparent rounded-bl-[80px]" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-tl from-orange-400/20 to-transparent rounded-tl-[60px]" />
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center mb-8 shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-shadow"
                  >
                    <Zap className="w-10 h-10" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-slate-900 group-hover:text-amber-600 transition-colors">Agile Delivery</h3>
                  <p className="text-slate-700 text-lg leading-relaxed mb-6">
                    We move fast without breaking things, delivering value in weeks, not months.
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-amber-200">
                      <Rocket className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-medium text-amber-700">Fast Turnaround</span>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[2.5rem]" />
              </div>
            </motion.div>
          </div>

          {/* Bottom Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 border border-slate-200/50 shadow-lg shadow-slate-200/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: "98%", label: "Client Satisfaction" },
                  { value: "150+", label: "Projects Delivered" },
                  { value: "24/7", label: "Support Available" },
                  { value: "5+", label: "Years Experience" }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-violet-600 via-emerald-600 to-amber-600 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Leaders Section */}
      <section id="team" className="section-padding bg-gradient-to-b from-slate-100 to-white relative overflow-hidden py-24">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-violet-500/5 via-transparent to-transparent rounded-full blur-3xl" />
        </div>
        
        <div className="container-padding relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-emerald-500/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 border border-violet-200/50"
            >
              <Users className="w-4 h-4 text-violet-600" />
              <span className="bg-gradient-to-r from-violet-600 to-emerald-600 bg-clip-text text-transparent">Meet Our Leaders</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-black mb-6 tracking-tight text-slate-900"
            >
              The Team Behind{" "}
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">Your Success</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 leading-relaxed"
            >
              Passionate experts dedicated to turning your digital vision into reality.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Emmanuel Nshimiyimana */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-lg shadow-slate-200/20 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-500">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src="/assets/emmanuel.png" 
                    alt="Emmanuel Nshimiyimana" 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">Emmanuel Nshimiyimana</h3>
                  <p className="text-violet-300 font-medium mb-3">Web Developer & Backend</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full" />
                    <span className="text-white/60 text-xs">Full Stack Excellence</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* David Ntwali */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-lg shadow-slate-200/20 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-500">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src="/assets/david.jpeg" 
                    alt="David Ntwali" 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">David Ntwali</h3>
                  <p className="text-emerald-300 font-medium mb-3">Software Developer</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                    <span className="text-white/60 text-xs">Building Robust Solutions</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white relative overflow-hidden">
        <div className="container-padding relative z-10">
          <div className="max-w-6xl mx-auto bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 bg-gradient-to-br from-violet-600 to-indigo-700 text-white relative">
                <div className="relative z-10">
                  <h2 className="text-4xl lg:text-5xl font-bold mb-8">Ready to start your journey?</h2>
                  <p className="text-white/80 text-xl mb-12">Drop us a message and we'll get back to you within 24 hours. Let's make something amazing together.</p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                        <Mail className="w-6 h-6" />
                      </div>
                      <span className="text-lg">info@yego.com</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                        <Phone className="w-6 h-6" />
                      </div>
                      <span className="text-lg">+250 780 527 751</span>
                    </div>
                  </div>
                </div>
                
                {/* Abstract shapes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              </div>
              
              <div className="p-12 lg:p-20 bg-white">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>
        
        <div className="container-padding relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src={yegoLogo} 
                  alt="Yego Solutions" 
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-lg leading-relaxed mb-6 max-w-md">
                Leading digital agency in Kigali, dedicated to transforming businesses through innovation and world-class design.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-primary transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Digital Marketing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Graphic Design</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">SEO Optimization</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4">
                <li><ScrollLink to="about" smooth={true} className="cursor-pointer hover:text-primary transition-colors">About Us</ScrollLink></li>
                <li><ScrollLink to="why-us" smooth={true} className="cursor-pointer hover:text-primary transition-colors">Why Choose Us</ScrollLink></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Connect</h4>
              <div className="flex gap-4">
                <motion.a 
                  href="#" 
                  whileHover={{ y: -4 }}
                  className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-blue-600 hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </motion.a>
                <motion.a 
                  href="#" 
                  whileHover={{ y: -4 }}
                  className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-blue-600 hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </motion.a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Yego Solution. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
