import { useState, useEffect, FormEvent } from 'react';
import { 
  Moon, 
  Coffee, 
  Sparkles, 
  Menu, 
  X, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Mail, 
  Send, 
  CheckCircle2, 
  Info, 
  Sliders, 
  ShoppingCart, 
  Instagram, 
  Facebook, 
  BookOpen,
  ArrowRight,
  Sparkle,
  Phone,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS, CATEGORIES, MenuItem } from './components/MenuData';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'midnight' | 'amber' | 'eclipse'>('midnight');
  
  // Menu filter
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom interactive alert modal state
  const [activeAlert, setActiveAlert] = useState<{ item: MenuItem; id: number } | null>(null);
  const [useNativeAlert, setUseNativeAlert] = useState<boolean>(false);
  const [orderCount, setOrderCount] = useState<number>(0);
  const [orderHistory, setOrderHistory] = useState<MenuItem[]>([]);
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);

  // Quiz state
  const [quizStep, setQuizStep] = useState<number>(0); // 0 = intro, 1 = vibe, 2 = temp, 3 = additions, 4 = recommendation
  const [quizAnswers, setQuizAnswers] = useState({
    vibe: '',
    temp: '',
    style: ''
  });
  const [recommendedItem, setRecommendedItem] = useState<MenuItem | null>(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('General');
  const [formMessage, setFormMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [formSuccess, setFormSuccess] = useState(false);

  // Navigation mobile state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Scroll header effect
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme-specific colors
  const themeStyles = {
    midnight: {
      bg: 'bg-[#120B09]',
      card: 'bg-[#1A0F0A]',
      border: 'border-[#2C1D17]',
      accent: 'text-[#D2B48C]',
      accentBg: 'bg-[#D2B48C]',
      accentBorder: 'border-[#D2B48C]',
      textMuted: 'text-[#A89F91]',
      gradient: 'from-[#120B09] via-[#1A0F0A] to-[#120B09]',
      glow: 'shadow-[0_0_20px_rgba(210,180,140,0.15)]',
      moonColor: 'text-[#D2B48C]'
    },
    amber: {
      bg: 'bg-[#100c08]',
      card: 'bg-[#1f1610]',
      border: 'border-[#38281e]',
      accent: 'text-[#e69b55]',
      accentBg: 'bg-[#e69b55]',
      accentBorder: 'border-[#e69b55]',
      textMuted: 'text-[#cfbead]',
      gradient: 'from-[#100c08] via-[#211710] to-[#100c08]',
      glow: 'shadow-[0_0_20px_rgba(230,155,85,0.2)]',
      moonColor: 'text-[#e69b55]'
    },
    eclipse: {
      bg: 'bg-[#050505]',
      card: 'bg-[#121212]',
      border: 'border-[#242424]',
      accent: 'text-[#f5f5f7]',
      accentBg: 'bg-[#f5f5f7]',
      accentBorder: 'border-[#f5f5f7]',
      textMuted: 'text-[#8e8e93]',
      gradient: 'from-[#050505] via-[#121212] to-[#050505]',
      glow: 'shadow-[0_0_20px_rgba(255,255,255,0.08)]',
      moonColor: 'text-[#8e8e93]'
    }
  }[theme];

  // Ordenar click handler
  const handleOrder = (item: MenuItem) => {
    // Increment total order counter
    setOrderCount(prev => prev + 1);
    setOrderHistory(prev => [item, ...prev]);

    if (useNativeAlert) {
      window.alert(`✨ PEDIDO RECIBIDO - MOONFE\n\nProducto: ${item.name}\nPrecio: L. ${item.price}.00\n\n¡Gracias por tu compra! Nuestro barista ya está preparando tu pedido.`);
    } else {
      // Show gorgeous custom moonfe interactive alert modal
      setActiveAlert({ item, id: Date.now() });
    }
  };

  // Run matched quiz logic
  const runQuizMatch = (vibe: string, temp: string, style: string) => {
    let bestMatch: MenuItem = MENU_ITEMS[0];
    
    if (temp === 'frio') {
      // Filter cold drinks
      const coldDrinks = MENU_ITEMS.filter(it => it.category === 'frias');
      if (vibe === 'dulce') {
        bestMatch = coldDrinks.find(it => it.sweetness && it.sweetness >= 4) || coldDrinks[0];
      } else if (vibe === 'concentracion') {
        bestMatch = coldDrinks.find(it => it.id === 'coldbrew-crema') || coldDrinks[0];
      } else {
        bestMatch = coldDrinks.find(it => it.id === 'tonic-expresso') || coldDrinks[1];
      }
    } else if (style === 'solo') {
      // Filter strong non-milk drinks
      bestMatch = MENU_ITEMS.find(it => it.id === 'espresso-luna') || MENU_ITEMS[0];
    } else {
      // Warm, sweet / creamy drinks
      if (vibe === 'antojo') {
        bestMatch = MENU_ITEMS.find(it => it.id === 'affogato-estelar' || it.category === 'reposteria') || MENU_ITEMS[3];
      } else if (vibe === 'dulce') {
        bestMatch = MENU_ITEMS.find(it => it.id === 'latte-crema') || MENU_ITEMS[1];
      } else {
        bestMatch = MENU_ITEMS.find(it => it.id === 'capuchino-velvet') || MENU_ITEMS[2];
      }
    }

    setRecommendedItem(bestMatch);
    setQuizStep(4);
  };

  // Reset quiz
  const resetQuiz = () => {
    setQuizAnswers({ vibe: '', temp: '', style: '' });
    setRecommendedItem(null);
    setQuizStep(0);
  };

  // Validate and submit form
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!formName.trim()) {
      errors.name = 'El nombre es requerido.';
    } else if (formName.trim().length < 3) {
      errors.name = 'El nombre debe tener al menos 3 caracteres.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formEmail.trim()) {
      errors.email = 'El correo electrónico es requerido.';
    } else if (!emailRegex.test(formEmail)) {
      errors.email = 'El correo no tiene un formato válido.';
    }

    if (!formMessage.trim()) {
      errors.message = 'Por favor escribe un mensaje para nosotros.';
    } else if (formMessage.trim().length < 10) {
      errors.message = 'El mensaje debe ser más descriptivo (mínimo 10 caracteres).';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Success flow
    setFormErrors({});
    setFormSuccess(true);
    
    // Clear fields (clean form)
    setFormName('');
    setFormEmail('');
    setFormSubject('General');
    setFormMessage('');

    // Hide success alert after 5s
    setTimeout(() => {
      setFormSuccess(false);
    }, 6000);
  };

  // Filtered menu items
  const filteredMenuItems = MENU_ITEMS.filter(it => {
    const matchesCategory = activeCategory === 'all' || it.category === activeCategory;
    const matchesSearch = it.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          it.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          it.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`min-h-screen ${themeStyles.bg} text-[#F5F5DC] transition-colors duration-500 font-sans selection:bg-[#D2B48C] selection:text-black overflow-x-hidden relative`}>
      
      {/* Decorative Night Ambient Stars / Glow */}
      <div className="absolute top-0 left-0 right-0 h-[100vh] overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#D2B48C]/10 to-transparent rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-gradient-to-tl from-[#e69b55]/5 to-transparent rounded-full blur-[100px]" />
        {/* Subtle glowing sparks */}
        <div className="absolute top-48 left-[10%] w-1.5 h-1.5 bg-amber-200/50 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-96 right-[30%] w-1 h-1 bg-amber-100/40 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[80vh] left-[5%] w-1 h-1 bg-amber-100/30 rounded-full" />
      </div>

      {/* --- HEADER / BARRA DE NAVEGACIÓN FIJA --- */}
      <header 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? `${themeStyles.card}/95 backdrop-blur-md border-b ${themeStyles.border} py-3 shadow-lg` 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#1c1412] to-[#2b1f1c] border border-amber-800/30">
              <Moon className={`w-5 h-5 ${themeStyles.moonColor} absolute animate-pulse`} />
              <Coffee className="w-5 h-5 text-amber-100/80 translate-y-[2px] translate-x-[1px] relative z-10 group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-wider bg-gradient-to-r from-[#F5F5DC] via-[#D2B48C] to-[#F5F5DC] bg-clip-text text-transparent">
              moonfe
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#inicio" className="text-[#A89F91] hover:text-[#D2B48C] transition-colors">Inicio</a>
            <a href="#menu" className="text-[#A89F91] hover:text-[#D2B48C] transition-colors">Menú</a>
            <a href="#quiz" className="text-[#A89F91] hover:text-[#D2B48C] transition-colors flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#D2B48C]" /> Match Lunar
            </a>
            <a href="#historia" className="text-[#A89F91] hover:text-[#D2B48C] transition-colors">Nuestra Historia</a>
            <a href="#contacto" className="text-[#A89F91] hover:text-[#D2B48C] transition-colors">Contacto</a>
          </nav>

          {/* Right Action Menu */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Vibe Selector */}
            <div className="flex items-center bg-[#1A0F0A]/80 border border-[#2C1D17] rounded-full p-0.5">
              <button 
                onClick={() => setTheme('midnight')}
                className={`text-xs px-2.5 py-1 rounded-full transition-all ${theme === 'midnight' ? 'bg-[#2C1D17] text-white font-medium' : 'text-gray-400 hover:text-white'}`}
                title="Medianoche Serena"
              >
                Media
              </button>
              <button 
                onClick={() => setTheme('amber')}
                className={`text-xs px-2.5 py-1 rounded-full transition-all ${theme === 'amber' ? 'bg-[#D2B48C]/90 text-[#120B09] font-semibold' : 'text-gray-400 hover:text-white'}`}
                title="Crepúsculo Cálido"
              >
                Cálida
              </button>
              <button 
                onClick={() => setTheme('eclipse')}
                className={`text-xs px-2.5 py-1 rounded-full transition-all ${theme === 'eclipse' ? 'bg-[#333333] text-white font-medium' : 'text-gray-400 hover:text-white'}`}
                title="Eclipse Total"
              >
                Onyx
              </button>
            </div>

            {/* Shopping Cart button to check history / purchases */}
            <button 
              id="btn-cart"
              onClick={() => setShowHistoryModal(true)}
              className="relative p-2.5 rounded-full bg-[#1c1412] hover:bg-[#2b1f1c] border border-amber-900/30 text-amber-100 transition-colors cursor-pointer group"
            >
              <ShoppingCart className="w-4.5 h-4.5 group-hover:rotate-6 transition-transform" />
              {orderCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D2B48C] text-[#0f0b0a] font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {orderCount}
                </span>
              )}
            </button>

            <a 
              href="#menu" 
              className={`text-xs uppercase tracking-widest px-4.5 py-2.5 rounded-full font-bold border border-amber-700/40 hover:border-[#D2B48C] ${themeStyles.accent} bg-[#1f1512]/40 transition-all`}
            >
              Ordenar Ahora
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-3.5 md:hidden">
            <button 
              onClick={() => setShowHistoryModal(true)}
              className="relative p-2 text-amber-100"
            >
              <ShoppingCart className="w-5 h-5" />
              {orderCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D2B48C] text-black font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {orderCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg bg-[#1A0F0A] border ${themeStyles.border} ${themeStyles.accent}`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-[62px] left-0 right-0 ${themeStyles.card} border-b z-40 p-6 md:hidden shadow-2xl flex flex-col gap-5 border-t ${themeStyles.border}`}
          >
            <div className="flex flex-col gap-4 text-center">
              <a 
                href="#inicio" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-1 font-medium hover:text-[#D2B48C]"
              >
                Inicio
              </a>
              <a 
                href="#menu" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-1 font-medium hover:text-[#D2B48C]"
              >
                Menú
              </a>
              <a 
                href="#quiz" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-1 font-medium hover:text-[#D2B48C] flex justify-center items-center gap-1"
              >
                <Sparkles className="w-4 h-4 text-[#D2B48C]" /> Match Lunar
              </a>
              <a 
                href="#historia" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-1 font-medium hover:text-[#D2B48C]"
              >
                Nuestra Historia
              </a>
              <a 
                href="#contacto" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-1 font-medium hover:text-[#D2B48C]"
              >
                Contacto
              </a>
            </div>

            <hr className={`${themeStyles.border}`} />

            {/* Vibe Selection Mobile */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-center uppercase tracking-widest text-gray-400">Variar Vibe Nocturno</span>
              <div className="grid grid-cols-3 gap-2 bg-[#120B09]/85 rounded-xl p-1 border border-amber-950/20">
                <button 
                  onClick={() => { setTheme('midnight'); setMobileMenuOpen(false); }}
                  className={`text-xs py-2 rounded-lg ${theme === 'midnight' ? 'bg-[#3b2822] text-white font-medium' : 'text-gray-400'}`}
                >
                  Media
                </button>
                <button 
                  onClick={() => { setTheme('amber'); setMobileMenuOpen(false); }}
                  className={`text-xs py-2 rounded-lg ${theme === 'amber' ? 'bg-[#d67b34]/90 text-white font-medium' : 'text-gray-400'}`}
                >
                  Cálida
                </button>
                <button 
                  onClick={() => { setTheme('eclipse'); setMobileMenuOpen(false); }}
                  className={`text-xs py-2 rounded-lg ${theme === 'eclipse' ? 'bg-[#333333] text-white' : 'text-gray-400'}`}
                >
                  Onyx
                </button>
              </div>
            </div>

            <a 
              href="#menu" 
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-[#D2B48C] text-black font-bold uppercase text-xs tracking-wider"
            >
              Ordenar Ahora (L.)
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SECTION 1: BIENVENIDA (HERO) --- */}
      <section 
        id="inicio"
        className="min-h-screen flex flex-col justify-center items-center relative pt-24 px-4 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto text-center z-10 grid md:grid-cols-12 gap-8 items-center pt-8">
          {/* Hero text */}
          <div className="md:col-span-7 flex flex-col text-left justify-center items-start">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 bg-[#1A0F0A] border border-[#2C1D17]/40 rounded-full px-3.5 py-1.5 mb-6 text-sm text-[#A89F91]">
              <Sparkles className="w-4 h-4 text-[#D2B48C] animate-pulse" />
              <span className="text-xs uppercase tracking-widest font-semibold">Tostado bajo la Luna</span>
            </div>

            {/* Title / Eslogan */}
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-[#F5F5DC] leading-[1.1] mb-6">
              El secreto mejor guardado de la <span className="italic font-normal bg-gradient-to-r from-[#D2B48C] via-[#F5F5DC] to-[#D2B48C] bg-clip-text text-transparent">medianoche.</span>
            </h1>

            {/* Subtext */}
            <p className="text-base text-[#A89F91] max-w-xl leading-relaxed mb-8">
              Bajo las luces cálidas de moonfe, el café se convierte en alquimia pura. Un santuario de especialidad nocturna diseñado para pensadores, soñadores y amantes del grano selecto de Honduras.
            </p>

            {/* Actions Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href="#menu" 
                className="px-8 py-4 rounded-full font-bold bg-[#D2B48C] hover:bg-[#E2C49C] text-black text-center transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-[#D2B48C]/10 hover:shadow-[#D2B48C]/20 flex items-center justify-center gap-2.5 group"
              >
                <span>Descubrir Nuestro Menú</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </a>
              <a 
                href="#historia" 
                className="px-8 py-4 rounded-full font-bold bg-transparent border border-gray-600/40 hover:border-[#D2B48C] text-white text-center transition-all duration-300 backdrop-blur-sm"
              >
                Nuestra Tradición
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 items-center border-t border-amber-950/20 pt-8 w-full text-xs text-gray-400">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D2B48C]" />
                <div>
                  <p className="font-semibold text-gray-200">Horario Nocturno</p>
                  <p>Todos los días 4:00 PM — 12:00 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#D2B48C]" />
                <div>
                  <p className="font-semibold text-gray-200">Ubicación</p>
                  <p>Paseo de la Luna, Lomas del Guijarro, Honduras</p>
                </div>
              </div>
            </div>

          </div>

          {/* Hero interactive visual display */}
          <div className="md:col-span-5 relative mt-8 md:mt-0 flex justify-center">
            
            {/* Core Glowing Moon Sphere behind coffee cup */}
            <div className={`absolute w-[240px] md:w-[320px] h-[245px] md:h-[320px] rounded-full bg-gradient-to-tr from-[#1A0F0A] to-[#D2B48C]/30 ${themeStyles.glow} blur-md -top-6 animate-pulse`} />
            
            {/* Styled Coffee Cup Visual Card */}
            <div className="bg-[#1A0F0A]/95 relative z-10 border border-[#2C1D17]/60 rounded-3xl p-6 shadow-2xl max-w-[340px] overflow-hidden group hover:border-[#D2B48C]/40 transition-colors">
              
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5">
                <img 
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80" 
                  alt="Special Nocturnal Blend moonfe" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-3 right-3 bg-amber-950/80 backdrop-blur-sm border border-amber-700/50 text-[#D2B48C] font-semibold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
                  🌙 Firma de la Casa
                </span>
              </div>

              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-xl font-bold group-hover:text-[#D2B48C] transition-colors">Infusión Fría Eclipse</h3>
                <span className="font-mono text-lg font-bold text-[#D2B48C]">L. 85</span>
              </div>

              <p className="text-xs text-[#A89F91] leading-relaxed mb-5">
                Un cold brew madurado en barricas de roble durante 24 horas y servido sobre una esfera de hielo cristalino esculpida a mano.
              </p>

              <button 
                onClick={() => handleOrder({
                  id: 'coldbrew-eclipse-firma',
                  name: 'Infusión Fría Eclipse (Firma)',
                  price: 85,
                  description: 'Cold brew especial madurado en barricas.',
                  category: 'frias',
                  image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
                  tags: ['Cold Brew', 'Firma']
                })}
                className="w-full py-3 bg-[#D2B48C]/10 hover:bg-[#D2B48C] hover:text-black text-[#D2B48C] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#D2B48C]/30 duration-300"
              >
                Probar Especial Nocturno
              </button>
            </div>

            {/* Quick alert selector hint */}
            <div className="absolute -bottom-8 bg-[#1A0F0A] border border-[#2C1D17] rounded-xl px-4 py-2 z-20 text-[11px] text-gray-400 flex items-center gap-2 shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Modo Alerta: </span>
              <button 
                onClick={() => setUseNativeAlert(!useNativeAlert)}
                className={`font-semibold underline ${useNativeAlert ? 'text-emerald-400' : 'text-[#D2B48C] hover:text-white'}`}
              >
                {useNativeAlert ? 'Nativo (Navegador)' : 'Diseño Moonfe (Recomendado)'}
              </button>
            </div>

          </div>

        </div>

        {/* Decorative Scroller Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 hidden sm:flex">
          <span className="text-[10px] tracking-widest text-[#D2B48C] uppercase">Explorar</span>
          <div className="w-5 h-8 border border-amber-950 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-[#D2B48C] rounded-full" 
            />
          </div>
        </div>

      </section>

      {/* --- SECTION 2: INTERACTIVE MENU --- */}
      <section 
        id="menu"
        className="py-24 px-4 bg-gradient-to-b from-transparent to-[#120B09]/85 border-y border-[#2C1D17]/10"
      >
        <div className="max-w-6xl mx-auto">
          
          {/* Header section Menu */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif italic text-[#D2B48C]/85 text-lg block mb-2">Carta de Especialidades</span>
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
              Nuestra Experiencia Líquida
            </h2>
            <div className="w-16 h-1 bg-[#D2B48C] mx-auto rounded-full mb-5" />
            <p className="text-sm text-[#A89F91] leading-relaxed">
              Todos nuestros cafés son elaborados con granos hondureños que cuentan con una tasa de excelencia mayor a 86 puntos. Buscamos la perfecta balance en cada molienda nocturna.
            </p>
          </div>

          {/* Filters and Search Bar Container */}
          <div className="bg-[#1A0F0A] border border-[#2C1D17]/60 rounded-2xl p-4 md:p-6 mb-12 flex flex-col md:flex-row gap-5 justify-between items-center shadow-xl">
            
            {/* Category selection */}
            <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
              <button 
                onClick={() => setActiveCategory('all')}
                className={`px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === 'all' 
                    ? 'bg-[#D2B48C] text-black font-extrabold' 
                    : 'bg-[#120B09] hover:bg-[#1A0F0A]/75 text-gray-300'
                }`}
              >
                Todo el Menú
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === cat.id 
                      ? 'bg-[#D2B48C] text-black font-extrabold' 
                      : 'bg-[#120B09] hover:bg-[#1A0F0A]/75 text-gray-300'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search items bar */}
            <div className="relative w-full md:w-72">
              <input 
                type="text"
                placeholder="Buscar café o torta..."
                value={searchQuery}
                aria-label="Buscar productos"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#120B09] border border-[#2C1D17] rounded-full py-2.5 pl-10 pr-4 text-xs text-[#F5F5DC] focus:outline-none focus:ring-1 focus:ring-[#D2B48C] transition-all"
              />
              <span className="absolute left-3.5 top-3 text-[#D2B48C]/60 text-xs">🔍</span>
              {searchQuery && (
                <button 
                  className="absolute right-3.5 top-2.5 text-gray-400 hover:text-white"
                  onClick={() => setSearchQuery('')}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

          {/* Menu Items Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item, index) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                  className="bg-[#1A0F0A]/70 border border-[#2C1D17]/80 rounded-2xl p-4.5 flex flex-col justify-between hover:border-[#D2B48C]/40 hover:bg-[#1A0F0A]/90 transition-all duration-300 hover:shadow-xl group"
                >
                  <div>
                    {/* Item Image */}
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-4.5">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="text-[9px] bg-black/75 tracking-wider border border-white/10 text-amber-200/90 px-2 py-0.5 rounded-full font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-serif text-lg font-bold group-hover:text-[#D2B48C] transition-colors">{item.name}</h3>
                      <span className="font-mono font-bold text-[#D2B48C] whitespace-nowrap text-base">L. {item.price}</span>
                    </div>

                    <p className="text-xs text-[#A89F91] leading-relaxed mb-6 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Order Footer within Card */}
                  <div className="border-t border-[#2C1D17] pt-4 flex items-center justify-between mt-auto">
                    {/* Specialty attributes if exists */}
                    <div className="flex gap-2">
                      {item.intensity !== undefined && (
                        <div className="flex flex-col text-[9px] text-[#9c8d7e]">
                          <span>Intensidad</span>
                          <span className="text-amber-300 font-bold">{'★'.repeat(item.intensity)}</span>
                        </div>
                      )}
                      {item.sweetness !== undefined && (
                        <div className="flex flex-col text-[9px] text-[#9c8d7e]">
                          <span>Dulzura</span>
                          <span className="text-yellow-100 font-bold">{'★'.repeat(item.sweetness)}</span>
                        </div>
                      )}
                    </div>

                    <button 
                      onClick={() => handleOrder(item)}
                      className="px-4 py-2 bg-[#D2B48C] hover:bg-[#E2C49C] hover:scale-105 active:scale-95 text-black text-xs font-bold rounded-lg uppercase tracking-wider transition-all shadow-md cursor-pointer"
                    >
                      Ordenar
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Empty filter message */}
            {filteredMenuItems.length === 0 && (
              <div className="col-span-full py-16 bg-[#1A0F0A]/40 border border-[#2C1D17]/50 rounded-2xl text-center">
                <span className="text-3xl block mb-3">☕</span>
                <p className="text-sm font-medium text-gray-400">No encontramos ningún producto que coincida con tu búsqueda.</p>
                <button 
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  className="mt-4 text-xs font-bold text-[#D2B48C] uppercase underline tracking-wider"
                >
                  Restaurar Filtros
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* --- SECTION 3: MATCH LUNAR / COFFEE MATHMAKER QUIZ --- */}
      <section 
        id="quiz"
        className="py-24 px-4 bg-[#120B09] relative"
      >
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-r from-amber-900/10 to-amber-700/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto bg-[#1A0F0A] border border-[#2C1D17]/80 rounded-3xl p-8 md:p-12 shadow-2xl relative z-10">
          
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            {/* Descriptive Left info column */}
            <div className="md:col-span-5 text-left">
              <div className="inline-flex items-center gap-1.5 bg-[#201815] border border-amber-900/40 text-amber-200 text-[11px] px-3 py-1 rounded-full uppercase tracking-widest font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Ritual Interactivo
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight mb-4 text-white">
                ¿Qué deberías probar esta noche?
              </h2>
              <p className="text-xs text-[#A89F91] leading-relaxed mb-6">
                Contesta tres preguntas simples sobre tu estado de ánimo, y la influencia de la luna te recomendará la bebida perfecta para sintonizar con tu velada.
              </p>
              <div className="border-t border-amber-950/20 pt-4 hidden md:block">
                <p className="text-[10px] text-amber-300 font-mono">✦ INGREDIENTES NATURALES ✦ RECETAS EXCLUSIVAS</p>
              </div>
            </div>

            {/* Quiz Content right column */}
            <div className="md:col-span-7 bg-[#120B09] border border-[#2C1D17] rounded-2xl p-6 min-h-[300px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                
                {/* Step 0: Welcome / Intro */}
                {quizStep === 0 && (
                  <motion.div 
                    key="step-0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#F5F5DC] mb-2">Comienza el Match Lunar</h3>
                      <p className="text-xs text-[#A89F91] leading-relaxed mb-6">
                        Nuestro sumiller digital de café analizará tu antojo para guiarte en el menú de especialidades de moonfe.
                      </p>
                      <div className="bg-[#1A0F0A] p-4 rounded-xl border border-[#2C1D17]/30 mb-6 text-center">
                        <Coffee className="w-10 h-10 text-[#D2B48C] mx-auto mb-2 animate-bounce" />
                        <p className="text-xs italic text-[#e3cebe]">"El café ideal existe para cada hora de la noche."</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setQuizStep(1)}
                      className="w-full py-3 bg-[#D2B48C] hover:bg-[#E2C49C] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                    >
                      Encontrar Mi Café Perfecto
                    </button>
                  </motion.div>
                )}

                {/* Step 1: Vibe mood questionnaire */}
                {quizStep === 1 && (
                  <motion.div 
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#D2B48C]">PREGUNTA 1 DE 3</span>
                      <span className="text-[11px] text-gray-500">Compañía y humor</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-4">¿Cuál es el propósito primordial de tu noche?</h3>
                    <div className="flex flex-col gap-2.5">
                      <button 
                        onClick={() => { setQuizAnswers({...quizAnswers, vibe: 'concentracion'}); setQuizStep(2); }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#1A0F0A]/40 border border-[#2C1D17]/30 text-[#D2B48C] flex items-center justify-center text-xs">📖</span>
                        <span>Lectura, código o concentración profunda</span>
                      </button>
                      <button 
                        onClick={() => { setQuizAnswers({...quizAnswers, vibe: 'conversacion'}); setQuizStep(2); }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#1A0F0A]/40 border border-[#2C1D17]/30 text-[#D2B48C] flex items-center justify-center text-xs">🗣️</span>
                        <span>Buena conversación con un ser querido</span>
                      </button>
                      <button 
                        onClick={() => { setQuizAnswers({...quizAnswers, vibe: 'dulce'}); setQuizStep(2); }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#1A0F0A]/40 border border-[#2C1D17]/30 text-[#D2B48C] flex items-center justify-center text-xs">🧁</span>
                        <span>Consentirme con un capricho cremoso y dulce</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => setQuizStep(0)}
                      className="mt-5 text-xs text-gray-400 hover:text-white flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3 h-3" /> Atrás
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Temperature preference */}
                {quizStep === 2 && (
                  <motion.div 
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#D2B48C]">PREGUNTA 2 DE 3</span>
                      <span className="text-[11px] text-gray-500">Temperatura corporal</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-4">¿Cómo prefieres la sensación en tu paladar?</h3>
                    <div className="flex flex-col gap-2.5">
                      <button 
                        onClick={() => { setQuizAnswers({...quizAnswers, temp: 'caliente'}); setQuizStep(3); }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#3b211d] text-[#ff7c65] flex items-center justify-center text-xs">🔥</span>
                        <span>Vaporoso, reconfortante y caliente</span>
                      </button>
                      <button 
                        onClick={() => { setQuizAnswers({...quizAnswers, temp: 'frio'}); setQuizStep(3); }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#16273b] text-[#55bbf0] flex items-center justify-center text-xs">❄️</span>
                        <span>Helado, refrescante y revitalizante</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => setQuizStep(1)}
                      className="mt-5 text-xs text-gray-400 hover:text-white flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3 h-3" /> Atrás
                    </button>
                  </motion.div>
                )}

                {/* Step 3: Intensity / Additions */}
                {quizStep === 3 && (
                  <motion.div 
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#D2B48C]">PREGUNTA 3 DE 3</span>
                      <span className="text-[11px] text-gray-500">Miel o Pureza</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-4">¿Te inclinas por la potencia pura o la suavidad?</h3>
                    <div className="flex flex-col gap-2.5">
                      <button 
                        onClick={() => { 
                          const s = 'solo';
                          setQuizAnswers({...quizAnswers, style: s});
                          runQuizMatch(quizAnswers.vibe, quizAnswers.temp, s);
                        }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-black text-[#D2B48C] flex items-center justify-center text-xs">☕</span>
                        <span>Café negro, amargo, sin adornos o muy sutil</span>
                      </button>
                      <button 
                        onClick={() => { 
                          const s = 'crema';
                          setQuizAnswers({...quizAnswers, style: s});
                          runQuizMatch(quizAnswers.vibe, quizAnswers.temp, s);
                        }}
                        className="w-full text-left p-3.5 rounded-xl border border-gray-800 hover:border-[#D2B48C] hover:bg-[#D2B48C]/5 bg-transparent text-xs font-semibold text-gray-200 transition-all flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#f0e3d2] text-[#633a1e] flex items-center justify-center text-xs">🥛</span>
                        <span>Leche cremosa, espumas densas, canela o jarabes</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => setQuizStep(2)}
                      className="mt-5 text-xs text-gray-400 hover:text-white flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3 h-3" /> Atrás
                    </button>
                  </motion.div>
                )}

                {/* Step 4: Results Display */}
                {quizStep === 4 && recommendedItem && (
                  <motion.div 
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col justify-between h-full text-center"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#1A0F0A] border border-yellow-850/30 text-yellow-105 text-[10px] px-3 py-1 rounded-full uppercase tracking-wider mb-4 font-bold">
                        ⭐ ¡REVELACIÓN ENCONTRADA!
                      </div>
                      
                      <h4 className="text-xs uppercase tracking-widest text-[#D2B48C] font-bold mb-1">Tu Alquimia Ideal es:</h4>
                      <h3 className="font-serif text-2xl font-bold text-white mb-4">{recommendedItem.name}</h3>

                      {/* Display Recommended Item Brief */}
                      <div className="bg-[#1A0F0A] border border-[#2C1D17]/40 p-4 rounded-xl flex items-center gap-4 text-left mb-6">
                        <img 
                          src={recommendedItem.image} 
                          alt={recommendedItem.name} 
                          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-xs text-[#A89F91] line-clamp-2 leading-relaxed">
                            {recommendedItem.description}
                          </p>
                          <span className="text-[#D2B48C] font-mono text-xs font-bold block mt-1">L. {recommendedItem.price} (Lempiras)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={resetQuiz}
                        className="w-2/5 py-3 border border-gray-850 hover:bg-neutral-900 text-gray-300 font-bold text-xs uppercase tracking-wider rounded-xl transition"
                      >
                        Repetir Test
                      </button>
                      <button 
                        onClick={() => {
                          handleOrder(recommendedItem);
                          resetQuiz();
                        }}
                        className="w-3/5 py-3 bg-[#D2B48C] hover:bg-[#E2C49C] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform"
                      >
                        Ordenar Recomendado ✨
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* --- SECTION 4: HISTORIA DE MOONFE --- */}
      <section 
        id="historia"
        className="py-24 px-4 bg-gradient-to-b from-[#120B09]/85 via-transparent to-[#120B09] relative"
      >
        <div className="max-w-6xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Visuals left column */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl z-10 border border-[#2C1D17]/50">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80" 
                  alt="Tostador de café moonfe" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs uppercase tracking-widest text-[#D2B48C] font-semibold mb-1">MÉTODO ARTESANAL</p>
                  <p className="font-serif text-xl font-bold text-white">Tostamos a mano a temperaturas nocturnas estables.</p>
                </div>
              </div>

              {/* Overlapping small grid element for accentuation */}
              <div className="absolute -bottom-8 -right-4 w-[200px] h-[150px] rounded-2xl overflow-hidden border border-amber-950/40 hidden md:block shadow-xl z-20">
                <img 
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80" 
                  alt="Taza humeante moonfe" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative Circle lines */}
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border border-[#D2B48C]/15 border-dashed animate-spin" style={{ animationDuration: '40s' }} />
            </div>

            {/* Explanatory text right column */}
            <div className="lg:col-span-6 text-left">
              <span className="font-serif italic text-[#D2B48C]/80 text-base block mb-1">Conócenos de Cerca</span>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
                Fundado Bajo Un Cielo Estrellado
              </h2>
              
              <div className="flex flex-col gap-5 text-sm text-[#A89F91] leading-relaxed">
                <p>
                  La historia de <strong className="text-white font-medium">moonfe</strong> nace de un deseo simple pero inquebrantable: encontrar un café barista extraordinario bajo las luces discretas de la medianoche. Fundado en Tegucigalpa en 2022, creamos un refugio físico donde el tiempo parece ralentizarse, invitando a la creatividad y a la paz.
                </p>
                <p>
                  Viajamos directamente a las fincas más recónditas de <strong className="text-white font-medium">Marcala, Copán y Santa Bárbara</strong> para seleccionar personalmente cada microlote de variedades Bourbon, Pacas y Geisha.
                </p>
                <p>
                  Cada taza en moonfe refleja un respeto absolut por la cadena de valor del caficultor hondureño, asegurando siempre un pago justo y una trazabilidad impecable.
                </p>
              </div>

              {/* Facts bar */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#2C1D17]/20 text-center">
                <div>
                  <p className="font-serif text-3xl font-bold text-[#D2B48C]">100%</p>
                  <p className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Origen Hondureño</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#D2B48C]">+86</p>
                  <p className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Puntuación Taza</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#D2B48C]">24h</p>
                  <p className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Maduración Fría</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- SECTION 5: CONTACTO --- */}
      <section 
        id="contacto"
        className="py-24 px-4 bg-[#120B09] border-t border-[#2C1D17]/10"
      >
        <div className="max-w-6xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:items-stretch">
            
            {/* Contact info column left */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-serif italic text-[#D2B48C]/80 text-base block mb-1">Mesa y Feedback</span>
                <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
                  Sintoniza con moonfe
                </h2>
                <p className="text-xs text-[#A89F91] leading-relaxed mb-8">
                  ¿Tienes sugerencias, deseas hacer una reserva para eventos privados, o simplemente quieres dejarnos un guiño de medianoche? Escríbenos directamente; leemos cada línea bebiendo una perfecta taza de café.
                </p>
              </div>

              {/* Info details */}
              <div className="flex flex-col gap-5 border-t border-[#2C1D17]/25 pt-6 text-sm">
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1A0F0A] border border-[#2C1D17]/50 flex justify-center items-center text-[#D2B48C]">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-200">Teléfono y Reservas</p>
                    <p className="text-xs text-gray-400 mt-0.5 hover:text-[#D2B48C] transition-colors">
                      <a href="tel:+50499887766">+504 9988-7766</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1A0F0A] border border-[#2C1D17]/50 flex justify-center items-center text-[#D2B48C]">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-200">Consultas de Correo</p>
                    <p className="text-xs text-gray-400 mt-0.5 hover:text-[#D2B48C] transition-colors">
                      <a href="mailto:hola@moonfe.cafe">hola@moonfe.cafe</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1A0F0A] border border-[#2C1D17]/50 flex justify-center items-center text-[#D2B48C]">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-200">Sanctum Horario</p>
                    <p className="text-xs text-gray-400 mt-0.5">Todos los días: 4:00 PM — 12:00 AM</p>
                  </div>
                </div>

              </div>

              {/* Safe indicators */}
              <div className="mt-8 text-xs text-[#D2B48C]/60 font-mono hidden lg:block">
                <span>✦ GRACIAS POR INTEGRARTE EN LA LEYENDA MOONFE ✦</span>
              </div>
            </div>

            {/* Interactive form right column */}
            <div id="contact-form-container" className="lg:col-span-7 bg-[#1A0F0A] border border-[#2C1D17]/60 rounded-3xl p-6 md:p-10 shadow-2xl relative">
              
              <h3 className="font-serif text-xl font-bold mb-6 text-white flex items-center gap-2">
                <BookOpen className="w-4.5 h-4.5 text-[#D2B48C]" /> Buzón Nocturno
              </h3>

              {/* Success Notification message */}
              <AnimatePresence>
                {formSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 overflow-hidden"
                  >
                    <div className="bg-emerald-950/45 border border-emerald-500/30 rounded-xl p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-[#F5F5DC] uppercase tracking-wider mb-1">¡MENSAJE ENVIADO CON ÉXITO!</h4>
                        <p className="text-xs text-emerald-300/90 leading-relaxed">
                          La señal ha cruzado nuestra atmósfera lunar. Hemos limpiado tu bandeja del formulario y te escribiremos de regreso antes del próximo amanecer. ¡Sigue disfrutando tu velada!
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-nombre" className="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">Tu Nombre Completo</label>
                  <input 
                    id="contacto-nombre"
                    type="text" 
                    placeholder="Ej. Hanry Izaguirre"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className={`bg-[#120B09] border rounded-xl py-3 px-4 text-xs focus:outline-none transition-colors ${
                      formErrors.name ? 'border-[#D2B48C] focus:ring-1 focus:ring-[#D2B48C]' : 'border-[#2C1D17]/80 focus:border-[#D2B48C]'
                    }`}
                  />
                  {formErrors.name && (
                    <span className="text-[10px] text-[#D2B48C] font-medium">{formErrors.name}</span>
                  )}
                </div>

                {/* Grid for Email and Topic */}
                <div className="grid sm:grid-cols-2 gap-5">
                  
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contacto-correo" className="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-0.5 font-sans">Correo Electrónico</label>
                    <input 
                      id="contacto-correo"
                      type="text" 
                      placeholder="Ej. hanry@gmail.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className={`bg-[#120B09] border rounded-xl py-3 px-4 text-xs focus:outline-none transition-colors ${
                        formErrors.email ? 'border-[#D2B48C] focus:ring-1 focus:ring-[#D2B48C]' : 'border-[#2C1D17]/80 focus:border-[#D2B48C]'
                      }`}
                    />
                    {formErrors.email && (
                      <span className="text-[10px] text-[#D2B48C] font-medium">{formErrors.email}</span>
                    )}
                  </div>

                  {/* Subject Radio buttons inside beautiful dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contacto-asunto" className="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-0.5 font-sans">Motivo del Mensaje</label>
                    <select 
                      id="contacto-asunto"
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      className="bg-[#120B09] border border-[#2C1D17]/80 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-[#D2B48C] text-[#A89F91] font-medium"
                    >
                      <option value="General">Consulta General</option>
                      <option value="Reserva">Reserva Nocturna Especial</option>
                      <option value="Servicio">Sugerencia barista / Feedback</option>
                      <option value="Socio">Franquicia o Colaboración</option>
                    </select>
                  </div>

                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contacto-mensaje" className="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">¿Qué te gustaría contarnos?</label>
                  <textarea 
                    id="contacto-mensaje"
                    rows={4}
                    placeholder="Escribe tu mensaje o reservación aquí..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className={`bg-[#120B09] border rounded-xl py-3 px-4 text-xs focus:outline-none transition-colors ${
                      formErrors.message ? 'border-[#D2B48C] focus:ring-1 focus:ring-[#D2B48C]' : 'border-[#2C1D17]/80 focus:border-[#D2B48C]'
                    }`}
                  />
                  {formErrors.message && (
                    <span className="text-[10px] text-[#D2B48C] font-medium">{formErrors.message}</span>
                  )}
                </div>

                {/* Form submit button */}
                <button 
                  type="submit"
                  className="w-full mt-2 py-4 bg-[#D2B48C] hover:bg-[#E2C49C] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" /> Enviar Mensaje Al Quinto Cielo
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* --- FLOATING ALERTS (CUSTOM MOONFE ALERTS) --- */}
      <AnimatePresence>
        {activeAlert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            
            {/* Dark overlay backdrop banner */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              blur-sm="true"
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setActiveAlert(null)}
            />

            {/* Alert box element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-[#1A0F0A] border border-[#D2B48C]/45 rounded-3xl p-6 md:p-8 max-w-[420px] w-full shadow-2xl relative z-10 text-center"
            >
              
              {/* Crescent glowing Moon icon atop order notification */}
              <div className="w-14 h-14 rounded-full bg-[#1A0F0A]/70 border border-[#D2B48C]/50 flex justify-center items-center mx-auto mb-5 text-amber-500 relative">
                <Coffee className="w-6 h-6 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#D2B48C] animate-[ping_2s_infinite]" />
              </div>

              <h4 className="text-[10px] tracking-widest uppercase font-bold text-[#D2B48C] mb-1">¡Alquimia Confirmada!</h4>
              <h3 className="font-serif text-2xl font-bold text-white mb-4">Orden Registrada</h3>

              {/* Order specific detail plate */}
              <div className="bg-[#120B09] border border-[#2C1D17]/40 p-4 rounded-xl text-left mb-6">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold text-gray-200">{activeAlert.item.name}</span>
                  <span className="font-mono text-xs font-bold text-[#D2B48C]">L. {activeAlert.item.price}.00</span>
                </div>
                <p className="text-[11px] text-[#A89F91] line-clamp-2 leading-relaxed">
                  {activeAlert.item.description || 'Especial seleccionado preparado con granos de altura.'}
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#2C1D17]/20 text-[10px] text-gray-500 flex justify-between">
                  <span>Mesa: Barra de Ensueño</span>
                  <span className="text-[#D2B48C]">Método: Extracción Manual</span>
                </div>
              </div>

              <p className="text-xs text-[#A89F91] leading-relaxed mb-6">
                Tu barista personal ya recibió la orden. En un instante lo llevaremos calientito o asombrosamente helado a tu ubicación.
              </p>

              <button 
                onClick={() => setActiveAlert(null)}
                className="w-full py-3 bg-[#D2B48C] hover:bg-[#E2C49C] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition duration-300 pointer-events-auto"
              >
                Aceptar y Esperar Taza ☕
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- CART HISTORY MODAL --- */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setShowHistoryModal(false)}
            />

            {/* Shopping Cart Modal box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1A0F0A] border border-[#2C1D17]/90 rounded-3xl p-6 max-w-[480px] w-full shadow-2xl relative z-10 flex flex-col justify-between"
            >
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-[#D2B48C]" />
                  <h3 className="font-serif text-lg font-bold text-white">Tu Pedido Nocturno</h3>
                </div>
                <button 
                  onClick={() => setShowHistoryModal(false)}
                  className="p-1 rounded-full bg-neutral-950/60 border border-neutral-800 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 mb-6">
                {orderHistory.length === 0 ? (
                  <div className="py-12 text-center text-gray-400">
                    <p className="text-3xl block mb-2">🌙</p>
                    <p className="text-xs font-semibold">Tu bandeja de órdenes está vacía.</p>
                    <p className="text-[11px] mt-1 text-gray-500">Presiona "Ordenar" en tu bebida preferida para iniciar la velada.</p>
                  </div>
                ) : (
                  orderHistory.map((item, idx) => (
                    <div key={idx} className="bg-[#120B09] p-3 rounded-xl border border-[#2C1D17] flex items-center gap-3 justify-between">
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-xs font-bold text-white">{item.name}</p>
                          <span className="text-[10px] text-[#D2B48C]">{item.category === 'reposteria' ? 'Repostería' : 'Receta de Especialidad'}</span>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#D2B48C]">L. {item.price}.00</span>
                    </div>
                  ))
                )}
              </div>

              {orderHistory.length > 0 && (
                <div className="border-t border-[#2C1D17] pt-4 mb-6">
                  <div className="flex justify-between items-center text-sm mb-4">
                    <span className="font-semibold text-gray-400">Total Acumulado ({orderHistory.length} items):</span>
                    <span className="font-mono text-lg font-bold text-[#D2B48C]">L. {orderHistory.reduce((sum, it) => sum + it.price, 0)}.00</span>
                  </div>
                  
                  <div className="bg-[#1A0F0A]/15 border border-[#2C1D17]/30 rounded-xl p-3 text-[10px] text-[#D2B48C] leading-relaxed flex gap-2">
                    <Info className="w-4 h-4 flex-shrink-0 text-[#D2B48C]" />
                    <span>Tu orden ha sido enviada automáticamente de manera interactiva a nuestro barista. Puedes ordenar productos adicionales en cualquier momento de la velada.</span>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    setOrderHistory([]);
                    setOrderCount(0);
                  }}
                  disabled={orderHistory.length === 0}
                  className="w-2/5 py-2.5 border border-[#2C1D17]/40 text-xs font-bold text-gray-400 hover:text-white rounded-xl transition disabled:opacity-30 disabled:pointer-events-none"
                >
                  Limpiar Todo
                </button>
                <button 
                  onClick={() => {
                    setShowHistoryModal(false);
                    if (useNativeAlert) {
                      window.alert(`¡Orden total enviada!\n\nSe está preparando tu banquete nocturno por valor de L. ${orderHistory.reduce((sum, it) => sum + it.price, 0)}.00 Lempiras.\n\n¡Gracias por elegir moonfe!`);
                    } else {
                      // Trigger a custom checkout finished notification
                      setActiveAlert({
                        item: {
                          id: 'total-checkout',
                          name: 'Banquete Completo de Medianoche',
                          price: orderHistory.reduce((sum, it) => sum + it.price, 0),
                          description: `Banquete acumulado con un total de ${orderHistory.length} delicias seleccionadas bajo la luna.`,
                          category: 'calientes',
                          image: 'https://images.unsplash.com/photo-151097252790b-af4f42d91dfa?auto=format&fit=crop&w=600&q=80',
                          tags: ['Todo', 'Banquete']
                        },
                        id: Date.now()
                      });
                    }
                  }}
                  disabled={orderHistory.length === 0}
                  className="w-3/5 py-2.5 bg-[#D2B48C] text-black text-xs font-extrabold uppercase tracking-wider rounded-xl transition hover:bg-[#E2C49C] disabled:opacity-30 disabled:pointer-events-none shadow-lg shadow-[#1A0F0A]/35"
                >
                  Confirmar Pedido (L.)
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FOOTER --- */}
      <footer className="bg-[#120B09] border-t border-[#2C1D17]/80 py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
          
          {/* Logo & Vibe */}
          <div className="md:col-span-1.5 text-left">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#1A0F0A] to-[#120B09] border border-[#2C1D17]/30">
                <Moon className="w-4.5 h-4.5 text-[#D2B48C]" />
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-white">moonfe</span>
            </div>
            <p className="text-xs text-[#A89F91] leading-relaxed mb-6">
              Servimos instantes memorables de molienda única bajo el aura acogedora de la luna. Vuelve pronto a tu refugio intelectual favorito.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#120B09] hover:bg-[#D2B48C]/15 border border-[#2C1D17] text-[#D2B48C] hover:text-white transition-colors" aria-label="Síguenos en Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#120B09] hover:bg-[#D2B48C]/15 border border-[#2C1D17] text-[#D2B48C] hover:text-white transition-colors" aria-label="Síguenos en Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation links */}
          <div className="text-left">
            <h4 className="font-serif text-sm font-bold text-white mb-4 tracking-wider uppercase">Mapa del Refugio</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-[#A89F91]">
              <li><a href="#inicio" className="hover:text-[#D2B48C] transition-colors">Pantalla Principal</a></li>
              <li><a href="#menu" className="hover:text-[#D2B48C] transition-colors">Menú de Especialidad</a></li>
              <li><a href="#quiz" className="hover:text-[#D2B48C] transition-colors">Match/Quiz Interactivo</a></li>
              <li><a href="#historia" className="hover:text-[#D2B48C] transition-colors">Nuestra Herencia</a></li>
              <li><a href="#contacto" className="hover:text-[#D2B48C] transition-colors">Buzón de Mensajes</a></li>
            </ul>
          </div>

          {/* Selection of Origin info */}
          <div className="text-left">
            <h4 className="font-serif text-sm font-bold text-white mb-4 tracking-wider uppercase">Orígenes en Honduras</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-[#A89F91]">
              <li className="flex justify-between">
                <span>San José de Colinas (SB)</span>
                <span className="text-amber-400 font-mono text-[9px] uppercase">Cítrico</span>
              </li>
              <li className="flex justify-between">
                <span>Marcala (La Paz)</span>
                <span className="text-[#D2B48C] font-mono text-[9px] uppercase">Cacao</span>
              </li>
              <li className="flex justify-between">
                <span>Finca El Triunfo (Copán)</span>
                <span className="text-amber-500 font-mono text-[9px] uppercase">Balanceado</span>
              </li>
              <li className="flex justify-between">
                <span>San Fernando (Ocotepeque)</span>
                <span className="text-amber-300 font-mono text-[9px] uppercase">Meloso</span>
              </li>
            </ul>
          </div>

          {/* Contact and address quick list */}
          <div className="text-left text-xs text-[#A89F91]">
            <h4 className="font-serif text-sm font-bold text-white mb-4 tracking-wider uppercase">Contacto Directo</h4>
            <p className="mb-2 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#D2B48C]" />
              <span>+504 9988-7766</span>
            </p>
            <p className="mb-2 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#D2B48C]" />
              <a href="mailto:hola@moonfe.cafe" className="hover:underline">hola@moonfe.cafe</a>
            </p>
            <p className="mt-4 text-[10px] uppercase font-bold text-amber-300 tracking-wider">
              🌙 4:00 PM - 12:00 AM AST
            </p>
          </div>

        </div>

        <div className="max-w-6xl mx-auto border-t border-[#2C1D17]/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} moonfe Cafetería Premium. Diseñado artísticamente bajo el aura de la noche.</p>
          <div className="flex gap-4">
            <span className="hover:text-[#D2B48C]">Honduras Orgullo Cafetalero</span>
            <span>•</span>
            <span className="hover:text-[#D2B48C]">Nocturnal Vibe</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
